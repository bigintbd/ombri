/**
 * Heatmaps. Cell colour is the chart colour mixed into the surface by value (--v, 0-100%).
 *
 *   heatmap(el, opts)   a grid of rows by columns. opts: { rows, cols, values: [[…]], color, label, unit, money,
 *                       colEvery: label every nth column, scale: element for the colour key }
 *   calendar(el, opts)  one square per day in week columns, like a contribution graph.
 *                       opts: { start: Date (a Monday), values: [one per day], color, label, unit }
 */
import { svg } from '../core/dom.js';
import { frame, tooltip, mount, tok, full, colorKey } from './base.js';

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function heatmap(el, opts) {
  const flat = opts.values.flat();
  const min = Math.min(...flat);
  const max = Math.max(...flat);
  const draw = () => {
    const f = frame(el, opts.label || 'Heatmap', 'viz-heat');
    if (!f) return;
    const { s, W, H } = f;
    const gl = opts.rowWidth || 40;
    const gb = 22;
    const nr = opts.rows.length;
    const nc = opts.cols.length;
    const cw = (W - gl) / nc;
    const chh = (H - gb) / nr;
    const pad = Math.min(cw, chh) > 14 ? 2 : 1;
    const every = opts.colEvery || Math.max(1, Math.ceil(nc / Math.floor((W - gl) / 30)));
    const cells = opts.values.flatMap((row, r) =>
      row.map((v, c) => {
        const k = max === min ? 1 : (v - min) / (max - min);
        return svg`<rect class="vh" x="${gl + c * cw + pad}" y="${r * chh + pad}" width="${Math.max(cw - pad * 2, 1)}" height="${Math.max(chh - pad * 2, 1)}"
          rx="${Math.min(4, cw / 4)}" data-var-v="${Math.round(8 + k * 92)}%" data-r="${r}" data-c="${c}"><title>${opts.rows[r]} ${opts.cols[c]}: ${full(v, opts)}</title></rect>`;
      }),
    );
    const rl = opts.rows.map((l, r) => svg`<text class="va" x="0" y="${r * chh + chh / 2 + 4}">${l}</text>`);
    const cl = opts.cols.map((l, c) =>
      c % every === 0 ? svg`<text class="vx" x="${gl + c * cw + cw / 2}" y="${H - 6}" text-anchor="middle">${l}</text>` : '',
    );
    s.style.setProperty('--c', tok(opts.color));
    s.append(svg`${cells}${rl}${cl}`);
    const tip = tooltip(el);
    s.onpointerover = (e) => {
      const c = e.target.closest('.vh');
      if (!c) return;
      const box = el.getBoundingClientRect();
      tip.show(e.clientX - box.left, e.clientY - box.top, `${opts.rows[c.dataset.r]}, ${opts.cols[c.dataset.c]}`, [
        { value: full(opts.values[c.dataset.r][c.dataset.c], opts), color: opts.color },
      ]);
    };
    s.onpointerleave = () => tip.hide();
  };
  colorKey(opts.scale, opts.color, min, max, opts);
  return mount(el, draw);
}

export function calendar(el, opts) {
  const min = Math.min(...opts.values);
  const max = Math.max(...opts.values);
  const draw = () => {
    const f = frame(el, opts.label || 'Calendar heatmap', 'viz-cal');
    if (!f) return;
    const { s, W, H } = f;
    const weeks = Math.ceil(opts.values.length / 7);
    const gl = 30;
    const gt = 18;
    const size = Math.max(4, Math.min((W - gl) / weeks, (H - gt) / 7));
    const gap = size > 10 ? 3 : 2;
    const day = (i) => new Date(opts.start.getFullYear(), opts.start.getMonth(), opts.start.getDate() + i);
    const cells = opts.values.map((v, i) => {
      const w = Math.floor(i / 7);
      const d = i % 7;
      const k = max === min ? 1 : (v - min) / (max - min);
      const dt = day(i);
      return svg`<rect class="vh" x="${gl + w * size}" y="${gt + d * size}" width="${size - gap}" height="${size - gap}" rx="${Math.min(3, size / 4)}"
        data-var-v="${Math.round(6 + k * 94)}%" data-i="${i}"><title>${dt.toDateString()}: ${full(v, opts)}</title></rect>`;
    });
    const months = [];
    for (let w = 0; w < weeks; w++) {
      const dt = day(w * 7);
      if (dt.getDate() <= 7 && W - gl > weeks * 8)
        months.push(svg`<text class="vx" x="${gl + w * size}" y="12">${MONTHS[dt.getMonth()]}</text>`);
    }
    const days = [0, 2, 4].map((d) => svg`<text class="va" x="0" y="${gt + d * size + size / 2 + 2}">${DAYS[d]}</text>`);
    s.style.setProperty('--c', tok(opts.color));
    s.append(svg`${cells}${months}${days}`);
    const tip = tooltip(el);
    s.onpointerover = (e) => {
      const c = e.target.closest('.vh');
      if (!c) return;
      const box = el.getBoundingClientRect();
      tip.show(e.clientX - box.left, e.clientY - box.top, day(+c.dataset.i).toDateString(), [
        { value: full(opts.values[c.dataset.i], opts), color: opts.color },
      ]);
    };
    s.onpointerleave = () => tip.hide();
  };
  colorKey(opts.scale, opts.color, min, max, opts);
  return mount(el, draw);
}
