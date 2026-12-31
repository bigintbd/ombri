/**
 * Order page: shows the order named by ?id= (the newest when there is none; ?refund=1 opens the refund
 * dialog). The main button follows the order: Mark as paid, Fulfil items, Mark delivered or Mark collected.
 * Fulfil and refund dialogs work out what is left; every change lands on the timeline. Notes post to the
 * timeline too. Loads after js/ombri.min.js.
 *
 * Icons used here: i-check i-copy i-mail i-phone i-map-pin i-shield-check i-shield-alert i-circle-check-big
 * i-circle-x i-package-check i-truck i-credit-card i-receipt-text i-message-square i-house i-minus i-plus
 * i-store i-rotate-ccw i-ban
 */
import { ORDERS, order, param, money, when, time, art, avatar, payTag, shipTag, plural, TODAY } from '../apps/shop.js';
import { printSheets } from '../apps/print.js';
import { slip } from '../apps/slip.js';
import { crumb } from '../apps/ui.js';

const { dom, toast, viz: V, shapes } = window.Ombri;
const { $, $$, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const o = order(param('id')) || ORDERS[0];
const c = o.who;
$('#orContactEdit').href = `customer-edit.html?id=${c.id}`;
const at = (d, add = 0) => new Date(d.getTime() + add * 3600000);
const stamp = (d) => `${when(d)}, ${time(d)}`;

/* ---------- The story so far ---------- */
const events = [];
const ev = (d, title, text, ic, who = '') => events.push({ d, title, text, ic, who });
function story() {
  events.length = 0;
  ev(o.date, 'Order placed', `${plural(o.items, 'item')} through the ${o.channel.toLowerCase()}`, 'receipt-text', c.name);
  ev(at(o.date, 0.01), 'Confirmation email sent', `To ${c.email}`, 'mail');
  if (o.pay !== 'Pending') ev(at(o.date, 0.02), 'Payment taken', `${money(o.total)} on ${o.card}`, 'credit-card');
  if (o.note) ev(at(o.date, 0.03), 'Customer left a note', o.note, 'message-square', c.name);
  if (['Packed', 'Shipped', 'Ready for pickup', 'Delivered', 'Returned'].includes(o.ship))
    ev(at(o.date, 20), 'Packed', 'At Leeds warehouse by Tom Okafor', 'package-check', 'Tom Okafor');
  if (['Shipped', 'Delivered', 'Returned'].includes(o.ship))
    ev(at(o.date, 30), 'Shipped', `${o.carrier}, tracking ${o.tracking}`, 'truck', 'Tom Okafor');
  if (o.ship === 'Ready for pickup') ev(at(o.date, 30), 'Ready to collect', 'Customer told by email and text', 'store');
  if (['Delivered', 'Returned'].includes(o.ship)) ev(at(o.date, 76), 'Delivered', `Signed for by ${c.first}`, 'house');
  if (o.ship === 'Returned') ev(at(o.date, 150), 'Returned', 'Back at the warehouse and checked', 'rotate-ccw');
  if (o.pay === 'Partly refunded')
    ev(at(o.date, 100), 'Partly refunded', `${money(o.refunded)} back to ${o.card}`, 'rotate-ccw', 'Alex Morgan');
  if (o.pay === 'Refunded') ev(at(o.date, 3), 'Refunded', `${money(o.total)} back to ${o.card}`, 'rotate-ccw', 'Alex Morgan');
  if (o.ship === 'Cancelled') ev(at(o.date, 2), 'Cancelled', 'At the customer’s request', 'ban', 'Alex Morgan');
}
story();
const notes = [];

/* ---------- Header ---------- */
document.title = `Order ${o.no} · Ombri`;
crumb(o.no);
$('#orTitle').textContent = `Order ${o.no}`;
$('#orSub').textContent = `${when(o.date, true)} at ${time(o.date)} · ${o.channel}`;
$('#orLink').textContent = `https://northwind.store/track/${o.id}`;
$('#orAgain').href = `order-edit.html?from=${o.id}`;

const NEXT = {
  Pending: ['Mark as paid', 'credit-card'],
  Unfulfilled: ['Fulfil items', 'package-check'],
  Packed: ['Fulfil items', 'package-check'],
  Shipped: ['Mark delivered', 'house'],
  'Ready for pickup': ['Mark collected', 'store'],
};
function head() {
  render($('#orTags'), html`${payTag(o.pay)}${shipTag(o.ship)}`);
  const key = o.pay === 'Pending' ? 'Pending' : o.ship;
  const next = NEXT[key];
  $('#orNext').hidden = !next || o.pay === 'Refunded';
  if (next) {
    $('#orNextT').textContent = next[0];
    $('#orNext use').setAttribute('href', `#i-${next[1]}`);
  }
  const refundable = o.total - o.refunded > 0 && o.pay !== 'Pending' && o.pay !== 'Refunded';
  $('#orRefundBtn').hidden = !refundable;
  $('#orCancelBtn').closest('li').hidden = !['Unfulfilled', 'Packed'].includes(o.ship) || o.pay === 'Refunded';
}

/* ---------- Progress ---------- */
function steps() {
  const cancelled = o.ship === 'Cancelled' || o.pay === 'Refunded';
  const rank =
    { Unfulfilled: 1, Packed: 2, Shipped: 3, 'Ready for pickup': 3, Delivered: 4, Returned: 4, Cancelled: 0 }[o.ship] +
    (o.pay === 'Pending' ? -1 : 0);
  const pickup = o.method === 'Collect in store';
  const list = [
    ['Placed', stamp(o.date)],
    ['Paid', o.pay === 'Pending' ? 'Waiting' : stamp(at(o.date, 0.02))],
    ['Packed', rank >= 2 ? stamp(at(o.date, 20)) : 'Next'],
    [pickup ? 'Ready to collect' : 'Shipped', rank >= 3 ? stamp(at(o.date, 30)) : pickup ? 'In about a day' : 'Due in 1 to 2 days'],
    [pickup ? 'Collected' : 'Delivered', rank >= 4 ? stamp(at(o.date, 76)) : `Expected ${when(at(o.date, 96))}`],
  ];
  render(
    $('#orSteps'),
    cancelled
      ? html`<li class="is-done">Placed<small>${stamp(o.date)}</small></li>
          <li class="is-now or-stop" aria-current="step">
            ${o.ship === 'Cancelled' ? 'Cancelled' : 'Refunded'}<small>${stamp(at(o.date, 3))}</small>
          </li>`
      : html`${list.map(([t, s], i) =>
          i <= rank
            ? i === rank && rank < 4
              ? html`<li class="is-now" aria-current="step">${t}<small>${s}</small></li>`
              : html`<li class="is-done">${t}<small>${s}</small></li>`
            : html`<li>${t}<small>${s}</small></li>`,
        )}`,
  );
}

/* ---------- Items ---------- */
function items() {
  $('#orItemsSub').textContent = `${plural(o.items, 'item')} · ${o.method}`;
  render($('#orShipTag'), shipTag(o.ship));
  render(
    $('#orLines'),
    html`${o.lines.map(
      (l) =>
        html`<li>
          ${art(l.p, 'art-lg', l.v.sw)}
          <span class="mini-t"
            ><a href="product.html?id=${l.p.id}">${l.p.name}</a
            ><small>${l.v.colour}${l.v.size === 'One size' ? '' : ` · ${l.v.size}`} · SKU ${l.v.sku}</small>${
              l.back ? html`<small class="or-back">${icon('rotate-ccw')}${plural(l.back, 'item')} refunded</small>` : ''
            }</span
          >
          <span class="or-q">${money(l.price)} × ${l.qty}</span>
          <b class="or-lt">${money(l.price * l.qty)}</b>
        </li>`,
    )}`,
  );
  render(
    $('#orItemsF'),
    ['Unfulfilled', 'Packed'].includes(o.ship) && o.pay !== 'Pending' && o.pay !== 'Refunded'
      ? html`<span>${icon('truck')}Ships from Leeds warehouse</span
          ><button type="button" class="btn btn-accent btn-sm" data-open="fulfil">Fulfil items</button>`
      : o.ship === 'Shipped'
        ? html`<span>${icon('truck')}${o.carrier} · <span class="mono">${o.tracking}</span></span
            ><button type="button" class="btn btn-outline-neutral btn-sm" data-copy-text="${o.tracking}">
              ${icon('copy')}Copy tracking
            </button>`
        : o.pay === 'Pending'
          ? html`<span>${icon('clock-3')}Ships once the payment arrives</span>`
          : html`<span>${icon('circle-check-big')}${o.ship === 'Delivered' ? `Delivered ${when(at(o.date, 76))}` : o.ship}</span>`,
  );
}

/* ---------- Payment ---------- */
function payment() {
  render($('#orPayTag'), payTag(o.pay));
  $('#orPaySub').textContent = o.pay === 'Pending' ? 'Waiting for the bank transfer' : `Paid with ${o.card}`;
  const net = o.total - o.refunded;
  render(
    $('#orSums'),
    html`<div>
        <dt>Subtotal<small>${plural(o.items, 'item')}</small></dt>
        <dd>${money(o.subtotal)}</dd>
      </div>
      ${
        o.discount
          ? html`<div class="is-off">
              <dt>Discount<small>${o.code}</small></dt>
              <dd>${money(-o.discount)}</dd>
            </div>`
          : ''
      }
      <div>
        <dt>Postage<small>${o.method}</small></dt>
        <dd>${o.shipping ? money(o.shipping) : 'Free'}</dd>
      </div>
      <div>
        <dt>VAT<small>20%, included</small></dt>
        <dd>${money(o.tax)}</dd>
      </div>
      <div class="is-total">
        <dt>Total</dt>
        <dd>${money(o.total)}</dd>
      </div>
      <div>
        <dt>${o.pay === 'Pending' ? 'Still to pay' : 'Paid by the customer'}</dt>
        <dd>${money(o.total)}</dd>
      </div>
      ${
        o.refunded
          ? html`<div>
                <dt>Refunded</dt>
                <dd>${money(-o.refunded)}</dd>
              </div>
              <div>
                <dt>Kept</dt>
                <dd>${money(net)}</dd>
              </div>`
          : ''
      }`,
  );
  const brand = o.card.split(' ')[0];
  render(
    $('#orCard'),
    html`<span class="or-brand or-brand-${brand.toLowerCase()}">${brand}</span
      ><span
        ><b>${o.card}${o.card.includes('Pay') || o.card.includes(' ') ? '' : ` •••• ${o.last4}`}</b
        ><small>${o.pay === 'Pending' ? 'Not charged yet' : `Charged ${stamp(at(o.date, 0.02))}`}</small></span
      >`,
  );
  render(
    $('#orPayKv'),
    html`<dt>Processing fee</dt>
      <dd>${money(o.total * 0.014 + 0.2)}</dd>
      <dt>Payout</dt>
      <dd>${o.pay === 'Pending' ? 'After payment' : `Dec ${Math.min(31, o.date.getDate() + 2)}`}</dd>
      <dt>Gateway</dt>
      <dd>Stripe</dd>`,
  );
}

/* ---------- Timeline ---------- */
function timeline() {
  const all = [...events, ...notes].sort((a, b) => b.d - a.d);
  render(
    $('#orTl'),
    html`${all.map(
      (e, i) =>
        html`<li class="${i === 0 ? 'now' : ''}${e.note ? ' or-tl-note' : ''}">
          <span class="tl-t">${when(e.d)}<br />${time(e.d)}</span><span class="tl-d" aria-hidden="true"></span
          ><span>
            <b>${e.note ? '' : icon(e.ic)} ${e.title}</b
            >${e.note ? html`<p>${e.text}</p>` : html`<small>${e.text}</small>`}${e.who ? html`<small class="or-who">${e.who}</small>` : ''}
          </span>
        </li>`,
    )}`,
  );
}
$('#orNoteForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const box = $('#orNote');
  const text = box.value.trim();
  if (!text) {
    box.focus();
    return;
  }
  notes.push({
    d: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate(), 16, 40 + notes.length),
    title: 'Alex Morgan',
    text,
    note: true,
  });
  box.value = '';
  box.dispatchEvent(new Event('input'));
  timeline();
  toast('Note added to the timeline');
});

/* ---------- Side: customer, delivery, risk ---------- */
function side() {
  const n = ORDERS.filter((x) => x.who === c).length;
  render(
    $('#orCust'),
    html`${avatar(c, 'av-lg')}
      <span class="mini-t"
        ><a href="customer.html?id=${c.id}">${c.name}</a
        ><small>${n === 1 ? 'First order' : `${n} orders`} · customer since ${when(c.since, true)}</small></span
      >`,
  );
  shapes.apply($('#orCust'));
  render(
    $('#orContact'),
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
  render($('#orShipTo'), html`<b>${c.name}</b>${c.street}<br />${c.city} ${c.postcode}<br />${c.country}`);
  $('#orDelSub').textContent = o.method === 'Collect in store' ? 'Collect in store, Leeds' : `${o.method}, ${o.carrier}`;
  render(
    $('#orParcel'),
    o.method === 'Collect in store'
      ? html`<p class="or-pc">
          ${icon('store')}<span><b>Northwind Leeds</b><small>4 Mill Lane, open 9 to 6. Bring the order number.</small></span>
        </p>`
      : html`<p class="or-pc">
            ${icon('truck')}<span
              ><b class="mono">${['Shipped', 'Delivered', 'Returned'].includes(o.ship) ? o.tracking : 'No tracking yet'}</b
              ><small
                >${
                  o.ship === 'Delivered'
                    ? `Delivered ${stamp(at(o.date, 76))}`
                    : o.ship === 'Shipped'
                      ? `Expected ${when(at(o.date, 96))}`
                      : 'Added when the parcel ships'
                }</small
              ></span
            >
          </p>
          <dl class="dlist or-pc-kv">
            <dt>Weight</dt>
            <dd>${o.lines.reduce((s, l) => s + l.p.weight * l.qty, 0).toFixed(1)} kg</dd>
            <dt>Label</dt>
            <dd>${o.shipping ? money(o.shipping) : 'Free to the customer'}</dd>
          </dl>`,
  );
  $('#orBillTo').textContent = o.i % 4 === 1 ? `${c.name}, 9 Park Row, ${c.city}` : 'Same as the shipping address';
  $('#orCustNote').textContent = o.note || 'No note';
  const score = { Low: 12 + (o.i % 9), Medium: 54, High: 81 }[o.risk];
  V.gauge($('#orGauge'), {
    label: `Fraud risk ${score} out of 100`,
    value: score,
    min: 0,
    max: 100,
    caption: `${o.risk} risk`,
    bands: [
      { to: 40, color: '--good' },
      { to: 70, color: '--warn' },
      { to: 100, color: '--bad' },
    ],
  });
  const checks = [
    ['Card security code matched', true],
    ['Billing address matches the card', o.risk === 'Low'],
    [`Paid from ${c.country}`, true],
    ['Email address seen before', o.risk !== 'High'],
    ['Delivery address is not a parcel locker', true],
  ];
  render(
    $('#orChecks'),
    html`${checks.map(([t, ok]) => html`<li class="${ok ? 'ok' : 'no'}">${icon(ok ? 'shield-check' : 'shield-alert')}${t}<span class="visually-hidden">${ok ? ', passed' : ', not passed'}</span></li>`)}`,
  );
}

/* ---------- Fulfil ---------- */
function fulfilDialog() {
  $('#orTracking').value = '';
  $('#orFulfilForm').classList.remove('was-validated');
  $('#orCarrier').value = o.carrier;
  render(
    $('#orPick'),
    html`${o.lines.map(
      (l, i) =>
        html`<li>
          <input class="form-check-input" type="checkbox" id="orPk${i}" checked />
          <label for="orPk${i}"
            >${art(l.p, 'art-sm', l.v.sw)}<span class="mini-t"
              ><b>${l.p.name}</b><small>${l.v.colour} · ${l.qty} × ${money(l.price)}</small></span
            ></label
          >
        </li>`,
    )}`,
  );
  Modal.getOrCreateInstance($('#orFulfil')).show();
}
$('#orFulfilForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  if (!f.checkValidity()) {
    f.classList.add('was-validated');
    $('#orTracking').focus();
    return;
  }
  const picked = $$('#orPick input:checked').length;
  if (!picked) {
    toast('Tick at least one item for this parcel');
    return;
  }
  const before = [o.ship, o.carrier, o.tracking];
  o.carrier = $('#orCarrier').value;
  o.tracking = $('#orTracking').value.toUpperCase();
  o.ship = o.method === 'Collect in store' ? 'Ready for pickup' : 'Shipped';
  story();
  paint();
  Modal.getOrCreateInstance($('#orFulfil')).hide();
  toast(`${o.no} shipped${$('#orNotify').checked ? ` and ${c.first} told` : ''}`, {
    undo: () => {
      [o.ship, o.carrier, o.tracking] = before;
      story();
      paint();
    },
  });
});

/* ---------- Main button ---------- */
function step(to, say) {
  const before = [o.ship, o.pay];
  if (to === 'Paid') o.pay = 'Paid';
  else o.ship = to;
  story();
  paint();
  toast(say, {
    undo: () => {
      [o.ship, o.pay] = before;
      story();
      paint();
    },
  });
}
$('#orNext').addEventListener('click', () => {
  if (o.pay === 'Pending') step('Paid', `${o.no} marked as paid`);
  else if (o.ship === 'Unfulfilled' || o.ship === 'Packed') fulfilDialog();
  else if (o.ship === 'Shipped') step('Delivered', `${o.no} marked as delivered`);
  else if (o.ship === 'Ready for pickup') step('Delivered', `${o.no} collected`);
});
document.addEventListener('click', (e) => {
  if (e.target.closest('[data-open="fulfil"]')) fulfilDialog();
});

/* ---------- Refund ---------- */
const take = o.lines.map(() => 0);
function refundDialog() {
  take.fill(0);
  $('#orRfShip').checked = false;
  $('#orRfTo').textContent = o.card;
  drawRefund();
}
function drawRefund() {
  render(
    $('#orRf'),
    html`${o.lines.map((l, i) => {
      const max = l.qty - (l.back || 0);
      return html`<li>
        ${art(l.p, 'art-sm', l.v.sw)}
        <span class="mini-t"
          ><b>${l.p.name}</b><small>${l.v.colour} · ${money(l.price)} each · ${max} of ${l.qty} can be refunded</small></span
        >
        <div class="stepper stepper-sm" data-line="${i}">
          <button type="button" data-d="-1" aria-label="One fewer ${l.p.name}" ${take[i] <= 0 ? dom.raw('disabled') : ''}>
            ${icon('minus')}</button
          ><output aria-live="polite" aria-label="${l.p.name} to refund">${take[i]}</output
          ><button type="button" data-d="1" aria-label="One more ${l.p.name}" ${take[i] >= max ? dom.raw('disabled') : ''}>
            ${icon('plus')}
          </button>
        </div>
      </li>`;
    })}`,
  );
  sums();
}
function sums() {
  const itemsBack = o.lines.reduce((s, l, i) => s + take[i] * l.price, 0);
  const post = $('#orRfShip').checked ? o.shipping : 0;
  const left = o.total - o.refunded;
  const total = Math.min(left, itemsBack + post);
  $('#orRfItems').textContent = money(itemsBack);
  $('#orRfPost').textContent = money(post);
  $('#orRfTotal').textContent = money(total);
  $('#orRfGo').textContent = `Refund ${money(total)}`;
  $('#orRfGo').disabled = total <= 0;
  $('#orRfLeft').textContent = `${money(left)} can still be refunded`;
  return total;
}
$('#orRf').addEventListener('click', (e) => {
  const b = e.target.closest('[data-d]');
  if (!b) return;
  const i = Number(b.closest('[data-line]').dataset.line);
  const max = o.lines[i].qty - (o.lines[i].back || 0);
  take[i] = Math.max(0, Math.min(max, take[i] + Number(b.dataset.d)));
  drawRefund();
  const again = $(`#orRf [data-line="${i}"] [data-d="${b.dataset.d}"]`);
  (again.disabled ? $(`#orRf [data-line="${i}"] [data-d="${-b.dataset.d}"]`) : again).focus();
});
$('#orRfShip').addEventListener('change', sums);
$('#orRefund').addEventListener('show.bs.modal', refundDialog);
$('#orRefundForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const amount = sums();
  if (amount <= 0) return;
  const before = { refunded: o.refunded, pay: o.pay, back: o.lines.map((l) => l.back || 0) };
  o.refunded = Math.round((o.refunded + amount) * 100) / 100;
  o.pay = o.refunded >= o.total - 0.005 ? 'Refunded' : 'Partly refunded';
  o.lines.forEach((l, i) => (l.back = (l.back || 0) + take[i]));
  story();
  events.push({
    d: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate(), 16, 30),
    title: 'Refunded',
    text: `${money(amount)} to ${o.card}: ${$('#orRfWhy').value.toLowerCase()}`,
    ic: 'rotate-ccw',
    who: 'Alex Morgan',
  });
  paint();
  Modal.getOrCreateInstance($('#orRefund')).hide();
  toast(`${money(amount)} refunded to ${c.first}`, {
    undo: () => {
      o.refunded = before.refunded;
      o.pay = before.pay;
      o.lines.forEach((l, i) => (l.back = before.back[i]));
      story();
      paint();
    },
  });
});

/* ---------- Cancel, print, invoice ---------- */
$('#orCancelGo').addEventListener('click', () => {
  const before = [o.ship, o.pay, o.refunded];
  o.ship = 'Cancelled';
  if (o.pay !== 'Pending') {
    o.pay = 'Refunded';
    o.refunded = o.total;
  }
  story();
  paint();
  Modal.getOrCreateInstance($('#orCancel')).hide();
  toast(`${o.no} cancelled`, {
    undo: () => {
      [o.ship, o.pay, o.refunded] = before;
      story();
      paint();
    },
  });
});
$('#orPrint').addEventListener('click', () => window.print());
$('#orInvoice').addEventListener('click', () => toast(`Invoice for ${o.no} sent to ${c.email}`));
$('#orSlip').addEventListener('click', () => printSheets([slip(o)]));

function paint() {
  head();
  steps();
  items();
  payment();
  timeline();
  side();
}
paint();
if (param('refund') && !$('#orRefundBtn').hidden) Modal.getOrCreateInstance($('#orRefund')).show();
