/**
 * Bloom: Ombri's own round chart, a flower with one petal for each slot of a cycle (the 24 hours of a day,
 * the 7 days of a week, the 12 months of a year). A petal's length is its value, so the busy times grow the
 * flower's big petals at a glance.
 *
 *   bloom(el, opts)   opts: { values: [number], labels: [string] (one for each petal), now: index of the current
 *                     slot (later slots are a forecast and draw as an outline), later: words after a forecast value
 *                     (default "expected"), label, unit, money, decimals, ticks: [index] (slots named around the
 *                     rim, default every quarter), slot: the table's first heading (default "Time"), measure: its
 *                     second (default "Value"), onPick(i) (called when a petal is hovered or reached with the
 *                     keyboard, -1 when that ends) }
 *
 * Colours come from the box: petals use currentColor, the busiest slot is fuller and the current slot uses
 * --bloom-now (the spark by default), so the same chart sits on a card or on a coloured hero card.
 *
 * Every reader gets the numbers: the box takes focus and the arrow keys (Home and End too) step through the
 * petals, each one read out through a polite live region, and a visually hidden table lists every value.
 */
import { $, $$, html, svg, render } from '../core/dom.js';
import { frame, tooltip, mount, polar, full } from './base.js';

// one petal from the inner ring to its tip, a little wider in the middle, with a round tip
function petal(cx, cy, r0, r1, angle, half) {
  const mid = r0 + (r1 - r0) * 0.55;
  const [bx, by] = polar(cx, cy, r0, angle);
  const [lx, ly] = polar(cx, cy, mid, angle - half);
  const [rx, ry] = polar(cx, cy, mid, angle + half);
  const [tx, ty] = polar(cx, cy, r1, angle);
  const [tlx, tly] = polar(cx, cy, r1, angle - half * 0.6);
  const [trx, try_] = polar(cx, cy, r1, angle + half * 0.6);
  return `M${bx},${by} Q${lx},${ly} ${tlx},${tly} Q${tx},${ty} ${trx},${try_} Q${rx},${ry} ${bx},${by} Z`;
}

export function bloom(el, opts) {
  const tip = tooltip(el);
  const n = opts.values.length;
  const label = opts.label || 'Bloom chart';
  const later = (i) => i > (opts.now ?? n - 1);
  const value = (i) => `${full(opts.values[i], opts)}${later(i) ? ` ${opts.later || 'expected'}` : ''}`;

  // the box is the keyboard's way in; the table and the live region sit inside it, hidden from sight
  el.classList.add('vb-host');
  el.tabIndex = 0;
  el.setAttribute('role', 'group');
  el.setAttribute('aria-label', `${label}. Use the arrow keys to read each petal.`);
  if (!$(':scope > .vb-say', el)) {
    el.append(
      html`<p class="visually-hidden vb-say" aria-live="polite"></p>
        <table class="visually-hidden vb-table">
          <caption>
            ${label}
          </caption>
          <thead>
            <tr>
              <th scope="col">${opts.slot || 'Time'}</th>
              <th scope="col">${opts.measure || 'Value'}</th>
            </tr>
          </thead>
          <tbody>
            ${opts.values.map(
              (_, i) =>
                html`<tr>
                  <th scope="row">${opts.labels[i]}</th>
                  <td>${value(i)}</td>
                </tr>`,
            )}
          </tbody>
        </table>`,
    );
  }
  const say = $(':scope > .vb-say', el);

  const draw = () => {
    const f = frame(el, label, 'viz-bloom');
    if (!f) return;
    const { s, W, H } = f;
    const cx = W / 2;
    const cy = H / 2;
    const R = Math.min(W, H) / 2 - 16;
    const r0 = R * 0.3;
    const max = Math.max(...opts.values) || 1;
    const step = 360 / n;
    const half = Math.min(step * 0.42, 12);
    const now = opts.now ?? n - 1;
    const ticks = opts.ticks || [0, n / 4, n / 2, (3 * n) / 4].map(Math.round);
    const peak = opts.values.indexOf(max);
    const petals = opts.values.map((v, i) => {
      const r1 = r0 + Math.max(0.08, v / max) * (R - r0);
      const cls = i > now ? 'vb-p is-later' : i === now ? 'vb-p is-now' : i === peak ? 'vb-p is-peak' : 'vb-p';
      return svg`<path class="${cls}" data-i="${i}" data-var-d="${i * 34}ms" d="${petal(cx, cy, r0, r1, i * step, half)}"
        ><title>${opts.labels[i]}: ${value(i)}</title></path>`;
    });
    const rim = ticks.map((i) => {
      const [x, y] = polar(cx, cy, R + 10, i * step);
      return svg`<text class="vb-t" x="${x}" y="${y + 4}" text-anchor="middle">${opts.labels[i]}</text>`;
    });
    s.append(svg`<circle class="vb-ring" cx="${cx}" cy="${cy}" r="${r0 - 4}"></circle><g class="vb-ps">${petals}</g>${rim}`);
  };

  const box = () => el.getBoundingClientRect();
  const show = (i, x, y) => {
    $$('.vb-p', el).forEach((q) => q.classList.toggle('up', +q.dataset.i === i));
    tip.show(x, y, opts.labels[i], [{ value: value(i), color: '--ch-1' }]);
    opts.onPick?.(i);
  };
  const clear = () => {
    $$('.vb-p', el).forEach((q) => q.classList.remove('up'));
    tip.hide();
    opts.onPick?.(-1);
  };
  el.addEventListener('pointerover', (e) => {
    const p = e.target.closest('.vb-p');
    if (p) show(+p.dataset.i, e.clientX - box().left, e.clientY - box().top);
  });
  el.addEventListener('pointerleave', clear);

  // keyboard: start on the current slot, step round the flower, read each value out
  let cur = -1;
  const go = (i) => {
    cur = (i + n) % n;
    const p = $(`.vb-p[data-i="${cur}"]`, el);
    if (!p) return;
    const r = p.getBoundingClientRect();
    show(cur, r.left + r.width / 2 - box().left, r.top - box().top);
    render(say, `${opts.labels[cur]}: ${value(cur)}`);
  };
  const MOVES = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
  el.addEventListener('keydown', (e) => {
    let to = null;
    if (e.key in MOVES) to = cur < 0 ? (opts.now ?? 0) : cur + MOVES[e.key];
    else if (e.key === 'Home') to = 0;
    else if (e.key === 'End') to = n - 1;
    else if (e.key === 'Escape' && cur >= 0) {
      cur = -1;
      clear();
      e.preventDefault();
      return;
    }
    if (to === null) return;
    e.preventDefault();
    go(to);
  });
  el.addEventListener('blur', () => {
    cur = -1;
    clear();
  });
  return mount(el, draw);
}
