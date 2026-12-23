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
// Keep the eight decimal places of each quoted price and the per-million divisor.
// Budget comparisons, savings and whole-request limits must not depend on rounding.
const perMillion = 1_000_000n;
const priceScale = 100_000_000n;
const dollar = priceScale * perMillion;
function price(id) {
  number(id);
  const [whole, fraction = ""] = $(id).value.split(".");
  return BigInt(whole) * priceScale + BigInt(fraction.padEnd(8, "0"));
}
function money(amount, scale = dollar) {
  const whole = (amount / scale).toLocaleString("en-US");
  const fraction = (amount % scale)
    .toString()
    .padStart(scale.toString().length - 1, "0");
  return `${whole}.${fraction.replace(/0+$/, "").padEnd(2, "0")}`;
}
function calculate() {
  const token = $("unit").value === "0";
  const count = BigInt(number("count"));
  const budget = price("budget") * perMillion;
  const fx = $("fx").value || $("fx").validity.badInput ? price("fx") : null;
  const costs = plans.map((key) =>
    token
      ? BigInt(number("in")) * price(key + "In") +
        BigInt(number("out")) * price(key + "Out")
      : BigInt(number("qty")) * price(key + "Price") * perMillion,
  );
  const monthly = costs.map((cost) => cost * count);
  if (monthly.some((amount) => amount > 1_000_000_000_000n * dollar))
    throw Error("月费用超过一万亿美元，请缩小用量或单价。");
  const lines = plans.map((key, i) => {
    const id = token && $(key).value;
    const title = id
      ? `${id} · ${dataset.listed.includes(id) ? "目录列出" : "可用性待核对"}`
      : "手填或示例";
    const capacity =
      costs[i] === 0n ? "零成本不反推" : `约可用 ${budget / costs[i]} 次`;
    const converted = fx
      ? ` ≈ ${money(monthly[i] * fx, dollar * priceScale)} CNY`
      : "";
    const balance =
      monthly[i] > budget
        ? `超出预算 $${money(monthly[i] - budget)}`
        : `预算内 · 余 $${money(budget - monthly[i])}`;
    return `方案 ${key.toUpperCase()}　${title}\n单次 ${money(costs[i])} USD\n每月 $${money(monthly[i])}${converted}\n${balance} · ${capacity}`;
  });
  const delta = monthly[1] - monthly[0];
  const gap = delta < 0n ? -delta : delta;
  const ratio =
    monthly[1] === 0n
      ? "基准为零，不计算百分比"
      : ((Number(gap) / Number(monthly[1])) * 100).toLocaleString("zh-CN", {
          maximumFractionDigits: 4,
        }) + "%";
  lines.push(
    `B → A　${delta > 0n ? "每月节省" : delta < 0n ? "每月增加" : "持平"} $${money(gap)} · ${ratio}`,
  );
  if ($("migration")) {
    const oneTime = price("migration") * perMillion;
    const net = delta - oneTime;
    const first =
      net < 0n ? `首月多支出 $${money(-net)}` : `首月净节省 $${money(net)}`;
    const payback =
      delta > 0n
        ? `回本约 ${Number((Number(oneTime) / Number(delta)).toPrecision(6))} 个月`
        : "没有正向月节省，无法靠价差收回迁移费。";
    lines.push(`迁移后${first}\n${payback}`);
  }
  if ($("reserve")) {
    const scale = 100n * priceScale;
    const multiplier = scale + price("reserve");
    const totals = monthly.map((amount, i) => {
      const total = amount * multiplier;
      const extra = total - budget * scale;
      const result =
        extra > 0n ? `差 $${money(extra, dollar * scale)}` : "预算内";
      return `${plans[i].toUpperCase()} $${money(total, dollar * scale)} · ${result}`;
    });
    lines.push(`含 ${$("reserve").value}% 预留的月资金\n${totals.join("\n")}`);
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
form.onreset = () => {
  if (location.hash && location.protocol !== "file:")
    history.replaceState(null, "", location.pathname + location.search);
  $("update").textContent = "";
  setTimeout(() => {
    render();
  }, 0);
};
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
if (location.hash) {
  const params = new URLSearchParams(location.hash.slice(1, 1024));
  const ids = fields(params.get("unit"));
  if (
    location.hash.length < 1024 &&
    ids.every((id) => ["fx", "a", "b"].includes(id) || params.has(id)) &&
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
      ) {
        $(key).value = "";
        $("update").textContent =
          "分享单价与当前快照不同，保留链接中的数值并按手填价计算。";
      }
    }
  } else {
    $("update").textContent = "分享参数不完整或超出范围，已恢复示例。";
  }
}
render();
