/**
 * Create order: a product search (searchable select) adds lines; each line has its own variant, quantity
 * and Remove; custom items come from a dialog. A customer search fills the address. Postage, discount codes
 * (WINTER10, FREEPOST) and VAT feed live totals and the summary's checklist. ?from=<order id> starts from a
 * copy of that order, ?c=<customer id> with that customer. Loads after js/ombri.min.js.
 *
 * Icons used here: i-trash-2 i-minus i-plus i-x i-circle-check-big i-circle i-shopping-cart i-pen-line
 */
import { PRODUCTS, CUSTOMERS, order, customer, param, money, art, avatar, plural, ordersOf, when } from '../apps/shop.js';

const { dom, toast, enhance, shapes } = window.Ombri;
const { $, $$, html, render, icon, fmt } = dom;
const { Modal } = window.bootstrap;

const lines = [];
let who = null;
let code = '';
const CODES = { WINTER10: 'Winter sale, 10% off items', FREEPOST: 'Free postage' };

/* ---------- Pickers (built here, then switched on with Ombri.enhance) ---------- */
const live = PRODUCTS.filter((p) => p.status === 'Active');
render(
  $('#oeFind'),
  html`<label class="visually-hidden" for="oeProdQ">Add a product</label>
    <div class="combo oe-combo" data-combo>
      <input
        class="form-control combo-in"
        id="oeProdQ"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="false"
        aria-controls="oeProdList"
        autocomplete="off"
        placeholder="Search products"
      />
      <ul class="combo-list" id="oeProdList" role="listbox" aria-label="Products">
        ${live.map(
          (p) =>
            html`<li role="option" data-value="${p.id}" data-label="${p.name}">
              ${art(p, 'art-sm')}<span
                >${p.name}<small>${money(p.price)} · ${p.stock ? `${p.stock} in stock` : 'Out of stock'}</small></span
              >
            </li>`,
        )}
      </ul>
      <p class="combo-none" hidden>No product by that name.</p>
      <input type="hidden" name="product" value="" />
    </div>`,
);
function whoPicker() {
  render(
    $('#oeWho'),
    html`<label class="form-label" for="oeCustQ">Find a customer</label>
      <div class="combo" data-combo>
        <input
          class="form-control combo-in"
          id="oeCustQ"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="false"
          aria-controls="oeCustList"
          autocomplete="off"
          placeholder="Name or email"
        />
        <ul class="combo-list" id="oeCustList" role="listbox" aria-label="Customers">
          ${CUSTOMERS.map(
            (c) =>
              html`<li role="option" data-value="${c.id}" data-label="${c.name}">
                ${avatar(c, 'av-sm')}<span>${c.name}<small>${c.email}</small></span>
              </li>`,
          )}
        </ul>
        <p class="combo-none" hidden>No customer by that name. Add a new one with the link above.</p>
        <input type="hidden" name="customer" value="" />
      </div>`,
  );
  enhance($('#oeWho'));
}
enhance($('#oeFind'));
whoPicker();

/* ---------- Lines ---------- */
function add(p, v = p.variants[0], qty = 1) {
  const same = lines.find((l) => l.p === p && l.v === v);
  if (same) same.qty = Math.min(99, same.qty + qty);
  else lines.push({ p, v, qty, price: v.price });
  draw();
  toast(`${p.name} added`);
}
function draw() {
  $('#oeNone').hidden = lines.length > 0;
  render(
    $('#oeLines'),
    html`${lines.map((l, i) =>
      l.p
        ? html`<li data-i="${i}">
            ${art(l.p, 'art-lg', l.v.sw)}
            <div class="oe-l-t">
              <a href="product.html?id=${l.p.id}">${l.p.name}</a>
              <label class="visually-hidden" for="oeV${i}">Variant of ${l.p.name}</label>
              <select class="form-select form-select-sm" id="oeV${i}" data-variant>
                ${l.p.variants.map(
                  (v) =>
                    html`<option value="${v.id}" ${v === l.v ? dom.raw('selected') : ''} ${v.stock ? '' : dom.raw('disabled')}>
                      ${v.colour}${v.size === 'One size' ? '' : `, ${v.size}`}${v.stock ? '' : ' (sold out)'}
                    </option>`,
                )}
              </select>
              <small class="${l.qty > l.v.stock ? 'oe-warn' : ''}"
                >${l.v.stock ? `${l.v.stock} in stock` : 'Sold out'}${l.qty > l.v.stock ? ', fewer than ordered' : ''}</small
              >
            </div>
            <span class="oe-l-p">${money(l.price)}</span>
            <div class="stepper stepper-sm">
              <button type="button" data-q="-1" aria-label="One fewer ${l.p.name}" ${l.qty <= 1 ? dom.raw('disabled') : ''}>
                ${icon('minus')}</button
              ><output aria-label="Quantity of ${l.p.name}">${l.qty}</output
              ><button type="button" data-q="1" aria-label="One more ${l.p.name}" ${l.qty >= 99 ? dom.raw('disabled') : ''}>
                ${icon('plus')}
              </button>
            </div>
            <b class="oe-l-t2">${money(l.price * l.qty)}</b>
            <button type="button" class="btn btn-light btn-icon btn-sm" data-rm aria-label="Remove ${l.p.name}">${icon('trash-2')}</button>
          </li>`
        : html`<li data-i="${i}">
            <span class="art art-lg tone-5" aria-hidden="true"><span class="art-b"></span>${icon('pen-line', '')}</span>
            <div class="oe-l-t"><b>${l.name}</b><small>Custom item</small></div>
            <span class="oe-l-p">${money(l.price)}</span>
            <div class="stepper stepper-sm">
              <button type="button" data-q="-1" aria-label="One fewer ${l.name}" ${l.qty <= 1 ? dom.raw('disabled') : ''}>
                ${icon('minus')}</button
              ><output aria-label="Quantity of ${l.name}">${l.qty}</output
              ><button type="button" data-q="1" aria-label="One more ${l.name}">${icon('plus')}</button>
            </div>
            <b class="oe-l-t2">${money(l.price * l.qty)}</b>
            <button type="button" class="btn btn-light btn-icon btn-sm" data-rm aria-label="Remove ${l.name}">${icon('trash-2')}</button>
          </li>`,
    )}`,
  );
  totals();
}
$('#oeFind').addEventListener('change', (e) => {
  if (e.target.name !== 'product' || !e.target.value) return;
  add(PRODUCTS.find((p) => p.id === e.target.value));
  setTimeout(() => {
    $('#oeProdQ').value = '';
  });
});
$('#oeLines').addEventListener('click', (e) => {
  const li = e.target.closest('[data-i]');
  if (!li) return;
  const i = Number(li.dataset.i);
  const l = lines[i];
  const q = e.target.closest('[data-q]');
  if (q) {
    l.qty = Math.max(1, Math.min(99, l.qty + Number(q.dataset.q)));
    draw();
    const again = $(`#oeLines [data-i="${i}"] [data-q="${q.dataset.q}"]`);
    (again.disabled ? $(`#oeLines [data-i="${i}"] [data-q="${-q.dataset.q}"]`) : again).focus();
  } else if (e.target.closest('[data-rm]')) {
    lines.splice(i, 1);
    draw();
    toast(`${l.p ? l.p.name : l.name} removed`, {
      undo: () => {
        lines.splice(i, 0, l);
        draw();
      },
    });
    ($$('#oeLines [data-rm]')[Math.min(i, lines.length - 1)] || $('#oeProdQ')).focus();
  }
});
$('#oeLines').addEventListener('change', (e) => {
  if (!e.target.matches('[data-variant]')) return;
  const l = lines[Number(e.target.closest('[data-i]').dataset.i)];
  l.v = l.p.variants.find((v) => v.id === e.target.value);
  l.price = l.v.price;
  const id = e.target.id;
  draw();
  $(`#${id}`).focus();
});

// bestsellers to start from
render(
  $('#oeQuick'),
  html`${live
    .slice()
    .sort((a, b) => b.sold - a.sold)
    .slice(0, 4)
    .map(
      (p) => html`<button type="button" class="btn btn-outline-neutral btn-sm" data-quick="${p.id}">${icon('plus')}${p.name}</button>`,
    )}`,
);
$('#oeQuick').addEventListener('click', (e) => {
  const b = e.target.closest('[data-quick]');
  if (b) add(PRODUCTS.find((p) => p.id === b.dataset.quick));
  $('#oeProdQ').focus();
});

/* ---------- Custom item ---------- */
$('#oeCustomForm').addEventListener('ombri:valid', () => {
  lines.push({ p: null, name: $('#oeCiName').value.trim(), price: Number($('#oeCiPrice').value), qty: Number($('#oeCiQty').value) || 1 });
  draw();
  Modal.getOrCreateInstance($('#oeCustom')).hide();
  $('#oeCustomForm').reset();
  toast('Custom item added');
});

/* ---------- Customer ---------- */
function pickWho(c) {
  who = c;
  $('#oeCustBox').hidden = !c;
  $('#oeWho').hidden = !!c;
  $('#oeCustErr').hidden = true;
  if (!c) {
    $('#oeCustQ').value = '';
    $('#oeCustQ').focus();
    totals();
    return;
  }
  const n = ordersOf(c).length;
  render(
    $('#oeCust'),
    html`${avatar(c, 'av-lg')}
      <span class="mini-t"
        ><a href="customer.html?id=${c.id}">${c.name}</a><small>${c.email}</small
        ><small>${n ? `${plural(n, 'order')}, last ${when(c.last)}` : 'No orders yet'}</small></span
      >
      <button type="button" class="btn btn-light btn-sm" id="oeChange">Change</button>`,
  );
  shapes.apply($('#oeCust'));
  render($('#oeAddr'), html`<b>${c.name}</b>${c.street}<br />${c.city} ${c.postcode}<br />${c.country}`);
  totals();
}
$('#oeWho').addEventListener('change', (e) => {
  if (e.target.name === 'customer' && e.target.value) {
    pickWho(customer(e.target.value));
    $('#oeChange').focus();
  }
});
$('#oeCust').addEventListener('click', (e) => {
  if (e.target.closest('#oeChange')) pickWho(null);
});

/* ---------- Discount code ---------- */
function applyCode() {
  const typed = $('#oeCode').value.trim().toUpperCase();
  if (!typed) {
    code = '';
    $('#oeCodeSay').textContent = 'Try WINTER10 or FREEPOST.';
  } else if (CODES[typed]) {
    code = typed;
    $('#oeCodeSay').textContent = `${typed} applied: ${CODES[typed]}.`;
    toast(`${typed} applied`);
  } else {
    code = '';
    $('#oeCodeSay').textContent = `${typed} isn’t a code this store has.`;
  }
  $('#oeCode').classList.toggle('is-invalid', !!typed && !CODES[typed]);
  totals();
}
$('#oeCodeGo').addEventListener('click', applyCode);
$('#oeCode').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    applyCode();
  }
});

/* ---------- Totals ---------- */
const post = () => $('input[name="post"]:checked').value;
function totals() {
  const n = lines.reduce((s, l) => s + l.qty, 0);
  const sub = lines.reduce((s, l) => s + l.qty * l.price, 0);
  const off = code === 'WINTER10' ? Math.round(sub * 10) / 100 : 0;
  const method = post();
  const free = code === 'FREEPOST' || (method === 'Standard' && sub - off >= 120);
  const ship = method === 'Collect in store' || free ? 0 : method === 'Express' ? 9.95 : 4.95;
  const total = sub - off + ship;
  const vat = total - total / 1.2;
  $('#oeStdPrice').textContent = sub - off >= 120 || code === 'FREEPOST' ? 'Free' : '$4.95';
  render(
    $('#oeSums'),
    html`<div>
        <dt>Subtotal<small>${plural(n, 'item')}</small></dt>
        <dd>${money(sub)}</dd>
      </div>
      ${
        off
          ? html`<div class="is-off">
              <dt>Discount<small>WINTER10</small></dt>
              <dd>${money(-off)}</dd>
            </div>`
          : ''
      }
      <div>
        <dt>Postage<small>${method}</small></dt>
        <dd>${ship ? money(ship) : 'Free'}</dd>
      </div>
      <div>
        <dt>VAT<small>20%, included</small></dt>
        <dd>${money(vat)}</dd>
      </div>
      <div class="is-total">
        <dt>Total</dt>
        <dd>${money(total)}</dd>
      </div>`,
  );
  $('#oeN').textContent = fmt(n);
  $('#oeTot').textContent = money(total);
  const checks = [
    [lines.length > 0, lines.length ? plural(lines.length, 'product') : 'Add at least one product'],
    [!!who, who ? `For ${who.name}` : 'Choose a customer'],
    [
      !lines.some((l) => l.p && l.qty > l.v.stock),
      lines.some((l) => l.p && l.qty > l.v.stock) ? 'Some lines need more stock than there is' : 'Enough stock for every line',
    ],
  ];
  render(
    $('#oeChecks'),
    html`${checks.map(([ok, t]) => html`<li class="${ok ? 'ok' : ''}">${icon(ok ? 'circle-check-big' : 'circle')}${t}</li>`)}`,
  );
  const ready = lines.length > 0 && who;
  $('#oeBarNote').textContent = ready ? `${plural(n, 'item')} for ${who.name} · ${money(total)}` : 'Add products and a customer';
  $('#oeBar').classList.toggle('is-dirty', !ready);
}
$$('input[name="post"]').forEach((r) => r.addEventListener('change', totals));

/* ---------- Create ---------- */
$('#oeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const draft = e.submitter?.value === 'draft';
  if (!lines.length) {
    toast('Add at least one product first');
    $('#oeProdQ').focus();
    return;
  }
  if (!who && !draft) {
    $('#oeCustErr').hidden = false;
    $('#oeCustQ').focus();
    return;
  }
  const no = `#${4932 + Math.floor(Math.random() * 20)}`;
  const pay = $('input[name="pay"]:checked').value;
  toast(
    draft
      ? 'Draft saved. Nothing leaves your browser on this sample page.'
      : `Order ${no} created${pay === 'invoice' ? ` and an invoice sent to ${who.email}` : ''}. This sample page keeps nothing.`,
  );
});

/* ---------- Start from an order or a customer ---------- */
const from = order(param('from'));
const start = customer(param('c')) || (from && from.who);
if (from) {
  from.lines.forEach((l) => lines.push({ p: l.p, v: l.v, qty: l.qty, price: l.v.price }));
  $('#oeSub').textContent = `A copy of order ${from.no}. Change anything before you create it.`;
}
if (start) pickWho(start);
draw();
