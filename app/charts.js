// Small chart builders drawn as inline SVG or CSS bars from the
// household's figures: budget-vs-actual bars, a spending donut, and
// progress bars for savings goals.

const NS = "http://www.w3.org/2000/svg";

function el(tag, attrs, text) {
  const node = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) node.setAttribute(k, v);
  if (text !== undefined) node.textContent = text;
  return node;
}

/** Horizontal budget-vs-actual bars: rows = [{label, budget, spent, color}]. */
export function budgetBars(rows) {
  const wrap = document.createElement("div");
  wrap.className = "budget-bars";
  for (const r of rows) {
    const pct = r.budget > 0 ? Math.min(100, (r.spent / r.budget) * 100) : 0;
    const over = r.spent > r.budget;
    const row = document.createElement("div");
    row.className = "budget-row";
    const head = document.createElement("div");
    head.className = "budget-head";
    const name = document.createElement("span");
    name.className = "budget-name";
    name.textContent = r.label;
    const figs = document.createElement("span");
    figs.className = "budget-figs";
    figs.textContent = `$${r.spent.toFixed(0)} of $${r.budget.toFixed(0)}${over ? " — over" : ""}`;
    head.append(name, figs);
    const track = document.createElement("div");
    track.className = "bar-track";
    const fill = document.createElement("div");
    fill.className = "bar-fill";
    fill.style.width = `${pct}%`;
    fill.style.background = over ? "#b23a2e" : r.color;
    track.appendChild(fill);
    row.append(head, track);
    wrap.appendChild(row);
  }
  return wrap;
}

/** A donut of shares: slices = [{label, value, color}], returns SVG + legend. */
export function donut(slices, centerLabel) {
  const total = slices.reduce((s, d) => s + d.value, 0) || 1;
  const size = 200;
  const cx = size / 2;
  const cy = size / 2;
  const rOuter = 88;
  const rInner = 56;
  const svg = el("svg", { viewBox: `0 0 ${size} ${size}`, class: "donut", role: "img", "aria-label": centerLabel });
  let angle = -Math.PI / 2;
  for (const d of slices) {
    const sweep = (d.value / total) * Math.PI * 2;
    if (sweep <= 0) continue;
    const a0 = angle;
    const a1 = angle + sweep;
    const large = sweep > Math.PI ? 1 : 0;
    const p = (r, a) => `${(cx + r * Math.cos(a)).toFixed(2)} ${(cy + r * Math.sin(a)).toFixed(2)}`;
    const path = `M ${p(rOuter, a0)} A ${rOuter} ${rOuter} 0 ${large} 1 ${p(rOuter, a1)} L ${p(rInner, a1)} A ${rInner} ${rInner} 0 ${large} 0 ${p(rInner, a0)} Z`;
    svg.appendChild(el("path", { d: path, fill: d.color }));
    angle = a1;
  }
  svg.appendChild(el("text", { x: cx, y: cy - 4, "text-anchor": "middle", class: "donut-center" }, centerLabel));
  svg.appendChild(el("text", { x: cx, y: cy + 16, "text-anchor": "middle", class: "donut-sub" }, `$${total.toFixed(0)} spent`));
  return svg;
}

/** Legend rows for the donut. */
export function legend(slices) {
  const total = slices.reduce((s, d) => s + d.value, 0) || 1;
  const list = document.createElement("ul");
  list.className = "legend";
  for (const d of slices) {
    const li = document.createElement("li");
    const dot = document.createElement("span");
    dot.className = "legend-dot";
    dot.style.background = d.color;
    const text = document.createElement("span");
    text.textContent = `${d.label} — $${d.value.toFixed(0)} (${((d.value / total) * 100).toFixed(0)}%)`;
    li.append(dot, text);
    list.appendChild(li);
  }
  return list;
}

/** A progress bar with a percentage label. */
export function progressBar(pct, color) {
  const track = document.createElement("div");
  track.className = "bar-track tall";
  const fill = document.createElement("div");
  fill.className = "bar-fill";
  fill.style.width = `${Math.max(0, Math.min(100, pct))}%`;
  fill.style.background = color;
  track.appendChild(fill);
  return track;
}
