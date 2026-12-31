/**
 * Finance and planning charts.
 *
 *   candle(el, opts)     candlesticks (open, high, low, close) with optional volume bars under them.
 *                        opts: { labels, items: [{ o, h, l, c }], volume: [n], up: '--ok', down: '--bad', label, money, decimals }
 *   boxplot(el, opts)    box plots: the middle half as a box, the median as a line, whiskers to the lowest and highest
 *                        value, and dots for outliers. opts: { labels, items: [{ min, q1, median, q3, max, out: [n] }],
 *                        color, label, money, unit }
 *   range(el, opts)      a band from a low to a high line (a forecast range, a day's low and high) with an optional line
 *                        through it. opts: { labels, low: [n], high: [n], mid: [n], color, midColor, names: { band, mid },
 *                        legend, label, money, unit }
 *   gantt(el, opts)      a timeline of bars on a date axis, one row each, with a share done and a today line.
 *                        opts: { rows: [{ name, start: Date, end: Date, done (0-100), color }], from: Date, to: Date,
 *                        today: Date, label, nameWidth }
 *   polarArea(el, opts)  slices of equal angle whose radius shows the value. opts: { items: [{ name, value, color }],
 *                        legend, label, money, unit }
 *
 * All five follow the colour scheme through token names, redraw when their box changes size and show a tooltip on
 * hover. Candles, box plots and ranges take opts.sync like xy(): charts with the same name hover together. Like the rest of the chart set they draw left to right, also in right-to-left languages.
 */
import { $, $$, html, svg, render } from '../core/dom.js';
import { niceScale, short, full, frame, tooltip, legend, mount, polar, arcPath, smooth, tok, colorAt, linked } from './base.js';

const PAD_T = 14;
const PAD_B = 28;
const DAY = 86400000;

/* ---------- Shared: a value axis on the left, category labels under the plot, a hover band ---------- */
function axes(s, W, H, labels, lo, hi, opts, plotBottom = H - PAD_B) {
  const few = H < 170 ? 2 : 4;
  const S = niceScale(hi, few, lo);
  const gl = 48;
  const cw = W - gl - 8;
  const ch = plotBottom - PAD_T;
  const n = labels.length;
  const slot = cw / n;
  const x = (i) => gl + slot * (i + 0.5);
  const y = (v) => PAD_T + ch - ((v - S.min) / (S.max - S.min)) * ch;
  const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(cw / 56))));
  s.append(svg`${S.ticks.map((t) => svg`<line class="vg" x1="${gl}" x2="${W - 8}" y1="${y(t)}" y2="${y(t)}"></line>`)}
    ${S.ticks.map((t) => svg`<text class="va" x="${gl - 8}" y="${y(t) + 4}" text-anchor="end">${short(t, opts)}</text>`)}
    ${labels.map((l, i) => (i % every === 0 ? svg`<text class="vx" x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>` : ''))}
    <rect class="vband" y="${PAD_T}" height="${H - PAD_B - PAD_T}" width="${slot}"></rect>`);
  return { gl, cw, ch, slot, x, y, S };
}
/** Hover over a category axis: moves the band and calls show(i, cx); link (from linked()) follows other charts */
function hover(el, s, W, H, a, labels, link, show) {
  s.append(svg`<rect class="vhit" x="${a.gl}" width="${a.cw}" height="${H}"></rect>`);
  const tip = tooltip(el);
  const band = $('.vband', s);
  const hit = $('.vhit', s);
  const n = labels.length;
  const place = (i) => {
    band.setAttribute('x', a.x(i) - a.slot / 2);
    s.classList.add('hover');
  };
  link.peer.at = (label) => {
    const i = labels.indexOf(label);
    if (i < 0) s.classList.remove('hover');
    else place(i);
  };
  link.peer.clear = () => s.classList.remove('hover');
  hit.onpointermove = (e) => {
    const box = s.getBoundingClientRect();
    const px = ((e.clientX - box.left) / box.width) * W - a.gl;
    const i = Math.max(0, Math.min(n - 1, Math.floor(px / a.slot)));
    place(i);
    show(tip, i, (a.x(i) / W) * el.clientWidth);
    link.send(labels[i]);
  };
  hit.onpointerleave = () => {
    s.classList.remove('hover');
    tip.hide();
    link.end();
  };
}

/* ---------- Candlesticks ---------- */
export function candle(el, opts) {
  const up = opts.up || '--ok';
  const down = opts.down || '--bad';
  const link = linked(el, opts.sync);
  const draw = () => {
    const f = frame(el, opts.label || 'Candlestick chart', 'viz-candle');
    if (!f) return;
    const { s, W, H } = f;
    const items = opts.items;
    const n = items.length;
    // with volume, the price takes the top three quarters and the volume the rest
    const volH = opts.volume ? Math.round((H - PAD_T - PAD_B) * 0.22) : 0;
    const priceBottom = H - PAD_B - (volH ? volH + 8 : 0);
    const lo = Math.min(...items.map((d) => d.l));
    const hi = Math.max(...items.map((d) => d.h));
    const a = axes(s, W, H, opts.labels, lo - (hi - lo) * 0.04, hi, opts, priceBottom);
    const bw = Math.max(3, Math.min(14, a.slot * 0.62));
    const vmax = opts.volume ? Math.max(...opts.volume) : 1;
    const marks = items.map((d, i) => {
      const rise = d.c >= d.o;
      const cx = a.x(i);
      const top = a.y(Math.max(d.o, d.c));
      const h = Math.max(1, Math.abs(a.y(d.o) - a.y(d.c)));
      const vol = opts.volume
        ? svg`<rect class="vvol" data-var-c="${tok(rise ? up : down)}" x="${cx - bw / 2}" y="${H - PAD_B - (opts.volume[i] / vmax) * volH}" width="${bw}" height="${(opts.volume[i] / vmax) * volH}" rx="2"></rect>`
        : '';
      return svg`<g class="vcd ${rise ? 'up' : 'down'}" data-var-c="${tok(rise ? up : down)}" data-var-d="${i * 14}ms">
        <line class="vwick" x1="${cx}" x2="${cx}" y1="${a.y(d.h)}" y2="${a.y(d.l)}"></line>
        <rect class="vbody" x="${cx - bw / 2}" y="${top}" width="${bw}" height="${h}" rx="1.5"></rect>
      </g>${vol}`;
    });
    s.append(svg`${marks}`);
    hover(el, s, W, H, a, opts.labels, link, (tip, i, px) => {
      const d = items[i];
      const o = { ...opts, decimals: opts.decimals ?? 2 };
      tip.show(px, (a.y(d.h) / H) * el.clientHeight, opts.labels[i], [
        { name: 'Open', value: full(d.o, o), color: d.c >= d.o ? up : down },
        { name: 'High', value: full(d.h, o), color: d.c >= d.o ? up : down },
        { name: 'Low', value: full(d.l, o), color: d.c >= d.o ? up : down },
        { name: 'Close', value: full(d.c, o), color: d.c >= d.o ? up : down },
        ...(opts.volume ? [{ name: 'Volume', value: short(opts.volume[i]), color: '--muted' }] : []),
      ]);
    });
    const last = items[n - 1];
    s.setAttribute(
      'aria-label',
      `${opts.label || 'Candlestick chart'}: last close ${full(last.c, { ...opts, decimals: opts.decimals ?? 2 })}`,
    );
  };
  return mount(el, draw);
}

/* ---------- Box plots ---------- */
export function boxplot(el, opts) {
  const color = opts.color || '--ch-1';
  const link = linked(el, opts.sync);
  const draw = () => {
    const f = frame(el, opts.label || 'Box plot', 'viz-box');
    if (!f) return;
    const { s, W, H } = f;
    const items = opts.items;
    const lo = Math.min(...items.map((d) => Math.min(d.min, ...(d.out || []))));
    const hi = Math.max(...items.map((d) => Math.max(d.max, ...(d.out || []))));
    const a = axes(s, W, H, opts.labels, Math.max(0, lo - (hi - lo) * 0.1), hi, opts);
    const bw = Math.max(8, Math.min(40, a.slot * 0.5));
    const marks = items.map((d, i) => {
      const cx = a.x(i);
      return svg`<g class="vbx" data-var-c="${tok(d.color || color)}" data-var-d="${i * 40}ms">
        <line class="vwhisk" x1="${cx}" x2="${cx}" y1="${a.y(d.max)}" y2="${a.y(d.q3)}"></line>
        <line class="vwhisk" x1="${cx}" x2="${cx}" y1="${a.y(d.q1)}" y2="${a.y(d.min)}"></line>
        <line class="vwhisk" x1="${cx - bw / 4}" x2="${cx + bw / 4}" y1="${a.y(d.max)}" y2="${a.y(d.max)}"></line>
        <line class="vwhisk" x1="${cx - bw / 4}" x2="${cx + bw / 4}" y1="${a.y(d.min)}" y2="${a.y(d.min)}"></line>
        <rect class="vbxb" x="${cx - bw / 2}" y="${a.y(d.q3)}" width="${bw}" height="${Math.max(1, a.y(d.q1) - a.y(d.q3))}" rx="4"></rect>
        <line class="vmed" x1="${cx - bw / 2}" x2="${cx + bw / 2}" y1="${a.y(d.median)}" y2="${a.y(d.median)}"></line>
        ${(d.out || []).map((v) => svg`<circle class="vout" cx="${cx}" cy="${a.y(v)}" r="3"></circle>`)}
      </g>`;
    });
    s.append(svg`${marks}`);
    hover(el, s, W, H, a, opts.labels, link, (tip, i, px) => {
      const d = items[i];
      const c = d.color || color;
      tip.show(px, (a.y(d.max) / H) * el.clientHeight, opts.labels[i], [
        { name: 'Highest', value: full(d.max, opts), color: c },
        { name: 'Upper quarter', value: full(d.q3, opts), color: c },
        { name: 'Median', value: full(d.median, opts), color: c },
        { name: 'Lower quarter', value: full(d.q1, opts), color: c },
        { name: 'Lowest', value: full(d.min, opts), color: c },
        ...(d.out?.length ? [{ name: 'Outliers', value: d.out.map((v) => short(v, opts)).join(', '), color: '--muted' }] : []),
      ]);
    });
  };
  return mount(el, draw);
}

/* ---------- Range area ---------- */
export function range(el, opts) {
  const color = opts.color || '--ch-1';
  const midColor = opts.midColor || color;
  const names = { band: 'Range', mid: 'Value', ...opts.names };
  const link = linked(el, opts.sync);
  const draw = () => {
    const f = frame(el, opts.label || 'Range chart', 'viz-range');
    if (!f) return;
    const { s, W, H } = f;
    const lo = Math.min(...opts.low);
    const hi = Math.max(...opts.high);
    const a = axes(s, W, H, opts.labels, Math.max(0, lo - (hi - lo) * 0.15), hi, opts);
    const top = opts.high.map((v, i) => [a.x(i), a.y(v)]);
    const bottom = opts.low.map((v, i) => [a.x(i), a.y(v)]);
    const upper = smooth(top);
    const lower = smooth(bottom.slice().reverse());
    const band = `${upper} L${lower.slice(1)} Z`;
    const mid = opts.mid ? opts.mid.map((v, i) => [a.x(i), a.y(v)]) : null;
    s.append(svg`<path class="vrng" data-var-c="${tok(color)}" d="${band}"></path>
      <path class="vrng-e" data-var-c="${tok(color)}" d="${upper}"></path>
      <path class="vrng-e" data-var-c="${tok(color)}" d="${smooth(bottom)}"></path>
      ${mid ? svg`<path class="vln" data-var-c="${tok(midColor)}" d="${smooth(mid)}"></path>` : ''}
      ${mid ? svg`<circle class="vdot" r="4.5" data-var-c="${tok(midColor)}"></circle>` : ''}`);
    hover(el, s, W, H, a, opts.labels, link, (tip, i, px) => {
      const dot = $('.vdot', s);
      if (dot && mid) {
        dot.setAttribute('cx', mid[i][0]);
        dot.setAttribute('cy', mid[i][1]);
      }
      tip.show(px, (a.y(opts.high[i]) / H) * el.clientHeight, opts.labels[i], [
        ...(opts.mid ? [{ name: names.mid, value: full(opts.mid[i], opts), color: midColor }] : []),
        { name: names.band, value: `${short(opts.low[i], opts)} to ${short(opts.high[i], opts)}`, color },
      ]);
    });
  };
  const redraw = mount(el, draw);
  legend(opts.legend, [{ name: names.band, color }, ...(opts.mid ? [{ name: names.mid, color: midColor }] : [])], new Set(), redraw, false);
  return redraw;
}

/* ---------- Timeline (gantt) ---------- */
export function gantt(el, opts) {
  const fmtDay = (d) => d.toLocaleString('en', { month: 'short', day: 'numeric' });
  const draw = () => {
    const f = frame(el, opts.label || 'Timeline', 'viz-gantt');
    if (!f) return;
    const { s, W, H } = f;
    const rows = opts.rows;
    const from = +opts.from;
    const to = +opts.to;
    const nameW = Math.min(opts.nameWidth || 140, W * 0.36);
    const cw = W - nameW - 8;
    const rowH = (H - PAD_B) / rows.length;
    const bh = Math.max(8, Math.min(18, rowH * 0.56));
    const x = (d) => nameW + ((Math.min(Math.max(+d, from), to) - from) / (to - from)) * cw;
    // a tick each week, labelled every other week when space is short
    const ticks = [];
    for (let t = from; t <= to; t += 7 * DAY) ticks.push(t);
    const every = Math.max(1, Math.ceil(ticks.length / Math.max(2, Math.floor(cw / 64))));
    const grid = ticks.map(
      (t, i) => svg`<line class="vg" x1="${x(t)}" x2="${x(t)}" y1="0" y2="${H - PAD_B}"></line>
        ${i % every === 0 ? svg`<text class="vx" x="${x(t)}" y="${H - 8}" text-anchor="middle">${fmtDay(new Date(t))}</text>` : ''}`,
    );
    const bars = rows.map((r, i) => {
      const cy = rowH * (i + 0.5);
      const x0 = x(r.start);
      const w = Math.max(4, x(r.end) - x0);
      const c = r.color || colorAt(i);
      const done = Math.max(0, Math.min(100, r.done ?? 0));
      return svg`<text class="vn" x="0" y="${cy + 4}">${r.name}</text>
        <g class="vgt" data-i="${i}" data-var-c="${tok(c)}" data-var-d="${i * 40}ms">
          <rect class="vgt-b" x="${x0}" y="${cy - bh / 2}" width="${w}" height="${bh}" rx="${bh / 2}"></rect>
          <rect class="vgt-d" x="${x0}" y="${cy - bh / 2}" width="${(w * done) / 100}" height="${bh}" rx="${bh / 2}"></rect>
          <title>${r.name}: ${fmtDay(r.start)} to ${fmtDay(r.end)}, ${done}% done</title>
        </g>`;
    });
    const today = opts.today && +opts.today >= from && +opts.today <= to ? x(opts.today) : null;
    s.append(svg`${grid}${bars}
      ${today === null ? '' : svg`<line class="vtoday" x1="${today}" x2="${today}" y1="0" y2="${H - PAD_B}"></line><text class="vtoday-t" x="${today + 4}" y="10">Today</text>`}`);
    const tip = tooltip(el);
    s.onpointerover = (e) => {
      const g = e.target.closest('.vgt');
      if (!g) return;
      const r = rows[g.dataset.i];
      const box = el.getBoundingClientRect();
      tip.show(e.clientX - box.left, e.clientY - box.top, r.name, [
        { name: 'From', value: fmtDay(r.start), color: r.color || colorAt(+g.dataset.i) },
        { name: 'To', value: fmtDay(r.end), color: r.color || colorAt(+g.dataset.i) },
        { name: 'Done', value: `${r.done ?? 0}%`, color: r.color || colorAt(+g.dataset.i) },
      ]);
    };
    s.onpointerleave = () => tip.hide();
  };
  return mount(el, draw);
}

/* ---------- Polar area ---------- */
export function polarArea(el, opts) {
  const draw = () => {
    const f = frame(el, opts.label || 'Polar area chart', 'viz-polar');
    if (!f) return;
    const { s, W, H } = f;
    const items = opts.items;
    const max = Math.max(...items.map((it) => it.value)) || 1;
    const R = Math.min(W, H) / 2 - 8;
    const cx = W / 2;
    const cy = H / 2;
    const sweep = 360 / items.length;
    // the area of a slice, not its radius, follows the value, so a value twice as big looks twice as big
    const rOf = (v) => R * Math.sqrt(v / max);
    const rings = [0.25, 0.5, 0.75, 1].map((k) => svg`<circle class="vpr" cx="${cx}" cy="${cy}" r="${R * Math.sqrt(k)}"></circle>`);
    const segs = items.map(
      (it, i) =>
        svg`<path class="vseg vpa" data-i="${i}" data-var-c="${tok(it.color || colorAt(i))}" data-var-d="${i * 60}ms" d="${arcPath(cx, cy, rOf(it.value), 0, i * sweep + 1, (i + 1) * sweep - 1)}"><title>${it.name}: ${full(it.value, opts)}</title></path>`,
    );
    const spokes = items.map((_, i) => {
      const [px, py] = polar(cx, cy, R, i * sweep);
      return svg`<line class="vpr" x1="${cx}" y1="${cy}" x2="${px}" y2="${py}"></line>`;
    });
    s.append(svg`${rings}${spokes}${segs}`);
    const tip = tooltip(el);
    s.onpointerover = (e) => {
      const p = e.target.closest('.vpa');
      if (!p) return;
      lift(+p.dataset.i);
      const it = items[p.dataset.i];
      const box = el.getBoundingClientRect();
      tip.show(e.clientX - box.left, e.clientY - box.top, it.name, [
        { value: full(it.value, opts), color: it.color || colorAt(+p.dataset.i) },
      ]);
    };
    s.onpointerleave = () => {
      lift(-1);
      tip.hide();
    };
  };
  const lift = (i) => {
    $$('.vpa', el).forEach((p) => p.classList.toggle('up', +p.dataset.i === i));
    if (opts.legend) $$('li', opts.legend).forEach((li, j) => li.classList.toggle('up', j === i));
  };
  if (opts.legend) {
    const total = opts.items.reduce((a, it) => a + it.value, 0) || 1;
    render(
      opts.legend,
      html`${opts.items.map(
        (it, i) =>
          html`<li data-var-c="${tok(it.color || colorAt(i))}">
            <i></i><span>${it.name}</span><b class="tn">${short(it.value, opts)}</b
            ><small class="tn">${Math.round((it.value / total) * 100)}%</small>
          </li>`,
      )}`,
    );
    $$('li', opts.legend).forEach((li, i) => {
      li.addEventListener('pointerenter', () => lift(i));
      li.addEventListener('pointerleave', () => lift(-1));
    });
  }
  return mount(el, draw);
}
