/**
 * Northwind's money: the trade plans its wholesale customers subscribe to, and the figures the Finance dashboard
 * reads. Shared by the Finance dashboard and the Subscriptions page, so a plan changed on one shows on the other.
 * Subscribers are the trade companies in apps/crm.js; amounts are US dollars a month.
 *
 *   PLANS        [{ id, name, price, yearly, about, color, features }]
 *   SUBS         [{ id, company, plan, status, cycle, started, renews, seats, mrr, card, i }]
 *   MRR_MONTHS   the last 12 months of recurring revenue moves: [{ month, start, new, expansion, contraction, churn }]
 *   MONTHS       the last 12 month labels, oldest first
 *   plan(id), sub(id), subStatusTag(status), mrrOf(sub), money0(v)
 *
 * Icons used here: i-credit-card
 */
import { TODAY } from './shop.js';
import { COMPANIES } from './crm.js';

const { dom, data: D } = window.Ombri;
const { html, icon, fmt } = dom;

const day = (n) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n);
export const money0 = (v) => `${v < 0 ? '−' : ''}$${fmt(Math.abs(Math.round(v)))}`;

export const PLANS = [
  {
    id: 'starter',
    name: 'Starter',
    price: 49,
    yearly: 39,
    color: '--ch-5',
    about: 'For a single shop or café buying a few times a year',
    features: ['Trade prices', '1 buyer account', 'Net 14 days'],
  },
  {
    id: 'trade',
    name: 'Trade',
    price: 149,
    yearly: 119,
    color: '--ch-1',
    about: 'For shops and studios that reorder every month',
    features: ['Everything in Starter', '5 buyer accounts', 'Net 30 days', 'Free delivery over $400'],
  },
  {
    id: 'pro',
    name: 'Pro',
    price: 399,
    yearly: 319,
    color: '--ch-2',
    about: 'For hotel groups and chains with several sites',
    features: ['Everything in Trade', 'Unlimited buyers', 'Net 45 days', 'A named account manager', 'Own-label packaging'],
  },
];
export const plan = (id) => PLANS.find((p) => p.id === id);

// [company index, plan, status, cycle, started (days ago), seats]
const RAW = [
  [0, 'trade', 'active', 'monthly', 900, 4],
  [1, 'pro', 'active', 'yearly', 640, 12],
  [2, 'pro', 'active', 'yearly', 1200, 20],
  [3, 'starter', 'past_due', 'monthly', 300, 1],
  [4, 'trade', 'active', 'monthly', 210, 3],
  [5, 'starter', 'cancelled', 'monthly', 120, 1],
  [6, 'pro', 'active', 'yearly', 1500, 32],
  [7, 'trade', 'active', 'monthly', 420, 2],
  [8, 'starter', 'trialing', 'monthly', 9, 1],
  [9, 'trade', 'paused', 'monthly', 500, 3],
  [10, 'pro', 'active', 'monthly', 800, 8],
  [11, 'trade', 'past_due', 'monthly', 260, 4],
  [12, 'starter', 'active', 'yearly', 30, 1],
  [13, 'starter', 'trialing', 'monthly', 4, 1],
];
const CARDS = ['Visa 4242', 'Mastercard 4444', 'Amex 0005', 'Visa 1881', 'Bank transfer'];
export const SUBS = RAW.map(([co, pl, status, cycle, ago, seats], i) => {
  const started = day(-ago);
  // the next renewal: the next anniversary of the start date, by month or by year
  const step = cycle === 'yearly' ? 12 : 1;
  const renews = new Date(started);
  while (renews <= TODAY) renews.setMonth(renews.getMonth() + step);
  return {
    id: `sub_${1040 + i}`,
    company: COMPANIES[co].id,
    plan: pl,
    status,
    cycle,
    started,
    renews,
    seats,
    card: CARDS[i % CARDS.length],
    i,
  };
});
export const sub = (id) => SUBS.find((s) => s.id === id);
/** What a subscription brings in each month; yearly plans count their monthly share */
export const mrrOf = (s) =>
  ['active', 'past_due'].includes(s.status) ? (s.cycle === 'yearly' ? plan(s.plan).yearly : plan(s.plan).price) : 0;

const STATUS = {
  active: ['positive', 'Active'],
  trialing: ['note', 'Trial'],
  past_due: ['caution', 'Payment due'],
  paused: ['neutral', 'Paused'],
  cancelled: ['critical', 'Cancelled'],
};
/** A subscription status’s name by its id */
export const SUB_STATUS = Object.fromEntries(Object.entries(STATUS).map(([k, [, name]]) => [k, name]));
export const subStatusTag = (s) => html`<span class="badge badge-dot rounded-pill badge-soft-${STATUS[s][0]}">${STATUS[s][1]}</span>`;
/** The card a subscription is paid with, as an icon and its masked number */
export const cardText = (s) => html`<span class="fin-card">${icon('credit-card')}${s.card}</span>`;

/* ---------- The last 12 months ---------- */
export const MONTHS = Array.from({ length: 12 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth() - 11 + i, 1));
/** A month’s short name in English ("Jan") */
export const monthName = (d) => d.toLocaleString('en', { month: 'short' });
const r = D.rng(9031);
let start = 2240;
export const MRR_MONTHS = MONTHS.map((month) => {
  const m = {
    month,
    start,
    new: Math.round(180 + r() * 220),
    expansion: Math.round(60 + r() * 140),
    contraction: Math.round(20 + r() * 60),
    churn: Math.round(40 + r() * 120),
  };
  start += m.new + m.expansion - m.contraction - m.churn;
  m.end = start;
  return m;
});
