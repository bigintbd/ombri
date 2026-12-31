/**
 * Shopping cart: lines drawn from the sample products, with quantities that update every total as they change,
 * remove with undo, save for later and back, a free-delivery meter, a discount code (SPRING10 takes 10% off,
 * FREESHIP makes standard delivery free), delivery choices and the summary. Suggestions from the same collections
 * sit under it, in the shared slider, and each one can be added. Nothing is saved: a reload starts again.
 */
import { PRODUCTS, product, money, art, productCard, plural } from '../apps/shop.js';

const { dom, toast, enhance, states } = window.Ombri;
const { $, $$, html, render } = dom;

const FREE_FROM = 250;
const SHIP = { standard: 6, express: 14, pickup: 0 };
const TAX = 0.2; // prices include 20% tax; the summary shows how much of the total it is
const CODES = {
  SPRING10: { label: 'SPRING10, 10% off', off: (sub) => Math.round(sub * 10) / 100 },
  FREESHIP: { label: 'FREESHIP, free standard delivery', ship: true },
};

let seq = 0;
const line = (sku, vi = 0, qty = 1) => {
  const p = product(sku);
  return { id: ++seq, p, v: p.variants[Math.min(vi, p.variants.length - 1)], qty };
};
let cart = [line('NW-1042', 0, 1), line('NW-2210', 1, 2), line('NW-1219', 0, 1), line('NW-7019', 0, 3)];
const later = [line('NW-3340', 0, 1)];
let code = null;

const each = (l) => l.v.price || l.p.price;
const subtotal = () => cart.reduce((s, l) => s + each(l) * l.qty, 0);
const count = () => cart.reduce((s, l) => s + l.qty, 0);
const ship = () => $('[name="ctShip"]:checked').value;

/* ---------- Lines ---------- */
function stockNote(l) {
  const n = l.v.stock;
  if (n === 0) return html`<span class="ct-stock is-out">Back in stock in about 2 weeks; it ships when it arrives</span>`;
  if (n < 6) return html`<span class="ct-stock is-low">Only ${n} left</span>`;
  return html`<span class="ct-stock">In stock, ships tomorrow</span>`;
}

const variantText = (l) => [l.v.colour, l.v.size === 'One size' ? '' : l.v.size].filter(Boolean).join(' · ');

function row(l, saved) {
  const max = Math.max(1, Math.min(10, l.v.stock || 10));
  return html`<li class="ct-line" data-id="${l.id}">
    <a class="ct-pic" href="product.html?id=${l.p.id}" tabindex="-1" aria-hidden="true">${art(l.p, 'art-lg', l.v.sw)}</a>
    <div class="ct-info">
      <a class="ct-name" href="product.html?id=${l.p.id}">${l.p.name}</a>
      <small>${variantText(l)}</small>
      ${saved ? html`<span class="ct-stock">${money(each(l))}</span>` : stockNote(l)}
      <div class="ct-acts">
        ${
          saved
            ? html`<button type="button" class="ct-act" data-ct="back">Move to cart</button>`
            : html`<button type="button" class="ct-act" data-ct="later">Save for later</button>`
        }
        <button type="button" class="ct-act" data-ct="remove">Remove</button>
      </div>
    </div>
    ${
      saved
        ? ''
        : html`<div class="stepper stepper-sm ct-qty" data-stepper>
              <button type="button" aria-label="One fewer ${l.p.name}">
                <svg class="ico-sm" aria-hidden="true"><use href="#i-minus"></use></svg>
              </button>
              <input type="number" min="1" max="${max}" value="${l.qty}" inputmode="numeric" aria-label="How many ${l.p.name}" />
              <button type="button" aria-label="One more ${l.p.name}">
                <svg class="ico-sm" aria-hidden="true"><use href="#i-plus"></use></svg>
              </button>
            </div>
            <div class="ct-price">
              <b class="tn" data-total>${money(each(l) * l.qty)}</b>
              <small class="tn">${l.qty > 1 ? `${money(each(l))} each` : ''}</small>
              ${l.p.compare ? html`<span class="ct-was tn">${money(l.p.compare * l.qty)}</span>` : ''}
            </div>`
    }
  </li>`;
}

function drawLines() {
  render($('#ctLines'), ...cart.map((l) => row(l, false)));
  render($('#ctLater'), ...later.map((l) => row(l, true)));
  $('#ctLaterCard').hidden = !later.length;
  const empty = !cart.length;
  $('#ctEmpty').hidden = !empty;
  $('#ctLines').hidden = empty;
  $('#ctFree').hidden = empty;
  $('#ctClear').hidden = empty;
  if (empty)
    states.empty($('#ctEmpty'), {
      scene: 'box',
      title: 'Your cart is empty',
      text: later.length ? 'Your saved items are below, ready to move back.' : 'Find something you like, and it waits here for you.',
      action: { label: 'Browse the products', run: () => (window.location.href = 'products.html') },
    });
  enhance($('#ctLines'));
  totals();
}

/* ---------- Totals ---------- */
function totals() {
  const sub = subtotal();
  const off = code && code.off ? code.off(sub) : 0;
  const after = sub - off;
  const freeStd = after >= FREE_FROM || (code && code.ship);
  const way = ship();
  const delivery = way === 'standard' && freeStd ? 0 : SHIP[way];
  const total = cart.length ? after + delivery : 0;
  const tax = total - total / (1 + TAX);

  $('#ctSub').textContent = cart.length ? `${plural(count(), 'item')}, kept for 7 days` : 'Nothing in the cart yet';
  $('#ctStdP').textContent = freeStd ? 'Free' : money(SHIP.standard);

  const left = Math.max(0, FREE_FROM - after);
  $('#ctFreeT').textContent = left > 0 ? `Add ${money(left)} more for free standard delivery` : 'Your order has free standard delivery';
  const pct = Math.min(100, Math.round((after / FREE_FROM) * 100));
  const bar = $('#ctFreeBar');
  bar.setAttribute('aria-valuenow', String(pct));
  bar.firstElementChild.style.setProperty('width', `${pct}%`);
  $('#ctFree').classList.toggle('is-done', left === 0);

  render(
    $('#ctTot'),
    html`<div>
      <dt>Subtotal</dt>
      <dd class="tn">${money(sub)}</dd>
    </div>`,
    off
      ? html`<div class="is-off">
          <dt>Discount</dt>
          <dd class="tn">${money(-off)}</dd>
        </div>`
      : '',
    html`<div>
      <dt>Delivery</dt>
      <dd class="tn">${cart.length ? (delivery ? money(delivery) : 'Free') : '—'}</dd>
    </div>`,
    html`<div class="is-total">
      <dt>Total</dt>
      <dd class="tn">${money(total)}</dd>
    </div>`,
    html`<div class="is-tax">
      <dt>Includes tax</dt>
      <dd class="tn">${money(tax)}</dd>
    </div>`,
  );
  $('#ctGo').disabled = !cart.length;
}

/* ---------- Actions on a line ---------- */
const find = (list, el) => list.find((l) => l.id === Number(el.closest('.ct-line').dataset.id));

document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-ct]');
  if (!b) return;
  const a = b.dataset.ct;
  const inCart = !!b.closest('#ctLines');
  const l = find(inCart ? cart : later, b);
  if (!l) return;
  const from = inCart ? cart : later;
  const at = from.indexOf(l);
  if (a === 'remove') {
    from.splice(at, 1);
    drawLines();
    toast(`${l.p.name} removed`, {
      undo: () => {
        (inCart ? cart : later).splice(at, 0, l);
        drawLines();
      },
    });
  } else if (a === 'later') {
    cart.splice(at, 1);
    later.unshift(l);
    drawLines();
    toast(`${l.p.name} saved for later`);
  } else if (a === 'back') {
    later.splice(at, 1);
    cart.push(l);
    drawLines();
    toast(`${l.p.name} is back in your cart`);
  }
});

// a quantity changes the line's total and every total under it, without drawing the list again
$('#ctLines').addEventListener('input', (e) => {
  if (!e.target.matches('.ct-qty input')) return;
  const l = find(cart, e.target);
  const max = Number(e.target.max);
  const n = Math.min(max, Math.max(1, Math.round(Number(e.target.value) || 1)));
  l.qty = n;
  const li = e.target.closest('.ct-line');
  $('[data-total]', li).textContent = money(each(l) * n);
  $('.ct-price small', li).textContent = n > 1 ? `${money(each(l))} each` : '';
  const was = $('.ct-was', li);
  if (was) was.textContent = money(l.p.compare * n);
  totals();
});
$('#ctLines').addEventListener('change', (e) => {
  if (e.target.matches('.ct-qty input')) e.target.value = String(find(cart, e.target).qty);
});

$('#ctClear').addEventListener('click', () => {
  const kept = cart;
  cart = [];
  drawLines();
  toast('Cart emptied', {
    undo: () => {
      cart = kept;
      drawLines();
    },
  });
});

$$('[name="ctShip"]').forEach((r) => r.addEventListener('change', totals));

/* ---------- Discount code ---------- */
$('#ctCode').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#ctCodeIn');
  const m = $('#ctCodeM');
  const value = input.value.trim().toUpperCase();
  m.classList.remove('is-ok', 'is-bad');
  input.classList.remove('is-invalid', 'is-valid');
  if (!value) {
    code = null;
    m.textContent = '';
  } else if (CODES[value]) {
    code = CODES[value];
    m.textContent = `Applied: ${code.label}`;
    m.classList.add('is-ok');
    input.classList.add('is-valid');
  } else {
    code = null;
    m.textContent = 'That code isn’t valid. Check the spelling, or try SPRING10.';
    m.classList.add('is-bad');
    input.classList.add('is-invalid');
  }
  input.setAttribute('aria-invalid', String(input.classList.contains('is-invalid')));
  totals();
});

$('#ctGo').addEventListener('click', () => toast('This is a sample: connect Check out to your own payment page'));

/* ---------- Suggestions ---------- */
const inCartSkus = new Set([...cart, ...later].map((l) => l.p.id));
const cats = new Set(cart.map((l) => l.p.cat));
const recs = PRODUCTS.filter((p) => p.status === 'Active' && p.stock > 0 && !inCartSkus.has(p.id))
  .sort((a, b) => Number(cats.has(b.cat)) - Number(cats.has(a.cat)))
  .slice(0, 8);
render(
  $('#ctRecs'),
  html`<section class="slider slider-4" data-slider aria-label="Suggested products">
    <ul class="slider-track list-unstyled mb-0">
      ${recs.map((p) =>
        productCard(
          p,
          html`<button type="button" class="btn btn-soft-accent btn-sm ct-add" data-add="${p.id}" aria-label="Add ${p.name} to the cart">
            <svg class="ico-sm" aria-hidden="true"><use href="#i-plus"></use></svg>Add
          </button>`,
        ),
      )}
    </ul>
  </section>`,
);
$$('#ctRecs .pcard').forEach((li) => li.classList.add('slider-item'));
enhance($('#ctRecs'));
$('#ctRecs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-add]');
  if (!b) return;
  const have = cart.find((l) => l.p.id === b.dataset.add);
  if (have) have.qty = Math.min(10, have.qty + 1);
  else cart.push(line(b.dataset.add));
  drawLines();
  toast(`${product(b.dataset.add).name} added to your cart`);
});

drawLines();
