/**
 * Scatter and bubble chart.
 * opts: { series: [{ name, color, points: [{ x, y, r, label }] }], x: { label, money, unit, pct }, y: { label, … },
 *         bubble: true (point radius from r), label, legend: element }
 */
import { svg } from '../core/dom.js';
import { frame, tooltip, legend, mount, niceScale, short, full, tok } from './base.js';

/** Draws a scatter or bubble chart into el (see the header above) */
export function scatter(el, opts) {
  const hidden = new Set();
  const draw = () => {
    const f = frame(el, opts.label || 'Scatter chart', 'viz-scatter');
    if (!f) return;
    const { s, W, H } = f;
    const series = opts.series.filter((se) => !hidden.has(se.name));
    const all = opts.series.flatMap((se) => se.points);
    const X = niceScale(Math.max(...all.map((p) => p.x)), 4, opts.x.min || 0);
    const Y = niceScale(Math.max(...all.map((p) => p.y)), 4, opts.y.min || 0);
    const rMax = Math.max(...all.map((p) => p.r || 1));
    const gl = opts.y.label ? 64 : 48;
    const gb = 40;
    const cw = W - gl - 14;
    const ch = H - gb - 12;
    const px = (v) => gl + ((v - X.min) / (X.max - X.min)) * cw;
    const py = (v) => 12 + ch - ((v - Y.min) / (Y.max - Y.min)) * ch;
    const grid = [
      ...Y.ticks.map(
        (t) => svg`<line class="vg" x1="${gl}" x2="${W - 14}" y1="${py(t)}" y2="${py(t)}"></line>
        <text class="va" x="${gl - 8}" y="${py(t) + 4}" text-anchor="end">${short(t, opts.y)}</text>`,
      ),
      ...X.ticks.map((t) => svg`<text class="vx" x="${px(t)}" y="${12 + ch + 18}" text-anchor="middle">${short(t, opts.x)}</text>`),
    ];
    const titles = svg`<text class="vat" x="${gl + cw / 2}" y="${H - 4}" text-anchor="middle">${opts.x.label}</text>
      <text class="vat" x="${-(12 + ch / 2)}" y="12" transform="rotate(-90)" text-anchor="middle">${opts.y.label}</text>`;
    const dots = series.flatMap((se, j) =>
      se.points.map((p, i) => {
        const r = opts.bubble ? 4 + Math.sqrt((p.r || 1) / rMax) * 13 : 5;
        return svg`<circle class="vpt" cx="${px(p.x)}" cy="${py(p.y)}" r="${r}" data-var-c="${tok(se.color)}" data-var-d="${(j * se.points.length + i) * 18}ms"
          data-s="${opts.series.indexOf(se)}" data-i="${i}"><title>${p.label || se.name}: ${full(p.x, opts.x)}, ${full(p.y, opts.y)}</title></circle>`;
      }),
    );
    s.append(svg`${grid}${titles}${dots}`);
    const tip = tooltip(el);
    s.onpointerover = (e) => {
      const c = e.target.closest('.vpt');
      if (!c) return;
      const se = opts.series[c.dataset.s];
      const p = se.points[c.dataset.i];
      const rows = [
        { name: opts.x.label, value: full(p.x, opts.x), color: se.color },
        { name: opts.y.label, value: full(p.y, opts.y), color: se.color },
      ];
      if (opts.bubble && opts.r) rows.push({ name: opts.r.label, value: full(p.r, opts.r), color: se.color });
      const box = el.getBoundingClientRect();
      tip.show(e.clientX - box.left, e.clientY - box.top, p.label || se.name, rows);
    };
    s.onpointerleave = () => tip.hide();
  };
  const redraw = mount(el, draw);
  legend(opts.legend, opts.series, hidden, redraw, opts.series.length > 1);
  return redraw;
}
