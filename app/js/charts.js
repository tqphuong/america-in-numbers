// Tiny SVG chart builders — no library, so the first load stays small.
// Each returns an SVG string with labelled axes, gridlines and value labels.

const INK = '#1c2733';
const MUTED = '#5a6a7a';
const LINE = '#ddd6c9';
const NAVY = '#0b2a4a';
const RED = '#b31942';
const TEAL = '#177e70';
const GOLD = '#c9a227';

function esc(s) {
  return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

/** Line/area chart for [x, y] pairs. opts: {w,h,color,yLabel,formatY,fill} */
export function lineChart(points, opts = {}) {
  const w = opts.w || 680, h = opts.h || 300;
  const padL = 52, padR = 16, padT = 14, padB = 34;
  const xs = points.map((p) => p[0]), ys = points.map((p) => p[1]);
  const x0 = Math.min(...xs), x1 = Math.max(...xs);
  let y0 = Math.min(...ys), y1 = Math.max(...ys);
  if (opts.yZero) y0 = Math.min(0, y0);
  const pad = (y1 - y0) * 0.12 || 1; y1 += pad; if (!opts.yZero) y0 -= pad * 0.4;
  const X = (x) => padL + ((x - x0) / (x1 - x0)) * (w - padL - padR);
  const Y = (y) => padT + (1 - (y - y0) / (y1 - y0)) * (h - padT - padB);
  const fmt = opts.formatY || ((v) => String(Math.round(v)));
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || 'line chart')}">`;
  for (let i = 0; i <= 4; i++) {
    const v = y0 + ((y1 - y0) * i) / 4, y = Y(v);
    s += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${LINE}" stroke-width="1"/>`;
    s += `<text x="${padL - 7}" y="${y + 4}" font-size="11.5" fill="${MUTED}" text-anchor="end">${esc(fmt(v))}</text>`;
  }
  const tickEvery = Math.max(1, Math.round(points.length / 6));
  points.forEach((p, i) => {
    if (i % tickEvery !== 0 && i !== points.length - 1) return;
    s += `<text x="${X(p[0])}" y="${h - 12}" font-size="11.5" fill="${MUTED}" text-anchor="middle">${p[0]}</text>`;
  });
  const d = points.map((p, i) => `${i ? 'L' : 'M'}${X(p[0]).toFixed(1)},${Y(p[1]).toFixed(1)}`).join(' ');
  const color = opts.color || NAVY;
  if (opts.fill !== false) {
    s += `<path d="${d} L${X(x1).toFixed(1)},${Y(y0)} L${X(x0).toFixed(1)},${Y(y0)} Z" fill="${color}" opacity="0.10"/>`;
  }
  s += `<path d="${d}" fill="none" stroke="${color}" stroke-width="2.6" stroke-linejoin="round"/>`;
  const last = points[points.length - 1];
  s += `<circle cx="${X(last[0])}" cy="${Y(last[1])}" r="4.5" fill="${color}"/>`;
  s += `<text x="${X(last[0]) - 6}" y="${Y(last[1]) - 10}" font-size="13" font-weight="700" fill="${INK}" text-anchor="end">${esc(fmt(last[1]))}</text>`;
  if (opts.yLabel) s += `<text x="${padL}" y="${padT - 2}" font-size="11.5" fill="${MUTED}">${esc(opts.yLabel)}</text>`;
  return s + '</svg>';
}

/** Vertical bars for [label, value] pairs. opts: {w,h,color,formatY} */
export function barChart(pairs, opts = {}) {
  const w = opts.w || 680, h = opts.h || 300;
  const padL = 52, padR = 12, padT = 20, padB = 34;
  const max = Math.max(...pairs.map((p) => p[1])) * 1.12;
  const min = Math.min(0, ...pairs.map((p) => p[1])) * 1.12;
  const bw = (w - padL - padR) / pairs.length;
  const Y = (v) => padT + (1 - (v - min) / (max - min)) * (h - padT - padB);
  const fmt = opts.formatY || ((v) => String(Math.round(v)));
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || 'bar chart')}">`;
  for (let i = 0; i <= 4; i++) {
    const v = min + ((max - min) * i) / 4, y = Y(v);
    s += `<line x1="${padL}" y1="${y}" x2="${w - padR}" y2="${y}" stroke="${LINE}"/>`;
    s += `<text x="${padL - 7}" y="${y + 4}" font-size="11.5" fill="${MUTED}" text-anchor="end">${esc(fmt(v))}</text>`;
  }
  pairs.forEach((p, i) => {
    const x = padL + i * bw + bw * 0.16, width = bw * 0.68;
    const top = Y(Math.max(p[1], 0)), bottom = Y(Math.min(p[1], 0));
    const color = p[1] < 0 ? RED : (opts.color || TEAL);
    s += `<rect x="${x.toFixed(1)}" y="${top.toFixed(1)}" width="${width.toFixed(1)}" height="${Math.max(1, bottom - top).toFixed(1)}" rx="3" fill="${color}"/>`;
    s += `<text x="${(x + width / 2).toFixed(1)}" y="${h - 12}" font-size="11.5" fill="${MUTED}" text-anchor="middle">${esc(p[0])}</text>`;
    s += `<text x="${(x + width / 2).toFixed(1)}" y="${(p[1] < 0 ? bottom + 15 : top - 5).toFixed(1)}" font-size="11" font-weight="600" fill="${INK}" text-anchor="middle">${esc(fmt(p[1]))}</text>`;
  });
  return s + '</svg>';
}

/** Horizontal share bars for {name, share} rows, sorted as given. */
export function shareBars(rows, opts = {}) {
  const w = opts.w || 680;
  const rowH = 27, h = rows.length * rowH + 8;
  const labelW = 235, valW = 52;
  const max = Math.max(...rows.map((r) => r.share));
  let s = `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(opts.aria || 'share bars')}">`;
  rows.forEach((r, i) => {
    const y = i * rowH + 4;
    const bw = ((w - labelW - valW) * r.share) / max;
    s += `<text x="0" y="${y + 15}" font-size="13" fill="${INK}">${esc(r.name)}</text>`;
    s += `<rect x="${labelW}" y="${y + 3}" width="${Math.max(2, bw).toFixed(1)}" height="13" rx="3" fill="${i === 0 ? GOLD : NAVY}" opacity="${i === 0 ? 1 : 0.82}"/>`;
    s += `<text x="${labelW + bw + 7}" y="${y + 15}" font-size="12.5" font-weight="600" fill="${INK}">${r.share}%</text>`;
  });
  return s + '</svg>';
}
