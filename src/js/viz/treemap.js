/**
 * Treemap: squarified rectangles sized by value, each in a tint of its colour.
 * opts: { items: [{ name, value, color }], label, money, unit }
 * Names and values are written into a tile when they fit.
 */
import { svg } from '../core/dom.js';
import { frame, tooltip, mount, tok, short, full, colorAt } from './base.js';

/** Squarified layout (Bruls, Huizing, van Wijk) of values into the box x, y, w, h */
function squarify(items, x, y, w, h) {
  const out = [];
  const total = items.reduce((a, it) => a + it.value, 0);
  const scale = (w * h) / total;
  const rest = items.map((it) => ({ ...it, area: it.value * scale }));
  const worst = (row, side) => {
    const sum = row.reduce((a, r) => a + r.area, 0);
    const mx = Math.max(...row.map((r) => r.area));
    const mn = Math.min(...row.map((r) => r.area));
    return Math.max((side * side * mx) / (sum * sum), (sum * sum) / (side * side * mn));
  };
  let row = [];
  const place = () => {
    const sum = row.reduce((a, r) => a + r.area, 0);
    if (w >= h) {
      const cw = sum / h;
      let yy = y;
      row.forEach((r) => {
        const rh = r.area / cw;
        out.push({ ...r, x, y: yy, w: cw, h: rh });
        yy += rh;
      });
      x += cw;
      w -= cw;
    } else {
      const rh = sum / w;
      let xx = x;
      row.forEach((r) => {
        const rw = r.area / rh;
        out.push({ ...r, x: xx, y, w: rw, h: rh });
        xx += rw;
      });
      y += rh;
      h -= rh;
    }
    row = [];
  };
  while (rest.length) {
    const side = Math.min(w, h);
    const next = rest[0];
    if (!row.length || worst([...row, next], side) <= worst(row, side)) row.push(rest.shift());
    else place();
  }
  if (row.length) place();
  return out;
}

/** Draws a treemap into el (see the header above) */
export function treemap(el, opts) {
  const items = [...opts.items].sort((a, b) => b.value - a.value).map((it, i) => ({ ...it, color: it.color || colorAt(i) }));
  const total = items.reduce((a, it) => a + it.value, 0);
  const draw = () => {
    const f = frame(el, opts.label || 'Treemap', 'viz-tree');
    if (!f) return;
    const { s, W, H } = f;
    const tiles = squarify(items, 0, 0, W, H).map((t, i) => {
      // a label is written only where it fits: about 7px a letter, plus the padding
      const fits = t.w > t.name.length * 7.4 + 22 && t.h > 40;
      const big = fits && t.w > 112 && t.h > 62;
      return svg`<g class="vt" data-var-c="${tok(t.color)}" data-var-d="${i * 40}ms" data-i="${i}">
        <rect x="${t.x + 2}" y="${t.y + 2}" width="${Math.max(t.w - 4, 1)}" height="${Math.max(t.h - 4, 1)}" rx="8"><title>${t.name}: ${full(t.value, opts)}</title></rect>
        ${fits ? svg`<text class="vt-n" x="${t.x + 12}" y="${t.y + 24}">${t.name}</text>` : ''}
        ${big ? svg`<text class="vt-v" x="${t.x + 12}" y="${t.y + 44}">${short(t.value, opts)} · ${Math.round((t.value / total) * 100)}%</text>` : ''}
      </g>`;
    });
    s.append(svg`${tiles}`);
    const tip = tooltip(el);
    s.onpointerover = (e) => {
      const g = e.target.closest('.vt');
      if (!g) return;
      const it = items[g.dataset.i];
      const box = el.getBoundingClientRect();
      tip.show(e.clientX - box.left, e.clientY - box.top, it.name, [
        { value: `${full(it.value, opts)} · ${Math.round((it.value / total) * 100)}%`, color: it.color },
      ]);
    };
    s.onpointerleave = () => tip.hide();
  };
  return mount(el, draw);
}
