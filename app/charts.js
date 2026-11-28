// Canvas charts, drawn in code — no chart library, no network.
// Every chart reads the same shape: { labels: [...], values: [...], unit }.

export const INK = '#1b2a4a';
export const VERMILION = '#c0392b';
export const TEAL = '#0f766e';
export const AMBER = '#b45309';
export const GRID = '#e3ddd0';
export const MUTED = '#6b7280';

function setup(canvas) {
  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();
  const w = Math.max(280, Math.round(rect.width));
  const h = Math.round(canvas.height || 260);
  canvas.width = w * dpr;
  canvas.height = h * dpr;
  const ctx = canvas.getContext('2d');
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  return { ctx, w, h };
}

function niceTicks(min, max, count) {
  if (min === max) { min -= 1; max += 1; }
  const span = max - min;
  const stepRaw = span / count;
  const mag = Math.pow(10, Math.floor(Math.log10(stepRaw)));
  const norm = stepRaw / mag;
  const step = (norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10) * mag;
  const lo = Math.floor(min / step) * step;
  const hi = Math.ceil(max / step) * step;
  const ticks = [];
  for (let v = lo; v <= hi + step / 2; v += step) ticks.push(v);
  return { lo, hi, ticks };
}

function fmt(v) {
  if (Math.abs(v) >= 100) return String(Math.round(v));
  if (Number.isInteger(v)) return String(v);
  return v.toFixed(1);
}

function axes(ctx, w, h, pad, yMin, yMax, labels, formatValue) {
  const { ticks, lo, hi } = niceTicks(yMin, yMax, 4);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.strokeStyle = GRID;
  ctx.lineWidth = 1;
  const plotW = w - pad.l - pad.r;
  const plotH = h - pad.t - pad.b;
  const y = (v) => pad.t + plotH - ((v - lo) / (hi - lo)) * plotH;
  for (const t of ticks) {
    const yy = y(t);
    ctx.beginPath();
    ctx.moveTo(pad.l, yy);
    ctx.lineTo(w - pad.r, yy);
    ctx.stroke();
    ctx.textAlign = 'right';
    ctx.fillText(formatValue ? formatValue(t) : fmt(t), pad.l - 8, yy + 4);
  }
  ctx.textAlign = 'center';
  labels.forEach((lab, i) => {
    const x = pad.l + (plotW * (labels.length === 1 ? 0.5 : i / (labels.length - 1)));
    ctx.fillText(String(lab), x, h - 8);
  });
  return { y, plotW, plotH };
}

// Line chart with points and value labels.
export function lineChart(canvas, series, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const pad = { l: 52, r: 16, t: 14, b: 26 };
  const values = series.values;
  const min = opts.yMin !== undefined ? opts.yMin : Math.min(...values, 0);
  const max = opts.yMax !== undefined ? opts.yMax : Math.max(...values, 0);
  const { y, plotW } = axes(ctx, w, h, pad, min, max, series.labels, opts.format);
  const x = (i) => pad.l + (plotW * (values.length === 1 ? 0.5 : i / (values.length - 1)));
  const color = opts.color || VERMILION;
  ctx.strokeStyle = color;
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  values.forEach((v, i) => (i === 0 ? ctx.moveTo(x(i), y(v)) : ctx.lineTo(x(i), y(v))));
  ctx.stroke();
  ctx.fillStyle = color;
  values.forEach((v, i) => {
    ctx.beginPath();
    ctx.arc(x(i), y(v), 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = INK;
    ctx.font = 'bold 11px system-ui, sans-serif';
    // Keep end labels inside the canvas: left-align the first, right-align the last.
    ctx.textAlign = i === 0 ? 'left' : i === values.length - 1 ? 'right' : 'center';
    ctx.fillText(opts.format ? opts.format(v) : fmt(v), x(i), y(v) - 9);
    ctx.fillStyle = color;
  });
  if (opts.zeroLine !== false && min < 0 && max > 0) {
    ctx.strokeStyle = '#9ca3af';
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(pad.l, y(0));
    ctx.lineTo(w - pad.r, y(0));
    ctx.stroke();
    ctx.setLineDash([]);
  }
}

// Vertical bar chart.
export function barChart(canvas, series, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const pad = { l: 52, r: 16, t: 24, b: 26 };
  const values = series.values;
  const min = opts.yMin !== undefined ? opts.yMin : Math.min(0, ...values);
  const max = opts.yMax !== undefined ? opts.yMax : Math.max(...values);
  const { y, plotW, plotH } = axes(ctx, w, h, pad, min, max, series.labels, opts.format);
  const slot = plotW / values.length;
  const color = opts.color || INK;
  ctx.font = 'bold 11px system-ui, sans-serif';
  values.forEach((v, i) => {
    const bx = pad.l + slot * i + slot * 0.18;
    const bw = slot * 0.64;
    const y0 = y(0);
    const yv = y(v);
    ctx.fillStyle = opts.colors ? opts.colors[i] : color;
    ctx.fillRect(bx, Math.min(y0, yv), bw, Math.abs(y0 - yv));
    ctx.fillStyle = INK;
    ctx.textAlign = 'center';
    ctx.fillText(opts.format ? opts.format(v) : fmt(v), bx + bw / 2, Math.min(y0, yv) - 6);
  });
  return plotH;
}

// Donut chart with a centre label.
export function donutChart(canvas, slices, opts = {}) {
  const { ctx, w, h } = setup(canvas);
  const cx = w / 2;
  const cy = h / 2;
  const r = Math.min(w, h) / 2 - 14;
  const inner = r * 0.62;
  const total = slices.reduce((s, p) => s + p.value, 0);
  let a0 = -Math.PI / 2;
  for (const s of slices) {
    const a1 = a0 + (s.value / total) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, a0, a1);
    ctx.closePath();
    ctx.fillStyle = s.color;
    ctx.fill();
    a0 = a1;
  }
  ctx.beginPath();
  ctx.arc(cx, cy, inner, 0, Math.PI * 2);
  ctx.fillStyle = '#faf7f0';
  ctx.fill();
  ctx.fillStyle = INK;
  ctx.font = 'bold 20px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.fillText(opts.centre || '', cx, cy - 2);
  ctx.font = '11px system-ui, sans-serif';
  ctx.fillStyle = MUTED;
  ctx.fillText(opts.centreSub || '', cx, cy + 16);
}

// Horizontal bars (for age structure / shares).
export function hbarChart(canvas, rows, opts = {}) {
  const { ctx, w } = setup(canvas);
  const rowH = 34;
  const h = rows.length * rowH + 8;
  canvas.height = h * (window.devicePixelRatio || 1);
  ctx.setTransform(window.devicePixelRatio || 1, 0, 0, window.devicePixelRatio || 1, 0, 0);
  const max = Math.max(...rows.map((r) => r.value));
  ctx.font = '12px system-ui, sans-serif';
  rows.forEach((r, i) => {
    const y = i * rowH + 8;
    ctx.fillStyle = INK;
    ctx.textAlign = 'left';
    ctx.fillText(r.label, 0, y + 12);
    const barX = 150;
    const barW = w - barX - 64;
    ctx.fillStyle = '#e9e2d3';
    ctx.fillRect(barX, y, barW, 16);
    ctx.fillStyle = r.color || VERMILION;
    ctx.fillRect(barX, y, (barW * r.value) / max, 16);
    ctx.fillStyle = INK;
    ctx.font = 'bold 12px system-ui, sans-serif';
    ctx.fillText(`${r.value.toFixed(1)}%`, barX + barW + 8, y + 13);
    ctx.font = '12px system-ui, sans-serif';
  });
  return h;
}
