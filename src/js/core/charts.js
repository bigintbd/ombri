/**
 * Ombri charts: small SVG charts drawn from data and coloured by the theme's tokens.
 * Colours are passed as token names ('--ch-1') and reach the SVG as the custom property --c,
 * so the charts follow the colour scheme, the seed colour and dark mode with no redraw.
 *
 *   area(el, opts)   line and area chart with an optional dotted comparison line, value axis and tooltip
 *   bars(el, opts)   grouped bars; returns { left, slot, plotBottom } so a page can mark a range
 *   ring(svg, list, items)  donut ring plus a legend with share bars
 *   wave(svg, pct)   wavy progress line for a hero card
 *   countUp(node, to, opts) number that counts up once
 *   tabs(el, onPick) segmented tabs with a sliding indicator; returns a function that re-places it
 */
import { $, $$, html, svg, render, fmt, reducedMotion } from './dom.js';

let uid = 0;
const tokenVar = (token) => `var(${token})`;

/** Monotone cubic curve through the points (no overshoot between samples) */
export function smooth(pts) {
  const n = pts.length;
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
    const s = a * a + b * b;
    if (s > 9) {
      const k = 3 / Math.sqrt(s);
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

/** Top of the value axis, rounded so the three gridlines read as round numbers (25k, 50k, 75k) */
function niceMax(v) {
  const rawStep = (v * 1.08) / 4;
  const mag = 10 ** Math.floor(Math.log10(rawStep));
  const f = rawStep / mag;
  return 4 * mag * (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10);
}
const short = (v, o) =>
  (o.money ? '$' : '') + (v >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : v >= 1000 ? `${+(v / 1000).toFixed(1)}k` : fmt(v)) + (o.unit || '');
const full = (v, o) => (o.money ? '$' : '') + fmt(Math.round(v)) + (o.unit || '');

const GUTTER = 44; // room for the value axis
const PAD_T = 12;
const PAD_B = 28;

function grid(W, ch, max, opts) {
  const ys = [1, 2, 3].map((k) => PAD_T + (ch / 4) * k);
  return {
    lines: ys.map((y) => svg`<line class="ch-grid" x1="0" x2="${W}" y1="${y}" y2="${y}"></line>`),
    labels: ys.map((y, k) => svg`<text class="ch-axis" x="0" y="${y - 6}">${short(max * (1 - (k + 1) / 4), opts)}</text>`),
  };
}

/**
 * Area chart. opts: { labels, series: [{ name, values, color: '--ch-1' }, { name, values, color: '--ch-2' }],
 * money, unit, label, animate }. The second series is drawn as a dotted comparison line.
 */
export function area(el, opts) {
  const W = el.clientWidth;
  const H = el.clientHeight;
  if (!W || !H) return;
  const id = el.dataset.chartId || (el.dataset.chartId = String(++uid));
  const [main, comp] = opts.series;
  const cur = main.values;
  const all = opts.series.flatMap((s) => s.values);
  const ch = H - PAD_B - PAD_T;
  const max = niceMax(Math.max(...all));
  const x = (i) => GUTTER + (i / (cur.length - 1)) * (W - GUTTER - 6);
  const y = (v) => PAD_T + ch - (v / max) * ch;
  const P = cur.map((v, i) => [x(i), y(v)]);
  const Q = comp ? comp.values.map((v, i) => [x(i), y(v)]) : null;
  const every = cur.length > 12 ? Math.ceil(cur.length / 7) : (W - GUTTER) / cur.length < 44 ? 2 : 1;
  const g = grid(W, ch, max, opts);
  const xLabels = opts.labels.map((l, i) =>
    i % every === 0 ? svg`<text class="ch-x${i === 0 ? ' ch-x-start' : ''}" x="${x(i)}" y="${H - 6}">${l}</text>` : '',
  );
  const line = smooth(P);
  const root = html`<svg
    viewBox="0 0 ${W} ${H}"
    role="img"
    aria-label="${opts.label || 'Chart'}"
    data-var-c="${tokenVar(main.color)}"
  ></svg>`;
  const s = root.firstElementChild;
  s.append(svg`<defs>
      <linearGradient class="ch-grad" id="ag${id}" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-opacity=".35"></stop><stop offset="1" stop-opacity="0"></stop></linearGradient>
      <filter id="gl${id}" x="-10%" y="-40%" width="120%" height="180%"><feGaussianBlur stdDeviation="9"></feGaussianBlur></filter></defs>
    ${g.lines}${xLabels}
    ${Q ? svg`<path class="ch-comp" d="${smooth(Q)}" data-var-c="${tokenVar(comp.color)}"></path>` : ''}
    <path class="ch-area" d="${line} L${x(cur.length - 1)},${PAD_T + ch} L${x(0)},${PAD_T + ch} Z" fill="url(#ag${id})"></path>
    <path class="ch-glow" d="${line}" filter="url(#gl${id})" transform="translate(0 6)"></path>
    <path class="ch-line" d="${line}" pathLength="1"></path>
    ${g.labels}
    <line class="ch-guide" y1="${PAD_T}" y2="${PAD_T + ch}"></line>
    <circle class="ch-dot" r="9"></circle>
    <rect class="ch-hit" width="${W}" height="${H}"></rect>`);
  const tip = $('.tip', el) || el.appendChild(Object.assign(document.createElement('div'), { className: 'tip' }));
  $('svg', el)?.remove();
  el.prepend(root);
  const guide = $('.ch-guide', s);
  const dot = $('.ch-dot', s);
  const ln = $('.ch-line', s);
  if (!reducedMotion() && opts.animate !== false) {
    ln.classList.add('draw');
    requestAnimationFrame(() => requestAnimationFrame(() => ln.classList.add('drawn')));
  }
  $('.ch-hit', s).addEventListener('pointermove', (e) => {
    const box = s.getBoundingClientRect();
    const i = Math.max(0, Math.min(cur.length - 1, Math.round(((e.clientX - box.left - GUTTER) / (W - GUTTER - 6)) * (cur.length - 1))));
    const [px, py] = P[i];
    guide.setAttribute('x1', px);
    guide.setAttribute('x2', px);
    dot.setAttribute('cx', px);
    dot.setAttribute('cy', py);
    s.classList.add('hover');
    render(
      tip,
      html`${opts.labels[i]}<b>${full(cur[i], opts)}</b>${comp ? html`<span>${comp.name}: ${full(comp.values[i], opts)}</span>` : ''}`,
    );
    tip.style.left = `${Math.min(Math.max(px, 70), W - 70)}px`;
    tip.style.top = `${py}px`;
    tip.classList.add('show');
  });
  $('.ch-hit', s).addEventListener('pointerleave', () => {
    s.classList.remove('hover');
    tip.classList.remove('show');
  });
}

/** Grouped bars with rounded tops. opts: { labels, series: [{ name, values, color }], money, unit, label } */
export function bars(el, opts) {
  const W = el.clientWidth;
  const H = el.clientHeight;
  if (!W || !H) return null;
  const ch = H - PAD_B - PAD_T;
  const n = opts.labels.length;
  const k = opts.series.length;
  const max = niceMax(Math.max(...opts.series.flatMap((s) => s.values)));
  const slot = (W - GUTTER) / n;
  const bw = Math.min(18, (slot - 10) / k);
  const gap = 3;
  const g = grid(W, ch, max, opts);
  const groups = opts.labels.map((l, i) => {
    const cx = GUTTER + slot * i + slot / 2;
    const x0 = cx - (k * bw + (k - 1) * gap) / 2;
    const rects = opts.series.map((se, j) => {
      const v = se.values[i];
      const h = (v / max) * ch;
      const x = x0 + j * (bw + gap);
      const top = PAD_T + ch - h;
      const r = Math.min(bw / 2, 6);
      return svg`<path class="bar-r" data-var-c="${tokenVar(se.color)}" data-var-d="${i * 30}ms" d="M${x},${PAD_T + ch} V${top + r} Q${x},${top} ${x + r},${top} H${x + bw - r} Q${x + bw},${top} ${x + bw},${top + r} V${PAD_T + ch} Z"><title>${l} ${se.name}: ${full(v, opts)}</title></path>`;
    });
    return svg`${rects}<text class="ch-x" x="${cx}" y="${H - 6}">${l}</text>`;
  });
  $('svg', el)?.remove();
  const root = html`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${opts.label || 'Bar chart'}"></svg>`;
  root.firstElementChild.append(svg`${g.lines}${groups}${g.labels}`);
  el.prepend(root);
  return { left: GUTTER, slot, plotBottom: PAD_T + ch };
}

/** Donut of rounded arcs plus a legend with share bars. items: [[name, value, '--token'], …] */
export function ring(svgEl, list, items) {
  const total = items.reduce((a, b) => a + b[1], 0);
  const r = 78;
  const C = 2 * Math.PI * r;
  const sw = 26;
  const gap = 10;
  let off = 0;
  const arcs = items.map(([, v, c], i) => {
    const arc = (v / total) * C;
    const dash = Math.max(arc - gap - sw, 0.1);
    const offset = -(off + (gap + sw) / 2);
    off += arc;
    return svg`<circle class="ring-seg" cx="100" cy="100" r="${r}" stroke-dasharray="${reducedMotion() ? dash : 0} ${C}" stroke-dashoffset="${offset}" data-dash="${dash}" data-var-c="${tokenVar(c)}" data-var-d="${150 + i * 110}ms"></circle>`;
  });
  render(svgEl, svg`${arcs}`);
  requestAnimationFrame(() =>
    requestAnimationFrame(() => $$('[data-dash]', svgEl).forEach((c) => c.setAttribute('stroke-dasharray', `${c.dataset.dash} ${C}`))),
  );
  const top = Math.max(...items.map((x) => x[1]));
  if (list) {
    render(
      list,
      html`${items.map(
        ([n, v, c]) =>
          html`<li data-var-c="${tokenVar(c)}">
            <i></i><span>${n}</span><span class="bar"><span data-var-w="${(v / top) * 100}%"></span></span
            ><b class="tn">${Math.round((v / total) * 100)}%</b>
          </li>`,
      )}`,
    );
  }
}

/** Wavy progress line for a hero card; pct is 0 to 1 */
export function wave(svgEl, pct) {
  const W = svgEl.clientWidth;
  const H = svgEl.clientHeight || 24;
  const L = 24;
  const A = 4.5;
  const mid = H / 2;
  if (!W) return;
  const id = svgEl.dataset.chartId || (svgEl.dataset.chartId = String(++uid));
  const end = W * pct;
  let d = `M${-L},${mid}`;
  for (let x = -L; x <= end + L; x += 2) d += ` L${x},${(mid + A * Math.sin((x / L) * Math.PI * 2)).toFixed(2)}`;
  svgEl.setAttribute('viewBox', `0 0 ${W} ${H}`);
  render(
    svgEl,
    svg`<defs><clipPath id="wc${id}"><rect x="0" y="0" width="${end}" height="${H}"></rect></clipPath></defs>
      <line class="wv-track" x1="${end + 10}" x2="${W}" y1="${mid}" y2="${mid}"></line>
      <circle class="wv-end" cx="${W - 3}" cy="${mid}" r="3.5"></circle>
      <g clip-path="url(#wc${id})"><path class="wv-line${reducedMotion() ? '' : ' wave-run'}" d="${d}"></path></g>`,
  );
}

/** Figures with thinner separators: "726,300" -> 726<i class="sep">,</i>300 */
export function figure(text) {
  return html`${String(text)
    .split(/([,.])/)
    .map((p) => (p === ',' || p === '.' ? html`<i class="sep">${p}</i>` : p))}`;
}

/** Number that counts up once. opts: { prefix, decimals } */
export function countUp(node, to, opts = {}) {
  const d = opts.decimals || 0;
  const put = (n) => render(node, html`${opts.prefix || ''}${figure(fmt(n, d))}`);
  if (reducedMotion()) {
    put(to);
    return;
  }
  const t0 = performance.now();
  const step = (t) => {
    const p = Math.min(1, (t - t0) / 1100);
    const e = 1 - (1 - p) ** 4;
    put(d ? to * e : Math.round(to * e));
    if (p < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/** Segmented tabs with a sliding indicator. onPick(value) gets the button's data-r. */
export function tabs(el, onPick) {
  const ind = $('.ind', el);
  const buttons = $$('button', el);
  const move = () => {
    const on = $('button.on', el);
    if (on && ind) {
      ind.style.left = `${on.offsetLeft}px`;
      ind.style.width = `${on.offsetWidth}px`;
    }
  };
  buttons.forEach((b) =>
    b.addEventListener('click', () => {
      buttons.forEach((x) => {
        x.classList.toggle('on', x === b);
        x.setAttribute('aria-pressed', String(x === b));
      });
      move();
      onPick(b.dataset.r);
    }),
  );
  buttons.forEach((x) => x.setAttribute('aria-pressed', String(x.classList.contains('on'))));
  return move;
}
