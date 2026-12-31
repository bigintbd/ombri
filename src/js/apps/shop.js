/**
 * Sample shop shared by the E-commerce app pages (products, orders, customers and their detail and edit
 * views). Seeded, so every page shows the same store: an order's customer and lines are the same records the
 * customer and product pages show. Page scripts import it; esbuild bundles it into each page file.
 *
 *   PRODUCTS, CUSTOMERS, ORDERS          the records (ORDERS newest first)
 *   product(id) customer(id) order(id)   one record by id, or undefined
 *   ordersOf(customer) ordersWith(product)
 *   money(v, decimals)  when(date)  ago(date)  param(name)
 *   art(product, size)  avatar(customer, size)   small pictures as DOM nodes
 *   payTag(status)  shipTag(status)  stockTag(product)  stateTag(status)   status badges as DOM nodes
 *
 * Icons used here (category chips and filters): i-house i-coffee i-shirt i-lamp i-sofa i-book-open i-flower-2 i-bath
 */
import { drawing } from './art.js';

const { data: D, dom } = window.Ombri;
const { html, tone, initials, raw } = dom;

const r = D.rng(4417);
/**
 * The shop’s sample “today”: every date in the sample data is counted from it, so the pages read the same any day
 */
export const TODAY = new Date(2026, 11, 20);

/* ---------- Products ---------- */
export const CATS = ['Home', 'Kitchen', 'Apparel', 'Lighting', 'Furniture', 'Books', 'Garden', 'Bath'];
/** The icon name for each product category */
export const CAT_ICON = {
  Home: 'house',
  Kitchen: 'coffee',
  Apparel: 'shirt',
  Lighting: 'lamp',
  Furniture: 'sofa',
  Books: 'book-open',
  Garden: 'flower-2',
  Bath: 'bath',
};
const VENDORS = ['Northwind Studio', 'Fjord & Co', 'Kiln House', 'Loom Works', 'Oakline'];
// [name, picture tone, swatch class]
const COLOURS = [
  ['Sand', 'tone-3', 'sw-sand'],
  ['Moss', 'tone-2', 'sw-moss'],
  ['Clay', 'tone-5', 'sw-clay'],
  ['Ink', 'tone-1', 'sw-ink'],
  ['Rose', 'tone-4', 'sw-rose'],
];

const RAW = [
  ['Linen tote', 'Apparel', 34, 0, 8, 'NW-1042', 4.8, 'Active', ['Bestseller', 'Eco']],
  ['Stoneware mug set', 'Kitchen', 48, 56, 112, 'NW-2210', 4.7, 'Active', ['Gift idea']],
  ['Wool throw', 'Home', 89.5, 0, 41, 'NW-1170', 4.9, 'Active', ['Bestseller', 'Handmade']],
  ['Arc desk lamp', 'Lighting', 129, 149, 17, 'NW-3301', 4.6, 'Active', ['New in']],
  ['Oak side table', 'Furniture', 249, 0, 9, 'NW-4120', 4.5, 'Active', ['Handmade']],
  ['Field notebook', 'Books', 16, 0, 640, 'NW-5011', 4.8, 'Active', ['Bestseller']],
  ['Pour-over kettle', 'Kitchen', 62, 0, 58, 'NW-2244', 4.4, 'Active', []],
  ['Cotton robe', 'Apparel', 78, 92, 33, 'NW-1088', 4.6, 'Active', ['Sale']],
  ['Rattan pendant', 'Lighting', 168, 0, 0, 'NW-3319', 4.3, 'Active', ['Handmade']],
  ['Cedar candle', 'Home', 28, 0, 204, 'NW-1203', 4.7, 'Active', ['Gift idea', 'Eco']],
  ['Walnut tray', 'Home', 44, 0, 76, 'NW-1219', 4.6, 'Active', []],
  ['Bench cushion', 'Furniture', 58, 0, 12, 'NW-4133', 4.2, 'Draft', ['New in']],
  ['Chef knife', 'Kitchen', 96, 0, 23, 'NW-2290', 4.9, 'Active', ['Bestseller']],
  ['Recipe journal', 'Books', 22, 0, 155, 'NW-5030', 4.5, 'Active', ['Gift idea']],
  ['Terracotta planter', 'Garden', 38, 0, 64, 'NW-6012', 4.6, 'Active', ['Eco']],
  ['Herb seed kit', 'Garden', 19, 24, 0, 'NW-6031', 4.1, 'Active', ['Sale', 'Eco']],
  ['Waffle bath towel', 'Bath', 32, 0, 88, 'NW-7004', 4.7, 'Active', ['Bestseller']],
  ['Olive soap trio', 'Bath', 18, 0, 6, 'NW-7019', 4.8, 'Active', ['Handmade', 'Eco']],
  ['Linen bed sheet', 'Home', 139, 165, 27, 'NW-1250', 4.5, 'Active', ['Sale']],
  ['Glass carafe', 'Kitchen', 28, 0, 71, 'NW-2301', 4.3, 'Draft', []],
  ['Wool beanie', 'Apparel', 26, 0, 3, 'NW-1110', 4.4, 'Active', ['New in']],
  ['Brass floor lamp', 'Lighting', 289, 0, 5, 'NW-3340', 4.7, 'Active', ['Limited']],
  ['Ash bookshelf', 'Furniture', 399, 449, 4, 'NW-4155', 4.6, 'Archived', ['Sale']],
  ['Garden kneeler', 'Garden', 24, 0, 39, 'NW-6050', 4.0, 'Archived', []],
];

export const PRODUCTS = RAW.map(([name, cat, price, compare, stock, sku, rating, status, tags], i) => {
  const cost = Math.round(price * (0.38 + r() * 0.18) * 100) / 100;
  const colours = COLOURS.slice(i % 3, (i % 3) + 2 + (i % 2));
  const sizes = cat === 'Apparel' ? ['S', 'M', 'L', 'XL'] : cat === 'Bath' || cat === 'Home' ? ['Standard', 'Large'] : ['One size'];
  const variants = [];
  colours.forEach(([colour, t, sw], ci) =>
    sizes.forEach((size, si) =>
      variants.push({
        id: `${sku}-${ci}${si}`,
        colour,
        tone: t,
        sw,
        size,
        price: price + (si > 1 ? 4 : 0),
        stock: Math.max(0, Math.round((stock / (colours.length * sizes.length)) * (0.4 + r() * 1.2))),
        sku: `${sku}-${colour.slice(0, 2).toUpperCase()}${size === 'One size' ? '' : `-${size.slice(0, 2).toUpperCase()}`}`,
      }),
    ),
  );
  if (stock === 0) variants.forEach((v) => (v.stock = 0));
  return {
    id: sku,
    sku,
    name,
    cat,
    price,
    compare,
    cost,
    stock,
    rating,
    reviews: 12 + Math.floor(r() * 240),
    status,
    tags,
    vendor: VENDORS[i % VENDORS.length],
    barcode: `50${String(1000000000 + Math.floor(r() * 8999999999))}`,
    weight: Math.round((0.2 + r() * (cat === 'Furniture' ? 14 : 2.4)) * 10) / 10,
    created: new Date(2026, Math.floor(r() * 11), 1 + Math.floor(r() * 27)),
    colours,
    sizes,
    variants,
    views: 600 + Math.floor(r() * 9000),
    i,
  };
});

/* ---------- Customers ---------- */
const NAMES = [
  'Elena Brooks',
  'Marcus Hale',
  'Anika Shah',
  'Clara Jensen',
  'Samuel Osei',
  'Marta Silva',
  'Jonas Weber',
  'Lucía Ortega',
  'Ruth Gallagher',
  'Tobias Kerr',
  'Inès Moreau',
  'Karim Aziz',
  'Luca Bianchi',
  'Mateo Rossi',
  'Hana Novak',
  'Ravi Mehta',
  'Zoe Carter',
  'Elias Berg',
  'Amara Diallo',
  'Finn Murphy',
  'Yuki Tanaka',
  'Grace Liu',
  'Hugo Lefèvre',
  'Nadia Rahman',
  'Oscar Lindgren',
  'Freya Olsen',
  'Daniel Cohen',
  'Layla Hassan',
  'Ivan Petrov',
  'Ruby Walsh',
];
const PLACES = [
  ['Leeds', 'United Kingdom', 'GB'],
  ['Rotterdam', 'Netherlands', 'NL'],
  ['Newark', 'United States', 'US'],
  ['Sydney', 'Australia', 'AU'],
  ['Dublin', 'Ireland', 'IE'],
  ['Toronto', 'Canada', 'CA'],
  ['Lyon', 'France', 'FR'],
  ['Osaka', 'Japan', 'JP'],
  ['Berlin', 'Germany', 'DE'],
  ['Oslo', 'Norway', 'NO'],
];
const STREETS = ['Mill Lane', 'Harbour Road', 'Elm Street', 'King’s Walk', 'Canal Side', 'Station Road', 'Park Row', 'Quay Street'];
const CTAGS = ['VIP', 'Wholesale', 'Newsletter', 'Gift buyer', 'Repeat', 'Local pickup'];

export const CUSTOMERS = NAMES.map((name, i) => {
  const [city, country, cc] = PLACES[i % PLACES.length];
  const first = name.split(' ')[0];
  return {
    id: `C${1201 + i}`,
    name,
    first,
    email: `${first
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()}.${name
      .split(' ')[1]
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()}@example.com`,
    phone: `+44 7700 9${String(10000 + Math.floor(r() * 89999))}`,
    city,
    country,
    cc,
    street: `${12 + Math.floor(r() * 180)} ${STREETS[i % STREETS.length]}`,
    postcode: `${String.fromCharCode(65 + (i % 20))}${1 + (i % 9)} ${2 + (i % 7)}${String.fromCharCode(66 + (i % 18))}${String.fromCharCode(68 + (i % 16))}`,
    since: new Date(2023 + (i % 4 === 0 ? 0 : i % 3), Math.floor(r() * 12), 1 + Math.floor(r() * 27)),
    subscribed: r() > 0.35,
    sms: r() > 0.7,
    tags: CTAGS.filter(() => r() > 0.78).slice(0, 2),
    note: i % 4 === 0 ? 'Prefers deliveries after 10 am. Leaves parcels with the neighbour at number 14.' : '',
    i,
    orders: 0,
    spent: 0,
    last: null,
  };
});

/* ---------- Orders ---------- */
const CHANNELS = ['Online store', 'Online store', 'Online store', 'Marketplace', 'In person'];
const SHIP = [
  ['Standard', 4.95],
  ['Standard', 4.95],
  ['Express', 9.95],
  ['Collect in store', 0],
];
const CARRIERS = ['Royal Mail', 'DPD', 'UPS', 'DHL'];
const DAYS = D.days(75, TODAY);
// a few customers order a lot, most order now and then
const WEIGHT = CUSTOMERS.map((c, i) => (i < 4 ? 7 : i < 10 ? 3 : i < 26 ? 1 : 0));
const BAG = WEIGHT.flatMap((w, i) => Array(w).fill(i));

export const ORDERS = Array.from({ length: 96 }, (_, n) => {
  const day = DAYS[Math.min(DAYS.length - 1, Math.floor(Math.pow(r(), 0.55) * DAYS.length))];
  const date = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 8 + Math.floor(r() * 13), Math.floor(r() * 60));
  const who = CUSTOMERS[BAG[Math.floor(r() * BAG.length)]];
  const live = PRODUCTS.filter((p) => p.status !== 'Draft');
  const lines = [];
  const count = 1 + Math.floor(r() * r() * 4);
  for (let k = 0; k < count; k++) {
    const p = D.pick(live, r);
    if (lines.some((l) => l.p === p)) continue;
    const v = D.pick(p.variants, r);
    lines.push({ p, v, qty: 1 + Math.floor(r() * r() * 3), price: v.price });
  }
  const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
  const discount = r() > 0.8 ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
  const [method, rate] = D.pick(SHIP, r);
  const shipping = subtotal > 120 && method === 'Standard' ? 0 : rate;
  const tax = Math.round((subtotal - discount) * (20 / 120) * 100) / 100;
  const total = Math.round((subtotal - discount + shipping) * 100) / 100;
  const age = (TODAY - date) / 86400000;
  const roll = r();
  let pay = 'Paid';
  let ship = age < 1.5 ? 'Unfulfilled' : age < 3 ? 'Packed' : age < 7 ? 'Shipped' : 'Delivered';
  if (roll > 0.94) {
    pay = 'Refunded';
    ship = age < 6 ? 'Cancelled' : 'Returned';
  } else if (roll > 0.89) pay = 'Partly refunded';
  else if (roll < 0.1 && age < 5) {
    pay = 'Pending';
    ship = 'Unfulfilled';
  }
  if (method === 'Collect in store' && ship === 'Shipped') ship = 'Ready for pickup';
  const card = pay === 'Pending' ? 'Bank transfer' : D.pick(['Visa', 'Mastercard', 'Amex', 'PayPal', 'Apple Pay'], r);
  return {
    id: String(4931 - n),
    no: `#${4931 - n}`,
    date,
    who,
    lines,
    items: lines.reduce((s, l) => s + l.qty, 0),
    subtotal,
    discount,
    code: discount ? 'WINTER10' : '',
    shipping,
    method,
    tax,
    total,
    pay,
    ship,
    refunded: pay === 'Refunded' ? total : pay === 'Partly refunded' ? Math.round(lines[0].price * 100) / 100 : 0,
    channel: D.pick(CHANNELS, r),
    carrier: D.pick(CARRIERS, r),
    tracking: `${D.pick(['RM', 'JD', '1Z', 'JJ'], r)}${String(Math.floor(r() * 1e9)).padStart(9, '0')}GB`,
    risk: r() > 0.9 ? 'Medium' : r() > 0.97 ? 'High' : 'Low',
    card,
    last4: String(1000 + Math.floor(r() * 8999)),
    note: r() > 0.82 ? 'Please gift wrap and leave out the receipt.' : '',
  };
}).sort((a, b) => b.date - a.date);
ORDERS.forEach((o, n) => {
  o.id = String(4931 - n);
  o.no = `#${o.id}`;
  o.i = n;
  const c = o.who;
  c.orders += 1;
  c.spent += o.total - o.refunded;
  if (!c.last || o.date > c.last) c.last = o.date;
});
CUSTOMERS.forEach((c) => {
  const days = c.last ? (TODAY - c.last) / 86400000 : Infinity;
  c.segment = !c.orders ? 'Prospect' : days > 28 ? 'At risk' : c.orders >= 6 ? 'Loyal' : c.orders >= 2 ? 'Returning' : 'New';
  c.aov = c.orders ? c.spent / c.orders : 0;
});
PRODUCTS.forEach((p) => {
  p.sold = ORDERS.reduce((s, o) => s + o.lines.filter((l) => l.p === p).reduce((a, l) => a + l.qty, 0), 0) * 9 + (p.i % 7) * 11;
  p.revenue = p.sold * p.price;
});

/* ---------- Look-ups ---------- */
export const product = (id) => PRODUCTS.find((p) => p.id === id);
export const customer = (id) => CUSTOMERS.find((c) => c.id === id);
export const order = (id) => ORDERS.find((o) => o.id === String(id).replace('#', ''));
export const ordersOf = (c) => ORDERS.filter((o) => o.who === c);
export const ordersWith = (p) => ORDERS.filter((o) => o.lines.some((l) => l.p === p));
export const param = (name) => new URLSearchParams(window.location.search).get(name);

/* ---------- Formatting ---------- */
export const money = (v, d = 2) => `${v < 0 ? '−' : ''}$${dom.fmt(Math.abs(v), d)}`;
const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
export const when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) =>
  `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ''}`;
/** A time of day as 24-hour hh:mm */
export const time = (d) => `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
export function ago(d) {
  const days = Math.floor((TODAY - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 86400000);
  if (days <= 0) return 'Today';
  if (days === 1) return 'Yesterday';
  if (days < 7) return `${days} days ago`;
  if (days < 60) return Math.round(days / 7) === 1 ? '1 week ago' : `${Math.round(days / 7)} weeks ago`;
  return `${Math.round(days / 30)} months ago`;
}
/** A count with its noun: "1 order", "12 orders" (many defaults to one + "s") */
export const plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;

/* ---------- Small pictures ---------- */
// the product's own drawing, in its first colour unless a variant colour (sw-*) is given
export const art = (p, size = '', t = p.colours?.[0]?.[2] || tone(p.i)) =>
  html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p))}</span>`;
export const avatar = (c, size = '') =>
  html`<span class="av ${size} ${tone(c.i)}" data-shape="${['clover', 'flower', 'cookie'][c.i % 3]}" aria-hidden="true"
    >${initials(c.name)}</span
  >`;

/* ---------- Status badges ---------- */
const PAY_TONE = { Paid: 'positive', Pending: 'caution', Refunded: 'neutral', 'Partly refunded': 'note' };
const SHIP_TONE = {
  Unfulfilled: 'caution',
  Packed: 'note',
  Shipped: 'accent',
  'Ready for pickup': 'accent',
  Delivered: 'positive',
  Returned: 'critical',
  Cancelled: 'neutral',
};
const STATE_TONE = { Active: 'positive', Draft: 'caution', Archived: 'neutral' };
const pill = (t, text) => html`<span class="badge badge-dot rounded-pill badge-soft-${t}">${text}</span>`;
export const payTag = (s) => pill(PAY_TONE[s], s);
export const shipTag = (s) => pill(SHIP_TONE[s], s);
export const stateTag = (s) => pill(STATE_TONE[s], s);
/** The badge tone for each shipping state, for pages that draw their own badges */
export const SHIP_TONE_OF = SHIP_TONE;
export function stockTag(p) {
  if (p.stock === 0) return html`<span class="lvl">Out of stock</span>`;
  if (p.stock < 15) return html`<span class="lvl warn">${p.stock} left</span>`;
  return html`<span class="num">${dom.fmt(p.stock)}</span>`;
}
/** A rating out of 5 as five stars, half stars included, read out as "4.5 out of 5" */
export const stars = (v) =>
  html`<span class="stars" role="img" aria-label="${v.toFixed(1)} out of 5"
    >${[1, 2, 3, 4, 5].map((n) => html`<i class="${v >= n - 0.25 ? 'on' : v >= n - 0.75 ? 'half' : ''}"></i>`)}</span
  >`;

/* ---------- Files ---------- */
const cell = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
/** CSV text from rows: cols is [[heading, row => value], …] */
export const csv = (rows, cols) =>
  [cols.map(([h]) => cell(h)), ...rows.map((r) => cols.map(([, f]) => cell(f(r))))].map((l) => l.join(',')).join('\r\n');
/** Download text as a file (a CSV gets a byte-order mark so spreadsheet apps read accents right) */
export function download(name, text, type = 'text/csv;charset=utf-8') {
  const url = URL.createObjectURL(new Blob([type.startsWith('text/csv') ? `\ufeff${text}` : text], { type }));
  const a = document.createElement('a');
  a.href = url;
  a.download = name;
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

/* ---------- Product card (products grid, related products) ---------- */
export const flags = (p, withState = true) =>
  html`${p.compare ? html`<span class="badge text-bg-critical">Sale</span>` : ''}${p.tags.includes('New in') ? html`<span class="badge text-bg-accent">New</span>` : ''}${
    withState && p.status !== 'Active' ? html`<span class="badge bg-light text-ink">${p.status}</span>` : ''
  }`;
/** Stock as a short meter, red when sold out, amber under 15 and green otherwise (full at 120) */
export const stockBar = (p) => {
  const pct = Math.min(100, Math.round((p.stock / 120) * 100));
  const c = p.stock === 0 ? 'var(--bad)' : p.stock < 15 ? 'var(--warn)' : 'var(--ok)';
  return html`<span
    class="meter sm"
    role="img"
    aria-label="${p.stock} in stock"
    data-var-p="${Math.max(pct, 3)}%"
    data-var-c="${c}"
  ></span>`;
};
/** A product card; end is what sits at the card's bottom right (a menu, a button) */
export const productCard = (p, end = '') =>
  html`<li class="pcard">
    <div class="pcard-pic">${art(p, 'art-xl')}<span class="pcard-flags">${flags(p)}</span></div>
    <div class="pcard-b">
      <small>${p.cat} · ${p.vendor}</small>
      <a class="pcard-t" href="product.html?id=${p.id}">${p.name}</a>
      <span class="pcard-p">${money(p.price)}${p.compare ? html`<span class="was">${money(p.compare)}</span>` : ''}</span>
      <span class="rate">${stars(p.rating)}<small>${p.rating.toFixed(1)} · ${dom.fmt(p.reviews)} reviews</small></span>
    </div>
    ${stockBar(p)}
    <div class="pcard-f"><span>${p.stock ? `${dom.fmt(p.stock)} in stock` : 'Out of stock'}</span>${end}</div>
  </li>`;
