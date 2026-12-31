/**
 * Categories: the shop's categories as a tree in the shared data table, each with its subcategories, how many
 * products it holds, a switch that shows or hides it in the store, and row actions. The side panel adds a
 * category or edits one: the web address is written from the name until it is changed by hand, the search
 * listing preview follows what is typed, and saving puts the row in the tree. Nothing is saved on this sample.
 *
 * Icons used here: i-house i-coffee i-shirt i-lamp i-sofa i-book-open i-flower-2 i-bath i-gift i-folder i-folder-tree
 * i-package i-eye-off i-star i-pencil i-folder-plus i-trash-2 i-corner-down-right
 */
import { CATS, CAT_ICON, PRODUCTS, plural } from '../apps/shop.js';

const { dom, toast, table, stats } = window.Ombri;
const { $, html, fmt } = dom;

const SUBS = {
  Home: ['Throws and blankets', 'Bedding', 'Trays and decor'],
  Kitchen: ['Mugs and cups', 'Knives', 'Kettles and carafes'],
  Apparel: ['Bags', 'Knitwear', 'Robes'],
  Lighting: ['Desk lamps', 'Pendants', 'Floor lamps'],
  Furniture: ['Side tables', 'Shelves', 'Cushions'],
  Books: ['Journals', 'Cookbooks'],
  Garden: ['Planters', 'Seeds', 'Tools'],
  Bath: ['Towels', 'Soap', 'Robes and slippers'],
};
const UPDATED = ['Dec 18', 'Dec 12', 'Dec 9', 'Dec 2', 'Nov 28', 'Nov 21', 'Nov 14', 'Nov 3'];

const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/&/g, ' and ')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');

let seq = 0;
const ROWS = CATS.map((cat, ci) => {
  const count = PRODUCTS.filter((p) => p.cat === cat).length;
  const subs = SUBS[cat];
  // the parent's products shared among its subcategories, the first taking any left over
  const share = subs.map((_, i) => Math.floor(count / subs.length) + (i < count % subs.length ? 1 : 0));
  return {
    id: `c${++seq}`,
    name: cat,
    slug: slugify(cat),
    icon: CAT_ICON[cat],
    count,
    visible: true,
    featured: ci < 3,
    updated: UPDATED[ci % UPDATED.length],
    desc: `Everything in ${cat.toLowerCase()} from Northwind's makers.`,
    children: subs.map((name, si) => ({
      id: `c${++seq}`,
      name,
      slug: slugify(name),
      count: share[si],
      visible: !(cat === 'Books' && si === 1) && !(cat === 'Garden' && si === 2),
      featured: false,
      updated: UPDATED[(ci + si + 2) % UPDATED.length],
      desc: '',
      children: [],
    })),
  };
});
// one category still being set up: hidden, with nothing in it yet
ROWS.push({
  id: `c${++seq}`,
  name: 'Gift sets',
  slug: 'gift-sets',
  icon: 'gift',
  count: 0,
  visible: false,
  featured: false,
  updated: 'Dec 19',
  desc: 'Ready-made gifts, wrapped by hand.',
  children: [],
});

const all = () => ROWS.flatMap((r) => [r, ...r.children]);
const parentOf = (row) => ROWS.find((r) => r.children.includes(row));
const byId = (id) => all().find((r) => r.id === id);

/* ---------- Stats ---------- */
function drawStats() {
  const rows = all();
  stats($('#caStats'), [
    {
      label: 'Categories',
      value: String(ROWS.length),
      icon: 'folder-tree',
      note: `${rows.length - ROWS.length} subcategories`,
      spark: [5, 5, 6, 6, 7, 7, 8, 8, 8, ROWS.length],
    },
    {
      label: 'Products sorted',
      value: fmt(PRODUCTS.length),
      icon: 'package',
      note: 'Every product has a category',
      spark: [12, 13, 15, 16, 18, 19, 20, 22, 23, PRODUCTS.length],
    },
    {
      label: 'Hidden from the store',
      value: String(rows.filter((r) => !r.visible).length),
      icon: 'eye-off',
      note: 'Still being set up',
      spark: [1, 2, 2, 3, 2, 3, 3, 2, 3, rows.filter((r) => !r.visible).length],
      sparkType: 'bar',
    },
    {
      label: 'On the home page',
      value: String(rows.filter((r) => r.featured).length),
      icon: 'star',
      note: 'Featured categories',
      spark: [2, 2, 3, 3, 3, 3, 3, 3, 3, rows.filter((r) => r.featured).length],
      sparkType: 'line',
    },
  ]);
  $('#caCount').textContent =
    `${plural(ROWS.length, 'category', 'categories')}, ${plural(rows.length - ROWS.length, 'subcategory', 'subcategories')}`;
}

/* ---------- The tree ---------- */
const nameCell = (r) => {
  const sub = !!parentOf(r);
  return html`<span class="ca-name">
    ${
      sub
        ? html`<span class="ca-sub" aria-hidden="true"
            ><svg class="ico-sm flip-rtl"><use href="#i-corner-down-right"></use></svg
          ></span>`
        : html`<span class="ca-ico" data-shape="cookie" aria-hidden="true"
            ><svg class="ico-sm"><use href="#i-${r.icon || 'folder'}"></use></svg
          ></span>`
    }
    <span class="ca-name-t"><b>${r.name}</b><small class="tn">/shop/${sub ? `${parentOf(r).slug}/` : ''}${r.slug}</small></span>
    ${r.featured ? html`<span class="badge badge-soft-accent">Home page</span>` : ''}
  </span>`;
};

const visCell = (r) => {
  const cell = html`<div class="form-check form-switch m-0 ca-vis">
    <input class="form-check-input" type="checkbox" role="switch" data-vis="${r.id}" aria-label="Show ${r.name} in the store" />
  </div>`;
  cell.querySelector('input').checked = r.visible;
  return cell;
};

const grid = table($('#caTable'), {
  label: 'Categories',
  rows: ROWS,
  tree: { open: ['c1'] },
  pageSize: 40,
  search: { placeholder: 'Search categories', keys: ['name', 'slug'] },
  columns: [
    { key: 'name', label: 'Category', sort: true, cell: nameCell },
    {
      key: 'count',
      label: 'Products',
      sort: true,
      align: 'end',
      cell: (r) =>
        html`<a class="num ca-count" href="products.html" aria-label="${plural(r.count, 'product')} in ${r.name}">${fmt(r.count)}</a>`,
    },
    { key: 'visible', label: 'In store', align: 'end', cell: visCell, sortValue: (r) => Number(r.visible) },
    { key: 'updated', label: 'Updated', hide: 'md', cell: (r) => html`<span class="tn ca-when">${r.updated}</span>` },
  ],
  actions: (r) => [
    { id: 'edit', label: 'Edit', icon: 'pencil' },
    ...(parentOf(r) ? [] : [{ id: 'sub', label: 'Add a subcategory', icon: 'folder-plus' }]),
    { id: 'view', label: 'See its products', icon: 'package' },
    { id: 'delete', label: 'Delete', icon: 'trash-2', danger: true },
  ],
  onAction: (id, r) => act(id, r),
  empty: { title: 'No categories match', text: 'Try another word.' },
});

// the switch in each row, without opening the row's link or menu
$('#caTable').addEventListener('change', (e) => {
  const input = e.target.closest('[data-vis]');
  if (!input) return;
  const r = byId(input.dataset.vis);
  r.visible = input.checked;
  drawStats();
  toast(`${r.name} is ${r.visible ? 'back in' : 'hidden from'} the store`, {
    undo: () => {
      r.visible = !r.visible;
      grid.refresh();
      drawStats();
    },
  });
});

let open = false;
$('#caOpenAll').addEventListener('click', (e) => {
  open = !open;
  grid.openAll(open);
  e.currentTarget.setAttribute('aria-pressed', String(open));
  $('span', e.currentTarget).textContent = open ? 'Close all' : 'Open all';
});

function act(id, r) {
  if (id === 'edit') edit(r);
  else if (id === 'sub') edit(null, r);
  else if (id === 'view') window.location.href = 'products.html';
  else if (id === 'delete') {
    if (r.count) {
      toast(`Move the ${plural(r.count, 'product')} in ${r.name} to another category first`);
      return;
    }
    const parent = parentOf(r);
    const list = parent ? parent.children : ROWS;
    const at = list.indexOf(r);
    list.splice(at, 1);
    grid.setRows(ROWS);
    drawStats();
    toast(`${r.name} deleted`, {
      undo: () => {
        list.splice(at, 0, r);
        grid.setRows(ROWS);
        drawStats();
      },
    });
  }
}

/* ---------- The side panel ---------- */
const panel = window.bootstrap.Offcanvas.getOrCreateInstance($('#caPanel'));
const form = $('#caForm');
const f = (name) => form.elements[name];
let slugTouched = false;

function preview() {
  const parent = byId(f('parent').value);
  const slug = f('slug').value || slugify(f('name').value);
  $('#caSeoUrl').textContent = `northwind.example/shop/${parent ? `${parent.slug}/` : ''}${slug}`;
  $('#caSeoT').textContent = f('seoTitle').value || `${f('name').value || 'Category'} · Northwind`;
  $('#caSeoD').textContent = f('seoDesc').value || f('desc').value || 'A short description shows here.';
}

function edit(row, parent = null) {
  form.reset();
  form.classList.remove('was-validated');
  form.querySelectorAll('.is-invalid, .is-valid').forEach((el) => el.classList.remove('is-invalid', 'is-valid'));
  const own = row ? parentOf(row) : parent;
  const sel = f('parent');
  sel.replaceChildren(
    new Option('Nothing, a top-level category', ''),
    ...ROWS.filter((r) => r !== row).map((r) => new Option(r.name, r.id)),
  );
  sel.disabled = !!(row && row.children.length); // a category with its own subcategories stays at the top
  sel.value = own ? own.id : '';
  f('id').value = row ? row.id : '';
  f('name').value = row ? row.name : '';
  f('slug').value = row ? row.slug : '';
  f('desc').value = row ? row.desc : '';
  f('visible').checked = row ? row.visible : true;
  f('featured').checked = row ? row.featured : false;
  slugTouched = !!row;
  $('#caPanelH').textContent = row ? `Edit ${row.name}` : parent ? `New subcategory in ${parent.name}` : 'New category';
  $('#caSave').textContent = row ? 'Save changes' : 'Create category';
  form.querySelectorAll('[data-count]').forEach((el) => el.dispatchEvent(new Event('input', { bubbles: true })));
  preview();
  panel.show();
}

f('name').addEventListener('input', () => {
  if (!slugTouched) f('slug').value = slugify(f('name').value);
  preview();
});
f('slug').addEventListener('input', () => {
  slugTouched = f('slug').value !== '';
  preview();
});
['parent', 'seoTitle', 'seoDesc', 'desc'].forEach((n) => f(n).addEventListener('input', preview));
$('#caPanel').addEventListener('shown.bs.offcanvas', () => f('name').focus());
$('#caNew').addEventListener('click', () => edit(null));

form.addEventListener('ombri:valid', () => {
  const id = f('id').value;
  const parent = byId(f('parent').value) || null;
  const data = {
    name: f('name').value.trim(),
    slug: f('slug').value,
    desc: f('desc').value.trim(),
    visible: f('visible').checked,
    featured: f('featured').checked,
    updated: 'Today',
  };
  let row = id ? byId(id) : null;
  if (row) {
    Object.assign(row, data);
    const was = parentOf(row);
    if (!f('parent').disabled && was !== parent) {
      (was ? was.children : ROWS).splice((was ? was.children : ROWS).indexOf(row), 1);
      (parent ? parent.children : ROWS).push(row);
    }
  } else {
    row = { id: `c${++seq}`, icon: 'folder', count: 0, children: [], ...data };
    (parent ? parent.children : ROWS).push(row);
  }
  grid.setRows(ROWS);
  drawStats();
  panel.hide();
  toast(id ? `${row.name} saved` : `${row.name} created${parent ? ` in ${parent.name}` : ''}`);
});

drawStats();
