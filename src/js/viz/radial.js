/**
 * Round charts.
 *
 *   donut(el, opts)       donut, or a pie with pie: true. opts: { items: [{ name, value, color }], center: { value, label },
 *                         legend: element, label, money, unit }. Hovering a slice or its legend row lifts it.
 *   radialBars(el, opts)  concentric progress rings. opts: { items: [{ name, value (0-100), color }], center, label }
 *   gauge(el, opts)       half-circle gauge with coloured bands. opts: { value, min, max, bands: [{ to, color }],
 *                         label, unit, decimals, caption }
 */
import { $$, html, svg, render, reducedMotion } from '../core/dom.js';
import { frame, tooltip, mount, arcPath, polar, tok, full, short } from './base.js';

export function donut(el, opts) {
  const draw = () => {
    const f = frame(el, opts.label || 'Donut chart', 'viz-donut');
    if (!f) return;
    const { s, W, H } = f;
    const total = opts.items.reduce((a, it) => a + it.value, 0) || 1;
    const R = Math.min(W, H) / 2 - 6;
    const r = opts.pie ? 0 : R * (opts.thickness || 0.64);
    const cx = W / 2;
    const cy = H / 2;
    const gap = opts.items.length > 1 ? (opts.pie ? 1.2 : 2.4) : 0;
    let a = 0;
    const segs = opts.items.map((it, i) => {
      const sweep = (it.value / total) * 360;
      const a0 = a + gap / 2;
      const a1 = a + Math.max(sweep - gap / 2, a0 - a + 0.1);
      const mid = a + sweep / 2;
      a += sweep;
      const [ox, oy] = polar(0, 0, 6, mid);
      return svg`<path class="vseg" data-i="${i}" data-var-c="${tok(it.color)}" data-var-ox="${ox}px" data-var-oy="${oy}px" data-var-d="${i * 70}ms" d="${arcPath(cx, cy, R, r, a0, a1)}"><title>${it.name}: ${full(it.value, opts)} (${Math.round((it.value / total) * 100)}%)</title></path>`;
    });
    s.append(svg`${segs}`);
    if (opts.center && !opts.pie) {
      s.append(svg`<text class="vc-v" x="${cx}" y="${cy + 2}" text-anchor="middle">${opts.center.value}</text>
        <text class="vc-l" x="${cx}" y="${cy + 20}" text-anchor="middle">${opts.center.label}</text>`);
    }
    const tip = tooltip(el);
    s.onpointerover = (e) => {
      const p = e.target.closest('.vseg');
      if (!p) return;
      const it = opts.items[p.dataset.i];
      lift(+p.dataset.i);
      const box = el.getBoundingClientRect();
      tip.show(e.clientX - box.left, e.clientY - box.top, it.name, [
        { value: `${full(it.value, opts)} · ${Math.round((it.value / total) * 100)}%`, color: it.color },
      ]);
    };
    s.onpointerleave = () => {
      lift(-1);
      tip.hide();
    };
  };
  const lift = (i) => {
    $$('.vseg', el).forEach((p) => p.classList.toggle('up', +p.dataset.i === i));
    if (opts.legend) $$('li', opts.legend).forEach((li, j) => li.classList.toggle('up', j === i));
  };
  if (opts.legend) {
    const total = opts.items.reduce((a, it) => a + it.value, 0) || 1;
    render(
      opts.legend,
      html`${opts.items.map(
        (it) =>
          html`<li data-var-c="${tok(it.color)}">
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

export function radialBars(el, opts) {
  const draw = () => {
    const f = frame(el, opts.label || 'Progress rings', 'viz-radial');
    if (!f) return;
    const { s, W, H } = f;
    const cx = W / 2;
    const cy = H / 2;
    const n = opts.items.length;
    const R = Math.min(W, H) / 2 - 4;
    const inner = R * (opts.inner || 0.38);
    const band = (R - inner) / n;
    const sw = Math.max(5, band - 5);
    const rings = opts.items.map((it, i) => {
      const r = R - band * i - band / 2;
      const C = 2 * Math.PI * r;
      const len = (Math.min(it.value, 100) / 100) * C;
      return svg`<circle class="vring-t" cx="${cx}" cy="${cy}" r="${r}" stroke-width="${sw}"></circle>
        <circle class="vring" cx="${cx}" cy="${cy}" r="${r}" stroke-width="${sw}" data-var-c="${tok(it.color)}" data-var-d="${i * 90}ms"
          stroke-dasharray="${reducedMotion() ? len : 0} ${C}" data-len="${len}" data-circ="${C}" transform="rotate(-90 ${cx} ${cy})"
          ><title>${it.name}: ${Math.round(it.value)}%</title></circle>`;
    });
    s.append(svg`${rings}`);
    if (opts.center) {
      s.append(svg`<text class="vc-v" x="${cx}" y="${cy + 2}" text-anchor="middle">${opts.center.value}</text>
        <text class="vc-l" x="${cx}" y="${cy + 19}" text-anchor="middle">${opts.center.label}</text>`);
    }
    requestAnimationFrame(() =>
      requestAnimationFrame(() => $$('.vring', s).forEach((c) => c.setAttribute('stroke-dasharray', `${c.dataset.len} ${c.dataset.circ}`))),
    );
  };
  if (opts.legend) {
    render(
      opts.legend,
      html`${opts.items.map(
        (it) => html`<li data-var-c="${tok(it.color)}"><i></i><span>${it.name}</span><b class="tn">${Math.round(it.value)}%</b></li>`,
      )}`,
    );
  }
  return mount(el, draw);
}

export function gauge(el, opts) {
  const draw = () => {
    const f = frame(el, opts.label || 'Gauge', 'viz-gauge');
    if (!f) return;
    const { s, W, H } = f;
    const min = opts.min || 0;
    const max = opts.max ?? 100;
    const cx = W / 2;
    const R = Math.min(W / 2 - 4, H - 60, 150);
    const cy = (H - 54 - R) / 2 + R + 4;
    const r = R * 0.76;
    const at = (v) => -90 + ((Math.min(Math.max(v, min), max) - min) / (max - min)) * 180;
    let from = min;
    const bands = (opts.bands || [{ to: max, color: '--ch-1' }]).map((b) => {
      const p = svg`<path class="vgb" data-var-c="${tok(b.color)}" d="${arcPath(cx, cy, R, r, at(from) + 0.8, at(b.to) - 0.8)}"></path>`;
      from = b.to;
      return p;
    });
    const band = (opts.bands || []).find((b) => opts.value <= b.to) || { color: '--ch-1' };
    const [nx, ny] = polar(cx, cy, r - 10, at(opts.value));
    s.append(svg`${bands}
      <path class="vgv" data-var-c="${tok(band.color)}" d="${arcPath(cx, cy, R + 2, r - 2, -90, Math.max(at(opts.value), -89.5))}"></path>
      <line class="vneedle" x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}"></line><circle class="vhub" cx="${cx}" cy="${cy}" r="6"></circle>
      ${
        R >= 72
          ? svg`<text class="vg-min" x="${cx - (R + r) / 2}" y="${cy + 20}" text-anchor="middle">${short(min, opts)}</text>
            <text class="vg-max" x="${cx + (R + r) / 2}" y="${cy + 20}" text-anchor="middle">${short(max, opts)}</text>`
          : ''
      }
      <text class="vc-v" x="${cx}" y="${cy + 38}" text-anchor="middle">${full(opts.value, opts)}</text>
      ${opts.caption ? svg`<text class="vc-l" x="${cx}" y="${cy + 54}" text-anchor="middle">${opts.caption}</text>` : ''}`);
    s.setAttribute('aria-label', `${opts.label || 'Gauge'}: ${full(opts.value, opts)}`);
  };
  return mount(el, draw);
}
