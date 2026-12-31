/**
 * Radar chart. opts: { axes: ['Speed', …], series: [{ name, values, color }], max, label, legend: element }
 * Values share one scale from 0 to max (default: the nice top of the largest value).
 */
import { svg } from '../core/dom.js';
import { frame, tooltip, legend, mount, polar, tok, niceScale } from './base.js';

/** Draws a radar chart into el (see the header above) */
export function radar(el, opts) {
  const hidden = new Set();
  const draw = () => {
    const f = frame(el, opts.label || 'Radar chart', 'viz-radar');
    if (!f) return;
    const { s, W, H } = f;
    const n = opts.axes.length;
    const cx = W / 2;
    const cy = H / 2 + 4;
    const R = Math.min(W / 2 - 64, H / 2 - 24);
    const max = opts.max || niceScale(Math.max(...opts.series.flatMap((se) => se.values))).max;
    const step = 360 / n;
    const rings = [0.25, 0.5, 0.75, 1].map(
      (k) => svg`<polygon class="vrg" points="${opts.axes.map((_, i) => polar(cx, cy, R * k, i * step).join(',')).join(' ')}"></polygon>`,
    );
    const spokes = opts.axes.map((a, i) => {
      const [x, y] = polar(cx, cy, R, i * step);
      const [tx, ty] = polar(cx, cy, R + 16, i * step);
      const anchor = Math.abs(tx - cx) < 6 ? 'middle' : tx > cx ? 'start' : 'end';
      return svg`<line class="vrs" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"></line><text class="vra" x="${tx}" y="${ty + 4}" text-anchor="${anchor}">${a}</text>`;
    });
    const shapes = opts.series
      .filter((se) => !hidden.has(se.name))
      .map((se, j) => {
        const pts = se.values.map((v, i) => polar(cx, cy, (Math.min(v, max) / max) * R, i * step));
        return svg`<g class="vrp" data-var-c="${tok(se.color)}" data-var-d="${j * 120}ms"><polygon points="${pts.map((p) => p.join(',')).join(' ')}"><title>${se.name}</title></polygon>
          ${pts.map((p, i) => svg`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" data-i="${i}" data-s="${se.name}"><title>${se.name}, ${opts.axes[i]}: ${se.values[i]}</title></circle>`)}</g>`;
      });
    s.append(svg`${rings}${spokes}${shapes}`);
    const tip = tooltip(el);
    s.onpointerover = (e) => {
      const c = e.target.closest('circle[data-i]');
      if (!c) return;
      const i = +c.dataset.i;
      const box = el.getBoundingClientRect();
      tip.show(
        e.clientX - box.left,
        e.clientY - box.top,
        opts.axes[i],
        opts.series.filter((se) => !hidden.has(se.name)).map((se) => ({ name: se.name, value: String(se.values[i]), color: se.color })),
      );
    };
    s.onpointerleave = () => tip.hide();
  };
  const redraw = mount(el, draw);
  legend(opts.legend, opts.series, hidden, redraw);
  return redraw;
}
