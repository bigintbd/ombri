/**
 * Shared parts of Ombri's chart set: scales, number formats, the chart frame, the tooltip,
 * legend toggles and redraw on resize.
 *
 * Colours are token names ('--ch-1', '--good') and reach each mark as the custom property --c,
 * so every chart follows the colour scheme, the seed colour and dark mode with no redraw.
 * Charts are drawn in left-to-right coordinates; their labels stay left to right in RTL.
 */
import { $, html, render, fmt, onResize } from '../core/dom.js';

/** The six chart colours, as token names; series take them in turn */
export const PALETTE = ['--ch-1', '--ch-2', '--ch-3', '--ch-4', '--ch-5', '--ch-6'];
/** A token name as a CSS value: tok('--ch-2') is var(--ch-2); no name gives the first chart colour */
export const tok = (t) => `var(${t || '--ch-1'})`;
/** The palette colour for series i, wrapping after six */
export const colorAt = (i) => PALETTE[i % PALETTE.length];

let uid = 0;
/** A new id for a chart’s gradients, clip paths and labels, unique on the page */
export const nextId = () => `v${++uid}`;

/**
 * Linked hover. Charts given the same opts.sync name follow one another: hovering a category in one shows
 * the hover line, band and dots at the same category in the others, matched by its label, so charts over the
 * same months line up even when one shows fewer. Returns { peer, send(label), end() }; a chart sets peer.at
 * and peer.clear each time it draws. A chart drawn again in the same box takes its old place in the group.
 */
const linkGroups = new Map();
export function linked(el, name) {
  const peer = { at() {}, clear() {} };
  if (!name) return { peer, send() {}, end() {} };
  if (!linkGroups.has(name)) linkGroups.set(name, new Map());
  const group = linkGroups.get(name);
  group.set(el, peer);
  const others = (fn) =>
    group.forEach((p, box) => {
      if (!box.isConnected) group.delete(box);
      else if (p !== peer) fn(p);
    });
  return { peer, send: (label) => others((p) => p.at(label)), end: () => others((p) => p.clear()) };
}

/** A "nice" axis: top value and step that read as round numbers */
export function niceScale(maxValue, ticks = 4, minValue = 0) {
  const span = Math.max(maxValue - minValue, 1e-9);
  const raw = (span * 1.06) / ticks;
  const mag = 10 ** Math.floor(Math.log10(raw));
  const f = raw / mag;
  const step = mag * (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10);
  const min = Math.floor(minValue / step) * step;
  // drop empty steps at the top, so a round step never leaves half the chart blank
  const n = Math.min(ticks, Math.max(2, Math.ceil((maxValue * 1.02 - min) / step)));
  return { min, max: min + step * n, step, ticks: Array.from({ length: n + 1 }, (_, i) => min + step * i) };
}

/** Short and full number formats. o: { money, unit, pct, decimals } */
export function short(v, o = {}) {
  const a = Math.abs(v);
  const n = a >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : a >= 1000 ? `${+(v / 1000).toFixed(1)}k` : fmt(v, o.decimals || 0);
  return `${o.money ? '$' : ''}${n}${o.pct ? '%' : o.unit || ''}`;
}
/** A number in full with its separators, and $, % or a unit from o, for tooltips */
export function full(v, o = {}) {
  return `${o.money ? '$' : ''}${fmt(v, o.decimals || 0)}${o.pct ? '%' : o.unit || ''}`;
}

/** Replace the chart's SVG; returns it with its size. An element with no size yet returns null. */
export function frame(el, label, cls = '') {
  const W = Math.round(el.clientWidth);
  const H = Math.round(el.clientHeight);
  if (!W || !H) return null;
  $(':scope > svg', el)?.remove();
  const f = html`<svg class="viz${cls ? ` ${cls}` : ''}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"></svg>`;
  const s = f.firstElementChild;
  el.prepend(f);
  return { s, W, H };
}

/**
 * Tooltip inside a chart box. Content is a list of rows: [{ name, value, color }] under a title.
 * Placed through the custom properties --tx / --ty, clamped to the chart.
 */
export function tooltip(el) {
  const tip = $(':scope > .vtip', el) || el.appendChild(Object.assign(document.createElement('div'), { className: 'vtip' }));
  tip.setAttribute('aria-hidden', 'true');
  return {
    show(x, y, title, rows = []) {
      render(
        tip,
        html`${title ? html`<b class="vt-t">${title}</b>` : ''}${rows.map(
          (r) =>
            html`<span class="vt-r" data-var-c="${tok(r.color)}"
              ><i></i>${r.name ? html`<span>${r.name}</span>` : ''}<b>${r.value}</b></span
            >`,
        )}`,
      );
      const W = el.clientWidth;
      const w = tip.offsetWidth;
      const h = tip.offsetHeight;
      const left = Math.min(Math.max(x - w / 2, 0), Math.max(W - w, 0));
      const top = y - h - 12 < 0 ? y + 16 : y - h - 12;
      tip.style.setProperty('--tx', `${left}px`);
      tip.style.setProperty('--ty', `${top}px`);
      tip.classList.add('show');
    },
    hide() {
      tip.classList.remove('show');
    },
  };
}

/**
 * Legend whose items toggle series on and off. items: [{ name, color }]; hidden is a Set of names
 * the chart reads; onChange() redraws. With toggle false the legend only labels.
 */
export function legend(el, items, hidden, onChange, toggle = true) {
  if (!el) return;
  render(
    el,
    html`${items.map((it) =>
      toggle
        ? html`<button
            type="button"
            class="vl-i"
            data-var-c="${tok(it.color)}"
            aria-pressed="${String(!hidden.has(it.name))}"
            data-name="${it.name}"
          >
            <i class="${it.dashed ? 'dash' : ''}"></i>${it.name}
          </button>`
        : html`<span class="vl-i" data-var-c="${tok(it.color)}"><i class="${it.dashed ? 'dash' : ''}"></i>${it.name}</span>`,
    )}`,
  );
  if (!toggle || el.dataset.bound) return;
  el.dataset.bound = '1';
  el.addEventListener('click', (e) => {
    const b = e.target.closest('.vl-i');
    if (!b) return;
    const name = b.dataset.name;
    const on = hidden.has(name);
    // keep at least one series on
    if (!on && el.querySelectorAll('.vl-i[aria-pressed="true"]').length === 1) return;
    if (on) hidden.delete(name);
    else hidden.add(name);
    b.setAttribute('aria-pressed', String(on));
    onChange();
  });
}

/**
 * Draw now, and again whenever the box changes size (layout, density, text size, sidebar). While the
 * sidebar moves the page width, the chart keeps the size it was drawn at and redraws once it settles.
 * Returns a function that redraws on demand, for example after new data.
 */
export function mount(el, draw) {
  let last = '';
  const run = (force) => {
    const key = `${el.clientWidth}x${el.clientHeight}`;
    if (!force && key === last) return;
    last = key;
    draw();
  };
  onResize(el, () => run(false));
  run(true);
  return () => run(true);
}

/** Rounded-top bar path; for a horizontal bar the round end is on the right */
export function barPath(x, y, w, h, r, horizontal = false) {
  if (w <= 0 || h <= 0) return '';
  if (horizontal) {
    const rr = Math.min(r, h / 2, w);
    return `M${x},${y} H${x + w - rr} Q${x + w},${y} ${x + w},${y + rr} V${y + h - rr} Q${x + w},${y + h} ${x + w - rr},${y + h} H${x} Z`;
  }
  const rr = Math.min(r, w / 2, h);
  return `M${x},${y + h} V${y + rr} Q${x},${y} ${x + rr},${y} H${x + w - rr} Q${x + w},${y} ${x + w},${y + rr} V${y + h} Z`;
}

/** Monotone cubic curve through the points (no overshoot between samples) */
export function smooth(pts) {
  const n = pts.length;
  if (n < 2) return n ? `M${pts[0][0]},${pts[0][1]}` : '';
  const dx = [];
  const m = [];
  const t = [];
  for (let i = 0; i < n - 1; i++) {
    dx[i] = pts[i + 1][0] - pts[i][0];
    m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i];
  }
  t[0] = m[0];
  t[n - 1] = m[n - 2];
  for (let i = 1; i < n - 1; i++) t[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (!m[i]) {
      t[i] = 0;
      t[i + 1] = 0;
      continue;
    }
    const a = t[i] / m[i];
    const b = t[i + 1] / m[i];
    const q = a * a + b * b;
    if (q > 9) {
      const k = 3 / Math.sqrt(q);
      t[i] = k * a * m[i];
      t[i + 1] = k * b * m[i];
    }
  }
  let d = `M${pts[0][0]},${pts[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const h3 = dx[i] / 3;
    d += ` C${pts[i][0] + h3},${pts[i][1] + t[i] * h3} ${pts[i + 1][0] - h3},${pts[i + 1][1] - t[i + 1] * h3} ${pts[i + 1][0]},${pts[i + 1][1]}`;
  }
  return d;
}

/** Point on a circle, angle in degrees clockwise from 12 o'clock */
export function polar(cx, cy, r, deg) {
  const a = ((deg - 90) * Math.PI) / 180;
  return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
}

/** Ring segment path between two angles (degrees), outer radius R, inner radius r, rounded ends */
export function arcPath(cx, cy, R, r, a0, a1) {
  const sweep = Math.min(a1 - a0, 359.99);
  const large = sweep > 180 ? 1 : 0;
  const [x0, y0] = polar(cx, cy, R, a0);
  const [x1, y1] = polar(cx, cy, R, a0 + sweep);
  if (r <= 0) return `M${cx},${cy} L${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} Z`;
  const [x2, y2] = polar(cx, cy, r, a0 + sweep);
  const [x3, y3] = polar(cx, cy, r, a0);
  return `M${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r},${r} 0 ${large} 0 ${x3},${y3} Z`;
}

/** Colour key for heatmaps and maps: low value, a gradient bar and high value, written into el */
export function colorKey(el, color, min, max, opts = {}) {
  if (!el) return;
  render(
    el,
    html`<span class="tn">${full(min, opts)}</span><i class="vkey" data-var-c="${tok(color)}"></i
      ><span class="tn">${full(max, opts)}</span>`,
  );
}
