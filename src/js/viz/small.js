/**
 * Small charts.
 *
 *   spark(el, values, opts)   sparkline sized to its box. opts: { type: 'line' | 'area' | 'bar', color, label }
 *   inline(values, opts)      a small fixed-size sparkline as an SVG node, for table cells. opts: { width, height, color, label }
 *   funnel(el, opts)          stepped funnel with the drop between steps. opts: { steps: [{ name, value }], color, label, unit }
 *   worldmap(el, opts)        dotted world map with a bubble on each country, sized by value.
 *                             opts: { items: [{ code, value }], color, label, money, unit, scale: element for the colour key }
 */
import { html, svg } from '../core/dom.js';
import { frame, tooltip, mount, smooth, barPath, tok, full, short, colorKey } from './base.js';

export function spark(el, values, opts = {}) {
  const draw = () => {
    const f = frame(el, opts.label || 'Trend', 'viz-spark');
    if (!f) return;
    const { s, W, H } = f;
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = max - min || 1;
    const n = values.length;
    s.style.setProperty('--c', tok(opts.color));
    if (opts.type === 'bar') {
      const bw = W / n;
      s.append(
        svg`${values.map((v, i) => {
          const h = Math.max(2, ((v - min) / span) * (H - 2) + 2);
          return svg`<path class="vs-b${i === n - 1 ? ' last' : ''}" d="${barPath(i * bw + 1, H - h, Math.max(bw - 2, 1), h, 2)}"></path>`;
        })}`,
      );
      return;
    }
    const P = values.map((v, i) => [2 + (i / (n - 1)) * (W - 4), 3 + (1 - (v - min) / span) * (H - 6)]);
    const line = smooth(P);
    s.append(svg`${opts.type === 'area' ? svg`<path class="vs-a" d="${line} L${W - 2},${H} L2,${H} Z"></path>` : ''}
      <path class="vs-l" d="${line}"></path><circle class="vs-d" cx="${P[n - 1][0]}" cy="${P[n - 1][1]}" r="2.5"></circle>`);
  };
  return mount(el, draw);
}

export function inline(values, opts = {}) {
  const W = opts.width || 88;
  const H = opts.height || 28;
  const min = Math.min(...values);
  const span = Math.max(...values) - min || 1;
  const n = values.length;
  const P = values.map((v, i) => [2 + (i / (n - 1)) * (W - 4), 3 + (1 - (v - min) / span) * (H - 6)]);
  const line = smooth(P);
  return html`<svg
    class="viz viz-inline"
    width="${W}"
    height="${H}"
    viewBox="0 0 ${W} ${H}"
    role="img"
    aria-label="${opts.label || 'Trend'}"
    data-var-c="${tok(opts.color)}"
  >
    ${svg`<path class="vs-a" d="${line} L${W - 2},${H} L2,${H} Z"></path><path class="vs-l" d="${line}"></path>`}
  </svg>`;
}

export function funnel(el, opts) {
  const draw = () => {
    const f = frame(el, opts.label || 'Funnel', 'viz-funnel');
    if (!f) return;
    const { s, W, H } = f;
    const n = opts.steps.length;
    const top = opts.steps[0].value;
    const nameW = Math.min(118, W * 0.34);
    const valW = 64;
    const cw = W - nameW - valW;
    const row = H / n;
    const bh = Math.min(30, row * 0.62);
    const cx = nameW + cw / 2;
    // widths follow the square root of each step, so late steps stay readable beside a wide first step
    const width = (v) => (0.2 + 0.8 * Math.sqrt(v / top)) * cw;
    const parts = opts.steps.map((st, i) => {
      const w = width(st.value);
      const y = row * i + (row - bh) / 2;
      const next = opts.steps[i + 1];
      const conn = next
        ? svg`<polygon class="vf-c" points="${cx - w / 2},${y + bh} ${cx + w / 2},${y + bh} ${cx + width(next.value) / 2},${y + row} ${cx - width(next.value) / 2},${y + row}"></polygon>`
        : '';
      const pct = i ? `${((st.value / opts.steps[i - 1].value) * 100).toFixed(1)}%` : '100%';
      return svg`${conn}<rect class="vf-b" x="${cx - w / 2}" y="${y}" width="${w}" height="${bh}" rx="7" data-var-o="${1 - i * (0.5 / n)}" data-var-d="${i * 80}ms"><title>${st.name}: ${full(st.value, opts)}</title></rect>
        <text class="vn" x="0" y="${y + bh / 2 + 4}">${st.name}</text>
        <text class="vv" x="${W}" y="${y + bh / 2 - 2}" text-anchor="end">${short(st.value, opts)}</text>
        <text class="vf-p" x="${W}" y="${y + bh / 2 + 12}" text-anchor="end">${pct}</text>`;
    });
    s.style.setProperty('--c', tok(opts.color));
    s.append(svg`${parts}`);
  };
  return mount(el, draw);
}

// Country centres (longitude, latitude) for the world map; names for the tooltip
export const COUNTRIES = {
  US: ['United States', -98, 39],
  CA: ['Canada', -106, 56],
  MX: ['Mexico', -102, 23],
  CO: ['Colombia', -74, 4],
  PE: ['Peru', -75, -10],
  BR: ['Brazil', -51, -10],
  CL: ['Chile', -71, -35],
  AR: ['Argentina', -64, -34],
  IS: ['Iceland', -19, 65],
  IE: ['Ireland', -8, 53],
  GB: ['United Kingdom', -2, 54],
  PT: ['Portugal', -8, 39.5],
  ES: ['Spain', -4, 40],
  FR: ['France', 2, 46],
  BE: ['Belgium', 4, 50.5],
  NL: ['Netherlands', 5, 52],
  DE: ['Germany', 10, 51],
  CH: ['Switzerland', 8, 47],
  IT: ['Italy', 12, 42.8],
  AT: ['Austria', 14, 47.5],
  DK: ['Denmark', 10, 56],
  NO: ['Norway', 9, 61],
  SE: ['Sweden', 15, 62],
  FI: ['Finland', 26, 64],
  PL: ['Poland', 19, 52],
  CZ: ['Czechia', 15, 49.8],
  RO: ['Romania', 25, 46],
  GR: ['Greece', 22, 39],
  UA: ['Ukraine', 31, 49],
  TR: ['Turkey', 35, 39],
  RU: ['Russia', 60, 60],
  MA: ['Morocco', -7, 32],
  EG: ['Egypt', 30, 27],
  NG: ['Nigeria', 8, 9],
  KE: ['Kenya', 38, 0],
  ZA: ['South Africa', 25, -29],
  IL: ['Israel', 35, 31],
  SA: ['Saudi Arabia', 45, 24],
  AE: ['United Arab Emirates', 54, 24],
  PK: ['Pakistan', 70, 30],
  IN: ['India', 79, 22],
  BD: ['Bangladesh', 90, 24],
  CN: ['China', 104, 35],
  KR: ['South Korea', 128, 36],
  JP: ['Japan', 138, 37],
  TH: ['Thailand', 101, 15],
  VN: ['Vietnam', 106, 16],
  PH: ['Philippines', 122, 12],
  MY: ['Malaysia', 102, 4],
  SG: ['Singapore', 104, 1.3],
  ID: ['Indonesia', 117, -2],
  AU: ['Australia', 134, -25],
  NZ: ['New Zealand', 172, -41],
};

// Land on a 3-degree grid, 120 columns from 180W by 45 rows from 80N, one bit per cell (1 is land).
// Made from Natural Earth's 1:110m land polygons (public domain, naturalearthdata.com).
const MASK =
  'AAAAX+///ADwAAAOAAAAAAAfP4T//AAAAcB/wDAAAAA/v+B/+AAABh///jwAB///3/w/8AA/AP//////7////74/jgD/////////B////7wcBgP/////////B///+DgMAAff//////94AYH//D8AACPf/////+DgAAD///+AAHP//////+DAAAB////AAH////////CAAAA///7AAB////////AAAAA///8AAB//9////9AAAAA///gAAH39d////5AAAAAf/+AAAHB/+////iAAAAAf/+AAAH8X////+mAAAAAP/8AAAH8B////8cAAAAAH/4AAAH//////+AAAAAAD8MAAAf//////8AAAAAAB8AAAAf///7//+AAAAAAAcmAAA////x//wAAAAAAAfhgAA///vg8fiAAAAAAAHwAAA////A4PCAAAAAAAAwAAA///4AYHjAAAAAAAAf8AAf//+AYBBAAAAAAAAD/AAP//+AAEBAAAAAAAAD/gAAH/8AAOcAAAAAAAAH/wAAH/4AAG+gAAAAAAAH/+AAH/wAACeOAAAAAAAH//AAD/gAADCDoAAAAAAH//gAD/gAAAwDwAAAAAAD//AAD/wAAAAJAAAAAAAD/+AAD/yAAAA9AAAAAAAA/+AAD/uAAAB/gAAAAAAA/+AAD/MAAAH/wAAAAAAA/8AAB/MAAAP/4AAAAAAA/wAAB+AAAAP/4AAAAAAA/wAAB+AAAAP/4AAAAAAA/gAAA8AAAAPv4AAAAAAA+AAAAAAAAAADwAAAAAAB+AAAAAAAAAABwCAAAAAB4AAAAAAAAAAAwEAAAAABwAAAAAAAAAAAAIAAAAABwAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAA';
export const MAP = { cols: 120, rows: 45, lon0: -180, lat0: 80, step: 3 };
let land = null;
/** The land cells of the world map as [column, row] pairs, unpacked once from MASK and kept */
export function landCells() {
  if (land) return land;
  const bytes = atob(MASK);
  land = [];
  for (let i = 0; i < MAP.cols * MAP.rows; i++)
    if ((bytes.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1) land.push([i % MAP.cols, Math.floor(i / MAP.cols)]);
  return land;
}

// Land on a 1-degree grid, 360 columns from 180W by 140 rows from 80N, for the pin map once it is zoomed in
// far enough that the 3-degree dots stop reading as coasts. Made from Natural Earth's 1:50m land polygons
// (public domain) with tools/land-grid.mjs.
const MASK_FINE =
  'AAAAAAAAAAAAON////g////////gAAAD//4AAAAAAADAAf9gAAAAAAAAAAAAAAAAAAAAAAAeH/v//5////////+AAAAD//IAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAA98Ng5P/Af////////gAAAAPngAAAAAAAAABAh8AAAAAAAAAAAAAAAAAAAAAH9zH////AP///////9AAAAACAAAAAAAf4AAABv//AAAAAAAAAAAAAAAAAAAAAf/////+AAAf//////AAAAAAAAAAAAP+AAAD////AAAF/vAAAAAAAAAAAAAAf48AC7/8AAAH/////+AAAAAAQAAAAAfgAAAv///+AAAE4DAAAAAAAAAAAAAAf/A8+/f/wAAD/////8AAAAAAAAAAAB8ADGP/////+H4APAAAAAAAAAAAAAAA///5/8//4AAD/////wAAAAAAAAAAADwAPt////////8Af/AAAAA4AABAAAAAff/8P4///gAD/////4AAAAAAAAAAAH4Af/////////8///wAAABAAA//4AACAP//h+///+AB/////4AAAAAAf/gAAA/Afv/////////////8AAAAAD////P//3//n/j5//AB/////gAAAAAF///AA4B/f//////////////////4Af/////////8X/34f/AAf///8AAAAAAf///4e//////////////////////+AH/////////////4//4A///8AAAAAAAP////N////v//////////////////8P/////////////wH/+A///wAQYAAAA/////////////////////////////8//////////////g/+8A///AB/+AAAA///+H///////////////////////Bwf/////////////4//gAP/wAA/8AAAD/9//////////////////////////APH////////////H8x/wAP/wAAHgAAAP////////////////////////////AAP///////////8Ay+fwAH/AAAAABAB//H//////////////////////////AAP///////////4AG/gwAD/AAAAABAB//H///////////////////////v/AAA////////////wAA/4QAB/AAAAAADB/////////////////////////C/8AAAQ/7gH///////wAA/44AAAAAAAAAEB//h/////////////////////+D4AAAAAv8AA///////4AB//4AAAAAAAAB4B9/D///////////////////8AAPwAAAEAH8AAf///////ACf/+AAAAAAAAB+AH+n///////////////////4AA/wAAAAAeAAAH///////4Df/+AAAAAAAAA8AO+H///////////////////gAB/wAAAABwAAAD////////g///gAAAAAAAD+AP4H//////////////////+AAB/CAAAAOAAAABf///////z///4AAAAAAAP/AP3////////////////////yAB/DAAABQAAAAB////////5///8AAAAAAAPPh///////////////////////AA8AAABAAAAAAAn///////9///+AAAAAAAffz///////////////////////AA4ACAMAAAAAAAD///////////+AAAAAAAcf////////////////////////AAwAAAAAAAAAAAH///////////sAAAAAAAA////////////////////////7ABAAAAAAAAAAAAB//////////+PgAAAAAAAH///////////////////////7gCAAAAAAAAAAAAAf/////////wfgAAAAAAAf///////////////////////6AAAAAAAAAAAAAAAf/////////g/wAAAAAAAP///////////////////////yAAAAAAAAAAAAAAAP//////////EgAAAAAAAD//////v/5//////////////jAwAAAAAAAAAAAAAP//////////AAAAAAAAAB/////P//n//////////////GDAAAAAAAAAAAAAAP/////////8AAAAAAAAAD//n//Gf/P/////////////+HUAAAAAAAAAAAAAAf////////4gAAAAAAAAH//z3/+AH/H/////////////8P4AAAAAAAAAAAAAAf////////wAAAAAAAAAH/4P4/8AB/j/////////////QfAAAAAAAAAAAAAAAf////////wAAAAAAAAAH/4M+f/fh/i////////////8AIAAAAAAAAAAAAAAAf////////AAAAAAAAAAH/gMP/////z///////////v8AMAAAAAAAAAAAAAAAP///////8AAAAAACAAAP/MMGfP///x///////////fwAMAAAAAAAAAAAAAAAP///////4AAAAAAAQAAP/AAGPv///g//////////8R4AcAAAAAAAAAAAAAAAH///////4AAAAAAACAAH/AE8Pv///4//////////+58C4AAAAAAAAAAAAAAAD///////wAAAAAAAAAAB8/+ICX///////////////w8D4AAAAAAAAAAAAAAAD///////4AAAAAAAAAAA7/+AB8G//////////////A8/4AAAAAAAAAAAAAAAB///////wAAAAAAAAAAB//+AAAN//////////////g1/gAAAAAAAAAAAAAAAAf//////AAAAAAAAAAAH///AAAB//////////////gn8AAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAgP///8PAB//////////////wHgAAAAAAAAAAAAAAAAAH/////4AAAAAAAAAAAP///+P8z//////////////wDAAAAAAAAAAAAAAAAAADf////4AAAAAAAAAAAP/////////////////////wAAAAAAAAAAAAAAAAAAAD////j4AAAAAAAAAACf/////////v///////////wAAAAAAAAAAAAAAAAAAAD///gAcAAAAAAAAAA0//////////n///////////wAAAAAAAAAAAAAAAAAAAB3/+AAcAAAAAAAAAAL//////////z///////////gAAAAAAAAAAAAAAAAAAAA7/+AAMgAAAAAAAAAH///////+//5///////////AAAAAAAAAAAAAAAAAAAAAL/+AAMAAAAAAAAAAH///////+//8f//////////QAAAAAAAAAAAAAAAAAAAAc/+AABwAAAAAAAAAP////////f/94Af///////+wAAAAAAAAAAAAAAAAAAAAGf+AAAIAAAAAAAAAP////////P//+AP///////8wAAAAAAAAAAAAIAAAAAAAAP+AB/AAAAAAAAAAf////////n///AH///////wgAAAAAAAAAAAAWAAAAAAAAP+A4TwgAAAAAAAAf////////n///AH///P//+AAAAAAAAAAAAAABgAAAAAAAP/B8A8AAAAAAAAAf////////3//+AC//4P/+YAAAAAAAAAAAAAAAgAAAAAAAP/B4AD4AAAAAAAAf////////z//8AA//wH/84AAAAAAAAAAAAAAAAAAAAAAAD//4A39gAAAAAAAP////////5//4AAf/gD/+4A4AAAAAAAAAAAAAAAAAAAAAA//4AggAAAAAAAAf////////4//wAAf/AD/+AA4AAAAAAAAAAAAAAAAAAAAAAP/wAAAAAAAAAAQf////////9//AAAf+AD//AB4AAAAAAAAAAAAAAAAAAAAAABP/gAAAAAAAAAgf////////8/+AAAf4AAf/gAwAAAAAAAAAAAAAAAAAAAAAAAH/gAACAAAAAAA//////////fwAAAPwAAP/wA4AAAAAAAAAAAAAAAAAAAAAAAB/gAACgAAAAAAf//////////AAAAP4AAP/wA+AAAgAAAAAAAAAAAAAAAAAAAAPgAgAAAAAAAAf/////////4BgAAH4AIN/wA3AAAAAAAAAAAAAAAAAAAAAAAAHgH8BAAAAAAAP/////////w8AAAHwAAMfgBLAAAAAAAAAAAAAAAAAAAAAAAADgP/+AAAAAAAH//////////8AAADwAIMfABOAAAAAAAAAAAAAAAAAAAAAAAADzP//AAAAAAAD//////////4AAADoAIMGACPAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAD//////////4AAADMAEOEAEHgAAAAAAAAAAAAAAAAAAAAAAAAN///wAAAAAAB//////////wAAAAcAEGAAEPgAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAA//////////wAAAAMAADgAMLgAAAAIAAAAAAAAAAAAAAAAAAAA////wAAAAAAP/h///////gAAAAAABzwAfhAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAHAB///////AAAAQAAB7wA+AgAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAP//////AAAAAAAA9wB8AgAAAAAAAAAAAAAAAAAAAAAAAAB////8AAAAAAAAAH/////+AAAAAAAB/4H8AIAAAAAAAAAAAAAAAAAAAAAAAAB////8AAAAAAAAAH/////4AAAAAAAAf4f+TYAAAAAAAAAAAAAAAAAAAAAAAAD////+AAAAAAAAAn/////wAAAAAAAAXwf8+YAAAAAAAAAAAAAAAAAAAAAADAH/////wAAAAAAAAP/////gAAAAAAAAL4f9MT0AAAAAAgAAAAAAAAAAAAAAAAH/////8AAAAAAAAH/////AAAAAAAAAL8f5/T7gAAAAAAAAAAAAAAAAAAAAAAH//////gAAAAAAAH////+AAAAAAAAAD/v5wE78AgAAAAAAAAAAAAAAAAAAAAH//////8AAAAAAAD////8AAAAAAAAAB8D54+//AYAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAB////8AAAAAAAAAA8AB4AP/wYAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////8AAAAAAAAAAMABoAp//yAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////8AAAAAAAAAAHsAgAI/9hgAAAAAAAAAAAAAAAAAAAD///////gAAAAAAAf///8AAAAAAAAAAD/gAhA/8AYAAAAAAAAAEAAAAAAAAAB///////gAAAAAAAf///8AAAAAAAAAAAH//wBvOAeAABAAAAAAAAAAAAAAAAB///////gAAAAAAAf///8AAAAAAAAAAAABnAAGHgHAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAf///+AAAAAAAAAAAAAkAACDgBkAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAf///+AAAAAAAAAAAAAADwCAECAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAf///+MQAAAAAAAAAAAAD+HAAAAAAAQAAAAAAAAAAAAAAAf/////4AAAAAAAA////+AwAAAAAAAAAAAAn+HAAABAAAAAAAAAAAAAAAAAAAf/////4AAAAAAAA////+B4AAAAAAAAAAAB/+HgAABAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAA////+D4AAAAAAAAAAAD/+HwAACgAAAAAAAAAAAAAAAAAAD/////4AAAAAAAB////8PwAAAAAAAAAAAP//3wAABgDAAAAAgAAAAAAAAAAAA/////4AAAAAAAB////4PwAAAAAAAAAAAP///wAAAgGQAAAAAAAAAAAAAAAAAf////4AAAAAAAA////gPwAAAAAAAAAAAf///4AAAQGAAAAAAAAAAAAAAAAAAf////4AAAAAAAA////APgAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgEAAAAAAAAAP////+AANQACAAIAAAAAAAAAAAAAAP////gAAAAAAAAf///AfgQAAAAAAAAA//////AAGAAAAAAAAAAAAAAAAAAAAf////gAAAAAAAAP///AfAAAAAAAAAAB//////gACAAAAAAAAAAAAAAAAAAAAf///8AAAAAAAAAP///AfAAAAAAAAAAB//////gAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAAAP///AfAAAAAAAAAAB//////8AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//8AOAAAAAAAAAAB//////8AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAD//4AAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAB//wAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAA//AAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAA/+AAAAAAAAAAAAAAf/wf//4AAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAA/8AAAAAAAAAAAAAAf8AP//wAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAcAAAAAAAAAAAAAAAfAAH//gAACAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//gAABgAAAAAAAAAAAAAAAAAB//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAwAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAA+AAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAA+AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAyAAACYAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAHwAAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAHAEAAAAAAAAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAeAAAAAAAAAAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAP4BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';
export const MAP_FINE = { cols: 360, rows: 140, lon0: -180, lat0: 80, step: 1 };
let fine = null;
/** The land cells of the 1-degree grid as [column, row] pairs, unpacked once from MASK_FINE and kept */
export function fineCells() {
  if (fine) return fine;
  const bytes = atob(MASK_FINE);
  fine = [];
  for (let i = 0; i < MAP_FINE.cols * MAP_FINE.rows; i++)
    if ((bytes.charCodeAt(i >> 3) >> (7 - (i & 7))) & 1) fine.push([i % MAP_FINE.cols, Math.floor(i / MAP_FINE.cols)]);
  return fine;
}

export function worldmap(el, opts) {
  const vals = opts.items.map((it) => it.value);
  const max = Math.max(...vals);
  const draw = () => {
    const f = frame(el, opts.label || 'World map', 'viz-map');
    if (!f) return;
    const { s, W, H } = f;
    const size = Math.min(W / MAP.cols, H / MAP.rows);
    const ox = (W - size * MAP.cols) / 2;
    const oy = (H - size * MAP.rows) / 2;
    const at = (lon, lat) => [ox + ((lon - MAP.lon0) / MAP.step) * size, oy + ((MAP.lat0 - lat) / MAP.step) * size];
    const dots = landCells().map(
      ([c, r]) => svg`<circle class="vland" cx="${ox + (c + 0.5) * size}" cy="${oy + (r + 0.5) * size}" r="${size * 0.34}"></circle>`,
    );
    const pins = [...opts.items]
      .sort((a, b) => b.value - a.value)
      .map((it, i) => {
        const [, lon, lat] = COUNTRIES[it.code];
        const [x, y] = at(lon, lat);
        const k = Math.sqrt(it.value / max);
        return svg`<g class="vpin${i < 3 ? ' top' : ''}" data-code="${it.code}" data-var-v="${Math.round(35 + k * 65)}%" data-var-d="${i * 40}ms">
          <circle cx="${x}" cy="${y}" r="${Math.max(2.5, size * (0.8 + k * 3.2))}"><title>${COUNTRIES[it.code][0]}: ${full(it.value, opts)}</title></circle>
        </g>`;
      });
    s.style.setProperty('--c', tok(opts.color));
    s.append(svg`<g class="vlands">${dots}</g>${pins}`);
    const tip = tooltip(el);
    s.onpointerover = (e) => {
      const g = e.target.closest('.vpin');
      if (!g) return;
      const it = opts.items.find((x) => x.code === g.dataset.code);
      const box = el.getBoundingClientRect();
      tip.show(e.clientX - box.left, e.clientY - box.top, COUNTRIES[it.code][0], [{ value: full(it.value, opts), color: opts.color }]);
    };
    s.onpointerleave = () => tip.hide();
  };
  colorKey(opts.scale, opts.color, Math.min(...vals), max, opts);
  return mount(el, draw);
}
