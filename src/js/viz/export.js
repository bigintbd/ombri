/**
 * Saving a chart: a PNG picture, an SVG drawing or its figures as CSV.
 *
 *   download(el, format, { file })  saves the chart drawn in el. format: 'png' (twice the size on screen),
 *                                   'svg' (a standalone drawing with its colours written in) or 'csv'.
 *                                   Resolves to true once the file is handed to the browser.
 *   table(el)                       the chart's figures as rows, a header row first, or null for a chart
 *                                   that has none to give.
 *   initChartSave()                 one click handler for buttons with data-chart-save="png | svg | csv":
 *                                   data-chart names the chart's box (a selector), else the first chart in
 *                                   the button's card; data-file names the file, else the box's id.
 *
 * Every chart in Ombri.viz remembers its options (index.js), so the figures come from the data and not from
 * the drawing; a zoomed chart (explore) and a live one save what they show.
 */
import { $ } from '../core/dom.js';

const sources = new WeakMap();
/** Called by each chart with its options; a chart that changes what it shows calls it again */
export function remember(el, opts) {
  if (el && opts) sources.set(el, opts);
}

const fmtDate = (d) => (d instanceof Date ? d.toISOString().slice(0, 10) : d);
const named = (list, key = 'name') => list.map((it, i) => it[key] ?? `Item ${i + 1}`);

/** Rows for the options' shape, the first row naming the columns */
function rowsOf(o) {
  if (!o) return null;
  if (Array.isArray(o.labels) && Array.isArray(o.series))
    return [['Label', ...named(o.series)], ...o.labels.map((l, i) => [l, ...o.series.map((s) => s.values[i])])];
  if (Array.isArray(o.axes) && Array.isArray(o.series))
    return [['Axis', ...named(o.series)], ...o.axes.map((a, i) => [a, ...o.series.map((s) => s.values[i])])];
  if (Array.isArray(o.labels) && Array.isArray(o.items) && o.items[0] && 'o' in o.items[0])
    return [
      ['Label', 'Open', 'High', 'Low', 'Close', ...(o.volume ? ['Volume'] : [])],
      ...o.items.map((d, i) => [o.labels[i], d.o, d.h, d.l, d.c, ...(o.volume ? [o.volume[i]] : [])]),
    ];
  if (Array.isArray(o.labels) && Array.isArray(o.items) && o.items[0] && 'median' in o.items[0])
    return [
      ['Label', 'Lowest', 'Lower quarter', 'Median', 'Upper quarter', 'Highest', 'Outliers'],
      ...o.items.map((d, i) => [o.labels[i], d.min, d.q1, d.median, d.q3, d.max, (d.out || []).join(' ')]),
    ];
  if (Array.isArray(o.labels) && Array.isArray(o.low) && Array.isArray(o.high)) {
    const names = { band: 'Range', mid: 'Value', ...o.names };
    return [
      ['Label', `${names.band} low`, `${names.band} high`, ...(o.mid ? [names.mid] : [])],
      ...o.labels.map((l, i) => [l, o.low[i], o.high[i], ...(o.mid ? [o.mid[i]] : [])]),
    ];
  }
  if (Array.isArray(o.rows) && Array.isArray(o.cols) && Array.isArray(o.values))
    return [['', ...o.cols], ...o.rows.map((r, i) => [r, ...o.values[i]])];
  if (Array.isArray(o.rows) && o.rows[0] && 'start' in o.rows[0])
    return [['Name', 'Start', 'End', 'Done (%)'], ...o.rows.map((r) => [r.name, fmtDate(r.start), fmtDate(r.end), r.done ?? ''])];
  if (o.start instanceof Date && Array.isArray(o.values))
    return [
      ['Date', 'Value'],
      ...o.values.map((v, i) => [fmtDate(new Date(o.start.getFullYear(), o.start.getMonth(), o.start.getDate() + i)), v]),
    ];
  if (Array.isArray(o.series) && o.series[0] && Array.isArray(o.series[0].points))
    return [
      ['Series', 'Label', o.x?.label || 'X', o.y?.label || 'Y', 'Size'],
      ...o.series.flatMap((s) => s.points.map((p) => [s.name, p.label ?? '', p.x, p.y, p.r ?? ''])),
    ];
  if (Array.isArray(o.steps)) return [['Step', 'Value'], ...o.steps.map((s) => [s.name, s.value])];
  if (Array.isArray(o.pins)) return [['Name', 'Latitude', 'Longitude', 'Note'], ...o.pins.map((p) => [p.name, p.lat, p.lon, p.note ?? ''])];
  if (Array.isArray(o.items) && o.items[0] && 'code' in o.items[0])
    return [['Country', 'Value'], ...o.items.map((it) => [it.code, it.value])];
  if (Array.isArray(o.items)) return [['Name', 'Value'], ...o.items.map((it, i) => [it.name ?? `Item ${i + 1}`, it.value])];
  if (Array.isArray(o.values)) return [['Label', 'Value'], ...o.values.map((v, i) => [o.labels?.[i] ?? String(i + 1), v])];
  if (typeof o.value === 'number') return [['Value'], [o.value]];
  return null;
}

export function table(el) {
  return rowsOf(sources.get(el));
}

function csv(rows) {
  const q = (v) => {
    const s = v === null || v === undefined ? '' : String(v);
    return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  return `${rows.map((r) => r.map(q).join(',')).join('\n')}\n`;
}

// a standalone copy of the drawing, with each mark's colours and type written into it
const PROPS = [
  'fill',
  'fill-opacity',
  'stroke',
  'stroke-width',
  'stroke-opacity',
  'stroke-dasharray',
  'stroke-linecap',
  'stroke-linejoin',
  'opacity',
  'font-family',
  'font-size',
  'font-weight',
  'display',
  'visibility',
];
function snapshot(el) {
  const src = $(':scope > svg', el);
  if (!src) return null;
  const box = src.getBoundingClientRect();
  const copy = src.cloneNode(true);
  const a = [src, ...src.querySelectorAll('*')];
  const b = [copy, ...copy.querySelectorAll('*')];
  a.forEach((s, i) => {
    const cs = getComputedStyle(s);
    const d = b[i];
    PROPS.forEach((p) => d.style.setProperty(p, cs.getPropertyValue(p)));
    d.removeAttribute('class');
  });
  // a hover band, guide or dot is not part of the chart
  copy.querySelectorAll('.vhit').forEach((n) => n.remove());
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
  copy.setAttribute('width', String(Math.round(box.width)));
  copy.setAttribute('height', String(Math.round(box.height)));
  const bg = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  bg.setAttribute('width', '100%');
  bg.setAttribute('height', '100%');
  bg.setAttribute('fill', getComputedStyle(el.closest('.card') || document.body).backgroundColor);
  copy.prepend(bg);
  return { text: new XMLSerializer().serializeToString(copy), w: box.width, h: box.height };
}

function save(name, blob) {
  const url = URL.createObjectURL(blob);
  const link = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  window.Ombri?.toast?.(`${name} saved`);
}

const say = (text) => window.Ombri?.toast?.(text);

export function download(el, format = 'png', { file } = {}) {
  const name = file || el?.id || 'chart';
  if (!el) return Promise.resolve(false);
  if (format === 'csv') {
    const rows = table(el);
    if (!rows) {
      say('This chart has no figures to save');
      return Promise.resolve(false);
    }
    // a byte-order mark first, so Excel reads the file as UTF-8
    save(`${name}.csv`, new Blob(['\ufeff', csv(rows)], { type: 'text/csv;charset=utf-8' }));
    return Promise.resolve(true);
  }
  const shot = snapshot(el);
  if (!shot) {
    say('This chart has nothing drawn yet');
    return Promise.resolve(false);
  }
  if (format === 'svg') {
    save(`${name}.svg`, new Blob([shot.text], { type: 'image/svg+xml' }));
    return Promise.resolve(true);
  }
  return new Promise((done) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = Math.round(shot.w * 2);
      c.height = Math.round(shot.h * 2);
      const g = c.getContext('2d');
      g.scale(2, 2);
      g.drawImage(img, 0, 0, shot.w, shot.h);
      c.toBlob((blob) => {
        save(`${name}.png`, blob);
        done(true);
      }, 'image/png');
    };
    img.onerror = () => done(false);
    img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(shot.text)}`;
  });
}

let wired = false;
export function initChartSave() {
  if (wired) return;
  wired = true;
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-chart-save]');
    if (!btn) return;
    const box = btn.dataset.chart
      ? document.querySelector(btn.dataset.chart)
      : [...(btn.closest('.card, [data-chart-host]') || document).querySelectorAll('.vbox, .vx-box')].find((b) => sources.has(b));
    download(box, btn.dataset.chartSave, { file: btn.dataset.file });
  });
}
