/**
 * A chart to look into: an xy chart with zoom, pan and export.
 *
 *   explore(el, opts)   opts as for xy, plus { file: 'revenue', minSpan: 4 }
 *
 * A tool row goes in front of the chart's box: zoom in, zoom out, move earlier and later, show all, a line that
 * says which stretch is on show, and Export (PNG picture, SVG drawing, CSV data). Dragging across the chart
 * zooms to that stretch. Everything in the tool row works from the keyboard. The PNG and SVG carry the chart's
 * colours as they are on screen. Returns { redraw, range(from, to), reset() }.
 *
 * Icons used here: i-zoom-in i-zoom-out i-chevron-left i-chevron-right i-maximize-2 i-download i-image
 * i-file-code i-file-spreadsheet
 */
import { $, html, icon } from '../core/dom.js';
import { xy } from './cartesian.js';
import { remember, download } from './export.js';

let n0 = 0;

export function explore(el, opts) {
  const id = `vx${++n0}`;
  const N = opts.labels.length;
  const min = Math.max(2, opts.minSpan || 4);
  const st = { a: 0, b: N - 1 };
  const view = { ...opts, labels: opts.labels.slice(), series: opts.series.map((s) => ({ ...s, values: s.values.slice() })) };
  // what is saved as CSV is the stretch on show
  remember(el, view);
  const hasBars = opts.series.some((s) => s.type === 'bar');
  const hasRight = opts.series.some((s) => s.axis === 'right');

  const bar = html`<div class="vx-bar" role="toolbar" aria-label="${`${opts.label || 'Chart'} tools`}" aria-controls="${id}">
    <div class="vx-g">
      <button type="button" class="btn btn-light btn-icon btn-sm" data-vx="in" aria-label="Zoom in" data-tip="Zoom in">
        ${icon('zoom-in')}
      </button>
      <button type="button" class="btn btn-light btn-icon btn-sm" data-vx="out" aria-label="Zoom out" data-tip="Zoom out">
        ${icon('zoom-out')}
      </button>
      <button type="button" class="btn btn-light btn-icon btn-sm vx-dir" data-vx="back" aria-label="Move earlier" data-tip="Earlier">
        ${icon('chevron-left')}
      </button>
      <button type="button" class="btn btn-light btn-icon btn-sm vx-dir" data-vx="fwd" aria-label="Move later" data-tip="Later">
        ${icon('chevron-right')}
      </button>
      <button type="button" class="btn btn-light btn-sm" data-vx="all">${icon('maximize-2')}Show all</button>
    </div>
    <span class="vx-range" aria-live="polite"></span>
    <div class="dropdown">
      <button type="button" class="btn btn-neutral btn-sm" data-bs-toggle="dropdown" aria-expanded="false">
        ${icon('download')}Export
      </button>
      <div class="dropdown-menu dropdown-menu-end pop">
        <button type="button" class="dropdown-item" data-vx="png">${icon('image')}PNG picture</button>
        <button type="button" class="dropdown-item" data-vx="svg">${icon('file-code')}SVG drawing</button>
        <button type="button" class="dropdown-item" data-vx="csv">${icon('file-spreadsheet')}CSV data</button>
      </div>
    </div>
  </div>`.firstElementChild;
  el.before(bar);
  el.id = el.id || id;
  bar.setAttribute('aria-controls', el.id);
  el.classList.add('vx-box');
  const brush = Object.assign(document.createElement('div'), { className: 'vx-brush' });
  brush.setAttribute('aria-hidden', 'true');
  el.append(brush);
  if (window.Ombri?.initTips) window.Ombri.initTips(bar);

  const redraw = xy(el, view);

  function apply() {
    view.labels = opts.labels.slice(st.a, st.b + 1);
    opts.series.forEach((s, i) => {
      view.series[i].values = s.values.slice(st.a, st.b + 1);
    });
    redraw();
    const all = st.a === 0 && st.b === N - 1;
    $('.vx-range', bar).textContent = all
      ? `All ${N}: ${opts.labels[0]} to ${opts.labels[N - 1]}`
      : `${opts.labels[st.a]} to ${opts.labels[st.b]}, ${st.b - st.a + 1} of ${N}`;
    $('[data-vx="all"]', bar).disabled = all;
    $('[data-vx="out"]', bar).disabled = all;
    $('[data-vx="in"]', bar).disabled = st.b - st.a + 1 <= min;
    $('[data-vx="back"]', bar).disabled = st.a === 0;
    $('[data-vx="fwd"]', bar).disabled = st.b === N - 1;
  }
  function range(a, b) {
    let lo = Math.max(0, Math.min(a, b));
    let hi = Math.min(N - 1, Math.max(a, b));
    if (hi - lo + 1 < min) {
      const mid = (lo + hi) / 2;
      lo = Math.max(0, Math.round(mid - min / 2));
      hi = Math.min(N - 1, lo + min - 1);
      lo = Math.max(0, hi - min + 1);
    }
    st.a = lo;
    st.b = hi;
    apply();
  }

  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-vx]');
    if (!b) return;
    const span = st.b - st.a + 1;
    const k = b.dataset.vx;
    if (k === 'in') range(st.a + Math.floor(span / 4), st.b - Math.floor(span / 4));
    else if (k === 'out') range(st.a - Math.ceil(span / 2), st.b + Math.ceil(span / 2));
    else if (k === 'back') {
      const by = Math.min(st.a, Math.max(1, Math.floor(span / 2)));
      range(st.a - by, st.b - by);
    } else if (k === 'fwd') {
      const by = Math.min(N - 1 - st.b, Math.max(1, Math.floor(span / 2)));
      range(st.a + by, st.b + by);
    } else if (k === 'all') range(0, N - 1);
    else if (k === 'csv' || k === 'svg' || k === 'png') download(el, k, { file: opts.file || 'chart' });
  });

  // drag across the plot to zoom to that stretch
  const indexAt = (clientX) => {
    const svgEl = $(':scope > svg', el);
    const r = svgEl.getBoundingClientRect();
    const W = r.width;
    const gl = 44;
    const gr = hasRight ? 44 : 8;
    const cw = W - gl - gr;
    const n = st.b - st.a + 1;
    const px = clientX - r.left - gl;
    const i = hasBars ? Math.floor((px / cw) * n) : Math.round((px / cw) * (n - 1));
    return st.a + Math.max(0, Math.min(n - 1, i));
  };
  let drag = null;
  el.addEventListener('pointerdown', (e) => {
    if (e.button !== 0 || e.pointerType === 'touch' || e.target.closest('button, a, .vtip')) return;
    const r = el.getBoundingClientRect();
    drag = { x: e.clientX, left: r.left };
    el.setPointerCapture(e.pointerId);
  });
  el.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const x1 = Math.min(drag.x, e.clientX) - drag.left;
    const x2 = Math.max(drag.x, e.clientX) - drag.left;
    brush.style.setProperty('--bx', `${x1}px`);
    brush.style.setProperty('--bw', `${x2 - x1}px`);
    brush.classList.toggle('on', x2 - x1 > 6);
  });
  const stop = (e) => {
    if (!drag) return;
    const moved = Math.abs(e.clientX - drag.x) > 12;
    brush.classList.remove('on');
    if (moved) range(indexAt(drag.x), indexAt(e.clientX));
    drag = null;
  };
  el.addEventListener('pointerup', stop);
  el.addEventListener('pointercancel', () => {
    drag = null;
    brush.classList.remove('on');
  });

  apply();
  return { redraw, range, reset: () => range(0, N - 1) };
}
