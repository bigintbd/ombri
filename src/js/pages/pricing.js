/**
 * Pricing page (Pages > Pricing). Every price on the page is written once as its monthly price in US
 * dollars (data-price); this file shows it in the chosen currency and billing period, works out the
 * best plan for the calculator, adds up the add-ons and labels the plan list's button.
 * The exchange rates are sample values for the demo.
 */
const { dom } = window.Ombri;
const { $, $$ } = dom;

const CUR = {
  usd: { sign: '$', rate: 1 },
  gbp: { sign: '£', rate: 0.8 },
  eur: { sign: '€', rate: 0.92 },
};
const YEARLY = 0.8; // yearly billing saves 20%
const state = { cycle: 'm', cur: 'usd' };

const money = (usd, { year = false } = {}) => {
  const c = CUR[state.cur];
  let v = usd * c.rate;
  if (state.cycle === 'y') v *= YEARLY;
  v = Math.round(v);
  return `${c.sign}${(year ? v * 12 : v).toLocaleString('en-GB')}`;
};

/* ---------- Plans in the chosen currency and period ---------- */
function paint() {
  $$('[data-price]').forEach((el) => {
    el.textContent = money(Number(el.dataset.price));
  });
  $$('[data-price-year]').forEach((el) => {
    el.textContent = money(Number(el.dataset.priceYear), { year: true });
  });
  $$('[data-per]').forEach((el) => {
    el.textContent = state.cycle === 'y' ? 'a month, billed yearly' : 'a month';
  });
  $$('[data-yearly-note]').forEach((el) => {
    el.hidden = state.cycle !== 'y';
  });
  calc();
  addons();
}

$$('[data-cycle]').forEach((btn) => {
  btn.addEventListener('click', () => {
    state.cycle = btn.dataset.cycle;
    $$('[data-cycle]').forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    paint();
    $('#prSay').textContent = state.cycle === 'y' ? 'Showing yearly prices, 20% less' : 'Showing monthly prices';
  });
});
$('#prCur').addEventListener('change', (e) => {
  state.cur = e.target.value;
  paint();
  $('#prSay').textContent = `Prices in ${e.target.selectedOptions[0].textContent}`;
});

/* ---------- Calculator: the cheapest plan that fits ---------- */
const PLANS = [
  { name: 'Starter', price: 0, products: 50, seats: 1, api: false },
  { name: 'Growth', price: 29, products: 500, seats: 5, api: false },
  { name: 'Scale', price: 79, products: Infinity, seats: 15, api: true },
];
function calc() {
  const products = Number($('#prProducts').value);
  const seats = Number($('#prSeats').value);
  const api = $('#prApi').checked;
  const fit = PLANS.find((p) => products <= p.products && seats <= p.seats && (!api || p.api));
  const price = $('#prFitPrice');
  if (fit) {
    $('#prFit').textContent = fit.name;
    price.textContent = money(fit.price);
    price.nextElementSibling.hidden = fit.price === 0;
    const room = fit.products === Infinity ? 'Unlimited products' : `${fit.products} products`;
    $('#prFitWhy').textContent = `${room} and ${fit.seats} ${fit.seats === 1 ? 'seat' : 'seats'} cover you.`;
  } else {
    $('#prFit').textContent = 'Enterprise';
    price.textContent = 'Custom';
    price.nextElementSibling.hidden = true;
    $('#prFitWhy').textContent = 'More than 15 seats: talk to us about a plan that fits.';
  }
}
['#prProducts', '#prSeats', '#prApi'].forEach((s) => $(s).addEventListener('input', calc));

/* ---------- Add-ons total ---------- */
function addons() {
  const sum = $$('[data-addon]:checked').reduce((t, el) => t + Number(el.dataset.addon), 0);
  $('#prAddSum').textContent = money(sum);
}
$$('[data-addon]').forEach((el) => el.addEventListener('change', addons));

/* ---------- Plans as a list ---------- */
const go = $('[data-pick-go]');
$$('[name="prPick"]').forEach((r) => {
  r.addEventListener('change', () => {
    go.textContent = `Continue with ${r.value}`;
  });
});
go.addEventListener('click', () => {
  const pick = $('[name="prPick"]:checked').value;
  window.location.href = `auth-register.html?plan=${encodeURIComponent(pick)}`;
});

paint();
