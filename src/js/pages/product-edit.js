/**
 * Add or edit a product. With ?id= the form opens filled in with that product; without it, empty.
 * Live parts: margin and profit, total stock, the variant table built from the options (every mix of their
 * values, each with its own price, stock and SKU), the search preview, the store preview card, and the save
 * bar, which says when something has changed. The form is checked by components/forms.js (data-validate),
 * which fires ombri:valid when it passes. Loads after js/ombri.min.js.
 *
 * Icons used here: i-star i-arrow-left i-arrow-right i-trash-2 i-image
 */
import { product, param, money, art, productCard } from '../apps/shop.js';
import { setTags, setCombo } from '../apps/ui.js';

const { dom, toast } = window.Ombri;
const { $, $$, html, render, icon, fmt } = dom;
const { Modal } = window.bootstrap;

const form = $('#peForm');
// product-edit.html?from=NW-1170 starts a new draft from a copy of that product
const copyOf = param('id') ? null : product(param('from'));
const p = product(param('id')) || copyOf;
const f = (name) => form.elements.namedItem(name);
const num = (name) => Number(f(name).value) || 0;
const slugify = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

/* ---------- Edit mode ---------- */
let pics = [];
if (p) {
  document.title = `Edit ${p.name} · Ombri`;
  $('#peTitle').textContent = `Edit ${p.name}`;
  $('#peSub').textContent = `${p.cat} by ${p.vendor} · last saved Dec 18 by Alex Morgan`;
  const crumb = $('.crumbs [aria-current="page"]');
  if (crumb) crumb.textContent = 'Edit';
  $('#peView').hidden = false;
  $('#peView').href = `product.html?id=${p.id}`;
  f('name').value = p.name;
  render(
    $('#peDesc'),
    html`<p>${p.name} by ${p.vendor}, checked by hand before it leaves the workshop.</p>
      <ul>
        <li>Made in small batches</li>
        <li>Natural materials</li>
        <li>Two-year guarantee</li>
      </ul>`,
  );
  $('#peDesc').dispatchEvent(new Event('input', { bubbles: true }));
  f('price').value = p.price.toFixed(2);
  if (p.compare) f('compare').value = p.compare.toFixed(2);
  f('cost').value = p.cost.toFixed(2);
  f('sku').value = p.sku;
  f('barcode').value = p.barcode;
  const a = Math.round(p.stock * 0.6);
  const b = Math.round((p.stock - a) * 0.7);
  f('q1').value = a;
  f('q2').value = b;
  f('q3').value = p.stock - a - b;
  f('weight').value = p.weight;
  f('cat').value = p.cat;
  setCombo($('#peVendor'), p.vendor);
  setTags($('#peTagIn').closest('[data-tags]'), p.tags);
  setTags(
    $('#peOpt0V').closest('[data-tags]'),
    p.colours.map(([c]) => c),
  );
  if (p.sizes.length > 1) setTags($('#peOpt1V').closest('[data-tags]'), p.sizes);
  else hideOpt(1);
  const st = p.status === 'Archived' ? 'Draft' : p.status;
  form.querySelector(`input[name="status"][value="${st}"]`).checked = true;
  f('seoTitle').value = `${p.name} · Northwind Home`;
  pics = p.colours.map(([c, , sw]) => ({ name: `${p.name}, ${c.toLowerCase()}`, sw }));
  pics.push({ name: `${p.name}, close up`, sw: p.colours[0][2] });
}

if (copyOf) {
  document.title = 'New product · Ombri';
  $('#peTitle').textContent = `Copy of ${copyOf.name}`;
  $('#peSub').textContent = 'A new draft with the same details, prices and options. Change what differs, then save.';
  const crumb = $('.crumbs [aria-current="page"]');
  if (crumb) crumb.textContent = 'Duplicate';
  $('#peView').hidden = true;
  f('name').value = `${copyOf.name} (copy)`;
  f('sku').value = `${copyOf.sku}-2`;
  f('barcode').value = '';
  ['q1', 'q2', 'q3'].forEach((n) => (f(n).value = 0));
  form.querySelector('input[name="status"][value="Draft"]').checked = true;
}

/* ---------- Pictures ---------- */
function drawPics() {
  $('#pePicN').textContent = `${pics.length} ${pics.length === 1 ? 'picture' : 'pictures'}`;
  const cat = f('cat').value || 'Home';
  render(
    $('#pePics'),
    html`${pics.map(
      (x, i) =>
        html`<li class="pe-pic">
          ${art({ cat, i }, 'art-xl', x.sw)}
          ${i === 0 ? html`<span class="badge text-bg-accent pe-pic-main">${icon('star')}Main</span>` : ''}
          <span class="pe-pic-acts">
            <button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-pic="back"
              data-i="${i}"
              aria-label="Move ${x.name} earlier"
              ${i === 0 ? dom.raw('disabled') : ''}
            >
              ${icon('arrow-left')}</button
            ><button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-pic="on"
              data-i="${i}"
              aria-label="Move ${x.name} later"
              ${i === pics.length - 1 ? dom.raw('disabled') : ''}
            >
              ${icon('arrow-right')}</button
            ><button type="button" class="btn btn-light btn-icon btn-sm" data-pic="x" data-i="${i}" aria-label="Remove ${x.name}">
              ${icon('trash-2')}
            </button>
          </span>
        </li>`,
    )}`,
  );
  $('#pePics').hidden = !pics.length;
}
$('#pePics').addEventListener('click', (e) => {
  const b = e.target.closest('[data-pic]');
  if (!b) return;
  const i = Number(b.dataset.i);
  const [x] = pics.splice(i, 1);
  if (b.dataset.pic === 'x') {
    drawPics();
    dirty();
    toast(`${x.name} removed`, {
      undo: () => {
        pics.splice(i, 0, x);
        drawPics();
      },
    });
    ($$('#pePics [data-pic="x"]')[Math.min(i, pics.length - 1)] || $('#pePicIn')).focus();
    return;
  }
  const to = b.dataset.pic === 'back' ? i - 1 : i + 1;
  pics.splice(to, 0, x);
  drawPics();
  dirty();
  const same = $(`#pePics [data-pic="${b.dataset.pic}"][data-i="${to}"]`);
  (same && !same.disabled ? same : $(`#pePics [data-pic="x"][data-i="${to}"]`))?.focus();
});

/* ---------- Pricing ---------- */
function pricing() {
  const price = num('price');
  const compare = num('compare');
  const cost = num('cost');
  f('compare').setCustomValidity(compare && compare <= price ? 'It has to be higher than the price' : '');
  $('#peMargin').textContent = price && cost ? `${Math.round(((price - cost) / price) * 100)}%` : '–';
  $('#peProfit').textContent = price && cost ? money(price - cost) : '–';
  $('#peOff').textContent = compare > price && price ? `${Math.round((1 - price / compare) * 100)}% off` : 'None';
  const rate = $('#peTax').checked ? Number(f('taxClass').value) : 0;
  $('#peVat').textContent = price ? money(price * (1 + rate / 100)) : '–';
  $('#peVat').previousElementSibling.textContent = rate ? `Price with ${rate}% VAT` : 'Price, no VAT';
  $('#peMargin').classList.toggle('is-low', price && cost && (price - cost) / price < 0.3);
}

/* ---------- Inventory and shipping ---------- */
function stock() {
  $('#peTotal').textContent = fmt(num('q1') + num('q2') + num('q3'));
  const track = $('#peTrack').checked;
  $('#peLocs').hidden = !track;
  $('#peShipBody').hidden = !$('#pePhysical').checked;
}

/* ---------- Variants ---------- */
const edits = new Map(); // a variant's own price, stock and SKU, kept when the options change
function hideOpt(i) {
  const row = $(`.pe-opt[data-opt="${i}"]`);
  setTags($('[data-tags]', row), []);
  row.hidden = true;
}
function options() {
  return $$('.pe-opt:not([hidden])')
    .map((row) => ({
      name: $('.pe-opt-n input', row).value.trim() || 'Option',
      values: ($('input[type="hidden"]', row).value || '').split(',').filter(Boolean),
    }))
    .filter((o) => o.values.length);
}
function variants() {
  const opts = options();
  const combos = opts.reduce((all, o) => all.flatMap((a) => o.values.map((v) => [...a, v])), [[]]).filter((c) => c.length);
  $('#peOptAdd').hidden = $$('.pe-opt[hidden]').length === 0;
  const base = num('price');
  const sku = f('sku').value || 'NW-NEW';
  const total = num('q1') + num('q2') + num('q3');
  const each = combos.length ? Math.floor(total / combos.length) : 0;
  render(
    $('#peVars'),
    combos.length
      ? html`${combos.slice(0, 60).map((c, i) => {
          const key = c.join(' / ');
          const e = edits.get(key) || {};
          const code = `${sku}-${c.map((v) => v.slice(0, 2).toUpperCase()).join('-')}`;
          return html`<tr data-key="${key}">
            <th scope="row">
              <span class="pe-vname"
                >${c.map((v, k) => html`<span class="badge badge-soft-neutral" title="${opts[k].name}">${v}</span>`)}</span
              >
            </th>
            <td>
              <div class="input-group input-group-sm pe-vprice">
                <span class="input-group-text">$</span
                ><input
                  type="number"
                  class="form-control"
                  data-k="price"
                  min="0"
                  step="0.01"
                  value="${e.price ?? (base ? base.toFixed(2) : '')}"
                  aria-label="Price of ${key}"
                />
              </div>
            </td>
            <td>
              <input
                type="number"
                class="form-control form-control-sm pe-vstock"
                data-k="stock"
                min="0"
                value="${e.stock ?? each}"
                aria-label="Stock of ${key}"
              />
            </td>
            <td>
              <input
                type="text"
                class="form-control form-control-sm mono"
                data-k="sku"
                value="${e.sku ?? code}"
                aria-label="SKU of ${key}"
              />
            </td>
          </tr>`;
        })}`
      : html`<tr>
          <td colspan="4" class="text-body-secondary">No options yet, so this product is sold as one item.</td>
        </tr>`,
  );
  $('#peVarSay').textContent = combos.length
    ? `${combos.length} ${combos.length === 1 ? 'variant' : 'variants'} from ${opts.map((o) => `${o.values.length} ${o.name.toLowerCase()}`).join(' × ')}${
        combos.length > 60 ? '. The first 60 are shown.' : ''
      }`
    : '';
}
$('#peVars').addEventListener('input', (e) => {
  const row = e.target.closest('[data-key]');
  if (!row) return;
  edits.set(row.dataset.key, { ...(edits.get(row.dataset.key) || {}), [e.target.dataset.k]: e.target.value });
});
$('#peOptAdd').addEventListener('click', () => {
  const row = $('.pe-opt[hidden]');
  if (!row) return;
  row.hidden = false;
  $('.pe-opt-n input', row).focus();
  variants();
});
$('#peOpts').addEventListener('click', (e) => {
  const x = e.target.closest('[data-opt-x]');
  if (!x) return;
  const row = x.closest('.pe-opt');
  const name = $('.pe-opt-n input', row).value || 'Option';
  hideOpt(x.dataset.optX);
  variants();
  dirty();
  toast(`${name} removed`);
  $('#peOptAdd').focus();
});

/* ---------- Search preview and store preview ---------- */
function seo() {
  const name = f('name').value.trim();
  const text = $('#peDesc').innerText.replace(/\s+/g, ' ').trim();
  f('seoTitle').placeholder = name ? `${name} · Northwind Home` : 'Page title';
  f('seoDesc').placeholder = text.slice(0, 160) || 'A short summary for search results';
  f('slug').placeholder = slugify(name) || 'new-product';
  $('#peSeoT').textContent = f('seoTitle').value || (name ? `${name} · Northwind Home` : 'New product');
  $('#peSeoD').textContent = f('seoDesc').value || text.slice(0, 160) || 'Add a description to see how it reads in search results.';
  $('#peSeoSlug').textContent = f('slug').value || slugify(name) || 'new-product';
}
function preview() {
  const cat = f('cat').value || 'Home';
  const tags = (f('tags').value || '').split(',').filter(Boolean);
  const status = form.querySelector('input[name="status"]:checked').value;
  const item = {
    id: p ? p.id : 'new',
    name: f('name').value.trim() || 'New product',
    cat,
    vendor: f('vendor').value || 'No maker yet',
    price: num('price'),
    compare: num('compare') > num('price') ? num('compare') : 0,
    rating: p ? p.rating : 0,
    reviews: p ? p.reviews : 0,
    stock: num('q1') + num('q2') + num('q3'),
    tags,
    status: status === 'Scheduled' ? 'Draft' : status,
    i: p ? p.i : 0,
  };
  render($('#pePrev'), productCard(item));
  $('#pePrev .pcard-t').setAttribute('tabindex', '-1');
  $('#pePrev .pcard-t').setAttribute('aria-disabled', 'true');
  $('#pePrev .pcard-t').removeAttribute('href');
  $('#peWhen').hidden = status !== 'Scheduled';
  drawPics();
}

/* ---------- Changes and saving ---------- */
let changed = false;
const bar = $('#peBar');
function dirty() {
  if (changed) return;
  changed = true;
  bar.classList.add('is-dirty');
  $('#peBarNote').textContent = 'Unsaved changes';
}
function refresh() {
  pricing();
  stock();
  variants();
  seo();
  preview();
}
form.addEventListener('input', (e) => {
  if (e.target.closest('#peVars')) {
    dirty();
    return;
  }
  dirty();
  refresh();
});
form.addEventListener('change', () => {
  dirty();
  refresh();
});
// the stepper buttons change a value without an input event from the person
form.addEventListener('click', (e) => {
  if (e.target.closest('.stepper button'))
    setTimeout(() => {
      dirty();
      refresh();
    });
});
window.addEventListener('beforeunload', (e) => {
  if (changed) e.preventDefault();
});
$('#peDiscard').addEventListener('click', () => {
  if (!changed) {
    toast('Nothing to discard');
    return;
  }
  Modal.getOrCreateInstance($('#peLeave')).show();
});
$('#peDiscardGo').addEventListener('click', () => {
  changed = false;
  window.location.reload();
});
form.addEventListener('ombri:valid', (e) => {
  const draft = e.detail.submitter?.value === 'draft';
  if (draft) form.querySelector('input[name="status"][value="Draft"]').checked = true;
  const name = f('name').value.trim();
  changed = false;
  bar.classList.remove('is-dirty');
  const now = new Date();
  $('#peBarNote').textContent = `Saved at ${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
  if (!p) $('#peTitle').textContent = `Edit ${name}`;
  preview();
  toast(draft ? `${name} saved as a draft` : `${name} saved. Nothing leaves your browser on this sample page.`);
});

drawPics();
refresh();
// filling the form in edit mode is not a change
changed = false;
bar.classList.remove('is-dirty');
$('#peBarNote').textContent = p ? 'All changes saved' : 'No changes yet';
