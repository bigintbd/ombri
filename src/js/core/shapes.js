/**
 * Morphing shapes: polar outlines that share one point count, so CSS can animate between them.
 * Any element with data-shape="cookie|flower|clover|soft" is clipped to that outline.
 * data-hover="…" morphs to another outline while the pointer is over its card or row.
 */
import { $$ } from './dom.js';

const SHAPES = {
  cookie: (t) => 1 + 0.075 * Math.cos(9 * t),
  flower: (t) => 1 + 0.15 * Math.cos(5 * t),
  clover: (t) => 1 + 0.17 * Math.cos(4 * t),
  soft: (t) => 1 + 0.045 * Math.cos(4 * t + Math.PI / 4),
};

/** SVG path data of a shape inside a w × h box */
export function shapeData(kind, w, h) {
  const f = SHAPES[kind] || SHAPES.soft;
  const N = 120;
  const cx = w / 2;
  const cy = h / 2;
  let max = 0;
  for (let i = 0; i < N; i++) max = Math.max(max, f((i / N) * Math.PI * 2));
  const R = Math.min(w, h) / 2 / max;
  let d = '';
  for (let i = 0; i < N; i++) {
    const t = (i / N) * Math.PI * 2;
    const r = f(t) * R;
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(t)).toFixed(2)},${(cy + r * Math.sin(t)).toFixed(2)}`;
  }
  return `${d}Z`;
}

/** CSS clip-path value of a shape */
export const shapePath = (kind, w, h) => `path('${shapeData(kind, w, h)}')`;

/** Clip every [data-shape] inside scope; call again after layout changes */
export function applyShapes(scope = document) {
  $$('[data-shape]', scope).forEach((el) => {
    const { width: w, height: h } = el.getBoundingClientRect();
    if (!w) return;
    el.style.clipPath = shapePath(el.dataset.shape, w, h);
    if (el.dataset.hover && !el.dataset.bound) {
      const host = el.closest('.kpi, .brand, li') || el;
      host.addEventListener('pointerenter', () => {
        el.style.clipPath = shapePath(el.dataset.hover, w, h);
      });
      host.addEventListener('pointerleave', () => {
        el.style.clipPath = shapePath(el.dataset.shape, w, h);
      });
      el.dataset.bound = '1';
    }
  });
}
