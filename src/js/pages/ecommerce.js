/**
 * E-commerce dashboard (sample data). Loads after js/ombri.min.js.
 * Icons used here: i-users i-zap i-credit-card i-package i-sparkles i-wallet i-truck i-receipt i-mouse-pointer-click i-shopping-cart
 *   i-undo-2 i-repeat i-eye i-pencil i-copy i-trash-2 i-star i-shield-check i-map-pin i-package-check i-house i-warehouse
 *   i-shirt i-lamp i-coffee i-sofa i-gem i-book-open
 */
const { charts: C, command, dom, shapes, viz: V, data: D, table, stats, dateRange, states, toast } = window.Ombri;
const { $, $$, html, render, icon, initials, tone, reducedMotion } = dom;

/** Save text as a file (a CSV gets a byte-order mark so spreadsheet apps read accents right) */
function saveText(name, text) {
  const url = URL.createObjectURL(new Blob([`\ufeff${text}`], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`${name} saved`);
}

/* ---------- Greeting ---------- */
const hour = new Date().getHours();
$('#greet').textContent = `${hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'}, Alex`;

/* ---------- Today's bloom: orders by hour, one petal per hour; hours still to come are the forecast ---------- */
// The sample store's day stands at 3 PM, so the flower looks the same whenever the page is opened
// (like the rest of the sample data, which is fixed to the store's own date)
const SAMPLE_HOUR = 15;
const HOUR_NAMES = Array.from({ length: 24 }, (_, h) => (h === 0 ? '12 AM' : h < 12 ? `${h} AM` : h === 12 ? '12 PM' : `${h - 12} PM`));
// a shop's day: quiet overnight, a lunch peak and a bigger evening peak
const DAY = [9, 6, 4, 3, 3, 5, 11, 22, 34, 41, 47, 58, 71, 76, 62, 55, 52, 60, 74, 88, 92, 79, 51, 24];
const sumTo = (n) => DAY.slice(0, n + 1).reduce((t, v) => t + v, 0);
const busiest = DAY.indexOf(Math.max(...DAY.slice(0, SAMPLE_HOUR + 1)));
const bloomV = $('#ecBloomV');
const bloomL = $('#ecBloomL');
const fmtN = (n) => n.toLocaleString('en-US');
const resetMid = () => {
  bloomV.textContent = fmtN(sumTo(SAMPLE_HOUR));
  bloomL.textContent = `orders by ${HOUR_NAMES[SAMPLE_HOUR]}`;
};
$('#ecBloomCap').textContent = `Orders by hour today, busiest so far at ${HOUR_NAMES[busiest]}`;
V.bloom($('#ecBloom'), {
  values: DAY,
  labels: HOUR_NAMES,
  now: SAMPLE_HOUR,
  unit: ' orders',
  slot: 'Hour',
  measure: 'Orders',
  label: `Orders by hour today: ${fmtN(sumTo(SAMPLE_HOUR))} by ${HOUR_NAMES[SAMPLE_HOUR]}, busiest at ${HOUR_NAMES[busiest]}`,
  ticks: [0, 6, 12, 18],
  onPick(i) {
    if (i < 0) return resetMid();
    bloomV.textContent = fmtN(DAY[i]);
    bloomL.textContent = i > SAMPLE_HOUR ? `expected at ${HOUR_NAMES[i]}` : `at ${HOUR_NAMES[i]}`;
  },
});
resetMid();

/* ---------- Revenue over time ---------- */
const wave = (n, base, grow, amp, seed) =>
  Array.from(
    { length: n },
    (_, i) => +(base + grow * i + Math.sin(i * 1.7 + seed) * amp + Math.cos(i * 0.63 + seed) * amp * 0.6).toFixed(2),
  );
const RANGES = {
  y: {
    labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
    cur: [42, 48, 45, 53, 58, 55, 62, 68, 64, 71, 76, 84.3],
    prev: [36, 39, 41, 44, 46, 47, 50, 52, 55, 58.7, 62, 66],
  },
  m: { labels: Array.from({ length: 30 }, (_, i) => String(i + 1)), cur: wave(30, 2.2, 0.07, 0.28, 1), prev: wave(30, 2.0, 0.05, 0.22, 4) },
  w: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    cur: [2.6, 3.1, 2.9, 3.4, 3.8, 4.2, 3.6],
    prev: [2.2, 2.6, 2.5, 2.9, 3.1, 3.6, 3.2],
  },
};
let range = 'y';
const area = $('#area');
const drawArea = (animate) => {
  const d = RANGES[range];
  C.area(area, {
    label: 'Revenue chart',
    money: true,
    animate,
    labels: d.labels,
    series: [
      { name: '2026', values: d.cur.map((v) => v * 1000), color: '--ch-1' },
      { name: '2025', values: d.prev.map((v) => v * 1000), color: '--ch-2' },
    ],
  });
};
const moveInd = C.tabs($('#tabs'), (r) => {
  range = r;
  drawArea(true);
});

/* ---------- Channels ---------- */
C.ring($('#ring'), $('#rl'), [
  ['Direct', 38, '--ch-1'],
  ['Search', 27, '--ch-2'],
  ['Social', 21, '--ch-3'],
  ['Email', 14, '--ch-4'],
]);

/* ---------- Orders and activity ---------- */
const ORDERS = [
  ['Priya Raman', '#AR-3928 · Linen tote, 2 more', 248.0, 'paid', 'Paid', 'cookie', 'Today 09:42'],
  ['Diego Alvarez', '#AR-3927 · Wool throw', 89.5, 'ship', 'Shipped', 'flower', 'Today 09:15'],
  ['Hana Sato', '#AR-3926 · Mug set, 1 more', 132.4, 'pend', 'Pending', 'clover', 'Today 08:50'],
  ['Tom Becker', '#AR-3925 · Desk lamp, 4 more', 412.9, 'paid', 'Paid', 'soft', 'Yesterday'],
  ['Amara Okafor', '#AR-3924 · Linen tote', 54.0, 'ref', 'Refunded', 'cookie', 'Yesterday'],
];
render(
  $('#orders'),
  html`${ORDERS.map(
    (o, i) =>
      html`<a href="orders.html" class="orow"
        ><span class="cu"
          ><span class="av ${tone(i)}" data-shape="${o[5]}">${initials(o[0])}</span><span><b>${o[0]}</b><small>${o[1]}</small></span></span
        ><small>${o[6]}</small><span class="r tn">$${o[2].toFixed(2)}</span><span class="st ${o[3]}">${o[4]}</span></a
      >`,
  )}`,
);
const FEED = [
  ['credit-card', 'Priya paid order #AR-3928', '2 min ago', 'cookie', 0],
  ['package', 'Linen tote has 8 left', '18 min ago', 'flower', 1],
  ['sparkles', 'Diego left a 5-star review', '1 hour ago', 'clover', 2],
  ['wallet', 'Payout of $4,820 is on its way', '3 hours ago', 'soft', 3],
  ['truck', 'Hana’s order #AR-3926 is packed', '4 hours ago', 'flower', 0],
];
render(
  $('#feed'),
  html`${FEED.map(
    (f) =>
      html`<li>
        <span class="fi ${tone(f[4])}" data-shape="${f[3]}">${icon(f[0])}</span><span>${f[1]}<small>${f[2]}</small></span>
      </li>`,
  )}`,
);

/* ---------- Orders in the command palette ---------- */
command.register(
  ORDERS.map((o, i) => ({
    id: `order:${o[1].slice(1, 8)}`,
    group: 'Orders',
    label: `${o[1].slice(0, 8)} · ${o[0]}`,
    hint: `$${o[2].toFixed(2)} · ${o[4]}`,
    icon: 'receipt',
    keywords: `${o[1]} ${o[0]} order customer`,
    run: () => {
      const row = $$('.orow')[i];
      row.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
      row.focus({ preventScroll: true });
      row.classList.add('flash');
      setTimeout(() => row.classList.remove('flash'), 1600);
    },
  })),
);

/* ---------- Date range: the stats and the sessions chart follow it ---------- */
const TODAY = new Date(2026, 11, 20);
const money = (v, d = 0) => `$${dom.fmt(v, d)}`;
const sumOf = (list) => list.reduce((a, b) => a + b, 0);

/** Daily sessions and conversion for n days to `to`, grouped by week or month when the range is long */
function traffic(n, to) {
  const dates = D.days(n, to);
  const seed = Math.round(to.getTime() / 864e5) % 997;
  const sess = D.series(n, { seed: seed + 3, base: 5200, trend: 9, noise: 700, season: 900, period: 7 });
  const conv = D.series(n, { seed: seed + 5, base: 3.6, noise: 0.45, season: 0.35, period: 7, round: false });
  if (n <= 45) return { labels: dates.map((d) => D.label(d)), sess, conv, unit: 'day' };
  const size = n <= 200 ? 7 : 30;
  const labels = [];
  const s2 = [];
  const c2 = [];
  for (let i = 0; i < n; i += size) {
    const part = sess.slice(i, i + size);
    labels.push(size === 7 ? D.label(dates[i]) : D.label(dates[i], 'month'));
    s2.push(sumOf(part));
    c2.push(+(sumOf(conv.slice(i, i + size)) / part.length).toFixed(2));
  }
  return { labels, sess: s2, conv: c2, unit: size === 7 ? 'week' : 'month' };
}

let span = 30;
let spanEnd = TODAY;

function showRange() {
  const t = traffic(span, spanEnd);
  const total = sumOf(t.sess);
  const k = span / 30;
  stats($('#ecStats'), [
    { label: 'Sessions', value: dom.fmt(total), change: '+9.2%', icon: 'mouse-pointer-click', spark: t.sess.slice(-12) },
    {
      label: 'Add-to-cart rate',
      value: '11.6%',
      change: '+0.8 pt',
      icon: 'shopping-cart',
      spark: t.conv.slice(-12).map((v) => v * 3.1),
      sparkType: 'line',
      color: '--ch-2',
    },
    {
      label: 'Refunds',
      value: money(Math.round(8412 * k)),
      change: '−4.3%',
      trend: 'down',
      icon: 'undo-2',
      spark: D.series(12, { seed: 19, base: 300, trend: -6, noise: 40 }),
      sparkType: 'bar',
      color: '--ch-3',
    },
    {
      label: 'Repeat customers',
      value: '38.4%',
      change: '−1.2 pt',
      trend: 'down',
      good: false,
      icon: 'repeat',
      spark: D.series(12, { seed: 23, base: 40, trend: -0.2, noise: 1.4, round: false }),
      sparkType: 'line',
    },
  ]);
  render($('#convSub'), `Visits by ${t.unit}, with the share that bought`);
  V.xy($('#conv'), {
    label: `Sessions and conversion rate by ${t.unit}`,
    labels: t.labels,
    legend: $('#convL'),
    series: [
      { name: 'Sessions', values: t.sess, type: 'bar', color: '--ch-1' },
      { name: 'Conversion rate', values: t.conv, type: 'line', color: '--ch-2', axis: 'right' },
    ],
    rightFormat: { pct: true, decimals: 1 },
  });
}
dateRange($('#range'), {
  from: new Date(2026, 10, 21),
  to: TODAY,
  today: TODAY,
  onChange: ({ to, days, label }) => {
    span = days;
    spanEnd = to;
    showRange();
    toast(`Showing ${label}`);
  },
});
showRange();

/* ---------- Checkout funnel ---------- */
V.funnel($('#ecFunnel'), {
  label: 'Checkout funnel',
  color: '--ch-1',
  steps: [
    { name: 'Viewed a product', value: 98240 },
    { name: 'Added to cart', value: 11396 },
    { name: 'Started checkout', value: 6118 },
    { name: 'Entered payment', value: 4402 },
    { name: 'Paid', value: 3754 },
  ],
});

/* ---------- Customer satisfaction ---------- */
V.gauge($('#csat'), {
  label: 'Average rating',
  value: 4.62,
  min: 1,
  max: 5,
  decimals: 2,
  caption: 'average out of 5',
  bands: [
    { to: 2.5, color: '--bad' },
    { to: 3.8, color: '--warn' },
    { to: 5, color: '--good' },
  ],
});
const STARS = [
  [5, 1086],
  [4, 271],
  [3, 74],
  [2, 29],
  [1, 22],
];
render(
  $('#stars'),
  html`${STARS.map(
    ([n, c]) =>
      html`<li>
        <div class="goal-t">
          <span>${n} star${n > 1 ? 's' : ''}</span><span class="tn">${dom.fmt(c)} · ${Math.round((c / 1482) * 100)}%</span>
        </div>
        <div
          class="meter sm"
          data-var-p="${((c / 1086) * 100).toFixed(1)}%"
          data-var-c="var(${n >= 4 ? '--good' : n === 3 ? '--warn' : '--bad'})"
        ></div>
      </li>`,
  )}`,
);

/* ---------- Orders by hour ---------- */
const HOURS = Array.from({ length: 24 }, (_, h) => (h === 0 ? '12a' : h < 12 ? `${h}a` : h === 12 ? '12p' : `${h - 12}p`));
const WEEK = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const hourRng = D.rng(41);
const curve = (h) => 4 + 30 * Math.exp(-((h - 12.5) ** 2) / 10) + 42 * Math.exp(-((h - 20.5) ** 2) / 5);
V.heatmap($('#hours'), {
  label: 'Orders by hour of day, last 7 days',
  rows: WEEK,
  cols: HOURS,
  colEvery: 3,
  unit: ' orders',
  color: '--ch-1',
  scale: $('#hourKey'),
  values: WEEK.map((_, d) => HOURS.map((__, h) => Math.round(curve(h) * (d >= 5 ? 1.25 : 1) * (0.8 + hourRng() * 0.4)))),
});

/* ---------- Top products ---------- */
const CATS = ['Home', 'Kitchen', 'Apparel', 'Lighting', 'Furniture', 'Books'];
const CAT_ICON = { Home: 'house', Kitchen: 'coffee', Apparel: 'shirt', Lighting: 'lamp', Furniture: 'sofa', Books: 'book-open' };
const PRODUCTS = [
  ['Linen tote', 'Apparel', 34, 912, 8, 'NW-1042', 4.8],
  ['Stoneware mug set', 'Kitchen', 48, 654, 112, 'NW-2210', 4.7],
  ['Wool throw', 'Home', 89.5, 402, 41, 'NW-1170', 4.9],
  ['Arc desk lamp', 'Lighting', 129, 288, 17, 'NW-3301', 4.6],
  ['Oak side table', 'Furniture', 249, 141, 9, 'NW-4120', 4.5],
  ['Field notebook', 'Books', 16, 1204, 640, 'NW-5011', 4.8],
  ['Pour-over kettle', 'Kitchen', 62, 377, 58, 'NW-2244', 4.4],
  ['Cotton robe', 'Apparel', 78, 296, 33, 'NW-1088', 4.6],
  ['Rattan pendant', 'Lighting', 168, 133, 0, 'NW-3319', 4.3],
  ['Cedar candle', 'Home', 28, 845, 204, 'NW-1203', 4.7],
  ['Walnut tray', 'Home', 44, 361, 76, 'NW-1219', 4.6],
  ['Bench cushion', 'Furniture', 58, 214, 12, 'NW-4133', 4.2],
  ['Chef knife', 'Kitchen', 96, 198, 23, 'NW-2290', 4.9],
  ['Recipe journal', 'Books', 22, 507, 155, 'NW-5030', 4.5],
].map(([name, cat, price, sold, stock, sku, rating], i) => ({
  id: sku,
  name,
  cat,
  price,
  sold,
  stock,
  sku,
  rating,
  revenue: price * sold,
  i,
}));
const stockCell = (r) =>
  r.stock === 0
    ? html`<span class="lvl">Out of stock</span>`
    : r.stock < 20
      ? html`<span class="lvl warn">${r.stock} left</span>`
      : html`<span class="tn">${r.stock}</span>`;
const prodTable = table($('#products'), {
  label: 'Top products',
  rows: PRODUCTS,
  pageSize: 6,
  select: true,
  search: { placeholder: 'Search products or SKU', keys: ['name', 'sku', 'cat'] },
  filter: { key: 'cat', label: 'Category', options: ['All categories', ...CATS] },
  columns: [
    {
      key: 'name',
      label: 'Product',
      sort: true,
      cell: (r) =>
        html`<span class="dt-who"
          ><span class="thumb ${tone(r.i)}">${icon(CAT_ICON[r.cat])}</span><span><b>${r.name}</b><small>${r.sku}</small></span></span
        >`,
    },
    { key: 'cat', label: 'Category', sort: true, hide: 'sm' },
    {
      key: 'price',
      label: 'Price',
      sort: true,
      align: 'end',
      hide: 'md',
      cell: (r) => html`<span class="num">${money(r.price, 2)}</span>`,
    },
    { key: 'sold', label: 'Sold', sort: true, align: 'end', hide: 'sm', cell: (r) => html`<span class="num">${dom.fmt(r.sold)}</span>` },
    { key: 'revenue', label: 'Revenue', sort: true, align: 'end', cell: (r) => html`<span class="num">${money(r.revenue)}</span>` },
    {
      key: 'rating',
      label: 'Rating',
      sort: true,
      hide: 'md',
      cell: (r) => html`<span class="rate ec-rate">${icon('star')}<span class="tn">${r.rating.toFixed(1)}</span></span>`,
    },
    { key: 'stock', label: 'Stock', sort: true, hide: 'sm', cell: stockCell },
  ],
  actions: () => [
    { id: 'view', label: 'View product', icon: 'eye' },
    { id: 'edit', label: 'Edit', icon: 'pencil' },
    { id: 'copy', label: 'Duplicate', icon: 'copy' },
    { id: 'delete', label: 'Delete', icon: 'trash-2', danger: true },
  ],
  onAction: (id, r) => {
    if (id === 'view') window.location.href = 'products.html';
    else if (id === 'edit' || id === 'copy') window.location.href = 'product-edit.html';
    else {
      const at = PRODUCTS.indexOf(r);
      PRODUCTS.splice(at, 1);
      prodTable.setRows(PRODUCTS);
      toast(`${r.name} taken off this list`, {
        undo: () => {
          PRODUCTS.splice(at, 0, r);
          prodTable.setRows(PRODUCTS);
        },
      });
    }
  },
  empty: { title: 'No products match', text: 'Try another name, SKU or category.' },
});

/* ---------- Monthly goals ---------- */
const GOALS = [
  ['Revenue', 74, '--ch-1', '$84.3k of $114k'],
  ['New customers', 88, '--ch-2', '1,056 of 1,200'],
  ['Orders', 61, '--ch-3', '2,196 of 3,600'],
];
V.radialBars($('#goalRings'), {
  label: 'Monthly goals',
  items: GOALS.map(([name, value, color]) => ({ name, value, color })),
  center: { value: '65%', label: 'of month' },
});
render(
  $('#goalList'),
  html`${GOALS.map(
    ([name, value, color, note]) =>
      html`<li>
        <div class="goal-t">
          <span class="sw" data-var-c="var(${color})"></span><span>${name}</span><span class="tn">${note} · ${value}%</span>
        </div>
      </li>`,
  )}`,
);

/* ---------- Sales by category ---------- */
V.treemap($('#cats'), {
  label: 'Revenue by category',
  money: true,
  items: [
    { name: 'Home', value: 31840, color: '--ch-1' },
    { name: 'Kitchen', value: 22310, color: '--ch-2' },
    { name: 'Apparel', value: 15620, color: '--ch-3' },
    { name: 'Lighting', value: 9180, color: '--ch-4' },
    { name: 'Furniture', value: 7240, color: '--ch-5' },
    { name: 'Books', value: 4060, color: '--ch-6' },
    { name: 'Gift cards', value: 1980, color: '--ch-1' },
  ],
});

/* ---------- Sales by country ---------- */
const GEO = {
  US: 214300,
  GB: 88200,
  DE: 71400,
  CA: 54900,
  FR: 41800,
  AU: 38600,
  NL: 26300,
  SE: 19400,
  JP: 18800,
  ES: 15100,
  IT: 14900,
  IE: 11200,
  CH: 10800,
  DK: 9400,
  NO: 8800,
  BE: 8100,
  AT: 7300,
  NZ: 7100,
  SG: 6600,
  PL: 5200,
  FI: 4900,
  PT: 4300,
  KR: 4100,
  MX: 3800,
  BR: 3600,
  AE: 3400,
  IN: 3100,
  ZA: 2400,
  IL: 2200,
  CZ: 1900,
  BD: 1300,
};
V.worldmap($('#geo'), {
  label: 'Revenue by country this year',
  money: true,
  color: '--ch-1',
  scale: $('#geoKey'),
  items: Object.entries(GEO).map(([code, value]) => ({ code, value })),
});
const geoTotal = sumOf(Object.values(GEO));
render(
  $('#geoTop'),
  html`${Object.entries(GEO)
    .slice(0, 5)
    .map(
      ([code, v], i) =>
        html`<li>
          <span class="pos${i === 0 ? ' p1' : ''}">${i + 1}</span
          ><span><b>${V.COUNTRIES[code][0]}</b><span class="meter sm" data-var-p="${((v / GEO.US) * 100).toFixed(1)}%"></span></span
          ><span class="mini-v">${V.short(v, { money: true })}<small>${((v / geoTotal) * 100).toFixed(1)}%</small></span>
        </li>`,
    )}`,
);

/* ---------- Revenue by channel ---------- */
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const total = RANGES.y.cur.map((v) => v * 1000);
const SPLIT = [
  ['Direct', 0.38, '--ch-1'],
  ['Search', 0.27, '--ch-2'],
  ['Social', 0.21, '--ch-3'],
  ['Email', 0.14, '--ch-4'],
];
const chanRng = D.rng(77);
V.xy($('#chanBars'), {
  label: 'Monthly revenue by channel',
  labels: MONTHS,
  money: true,
  stacked: true,
  legend: $('#chanL'),
  series: SPLIT.map(([name, k, color]) => ({
    name,
    color,
    type: 'bar',
    values: total.map((v) => Math.round(v * k * (0.88 + chanRng() * 0.24))),
  })),
});

/* ---------- Returns by reason ---------- */
V.hbar($('#returns'), {
  label: 'Returns by reason this month',
  labels: ['Wrong size', 'Damaged', 'Not as pictured', 'Changed mind', 'Late delivery', 'Other'],
  unit: '',
  series: [{ name: 'Returns', values: [104, 71, 52, 43, 25, 17], color: '--ch-3' }],
});

/* ---------- Low stock ---------- */
render(
  $('#stock'),
  html`${PRODUCTS.filter((p) => p.stock < 20)
    .sort((a, b) => a.stock - b.stock)
    .slice(0, 5)
    .map(
      (p) =>
        html`<li>
          <span class="thumb ${tone(p.i)}">${icon(CAT_ICON[p.cat])}</span
          ><span><b>${p.name}</b><small>${dom.fmt(Math.round(p.sold / 30))} sold a day</small></span
          >${p.stock === 0 ? html`<span class="lvl">Out</span>` : html`<span class="lvl warn">${p.stock} left</span>`}
        </li>`,
    )}`,
);

/* ---------- Order tracking ---------- */
const TRACK = [
  ['Dec 18', '09:12', 'Order placed', 'Paid with Visa ending 4242', 'receipt', true],
  ['Dec 18', '14:40', 'Packed', 'Northwind warehouse, Leeds', 'package-check', true],
  ['Dec 19', '07:05', 'Handed to courier', 'Express, tracking NW8842117', 'truck', true],
  ['Dec 20', '08:30', 'Out for delivery', 'Driver is 6 stops away', 'map-pin', 'now'],
  ['Dec 20', 'by 18:00', 'Delivered', 'Expected today', 'house', false],
];
render(
  $('#track'),
  html`${TRACK.map(
    ([d, t, title, note, , done]) =>
      html`<li class="${done === 'now' ? 'now' : done ? 'done' : 'next'}">
        <span class="tl-t">${d}<br />${t}</span><span class="tl-d"></span><span><b>${title}</b><small>${note}</small></span>
      </li>`,
  )}`,
);

/* ---------- Average order value ---------- */
V.xy($('#aov'), {
  label: 'Average order value by customer type',
  labels: MONTHS,
  money: true,
  legend: $('#aovL'),
  series: [
    { name: 'Returning', values: D.series(12, { seed: 31, base: 74, trend: 0.9, noise: 3, round: false }), type: 'area', color: '--ch-2' },
    { name: 'New', values: D.series(12, { seed: 37, base: 52, trend: 0.6, noise: 3, round: false }), type: 'line', color: '--ch-4' },
    { name: 'Store average', values: MONTHS.map(() => 65.64), type: 'line', color: '--muted', dashed: true },
  ],
});

/* ---------- Open disputes: loading, then the empty state ---------- */
const disputes = $('#disputes');
const showDisputes = () =>
  states.loading(disputes, 900).then(() =>
    states.empty($('#disputesBody'), {
      icon: 'shield-check',
      title: 'No open disputes',
      text: 'Every chargeback from the last 90 days is settled. New claims show here.',
      action: { label: 'View refunded orders', run: () => (window.location.href = 'orders.html') },
    }),
  );
$('#disputesRefresh').addEventListener('click', showDisputes);
showDisputes();

/* ---------- Draw, and redraw when the layout changes ---------- */
const draw = (animate) => {
  drawArea(animate);
  C.wave($('#wave'), 0.72);
  moveInd();
  shapes.apply();
};
dom.onResize(area, () => draw(false));
draw(true);
C.countUp($('#amt'), 726300);

/* ---------- Exports ---------- */
$('#ecProdCsv').addEventListener('click', () => saveText('northwind-top-products.csv', prodTable.csv()));
$('#ecExport').addEventListener('click', () =>
  saveText(
    'northwind-recent-orders.csv',
    [
      'Customer,Order,Total,Status,When',
      ...ORDERS.map((o) =>
        [o[0], o[1].split(' · ')[0], o[2].toFixed(2), o[4], o[6]].map((x) => `"${String(x).replace(/"/g, '""')}"`).join(','),
      ),
    ].join('\r\n'),
  ),
);
