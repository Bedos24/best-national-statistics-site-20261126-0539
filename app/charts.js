// NusaStat — tiny SVG chart helpers. No libraries, no network.

function fmt(n, digits = 2) {
  return Number(n).toLocaleString("id-ID", { maximumFractionDigits: digits, minimumFractionDigits: 0 });
}

export function lineChart(points, opts = {}) {
  const w = opts.width ?? 900, h = opts.height ?? 250;
  const padL = 46, padR = 14, padT = 16, padB = 30;
  const vals = points.map((p) => p.v);
  let min = Math.min(...vals), max = Math.max(...vals);
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  min -= span * 0.12; max += span * 0.12;
  const x = (i) => padL + (i * (w - padL - padR)) / Math.max(points.length - 1, 1);
  const y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${x(i).toFixed(1)},${y(p.v).toFixed(1)}`).join(" ");
  const area = `${path} L${x(points.length - 1).toFixed(1)},${h - padB} L${x(0).toFixed(1)},${h - padB} Z`;
  const grid = [0, 0.5, 1].map((t) => {
    const gv = min + (max - min) * t;
    return `<line x1="${padL}" y1="${y(gv)}" x2="${w - padR}" y2="${y(gv)}" class="grid"/><text x="${padL - 8}" y="${y(gv) + 4}" class="axis" text-anchor="end">${fmt(gv)}</text>`;
  }).join("");
  const dots = points.map((p, i) =>
    `<circle cx="${x(i)}" cy="${y(p.v)}" r="4" class="dot"><title>${p.label ?? p.year}: ${fmt(p.v)}</title></circle>` +
    `<text x="${x(i)}" y="${h - 10}" class="axis" text-anchor="middle">${p.label ?? p.year}</text>`).join("");
  const labels = points.map((p, i) =>
    `<text x="${x(i)}" y="${y(p.v) - 9}" class="vlab" text-anchor="middle">${fmt(p.v)}</text>`).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Grafik garis">${grid}<path d="${area}" class="area"/><path d="${path}" class="line" fill="none"/>${dots}${labels}</svg>`;
}

export function barChart(points, opts = {}) {
  const w = opts.width ?? 900, h = opts.height ?? 250;
  const padL = 46, padR = 14, padT = 22, padB = 30;
  const vals = points.map((p) => p.v);
  const lo = Math.min(0, ...vals), hi = Math.max(...vals);
  const y = (v) => padT + (1 - (v - lo) / (hi - lo)) * (h - padT - padB);
  const slot = (w - padL - padR) / points.length;
  const bw = Math.min(44, slot * 0.6);
  const bars = points.map((p, i) => {
    const cx = padL + slot * i + slot / 2;
    const neg = p.v < 0;
    return `<rect x="${(cx - bw / 2).toFixed(1)}" y="${y(Math.max(p.v, 0)).toFixed(1)}" width="${bw}" height="${Math.abs(y(p.v) - y(0)).toFixed(1)}" class="${neg ? "bar neg" : "bar"}"><title>${p.label ?? p.year}: ${fmt(p.v)}%</title></rect>` +
      `<text x="${cx}" y="${y(p.v) - 7}" class="vlab" text-anchor="middle">${fmt(p.v)}</text>` +
      `<text x="${cx}" y="${h - 10}" class="axis" text-anchor="middle">${p.label ?? p.year}</text>`;
  }).join("");
  const zero = `<line x1="${padL}" y1="${y(0)}" x2="${w - padR}" y2="${y(0)}" class="zero"/>`;
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Grafik batang">${zero}${bars}</svg>`;
}

export function hbarChart(rows, opts = {}) {
  const w = opts.width ?? 640, rowH = 34, h = rowH * rows.length + 16;
  const max = Math.max(...rows.map((r) => r.v));
  const bars = rows.map((r, i) => {
    const y = 8 + i * rowH;
    const bw = (r.v / max) * (w - 190);
    return `<text x="0" y="${y + 15}" class="axis">${r.label}</text>` +
      `<rect x="150" y="${y}" width="${Math.max(bw, 2)}" height="20" rx="4" class="bar"><title>${r.label}: ${fmt(r.v)}${opts.suffix ?? "%"}</title></rect>` +
      `<text x="${150 + Math.max(bw, 2) + 8}" y="${y + 15}" class="vlab">${fmt(r.v)}${opts.suffix ?? "%"}</text>`;
  }).join("");
  return `<svg viewBox="0 0 ${w} ${h}" class="chart" role="img" aria-label="Grafik batang horizontal">${bars}</svg>`;
}
