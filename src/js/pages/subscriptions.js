/**
 * Subscriptions (sample data from apps/finance.js and apps/crm.js): figures, the three trade plans with their
 * subscribers, a table of subscriptions with status chips, plan and cycle filters, bulk reminders and cancel,
 * and row actions to change plan (with the price difference shown), pause, resume or cancel, each with Undo.
 * Below: recurring revenue over the year and renewals in the next 30 days. Loads after js/ombri.min.js.
 *
 * Icons used here: i-repeat i-users i-hourglass i-trending-down i-check i-pause i-play i-x i-mail
 * i-arrow-left-right i-credit-card i-tag i-landmark i-circle-check
 */
import { TODAY, when, plural } from '../apps/shop.js';
import { company, logo } from '../apps/crm.js';
import { PLANS, SUBS, MRR_MONTHS, SUB_STATUS, plan, mrrOf, subStatusTag, cardText, monthName, money0 } from '../apps/finance.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, viz: V } = window.Ombri;
const { $, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const STATUSES = Object.keys(SUB_STATUS);
const state = { status: 'all', q: '', plan: '', cycle: '' };
const daysTo = (d) => Math.round((d - TODAY) / 86400000);
const mrrTotal = () => SUBS.reduce((s, x) => s + mrrOf(x), 0);

/* ---------- Stats ---------- */
function drawStats() {
  const live = SUBS.filter((s) => s.status === 'active' || s.status === 'past_due');
  stats($('#sbStats'), [
    {
      label: 'Recurring a month',
      value: money0(mrrTotal()),
      change: '+4%',
      icon: 'repeat',
      spark: MRR_MONTHS.map((m) => m.end),
      note: `${money0(mrrTotal() * 12)} a year`,
    },
    {
      label: 'Paying customers',
      value: String(live.length),
      change: '+2',
      icon: 'users',
      spark: [7, 7, 8, 8, 8, 9, 9, 9, 10, live.length],
      sparkType: 'bar',
      note: `${SUBS.filter((s) => s.status === 'past_due').length} with a payment due`,
    },
    {
      label: 'Trials',
      value: String(SUBS.filter((s) => s.status === 'trialing').length),
      icon: 'hourglass',
      spark: [1, 0, 2, 1, 1, 2, 3, 2, 1, 2],
      note: 'Each trial lasts 14 days',
    },
    {
      label: 'Cancelled this year',
      value: '4.1%',
      change: '−0.6 pts',
      trend: 'down',
      icon: 'trending-down',
      spark: [6, 5.8, 5.5, 5.4, 5.1, 5, 4.8, 4.6, 4.4, 4.1],
      note: 'Of plans, each month on average',
    },
  ]);
}

/* ---------- Plans ---------- */
function drawPlans() {
  const total = mrrTotal() || 1;
  render(
    $('#sbPlans'),
    html`${PLANS.map((p) => {
      const on = SUBS.filter((s) => s.plan === p.id && s.status !== 'cancelled');
      const mrr = on.reduce((s, x) => s + mrrOf(x), 0);
      return html`<li class="rcard sb-plan" data-var-c="var(${p.color})">
        <div class="rcard-top">
          <h3 class="rcard-t">${p.name}</h3>
          <span class="sb-price"><b class="num">$${p.price}</b><small>a month, or $${p.yearly} billed yearly</small></span>
        </div>
        <p class="sb-about">${p.about}</p>
        <dl class="rcard-figs">
          <div>
            <dt>Subscribers</dt>
            <dd>${on.length}</dd>
          </div>
          <div>
            <dt>Recurring</dt>
            <dd>${money0(mrr)} a month</dd>
          </div>
        </dl>
        <div class="sb-share" role="img" aria-label="${Math.round((mrr / total) * 100)}% of recurring revenue">
          <i data-var-w="${(mrr / total) * 100}%"></i>
        </div>
        <ul class="sb-feat list-unstyled mb-0">
          ${p.features.map((f) => html`<li>${icon('circle-check')}${f}</li>`)}
        </ul>
      </li>`;
    })}`,
  );
}

/* ---------- Filters ---------- */
PLANS.forEach((p) => $('#sbPlan').append(new Option(p.name, p.id)));
function base(s) {
  const q = fold(state.q.trim());
  if (q && !fold(`${company(s.company).name} ${s.id}`).includes(q)) return false;
  if (state.plan && s.plan !== state.plan) return false;
  return !state.cycle || s.cycle === state.cycle;
}
function drawChips() {
  const seen = SUBS.filter(base);
  render(
    $('#sbChips'),
    html`${['all', ...STATUSES].map(
      (s) =>
        html`<button type="button" class="app-chip" data-status="${s}" aria-pressed="${String(state.status === s)}">
          ${s === 'all' ? 'All' : SUB_STATUS[s]}<small>${s === 'all' ? seen.length : seen.filter((x) => x.status === s).length}</small>
        </button>`,
    )}`,
  );
}

/* ---------- Changing a subscription, with Undo ---------- */
function change(rows, patch, say) {
  const was = rows.map((s) => [s, { status: s.status, plan: s.plan, cycle: s.cycle }]);
  rows.forEach((s) => Object.assign(s, typeof patch === 'function' ? patch(s) : patch));
  paint();
  toast(say, {
    undo: () => {
      was.forEach(([s, w]) => Object.assign(s, w));
      paint();
    },
  });
}

/* ---------- Table ---------- */
const grid = table($('#sbTable'), {
  label: 'Subscriptions',
  rows: [],
  pageSizes: [10, 20],
  select: true,
  columnsMenu: true,
  export: { file: 'northwind-subscriptions', title: 'Northwind subscriptions' },
  columns: [
    {
      key: 'company',
      label: 'Customer',
      sort: true,
      toggle: false,
      sortValue: (s) => company(s.company).name,
      cell: (s) =>
        html`<span class="rec"
          >${logo(company(s.company), 'av-sm')}<span><b>${company(s.company).name}</b><small>${s.id}</small></span></span
        >`,
      csv: (s) => company(s.company).name,
    },
    {
      key: 'plan',
      label: 'Plan',
      sort: true,
      sortValue: (s) => PLANS.findIndex((p) => p.id === s.plan),
      cell: (s) => html`<span class="sb-plan-t" data-var-c="var(${plan(s.plan).color})"><i></i>${plan(s.plan).name}</span>`,
      csv: (s) => plan(s.plan).name,
    },
    { key: 'status', label: 'Status', sort: true, cell: (s) => subStatusTag(s.status), csv: (s) => SUB_STATUS[s.status] },
    {
      key: 'mrr',
      label: 'A month',
      sort: true,
      align: 'end',
      sortValue: (s) => mrrOf(s),
      cell: (s) => html`<span class="num">${money0(mrrOf(s))}</span>`,
      csv: (s) => mrrOf(s),
    },
    {
      key: 'cycle',
      label: 'Billed',
      sort: true,
      hide: 'sm',
      cell: (s) => (s.cycle === 'yearly' ? 'Yearly' : 'Monthly'),
      csv: (s) => s.cycle,
    },
    {
      key: 'renews',
      label: 'Renews',
      sort: true,
      hide: 'md',
      sortValue: (s) => s.renews.getTime(),
      cell: (s) =>
        s.status === 'cancelled'
          ? html`<span class="sb-none">Ended</span>`
          : html`<span class="${daysTo(s.renews) <= 7 ? 'sb-soon' : ''}">${when(s.renews)}</span>`,
      csv: (s) => s.renews.toISOString().slice(0, 10),
    },
    { key: 'card', label: 'Pays by', hide: 'md', cell: (s) => cardText(s), csv: (s) => s.card },
    { key: 'seats', label: 'Buyers', sort: true, align: 'end', hidden: true, cell: (s) => String(s.seats), csv: (s) => s.seats },
  ],
  bulk: [
    { id: 'remind', label: 'Send payment reminder', icon: 'mail' },
    { id: 'cancel', label: 'Cancel', icon: 'x', danger: true },
  ],
  onBulk: (id, rows) => {
    if (id === 'remind') {
      const due = rows.filter((s) => s.status === 'past_due');
      toast(due.length ? `Reminder sent to ${plural(due.length, 'customer')} with a payment due` : 'None of these has a payment due');
      return;
    }
    change(rows, { status: 'cancelled' }, `${plural(rows.length, 'subscription')} cancelled`);
  },
  actions: (s) =>
    [
      s.status !== 'cancelled' && { id: 'plan', label: 'Change plan', icon: 'arrow-left-right' },
      s.status === 'active' && { id: 'pause', label: 'Pause', icon: 'pause' },
      s.status === 'paused' && { id: 'resume', label: 'Resume', icon: 'play' },
      s.status === 'cancelled' && { id: 'resume', label: 'Start again', icon: 'play' },
      s.status !== 'cancelled' && { id: 'cancel', label: 'Cancel', icon: 'x' },
    ].filter(Boolean),
  onAction: (id, s) => {
    const name = company(s.company).name;
    if (id === 'plan') openChange(s);
    else if (id === 'pause') change([s], { status: 'paused' }, `${name} is paused`);
    else if (id === 'resume') change([s], { status: 'active' }, `${name} is active again`);
    else change([s], { status: 'cancelled' }, `${name}’s plan is cancelled`);
  },
  empty: { title: 'No subscriptions match', text: 'Try another status, plan or name.' },
});

function paint() {
  const list = SUBS.filter((s) => base(s) && (state.status === 'all' || s.status === state.status));
  drawChips();
  drawStats();
  drawPlans();
  $('#sbCount').textContent = plural(list.length, 'subscription');
  grid.setRows(list);
  drawRenewals();
}

/* ---------- Tools ---------- */
$('#sbChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-status]');
  if (!b) return;
  state.status = b.dataset.status;
  paint();
  $(`#sbChips [data-status="${state.status}"]`).focus();
});
let timer = 0;
$('#sbQ').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
$('#sbPlan').addEventListener('change', (e) => {
  state.plan = e.target.value;
  paint();
});
$('#sbCycle').addEventListener('change', (e) => {
  state.cycle = e.target.value;
  paint();
});

/* ---------- Change plan ---------- */
let current = null;
render(
  $('#sbTiles'),
  html`<legend class="form-label">Plan</legend>
    ${PLANS.map(
      (p) =>
        html`<div class="tile">
          <input class="form-check-input" type="radio" name="sbPlanPick" id="sbP-${p.id}" value="${p.id}" />
          <label for="sbP-${p.id}"
            ><span class="tile-t"><b>${p.name}</b><small>$${p.price} a month</small></span></label
          >
        </div>`,
    )}`,
);
const pickedPlan = () => $('input[name="sbPlanPick"]:checked').value;
const pickedCycle = () => $('input[name="sbCyc"]:checked').value;
function sayDiff() {
  const p = plan(pickedPlan());
  const now = mrrOf({ ...current, status: 'active' });
  const next = pickedCycle() === 'yearly' ? p.yearly : p.price;
  const d = next - now;
  $('#sbDiff').textContent =
    d === 0
      ? 'No change to what they pay.'
      : `${d > 0 ? 'Up' : 'Down'} ${money0(Math.abs(d))} a month, to ${money0(next)}. The difference for the rest of this period goes on their next invoice on ${when(current.renews)}.`;
}
function openChange(s) {
  current = s;
  render(
    $('#sbChangeWho'),
    html`${logo(company(s.company), 'av-md')}<span
        ><b>${company(s.company).name}</b><small>Now on ${plan(s.plan).name}, billed ${s.cycle}</small></span
      >`,
  );
  $(`#sbP-${s.plan}`).checked = true;
  $(s.cycle === 'yearly' ? '#sbCyc2' : '#sbCyc1').checked = true;
  sayDiff();
  Modal.getOrCreateInstance($('#sbChange')).show();
}
$('#sbChange').addEventListener('change', sayDiff);
$('#sbChangeForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const s = current;
  const to = { plan: pickedPlan(), cycle: pickedCycle() };
  Modal.getInstance($('#sbChange')).hide();
  if (to.plan === s.plan && to.cycle === s.cycle) return;
  change([s], to, `${company(s.company).name} moved to ${plan(to.plan).name}, billed ${to.cycle}`);
});

/* ---------- Recurring revenue ---------- */
V.xy($('#sbMrr'), {
  label: 'Recurring revenue at the end of each month',
  labels: MRR_MONTHS.map((m) => monthName(m.month)),
  legend: $('#sbMrrL'),
  money: true,
  series: [
    { name: 'Recurring a month', type: 'area', color: '--ch-1', values: MRR_MONTHS.map((m) => m.end) },
    { name: 'Goal', type: 'line', dashed: true, color: '--ch-3', values: MRR_MONTHS.map((_, i) => 2200 + i * 70) },
  ],
});

/* ---------- Renewing soon ---------- */
function drawRenewals() {
  const soon = SUBS.filter((s) => s.status !== 'cancelled' && daysTo(s.renews) <= 30).sort((a, b) => a.renews - b.renews);
  render(
    $('#sbRen'),
    soon.length
      ? html`${soon.map((s) => {
          const n = daysTo(s.renews);
          return html`<li>
            <span class="pj-date ${n <= 7 ? 'is-soon' : ''}"
              ><b>${s.renews.getDate()}</b><small>${when(s.renews).split(' ')[0]}</small></span
            >
            <span class="rec"
              ><span
                ><b>${company(s.company).name}</b
                ><small>${plan(s.plan).name} · ${money0(mrrOf({ ...s, status: 'active' }))} a month</small></span
              ></span
            >
            <span class="dated-when">${n <= 1 ? 'Tomorrow' : `In ${plural(n, 'day')}`}</span>
          </li>`;
        })}`
      : html`<li class="sb-none">Nothing renews in the next 30 days.</li>`,
  );
}

paint();
