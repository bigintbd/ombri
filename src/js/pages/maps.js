/**
 * Maps page: a pin map of Northwind's stores, warehouses and partners with this week's delivery routes, kind
 * chips and a list that zooms to a place (and is marked when a pin is picked); the trade customers from
 * apps/crm.js on a map; orders by country on the world map; and a street-map recipe for Leaflet.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-store i-warehouse i-handshake i-map-pin i-crosshair i-chart-pie i-book-open
 */
import { COMPANIES, DEALS } from '../apps/crm.js';
import { plural } from '../apps/shop.js';

const { dom, viz: V } = window.Ombri;
const { $, $$, html, render, icon } = dom;

/* ---------- Stores, warehouses and partners ---------- */
const KINDS = {
  store: ['Store', 'store', '--ch-1'],
  warehouse: ['Warehouse', 'warehouse', '--ch-2'],
  partner: ['Partner', 'handshake', '--ch-3'],
};
const SITES = [
  { id: 'leeds', name: 'Leeds flagship', kind: 'store', lat: 53.8, lon: -1.55, size: 3, note: 'Store and head office' },
  { id: 'york', name: 'York', kind: 'store', lat: 53.96, lon: -1.08, size: 1, note: 'Store' },
  { id: 'edinburgh', name: 'Edinburgh', kind: 'store', lat: 55.95, lon: -3.19, size: 2, note: 'Store' },
  { id: 'dublin', name: 'Dublin', kind: 'store', lat: 53.35, lon: -6.26, size: 2, note: 'Store' },
  { id: 'lyon', name: 'Lyon showroom', kind: 'store', lat: 45.76, lon: 4.84, size: 1, note: 'Trade showroom' },
  { id: 'rotterdam', name: 'Rotterdam', kind: 'warehouse', lat: 51.92, lon: 4.48, size: 3, note: 'Main warehouse' },
  { id: 'leedsw', name: 'Leeds warehouse', kind: 'warehouse', lat: 53.7, lon: -1.4, size: 2, note: 'UK warehouse' },
  { id: 'copenhagen', name: 'Nordhavn Living', kind: 'partner', lat: 55.68, lon: 12.57, size: 2, note: 'Sells Northwind in Denmark' },
  { id: 'oslo', name: 'Oak Street Market', kind: 'partner', lat: 59.91, lon: 10.75, size: 1, note: 'Sells Northwind in Norway' },
  { id: 'milan', name: 'Studio Verde', kind: 'partner', lat: 45.46, lon: 9.19, size: 1, note: 'Design partner in Milan' },
  { id: 'kyoto', name: 'Sora Ceramics', kind: 'partner', lat: 35.01, lon: 135.77, size: 1, note: 'Makes the stoneware range' },
  { id: 'porto', name: 'Linen mill, Porto', kind: 'partner', lat: 41.15, lon: -8.61, size: 1, note: 'Weaves the linen range' },
];
const ROUTES = [
  { from: 'rotterdam', to: 'lyon', color: '--ch-2' },
  { from: 'rotterdam', to: 'copenhagen', color: '--ch-2' },
  { from: 'rotterdam', to: 'oslo', color: '--ch-2' },
  { from: 'rotterdam', to: 'milan', color: '--ch-2' },
  { from: 'rotterdam', to: 'leedsw', color: '--ch-2' },
  { from: 'leedsw', to: 'edinburgh', color: '--ch-4' },
  { from: 'leedsw', to: 'dublin', color: '--ch-4' },
  { from: 'leedsw', to: 'york', color: '--ch-4' },
];
let shown = 'all';
let picked = null;
let map = null;

function pinsShown() {
  return SITES.filter((p) => shown === 'all' || p.kind === shown).map((p) => ({ ...p, color: KINDS[p.kind][2] }));
}
function drawMap() {
  const pins = pinsShown();
  const ids = new Set(pins.map((p) => p.id));
  $('#mpSites').replaceChildren();
  map = V.pinmap($('#mpSites'), {
    label: 'Northwind stores, warehouses and partners',
    pins,
    routes: ROUTES.filter((r) => ids.has(r.from) && ids.has(r.to)),
    center: [3, 51],
    scale: 7,
    labels: true,
    onPick: (p) => mark(p.id, false),
  });
  drawList(pins);
}
function drawChips() {
  render(
    $('#mpKinds'),
    html`${[
      ['all', 'Everything', SITES.length],
      ...Object.entries(KINDS).map(([id, [name]]) => [id, `${name}s`, SITES.filter((p) => p.kind === id).length]),
    ].map(
      ([id, name, n]) =>
        html`<button type="button" class="app-chip" data-kind="${id}" aria-pressed="${String(shown === id)}">
          ${name}<small>${n}</small>
        </button>`,
    )}`,
  );
}
function drawList(pins) {
  $('#mpCount').textContent = plural(pins.length, 'place');
  render(
    $('#mpList'),
    html`${pins.map(
      (p) =>
        html`<li>
          <button
            type="button"
            class="mp-place${picked === p.id ? ' on' : ''}"
            data-place="${p.id}"
            aria-pressed="${String(picked === p.id)}"
          >
            <span class="mp-ic mp-${p.kind}" aria-hidden="true">${icon(KINDS[p.kind][1])}</span>
            <span><b>${p.name}</b><small>${p.note}</small></span>
            ${icon('crosshair')}
          </button>
        </li>`,
    )}`,
  );
}
// mark a place in the list and say what it is; from the list, also zoom the map to it
function mark(id, zoom) {
  picked = id;
  const p = SITES.find((x) => x.id === id);
  $$('.mp-place').forEach((b) => {
    b.classList.toggle('on', b.dataset.place === id);
    b.setAttribute('aria-pressed', String(b.dataset.place === id));
  });
  const out = ROUTES.filter((r) => r.from === id).length;
  const inn = ROUTES.filter((r) => r.to === id).length;
  render(
    $('#mpPick'),
    html`<span class="mp-ic mp-${p.kind}" aria-hidden="true">${icon(KINDS[p.kind][1])}</span>
      <span
        ><b>${p.name}</b
        ><small
          >${KINDS[p.kind][0]} · ${p.note}${out ? ` · ships to ${plural(out, 'place')}` : inn ? ' · gets deliveries this week' : ''}</small
        ></span
      >`,
  );
  if (zoom) map.focus(id);
}
$('#mpKinds').addEventListener('click', (e) => {
  const b = e.target.closest('[data-kind]');
  if (!b) return;
  shown = b.dataset.kind;
  picked = null;
  render($('#mpPick'), '');
  drawChips();
  drawMap();
  $(`#mpKinds [data-kind="${shown}"]`).focus();
});
$('#mpList').addEventListener('click', (e) => {
  const b = e.target.closest('[data-place]');
  if (b) mark(b.dataset.place, true);
});
drawChips();
drawMap();

/* ---------- Trade customers ---------- */
const CITY = {
  Bristol: [51.45, -2.59],
  Lyon: [45.76, 4.84],
  Copenhagen: [55.68, 12.57],
  York: [53.96, -1.08],
  Milan: [45.46, 9.19],
  Edinburgh: [55.95, -3.19],
  Dublin: [53.35, -6.26],
  Manchester: [53.48, -2.24],
  Leeds: [53.8, -1.55],
  Amsterdam: [52.37, 4.9],
  Cardiff: [51.48, -3.18],
  Oslo: [59.91, 10.75],
  Kyoto: [35.01, 135.77],
  Galway: [53.27, -9.05],
};
const won = (co) => DEALS.filter((d) => d.company === co.id).reduce((s, d) => s + (d.stage === 'lost' ? 0 : d.value), 0);
const top = Math.max(...COMPANIES.map(won));
V.pinmap($('#mpTrade'), {
  label: 'Trade customers',
  center: [2, 52],
  scale: 4,
  pins: COMPANIES.filter((co) => CITY[co.city]).map((co) => {
    const v = won(co);
    return {
      id: co.id,
      name: co.name,
      lat: CITY[co.city][0],
      lon: CITY[co.city][1],
      size: v > top * 0.5 ? 3 : v > top * 0.15 ? 2 : 1,
      color: { Healthy: '--ch-1', Watch: '--warn', 'At risk': '--bad' }[co.health],
      note: `${co.city} · $${Math.round(v / 1000)}k in deals · ${co.health}`,
    };
  }),
});

/* ---------- Orders by country ---------- */
V.worldmap($('#mpOrders'), {
  label: 'Orders by country this year',
  color: '--ch-4',
  unit: ' orders',
  scale: $('#mpOrdersK'),
  items: [
    ['GB', 9120],
    ['IE', 1840],
    ['NL', 1310],
    ['DE', 1220],
    ['FR', 1080],
    ['DK', 740],
    ['NO', 610],
    ['SE', 520],
    ['US', 940],
    ['CA', 210],
    ['AU', 380],
    ['JP', 260],
    ['IT', 170],
  ].map(([code, value]) => ({ code, value })),
});
