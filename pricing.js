// Reject incompatible updates as a unit. Never mix prices from different dates.
async function loadPrices(previous, history = false) {
  const signal = AbortSignal.timeout(6000);
  const files = ["pricing.json", "capabilities.json"];
  if (history) files.push("prices.csv", "changes.json");
  const [data, cap, csv, changes] = await Promise.all(
    files.map(async (name) => {
      const response = await fetch("https://guide.modbapi.com/" + name, {
        credentials: "omit",
        referrerPolicy: "no-referrer",
        signal,
      });
      if (!response.ok) throw Error();
      return name.endsWith(".csv") ? response.text() : response.json();
    }),
  );
  const snapshot = data.snapshot,
    days = {},
    latest = {};
  const date = (s) =>
    typeof s === "string" &&
    /^\d{4}-\d\d-\d\d$/.test(s) &&
    new Date(s).toISOString().startsWith(s);
  const idOK = (id) =>
    typeof id === "string" && /^[a-z0-9][a-z0-9._-]{0,95}$/i.test(id);
  if (
    !date(snapshot) ||
    snapshot < previous.snapshot ||
    cap.snapshot !== snapshot ||
    !data.items.length ||
    !cap.items.every((m) => idOK(m.id) && typeof m.listed === "boolean")
  )
    throw Error();
  function put(target, id, x, y) {
    if (
      !idOK(id) ||
      Object.hasOwn(target, id) ||
      ![x, y].every(
        (v) =>
          Number.isFinite(v) &&
          v > 0 &&
          v <= 1e6 &&
          /^\d+(\.\d{1,8})?$/.test(String(v)),
      )
    )
      throw Error();
    target[id] = [x, y];
  }
  for (const row of data.items)
    put(latest, row.id, row.input_usd_per_million, row.output_usd_per_million);
  if (history) {
    if (
      changes.snapshot !== snapshot ||
      !changes.items.every(
        (row) =>
          date(row.date) && row.date <= snapshot && Array.isArray(row.prices),
      )
    )
      throw Error();
    const [header, ...lines] = csv.trim().split(/\r?\n/);
    if (
      header !==
      "date,id,input_usd_per_million,output_usd_per_million,example_usd_10k,change_since_previous_snapshot_usd"
    )
      throw Error();
    for (const line of lines) {
      const [day, id, x, y] = line.split(",");
      if (
        !date(day) ||
        day > snapshot ||
        ![x, y].every((v) => /^\d+(\.\d+)?$/.test(v))
      )
        throw Error();
      put((days[day] ??= {}), id, Number(x), Number(y));
    }
    if (
      !days[snapshot] ||
      Object.keys(days[snapshot]).length !== data.items.length ||
      data.items.some(
        ({ id }) => String(days[snapshot][id]) !== String(latest[id]),
      ) ||
      Object.keys(previous.days).some((day) => !days[day])
    )
      throw Error();
    for (const row of changes.items) days[row.date] ??= {};
  }
  days[snapshot] = latest;
  return {
    snapshot,
    days,
    listed: cap.items.filter((m) => m.listed).map((m) => m.id),
  };
}
