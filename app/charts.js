// Charts, drawn as plain SVG strings. No library: the site's first load stays small
// and every chart is just markup the browser paints.

import { money0 } from './format.js';

// Six bars, income vs spending, one pair per month. Values are dollars.
export function barChart(rows) {
  const W = 720, H = 300, padL = 56, padB = 30, padT = 18;
  const max = Math.max(...rows.flatMap((r) => [r.income, r.spent])) * 1.08;
  const plotW = W - padL - 16, plotH = H - padT - padB;
  const slot = plotW / rows.length;
  const barW = Math.min(34, slot / 3.4);
  const y = (v) => padT + plotH - (v / max) * plotH;
  let grid = '';
  for (let g = 0; g <= 4; g++) {
    const v = (max / 1.08 / 4) * g;
    const gy = y(v);
    grid += `<line x1="${padL}" y1="${gy}" x2="${W - 16}" y2="${gy}" stroke="#e5ddcb" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#6b6558">$${Math.round(v).toLocaleString()}</text>`;
  }
  let bars = '';
  rows.forEach((r, i) => {
    const cx = padL + slot * i + slot / 2;
    bars += `<rect x="${cx - barW - 3}" y="${y(r.income)}" width="${barW}" height="${plotH - (y(r.income) - padT)}" rx="3" fill="#2d4a33"/>` +
      `<rect x="${cx + 3}" y="${y(r.spent)}" width="${barW}" height="${plotH - (y(r.spent) - padT)}" rx="3" fill="#c96f4a"/>` +
      `<text x="${cx}" y="${H - 10}" text-anchor="middle" font-size="12" fill="#3c3a33">${r.month}</text>`;
  });
  return `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Income versus spending, last six months" class="chart">${grid}${bars}</svg>`;
}

// Donut of spending by jar for one month. segments: [{label, value, color}].
export function donut(segments) {
  const total = segments.reduce((s, x) => s + x.value, 0) || 1;
  const R = 84, C = 2 * Math.PI * R;
  let off = 0, rings = '', legend = '';
  for (const s of segments) {
    const frac = s.value / total;
    const len = frac * C;
    rings += `<circle cx="100" cy="100" r="${R}" fill="none" stroke="${s.color}" stroke-width="26" stroke-dasharray="${len.toFixed(1)} ${(C - len).toFixed(1)}" stroke-dashoffset="${(-off).toFixed(1)}"/>`;
    off += len;
    legend += `<li><span class="sw" style="background:${s.color}"></span>${s.label}<b>${money0(s.value)}</b></li>`;
  }
  const svg = `<svg viewBox="0 0 200 200" role="img" aria-label="Spending by jar" class="donut"><circle cx="100" cy="100" r="${R}" fill="none" stroke="#efe8d8" stroke-width="26"/><g transform="rotate(-90 100 100)">${rings}</g><text x="100" y="96" text-anchor="middle" font-size="15" fill="#6b6558">spent</text><text x="100" y="118" text-anchor="middle" font-size="20" font-weight="700" fill="#243024">${money0(total)}</text></svg>`;
  return `<div class="donut-wrap">${svg}<ul class="legend">${legend}</ul></div>`;
}

// A horizontal fill bar for one jar. pct is 0..1 (over 1 means over budget).
export function jarBar(p, color, over) {
  const w = Math.min(100, Math.round(p * 100));
  return `<div class="bar" role="img" aria-label="${Math.round(p * 100)} percent of budget used"><div class="fill${over ? ' over' : ''}" style="width:${w}%;background:${color}"></div></div>`;
}
