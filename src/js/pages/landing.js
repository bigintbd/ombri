/**
 * Landing page (Pages > Front pages > Landing): draws the product preview in the hero (a weekly spend chart and
 * the last orders), the customer logos and stories, and the three plans from apps/finance.js with a monthly or
 * yearly switch; the figures count up once they scroll into view. Loads after js/ombri.min.js.
 *
 * Icons used here: i-check i-circle-check i-arrow-right i-truck i-trending-down i-package
 */
import { PLANS, money0 } from '../apps/finance.js';
import { COMPANIES, logo } from '../apps/crm.js';
import { stars } from '../apps/shop.js';

const { dom, viz: V, charts, shapes } = window.Ombri;
const { $, $$, html, render, icon } = dom;

/* ---------- Hero preview ---------- */
V.xy($('#lpChart'), {
  label: 'Spend by week this month',
  labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
  money: true,
  series: [{ name: 'Spend', type: 'bar', color: '--ch-1', values: [1480, 960, 1310, 1070] }],
});
render(
  $('#lpOrders'),
  html`${[
    ['NW-4931', 'Linen tote × 24', '$612', 'On its way', 'info'],
    ['NW-4902', 'Cedar candle × 48', '$1,008', 'Delivered', 'positive'],
    ['NW-4877', 'Waffle bath towel × 30', '$720', 'Delivered', 'positive'],
  ].map(
    ([id, what, sum, state, tone]) =>
      html`<li>
        <span><b>${what}</b><small>${id}</small></span>
        <span class="lp-shot-r"><b class="num">${sum}</b><span class="badge rounded-pill badge-soft-${tone}">${state}</span></span>
      </li>`,
  )}`,
);

/* ---------- Logos ---------- */
render($('#lpLogos'), html`${COMPANIES.slice(0, 8).map((c) => html`<li>${logo(c, 'av-sm')}<span>${c.name}</span></li>`)}`);

/* ---------- Customer stories ---------- */
const QUOTES = [
  [
    'Copper Kettle Café',
    'Hannah Wright',
    'Owner',
    'We used to order from six suppliers. Now it is one order on a Monday and the shelves are full by Wednesday.',
    5,
  ],
  [
    'Atlas Hotels',
    'Marco Bellini',
    'Head of purchasing',
    'Net 45 terms and own-label boxes for 14 hotels. Our team stopped spending Fridays on invoices.',
    5,
  ],
  [
    'Bloom Florists',
    'Aisha Khan',
    'Founder',
    'The reorder suggestions are spot on. I approve them on the bus and they turn up before I run out.',
    5,
  ],
];
render(
  $('#lpQuotes'),
  html`${QUOTES.map(([co, name, role, text, rating]) => {
    const c = COMPANIES.find((x) => x.name === co) || COMPANIES[0];
    return html`<li class="lp-quote">
      <figure>
        ${stars(rating)}
        <blockquote><p>${text}</p></blockquote>
        <figcaption>
          ${logo(c, 'av-md')}<span><b>${name}</b><small>${role}, ${co}</small></span>
        </figcaption>
      </figure>
    </li>`;
  })}`,
);

/* ---------- Pricing ---------- */
let cycle = 'monthly';
const POPULAR = 'trade';
function drawPlans() {
  render(
    $('#lpPlans'),
    html`${PLANS.map((p) => {
      const price = cycle === 'yearly' ? p.yearly : p.price;
      const pick = p.id === POPULAR;
      return html`<li class="lp-plan ${pick ? 'is-pick' : ''}" data-var-c="var(${p.color})">
        ${pick ? html`<span class="lp-flag">Most shops pick this</span>` : ''}
        <h3>${p.name}</h3>
        <p class="lp-for">${p.about}</p>
        <p class="lp-price">
          <b class="num">${money0(price)}</b><span>a month${cycle === 'yearly' ? html`, ${money0(price * 12)} billed yearly` : ''}</span>
        </p>
        <a class="btn ${pick ? 'btn-accent' : 'btn-outline-neutral'} w-100" href="checkout.html?plan=${p.id}&amp;cycle=${cycle}"
          >Start 14 days free<span class="visually-hidden"> on ${p.name}</span></a
        >
        <ul class="list-unstyled lp-ticks">
          ${p.features.map((f) => html`<li>${icon('circle-check')}${f}</li>`)}
        </ul>
      </li>`;
    })}`,
  );
}
$$('.lp-cycle [data-cycle]').forEach((b) =>
  b.addEventListener('click', () => {
    cycle = b.dataset.cycle;
    $$('.lp-cycle [data-cycle]').forEach((x) => {
      x.classList.toggle('active', x === b);
      x.setAttribute('aria-pressed', String(x === b));
    });
    drawPlans();
  }),
);
drawPlans();

/* ---------- Figures count up when seen ---------- */
const seen = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      const n = e.target;
      seen.unobserve(n);
      charts.countUp(n, Number(n.dataset.count), { decimals: Number(n.dataset.decimals || 0) });
    }),
  { threshold: 0.6 },
);
$$('[data-count]').forEach((n) => seen.observe(n));

shapes.apply(document);
