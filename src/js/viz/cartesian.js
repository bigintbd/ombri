/**
 * Cartesian charts.
 *
 *   xy(el, opts)    lines, areas and bars on one category axis, in any mix: grouped or stacked bars,
 *                   stacked areas, dashed comparison lines and a second value axis on the right.
 *   hbar(el, opts)  horizontal bars, grouped or stacked, with the category names on the left.
 *
 * Series: { name, values, color: '--ch-1', type: 'line' | 'area' | 'bar', dashed, axis: 'right' }.
 * opts: { labels, series, stacked, label, money, unit, pct, rightFormat, legend: element, height,
 *   sync: a name; charts with the same name show their hover at the same label together }.
 * Both return a redraw function and redraw themselves when their box changes size.
 */
import { $, svg } from '../core/dom.js';
import { niceScale, short, full, frame, tooltip, legend, mount, barPath, smooth, tok, nextId, linked } from './base.js';

const PAD_T = 14;
const PAD_B = 28;

export function xy(el, opts) {
  const hidden = new Set(opts.hidden || []);
  const id = nextId();
  const link = linked(el, opts.sync);
  const draw = () => {
    const f = frame(el, opts.label || 'Chart', 'viz-xy');
    if (!f) return;
    const { s, W, H } = f;
    const series = opts.series.filter((se) => !hidden.has(se.name));
    const n = opts.labels.length;
    const left = series.filter((se) => se.axis !== 'right');
    const right = series.filter((se) => se.axis === 'right');
    const hasBars = series.some((se) => se.type === 'bar');
    const stackMax = (list, type) => {
      const st = list.filter((se) => se.type === type);
      return st.length ? Math.max(...opts.labels.map((_, i) => st.reduce((a, se) => a + se.values[i], 0))) : 0;
    };
    const maxOf = (list) =>
      Math.max(
        1,
        ...(opts.stacked
          ? [stackMax(list, 'bar'), stackMax(list, 'area'), ...list.filter((se) => se.type === 'line').flatMap((se) => se.values)]
          : list.flatMap((se) => se.values)),
      );
    const few = H < 170 ? 2 : 4; // short charts get fewer gridlines
    const L = niceScale(maxOf(left), few);
    const R = right.length ? niceScale(maxOf(right), few) : null;
    const gl = 44;
    const gr = R ? 44 : 8;
    const cw = W - gl - gr;
    const ch = H - PAD_T - PAD_B;
    const slot = cw / n;
    const x = (i) => (hasBars ? gl + slot * (i + 0.5) : gl + (n === 1 ? cw / 2 : (i / (n - 1)) * cw));
    const yL = (v) => PAD_T + ch - ((v - L.min) / (L.max - L.min)) * ch;
    const yR = (v) => PAD_T + ch - ((v - R.min) / (R.max - R.min)) * ch;
    const yOf = (se) => (se.axis === 'right' ? yR : yL);
    const base = PAD_T + ch;

    // gridlines and value labels
    const grid = L.ticks.slice(1).map((t) => svg`<line class="vg" x1="${gl}" x2="${W - gr}" y1="${yL(t)}" y2="${yL(t)}"></line>`);
    const axisL = L.ticks
      .slice(1)
      .map((t) => svg`<text class="va" x="${gl - 8}" y="${yL(t) + 4}" text-anchor="end">${short(t, opts)}</text>`);
    const axisR = R
      ? R.ticks.slice(1).map((t) => svg`<text class="va" x="${W - gr + 8}" y="${yR(t) + 4}">${short(t, opts.rightFormat || {})}</text>`)
      : [];
    const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(cw / 56))));
    const xl = opts.labels.map((l, i) =>
      i % every === 0 ? svg`<text class="vx" x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>` : '',
    );

    // bars: grouped side by side, or one stacked column per category
    const barSeries = series.filter((se) => se.type === 'bar');
    const marks = [];
    if (barSeries.length) {
      const groups = opts.stacked ? 1 : barSeries.length;
      const bw = Math.max(3, Math.min(22, (slot * 0.68) / groups));
      opts.labels.forEach((lab, i) => {
        let acc = 0;
        barSeries.forEach((se, j) => {
          const v = se.values[i];
          const y = yOf(se);
          let x0;
          let top;
          let h;
          if (opts.stacked) {
            x0 = x(i) - bw / 2;
            top = y(acc + v);
            h = y(acc) - top;
            acc += v;
          } else {
            x0 = x(i) - (groups * bw + (groups - 1) * 3) / 2 + j * (bw + 3);
            top = y(v);
            h = base - top;
          }
          const isTop = !opts.stacked || j === barSeries.length - 1;
          marks.push(
            svg`<path class="vb" data-var-c="${tok(se.color)}" data-var-d="${i * 22}ms" d="${isTop ? barPath(x0, top, bw, h, 5) : `M${x0},${top}h${bw}v${h}h${-bw}Z`}"><title>${lab}, ${se.name}: ${full(v, se.axis === 'right' ? opts.rightFormat || {} : opts)}</title></path>`,
          );
        });
      });
    }

    // areas (stacked from the bottom up when asked) and lines
    const lower = opts.labels.map(() => 0);
    const pts = {};
    series
      .filter((se) => se.type === 'area')
      .forEach((se) => {
        const y = yOf(se);
        const upper = se.values.map((v, i) => (opts.stacked ? lower[i] + v : v));
        const top = upper.map((v, i) => [x(i), y(v)]);
        const bottom = opts.stacked
          ? lower.map((v, i) => [x(i), y(v)]).reverse()
          : [
              [x(n - 1), base],
              [x(0), base],
            ];
        const line = smooth(top);
        const fill = opts.stacked
          ? `${line} L${bottom.map((p) => p.join(',')).join(' L')} Z`
          : `${line} L${x(n - 1)},${base} L${x(0)},${base} Z`;
        marks.push(svg`<path class="var${opts.stacked ? ' stack' : ''}" data-var-c="${tok(se.color)}" d="${fill}" fill="url(#${id}-${se.color.slice(2)})"></path>
          <path class="vln" data-var-c="${tok(se.color)}" d="${line}"></path>`);
        pts[se.name] = top;
        if (opts.stacked) upper.forEach((v, i) => (lower[i] = v));
      });
    series
      .filter((se) => se.type === 'line')
      .forEach((se) => {
        const y = yOf(se);
        const P = se.values.map((v, i) => [x(i), y(v)]);
        marks.push(svg`<path class="vln${se.dashed ? ' dash' : ''}" data-var-c="${tok(se.color)}" d="${smooth(P)}"></path>`);
        pts[se.name] = P;
      });

    const grads = series
      .filter((se) => se.type === 'area')
      .map(
        (se) =>
          svg`<linearGradient id="${id}-${se.color.slice(2)}" x1="0" x2="0" y1="0" y2="1" data-var-c="${tok(se.color)}"><stop class="vgs" offset="0"></stop><stop class="vgs end" offset="1"></stop></linearGradient>`,
      );

    s.append(svg`<defs>${grads}</defs>${grid}${xl}<rect class="vband" y="${PAD_T}" height="${ch}" width="${hasBars ? slot : 0}"></rect>
      ${marks}${axisL}${axisR}<line class="vguide" y1="${PAD_T}" y2="${base}"></line>
      ${series.filter((se) => pts[se.name]).map((se) => svg`<circle class="vdot" r="4.5" data-name="${se.name}" data-var-c="${tok(se.color)}"></circle>`)}
      <rect class="vhit" x="${gl}" width="${cw}" height="${H}"></rect>`);

    // hover: one index for every series
    const tip = tooltip(el);
    const band = $('.vband', s);
    const guide = $('.vguide', s);
    const hit = $('.vhit', s);
    // the band, line and dots at category i; a linked chart shows these without its tooltip
    const place = (i) => {
      const cx = x(i);
      band.setAttribute('x', cx - slot / 2);
      guide.setAttribute('x1', cx);
      guide.setAttribute('x2', cx);
      s.querySelectorAll('.vdot').forEach((d) => {
        const p = pts[d.dataset.name][i];
        d.setAttribute('cx', p[0]);
        d.setAttribute('cy', p[1]);
      });
      s.classList.add('hover');
      return cx;
    };
    link.peer.at = (label) => {
      const i = opts.labels.indexOf(label);
      if (i < 0) s.classList.remove('hover');
      else place(i);
    };
    link.peer.clear = () => s.classList.remove('hover');
    hit.onpointermove = (e) => {
      const box = s.getBoundingClientRect();
      const px = ((e.clientX - box.left) / box.width) * W - gl;
      const i = Math.max(0, Math.min(n - 1, hasBars ? Math.floor(px / slot) : Math.round((px / cw) * (n - 1))));
      const cx = place(i);
      const ys = Object.values(pts).map((p) => p[i][1]);
      tip.show(
        (cx / W) * el.clientWidth,
        ((ys.length ? Math.min(...ys) : PAD_T + 20) / H) * el.clientHeight,
        opts.labels[i],
        series.map((se) => ({
          name: se.name,
          value: full(se.values[i], se.axis === 'right' ? opts.rightFormat || {} : opts),
          color: se.color,
        })),
      );
      link.send(opts.labels[i]);
    };
    hit.onpointerleave = () => {
      s.classList.remove('hover');
      tip.hide();
      link.end();
    };
  };
  const redraw = mount(el, draw);
  legend(opts.legend, opts.series, hidden, redraw, opts.toggle !== false);
  return redraw;
}

/**
 * Horizontal bars. opts: { labels, series, stacked, label, money, unit, pct, legend, max, nameWidth,
 *   total: false (no figure at the end of each row, for shares that always add up to 100%) }.
 * Rows share the height evenly; names sit in a column on the left.
 */
export function hbar(el, opts) {
  const hidden = new Set();
  const draw = () => {
    const f = frame(el, opts.label || 'Bar chart', 'viz-h');
    if (!f) return;
    const { s, W, H } = f;
    const series = opts.series.filter((se) => !hidden.has(se.name));
    const n = opts.labels.length;
    const nameW = Math.min(opts.nameWidth || 112, W * 0.38);
    const row = H / n;
    const totals = opts.labels.map((_, i) => series.reduce((a, se) => a + se.values[i], 0));
    const shown = opts.labels.map((_, i) => (opts.stacked ? totals[i] : series[0] ? series[0].values[i] : 0));
    // the value column is as wide as its longest figure (about 7.4px a character in the mono face)
    const valW = opts.total === false ? 8 : Math.max(44, Math.max(...shown.map((v) => short(v, opts).length)) * 7.4 + 12);
    const cw = W - nameW - valW;
    const max = opts.max || (opts.stacked ? Math.max(...totals) : Math.max(...series.flatMap((se) => se.values)));
    const k = opts.stacked ? 1 : series.length;
    const bh = Math.max(6, Math.min(16, (row * 0.62) / k));
    const rows = opts.labels.map((lab, i) => {
      const cy = row * (i + 0.5);
      let acc = 0;
      const marks = series.map((se, j) => {
        const v = se.values[i];
        const w = (v / max) * cw;
        const x0 = nameW + (opts.stacked ? (acc / max) * cw : 0);
        const y0 = opts.stacked ? cy - bh / 2 : cy - (k * bh + (k - 1) * 3) / 2 + j * (bh + 3);
        acc += v;
        const last = !opts.stacked || j === series.length - 1;
        return svg`<path class="vb h" data-var-c="${tok(se.color)}" data-var-d="${i * 30}ms" d="${last ? barPath(x0, y0, w, bh, 5, true) : `M${x0},${y0}h${w}v${bh}h${-w}Z`}"><title>${lab}, ${se.name}: ${full(v, opts)}</title></path>`;
      });
      const value = shown[i];
      return svg`<rect class="vtrack" x="${nameW}" y="${cy - (opts.stacked ? bh : k * bh + (k - 1) * 3) / 2}" width="${cw}" height="${opts.stacked ? bh : k * bh + (k - 1) * 3}" rx="5"></rect>
        <text class="vn" x="0" y="${cy + 4}">${lab}</text>${marks}
        ${opts.total === false ? '' : svg`<text class="vv" x="${W}" y="${cy + 4}" text-anchor="end">${short(value, opts)}</text>`}`;
    });
    s.append(svg`${rows}`);
  };
  const redraw = mount(el, draw);
  legend(opts.legend, opts.series, hidden, redraw, opts.series.length > 1 && opts.toggle !== false);
  return redraw;
}
