/**
 * Finance dashboard (sample figures; recurring revenue from apps/finance.js). Cash in the bank and runway in the
 * hero, four figures, revenue against a forecast range, spending by category as a polar area chart, the weekly
 * cash position as candlesticks with payment counts, days to get paid as box plots, profit and loss, the finance
 * calendar as a timeline, recurring revenue moves and payments due. Loads after js/ombri.min.js.
 *
 * Icons used here: i-landmark i-trending-up i-percent i-repeat i-file-clock i-receipt-text i-arrow-up-right
 * i-arrow-down-right
 */
import { TODAY, when, plural } from '../apps/shop.js';
import { MRR_MONTHS, MONTHS, monthName, SUBS, mrrOf, money0 } from '../apps/finance.js';

const { charts: C, dom, table, viz: V, data: D } = window.Ombri;
const { $, html, render, icon } = dom;

const k = (v) => (Math.abs(v) >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : `$${Math.round(v / 1000)}k`);

/* ---------- Hero and figures ---------- */
const CASH = 412840;
const BURN = 29400; // what leaves each month after money coming in
C.countUp($('#fdCash'), CASH);
render(
  $('#fdStats'),
  html`<div><small>In this month</small><b>${k(186200)}</b></div>
    <div><small>Out this month</small><b>${k(157300)}</b></div>
    <div><small>Owed to us</small><b>${k(64900)}</b></div>`,
);
const runway = Math.round(CASH / BURN);
$('#fdRunT').textContent = `${runway} months`;
$('#fdRun').style.setProperty('--run', `${Math.min(100, (runway / 24) * 100)}%`);
$('#fdRun').setAttribute('aria-label', `${runway} months of runway, out of a 24-month goal`);
const mrr = SUBS.reduce((s, x) => s + mrrOf(x), 0);
$('#fdK1').textContent = k(186200);
$('#fdK2').textContent = '46.2%';
$('#fdK3').textContent = money0(mrr);
$('#fdK4').textContent = k(18450);

/* ---------- Revenue against the forecast ---------- */
// twelve months so far, then six forecast months whose range widens the further out it goes
const actual = [128, 134, 141, 139, 152, 158, 149, 163, 171, 176, 168, 186].map((v) => v * 1000);
const ahead = Array.from({ length: 6 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth() + 1 + i, 1));
const labels = [...MONTHS, ...ahead].map((d) => monthName(d));
const trend = (i) => 180000 + i * 4200;
V.range($('#fdRev'), {
  label: 'Revenue each month, with the forecast range for the next six months',
  labels,
  low: [...actual.map((v) => v * 0.97), ...ahead.map((_, i) => trend(i) - 6000 - i * 4500)],
  high: [...actual.map((v) => v * 1.03), ...ahead.map((_, i) => trend(i) + 6000 + i * 4500)],
  mid: [...actual, ...ahead.map((_, i) => trend(i))],
  color: '--ch-2',
  midColor: '--ch-1',
  names: { band: 'Likely range', mid: 'Revenue' },
  legend: $('#fdRevL'),
  money: true,
});

/* ---------- Where the money went ---------- */
V.polarArea($('#fdSpend'), {
  label: 'Spending in December by category',
  legend: $('#fdSpendL'),
  money: true,
  items: [
    { name: 'Stock', value: 68400, color: '--ch-1' },
    { name: 'Wages', value: 41200, color: '--ch-2' },
    { name: 'Delivery', value: 18900, color: '--ch-3' },
    { name: 'Rent', value: 12500, color: '--ch-4' },
    { name: 'Marketing', value: 9800, color: '--ch-5' },
    { name: 'Software', value: 6500, color: '--ch-6' },
  ],
});

/* ---------- Cash position: 16 weeks of candles ---------- */
const r = D.rng(2718);
const weeks = Array.from({ length: 16 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - (15 - i) * 7));
let bal = 318000;
const candles = weeks.map((_, i) => {
  const o = bal;
  const drift = 6000 + (i % 4 === 3 ? -22000 : 0); // payroll runs every fourth week
  const c = o + drift + (r() - 0.45) * 18000;
  const h = Math.max(o, c) + r() * 9000;
  const l = Math.min(o, c) - r() * 9000;
  bal = c;
  return { o, h, l, c };
});
candles[candles.length - 1].c = CASH;
candles[candles.length - 1].h = Math.max(candles[candles.length - 1].h, CASH + 2400);
V.candle($('#fdCandle'), {
  label: 'Weekly cash position',
  labels: weeks.map((d) => when(d)),
  items: candles,
  volume: weeks.map(() => Math.round(60 + r() * 90)),
  money: true,
  decimals: 0,
});

/* ---------- Days to get paid ---------- */
V.boxplot($('#fdPaid'), {
  label: 'Days to get paid by customer tier',
  labels: ['Platinum', 'Gold', 'Silver', 'Bronze'],
  unit: ' days',
  items: [
    { min: 12, q1: 21, median: 28, q3: 34, max: 44, out: [61], color: '--ch-1' },
    { min: 9, q1: 18, median: 24, q3: 31, max: 42, color: '--ch-3' },
    { min: 6, q1: 12, median: 17, q3: 23, max: 33, out: [52, 58], color: '--ch-5' },
    { min: 2, q1: 7, median: 11, q3: 16, max: 24, color: '--ch-2' },
  ],
});

/* ---------- Profit and loss ---------- */
const PL = [
  ['Sales', 186200, 168400, 175000],
  ['Cost of goods', -100170, -91900, -96000],
  ['Gross profit', 86030, 76500, 79000, true],
  ['Wages', -41200, -40600, -41000],
  ['Delivery', -18900, -16200, -17000],
  ['Rent and bills', -12500, -12500, -12500],
  ['Marketing', -9800, -11400, -10000],
  ['Software', -6500, -6300, -6500],
];
// operating profit: gross profit less the costs under it, for each column
PL.push(['Operating profit', ...[1, 2, 3].map((c) => PL[2][c] + PL.slice(3).reduce((s, x) => s + x[c], 0)), true]);
const change = (now, before) => {
  const d = now - before;
  const good = d >= 0;
  return html`<span class="fd-chg ${good ? 'is-up' : 'is-down'}"
    >${icon(good ? 'arrow-up-right' : 'arrow-down-right')}${money0(Math.abs(d))}</span
  >`;
};
table($('#fdPl'), {
  label: 'Profit and loss',
  pageSize: 12,
  rows: PL.map(([name, now, last, budget, total]) => ({ name, now, last, budget, total })),
  columns: [
    { key: 'name', label: 'Line', cell: (x) => (x.total ? html`<b>${x.name}</b>` : x.name) },
    {
      key: 'now',
      label: 'December',
      align: 'end',
      cell: (x) => html`<span class="num ${x.total ? 'fd-total' : ''}">${money0(x.now)}</span>`,
    },
    { key: 'last', label: 'November', align: 'end', hide: 'sm', cell: (x) => html`<span class="num">${money0(x.last)}</span>` },
    { key: 'budget', label: 'Budget', align: 'end', hide: 'md', cell: (x) => html`<span class="num">${money0(x.budget)}</span>` },
    { key: 'vs', label: 'Against budget', align: 'end', cell: (x) => change(x.now, x.budget) },
  ],
});

/* ---------- Finance calendar ---------- */
const d = (m, day) => new Date(2026, m, day);
V.gantt($('#fdCal'), {
  label: 'Finance calendar',
  from: d(11, 1),
  to: d(12, 31),
  today: TODAY,
  nameWidth: 128,
  rows: [
    { name: 'December payroll', start: d(11, 18), end: d(11, 24), done: 70, color: '--ch-2' },
    { name: 'Stock count', start: d(11, 27), end: d(11, 31), done: 0, color: '--ch-3' },
    { name: 'Year-end close', start: d(11, 28), end: d(12, 12), done: 0, color: '--ch-1' },
    { name: 'VAT return', start: d(12, 2), end: d(12, 7), done: 0, color: '--ch-4' },
    { name: 'Budget for 2027', start: d(11, 1), end: d(12, 16), done: 55, color: '--ch-5' },
    { name: 'Audit fieldwork', start: d(12, 13), end: d(12, 28), done: 0, color: '--ch-6' },
  ],
});

/* ---------- Recurring revenue moves ---------- */
V.xy($('#fdMrr'), {
  label: 'Recurring revenue moves each month',
  labels: MRR_MONTHS.map((m) => monthName(m.month)),
  legend: $('#fdMrrL'),
  money: true,
  stacked: true,
  series: [
    { name: 'New plans', type: 'bar', color: '--ch-1', values: MRR_MONTHS.map((m) => m.new) },
    { name: 'Upgrades', type: 'bar', color: '--ch-2', values: MRR_MONTHS.map((m) => m.expansion) },
    { name: 'Downgrades', type: 'line', color: '--warn', values: MRR_MONTHS.map((m) => m.contraction) },
    { name: 'Cancelled', type: 'line', color: '--bad', values: MRR_MONTHS.map((m) => m.churn) },
  ],
});

/* ---------- Payments due ---------- */
const DUE = [
  ['Linen Works Ltd', 'Stock: 600 pillowcases', 14800, 1],
  ['HMRC', 'PAYE and National Insurance', 11200, 2],
  ['Northgate Estates', 'Warehouse rent, January', 12500, 5],
  ['Royal Mail', 'Delivery account', 6240, 7],
  ['Kiln & Co', 'Stock: stoneware mugs', 8930, 9],
  ['Adobe', 'Software, yearly renewal', 2690, 12],
];
render(
  $('#fdDue'),
  html`${DUE.map(([who, what, amount, days]) => {
    const on = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + days);
    return html`<li>
      <span class="pj-date ${days <= 3 ? 'is-soon' : ''}"><b>${on.getDate()}</b><small>${when(on).split(' ')[0]}</small></span>
      <span class="rec"
        ><span><b>${who}</b><small>${what}</small></span></span
      >
      <span class="fd-amt num">${money0(amount)}<small>${days === 1 ? 'Tomorrow' : `In ${plural(days, 'day')}`}</small></span>
    </li>`;
  })}`,
);
