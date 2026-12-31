/**
 * Product page: shows the product named by ?id= (Wool throw when there is none). Colour and size pickers
 * choose a variant and update the picture, SKU, price and stock by location. Tabs hold details, the variant
 * table (stock steppers), inventory, reviews (filter and reply), analytics and recent orders.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-check i-minus i-plus i-arrow-down-left i-arrow-up-right i-truck i-rotate-ccw i-clipboard-check
 * i-reply i-send i-x i-zoom-in i-sofa i-chevron-right
 */
import {
  PRODUCTS,
  CUSTOMERS,
  product,
  param,
  ordersWith,
  money,
  when,
  ago,
  art,
  stars,
  stateTag,
  shipTag,
  productCard,
  TODAY,
} from '../apps/shop.js';
import { tabGo, crumb } from '../apps/ui.js';

const { dom, data: D, toast, viz: V, shapes } = window.Ombri;
const { $, $$, html, render, icon, fmt } = dom;
const { Modal } = window.bootstrap;

const p = product(param('id')) || product('NW-1170');
let colour = p.colours[0][0];
let size = p.sizes[Math.min(1, p.sizes.length - 1)];
const variant = () => p.variants.find((v) => v.colour === colour && v.size === size) || p.variants[0];

/* ---------- Names everywhere ---------- */
document.title = `${p.name} · Ombri`;
$$('[data-f]').forEach((el) => {
  const v = { rating: p.rating.toFixed(1), reviews: fmt(p.reviews) }[el.dataset.f] ?? p[el.dataset.f];
  el.textContent = v;
});
crumb(p.name);
$('#pvEdit').href = `product-edit.html?id=${p.id}`;
const slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
$('#pvLink').textContent = `https://northwind.store/products/${slug}`;
render($('#pvState'), stateTag(p.status));
render($('#pvTags'), html`${p.tags.map((t) => html`<span class="badge badge-soft-neutral">${t}</span>`)}`);
render($('#pvStars'), stars(p.rating));
$('#pvVisible').checked = p.status === 'Active';

const LEADS = {
  Home: 'Made to live with every day: soft to the touch, easy to wash and better with age.',
  Kitchen: 'A cook’s everyday piece, sturdy enough for daily use and good-looking enough to leave out.',
  Apparel: 'Cut for comfort from natural fibres that breathe, wash well and soften over time.',
  Lighting: 'A warm, glare-free light with a hand-finished shade and a long fabric cable.',
  Furniture: 'Solid wood, joined by hand and finished with natural oil. Built to outlast trends.',
  Books: 'Thread-sewn so it lies flat, with thick paper that takes ink without showing through.',
  Garden: 'For balconies and big gardens alike: weatherproof, frost-safe and easy to care for.',
  Bath: 'Gentle, plant-based and made in small batches without anything you can’t pronounce.',
};
$('#pvLead').textContent = LEADS[p.cat];
$('#pvSeoT').textContent = `${p.name} · Northwind Home`;
$('#pvSeoD').textContent = LEADS[p.cat];
$('#pvSlug').textContent = slug;

/* ---------- Gallery ---------- */
const VIEWS = [
  ['front', 'Front'],
  ['close', 'Close up'],
  ['room', 'In a room'],
];
let view = 'front';
function gallery() {
  const v = variant();
  render($('#pvBig'), html`<div class="pv-shot is-${view}">${art(p, 'art-xl', v.sw)}</div>`);
  render(
    $('#pvThumbs'),
    html`${p.colours.map(
      ([c, , sw]) =>
        html`<button type="button" class="pv-th" data-colour="${c}" aria-pressed="${c === colour}" aria-label="${c}">
          ${art(p, 'art-lg', sw)}
        </button>`,
    )}${VIEWS.slice(1).map(
      ([k, label]) =>
        html`<button type="button" class="pv-th pv-th-${k}" data-shot="${k}" aria-pressed="${view === k}" aria-label="${label}">
          <span class="pv-shot is-${k}">${art(p, 'art-lg', v.sw)}</span>
        </button>`,
    )}`,
  );
  $('#pvCap').textContent = `${p.name} in ${v.colour.toLowerCase()}, ${VIEWS.find(([k]) => k === view)[1].toLowerCase()}`;
}

/* ---------- Pickers ---------- */
render(
  $('#pvColours'),
  html`${p.colours.map(
    ([c, , sw], i) =>
      html`<div class="swatch">
        <input type="radio" name="pvColour" id="pvC${i}" value="${c}" ${i === 0 ? dom.raw('checked') : ''} /><label
          for="pvC${i}"
          class="${sw}"
          >${icon('check')}<span class="visually-hidden">${c}</span></label
        >
      </div>`,
  )}`,
);
render(
  $('#pvSizes'),
  html`${p.sizes.map(
    (s, i) =>
      html`<input type="radio" name="pvSize" id="pvS${i}" value="${s}" ${s === size ? dom.raw('checked') : ''} /><label for="pvS${i}"
          >${s}</label
        >`,
  )}`,
);

// stock of a variant split over three places (always the same split for the same variant)
const LOCS = ['Leeds warehouse', 'Rotterdam hub', 'Shop floor'];
const split = (v) => {
  const a = Math.round(v.stock * 0.6);
  const b = Math.round((v.stock - a) * 0.7);
  return [a, b, v.stock - a - b];
};
function pick() {
  const v = variant();
  $('#pvColourName').textContent = v.colour;
  $('#pvVarSku').textContent = v.sku;
  $('#pvVarPrice').textContent = money(v.price);
  $('#pvVarStock').textContent = v.stock ? fmt(v.stock) : 'None';
  $('#pvPrice').textContent = money(v.price);
  $('#pvWas').hidden = !p.compare;
  $('#pvSave').hidden = !p.compare;
  if (p.compare) {
    $('#pvWas').textContent = money(p.compare);
    $('#pvSave').textContent = `Save ${Math.round((1 - v.price / p.compare) * 100)}%`;
  }
  render(
    $('#pvLocs'),
    html`${split(v).map(
      (n, i) => html`<li class="${n ? '' : 'is-none'}"><span>${LOCS[i]}</span><b>${n ? `${n} available` : 'None'}</b></li>`,
    )}`,
  );
  $('#pvAdjFor').textContent = `${p.name}, ${v.colour.toLowerCase()}${v.size === 'One size' ? '' : `, ${v.size}`} · SKU ${v.sku}`;
  say();
  gallery();
}
$('.pv-info').addEventListener('change', (e) => {
  if (e.target.name === 'pvColour') colour = e.target.value;
  else if (e.target.name === 'pvSize') size = e.target.value;
  else return;
  pick();
});
$('#pvThumbs').addEventListener('click', (e) => {
  const b = e.target.closest('button');
  if (!b) return;
  if (b.dataset.colour) {
    colour = b.dataset.colour;
    view = 'front';
    $(`input[name="pvColour"][value="${colour}"]`).checked = true;
  } else view = b.dataset.shot;
  pick();
  $(`#pvThumbs [aria-pressed="true"]`)?.focus();
});

/* ---------- Figures ---------- */
const orders = ordersWith(p);
const views = p.views;
const conv = (p.sold / views) * 100;
const margin = ((p.price - p.cost) / p.price) * 100;
render(
  $('#pvFigs'),
  html`${[
    ['Revenue', money(p.revenue, 0), '+12%'],
    ['Units sold', fmt(p.sold), '+8%'],
    ['Product views', fmt(views), '+21%'],
    ['Views to orders', `${conv.toFixed(1)}%`, '+0.4 pts'],
    ['Margin', `${margin.toFixed(0)}%`, `${money(p.price - p.cost)} each`],
    ['Return rate', `${(1 + (p.i % 5) * 0.7).toFixed(1)}%`, 'store 3.2%'],
  ].map(
    ([t, v, s]) =>
      html`<div>
        <dt>${t}</dt>
        <dd>${v}<small>${s}</small></dd>
      </div>`,
  )}`,
);

/* ---------- Details ---------- */
const HIGH = {
  Home: ['Woven from undyed wool', 'Machine washable on a wool cycle', 'Made in a family mill', 'Comes in a reusable cotton bag'],
  Kitchen: ['Dishwasher safe', 'Lead-free glaze', 'Made in small batches', 'Lifetime chip guarantee'],
  Apparel: ['Organic cotton and linen', 'Pre-washed so it won’t shrink', 'Fair-wage workshop', 'Free alterations'],
  Lighting: ['Warm 2700 K bulb included', 'Dimmable', 'Two-metre fabric cable', 'Two-year guarantee'],
  Furniture: ['Solid oak or ash', 'Natural oil finish', 'Arrives assembled', 'Ten-year guarantee'],
  Books: ['Thread-sewn binding', '120 gsm paper', 'Lies flat when open', 'Ribbon marker'],
  Garden: ['Frost-proof', 'Drainage hole and saucer', 'Recycled packaging', 'Grown in the UK'],
  Bath: ['Plant-based', 'No palm oil', 'Not tested on animals', 'Plastic-free wrap'],
};
render(
  $('#pvDesc'),
  html`<p>${LEADS[p.cat]}</p>
    <p>
      Each ${p.name.toLowerCase()} is made by ${p.vendor} and checked by hand before it leaves the workshop. Small differences in colour and
      texture are part of the making, not a fault.
    </p>`,
);
render($('#pvHigh'), html`${HIGH[p.cat].map((t) => html`<li>${icon('check')}${t}</li>`)}`);
render(
  $('#pvSpecs'),
  html`${[
    ['SKU', html`<span class="mono">${p.sku}</span>`],
    ['Barcode', html`<span class="mono">${p.barcode}</span>`],
    ['Vendor', p.vendor],
    ['Category', p.cat],
    ['Weight', `${p.weight} kg`],
    ['Cost', `${money(p.cost)} (margin ${margin.toFixed(0)}%)`],
    ['Added', when(p.created, true)],
    ['Tags', p.tags.length ? p.tags.join(', ') : 'None'],
  ].map(
    ([k, v]) =>
      html`<dt>${k}</dt>
        <dd>${v}</dd>`,
  )}`,
);

/* ---------- Variants ---------- */
$('#pvVarN').textContent = p.variants.length;
function variants() {
  render(
    $('#pvVariants'),
    html`${p.variants.map(
      (v, i) =>
        html`<tr>
          <td>
            <span class="pv-vname"
              ><span class="pv-dot ${v.sw}" aria-hidden="true"></span
              ><b>${v.colour}</b>${v.size === 'One size' ? '' : html`<small>${v.size}</small>`}</span
            >
          </td>
          <td class="mono">${v.sku}</td>
          <td class="text-end num">${money(v.price)}</td>
          <td>
            <div class="stepper stepper-sm" data-v="${i}">
              <button type="button" data-step="-1" aria-label="One fewer ${v.colour} ${v.size}">${icon('minus')}</button
              ><input
                type="number"
                value="${v.stock}"
                min="0"
                max="999"
                inputmode="numeric"
                aria-label="Stock of ${v.colour} ${v.size}"
              /><button type="button" data-step="1" aria-label="One more ${v.colour} ${v.size}">${icon('plus')}</button>
            </div>
          </td>
          <td>
            <div class="form-check form-switch m-0">
              <input class="form-check-input" type="checkbox" role="switch" id="pvVs${i}" ${v.stock ? dom.raw('checked') : ''} /><label
                class="form-check-label visually-hidden"
                for="pvVs${i}"
                >Show ${v.colour} ${v.size} in the store</label
              >
            </div>
          </td>
        </tr>`,
    )}`,
  );
}
variants();
let saveTimer;
function setStock(v, n) {
  v.stock = Math.max(0, Math.min(999, n));
  p.stock = p.variants.reduce((s, x) => s + x.stock, 0);
  clearTimeout(saveTimer);
  saveTimer = setTimeout(() => toast(`Stock of ${v.colour.toLowerCase()} ${v.size === 'One size' ? '' : v.size} saved: ${v.stock}`), 600);
  if (v === variant()) pick();
}
$('#pvVariants').addEventListener('click', (e) => {
  const b = e.target.closest('[data-step]');
  if (!b) return;
  const box = b.closest('[data-v]');
  const v = p.variants[Number(box.dataset.v)];
  setStock(v, v.stock + Number(b.dataset.step));
  $('input', box).value = v.stock;
});
$('#pvVariants').addEventListener('change', (e) => {
  const box = e.target.closest('[data-v]');
  if (box) {
    const v = p.variants[Number(box.dataset.v)];
    setStock(v, Math.round(Number(e.target.value) || 0));
    e.target.value = v.stock;
  } else if (e.target.role === 'switch') toast(e.target.checked ? 'Variant shown in the store' : 'Variant hidden from the store');
});

/* ---------- Inventory ---------- */
function inventory() {
  const parts = [0, 1, 2].map((k) => p.variants.reduce((s, v) => s + split(v)[k], 0));
  const held = [Math.round(parts[0] * 0.12), Math.round(parts[1] * 0.08), 0];
  const most = Math.max(...parts, 1);
  render(
    $('#pvWh'),
    html`${LOCS.map(
      (name, k) =>
        html`<li>
          <span class="pv-wh-t"><b>${name}</b><small>${parts[k]} on hand · ${held[k]} held for orders</small></span>
          <span class="meter sm" data-var-p="${Math.max(3, Math.round((parts[k] / most) * 100))}%" data-var-c="var(--ch-${k + 1})"></span>
          <b class="pv-wh-n">${parts[k] - held[k]}<small>available</small></b>
        </li>`,
    )}`,
  );
  const week = Math.max(1, Math.round(p.sold / 52));
  $('#pvCover').textContent = p.stock
    ? `At about ${week} sold a week, stock lasts about ${Math.max(1, Math.round(p.stock / week))} weeks.`
    : 'Sold out everywhere. Customers can join a waiting list in the store.';
}
inventory();
const moves = [
  ['Today', 'Shop floor count', 'Counted by Tom Okafor, no change', 'clipboard-check', ''],
  ['Dec 18', 'Sold online', `${2 + (p.i % 3)} units, order #${4920 - p.i}`, 'arrow-up-right', ''],
  ['Dec 15', 'Delivery received', `${24 + (p.i % 4) * 6} units from ${p.vendor}`, 'arrow-down-left', 'now'],
  ['Dec 9', 'Customer return', '1 unit, back in stock after a check', 'rotate-ccw', ''],
  ['Dec 2', 'Moved to Rotterdam', '10 units by van', 'truck', ''],
];
function drawMoves() {
  render(
    $('#pvMoves'),
    html`${moves.map(
      ([t, a, b, i, cls]) =>
        html`<li class="${cls}">
          <span class="tl-t">${t}</span><span class="tl-d" aria-hidden="true"></span><span><b>${icon(i)} ${a}</b><small>${b}</small></span>
        </li>`,
    )}`,
  );
}
drawMoves();

/* ---------- Adjust stock ---------- */
const qty = $('#pvAdjQty');
function say() {
  const v = variant();
  const n = Number(qty.value) || 0;
  $('#pvAdjSay').textContent = `Stock goes from ${v.stock} to ${Math.max(0, v.stock + n)}.`;
}
qty.addEventListener('input', say);
$('#pvAdjust').addEventListener('click', (e) => e.target.closest('.stepper button') && setTimeout(say));
$('#pvAdjustForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = variant();
  const n = Number(qty.value) || 0;
  const before = v.stock;
  v.stock = Math.max(0, v.stock + n);
  p.stock = p.variants.reduce((s, x) => s + x.stock, 0);
  moves.unshift([
    'Now',
    $('#pvAdjWhy').value,
    `${n >= 0 ? '+' : ''}${n} at ${$('#pvAdjLoc').value}, ${v.colour.toLowerCase()} ${v.size}`,
    n >= 0 ? 'arrow-down-left' : 'arrow-up-right',
    'now',
  ]);
  drawMoves();
  variants();
  inventory();
  pick();
  Modal.getOrCreateInstance($('#pvAdjust')).hide();
  toast(`Stock of ${v.colour.toLowerCase()} ${v.size} is now ${v.stock}`, {
    undo: () => {
      v.stock = before;
      p.stock = p.variants.reduce((s, x) => s + x.stock, 0);
      moves.shift();
      drawMoves();
      variants();
      inventory();
      pick();
    },
  });
});

/* ---------- Reviews ---------- */
const SAYS = [
  [5, 'Better than the photos', 'Beautiful quality and it arrived in two days. Already ordered a second one as a gift.'],
  [5, 'Worth every penny', 'You can feel the care that went into it. It has become the thing everyone reaches for.'],
  [4, 'Lovely, a bit smaller than I thought', 'Really well made. I would have liked it slightly bigger, so check the size before you buy.'],
  [5, 'Perfect gift', 'Bought it for my sister and she loves it. The packaging was lovely too, no plastic at all.'],
  [3, 'Good, but the colour differs', 'Nice piece, but the shade is warmer than on my screen. Customer service was quick to help.'],
  [5, 'Second time buying', 'Still as good as the first one after a year of daily use. Highly recommend.'],
  [2, 'Arrived damaged', 'The box was crushed and one corner was marked. A replacement is on its way, so let’s see.'],
  [4, 'Very nice', 'Does exactly what it should and looks great in our living room.'],
];
const reviews = SAYS.map(([stars, t, body], i) => ({
  who: CUSTOMERS[(p.i * 3 + i * 5) % CUSTOMERS.length],
  stars,
  t,
  body,
  date: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - i * 6 - (p.i % 5)),
  reply: i === 1 || i === 4 ? 'Thank you for taking the time to write. We pass every review on to the maker.' : '',
  verified: i % 3 !== 2,
}));
const dist = [0.72, 0.18, 0.06, 0.02, 0.02];
$('#pvScore').textContent = p.rating.toFixed(1);
render($('#pvScoreStars'), stars(p.rating));
$('#pvScoreN').textContent = `${fmt(p.reviews)} reviews`;
render(
  $('#pvBars'),
  html`${dist.map(
    (d, k) =>
      html`<li>
        <span>${5 - k} stars</span><span class="meter sm" data-var-p="${Math.round(d * 100)}%"></span><b>${Math.round(d * p.reviews)}</b>
      </li>`,
  )}`,
);
let rvFilter = 'all';
function drawReviews() {
  const list = reviews.filter((v) =>
    rvFilter === '5' ? v.stars === 5 : rvFilter === 'low' ? v.stars <= 3 : rvFilter === 'open' ? !v.reply : true,
  );
  $('#pvRvNone').hidden = list.length > 0;
  render(
    $('#pvReviews'),
    html`${list.map((v) => {
      const i = reviews.indexOf(v);
      return html`<li class="pv-rv">
        <div class="pv-rv-h">
          <span class="av tone-${(v.who.i % 5) + 1} is-round" aria-hidden="true">${dom.initials(v.who.name)}</span>
          <span class="pv-rv-who"><b>${v.who.name}</b><small>${v.verified ? 'Verified buyer · ' : ''}${ago(v.date)}</small></span>
          ${stars(v.stars)}
        </div>
        <h4>${v.t}</h4>
        <p>${v.body}</p>
        ${
          v.reply
            ? html`<div class="pv-reply">
                <b>Northwind replied</b>
                <p>${v.reply}</p>
              </div>`
            : html`<div class="pv-rv-acts">
                  <button type="button" class="btn btn-light btn-sm" data-reply="${i}">${icon('reply')}Reply</button>
                  <button type="button" class="btn btn-light btn-sm" data-toast="Review hidden on this sample page only">Hide</button>
                </div>
                <form class="pv-reply-f" data-for="${i}" hidden>
                  <label class="visually-hidden" for="pvRe${i}">Reply to ${v.who.name}</label>
                  <textarea
                    class="form-control"
                    id="pvRe${i}"
                    rows="2"
                    placeholder="Write a reply that everyone can see"
                    required
                  ></textarea>
                  <div class="d-flex gap-2 justify-content-end mt-2">
                    <button type="button" class="btn btn-outline-neutral btn-sm" data-cancel="${i}">Cancel</button>
                    <button type="submit" class="btn btn-accent btn-sm">${icon('send')}Post reply</button>
                  </div>
                </form>`
        }
      </li>`;
    })}`,
  );
}
drawReviews();
$('.pv-rv-tools').addEventListener('click', (e) => {
  const b = e.target.closest('[data-rv]');
  if (!b) return;
  rvFilter = b.dataset.rv;
  $$('.pv-rv-tools [data-rv]').forEach((x) => {
    x.classList.toggle('active', x === b);
    x.setAttribute('aria-pressed', String(x === b));
  });
  drawReviews();
});
$('#pvReviews').addEventListener('click', (e) => {
  const open = e.target.closest('[data-reply]');
  const cancel = e.target.closest('[data-cancel]');
  if (open) {
    const f = $(`.pv-reply-f[data-for="${open.dataset.reply}"]`);
    f.hidden = false;
    open.closest('.pv-rv-acts').hidden = true;
    $('textarea', f).focus();
  } else if (cancel) {
    const f = $(`.pv-reply-f[data-for="${cancel.dataset.cancel}"]`);
    f.hidden = true;
    const acts = f.previousElementSibling;
    acts.hidden = false;
    $('[data-reply]', acts).focus();
  }
});
$('#pvReviews').addEventListener('submit', (e) => {
  e.preventDefault();
  const f = e.target;
  const text = $('textarea', f).value.trim();
  if (!text) {
    $('textarea', f).focus();
    return;
  }
  const v = reviews[Number(f.dataset.for)];
  v.reply = text;
  drawReviews();
  toast(`Reply to ${v.who.first} posted`);
});

/* ---------- Analytics (drawn when its tab first opens, so it measures its real width) ---------- */
let drawn = false;
$('#pvT5').addEventListener('shown.bs.tab', () => {
  if (drawn) return;
  drawn = true;
  const units = D.series(12, { seed: p.i + 3, base: Math.max(4, p.sold / 52), trend: 0.4, noise: Math.max(2, p.sold / 200) });
  V.xy($('#pvSales'), {
    label: `${p.name}: units sold and revenue by week`,
    labels: Array.from({ length: 12 }, (_, i) => `W${41 + i}`),
    legend: $('#pvSalesL'),
    rightFormat: (v) => `$${fmt(v)}`,
    series: [
      { name: 'Units sold', type: 'bar', color: '--ch-1', values: units },
      { name: 'Revenue', type: 'line', color: '--ch-3', axis: 'right', values: units.map((u) => Math.round(u * p.price)) },
    ],
  });
  V.funnel($('#pvFunnel'), {
    label: 'From product view to order',
    steps: [
      { name: 'Viewed', value: views },
      { name: 'Added to cart', value: Math.round(views * 0.11) },
      { name: 'Checked out', value: Math.round(views * 0.05) },
      { name: 'Ordered', value: Math.round(views * (conv / 100)) },
    ],
  });
});

/* ---------- Orders ---------- */
render(
  $('#pvOrders'),
  orders.length
    ? html`${orders.slice(0, 8).map((o) => {
        const l = o.lines.find((x) => x.p === p);
        return html`<li>
          <span class="av tone-${(o.who.i % 5) + 1} is-round" aria-hidden="true">${dom.initials(o.who.name)}</span>
          <span class="mini-t"
            ><a href="order.html?id=${o.id}">Order ${o.no}</a
            ><small>${o.who.name} · ${l.qty} × ${l.v.colour.toLowerCase()} · ${when(o.date)}</small></span
          >
          <span class="d-flex align-items-center gap-3">${shipTag(o.ship)}<b class="mini-e">${money(l.price * l.qty)}</b></span>
        </li>`;
      })}`
    : html`<li>
        <span class="mini-t"><b>No orders yet</b><small>Orders that include ${p.name} show here.</small></span>
      </li>`,
);

/* ---------- Related ---------- */
const same = PRODUCTS.filter((x) => x !== p && x.cat === p.cat);
const fill = PRODUCTS.filter((x) => x !== p && x.cat !== p.cat && x.status === 'Active');
render(
  $('#pvRelated'),
  html`${[...same, ...fill]
    .slice(0, 5)
    .map((x) =>
      productCard(
        x,
        html`<a class="btn btn-light btn-icon btn-sm" href="product-edit.html?id=${x.id}" aria-label="Edit ${x.name}"
          >${icon('pencil')}</a
        >`,
      ),
    )}`,
);

/* ---------- Small actions ---------- */
$('#pvVisible').addEventListener('change', (e) =>
  toast(e.target.checked ? `${p.name} is shown in the store` : `${p.name} is hidden from the store`),
);
$('#pvArchiveGo').addEventListener('click', () => {
  const before = p.status;
  p.status = 'Archived';
  render($('#pvState'), stateTag(p.status));
  $('#pvVisible').checked = false;
  Modal.getOrCreateInstance($('#pvArchive')).hide();
  toast(`${p.name} archived`, {
    undo: () => {
      p.status = before;
      render($('#pvState'), stateTag(p.status));
      $('#pvVisible').checked = before === 'Active';
    },
  });
});
tabGo();

pick();

/* ---------- Duplicate, sale and the store preview ---------- */
$('#pvCopy').href = `product-edit.html?from=${p.id}`;

const saleForm = $('#pvSaleForm');
const saleKind = () => new FormData(saleForm).get('kind');
function salePrice(price) {
  const v = Number($('#pvSaleV').value) || 0;
  return Math.max(0.5, Math.round((saleKind() === 'pct' ? price * (1 - v / 100) : price - v) * 100) / 100);
}
function saleCheck() {
  const v = Number($('#pvSaleV').value);
  const pct = saleKind() === 'pct';
  const max = pct ? 90 : Math.floor(p.price * 0.9);
  $('#pvSaleV').max = String(max);
  $('#pvSaleVL').textContent = pct ? 'Percent off' : 'Amount off, in dollars';
  $('#pvSaleErr').textContent = pct ? 'Choose a discount between 1 and 90%.' : `Choose an amount between $1 and $${max}.`;
  const ok = v >= 1 && v <= max;
  $('#pvSaleV').classList.toggle('is-invalid', !ok && $('#pvSaleV').value !== '');
  const base = p.compare || p.price;
  $('#pvSaleNew').textContent = ok ? `${money(base)} becomes ${money(salePrice(base))} on every option.` : '';
  return ok;
}
saleForm.addEventListener('input', saleCheck);
$('#pvSale').addEventListener('show.bs.modal', saleCheck);
saleForm.addEventListener('submit', (e) => {
  e.preventDefault();
  if (!saleCheck()) {
    $('#pvSaleV').classList.add('is-invalid');
    $('#pvSaleV').focus();
    return;
  }
  const before = { price: p.price, compare: p.compare, prices: p.variants.map((v) => v.price) };
  const base = p.compare || p.price;
  const regular = (x) => (before.compare ? (x * before.compare) / before.price : x);
  p.compare = $('#pvSaleWas').checked ? base : 0;
  p.variants.forEach((v, i) => (v.price = salePrice(regular(before.prices[i]))));
  p.price = salePrice(base);
  pick();
  Modal.getOrCreateInstance($('#pvSale')).hide();
  const from = new Date(`${$('#pvSaleFrom').value}T12:00`);
  toast(`${p.name} on sale from ${from.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} at ${money(p.price)}`, {
    undo: () => {
      p.price = before.price;
      p.compare = before.compare;
      p.variants.forEach((v, i) => (v.price = before.prices[i]));
      pick();
    },
  });
});

$('#pvStore').addEventListener('show.bs.modal', () => {
  const v = variant();
  render(
    $('#pvStoreBody'),
    html`<div class="pv-store-pic">${art(p, 'art-xl')}</div>
      <div class="pv-store-b">
        <small>${p.vendor}</small>
        <h3>${p.name}</h3>
        <p class="pv-store-p"><b>${money(v.price)}</b>${p.compare ? html`<span class="was">${money(p.compare)}</span>` : ''}</p>
        <p class="pv-store-r">${stars(p.rating)}<small>${p.rating.toFixed(1)} · ${fmt(p.reviews)} reviews</small></p>
        <div class="pv-store-o">
          <span>Colour: <b>${v.colour}</b></span
          ><span class="pv-store-sw"
            >${p.colours.map(([c, , sw]) => html`<i class="sw-${sw} ${c === v.colour ? 'on' : ''}" title="${c}"></i>`)}</span
          >
        </div>
        ${p.sizes.length > 1 ? html`<div class="pv-store-o"><span>Size</span><span class="pv-store-sz">${p.sizes.map((s) => html`<i class="${s === v.size ? 'on' : ''}">${s}</i>`)}</span></div>` : ''}
        <span class="btn btn-accent pv-store-add" aria-disabled="true">Add to bag</span>
        <p class="pv-store-n">${v.stock ? (v.stock < 6 ? `Only ${v.stock} left` : 'In stock, ships in 1 to 2 days') : 'Out of stock'}</p>
      </div>`,
  );
  $('#pvStoreUrl').textContent = `northwind.store/products/${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}`;
  shapes.apply($('#pvStoreBody'));
});
