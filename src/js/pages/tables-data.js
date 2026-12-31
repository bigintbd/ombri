/**
 * Data table page (sample data, seeded so it is the same on every load). Loads after js/ombri.min.js.
 * Icons used here: i-truck i-download i-trash-2 i-eye i-printer i-rotate-ccw i-mail i-chart-column i-plus
 */
const { data: D, dom, table, toast } = window.Ombri;
const { $, html, tone } = dom;

const money = (v, d = 2) => `$${dom.fmt(v, d)}`;
const r = D.rng(2026);

/* ---------- Orders ---------- */
const PEOPLE = [
  'Mia Reyes',
  'Leo Kim',
  'Sara Patel',
  'Noor Haddad',
  'Tom Okafor',
  'Ava Lindqvist',
  'Kenji Sato',
  'Lucía Ortega',
  'Priya Nair',
  'Ben Adeyemi',
  'Chloé Martin',
  'Omar Farouk',
  'Isla Brennan',
  'Mateo Rossi',
  'Hana Novak',
  'Ravi Mehta',
];
const ITEMS = [
  ['Arc floor lamp', 189],
  ['Stoneware mug set', 42],
  ['Linen throw', 64],
  ['Ceramic vase', 36],
  ['Oak serving board', 48],
  ['Wool cushion', 39],
  ['Glass carafe', 28],
  ['Rattan basket', 54],
  ['Brass candle holder', 31],
  ['Cotton apron', 24],
];
const STATUS = ['Paid', 'Paid', 'Shipped', 'Shipped', 'Delivered', 'Delivered', 'Pending', 'Refunded'];
const TONE = { Paid: 'note', Shipped: 'accent', Delivered: 'positive', Pending: 'caution', Refunded: 'critical' };
const CHANNEL = ['Online store', 'Online store', 'Marketplace', 'In person'];
const CITY = ['Leeds, UK', 'Rotterdam, NL', 'Newark, US', 'Sydney, AU', 'Dublin, IE', 'Toronto, CA', 'Lyon, FR', 'Osaka, JP'];
const DAYS = D.days(40);

const ORDERS = Array.from({ length: 64 }, (_, i) => {
  const lines = Array.from({ length: 1 + Math.floor(r() * 3) }, () => {
    const [name, price] = D.pick(ITEMS, r);
    return { name, price, qty: 1 + Math.floor(r() * 3) };
  });
  const total = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const date = DAYS[Math.floor(r() * DAYS.length)];
  return {
    id: `#${4900 - i}`,
    who: D.pick(PEOPLE, r),
    date,
    day: D.label(date),
    channel: D.pick(CHANNEL, r),
    status: D.pick(STATUS, r),
    items: lines.reduce((s, l) => s + l.qty, 0),
    total,
    lines,
    city: D.pick(CITY, r),
    i,
  };
}).sort((a, b) => b.date - a.date);

const statusTag = (s) => html`<span class="badge rounded-pill badge-soft-${TONE[s]}">${s}</span>`;
const detail = (o) =>
  html`<div class="od">
    <div>
      <h3>Items</h3>
      <ul class="od-lines">
        ${o.lines.map((l) => html`<li><span>${l.qty} × ${l.name}</span><span class="num">${money(l.price * l.qty)}</span></li>`)}
      </ul>
    </div>
    <div>
      <h3>Ships to</h3>
      <p class="od-ship">${o.who}<small>${o.city} · ${o.channel}</small></p>
    </div>
  </div>`;

const orders = table($('#orders'), {
  label: 'Orders',
  rows: ORDERS,
  pageSizes: [8, 16, 32],
  select: true,
  columnsMenu: true,
  export: { file: 'northwind-orders', title: 'Northwind orders' },
  expand: detail,
  views: {
    key: 'orders',
    presets: [
      { name: 'To ship', state: { filter: 'Paid', sorts: [{ key: 'day', dir: 'asc' }] } },
      { name: 'Refunds', state: { filter: 'Refunded', sorts: [{ key: 'total', dir: 'desc' }], hidden: ['channel'] } },
    ],
  },
  search: { placeholder: 'Search orders', keys: ['id', 'who', 'city'] },
  filter: { key: 'status', label: 'Status', options: ['Any status', 'Paid', 'Pending', 'Shipped', 'Delivered', 'Refunded'] },
  columns: [
    {
      key: 'id',
      label: 'Order',
      sort: true,
      toggle: false,
      cell: (o) => html`<b class="tn">${o.id}</b>`,
      sortValue: (o) => Number(o.id.slice(1)),
    },
    {
      key: 'who',
      label: 'Customer',
      sort: true,
      cell: (o) =>
        html`<span class="dt-who"
          ><span class="av ${tone(o.i)}" data-shape="clover" aria-hidden="true">${dom.initials(o.who)}</span
          ><span><b>${o.who}</b><small>${o.city}</small></span></span
        >`,
    },
    {
      key: 'day',
      label: 'Date',
      sort: true,
      sortValue: (o) => o.date.getTime(),
      csv: (o) => o.date.toISOString().slice(0, 10),
      hide: 'sm',
    },
    { key: 'channel', label: 'Channel', sort: true, hide: 'md' },
    { key: 'items', label: 'Items', sort: true, align: 'end', hidden: true, cell: (o) => html`<span class="num">${o.items}</span>` },
    { key: 'status', label: 'Status', sort: true, cell: (o) => statusTag(o.status) },
    {
      key: 'total',
      label: 'Total',
      sort: true,
      align: 'end',
      cell: (o) => html`<span class="num">${money(o.total)}</span>`,
      csv: (o) => o.total.toFixed(2),
    },
  ],
  bulk: [
    { id: 'ship', label: 'Mark shipped', icon: 'truck' },
    { id: 'delete', label: 'Delete', icon: 'trash-2', danger: true },
  ],
  onBulk: (id, rows) => {
    if (id === 'ship') {
      const moved = rows.filter((o) => o.status === 'Paid' || o.status === 'Pending');
      moved.forEach((o) => {
        o.status = 'Shipped';
      });
      orders.refresh();
      toast(
        moved.length ? `${moved.length} ${moved.length === 1 ? 'order' : 'orders'} marked shipped` : 'Those orders have already gone out',
      );
    } else {
      const gone = new Set(rows);
      const before = ORDERS.slice();
      orders.setRows(ORDERS.filter((o) => !gone.has(o)));
      toast(`${rows.length} ${rows.length === 1 ? 'order' : 'orders'} deleted`, { undo: () => orders.setRows(before) });
    }
  },
  actions: () => [
    { id: 'view', label: 'View order', icon: 'eye' },
    { id: 'print', label: 'Print packing slip', icon: 'printer' },
    { id: 'refund', label: 'Refund', icon: 'rotate-ccw', danger: true },
  ],
  onAction: (id, o) => {
    // the order numbers match the Orders app; a refund opens the order with its refund dialog
    const n = Number(o.id.slice(1));
    window.location.href = id === 'refund' ? `order.html?id=${n}&refund=1` : `order.html?id=${n}`;
  },
  empty: { title: 'No orders match', text: 'Try another name, order number or status.' },
});

$('#orders').addEventListener('ombri:export', (e) => toast(`${e.detail.rows} orders saved as ${e.detail.file}`));

/* ---------- Customers ---------- */
const SEG = ['New', 'Returning', 'Loyal'];
const CUSTOMERS = PEOPLE.map((who, i) => {
  const orders = 1 + Math.floor(r() * 18);
  return {
    id: `c${i}`,
    who,
    email: `${who.split(' ')[0].toLowerCase()}@example.com`,
    orders,
    spent: orders * (40 + r() * 120),
    segment: SEG[Math.min(2, Math.floor(orders / 6))],
    i,
  };
});
table($('#customers'), {
  label: 'Customers',
  rows: CUSTOMERS,
  pageSize: 6,
  search: { placeholder: 'Search customers', keys: ['who', 'email'] },
  filter: { key: 'segment', label: 'Segment', options: ['All segments', ...SEG] },
  columns: [
    {
      key: 'who',
      label: 'Customer',
      sort: true,
      cell: (c) =>
        html`<span class="dt-who"
          ><span class="av ${tone(c.i)}" data-shape="flower" aria-hidden="true">${dom.initials(c.who)}</span
          ><span><b>${c.who}</b><small>${c.email}</small></span></span
        >`,
    },
    { key: 'segment', label: 'Segment', sort: true, hide: 'sm' },
    { key: 'orders', label: 'Orders', sort: true, align: 'end', cell: (c) => html`<span class="num">${c.orders}</span>` },
    { key: 'spent', label: 'Spent', sort: true, align: 'end', cell: (c) => html`<span class="num">${money(c.spent, 0)}</span>` },
  ],
  actions: () => [{ id: 'mail', label: 'Email customer', icon: 'mail' }],
  onAction: (id, c) =>
    (window.location.href = `email.html?to=${encodeURIComponent(c.email || `${c.who.split(' ')[0].toLowerCase()}@example.com`)}`),
});

/* ---------- Inventory: editing in place, column filters and row heights ---------- */
const CATS = ['Lighting', 'Kitchen', 'Textiles', 'Decor'];
const STOCK = [
  ['Arc floor lamp', 'Lighting', 189, 42],
  ['Brass candle holder', 'Lighting', 31, 8],
  ['Stoneware mug set', 'Kitchen', 42, 120],
  ['Glass carafe', 'Kitchen', 28, 0],
  ['Oak serving board', 'Kitchen', 48, 36],
  ['Linen throw', 'Textiles', 64, 14],
  ['Wool cushion', 'Textiles', 39, 77],
  ['Cotton apron', 'Textiles', 24, 51],
  ['Ceramic vase', 'Decor', 36, 22],
  ['Rattan basket', 'Decor', 54, 5],
].map(([name, cat, price, stock], i) => ({
  id: `p${i}`,
  name,
  sku: `NW-${1040 + i * 7}`,
  cat,
  price,
  stock,
  state: stock === 0 ? 'Draft' : 'Active',
  i,
}));
const stockTag = (n) =>
  n === 0
    ? html`<span class="badge rounded-pill badge-soft-critical">Out</span>`
    : n < 15
      ? html`<span class="badge rounded-pill badge-soft-caution">${n} left</span>`
      : html`<span class="num">${n}</span>`;
const stockTable = table($('#stock'), {
  label: 'Inventory',
  cells: true,
  rows: STOCK,
  pageSize: 10,
  density: true,
  columnFilters: true,
  search: { placeholder: 'Search products or SKUs', keys: ['name', 'sku'] },
  columns: [
    {
      key: 'name',
      label: 'Product',
      sort: true,
      filter: 'text',
      edit: 'text',
      validate: (v, p) =>
        !v
          ? 'Give the product a name'
          : STOCK.some((x) => x !== p && x.name.toLowerCase() === v.toLowerCase())
            ? 'Another product has this name'
            : '',
      total: 'count',
      totalFormat: (n) => `${n} products`,
      cell: (p) =>
        html`<span class="dt-who"
          ><span><b>${p.name}</b><small>${p.sku}</small></span></span
        >`,
    },
    { key: 'cat', label: 'Category', sort: true, filter: 'select', options: CATS },
    {
      key: 'price',
      label: 'Price',
      sort: true,
      align: 'end',
      edit: 'number',
      validate: (v) => (v <= 0 ? 'Prices start above $0' : v > 5000 ? 'Over $5,000 needs approval' : ''),
      cell: (p) => html`<span class="num">${money(p.price)}</span>`,
    },
    {
      key: 'stock',
      label: 'In stock',
      sort: true,
      align: 'end',
      edit: 'number',
      validate: (v) => (v < 0 || !Number.isInteger(v) ? 'Use a whole number, 0 or more' : ''),
      cell: (p) => stockTag(p.stock),
      total: 'sum',
      totalFormat: (n) => `${dom.fmt(n)} in stock`,
    },
    { key: 'state', label: 'Status', sort: true, filter: 'select', options: ['Active', 'Draft', 'Archived'], edit: 'select' },
  ],
  actions: () => [{ id: 'delete', label: 'Delete product', icon: 'trash-2', danger: true }],
  onAction: (id, p) => {
    const at = STOCK.indexOf(p);
    STOCK.splice(at, 1);
    stockTable.setRows(STOCK);
    toast(`${p.name} deleted`, {
      undo: () => {
        STOCK.splice(at, 0, p);
        stockTable.setRows(STOCK);
      },
    });
  },
  onEdit: (p, key, value, before) => {
    const what = { name: 'Name', price: 'Price', stock: 'Stock', state: 'Status' }[key];
    const show = key === 'price' ? money(value) : value;
    const was = key === 'price' ? money(before) : before;
    toast(`${what} of ${p.name}: ${was} → ${show}`);
  },
  empty: { title: 'No products match', text: 'Clear a column filter or try another search.' },
});
// a new product starts as a draft, with its name open to type
let added = 0;
$('#stockAdd').addEventListener('click', () => {
  added += 1;
  const p = {
    id: `new${added}`,
    name: `New product ${added}`,
    sku: `NW-${3000 + added}`,
    cat: 'Decor',
    price: 20,
    stock: 0,
    state: 'Draft',
    i: STOCK.length,
  };
  STOCK.push(p);
  stockTable.setRows(STOCK);
  stockTable.edit(p.id, 'name');
});

/* ---------- Support tickets grouped by status ---------- */
const TSTATUS = ['Open', 'Waiting on customer', 'Solved'];
const TOPICS = [
  'Where is my order?',
  'Refund for a broken vase',
  'Change delivery address',
  'Discount code not working',
  'Invoice for my company',
  'Wrong colour sent',
  'Stock date for the lamp',
  'Gift wrap request',
];
const AGENTS = ['Mia Reyes', 'Leo Kim', 'Jordan Lee'];
const PRIO = ['Low', 'Normal', 'High'];
const PRIO_TONE = { Low: 'neutral', Normal: 'note', High: 'critical' };
const TICKETS = Array.from({ length: 14 }, (_, i) => ({
  id: `T-${3100 + i}`,
  topic: TOPICS[i % TOPICS.length],
  who: PEOPLE[(i * 5) % PEOPLE.length],
  agent: AGENTS[i % 3],
  prio: PRIO[Math.floor(r() * 3)],
  status: TSTATUS[i % 5 === 0 ? 2 : i % 3 === 0 ? 1 : i % 4 === 0 ? 2 : 0],
  age: 1 + Math.floor(r() * 70),
  i,
}));
table($('#tickets'), {
  label: 'Support tickets',
  rows: TICKETS,
  pageSize: 20,
  groupBy: 'status',
  groupOrder: TSTATUS,
  search: { placeholder: 'Search tickets', keys: ['id', 'topic', 'who'] },
  columns: [
    { key: 'id', label: 'Ticket', sort: true, cell: (t) => html`<b class="tn">${t.id}</b>` },
    { key: 'topic', label: 'Topic', sort: true, cell: (t) => html`<span><b>${t.topic}</b><small>${t.who}</small></span>` },
    { key: 'agent', label: 'Agent', sort: true, hide: 'md' },
    {
      key: 'prio',
      label: 'Priority',
      sort: true,
      sortValue: (t) => PRIO.indexOf(t.prio),
      cell: (t) => html`<span class="badge rounded-pill badge-soft-${PRIO_TONE[t.prio]}">${t.prio}</span>`,
    },
    {
      key: 'age',
      label: 'Age',
      sort: true,
      align: 'end',
      hide: 'sm',
      cell: (t) => html`<span class="num">${t.age < 24 ? `${t.age} h` : `${Math.round(t.age / 24)} d`}</span>`,
    },
  ],
});

/* ---------- Loading and empty ---------- */
const PAYOUTS = Array.from({ length: 5 }, (_, i) => ({
  id: `PO-${880 - i}`,
  day: D.label(DAYS[DAYS.length - 1 - i * 7]),
  amount: 2400 + r() * 4200,
  i,
}));
const payouts = table($('#payouts'), {
  label: 'Payouts',
  rows: PAYOUTS,
  pageSize: 5,
  columns: [
    { key: 'id', label: 'Payout', cell: (p) => html`<b class="tn">${p.id}</b>` },
    { key: 'day', label: 'Paid on' },
    { key: 'amount', label: 'Amount', align: 'end', cell: (p) => html`<span class="num">${money(p.amount)}</span>` },
  ],
  empty: { title: 'No payouts yet', text: 'Your first payout arrives 7 days after your first sale.' },
});
const card = $('#statesCard');
const emptyBtn = $('#stEmpty');
$('#stReload').addEventListener('click', async () => {
  await window.Ombri.states.loading(card, 900);
  toast('Payouts reloaded');
});
emptyBtn.addEventListener('click', () => {
  const on = emptyBtn.getAttribute('aria-pressed') !== 'true';
  emptyBtn.setAttribute('aria-pressed', String(on));
  emptyBtn.textContent = on ? 'Show payouts' : 'Show empty';
  payouts.setRows(on ? [] : PAYOUTS);
});

/* ---------- Resize and move columns: the full catalogue ---------- */
const CAT_OF = {
  Lighting: ['Arc floor lamp', 'Desk lamp', 'Pendant shade', 'Wall light'],
  Kitchen: ['Stoneware mug set', 'Glass carafe', 'Oak serving board', 'Copper kettle'],
  Textiles: ['Linen throw', 'Wool cushion', 'Cotton apron', 'Waffle towel'],
  Decor: ['Ceramic vase', 'Rattan basket', 'Brass candle holder', 'Woven tray'],
};
const FINISH = ['Sand', 'Moss', 'Clay', 'Ink', 'Rose'];
const CATALOG = Object.entries(CAT_OF)
  .flatMap(([cat, names]) =>
    names.flatMap((nm) => FINISH.slice(0, 2 + Math.floor(r() * 3)).map((f) => ({ cat, name: `${nm}, ${f.toLowerCase()}` }))),
  )
  .map((p, i) => ({
    id: `c${i}`,
    ...p,
    sku: `NW-${2100 + i * 13}`,
    price: Math.round(18 + r() * 220),
    stock: Math.floor(r() * 140),
    rating: +(3.4 + r() * 1.6).toFixed(1),
    sold: Math.floor(r() * 320),
    added: DAYS[Math.floor(r() * DAYS.length)],
  }));
table($('#catalog'), {
  label: 'Product catalogue',
  rows: CATALOG,
  pageSize: 10,
  pageSizes: [10, 20, 40],
  resizable: true,
  reorder: true,
  multiSort: true,
  columnsMenu: true,
  search: { placeholder: 'Search the catalogue', keys: ['name', 'sku', 'cat'] },
  filter: { key: 'cat', label: 'Category', options: ['All categories', ...Object.keys(CAT_OF)] },
  columns: [
    { key: 'name', label: 'Product', sort: true, toggle: false, cell: (p) => html`<b>${p.name}</b>` },
    { key: 'sku', label: 'SKU', sort: true, cell: (p) => html`<span class="num">${p.sku}</span>` },
    { key: 'cat', label: 'Category', sort: true },
    { key: 'price', label: 'Price', sort: true, align: 'end', cell: (p) => html`<span class="num">${money(p.price, 0)}</span>` },
    { key: 'stock', label: 'In stock', sort: true, align: 'end', cell: (p) => stockTag(p.stock) },
    { key: 'rating', label: 'Rating', sort: true, align: 'end', cell: (p) => html`<span class="num">${p.rating.toFixed(1)}</span>` },
    { key: 'sold', label: 'Sold this month', sort: true, align: 'end', cell: (p) => html`<span class="num">${p.sold}</span>` },
    { key: 'added', label: 'Added', sort: true, sortValue: (p) => +p.added, cell: (p) => D.label(p.added), hidden: true },
  ],
});

/* ---------- Drag rows into order: the home page's featured products ---------- */
const ITEM = Object.fromEntries(STOCK.map((p) => [p.name, p]));
const FEATURED0 = [
  'Arc floor lamp',
  'Linen throw',
  'Stoneware mug set',
  'Rattan basket',
  'Wool cushion',
  'Glass carafe',
  'Ceramic vase',
  'Oak serving board',
].map((nm, i) => ({ id: `f${i}`, name: nm, cat: ITEM[nm].cat, price: ITEM[nm].price, pos: i + 1 }));
let FEATURED = FEATURED0.map((p) => ({ ...p }));
const featured = table($('#featured'), {
  label: 'Featured products, in the order they show',
  rows: FEATURED,
  pageSize: 8,
  rowDrag: true,
  columns: [
    { key: 'pos', label: 'Place', align: 'end', cell: (p) => html`<span class="num">${p.pos}</span>` },
    { key: 'name', label: 'Product', cell: (p) => html`<b>${p.name}</b>` },
    { key: 'cat', label: 'Category', hide: 'sm' },
    { key: 'price', label: 'Price', align: 'end', cell: (p) => html`<span class="num">${money(p.price, 0)}</span>` },
  ],
  onRowMove: (list) => {
    list.forEach((p, i) => {
      p.pos = i + 1;
    });
    toast('Home page order saved');
  },
});
$('#featReset').addEventListener('click', () => {
  FEATURED = FEATURED0.map((p) => ({ ...p }));
  featured.setRows(FEATURED);
  toast('Order reset');
});

/* ---------- Infinite scrolling: 1,000 transactions, fetched 25 at a time ---------- */
const KINDS = [
  ['Order', 1],
  ['Order', 1],
  ['Order', 1],
  ['Refund', -1],
  ['Payout', -1],
  ['Fee', -1],
];
// one transaction from its number, so every fetch gives the same rows
const txn = (n) => {
  const g = D.rng(5000 + n);
  const [kind, sign] = KINDS[Math.floor(g() * KINDS.length)];
  const who = PEOPLE[Math.floor(g() * PEOPLE.length)];
  const amount = sign * (kind === 'Payout' ? 900 + g() * 2600 : kind === 'Fee' ? 2 + g() * 18 : 18 + g() * 260);
  return {
    id: `TX-${90000 - n}`,
    when: new Date(2026, 11, 20, 18 - (n % 12), 59 - ((n * 7) % 60)) - Math.floor(n / 12) * 86400000,
    kind,
    who: kind === 'Payout' ? 'Northwind bank account' : kind === 'Fee' ? 'Card processing' : who,
    amount,
    n,
  };
};
const TXNS = Array.from({ length: 25 }, (_, n) => txn(n));
const stamp = (t) => new Date(t).toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
table($('#ledger'), {
  label: 'Transactions',
  rows: TXNS,
  // a server would answer this; here it is a short wait and rows made from their number
  infinite: {
    batch: 25,
    total: 1000,
    fetch: (from, count) => new Promise((done) => setTimeout(() => done(Array.from({ length: count }, (_, k) => txn(from + k))), 500)),
  },
  search: { placeholder: 'Search loaded transactions', keys: ['id', 'who', 'kind'] },
  columns: [
    {
      key: 'id',
      label: 'Transaction',
      cell: (t) =>
        html`<span class="dt-who"
          ><span><b class="tn">${t.id}</b><small>${stamp(t.when)}</small></span></span
        >`,
    },
    {
      key: 'kind',
      label: 'Kind',
      cell: (t) =>
        html`<span class="badge rounded-pill badge-soft-${t.kind === 'Order' ? 'positive' : t.kind === 'Refund' ? 'caution' : 'neutral'}"
          >${t.kind}</span
        >`,
    },
    { key: 'who', label: 'Who', hide: 'sm' },
    {
      key: 'amount',
      label: 'Amount',
      align: 'end',
      cell: (t) => html`<span class="num">${t.amount < 0 ? '−' : '+'}${money(Math.abs(t.amount))}</span>`,
    },
  ],
});

/* ---------- Rows in a tree: the budget by department, team and line ---------- */
const line = (id, name, budget, spent) => ({ id, name, budget, spent });
const team = (id, name, lines) => ({
  id,
  name,
  budget: lines.reduce((t, l) => t + l.budget, 0),
  spent: lines.reduce((t, l) => t + l.spent, 0),
  children: lines,
});
const dept = (id, name, teams) => ({
  id,
  name,
  budget: teams.reduce((t, x) => t + x.budget, 0),
  spent: teams.reduce((t, x) => t + x.spent, 0),
  children: teams,
});
const BUDGET = [
  dept('d1', 'Marketing', [
    team('d1t1', 'Brand', [line('d1t1a', 'Photo shoots', 18000, 16400), line('d1t1b', 'Design agency', 24000, 26100)]),
    team('d1t2', 'Growth', [
      line('d1t2a', 'Search ads', 42000, 39800),
      line('d1t2b', 'Social ads', 30000, 33250),
      line('d1t2c', 'Email tools', 6000, 5400),
    ]),
  ]),
  dept('d2', 'Operations', [
    team('d2t1', 'Warehouse', [line('d2t1a', 'Rent', 60000, 60000), line('d2t1b', 'Packing materials', 14000, 15900)]),
    team('d2t2', 'Shipping', [line('d2t2a', 'Carriers', 88000, 91200), line('d2t2b', 'Returns', 9000, 7300)]),
  ]),
  dept('d3', 'Product', [
    team('d3t1', 'Sourcing', [line('d3t1a', 'Samples', 12000, 9900), line('d3t1b', 'Trade fairs', 16000, 17800)]),
    team('d3t2', 'Website', [line('d3t2a', 'Hosting', 7200, 7200), line('d3t2b', 'Apps and plugins', 4800, 5650)]),
  ]),
];
const budget = table($('#budget'), {
  label: 'Budget for the year',
  rows: BUDGET,
  tree: { open: ['d1'] },
  pageSize: 30,
  search: { placeholder: 'Search lines', keys: ['name'] },
  columns: [
    { key: 'name', label: 'Department, team or line', sort: true },
    { key: 'budget', label: 'Budget', sort: true, align: 'end', cell: (b) => html`<span class="num">${money(b.budget, 0)}</span>` },
    {
      key: 'spent',
      label: 'Spent',
      sort: true,
      align: 'end',
      hide: 'sm',
      cell: (b) => html`<span class="num">${money(b.spent, 0)}</span>`,
    },
    {
      key: 'left',
      label: 'Left',
      align: 'end',
      sort: true,
      sortValue: (b) => b.budget - b.spent,
      cell: (b) => {
        const left = b.budget - b.spent;
        return html`<span class="num ${left < 0 ? 'text-critical' : ''}">${left < 0 ? '−' : ''}${money(Math.abs(left), 0)}</span>`;
      },
    },
  ],
});
$('#treeAll').addEventListener('click', (e) => {
  const on = e.currentTarget.getAttribute('aria-pressed') !== 'true';
  budget.openAll(on);
  e.currentTarget.setAttribute('aria-pressed', String(on));
  e.currentTarget.textContent = on ? 'Close all' : 'Open all';
});

/* ---------- Virtual scrolling: 50,000 order lines ---------- */
const LINE_STATES = ['Paid', 'Paid', 'Paid', 'Pending', 'Refunded'];
const LINES = Array.from({ length: 50000 }, (_, n) => {
  const g = D.rng(80000 + n);
  const [product, price] = ITEMS[Math.floor(g() * ITEMS.length)];
  const qty = 1 + Math.floor(g() * 4);
  return {
    id: `L-${String(n + 1).padStart(5, '0')}`,
    n,
    product,
    who: PEOPLE[Math.floor(g() * PEOPLE.length)],
    qty,
    total: price * qty,
    state: LINE_STATES[Math.floor(g() * LINE_STATES.length)],
  };
});
table($('#lines'), {
  label: 'Order lines',
  cells: true,
  rows: LINES,
  virtual: true,
  select: true,
  search: { placeholder: 'Search 50,000 lines', keys: ['id', 'product', 'who'] },
  filter: { key: 'state', label: 'Status', options: ['All', 'Paid', 'Pending', 'Refunded'] },
  columns: [
    { key: 'id', label: 'Line', sort: true, sortValue: (l) => l.n, cell: (l) => html`<b class="tn">${l.id}</b>` },
    { key: 'product', label: 'Product', sort: true },
    { key: 'who', label: 'Customer', sort: true, hide: 'md' },
    { key: 'qty', label: 'Qty', sort: true, align: 'end', hide: 'sm' },
    { key: 'total', label: 'Total', sort: true, align: 'end', cell: (l) => html`<span class="num">${money(l.total)}</span>` },
  ],
});

/* ---------- Server paging: a sample server that pages, sorts, searches and filters 2,480 accounts ---------- */
const PLANS = ['Free', 'Team', 'Team', 'Business'];
const PLAN_TONE = { Free: 'neutral', Team: 'note', Business: 'accent' };
const COUNTRIES = ['United Kingdom', 'Netherlands', 'United States', 'Australia', 'Ireland', 'Canada', 'France', 'Japan'];
const FIRMS = ['Harbour', 'Juniper', 'Copper', 'Meadow', 'Lantern', 'Quarry', 'Orchard', 'Signal', 'Willow', 'Beacon', 'Fern', 'Atlas'];
const TRADES = ['Studio', 'Supply', 'Labs', 'Foods', 'Works', 'Goods', 'Health', 'Travel'];
const ACCOUNTS = (() => {
  const g = D.rng(77);
  return Array.from({ length: 2480 }, (_, i) => {
    const plan = PLANS[Math.floor(g() * PLANS.length)];
    const seats = plan === 'Free' ? 1 + Math.floor(g() * 3) : plan === 'Team' ? 3 + Math.floor(g() * 22) : 20 + Math.floor(g() * 180);
    return {
      id: `AC-${String(10001 + i)}`,
      name: `${FIRMS[Math.floor(g() * FIRMS.length)]} ${TRADES[Math.floor(g() * TRADES.length)]}`,
      plan,
      country: COUNTRIES[Math.floor(g() * COUNTRIES.length)],
      seats,
      mrr: plan === 'Free' ? 0 : seats * (plan === 'Team' ? 12 : 29),
      joined: new Date(2021, 0, 1 + Math.floor(g() * 2180)),
    };
  });
})();
// what a server does with the table's question: filter, sort, then send one page and the count
let failNext = false;
function accountsApi({ page, size, sort, q, filter, filters, signal }) {
  return new Promise((resolve, reject) => {
    const wait = setTimeout(
      () => {
        if (failNext) {
          failNext = false;
          $('#srvFail').setAttribute('aria-pressed', 'false');
          reject(new Error('The server answered 503: busy, try again in a moment.'));
          return;
        }
        const words = q.toLowerCase();
        let list = ACCOUNTS.filter(
          (a) =>
            (!words || `${a.id} ${a.name} ${a.country}`.toLowerCase().includes(words)) &&
            (!filter || a.plan === filter) &&
            Object.entries(filters).every(([k, v]) => String(a[k]) === v),
        );
        if (sort.length)
          list = [...list].sort((x, y) => {
            for (const { key, dir } of sort) {
              const d = typeof x[key] === 'string' ? x[key].localeCompare(y[key]) : x[key] - y[key];
              if (d) return dir === 'asc' ? d : -d;
            }
            return 0;
          });
        resolve({ rows: list.slice((page - 1) * size, page * size), total: list.length });
      },
      250 + Math.random() * 400,
    );
    signal.addEventListener('abort', () => {
      clearTimeout(wait);
      reject(new DOMException('Replaced by a newer request', 'AbortError'));
    });
  });
}
table($('#accounts'), {
  label: 'Accounts',
  server: accountsApi,
  pageSizes: [10, 25, 50],
  select: true,
  multiSort: true,
  columnFilters: true,
  search: { placeholder: 'Search accounts' },
  filter: { key: 'plan', label: 'Plan', options: ['Any plan', 'Free', 'Team', 'Business'] },
  empty: { title: 'No accounts match', text: 'Try another search, plan or country.' },
  columns: [
    {
      key: 'name',
      label: 'Account',
      sort: true,
      cell: (a) =>
        html`<span class="dt-who"
          ><span><b>${a.name}</b><small class="tn">${a.id}</small></span></span
        >`,
    },
    {
      key: 'plan',
      label: 'Plan',
      sort: true,
      cell: (a) => html`<span class="badge rounded-pill badge-soft-${PLAN_TONE[a.plan]}">${a.plan}</span>`,
    },
    { key: 'country', label: 'Country', sort: true, hide: 'md', filter: 'select', options: COUNTRIES },
    { key: 'seats', label: 'Seats', sort: true, align: 'end', cell: (a) => html`<span class="num">${a.seats}</span>` },
    { key: 'mrr', label: 'Monthly', sort: true, align: 'end', cell: (a) => html`<span class="num">${money(a.mrr, 0)}</span>` },
  ],
});
$('#srvFail').addEventListener('click', (e) => {
  failNext = !failNext;
  e.currentTarget.setAttribute('aria-pressed', String(failNext));
  toast(failNext ? 'The next page, sort or search will fail' : 'Requests answer as usual again');
});

/* ---------- Pinned columns and totals: sales by store and month ---------- */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const STORES = [
  ['Leeds', 'UK'],
  ['Manchester', 'UK'],
  ['London Soho', 'UK'],
  ['Rotterdam', 'Benelux'],
  ['Amsterdam', 'Benelux'],
  ['Antwerp', 'Benelux'],
  ['Newark', 'North America'],
  ['Toronto', 'North America'],
  ['Dublin', 'Ireland'],
  ['Online store', 'Every region'],
].map(([store, region], i) => {
  const base = store === 'Online store' ? 58000 : 9000 + r() * 16000;
  const row = { id: `s${i}`, store, region };
  MONTHS.forEach((m, k) => {
    // a steady climb to the December peak
    row[m] = Math.round(base * (0.8 + k * 0.025 + (k === 10 ? 0.25 : k === 11 ? 0.6 : 0)) * (0.92 + r() * 0.16));
  });
  row.year = MONTHS.reduce((s, m) => s + row[m], 0);
  return row;
});
const k$ = (v) => `$${dom.fmt(v / 1000, 1)}k`;
table($('#monthly'), {
  label: 'Sales by store and month, 2026',
  cells: true,
  rows: STORES,
  pageSize: 10,
  pin: 1,
  columns: [
    {
      key: 'store',
      label: 'Store',
      sort: true,
      cell: (s) =>
        html`<span class="dt-who"
          ><span><b>${s.store}</b><small>${s.region}</small></span></span
        >`,
    },
    ...MONTHS.map((m) => ({
      key: m,
      label: m,
      sort: true,
      align: 'end',
      cell: (s) => html`<span class="num">${k$(s[m])}</span>`,
      total: 'sum',
      totalFormat: k$,
    })),
    {
      key: 'year',
      label: 'Year',
      sort: true,
      align: 'end',
      cell: (s) => html`<b class="num">${k$(s.year)}</b>`,
      total: 'sum',
      totalFormat: k$,
    },
  ],
  actions: () => [
    { id: 'report', label: 'Open the report', icon: 'chart-column' },
    { id: 'csv', label: 'Download as CSV', icon: 'download' },
  ],
  onAction: (id, s) => toast(id === 'report' ? `Opening ${s.store}'s report` : `${s.store}: CSV ready`),
});
