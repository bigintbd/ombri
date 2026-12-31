/**
 * Customers: segment chips, search, country, sort and "subscribed only" drive a data table and a card
 * grid. Bulk actions email, tag or delete; the email dialog says who it reaches. Below: segments, a world
 * map and the top spenders. Loads after js/ombri.min.js.
 *
 * Icons used here: i-users i-user-plus i-repeat i-circle-dollar-sign i-eye i-shopping-cart i-pencil i-trash-2
 * i-mail i-tag i-mail-check i-mail-x i-map-pin
 */
import { CUSTOMERS, money, when, ago, avatar, plural, csv, download, param } from '../apps/shop.js';
import { fold } from '../apps/ui.js';

// customers.html?deleted=C1201: the customer page's delete lands here, with a way back
const deleted = CUSTOMERS.find((x) => x.id === param('deleted'));
const deletedAt = deleted ? CUSTOMERS.indexOf(deleted) : -1;
if (deleted) {
  CUSTOMERS.splice(deletedAt, 1);
  history.replaceState(null, '', 'customers.html');
}

const { dom, table, toast, stats, viz: V, shapes, initTips } = window.Ombri;
const { $, $$, html, render, icon, fmt } = dom;
const { Modal } = window.bootstrap;

const SEGS = ['New', 'Returning', 'Loyal', 'At risk', 'Prospect'];
const SEG_TONE = { New: 'note', Returning: 'accent', Loyal: 'positive', 'At risk': 'caution', Prospect: 'neutral' };
const segTag = (s) => html`<span class="badge rounded-pill badge-soft-${SEG_TONE[s]}">${s}</span>`;
const state = {
  seg: 'All',
  q: '',
  country: '',
  sort: 'spent',
  sub: false,
  shown: 12,
  view: localStorage.getItem('ombri.customers.view') || 'table',
};
let list = [];
let mailTo = [];

/* ---------- Stats ---------- */
const buyers = CUSTOMERS.filter((c) => c.orders);
stats($('#cuStats'), [
  {
    label: 'Customers',
    value: fmt(CUSTOMERS.length),
    change: '+6',
    icon: 'users',
    spark: [18, 19, 21, 22, 23, 25, 26, 27, 29, 30],
    note: `${buyers.length} have ordered`,
  },
  {
    label: 'New this month',
    value: String(CUSTOMERS.filter((c) => c.segment === 'New').length),
    change: '+2',
    icon: 'user-plus',
    spark: [2, 3, 2, 4, 3, 5, 4, 3, 5, 6],
    sparkType: 'bar',
    note: 'Placed their first order',
  },
  {
    label: 'Came back to buy again',
    value: `${Math.round((buyers.filter((c) => c.orders > 1).length / Math.max(1, buyers.length)) * 100)}%`,
    change: '+3 pts',
    icon: 'repeat',
    spark: [41, 43, 42, 45, 47, 46, 49, 50, 52, 53],
    note: 'Of everyone who has ordered',
  },
  {
    label: 'Average spend per customer',
    value: money(buyers.reduce((s, c) => s + c.spent, 0) / Math.max(1, buyers.length), 0),
    change: '+8.2%',
    icon: 'circle-dollar-sign',
    spark: [210, 220, 216, 230, 238, 241, 250, 256, 262, 270],
    note: 'Since they first bought',
  },
]);

/* ---------- Countries ---------- */
const COUNTRIES = [...new Set(CUSTOMERS.map((c) => c.country))].sort();
COUNTRIES.forEach((c) => $('#cuCountry').append(new Option(c, c)));

/* ---------- Filtering ---------- */
const SORTS = {
  spent: (a, b) => b.spent - a.spent,
  orders: (a, b) => b.orders - a.orders,
  last: (a, b) => (b.last || 0) - (a.last || 0),
  since: (a, b) => b.since - a.since,
  name: (a, b) => a.name.localeCompare(b.name),
};
function base(c) {
  const q = fold(state.q.trim());
  if (q && !fold([c.name, c.email, c.city, c.country, ...c.tags].join(' ')).includes(q)) return false;
  if (state.country && c.country !== state.country) return false;
  if (state.sub && !c.subscribed) return false;
  return true;
}

/* ---------- Table ---------- */
const grid = table($('#cuTable'), {
  label: 'Customers',
  rows: [],
  pageSizes: [10, 20, 30],
  select: true,
  columnsMenu: true,
  density: true,
  columns: [
    {
      key: 'name',
      label: 'Customer',
      sort: true,
      toggle: false,
      cell: (c) =>
        html`<span class="dt-who"
          >${avatar(c, 'av-sm')}<span><a class="cu-link" href="customer.html?id=${c.id}">${c.name}</a><small>${c.email}</small></span></span
        >`,
    },
    {
      key: 'city',
      label: 'Location',
      sort: true,
      hide: 'md',
      cell: (c) => html`<span class="cu-loc"><b>${c.city}</b><small>${c.country}</small></span>`,
    },
    { key: 'orders', label: 'Orders', sort: true, align: 'end', cell: (c) => html`<span class="num">${c.orders}</span>` },
    { key: 'spent', label: 'Spent', sort: true, align: 'end', cell: (c) => html`<span class="num">${money(c.spent)}</span>` },
    {
      key: 'last',
      label: 'Last order',
      sort: true,
      hide: 'sm',
      sortValue: (c) => (c.last ? c.last.getTime() : 0),
      cell: (c) =>
        c.last
          ? html`<span class="cu-loc"><b>${when(c.last)}</b><small>${ago(c.last)}</small></span>`
          : html`<span class="text-body-secondary">Never</span>`,
    },
    {
      key: 'subscribed',
      label: 'Emails',
      sort: true,
      hide: 'md',
      cell: (c) =>
        c.subscribed
          ? html`<span class="cu-sub-on">${icon('mail-check')}Subscribed</span>`
          : html`<span class="cu-sub-off">${icon('mail-x')}Not subscribed</span>`,
    },
    { key: 'segment', label: 'Segment', sort: true, cell: (c) => segTag(c.segment) },
    {
      key: 'tags',
      label: 'Tags',
      hidden: true,
      cell: (c) => html`${c.tags.map((t) => html`<span class="badge badge-soft-neutral me-1">${t}</span>`)}`,
    },
  ],
  bulk: [
    { id: 'mail', label: 'Email', icon: 'mail' },
    { id: 'vip', label: 'Tag as VIP', icon: 'tag' },
    { id: 'delete', label: 'Delete', icon: 'trash-2', danger: true },
  ],
  onBulk: (id, rows) => {
    if (id === 'mail') openMail(rows);
    else if (id === 'vip') {
      const added = rows.filter((c) => !c.tags.includes('VIP'));
      added.forEach((c) => c.tags.push('VIP'));
      paint();
      toast(`${plural(added.length, 'customer')} tagged as VIP`, {
        undo: () => {
          added.forEach((c) => c.tags.splice(c.tags.indexOf('VIP'), 1));
          paint();
        },
      });
    } else {
      const before = CUSTOMERS.slice();
      const gone = new Set(rows);
      CUSTOMERS.splice(0, CUSTOMERS.length, ...CUSTOMERS.filter((c) => !gone.has(c)));
      paint();
      toast(`${plural(rows.length, 'customer')} deleted. Their orders stay.`, {
        undo: () => {
          CUSTOMERS.splice(0, CUSTOMERS.length, ...before);
          paint();
        },
      });
    }
  },
  actions: () => [
    { id: 'view', label: 'View', icon: 'eye' },
    { id: 'order', label: 'Create an order', icon: 'shopping-cart' },
    { id: 'mail', label: 'Email', icon: 'mail' },
    { id: 'edit', label: 'Edit', icon: 'pencil' },
  ],
  onAction: (id, c) => {
    if (id === 'view') window.location.href = `customer.html?id=${c.id}`;
    else if (id === 'order') window.location.href = `order-edit.html?c=${c.id}`;
    else if (id === 'edit') window.location.href = `customer-edit.html?id=${c.id}`;
    else openMail([c]);
  },
  empty: { title: 'No customers match', text: 'Try another name, segment or country.' },
});

/* ---------- Cards ---------- */
const card = (c) =>
  html`<li class="cu-card">
    <div class="cu-card-h">
      ${avatar(c, 'av-lg')}
      <span class="mini-t"><a href="customer.html?id=${c.id}">${c.name}</a><small>${icon('map-pin')}${c.city}, ${c.country}</small></span>
      ${segTag(c.segment)}
    </div>
    <dl class="cu-card-figs">
      <div>
        <dt>Orders</dt>
        <dd>${c.orders}</dd>
      </div>
      <div>
        <dt>Spent</dt>
        <dd>${money(c.spent, 0)}</dd>
      </div>
      <div>
        <dt>Last order</dt>
        <dd>${c.last ? ago(c.last) : 'Never'}</dd>
      </div>
    </dl>
    <div class="cu-card-tags">
      ${c.tags.length ? c.tags.map((t) => html`<span class="badge badge-soft-neutral">${t}</span>`) : html`<small>No tags</small>`}
    </div>
    <div class="cu-card-f">
      <button type="button" class="btn btn-light btn-sm" data-mail="${c.id}">${icon('mail')}Email</button>
      <a class="btn btn-light btn-sm" href="order-edit.html?c=${c.id}">${icon('shopping-cart')}Order</a>
      <a class="btn btn-outline-neutral btn-sm" href="customer.html?id=${c.id}">View</a>
    </div>
  </li>`;

/* ---------- Paint ---------- */
function paint(keep = true) {
  if (!keep) state.shown = 12;
  const pool = CUSTOMERS.filter(base);
  list = pool
    .filter((c) => state.seg === 'All' || (state.seg === 'Subscribed' ? c.subscribed : c.segment === state.seg))
    .sort(SORTS[state.sort]);
  render(
    $('#cuChips'),
    html`${['All', ...SEGS].map(
      (s) =>
        html`<button type="button" class="app-chip" data-seg="${s}" aria-pressed="${state.seg === s}">
          ${s}<small>${s === 'All' ? pool.length : pool.filter((c) => c.segment === s).length}</small>
        </button>`,
    )}`,
  );
  $('#cuCount').textContent =
    list.length === CUSTOMERS.length ? plural(list.length, 'customer') : `${list.length} of ${plural(CUSTOMERS.length, 'customer')}`;
  grid.setRows(list);
  $('#cuTable').hidden = state.view !== 'table';
  $('#cuCards').hidden = state.view !== 'cards';
  $('#cuNone').hidden = state.view !== 'cards' || list.length > 0;
  if (state.view === 'cards') {
    render($('#cuCards'), html`${list.slice(0, state.shown).map(card)}`);
    shapes.apply($('#cuCards'));
  }
  $('#cuMore').hidden = state.view !== 'cards' || !list.length;
  $('#cuMoreBtn').hidden = list.length <= state.shown;
  $('#cuShown').textContent = `Showing ${Math.min(state.shown, list.length)} of ${list.length}`;
  $$('.view-sw [data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
}

/* ---------- Email dialog ---------- */
function openMail(rows) {
  mailTo = rows;
  const subs = rows.filter((c) => c.subscribed).length;
  $('#cuMailTo').textContent =
    rows.length === 1
      ? `To ${rows[0].name} (${rows[0].email})${rows[0].subscribed ? '' : ', who isn’t subscribed'}`
      : `To ${plural(rows.length, 'customer')}, ${subs} of them subscribed`;
  Modal.getOrCreateInstance($('#cuMail')).show();
}
$('#cuMailForm').addEventListener('ombri:valid', () => {
  const n = $('#cuMailSkip').checked ? mailTo.filter((c) => c.subscribed).length : mailTo.length;
  Modal.getOrCreateInstance($('#cuMail')).hide();
  toast(n ? `Email sent to ${plural(n, 'customer')}` : 'Nobody to send to: none of them are subscribed');
});

/* ---------- Wiring ---------- */
$('#cuMoreBtn').addEventListener('click', () => {
  const first = state.shown;
  state.shown += 12;
  paint();
  $$('#cuCards > li')[first]?.querySelector('a')?.focus();
});
let typing;
$('#cuQ').addEventListener('input', (e) => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    state.q = e.target.value;
    paint(false);
  }, 120);
});
$('#cuTools').addEventListener('change', (e) => {
  if (e.target.id === 'cuCountry') state.country = e.target.value;
  else if (e.target.id === 'cuSort') state.sort = e.target.value;
  else if (e.target.id === 'cuSubOnly') state.sub = e.target.checked;
  else return;
  paint(false);
});
$('#cuChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-seg]');
  if (!b) return;
  state.seg = b.dataset.seg;
  paint(false);
  $(`#cuChips [data-seg="${state.seg}"]`).focus();
});
$('.view-sw').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (!b) return;
  state.view = b.dataset.view;
  localStorage.setItem('ombri.customers.view', state.view);
  paint();
});
$('#cuCards').addEventListener('click', (e) => {
  const m = e.target.closest('[data-mail]');
  if (m) openMail([CUSTOMERS.find((c) => c.id === m.dataset.mail)]);
});
$('#cuExport').addEventListener('click', () => {
  download(
    'northwind-customers.csv',
    csv(list, [
      ['Name', (c) => c.name],
      ['Email', (c) => c.email],
      ['City', (c) => c.city],
      ['Country', (c) => c.country],
      ['Orders', (c) => c.orders],
      ['Spent', (c) => c.spent.toFixed(2)],
      ['Segment', (c) => c.segment],
      ['Subscribed', (c) => (c.subscribed ? 'yes' : 'no')],
      ['Tags', (c) => c.tags.join('; ')],
    ]),
  );
  toast(`${plural(list.length, 'customer')} saved as northwind-customers.csv`);
});

/* ---------- Segments, map, top spenders ---------- */
V.donut($('#cuSeg'), {
  label: 'Customers by segment',
  legend: $('#cuSegL'),
  center: { value: String(CUSTOMERS.length), label: 'customers' },
  items: SEGS.map((s, i) => ({ name: s, value: CUSTOMERS.filter((c) => c.segment === s).length, color: `--ch-${i + 1}` })).filter(
    (x) => x.value,
  ),
});
const by = {};
CUSTOMERS.forEach((c) => (by[c.cc] = (by[c.cc] || 0) + 1));
V.worldmap($('#cuMap'), {
  label: 'Customers by country',
  unit: 'customers',
  color: '--ch-2',
  items: Object.entries(by).map(([code, value]) => ({ code, value })),
});
render(
  $('#cuTop'),
  html`${CUSTOMERS.slice()
    .sort((a, b) => b.spent - a.spent)
    .slice(0, 6)
    .map(
      (c, i) =>
        html`<li>
          <span class="cu-rank">${i + 1}</span>
          <span class="mini-t"
            ><a href="customer.html?id=${c.id}">${c.name}</a
            ><small>${plural(c.orders, 'order')} · since ${when(c.since, true)}</small></span
          >
          <b class="mini-e">${money(c.spent, 0)}</b>
        </li>`,
    )}`,
);

paint();
initTips($('.view-sw'));
if (deleted)
  toast(`${deleted.name} deleted`, {
    undo: () => {
      CUSTOMERS.splice(deletedAt, 0, deleted);
      paint();
    },
  });
