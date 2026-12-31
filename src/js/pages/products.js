/**
 * Products: the catalogue in three views (table, grid, rows) that share one set of filters: category
 * chips, search, status, sort and the filter panel (price, stock, rating, vendor, tags, on sale). Filters in
 * use show as chips that remove themselves. Also the stat strip, the running-low list, sales by category and
 * collections. Loads after js/ombri.min.js.
 *
 * Icons used here: i-eye i-pencil i-copy i-archive i-trash-2 i-circle-check-big i-file-pen i-ellipsis
 * i-package i-triangle-alert i-circle-off i-badge-percent i-chevron-right i-x i-truck i-boxes
 */
import {
  PRODUCTS,
  CATS,
  CAT_ICON,
  money,
  art,
  stateTag,
  stockTag,
  stars,
  plural,
  csv,
  download,
  flags,
  productCard,
} from '../apps/shop.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, viz: V, initTips } = window.Ombri;
const { $, $$, html, render, icon, fmt } = dom;

const PAGE = 12;
const VIEW_KEY = 'ombri.products.view';
const state = {
  cat: '',
  q: '',
  status: '',
  sort: 'new',
  lo: 0,
  hi: 400,
  stock: '',
  rate: 0,
  vendors: new Set(),
  tags: new Set(),
  sale: false,
  shown: PAGE,
  view: localStorage.getItem(VIEW_KEY) || 'table',
};
let list = PRODUCTS.slice();

/* ---------- Stat strip ---------- */
const active = PRODUCTS.filter((p) => p.status === 'Active');
stats($('#pdStats'), [
  {
    label: 'Active products',
    value: String(active.length),
    change: '+3',
    icon: 'package',
    spark: [14, 15, 15, 16, 17, 17, 18, 19, 20, active.length],
    note: `${PRODUCTS.length - active.length} drafts or archived`,
  },
  {
    label: 'Fewer than 15 left',
    value: String(active.filter((p) => p.stock > 0 && p.stock < 15).length),
    change: '+2',
    good: false,
    icon: 'triangle-alert',
    spark: [3, 4, 3, 5, 4, 5, 6, 5, 6, 7],
    sparkType: 'bar',
    note: 'Reorder from the list below',
  },
  {
    label: 'Out of stock',
    value: String(active.filter((p) => p.stock === 0).length),
    change: '0',
    trend: 'flat',
    icon: 'circle-off',
    spark: [1, 2, 2, 1, 2, 3, 2, 2, 2, 2],
    note: 'Hidden from the store until restocked',
  },
  {
    label: 'Stock value at cost',
    value: money(
      PRODUCTS.reduce((s, p) => s + p.stock * p.cost, 0),
      0,
    ),
    change: '+6.4%',
    icon: 'boxes',
    spark: [52, 54, 53, 57, 58, 60, 59, 61, 63, 64],
    note: 'Across 3 locations',
  },
]);

/* ---------- Category chips ---------- */
const countIn = (cat) => (cat ? PRODUCTS.filter((p) => p.cat === cat).length : PRODUCTS.length);
render(
  $('#pdCats'),
  html`${['', ...CATS].map(
    (c) =>
      html`<button type="button" class="app-chip" data-cat="${c}" aria-pressed="${c === '' ? 'true' : 'false'}">
        ${c ? icon(CAT_ICON[c]) : icon('layout-grid')}${c || 'All'}<small>${countIn(c)}</small>
      </button>`,
  )}`,
);

/* ---------- Filter panel choices ---------- */
const VENDORS = [...new Set(PRODUCTS.map((p) => p.vendor))].sort();
const TAGS = [...new Set(PRODUCTS.flatMap((p) => p.tags))].sort();
render(
  $('#pdVendors'),
  html`${VENDORS.map(
    (v, i) =>
      html`<div class="form-check">
        <input class="form-check-input" type="checkbox" id="pdV${i}" value="${v}" data-vendor /><label
          class="form-check-label d-flex justify-content-between"
          for="pdV${i}"
          >${v}<small class="text-body-secondary">${PRODUCTS.filter((p) => p.vendor === v).length}</small></label
        >
      </div>`,
  )}`,
);
render(
  $('#pdTags'),
  html`${TAGS.map(
    (t, i) =>
      html`<input class="btn-check" type="checkbox" id="pdT${i}" value="${t}" data-tag /><label
          class="btn btn-outline-neutral btn-sm"
          for="pdT${i}"
          >${t}</label
        >`,
  )}`,
);

/* ---------- Filtering and sorting ---------- */
const SORTS = {
  new: (a, b) => b.created - a.created,
  sold: (a, b) => b.sold - a.sold,
  'price-up': (a, b) => a.price - b.price,
  'price-down': (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  stock: (a, b) => a.stock - b.stock,
  name: (a, b) => a.name.localeCompare(b.name),
};

function matches(p, skip = '') {
  const q = fold(state.q.trim());
  if (q && !fold([p.name, p.sku, p.vendor, p.cat, ...p.tags].join(' ')).includes(q)) return false;
  if (skip !== 'cat' && state.cat && p.cat !== state.cat) return false;
  if (state.status && p.status !== state.status) return false;
  if (p.price < state.lo || p.price > state.hi) return false;
  if (state.stock === 'in' && p.stock === 0) return false;
  if (state.stock === 'low' && !(p.stock > 0 && p.stock < 15)) return false;
  if (state.stock === 'out' && p.stock !== 0) return false;
  if (state.rate && p.rating < state.rate) return false;
  if (state.vendors.size && !state.vendors.has(p.vendor)) return false;
  if (state.tags.size && !p.tags.some((t) => state.tags.has(t))) return false;
  if (state.sale && !p.compare) return false;
  return true;
}

/* ---------- Table view ---------- */
const nameCell = (p) =>
  html`<span class="dt-who"
    >${art(p, 'art-sm')}<span
      ><a class="pd-link" href="product.html?id=${p.id}">${p.name}</a><small class="mono">${p.sku}</small></span
    ></span
  >`;
const grid = table($('#pdTable'), {
  label: 'Products',
  rows: list,
  pageSizes: [8, 16, 32],
  select: true,
  columnsMenu: true,
  density: true,
  csv: 'northwind-products.csv',
  columns: [
    { key: 'name', label: 'Product', sort: true, toggle: false, cell: nameCell },
    { key: 'cat', label: 'Category', sort: true, hide: 'sm' },
    { key: 'vendor', label: 'Vendor', sort: true, hidden: true },
    {
      key: 'price',
      label: 'Price',
      sort: true,
      align: 'end',
      edit: 'number',
      validate: (v) => (v <= 0 ? 'Enter a price above $0' : v > 5000 ? 'That looks too high' : ''),
      cell: (p) => html`<span class="num">${money(p.price)}</span>${p.compare ? html` <span class="was">${money(p.compare)}</span>` : ''}`,
      csv: (p) => p.price.toFixed(2),
    },
    { key: 'stock', label: 'Stock', sort: true, align: 'end', cell: stockTag },
    { key: 'sold', label: 'Sold', sort: true, align: 'end', hide: 'md', cell: (p) => html`<span class="num">${fmt(p.sold)}</span>` },
    {
      key: 'rating',
      label: 'Rating',
      sort: true,
      hide: 'md',
      cell: (p) => html`<span class="rate">${stars(p.rating)}<small>${p.rating.toFixed(1)}</small></span>`,
    },
    {
      key: 'status',
      label: 'Status',
      sort: true,
      edit: 'select',
      options: ['Active', 'Draft', 'Archived'],
      cell: (p) => stateTag(p.status),
    },
  ],
  onEdit: (p, key, value, before) => {
    p[key] = value;
    paint();
    toast(key === 'price' ? `${p.name} now costs ${money(value)}` : `${p.name} is now ${String(value).toLowerCase()}`, {
      undo: () => {
        p[key] = before;
        paint();
      },
    });
  },
  bulk: [
    { id: 'Active', label: 'Set active', icon: 'circle-check-big' },
    { id: 'Draft', label: 'Set as draft', icon: 'file-pen' },
    { id: 'Archived', label: 'Archive', icon: 'archive' },
    { id: 'delete', label: 'Delete', icon: 'trash-2', danger: true },
  ],
  onBulk: (id, rows) => {
    if (id === 'delete') {
      const before = PRODUCTS.slice();
      rows.forEach((p) => PRODUCTS.splice(PRODUCTS.indexOf(p), 1));
      paint();
      toast(`${plural(rows.length, 'product')} deleted`, {
        undo: () => {
          PRODUCTS.splice(0, PRODUCTS.length, ...before);
          paint();
        },
      });
      return;
    }
    const was = rows.map((p) => p.status);
    rows.forEach((p) => (p.status = id));
    paint();
    toast(`${plural(rows.length, 'product')} set to ${id.toLowerCase()}`, {
      undo: () => {
        rows.forEach((p, i) => (p.status = was[i]));
        paint();
      },
    });
  },
  actions: () => [
    { id: 'view', label: 'View', icon: 'eye' },
    { id: 'edit', label: 'Edit', icon: 'pencil' },
    { id: 'copy', label: 'Duplicate', icon: 'copy' },
    { id: 'archive', label: 'Archive', icon: 'archive', danger: true },
  ],
  onAction: (id, p) => act(id, p),
  empty: { title: 'No products match', text: 'Try another word, category or filter.' },
});
$('#pdTable').addEventListener('ombri:export', (e) => toast(`${plural(e.detail.rows, 'product')} saved as ${e.detail.file}`));

function act(id, p) {
  if (id === 'view') window.location.href = `product.html?id=${p.id}`;
  else if (id === 'edit') window.location.href = `product-edit.html?id=${p.id}`;
  else if (id === 'copy') {
    const copy = { ...p, id: `${p.id}-C`, sku: `${p.sku}-C`, name: `${p.name} (copy)`, status: 'Draft', created: new Date() };
    PRODUCTS.unshift(copy);
    paint();
    toast(`${p.name} duplicated as a draft`, {
      undo: () => {
        PRODUCTS.splice(PRODUCTS.indexOf(copy), 1);
        paint();
      },
    });
  } else if (id === 'archive') {
    const before = p.status;
    p.status = 'Archived';
    paint();
    toast(`${p.name} archived`, {
      undo: () => {
        p.status = before;
        paint();
      },
    });
  }
}

/* ---------- Grid and row views ---------- */
const menu = (p) =>
  html`<div class="dropdown">
    <button
      type="button"
      class="btn btn-light btn-icon btn-sm"
      data-bs-toggle="dropdown"
      aria-expanded="false"
      aria-label="More for ${p.name}"
    >
      ${icon('ellipsis')}
    </button>
    <ul class="dropdown-menu dropdown-menu-end">
      <li><a class="dropdown-item" href="product-edit.html?id=${p.id}">${icon('pencil')}Edit</a></li>
      <li><button class="dropdown-item" type="button" data-act="copy" data-id="${p.id}">${icon('copy')}Duplicate</button></li>
      <li><hr class="dropdown-divider" /></li>
      <li><button class="dropdown-item danger" type="button" data-act="archive" data-id="${p.id}">${icon('archive')}Archive</button></li>
    </ul>
  </div>`;

const card = (p) => productCard(p, menu(p));

const row = (p) =>
  html`<li class="row-card">
    ${art(p, 'art-lg')}
    <div class="row-card-b">
      <span class="d-flex flex-wrap align-items-center gap-2"
        ><a class="pd-link fw-bold" href="product.html?id=${p.id}">${p.name}</a>${stateTag(p.status)}${flags(p, false)}</span
      >
      <p>${p.cat} by ${p.vendor} · ${p.variants.length} ${p.variants.length === 1 ? 'variant' : 'variants'}</p>
      <span class="row-card-m"
        ><span>SKU <b class="mono">${p.sku}</b></span
        ><span>Sold <b>${fmt(p.sold)}</b></span
        ><span>Rating <b>${p.rating.toFixed(1)}</b></span
        ><span>Stock <b>${p.stock}</b></span></span
      >
    </div>
    <div class="row-card-e">
      <span class="pcard-p">${money(p.price)}${p.compare ? html`<span class="was">${money(p.compare)}</span>` : ''}</span>
      <span class="d-flex gap-2"
        ><a class="btn btn-outline-neutral btn-sm" href="product-edit.html?id=${p.id}">${icon('pencil')}Edit</a>${menu(p)}</span
      >
    </div>
  </li>`;

/* ---------- Filters in use ---------- */
const chip = (label, clear) => ({ label, clear });
function inUse() {
  const out = [];
  if (state.q) out.push(chip(`“${state.q}”`, () => ($('#pdQ').value = state.q = '')));
  if (state.cat) out.push(chip(state.cat, () => (state.cat = '')));
  if (state.status) out.push(chip(state.status, () => ($('#pdStatus').value = state.status = '')));
  if (state.lo > 0 || state.hi < 400) out.push(chip(`$${state.lo} to $${state.hi}`, () => setPrice(0, 400)));
  if (state.stock)
    out.push(
      chip({ in: 'In stock', low: 'Fewer than 15 left', out: 'Out of stock' }[state.stock], () => {
        state.stock = '';
        $('#pdStockAny').checked = true;
      }),
    );
  if (state.rate)
    out.push(
      chip(`${state.rate} stars and up`, () => {
        state.rate = 0;
        $('#pdRateAny').checked = true;
      }),
    );
  state.vendors.forEach((v) =>
    out.push(
      chip(v, () => {
        state.vendors.delete(v);
        $$('[data-vendor]').forEach((b) => b.value === v && (b.checked = false));
      }),
    ),
  );
  state.tags.forEach((t) =>
    out.push(
      chip(t, () => {
        state.tags.delete(t);
        $$('[data-tag]').forEach((b) => b.value === t && (b.checked = false));
      }),
    ),
  );
  if (state.sale)
    out.push(
      chip('On sale', () => {
        state.sale = false;
        $('#pdSale').checked = false;
      }),
    );
  return out;
}
let chips = [];
function drawChips() {
  chips = inUse();
  const panel = chips.filter(
    (c) => !c.label.startsWith('“') && !CATS.includes(c.label) && !['Active', 'Draft', 'Archived'].includes(c.label),
  );
  $('#pdFilterN').hidden = !panel.length;
  $('#pdFilterN').textContent = panel.length;
  render(
    $('#pdActive'),
    chips.length
      ? html`<span class="app-count">Filtered by</span>${chips.map(
            (c, i) =>
              html`<span class="chip-x"
                >${c.label}<button type="button" data-chip="${i}" aria-label="Remove filter ${c.label}">${icon('x')}</button></span
              >`,
          )}<button type="button" class="btn btn-link" data-clear>Clear all</button>`
      : '',
  );
}

/* ---------- Paint everything from the state ---------- */
function paint() {
  list = PRODUCTS.filter((p) => matches(p)).sort(SORTS[state.sort]);
  $$('#pdCats .app-chip').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.cat === state.cat));
    b.querySelector('small').textContent = PRODUCTS.filter((p) => matches(p, 'cat') && (!b.dataset.cat || p.cat === b.dataset.cat)).length;
  });
  $('#pdCount').textContent =
    list.length === PRODUCTS.length ? plural(list.length, 'product') : `${list.length} of ${plural(PRODUCTS.length, 'product')}`;
  $('#pdShow').textContent = `Show ${plural(list.length, 'product')}`;
  grid.setRows(list);

  const cards = state.view !== 'table';
  $('#pdTable').hidden = cards;
  $('#pdGridWrap').hidden = state.view !== 'grid';
  $('#pdRowsWrap').hidden = state.view !== 'rows';
  $('#pdNone').hidden = !cards || list.length > 0;
  const page = list.slice(0, state.shown);
  if (state.view === 'grid') render($('#pdGrid'), html`${page.map(card)}`);
  if (state.view === 'rows') render($('#pdRows'), html`${page.map(row)}`);
  const more = cards && list.length > state.shown;
  $('#pdMore').hidden = !cards || list.length === 0;
  $('#pdMoreBtn').hidden = !more;
  $('#pdShown').textContent = `Showing ${Math.min(state.shown, list.length)} of ${list.length}`;
  $$('.view-sw [data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
  drawChips();
}

/* ---------- Wiring ---------- */
const reset = () => {
  state.shown = PAGE;
  paint();
};
let typing;
$('#pdQ').addEventListener('input', (e) => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    state.q = e.target.value;
    reset();
  }, 120);
});
$('#pdStatus').addEventListener('change', (e) => {
  state.status = e.target.value;
  reset();
});
$('#pdSort').addEventListener('change', (e) => {
  state.sort = e.target.value;
  reset();
});
$('#pdCats').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  state.cat = b.dataset.cat;
  reset();
});
$('.view-sw').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (!b) return;
  state.view = b.dataset.view;
  localStorage.setItem(VIEW_KEY, state.view);
  reset();
});
$('#pdMoreBtn').addEventListener('click', () => {
  const first = state.shown;
  state.shown += PAGE;
  paint();
  // move focus to the first new card so keyboard users carry on from there
  const items = $$(state.view === 'grid' ? '#pdGrid > li' : '#pdRows > li');
  items[first]?.querySelector('a')?.focus();
});

const [lowIn, highIn] = $$('#pdPrice input');
function setPrice(lo, hi) {
  lowIn.value = lo;
  highIn.value = hi;
  lowIn.dispatchEvent(new Event('input', { bubbles: true }));
  highIn.dispatchEvent(new Event('input', { bubbles: true }));
  state.lo = lo;
  state.hi = hi;
}
$('#pdFilterForm').addEventListener('input', (e) => {
  const t = e.target;
  if (t.closest('#pdPrice')) {
    state.lo = Number(lowIn.value);
    state.hi = Number(highIn.value);
  } else if (t.name === 'pdStock') state.stock = t.value;
  else if (t.name === 'pdRate') state.rate = Number(t.value);
  else if (t.matches('[data-vendor]')) state.vendors[t.checked ? 'add' : 'delete'](t.value);
  else if (t.matches('[data-tag]')) state.tags[t.checked ? 'add' : 'delete'](t.value);
  else if (t.id === 'pdSale') state.sale = t.checked;
  reset();
});

function clearAll() {
  state.q = state.cat = state.status = state.stock = '';
  state.rate = 0;
  state.sale = false;
  state.vendors.clear();
  state.tags.clear();
  $('#pdQ').value = '';
  $('#pdStatus').value = '';
  $('#pdStockAny').checked = true;
  $('#pdRateAny').checked = true;
  $('#pdSale').checked = false;
  $$('[data-vendor], [data-tag]').forEach((b) => (b.checked = false));
  setPrice(0, 400);
  reset();
}
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-clear]')) {
    clearAll();
    $('#pdQ').focus();
    return;
  }
  const x = e.target.closest('[data-chip]');
  if (x) {
    const c = chips[Number(x.dataset.chip)];
    const i = Number(x.dataset.chip);
    c.clear();
    reset();
    // focus the chip that took its place, or the search box when none are left
    const left = $$('#pdActive [data-chip]');
    (left[i] || left[i - 1] || $('#pdQ')).focus();
    return;
  }
  const a = e.target.closest('[data-act]');
  if (a)
    act(
      a.dataset.act,
      PRODUCTS.find((p) => p.id === a.dataset.id),
    );
  const ex = e.target.closest('[data-export]');
  if (ex) {
    const rows = ex.dataset.export === 'all' ? PRODUCTS : list;
    const name = ex.dataset.export === 'all' ? 'northwind-all-products.csv' : 'northwind-products-in-view.csv';
    download(
      name,
      csv(rows, [
        ['SKU', (p) => p.sku],
        ['Name', (p) => p.name],
        ['Category', (p) => p.cat],
        ['Vendor', (p) => p.vendor],
        ['Price', (p) => p.price.toFixed(2)],
        ['Compare at', (p) => (p.compare ? p.compare.toFixed(2) : '')],
        ['Stock', (p) => p.stock],
        ['Status', (p) => p.status],
        ['Tags', (p) => p.tags.join('; ')],
      ]),
    );
    toast(`${plural(rows.length, 'product')} saved as ${name}`);
  }
});

/* ---------- Running low ---------- */
const low = PRODUCTS.filter((p) => p.status === 'Active' && p.stock < 15).sort((a, b) => a.stock - b.stock);
render(
  $('#pdLow'),
  html`${low.map((p) => {
    const week = Math.max(1, Math.round(p.sold / 52));
    const qty = Math.max(12, Math.ceil((week * 6) / 6) * 6);
    return html`<li>
      ${art(p, 'art-sm')}
      <span class="mini-t"
        ><a href="product.html?id=${p.id}">${p.name}</a
        ><small>${p.stock ? `${p.stock} left` : 'Sold out'} · sells about ${week} a week</small></span
      >
      <button type="button" class="btn btn-soft-accent btn-sm" data-reorder="${p.id}" data-qty="${qty}">
        ${icon('truck')}Reorder ${qty}
      </button>
    </li>`;
  })}`,
);
$('#pdLow').addEventListener('click', (e) => {
  const b = e.target.closest('[data-reorder]');
  if (!b) return;
  const p = PRODUCTS.find((x) => x.id === b.dataset.reorder);
  const label = [...b.childNodes].map((n) => n.cloneNode(true));
  b.disabled = true;
  b.textContent = 'Ordered';
  toast(`Purchase order for ${b.dataset.qty} × ${p.name} drafted for ${p.vendor}`, {
    undo: () => {
      b.disabled = false;
      b.replaceChildren(...label);
    },
  });
});

/* ---------- Sales by category ---------- */
const byCat = CATS.map((c) => [c, PRODUCTS.filter((p) => p.cat === c).reduce((s, p) => s + p.sold, 0)]).sort((a, b) => b[1] - a[1]);
const top = byCat.slice(0, 5);
const rest = byCat.slice(5).reduce((s, [, v]) => s + v, 0);
V.donut($('#pdMix'), {
  label: 'Units sold by category',
  legend: $('#pdMixL'),
  center: { value: fmt(byCat.reduce((s, [, v]) => s + v, 0)), label: 'units' },
  items: [...top.map(([name, value], i) => ({ name, value, color: `--ch-${i + 1}` })), { name: 'Other', value: rest, color: '--ch-6' }],
});

/* ---------- Collections ---------- */
const COLS = [
  ['Winter warmers', (p) => ['Wool throw', 'Wool beanie', 'Cedar candle', 'Cotton robe', 'Linen bed sheet'].includes(p.name), 'Live'],
  ['Kitchen gifts', (p) => p.cat === 'Kitchen', 'Live'],
  ['Under $30', (p) => p.price < 30, 'Automatic'],
  ['Spring garden', (p) => p.cat === 'Garden', 'Scheduled for Mar 1'],
];
function drawCols() {
  render(
    $('#pdCols'),
    html`${COLS.map(([name, test, note], i) => {
      const items = PRODUCTS.filter(test);
      return html`<li>
        <span class="pd-stack">${items.slice(0, 3).map((p) => art(p, 'art-sm'))}</span>
        <span class="mini-t"><b>${name}</b><small>${plural(items.length, 'product')} · ${note}</small></span>
        <button type="button" class="btn btn-light btn-icon btn-sm" data-col-open="${i}" aria-label="Open ${name}">
          ${icon('chevron-right')}
        </button>
      </li>`;
    })}`,
  );
}
drawCols();

const COL_TAGS = [...new Set(PRODUCTS.flatMap((p) => p.tags))].sort();
const RULES = {
  cat: { values: CATS, test: (v) => (p) => p.cat === v, note: (v) => `Category: ${v}` },
  under: { values: ['20', '30', '50', '100'], test: (v) => (p) => p.price < Number(v), note: (v) => `Under $${v}` },
  tag: { values: COL_TAGS, test: (v) => (p) => p.tags.includes(v), note: (v) => `Tagged ${v}` },
  sale: { values: [], test: () => (p) => Boolean(p.compare), note: () => 'On sale' },
};
function colRule() {
  const rule = RULES[$('#pdColRule').value];
  const v = $('#pdColVal').value;
  return { test: rule.test(v), note: rule.note(v) };
}
function colValues() {
  const rule = RULES[$('#pdColRule').value];
  $('#pdColValWrap').hidden = !rule.values.length;
  render(
    $('#pdColVal'),
    html`${rule.values.map((v) => html`<option value="${v}">${$('#pdColRule').value === 'under' ? `$${v}` : v}</option>`)}`,
  );
  colCount();
}
function colCount() {
  const n = PRODUCTS.filter(colRule().test).length;
  $('#pdColN').textContent = n
    ? `${plural(n, 'product')} match, and new ones join by themselves.`
    : 'No products match yet. New ones join by themselves.';
}
$('#pdColRule').addEventListener('change', colValues);
$('#pdColVal').addEventListener('change', colCount);
$('#pdColNew').addEventListener('show.bs.modal', () => {
  $('#pdColForm').reset();
  $('#pdColName').classList.remove('is-invalid');
  colValues();
});
$('#pdColNew').addEventListener('shown.bs.modal', () => $('#pdColName').focus());
$('#pdColForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#pdColName').value.trim();
  $('#pdColName').classList.toggle('is-invalid', !name);
  $('#pdColName').setAttribute('aria-invalid', String(!name));
  if (!name) {
    $('#pdColName').focus();
    return;
  }
  const { test, note } = colRule();
  const when = $('#pdColWhen').value;
  COLS.unshift([name, test, `${note} · ${when}`]);
  drawCols();
  window.bootstrap.Modal.getOrCreateInstance($('#pdColNew')).hide();
  toast(`${name} made`, {
    undo: () => {
      COLS.shift();
      drawCols();
    },
  });
});
let colOpen = -1;
$('#pdCols').addEventListener('click', (e) => {
  const b = e.target.closest('[data-col-open]');
  if (!b) return;
  colOpen = Number(b.dataset.colOpen);
  const [name, test, note] = COLS[colOpen];
  const items = PRODUCTS.filter(test);
  render($('#pdColViewH'), `${name} · ${plural(items.length, 'product')}`);
  render(
    $('#pdColList'),
    items.length
      ? html`${items.map(
          (p) =>
            html`<li>
              ${art(p, 'art-sm')}<a href="product.html?id=${p.id}"><b>${p.name}</b><small>${p.cat} · ${note}</small></a
              ><b class="tn">${money(p.price)}</b>
            </li>`,
        )}`
      : html`<li class="pd-col-none">No products in it yet.</li>`,
  );
  window.bootstrap.Modal.getOrCreateInstance($('#pdColView')).show();
});
$('#pdColDel').addEventListener('click', () => {
  const [gone] = COLS.splice(colOpen, 1);
  const at = colOpen;
  drawCols();
  window.bootstrap.Modal.getOrCreateInstance($('#pdColView')).hide();
  toast(`${gone[0]} deleted`, {
    undo: () => {
      COLS.splice(at, 0, gone);
      drawCols();
    },
  });
});

/* ---------- Files: the import template and the price list ---------- */
$('#pdTemplate').addEventListener('click', () => {
  download(
    'northwind-products-template.csv',
    'name,sku,category,vendor,price,compare_at_price,cost,stock,status,tags\nWool throw,NW-1170,Home,Kiln House,89.50,,41.00,24,Active,"winter, gift"\n',
  );
  toast('northwind-products-template.csv saved');
});
$('#pdPriceList').addEventListener('click', () => {
  const rows = PRODUCTS.filter((p) => p.status !== 'Archived').sort((a, b) => a.cat.localeCompare(b.cat) || a.name.localeCompare(b.name));
  download(
    'northwind-price-list.csv',
    csv(rows, [
      ['Product', (p) => p.name],
      ['SKU', (p) => p.sku],
      ['Category', (p) => p.cat],
      ['Price', (p) => p.price.toFixed(2)],
      ['Was', (p) => (p.compare ? p.compare.toFixed(2) : '')],
      ['In stock', (p) => p.stock],
    ]),
  );
  toast(`Price list with ${plural(rows.length, 'product')} saved`);
});

/* ---------- Import ---------- */
$('#pdImportForm').addEventListener('submit', (e) => {
  e.preventDefault();
  window.bootstrap.Modal.getOrCreateInstance($('#pdImport')).hide();
  toast($('#pdFiles li') ? 'Nothing was imported: this is a sample page' : 'Choose a CSV file first. Nothing was imported.');
});

$('#pdStatus').value = '';
paint();
initTips($('.view-sw'));
