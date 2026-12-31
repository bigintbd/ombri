/**
 * Customer page: shows the customer named by ?id= (the biggest spender when there is none). Profile,
 * figures, contact, addresses (add one, set the default), marketing consent, tags and a note on the left;
 * tabs for an overview with charts, their orders (data table), activity and the team's notes.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-mail i-phone i-copy i-map-pin i-clock-3 i-star i-house i-briefcase i-shopping-cart
 * i-eye i-mouse-pointer-click i-mail-open i-rotate-ccw i-message-square i-trash-2 i-check
 */
import {
  CUSTOMERS,
  ORDERS,
  download,
  customer,
  param,
  ordersOf,
  money,
  when,
  time,
  ago,
  avatar,
  art,
  payTag,
  shipTag,
  plural,
  CATS,
  TODAY,
} from '../apps/shop.js';
import { setTags, crumb } from '../apps/ui.js';

const { dom, toast, table, viz: V, data: D, shapes } = window.Ombri;
const { $, $$, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const c = customer(param('id')) || CUSTOMERS.slice().sort((a, b) => b.spent - a.spent)[0];
// customer.html?id=…&merged=… shows the page with the other account folded in (the merge dialog sends you here)
const merged = customer(param('merged'));
let movedN = 0;
if (merged && merged !== c) {
  ORDERS.forEach((o) => {
    if (o.who !== merged) return;
    o.who = c;
    movedN += 1;
  });
  c.orders += merged.orders;
  c.spent += merged.spent;
  c.aov = c.orders ? c.spent / c.orders : 0;
  if (merged.last && (!c.last || merged.last > c.last)) c.last = merged.last;
  c.tags = [...new Set([...c.tags, ...merged.tags])];
  c.since = merged.since < c.since ? merged.since : c.since;
}
const orders = ordersOf(c);
const SEG_TONE = { New: 'note', Returning: 'accent', Loyal: 'positive', 'At risk': 'caution', Prospect: 'neutral' };
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];

/* ---------- Header ---------- */
document.title = `${c.name} · Ombri`;
crumb(c.name);
$('#cvName').textContent = c.name;
$('#cvSub').textContent = `Customer since ${MONTHS[c.since.getMonth()]} ${c.since.getFullYear()} · ${c.city}, ${c.country}`;
$('#cvMail').href = `email.html?to=${encodeURIComponent(c.email)}`;
$('#cvEmailText').textContent = c.email;
$('#cvEdit').href = `customer-edit.html?id=${c.id}`;
$('#cvOrder').href = `order-edit.html?c=${c.id}`;

/* ---------- Profile ---------- */
const ZONES = { GB: 0, IE: 0, NL: 1, FR: 1, DE: 1, NO: 1, US: -5, CA: -5, AU: 11, JP: 9 };
const local = new Date(Date.UTC(2026, 11, 20, 14 + ZONES[c.cc], 30));
render(
  $('#cvId'),
  html`${avatar(c, 'av-xl')}
    <div>
      <h3>${c.name}</h3>
      <p>
        <span class="badge rounded-pill badge-soft-${SEG_TONE[c.segment]}">${c.segment}</span>${
          c.tags.includes('VIP') ? html` <span class="badge rounded-pill badge-soft-caution">${icon('star')}VIP</span>` : ''
        }
      </p>
      <small
        >${icon('clock-3')}${String(local.getUTCHours()).padStart(2, '0')}:${String(local.getUTCMinutes()).padStart(2, '0')} where they
        are</small
      >
    </div>`,
);
shapes.apply($('#cvId'));
render(
  $('#cvFigs'),
  html`<div>
      <dt>Orders</dt>
      <dd>${c.orders}</dd>
    </div>
    <div>
      <dt>Spent</dt>
      <dd>${money(c.spent, 0)}</dd>
    </div>
    <div>
      <dt>Average order</dt>
      <dd>${c.orders ? money(c.aov, 0) : '–'}</dd>
    </div>
    <div>
      <dt>Last order</dt>
      <dd>${c.last ? ago(c.last) : 'Never'}</dd>
    </div>`,
);
render(
  $('#cvContact'),
  html`<li>
      ${icon('mail')}<a href="mailto:${c.email}">${c.email}</a
      ><button type="button" class="btn btn-light btn-icon btn-sm" data-copy-text="${c.email}" aria-label="Copy email address">
        ${icon('copy')}
      </button>
    </li>
    <li>
      ${icon('phone')}<a href="tel:${c.phone.replace(/\s/g, '')}">${c.phone}</a
      ><button type="button" class="btn btn-light btn-icon btn-sm" data-copy-text="${c.phone}" aria-label="Copy phone number">
        ${icon('copy')}
      </button>
    </li>`,
);

/* ---------- Addresses ---------- */
const addrs = [
  { label: 'Home', street: c.street, town: c.city, post: c.postcode, main: true },
  ...(c.i % 2
    ? []
    : [
        { label: 'Work', street: `Unit ${3 + (c.i % 7)}, Quay Street`, town: c.city, post: c.postcode.replace(/^.{2}/, 'Q1'), main: false },
      ]),
];
function drawAddrs() {
  render(
    $('#cvAddrs'),
    html`${addrs.map(
      (a, i) =>
        html`<li class="${a.main ? 'is-main' : ''}">
          <span class="cv-addr-i">${icon(a.label === 'Home' ? 'house' : a.label === 'Work' ? 'briefcase' : 'map-pin')}</span>
          <address class="addr">
            <b>${a.label}${a.main ? html` <span class="badge badge-soft-accent">Default</span>` : ''}</b>${a.street}<br />${a.town}
            ${a.post}<br />${c.country}
          </address>
          ${a.main ? '' : html`<button type="button" class="btn btn-link btn-sm" data-main="${i}">Make default</button>`}
        </li>`,
    )}`,
  );
}
drawAddrs();
$('#cvAddrs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-main]');
  if (!b) return;
  addrs.forEach((a, i) => (a.main = i === Number(b.dataset.main)));
  drawAddrs();
  toast('Default address changed');
  $('#cvAddrs .is-main address').setAttribute('tabindex', '-1');
  $('#cvAddrs .is-main address').focus();
});
$('#cvAddrForm').addEventListener('ombri:valid', () => {
  const main = $('#cvA5').checked;
  if (main) addrs.forEach((a) => (a.main = false));
  addrs.push({
    label: $('#cvA1').value.trim() || 'Address',
    street: $('#cvA2').value.trim(),
    town: $('#cvA3').value.trim(),
    post: $('#cvA4').value.trim().toUpperCase(),
    main,
  });
  drawAddrs();
  Modal.getOrCreateInstance($('#cvAddr')).hide();
  $('#cvAddrForm').reset();
  toast('Address added');
});

/* ---------- Marketing, tags, note ---------- */
$('#cvMk1').checked = c.subscribed;
$('#cvMk2').checked = c.sms;
$('#cvMk3').checked = c.i % 3 === 0;
$('#cvMk1Say').textContent = c.subscribed ? `Agreed at checkout on ${when(c.since, true)}` : 'Has not agreed';
$$('.sw-rows input').forEach((s) =>
  s.addEventListener('change', () => toast(`${s.closest('.sw-row').querySelector('b').textContent}: ${s.checked ? 'on' : 'off'}`)),
);
setTags($('#cvTagIn').closest('[data-tags]'), c.tags);
$('#cvTagIn')
  .closest('[data-tags]')
  .addEventListener('change', (e) => {
    c.tags = e.target.value.split(',').filter(Boolean);
  });
$('#cvNoteV').textContent = c.note || 'No note';

/* ---------- Overview ---------- */
const months = Array.from({ length: 12 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth() - 11 + i, 1));
const real = months.map((m) =>
  orders.filter((o) => o.date.getFullYear() === m.getFullYear() && o.date.getMonth() === m.getMonth()).reduce((s, o) => s + o.total, 0),
);
const r = D.rng(c.i + 9);
// before the sample's orders begin, a quieter history in the same shape
const spend = real.map((v, i) => (i < 9 && c.orders > 1 ? Math.round(c.aov * (r() > 0.55 ? 1 + Math.floor(r() * 2) : 0)) : Math.round(v)));
V.xy($('#cvSpend'), {
  label: `${c.name}: spend by month`,
  labels: months.map((m) => D.label(m, 'month')),
  legend: $('#cvSpendL'),
  money: true,
  series: [
    { name: 'Spend', type: 'bar', color: '--ch-1', values: spend },
    { name: 'Store average', type: 'line', color: '--ch-4', dashed: true, values: months.map((_, i) => 60 + ((i * 7) % 30)) },
  ],
});
const byCat = CATS.map((k) => [
  k,
  orders.reduce((s, o) => s + o.lines.filter((l) => l.p.cat === k).reduce((a, l) => a + l.qty * l.price, 0), 0),
])
  .filter(([, v]) => v)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 5);
if (byCat.length)
  V.hbar($('#cvCats'), {
    label: 'Spend by category',
    labels: byCat.map(([k]) => k),
    money: true,
    series: [{ name: 'Spent', color: '--ch-2', values: byCat.map(([, v]) => Math.round(v)) }],
  });
else render($('#cvCats'), html`<p class="cv-none">Nothing bought yet.</p>`);
render(
  $('#cvLast'),
  orders.length
    ? html`${orders.slice(0, 4).map(
        (o) =>
          html`<li>
            ${art(o.lines[0].p, 'art-sm', o.lines[0].v.sw)}
            <span class="mini-t"
              ><a href="order.html?id=${o.id}">Order ${o.no}</a><small>${when(o.date)} · ${plural(o.items, 'item')}</small></span
            >
            <span class="d-flex flex-column align-items-end gap-1"><b class="mini-e">${money(o.total)}</b>${shipTag(o.ship)}</span>
          </li>`,
      )}`
    : html`<li>
        <span class="mini-t"><b>No orders yet</b><small>Create one with the button at the top.</small></span>
      </li>`,
);
const fav = byCat[0] ? byCat[0][0] : 'Nothing yet';
const days = orders.length > 1 ? Math.round((orders[0].date - orders[orders.length - 1].date) / 864e5 / (orders.length - 1)) : 0;
render(
  $('#cvHabits'),
  html`${[
    ['Favourite category', fav],
    ['Orders about every', days ? `${days} days` : 'Not enough orders yet'],
    [
      'Usually orders',
      orders.length
        ? `${['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'][orders[0].date.getDay()]} evenings`
        : '–',
    ],
    ['Pays with', orders.length ? orders[0].card : '–'],
    ['Returns', `${orders.filter((o) => o.ship === 'Returned').length} of ${orders.length}`],
    ['Discount codes used', `${orders.filter((o) => o.code).length}`],
  ].map(
    ([k, v]) =>
      html`<div>
        <dt>${k}</dt>
        <dd>${v}</dd>
      </div>`,
  )}`,
);

/* ---------- Orders ---------- */
$('#cvOrdN').textContent = orders.length;
table($('#cvOrders'), {
  label: `Orders from ${c.name}`,
  rows: orders,
  pageSize: 8,
  columns: [
    {
      key: 'no',
      label: 'Order',
      sort: true,
      sortValue: (o) => Number(o.id),
      cell: (o) => html`<a class="fw-bold" href="order.html?id=${o.id}">${o.no}</a>`,
    },
    { key: 'date', label: 'Placed', sort: true, sortValue: (o) => o.date.getTime(), cell: (o) => `${when(o.date)}, ${time(o.date)}` },
    { key: 'items', label: 'Items', sort: true, align: 'end', hide: 'sm' },
    { key: 'pay', label: 'Payment', sort: true, cell: (o) => payTag(o.pay), hide: 'sm' },
    { key: 'ship', label: 'Fulfilment', sort: true, cell: (o) => shipTag(o.ship) },
    { key: 'total', label: 'Total', sort: true, align: 'end', cell: (o) => html`<span class="num">${money(o.total)}</span>` },
  ],
  empty: { title: 'No orders yet', text: `${c.first} hasn’t ordered anything.` },
});

/* ---------- Activity ---------- */
const acts = [];
orders.slice(0, 5).forEach((o) => {
  acts.push([o.date, 'shopping-cart', `Placed order ${o.no}`, `${plural(o.items, 'item')}, ${money(o.total)}`]);
  acts.push([new Date(o.date.getTime() - 26 * 60000), 'eye', `Looked at ${o.lines[0].p.name}`, 'Came from a search']);
});
acts.push([new Date(TODAY.getTime() - 2 * 864e5 + 9 * 36e5), 'mail-open', 'Opened “Winter is here”', 'And clicked the throws']);
acts.push([
  new Date(TODAY.getTime() - 5 * 864e5 + 20 * 36e5),
  'mouse-pointer-click',
  'Left items in the basket',
  'Wool throw, Cedar candle',
]);
acts.push([c.since, 'star', 'Became a customer', `Signed up on the ${c.subscribed ? 'newsletter form' : 'checkout page'}`]);
acts.sort((a, b) => b[0] - a[0]);
render(
  $('#cvActivity'),
  html`${acts.map(
    ([d, ic, t, s], i) =>
      html`<li class="${i === 0 ? 'now' : ''}">
        <span class="tl-t">${when(d)}</span><span class="tl-d" aria-hidden="true"></span
        ><span><b>${icon(ic)} ${t}</b><small>${s}</small></span>
      </li>`,
  )}`,
);

/* ---------- Notes ---------- */
const notes = [
  {
    who: 'Mia Reyes',
    d: new Date(TODAY.getTime() - 3 * 864e5),
    text: `${c.first} rang about a delivery date. Sorted, and they were happy with the update.`,
  },
  ...(c.note ? [{ who: 'Tom Okafor', d: new Date(TODAY.getTime() - 12 * 864e5), text: c.note }] : []),
];
function drawNotes() {
  $('#cvNoteN').textContent = notes.length;
  render(
    $('#cvNotes'),
    html`${notes.map(
      (n, i) =>
        html`<li>
          <div class="cv-note-h">
            <b>${n.who}</b><small>${ago(n.d)}</small
            ><button type="button" class="btn btn-light btn-icon btn-sm" data-del="${i}" aria-label="Delete note from ${n.who}">
              ${icon('trash-2')}
            </button>
          </div>
          <p>${n.text}</p>
        </li>`,
    )}`,
  );
}
drawNotes();
$('#cvNoteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const t = $('#cvNote').value.trim();
  if (!t) {
    $('#cvNote').focus();
    return;
  }
  notes.unshift({ who: 'Alex Morgan', d: TODAY, text: t });
  $('#cvNote').value = '';
  $('#cvNote').dispatchEvent(new Event('input'));
  drawNotes();
  toast('Note added');
});
$('#cvNotes').addEventListener('click', (e) => {
  const b = e.target.closest('[data-del]');
  if (!b) return;
  const i = Number(b.dataset.del);
  const [n] = notes.splice(i, 1);
  drawNotes();
  toast('Note deleted', {
    undo: () => {
      notes.splice(i, 0, n);
      drawNotes();
    },
  });
  $('#cvNote').focus();
});

/* ---------- Merge, download, delete ---------- */
const others = CUSTOMERS.filter((x) => x !== c && x !== merged).sort((a, b) => a.name.localeCompare(b.name));
render($('#cvMergeWho'), html`${others.map((x) => html`<option value="${x.id}">${x.name} · ${x.email}</option>`)}`);
// a likely duplicate first: the same first name
const twin = others.find((x) => x.first === c.first) || others[0];
$('#cvMergeWho').value = twin.id;
function mergeSay() {
  const x = customer($('#cvMergeWho').value);
  render(
    $('#cvMergeSay'),
    html`<div class="cv-merge-row">
        ${avatar(x)}<span><b>${x.name}</b><small>${plural(x.orders, 'order')} · ${money(x.spent)} spent · ${x.city}</small></span>
      </div>
      <p>${plural(x.orders, 'order')} and ${money(x.spent)} of spending move to ${c.name}. ${x.email} stays as a second address.</p>`,
  );
  shapes.apply($('#cvMergeSay'));
}
$('#cvMergeWho').addEventListener('change', mergeSay);
$('#cvMerge').addEventListener('show.bs.modal', mergeSay);
$('#cvMergeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  window.location.href = `customer.html?id=${c.id}&merged=${$('#cvMergeWho').value}`;
});
if (merged && merged !== c) {
  history.replaceState(null, '', `customer.html?id=${c.id}`);
  $('#cvEmailText').textContent = `${c.email} · ${merged.email}`;
  toast(`${merged.name} merged in: ${plural(movedN, 'order')} moved`, { undo: () => (window.location.href = `customer.html?id=${c.id}`) });
}

$('#cvExport').addEventListener('click', () => {
  const data = {
    customer: {
      id: c.id,
      name: c.name,
      email: c.email,
      phone: c.phone,
      address: [c.street, c.city, c.postcode, c.country],
      since: c.since,
      tags: c.tags,
      newsletter: c.subscribed,
      sms: c.sms,
    },
    orders: orders.map((o) => ({
      number: o.no,
      date: o.date,
      total: o.total,
      paid: o.pay,
      delivery: o.ship,
      items: o.lines.map((l) => ({ name: l.p.name, qty: l.qty, price: l.price })),
    })),
  };
  download(`customer-${c.id}.json`, `${JSON.stringify(data, null, 2)}\n`, 'application/json');
  toast(`customer-${c.id}.json saved`);
});

$('#cvDeleteGo').addEventListener('click', () => {
  Modal.getOrCreateInstance($('#cvDelete')).hide();
  window.location.href = `customers.html?deleted=${c.id}`;
});
