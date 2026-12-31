/**
 * Orders: one set of filters (status chips, search, date range, channel, payment, flagged only) drives a
 * data table and a fulfilment board, the stat strip and the orders-per-day chart. On the board each card
 * moves on with one button (Mark packed, Mark shipped, Mark delivered), with Undo.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-eye i-printer i-rotate-ccw i-package-check i-truck i-archive i-receipt-text i-clock-3
 * i-hourglass i-shield-alert i-circle-check-big i-chevron-down i-x i-house i-ban
 */
import { ORDERS, TODAY, money, when, time, ago, avatar, payTag, shipTag, plural, csv, download, art } from '../apps/shop.js';
import { printSheets } from '../apps/print.js';
import { slip } from '../apps/slip.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, dateRange, viz: V, data: D, initTips } = window.Ombri;
const { $, $$, html, render, icon, fmt } = dom;

const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const state = {
  chip: 'all',
  q: '',
  channel: '',
  pay: '',
  risky: false,
  from: new Date(2026, 10, 21),
  to: TODAY,
  view: localStorage.getItem('ombri.orders.view') || 'table',
};

const CHIPS = [
  ['all', 'All', () => true],
  ['unpaid', 'Unpaid', (o) => o.pay === 'Pending'],
  ['open', 'To fulfil', (o) => o.ship === 'Unfulfilled' && o.pay !== 'Pending'],
  ['packed', 'Ready to ship', (o) => o.ship === 'Packed'],
  ['shipped', 'On the way', (o) => o.ship === 'Shipped' || o.ship === 'Ready for pickup'],
  ['done', 'Delivered', (o) => o.ship === 'Delivered'],
  ['returns', 'Returns', (o) => o.ship === 'Returned' || o.ship === 'Cancelled' || o.pay === 'Partly refunded'],
];
function base(o) {
  const d = day(o.date);
  if (d < state.from || d > state.to) return false;
  if (state.channel && o.channel !== state.channel) return false;
  if (state.pay && o.pay !== state.pay) return false;
  if (state.risky && o.risk === 'Low') return false;
  const q = fold(state.q.trim());
  if (q && !fold([o.no, o.id, o.who.name, o.who.email, o.tracking, o.who.city, ...o.lines.map((l) => l.p.name)].join(' ')).includes(q))
    return false;
  return true;
}
const chipTest = () => CHIPS.find(([k]) => k === state.chip)[2];
let list = [];

/* ---------- Stat strip (for the date range) ---------- */
function drawStats(inRange) {
  const paid = inRange.filter((o) => o.pay !== 'Refunded');
  const value = paid.reduce((s, o) => s + o.total - o.refunded, 0);
  const days = Math.max(1, Math.round((state.to - state.from) / 864e5) + 1);
  const per = D.series(10, { seed: 21, base: inRange.length / 10, noise: 2 });
  stats($('#odStats'), [
    {
      label: 'Orders',
      value: fmt(inRange.length),
      change: '+14%',
      icon: 'receipt-text',
      spark: per,
      note: `About ${fmt(inRange.length / days, 1)} a day`,
    },
    {
      label: 'To fulfil',
      value: String(inRange.filter((o) => o.ship === 'Unfulfilled' || o.ship === 'Packed').length),
      change: '−3',
      trend: 'down',
      good: true,
      icon: 'package-check',
      spark: [9, 8, 10, 7, 8, 6, 7, 5, 6, 5],
      sparkType: 'bar',
      note: 'Packed and waiting to go out',
    },
    {
      label: 'Returns and refunds',
      value: String(inRange.filter((o) => o.ship === 'Returned' || (o.pay !== 'Paid' && o.pay !== 'Pending')).length),
      change: '+1',
      good: false,
      icon: 'rotate-ccw',
      spark: [1, 2, 1, 3, 2, 2, 3, 2, 3, 4],
      note: `${((inRange.filter((o) => o.ship === 'Returned').length / Math.max(1, inRange.length)) * 100).toFixed(1)}% of orders came back`,
    },
    {
      label: 'Average order',
      value: money(value / Math.max(1, paid.length)),
      change: '+4.1%',
      icon: 'circle-dollar-sign',
      spark: [82, 85, 84, 88, 86, 90, 89, 93, 92, 95],
      note: `${money(value, 0)} taken in`,
    },
  ]);
}

/* ---------- Table ---------- */
const lines = (o) =>
  html`<div class="od-x">
    <ul class="od-x-lines">
      ${o.lines.map(
        (l) =>
          html`<li>
            ${art(l.p, 'art-sm', l.v.sw)}<span class="mini-t"
              ><a href="product.html?id=${l.p.id}">${l.p.name}</a
              ><small>${l.v.colour}${l.v.size === 'One size' ? '' : `, ${l.v.size}`} · ${l.qty} × ${money(l.price)}</small></span
            ><b class="num">${money(l.qty * l.price)}</b>
          </li>`,
      )}
    </ul>
    <dl class="od-x-kv">
      <div>
        <dt>Ships to</dt>
        <dd>${o.who.name}, ${o.who.city}</dd>
      </div>
      <div>
        <dt>Method</dt>
        <dd>${o.method}${o.method === 'Collect in store' ? '' : ` · ${o.carrier}`}</dd>
      </div>
      <div>
        <dt>Paid with</dt>
        <dd>${o.card}${o.card.includes('Pay') ? '' : ` •••• ${o.last4}`}</dd>
      </div>
      ${
        o.note
          ? html`<div>
              <dt>Note</dt>
              <dd>${o.note}</dd>
            </div>`
          : ''
      }
    </dl>
  </div>`;
const grid = table($('#odTable'), {
  label: 'Orders',
  rows: [],
  pageSizes: [10, 25, 50],
  select: true,
  columnsMenu: true,
  density: true,
  expand: lines,
  columns: [
    {
      key: 'no',
      label: 'Order',
      sort: true,
      toggle: false,
      sortValue: (o) => Number(o.id),
      cell: (o) =>
        html`<a class="od-no" href="order.html?id=${o.id}">${o.no}</a
          >${o.risk !== 'Low' ? html`<span class="od-flag" title="${o.risk} risk">${icon('shield-alert')}<span class="visually-hidden">${o.risk} risk</span></span>` : ''}`,
    },
    {
      key: 'date',
      label: 'Placed',
      sort: true,
      sortValue: (o) => o.date.getTime(),
      cell: (o) => html`<span class="od-when"><b>${when(o.date)}</b><small>${time(o.date)}</small></span>`,
      hide: 'sm',
    },
    {
      key: 'who',
      label: 'Customer',
      sort: true,
      sortValue: (o) => o.who.name,
      cell: (o) =>
        html`<span class="dt-who"
          >${avatar(o.who, 'av-sm')}<span
            ><a class="od-cust" href="customer.html?id=${o.who.id}">${o.who.name}</a><small>${o.who.city}</small></span
          ></span
        >`,
    },
    { key: 'channel', label: 'Channel', sort: true, hide: 'md' },
    { key: 'items', label: 'Items', sort: true, align: 'end', hide: 'md', cell: (o) => html`<span class="num">${o.items}</span>` },
    { key: 'pay', label: 'Payment', sort: true, cell: (o) => payTag(o.pay) },
    { key: 'ship', label: 'Fulfilment', sort: true, cell: (o) => shipTag(o.ship) },
    { key: 'total', label: 'Total', sort: true, align: 'end', cell: (o) => html`<span class="num">${money(o.total)}</span>` },
  ],
  bulk: [
    { id: 'Packed', label: 'Mark packed', icon: 'package-check' },
    { id: 'Shipped', label: 'Mark shipped', icon: 'truck' },
    { id: 'slips', label: 'Print packing slips', icon: 'printer' },
    { id: 'archive', label: 'Archive', icon: 'archive', danger: true },
  ],
  onBulk: (id, rows) => {
    if (id === 'slips') {
      printSheets(rows.map(slip));
      return;
    }
    if (id === 'archive') {
      const gone = new Set(rows);
      const before = ORDERS.slice();
      ORDERS.splice(0, ORDERS.length, ...ORDERS.filter((o) => !gone.has(o)));
      paint();
      toast(`${plural(rows.length, 'order')} archived`, {
        undo: () => {
          ORDERS.splice(0, ORDERS.length, ...before);
          paint();
        },
      });
      return;
    }
    const can = rows.filter((o) => ORDER_OF[o.ship] < ORDER_OF[id] && o.pay !== 'Pending' && o.pay !== 'Refunded');
    move(can, id);
    if (can.length < rows.length) toast(`${plural(rows.length - can.length, 'order')} skipped: unpaid, refunded or already further along`);
  },
  actions: (o) => [
    { id: 'view', label: 'View order', icon: 'eye' },
    { id: 'slip', label: 'Print packing slip', icon: 'printer' },
    ...(o.pay === 'Paid' ? [{ id: 'refund', label: 'Refund', icon: 'rotate-ccw', danger: true }] : []),
  ],
  onAction: (id, o) => {
    if (id === 'view') window.location.href = `order.html?id=${o.id}`;
    else if (id === 'slip') printSheets([slip(o)]);
    else window.location.href = `order.html?id=${o.id}&refund=1`;
  },
  empty: { title: 'No orders match', text: 'Try another word, status or date range.' },
});

/* ---------- Moving orders along ---------- */
const ORDER_OF = { Unfulfilled: 0, Packed: 1, Shipped: 2, 'Ready for pickup': 2, Delivered: 3, Returned: 4, Cancelled: 4 };
function move(rows, to) {
  if (!rows.length) return;
  const was = rows.map((o) => o.ship);
  rows.forEach((o) => (o.ship = to === 'Shipped' && o.method === 'Collect in store' ? 'Ready for pickup' : to));
  paint();
  toast(
    rows.length === 1 ? `${rows[0].no} is now ${rows[0].ship.toLowerCase()}` : `${plural(rows.length, 'order')} marked ${to.toLowerCase()}`,
    {
      undo: () => {
        rows.forEach((o, i) => (o.ship = was[i]));
        paint();
      },
    },
  );
}

/* ---------- Board ---------- */
const COLS = [
  ['Unfulfilled', 'To pack', 'hourglass', (o) => o.ship === 'Unfulfilled', 'Mark packed', 'Packed'],
  ['Packed', 'Ready to ship', 'package-check', (o) => o.ship === 'Packed', 'Mark shipped', 'Shipped'],
  ['Shipped', 'On the way', 'truck', (o) => o.ship === 'Shipped' || o.ship === 'Ready for pickup', 'Mark delivered', 'Delivered'],
  ['Delivered', 'Delivered', 'circle-check-big', (o) => o.ship === 'Delivered', '', ''],
  ['Closed', 'Returned or cancelled', 'ban', (o) => o.ship === 'Returned' || o.ship === 'Cancelled', '', ''],
];
const open = new Set();
function board() {
  render(
    $('#odBoard'),
    html`${COLS.map(([key, title, ic, test, btn, to]) => {
      const items = list.filter(test);
      const shown = open.has(key) ? items : items.slice(0, 6);
      const value = items.reduce((s, o) => s + o.total, 0);
      return html`<section class="od-col" aria-label="${title}, ${plural(items.length, 'order')}">
        <header class="od-col-h">
          <span class="od-col-i">${icon(ic)}</span><b>${title}</b><span class="badge rounded-pill badge-soft-neutral">${items.length}</span>
          <small>${money(value, 0)}</small>
        </header>
        <ul class="od-cards">
          ${shown.map(
            (o) =>
              html`<li class="od-card">
                <div class="od-card-h"><a href="order.html?id=${o.id}">${o.no}</a><small>${ago(o.date)}</small></div>
                <div class="od-card-who">${avatar(o.who, 'av-xs')}<span>${o.who.name}</span></div>
                <div class="od-card-arts" aria-hidden="true">${o.lines.slice(0, 4).map((l) => art(l.p, 'art-sm', l.v.sw))}</div>
                <div class="od-card-f">
                  <span>${plural(o.items, 'item')} · <b>${money(o.total)}</b></span>
                  ${o.pay !== 'Paid' ? payTag(o.pay) : ''}
                </div>
                ${
                  btn && o.pay !== 'Pending'
                    ? html`<button type="button" class="btn btn-light btn-sm w-100" data-move="${o.id}" data-to="${to}">${btn}</button>`
                    : btn
                      ? html`<p class="od-card-note">${icon('clock-3')}Waiting for payment</p>`
                      : ''
                }
              </li>`,
          )}
        </ul>
        ${items.length > 6 ? html`<button type="button" class="btn btn-link btn-sm" data-more="${key}" aria-expanded="${open.has(key)}">${open.has(key) ? 'Show fewer' : `Show all ${items.length}`}</button>` : ''}
        ${items.length ? '' : html`<p class="od-col-none">Nothing here</p>`}
      </section>`;
    })}`,
  );
  window.Ombri.shapes.apply($('#odBoard'));
}
$('#odBoard').addEventListener('click', (e) => {
  const m = e.target.closest('[data-move]');
  const more = e.target.closest('[data-more]');
  if (m) {
    const o = ORDERS.find((x) => x.id === m.dataset.move);
    const col = m.closest('.od-col');
    const i = $$('[data-move]', col).indexOf(m);
    move([o], m.dataset.to);
    // keep keyboard focus in the same column
    const next = $$('.od-col')[[...$('#odBoard').children].indexOf(col)];
    ($$('[data-move]', next)[i] || $$('[data-move]', next).pop() || $('a', next) || $('#odQ')).focus();
  } else if (more) {
    open[open.has(more.dataset.more) ? 'delete' : 'add'](more.dataset.more);
    board();
    $(`[data-more="${more.dataset.more}"]`).focus();
  }
});

/* ---------- Chips and filters in use ---------- */
function chips(inRange) {
  render(
    $('#odChips'),
    html`${CHIPS.map(
      ([k, label, test]) =>
        html`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">
          ${label}<small>${inRange.filter(test).length}</small>
        </button>`,
    )}`,
  );
  const used = [];
  if (state.q) used.push([`“${state.q}”`, () => ($('#odQ').value = state.q = '')]);
  if (state.channel) used.push([state.channel, () => ($('#odChannel').value = state.channel = '')]);
  if (state.pay) used.push([state.pay, () => ($('#odPay').value = state.pay = '')]);
  if (state.risky)
    used.push([
      'Flagged',
      () => {
        state.risky = false;
        $('#odRisky').checked = false;
      },
    ]);
  inUse = used;
  render(
    $('#odActive'),
    used.length
      ? html`<span class="app-count">Filtered by</span>${used.map(
            ([label], i) =>
              html`<span class="chip-x"
                >${label}<button type="button" data-x="${i}" aria-label="Remove filter ${label}">${icon('x')}</button></span
              >`,
          )}<button type="button" class="btn btn-link" data-clear>Clear all</button>`
      : '',
  );
}
let inUse = [];

/* ---------- Charts ---------- */
const CH = [
  ['Online store', '--ch-1'],
  ['Marketplace', '--ch-2'],
  ['In person', '--ch-3'],
];
function charts(inRange) {
  const days = [];
  for (let d = new Date(state.from); d <= state.to; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) days.push(d);
  const step = days.length > 45 ? 7 : 1;
  const buckets = [];
  for (let i = 0; i < days.length; i += step) buckets.push(days.slice(i, i + step));
  V.xy($('#odDays'), {
    label: 'Orders per day by channel',
    labels: buckets.map((b) => D.label(b[0])),
    stacked: true,
    legend: $('#odDaysL'),
    series: CH.map(([name, color]) => ({
      name,
      color,
      type: 'bar',
      values: buckets.map((b) => inRange.filter((o) => o.channel === name && b.some((d) => d.getTime() === day(o.date).getTime())).length),
    })),
  });
  const by = {};
  inRange.forEach((o) => (by[o.who.country] = (by[o.who.country] || 0) + 1));
  const rows = Object.entries(by)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 7);
  V.hbar($('#odWhere'), {
    label: 'Orders by country',
    labels: rows.map(([c]) => c),
    pct: true,
    series: [
      { name: 'Share of orders', color: '--ch-2', values: rows.map(([, n]) => Math.round((n / Math.max(1, inRange.length)) * 100)) },
    ],
  });
}

/* ---------- Needs attention (always the whole store, not the filters) ---------- */
function attention() {
  const items = [
    ...ORDERS.filter((o) => o.pay === 'Pending').map((o) => [o, 'hourglass', 'Waiting for payment', 'tone-3']),
    ...ORDERS.filter((o) => o.risk !== 'Low' && o.ship === 'Unfulfilled').map((o) => [
      o,
      'shield-alert',
      `${o.risk} fraud risk, check before packing`,
      'tone-5',
    ]),
    ...ORDERS.filter((o) => o.ship === 'Shipped' && (TODAY - o.date) / 864e5 > 4).map((o) => [
      o,
      'truck',
      `On the way for ${Math.floor((TODAY - o.date) / 864e5)} days`,
      'tone-2',
    ]),
  ].slice(0, 6);
  render(
    $('#odAttention'),
    items.length
      ? html`${items.map(
          ([o, ic, why, t]) =>
            html`<li>
              <span class="stat-i ${t}" data-shape="cookie" aria-hidden="true">${icon(ic)}</span>
              <span class="mini-t"><a href="order.html?id=${o.id}">${o.no} · ${o.who.name}</a><small>${why}</small></span>
              <b class="mini-e">${money(o.total, 0)}</b>
            </li>`,
        )}`
      : html`<li>
          <span class="mini-t"><b>All clear</b><small>Nothing needs you right now.</small></span>
        </li>`,
  );
  window.Ombri.shapes.apply($('#odAttention'));
}

/* ---------- Paint ---------- */
function paint() {
  const inRange = ORDERS.filter(base);
  list = inRange.filter(chipTest());
  $('#odCount').textContent = `${plural(list.length, 'order')} · ${money(
    list.reduce((s, o) => s + o.total, 0),
    0,
  )}`;
  grid.setRows(list);
  $('#odTable').hidden = state.view !== 'table';
  $('#odBoard').hidden = state.view !== 'board';
  if (state.view === 'board') board();
  $$('.view-sw [data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
  chips(inRange);
  drawStats(ORDERS.filter((o) => day(o.date) >= state.from && day(o.date) <= state.to));
  charts(inRange);
  attention();
}

/* ---------- Wiring ---------- */
dateRange($('#odRange'), {
  from: state.from,
  to: state.to,
  today: TODAY,
  onChange: ({ from, to }) => {
    state.from = day(from);
    state.to = day(to);
    paint();
  },
});
let typing;
$('#odQ').addEventListener('input', (e) => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
$('#odTools').addEventListener('change', (e) => {
  if (e.target.id === 'odChannel') state.channel = e.target.value;
  else if (e.target.id === 'odPay') state.pay = e.target.value;
  else if (e.target.id === 'odRisky') state.risky = e.target.checked;
  else return;
  paint();
});
$('#odChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-chip]');
  if (!b) return;
  state.chip = b.dataset.chip;
  paint();
  $(`#odChips [data-chip="${state.chip}"]`).focus();
});
$('.view-sw').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (!b) return;
  state.view = b.dataset.view;
  localStorage.setItem('ombri.orders.view', state.view);
  paint();
});
document.addEventListener('click', (e) => {
  const x = e.target.closest('#odActive [data-x]');
  if (x) {
    const i = Number(x.dataset.x);
    inUse[i][1]();
    paint();
    const left = $$('#odActive [data-x]');
    (left[i] || left[i - 1] || $('#odQ')).focus();
  } else if (e.target.closest('#odActive [data-clear]')) {
    state.q = state.channel = state.pay = '';
    state.risky = false;
    $('#odQ').value = '';
    $('#odChannel').value = '';
    $('#odPay').value = '';
    $('#odRisky').checked = false;
    paint();
    $('#odQ').focus();
  }
});
$('#odExport').addEventListener('click', () => {
  download(
    'northwind-orders.csv',
    csv(list, [
      ['Order', (o) => o.no],
      ['Placed', (o) => `${o.date.toISOString().slice(0, 10)} ${time(o.date)}`],
      ['Customer', (o) => o.who.name],
      ['Email', (o) => o.who.email],
      ['Channel', (o) => o.channel],
      ['Items', (o) => o.items],
      ['Payment', (o) => o.pay],
      ['Fulfilment', (o) => o.ship],
      ['Total', (o) => o.total.toFixed(2)],
    ]),
  );
  toast(`${plural(list.length, 'order')} saved as northwind-orders.csv`);
});

paint();
initTips($('.view-sw'));
