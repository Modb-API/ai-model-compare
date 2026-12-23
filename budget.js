const $ = (id) => document.getElementById(id);
const form = $("settings");
let dataset = prices;
const plans = ["a", "b"];
function populate() {
  const rows = dataset.days[dataset.snapshot];
  for (const key of plans) {
    const selected = $(key).value;
    $(key).replaceChildren(
      new Option("手填或示例价", "", true, false),
      ...Object.keys(rows).map((id) => new Option(id, id)),
    );
    $(key).value = Object.hasOwn(rows, selected) ? selected : "";
    if (selected) useQuote(key);
  }
  $("date").textContent =
    `Guide ${dataset.snapshot} · ${Object.keys(rows).length} 组双向参考价（非结算价）`;
}
function useQuote(key) {
  const quote = dataset.days[dataset.snapshot][$(key).value];
  $(key + "In").value = quote?.[0] ?? "";
  $(key + "Out").value = quote?.[1] ?? "";
}
function number(id) {
  const input = $(id);
  if (!input.checkValidity() || !/^\d{1,9}(\.\d{1,8})?$/.test(input.value))
    throw Error("请补齐两侧报价并检查数值范围；缺价不作比较。");
  return input.valueAsNumber;
}
const money = (value) =>
  value.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 10,
  });
function calculate() {
  const token = $("unit").value === "0";
  const count = number("count"),
    budget = number("budget");
  const fx = $("fx").value || $("fx").validity.badInput ? number("fx") : null;
  const costs = plans.map((key) =>
    token
      ? (number("in") * number(key + "In") +
          number("out") * number(key + "Out")) /
        1e6
      : number("qty") * number(key + "Price"),
  );
  const monthly = costs.map((n) => n * count);
  if (monthly.some((n) => n > 1e12))
    throw Error("月费用超过一万亿美元，请缩小用量或单价。");
  const lines = plans.map((key, i) => {
    const id = token && $(key).value;
    const title = id
      ? `${id} · ${dataset.listed.includes(id) ? "目录列出" : "可用性待核对"}`
      : "手填或示例";
    const capacity = budget / costs[i];
    const capacityText =
      costs[i] === 0
        ? "零成本不反推"
        : capacity > Number.MAX_SAFE_INTEGER
          ? "可用次数过大"
          : `约可用 ${Math.floor(capacity + Number.EPSILON * capacity)} 次`;
    return `方案 ${key.toUpperCase()}　${title}\n单次 ${Number(costs[i].toPrecision(10))} USD\n每月 $${money(monthly[i])}${fx ? " ≈ " + money(monthly[i] * fx) + " CNY" : ""}\n${monthly[i] > budget ? "超出预算" : "预算内"} · ${capacityText}`;
  });
  const delta = monthly[1] - monthly[0];
  const ratio =
    monthly[1] === 0
      ? "基准为零，不计算百分比"
      : Math.abs((delta / monthly[1]) * 100).toLocaleString("zh-CN", {
          maximumFractionDigits: 4,
        }) + "%";
  lines.push(
    `B → A　${delta > 0 ? "每月节省" : delta < 0 ? "每月增加" : "持平"} $${money(Math.abs(delta))} · ${ratio}`,
  );
  if ($("migration")) {
    const oneTime = number("migration");
    lines.push(
      delta > 0
        ? `迁移后首月净节省 $${money(delta - oneTime)}\n回本约 ${Number((oneTime / delta).toPrecision(6))} 个月`
        : "没有正向月节省，无法靠价差收回迁移费。",
    );
  }
  if ($("reserve")) {
    const reserve = number("reserve");
    lines.push(
      `含 ${reserve}% 预留的月资金\nA $${money(monthly[0] * (1 + reserve / 100))} · B $${money(monthly[1] * (1 + reserve / 100))}`,
    );
  }
  return lines.join("\n\n");
}
function render() {
  const token = $("unit").value === "0";
  $("token").hidden = !token;
  $("media").hidden = token;
  $("link").hidden = true;
  $("link").value = "";
  $("copy").textContent = "复制结果";
  try {
    $("result").textContent = calculate();
    $("copy").disabled = $("save").disabled = $("share").disabled = false;
  } catch (e) {
    $("result").textContent = e.message;
    $("copy").disabled = $("save").disabled = $("share").disabled = true;
  }
}
form.oninput = ({ target }) => {
  for (const key of plans) {
    if (target.id === key) useQuote(key);
    if ([key + "In", key + "Out"].includes(target.id)) $(key).value = "";
  }
  render();
};
form.onsubmit = (e) => e.preventDefault();
form.onreset = () => setTimeout(render, 0);
$("refresh").onclick = async () => {
  $("refresh").disabled = true;
  try {
    dataset = await loadPrices(dataset);
    populate();
    render();
    $("update").textContent = "已更新至 " + dataset.snapshot;
  } catch {
    $("update").textContent = "更新失败，沿用 " + dataset.snapshot + " 快照。";
  } finally {
    $("refresh").disabled = false;
  }
};
$("copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText($("result").textContent);
    $("copy").textContent = "已复制";
  } catch {
    const range = document.createRange();
    range.selectNodeContents($("result"));
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    $("copy").textContent = "已选中，请手动复制";
  }
};
$("save").onclick = () => {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([$("result").textContent], { type: "text/plain" }),
  );
  a.download = "budget.txt";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
};
// Share only explicitly enumerated fields. Use a fragment so inputs stay out of server logs.
function fields(unit) {
  return [
    "unit",
    "count",
    "budget",
    "fx",
    ...(unit === "0"
      ? ["in", "out", "a", "b", "aIn", "aOut", "bIn", "bOut"]
      : ["qty", "aPrice", "bPrice"]),
    ...["migration", "reserve"].filter((id) => $(id)),
  ];
}
$("share").onclick = () => {
  const params = new URLSearchParams();
  for (const id of fields($("unit").value))
    if ($(id).value) params.set(id, $(id).value);
  $("link").value = location.origin + location.pathname + "#" + params;
  $("link").hidden = false;
  $("link").select();
};
populate();
if (location.hash.length < 1024) {
  const params = new URLSearchParams(location.hash.slice(1));
  const ids = fields(params.get("unit"));
  if (
    params.has("unit") &&
    [...params].every(
      ([id, v]) =>
        ids.includes(id) &&
        params.getAll(id).length === 1 &&
        ($(id).tagName === "SELECT"
          ? [...$(id).options].some((o) => o.value === v)
          : /^\d{1,9}(\.\d{1,8})?$/.test(v) &&
            Number(v) >= Number($(id).min) &&
            Number(v) <= Number($(id).max) &&
            ($(id).step !== "1" || Number.isInteger(+v))),
    )
  ) {
    for (const [id, v] of params) $(id).value = v;
    for (const key of plans) {
      const row = dataset.days[dataset.snapshot][$(key).value];
      if (
        row &&
        (+$(key + "In").value !== row[0] || +$(key + "Out").value !== row[1])
      )
        $(key).value = "";
    }
  }
}
render();
