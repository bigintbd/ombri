/**
 * Search results (Pages > Search results): one search across the sample store's pages, orders, customers,
 * products and help articles. The query comes from ?q= (quick search's last row sends it here); the kinds,
 * sort and time filters change the list without a reload, and the address keeps the query so the page can
 * be shared or reloaded. Matches are marked in each title and snippet.
 * Icons used here: i-file-text i-receipt-text i-user i-package i-circle-help i-chevron-left i-chevron-right
 * i-arrow-up-right i-search
 */
import { PRODUCTS, CUSTOMERS, ORDERS, TODAY, money, when, art, avatar, payTag, shipTag, stateTag, param } from '../apps/shop.js';
import { fold } from '../apps/ui.js';

const { dom } = window.Ombri;
const { $, $$, html, render, icon } = dom;

const PER_PAGE = 8;
const KINDS = [
  ['all', 'All', ''],
  ['page', 'Pages', 'file-text'],
  ['order', 'Orders', 'receipt-text'],
  ['customer', 'Customers', 'user'],
  ['product', 'Products', 'package'],
  ['help', 'Help', 'circle-help'],
];

/* ---------- Everything that can be found, in one shape: kind, title, text, date, link, picture, tag ---------- */
const PAGES = $$('.side .nav-scroll a[href]:not([data-soon])').map((a) => ({
  kind: 'page',
  title: a.querySelector('.lbl').textContent.trim(),
  text: `Page · ${a.getAttribute('href')}`,
  href: a.getAttribute('href'),
  date: null,
}));
const HELP = [
  [
    'How refunds reach the customer',
    'Refunds go back to the card that paid, in 3 to 5 working days. Partial refunds keep the rest of the order open.',
  ],
  [
    'Changing a linen product’s care label',
    'Edit the product, open Details, and replace the care text. It shows on the product page and the packing slip.',
  ],
  ['Payout schedule and holds', 'Payouts leave every weekday. A new store’s first payout is held for 7 days while the account is checked.'],
  [
    'Returns within 30 days',
    'Customers can start a return from their order page. You approve it, print the label and refund once it arrives.',
  ],
  ['Two-step sign-in for staff', 'Turn on two-step sign-in in Settings, Security. Staff are asked for a code from an authenticator app.'],
  ['Shipping rates by weight', 'Set rates per zone and weight band. Orders over $120 can ship free with the Standard method.'],
].map(([title, text], i) => ({ kind: 'help', title, text, href: 'faq.html', date: new Date(2026, 10 - i, 3 + i * 4) }));

const ALL = [
  ...PAGES,
  ...ORDERS.map((o) => ({
    kind: 'order',
    title: `Order ${o.no} · ${o.who.name}`,
    text: `${o.lines.map((l) => `${l.qty} × ${l.p.name}`).join(', ')} · ${money(o.total)} · ${o.channel}`,
    href: `order.html?id=${o.id}`,
    date: o.date,
    pic: () => html`<span class="sr-ic tone-2" data-shape="cookie" aria-hidden="true">${icon('receipt-text')}</span>`,
    tags: () => html`${payTag(o.pay)}${shipTag(o.ship)}`,
  })),
  ...CUSTOMERS.map((c) => ({
    kind: 'customer',
    title: c.name,
    text: `${c.email} · ${c.city}, ${c.country} · ${c.orders} orders · ${money(c.spent)} spent`,
    href: `customer.html?id=${c.id}`,
    date: c.last || c.since,
    pic: () => avatar(c),
    tags: () => html`<span class="badge rounded-pill badge-soft-neutral">${c.segment}</span>`,
  })),
  ...PRODUCTS.map((p) => ({
    kind: 'product',
    title: p.name,
    text: `${p.cat} · ${p.sku} · ${money(p.price)} · ${p.stock ? `${p.stock} in stock` : 'Out of stock'} · ${p.vendor}`,
    href: `product.html?id=${p.id}`,
    date: p.created,
    pic: () => art(p, 'art-sm'),
    tags: () => stateTag(p.status),
  })),
  ...HELP,
];
ALL.forEach((x) => {
  x.hay = fold(`${x.title} ${x.text}`);
});

/* ---------- State ---------- */
const form = $('#srForm');
const input = $('#srQ');
const list = $('#srList');
const none = $('#srNone');
const pager = $('#srPager');
const sum = $('#srSum');
const kindsBox = $('#srKinds');
const sortSel = $('#srSort');
const whenSel = $('#srWhen');
const state = { q: param('q') ?? input.value, kind: param('kind') || 'all', page: 1 };
input.value = state.q;

// a quoted phrase matches as it is; other words must all appear, anywhere
function terms(q) {
  const out = [];
  const rest = q.replace(/"([^"]+)"/g, (m, phrase) => {
    out.push(fold(phrase.trim()));
    return ' ';
  });
  return [...out, ...fold(rest).split(/\s+/)].filter(Boolean);
}
function score(x, ts) {
  if (!ts.length) return 1;
  let s = 0;
  const title = fold(x.title);
  for (const t of ts) {
    if (!x.hay.includes(t)) return 0;
    s += title.startsWith(t) ? 30 : title.includes(t) ? 18 : 6;
  }
  return s;
}
// the text with each search term marked, built as nodes so no markup from the data is ever trusted
function marked(text, ts) {
  if (!ts.length) return text;
  const low = fold(text);
  const hits = [];
  for (const t of ts) {
    let at = low.indexOf(t);
    while (at >= 0) {
      hits.push([at, at + t.length]);
      at = low.indexOf(t, at + t.length);
    }
  }
  if (!hits.length) return text;
  hits.sort((a, b) => a[0] - b[0]);
  const parts = [];
  let from = 0;
  for (const [a, b] of hits) {
    if (a < from) continue;
    parts.push(text.slice(from, a), html`<mark>${text.slice(a, b)}</mark>`);
    from = b;
  }
  parts.push(text.slice(from));
  return html`${parts}`;
}

function found() {
  const ts = terms(state.q);
  const days = whenSel.value === 'all' ? Infinity : Number(whenSel.value);
  let rows = ALL.map((x) => ({ x, s: score(x, ts) })).filter(
    ({ x, s }) => s && (days === Infinity || (x.date && (TODAY - x.date) / 86400000 <= days)),
  );
  if (sortSel.value === 'best') rows.sort((a, b) => b.s - a.s || (b.x.date || 0) - (a.x.date || 0));
  else rows.sort((a, b) => ((b.x.date || 0) - (a.x.date || 0)) * (sortSel.value === 'new' ? 1 : -1));
  rows = rows.map((r) => r.x);
  return { ts, rows };
}

function draw() {
  const { ts, rows } = found();
  const count = (k) => (k === 'all' ? rows.length : rows.filter((x) => x.kind === k).length);
  render(
    kindsBox,
    html`${KINDS.map(
      ([k, label]) =>
        html`<input type="radio" name="srKind" id="srK-${k}" value="${k}" ${dom.raw(state.kind === k ? 'checked' : '')} /><label
            for="srK-${k}"
            >${label}<span class="sr-n tn">${count(k)}</span></label
          >`,
    )}`,
  );
  const shown = state.kind === 'all' ? rows : rows.filter((x) => x.kind === state.kind);
  const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
  state.page = Math.min(state.page, pages);
  const slice = shown.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
  const what = state.q.trim() ? html`for “<b>${state.q.trim()}</b>”` : 'in the whole store';
  render(sum, html`${dom.fmt(shown.length)} ${shown.length === 1 ? 'result' : 'results'} ${what}`);
  none.hidden = shown.length > 0;
  render(
    list,
    html`${slice.map(
      (x) =>
        html`<li class="sr-i">
          ${x.pic ? x.pic() : html`<span class="sr-ic tone-1" data-shape="flower" aria-hidden="true">${icon(KINDS.find((k) => k[0] === x.kind)[2])}</span>`}
          <div class="sr-b">
            <a class="sr-t" href="${x.href}">${marked(x.title, ts)}</a>
            <p class="sr-x">${marked(x.text, ts)}</p>
            <p class="sr-m">
              <span class="sr-kind">${KINDS.find((k) => k[0] === x.kind)[1].replace(/s$/, '')}</span
              >${x.date ? html`<span>${when(x.date, true)}</span>` : ''}${x.tags ? x.tags() : ''}
            </p>
          </div>
          <span class="sr-go" aria-hidden="true">${icon('arrow-up-right')}</span>
        </li>`,
    )}`,
  );
  render(
    pager,
    pages > 1
      ? html`<ul class="pagination">
          <li class="page-item${state.page === 1 ? ' disabled' : ''}">
            <button
              type="button"
              class="page-link"
              data-p="${state.page - 1}"
              aria-label="Previous page"
              ${dom.raw(state.page === 1 ? 'disabled' : '')}
            >
              ${icon('chevron-left')}
            </button>
          </li>
          ${Array.from({ length: pages }, (_, i) => i + 1).map(
            (p) =>
              html`<li class="page-item${p === state.page ? ' active' : ''}">
                <button
                  type="button"
                  class="page-link"
                  data-p="${p}"
                  aria-label="Page ${p}"
                  ${dom.raw(p === state.page ? 'aria-current="page"' : '')}
                >
                  ${p}
                </button>
              </li>`,
          )}
          <li class="page-item${state.page === pages ? ' disabled' : ''}">
            <button
              type="button"
              class="page-link"
              data-p="${state.page + 1}"
              aria-label="Next page"
              ${dom.raw(state.page === pages ? 'disabled' : '')}
            >
              ${icon('chevron-right')}
            </button>
          </li>
        </ul>`
      : '',
  );
  window.Ombri.shapes.apply(list);
  drawRelated();
}

/* ---------- Related searches: other words from the matching titles ---------- */
function drawRelated() {
  const seen = new Set(terms(state.q));
  const tally = new Map();
  found()
    // product, page and help titles make good next searches; people's names and order numbers don't
    .rows.filter((x) => x.kind !== 'order' && x.kind !== 'customer')
    .slice(0, 40)
    .forEach((x) =>
      fold(x.title)
        .split(/[^a-z0-9]+/)
        .filter((w) => w.length > 3 && !seen.has(w) && !/^\d+$/.test(w))
        .forEach((w) => tally.set(w, (tally.get(w) || 0) + 1)),
    );
  const top = [...tally].sort((a, b) => b[1] - a[1]).slice(0, 6);
  const base = state.q.trim();
  render(
    $('#srRel'),
    top.length
      ? html`${top.map(
          ([w]) =>
            html`<li>
              <a href="search.html?q=${encodeURIComponent(`${base} ${w}`.trim())}"
                >${icon('search')}<span>${base} <b>${w}</b></span></a
              >
            </li>`,
        )}`
      : html`<li class="sr-rel-none">Search for a word to see related searches.</li>`,
  );
}

/* ---------- Wiring ---------- */
function remember() {
  const u = new URL(window.location.href);
  u.searchParams.set('q', state.q);
  if (state.kind === 'all') u.searchParams.delete('kind');
  else u.searchParams.set('kind', state.kind);
  window.history.replaceState(null, '', u);
}
form.addEventListener('submit', (e) => {
  e.preventDefault();
  state.q = input.value;
  state.page = 1;
  remember();
  draw();
});
kindsBox.addEventListener('change', (e) => {
  state.kind = e.target.value;
  state.page = 1;
  remember();
  draw();
  $(`#srK-${state.kind}`)?.focus();
});
[sortSel, whenSel].forEach((s) =>
  s.addEventListener('change', () => {
    state.page = 1;
    draw();
  }),
);
pager.addEventListener('click', (e) => {
  const b = e.target.closest('[data-p]');
  if (!b || b.disabled) return;
  state.page = Number(b.dataset.p);
  draw();
  list.closest('.card').scrollIntoView({ block: 'start', behavior: dom.reducedMotion() ? 'auto' : 'smooth' });
});
$('#srReset').addEventListener('click', () => {
  state.kind = 'all';
  whenSel.value = 'all';
  state.page = 1;
  remember();
  draw();
});
draw();
