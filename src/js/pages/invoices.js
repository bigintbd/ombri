/**
 * Invoices: status chips, search and payment terms filter a data table with balances and due dates.
 * Reminders, recording payments (full or part), duplicating and deleting drafts work with Undo; below are
 * money in by month, how late unpaid invoices are and who owes the most. Loads after js/ombri.min.js.
 *
 * Icons used here: i-file-text i-hourglass i-circle-alert i-circle-check-big i-eye i-pencil i-send i-copy
 * i-trash-2 i-banknote i-printer i-bell
 */
import { INVOICES, totals, dueText, statusTag, paper } from '../apps/billing.js';
import { printSheets } from '../apps/print.js';
import { TODAY, money, when, avatar, plural, csv, download } from '../apps/shop.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, viz: V, data: D, shapes } = window.Ombri;
const { $, html, render } = dom;
const { Modal } = window.bootstrap;

const state = { chip: 'all', q: '', terms: '' };
const CHIPS = [
  ['all', 'All', () => true],
  ['Draft', 'Drafts', (x) => x.status === 'Draft'],
  ['open', 'Waiting', (x) => x.status === 'Sent' || x.status === 'Partly paid'],
  ['Overdue', 'Overdue', (x) => x.status === 'Overdue'],
  ['Paid', 'Paid', (x) => x.status === 'Paid'],
];

function drawStats() {
  const open = INVOICES.filter((x) => x.status !== 'Paid' && x.status !== 'Draft');
  const late = INVOICES.filter((x) => x.status === 'Overdue');
  const paid = INVOICES.filter((x) => x.status === 'Paid' && (TODAY - x.payments.at(-1).date) / 864e5 <= 30);
  const daysToPay = INVOICES.filter((x) => x.status === 'Paid').map((x) => (x.payments.at(-1).date - x.issued) / 864e5);
  stats($('#ivStats'), [
    {
      label: 'Still to come in',
      value: money(
        open.reduce((s, x) => s + totals(x).balance, 0),
        0,
      ),
      change: '+12%',
      icon: 'hourglass',
      spark: [8, 9, 11, 10, 12, 13, 12, 14, 15, 16],
      note: plural(open.length, 'invoice'),
    },
    {
      label: 'Overdue',
      value: money(
        late.reduce((s, x) => s + totals(x).balance, 0),
        0,
      ),
      change: `${late.length}`,
      good: false,
      icon: 'circle-alert',
      spark: [2, 3, 2, 4, 3, 3, 4, 5, 4, 5],
      sparkType: 'bar',
      note: 'Send a reminder from the row menu',
    },
    {
      label: 'Paid, last 30 days',
      value: money(
        paid.reduce((s, x) => s + totals(x).total, 0),
        0,
      ),
      change: '+8.6%',
      icon: 'circle-check-big',
      spark: [20, 22, 21, 24, 26, 25, 28, 27, 30, 31],
      note: plural(paid.length, 'invoice'),
    },
    {
      label: 'Days to get paid',
      value: String(Math.round(daysToPay.reduce((s, d) => s + d, 0) / Math.max(1, daysToPay.length))),
      change: '−3 days',
      trend: 'down',
      good: true,
      icon: 'file-text',
      spark: [24, 23, 22, 22, 21, 19, 20, 18, 18, 17],
      note: 'On average, after the invoice date',
    },
  ]);
}

const grid = table($('#ivTable'), {
  label: 'Invoices',
  rows: [],
  pageSizes: [10, 20, 30],
  select: true,
  columnsMenu: true,
  density: true,
  columns: [
    {
      key: 'no',
      label: 'Invoice',
      sort: true,
      toggle: false,
      sortValue: (x) => Number(x.id),
      cell: (x) => html`<a class="iv-no" href="invoice.html?id=${x.id}">${x.no}</a>`,
    },
    {
      key: 'company',
      label: 'Client',
      sort: true,
      cell: (x) =>
        html`<span class="dt-who"
          >${avatar(x.client, 'av-sm')}<span><b>${x.company}</b><small>${x.client.name}</small></span></span
        >`,
    },
    { key: 'issued', label: 'Issued', sort: true, hide: 'md', sortValue: (x) => x.issued.getTime(), cell: (x) => when(x.issued) },
    {
      key: 'due',
      label: 'Due',
      sort: true,
      sortValue: (x) => x.due.getTime(),
      cell: (x) =>
        html`<span class="iv-due ${/late/.test(dueText(x)) ? 'late' : ''}"><b>${when(x.due)}</b><small>${dueText(x)}</small></span>`,
    },
    {
      key: 'total',
      label: 'Amount',
      sort: true,
      align: 'end',
      sortValue: (x) => totals(x).total,
      cell: (x) => html`<span class="num">${money(totals(x).total)}</span>`,
    },
    {
      key: 'balance',
      label: 'Balance',
      sort: true,
      align: 'end',
      hide: 'sm',
      sortValue: (x) => totals(x).balance,
      cell: (x) =>
        totals(x).balance
          ? html`<span class="num fw-bold">${money(totals(x).balance)}</span>`
          : html`<span class="num text-body-secondary">$0.00</span>`,
    },
    { key: 'status', label: 'Status', sort: true, cell: (x) => statusTag(x.status) },
  ],
  bulk: [
    { id: 'remind', label: 'Send reminders', icon: 'bell' },
    { id: 'paid', label: 'Mark paid in full', icon: 'circle-check-big' },
    { id: 'print', label: 'Print', icon: 'printer' },
  ],
  onBulk: (id, rows) => {
    if (id === 'remind') {
      const can = rows.filter((x) => x.status === 'Overdue' || x.status === 'Sent' || x.status === 'Partly paid');
      toast(can.length ? `${plural(can.length, 'reminder')} sent` : 'None of those are waiting for money');
    } else if (id === 'paid') {
      const can = rows.filter((x) => x.status !== 'Paid' && x.status !== 'Draft');
      const before = can.map((x) => [x.status, x.payments.slice()]);
      can.forEach((x) => {
        x.payments.push({ date: TODAY, amount: totals(x).balance, how: 'Bank transfer' });
        x.status = 'Paid';
      });
      paint();
      toast(`${plural(can.length, 'invoice')} marked paid`, {
        undo: () => {
          can.forEach((x, i) => ([x.status, x.payments] = before[i]));
          paint();
        },
      });
    } else printSheets(rows.map(paper));
  },
  actions: (x) => [
    { id: 'view', label: 'View', icon: 'eye' },
    ...(x.status === 'Draft'
      ? [
          { id: 'edit', label: 'Edit', icon: 'pencil' },
          { id: 'send', label: 'Send', icon: 'send' },
        ]
      : []),
    ...(['Sent', 'Overdue', 'Partly paid'].includes(x.status)
      ? [
          { id: 'pay', label: 'Record a payment', icon: 'banknote' },
          { id: 'remind', label: 'Send a reminder', icon: 'bell' },
        ]
      : []),
    { id: 'copy', label: 'Duplicate', icon: 'copy' },
    ...(x.status === 'Draft' ? [{ id: 'delete', label: 'Delete', icon: 'trash-2', danger: true }] : []),
  ],
  onAction: (id, x) => {
    if (id === 'view') window.location.href = `invoice.html?id=${x.id}`;
    else if (id === 'edit') window.location.href = `invoice-edit.html?id=${x.id}`;
    else if (id === 'copy') window.location.href = `invoice-edit.html?from=${x.id}`;
    else if (id === 'pay') askPay(x);
    else if (id === 'remind') toast(`Reminder for ${x.no} sent to ${x.client.email}`);
    else if (id === 'send') {
      x.status = 'Sent';
      paint();
      toast(`${x.no} sent to ${x.client.email}`, {
        undo: () => {
          x.status = 'Draft';
          paint();
        },
      });
    } else if (id === 'delete') {
      const i = INVOICES.indexOf(x);
      INVOICES.splice(i, 1);
      paint();
      toast(`${x.no} deleted`, {
        undo: () => {
          INVOICES.splice(i, 0, x);
          paint();
        },
      });
    }
  },
  empty: { title: 'No invoices match', text: 'Try another number, client or status.' },
});

/* ---------- Record a payment ---------- */
let paying = null;
function askPay(x) {
  paying = x;
  const b = totals(x).balance;
  $('#ivPayFor').textContent = `${x.no} for ${x.company}: ${money(b)} left to pay`;
  $('#ivPayAmt').max = b;
  $('#ivPayAmt').value = b.toFixed(2);
  Modal.getOrCreateInstance($('#ivPay')).show();
}
$('#ivPayForm').addEventListener('ombri:valid', () => {
  const x = paying;
  const amount = Number($('#ivPayAmt').value);
  const before = [x.status, x.payments.slice()];
  x.payments.push({ date: new Date($('#ivPayDate').value), amount, how: $('#ivPayHow').value });
  x.status = totals(x).balance <= 0.005 ? 'Paid' : 'Partly paid';
  Modal.getOrCreateInstance($('#ivPay')).hide();
  paint();
  toast(`${money(amount)} recorded on ${x.no}`, {
    undo: () => {
      [x.status, x.payments] = before;
      paint();
    },
  });
});

/* ---------- Charts ---------- */
function charts() {
  const months = Array.from({ length: 6 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth() - 5 + i, 1));
  const inMonth = (x, m) => x.issued.getFullYear() === m.getFullYear() && x.issued.getMonth() === m.getMonth();
  V.xy($('#ivMonths'), {
    label: 'Invoiced amounts by month: paid and still owed',
    labels: months.map((m) => D.label(m, 'month')),
    legend: $('#ivMonthsL'),
    money: true,
    stacked: true,
    series: [
      {
        name: 'Paid',
        type: 'bar',
        color: '--ch-1',
        values: months.map((m) => Math.round(INVOICES.filter((x) => inMonth(x, m)).reduce((s, x) => s + totals(x).paid, 0))),
      },
      {
        name: 'Still owed',
        type: 'bar',
        color: '--ch-6',
        values: months.map((m) =>
          Math.round(INVOICES.filter((x) => inMonth(x, m) && x.status !== 'Draft').reduce((s, x) => s + totals(x).balance, 0)),
        ),
      },
    ],
  });
  const unpaid = INVOICES.filter((x) => ['Sent', 'Overdue', 'Partly paid'].includes(x.status));
  const late = (x) => (TODAY - x.due) / 864e5;
  const buckets = [
    ['Not due yet', (x) => late(x) <= 0],
    ['1 to 30 days', (x) => late(x) > 0 && late(x) <= 30],
    ['31 to 60 days', (x) => late(x) > 30 && late(x) <= 60],
    ['Over 60 days', (x) => late(x) > 60],
  ];
  V.hbar($('#ivAge'), {
    label: 'Unpaid balances by how late they are',
    labels: buckets.map(([n]) => n),
    money: true,
    series: [
      {
        name: 'Unpaid',
        color: '--ch-4',
        values: buckets.map(([, f]) => Math.round(unpaid.filter(f).reduce((s, x) => s + totals(x).balance, 0))),
      },
    ],
  });
  const by = new Map();
  unpaid.forEach((x) => {
    if (!by.has(x.company)) by.set(x.company, { x, sum: 0 });
    by.get(x.company).sum += totals(x).balance;
  });
  render(
    $('#ivOwe'),
    html`${[...by.values()]
      .sort((a, b) => b.sum - a.sum)
      .slice(0, 5)
      .map(
        ({ x, sum }) =>
          html`<li>
            ${avatar(x.client, 'av-sm')}<span class="mini-t"><b>${x.company}</b><small>${x.client.name}</small></span
            ><b class="mini-e">${money(sum, 0)}</b>
          </li>`,
      )}`,
  );
  shapes.apply($('#ivOwe'));
}

/* ---------- Paint ---------- */
function paint() {
  const q = fold(state.q.trim());
  const pool = INVOICES.filter(
    (x) => (!q || fold(`${x.no} ${x.company} ${x.client.name} ${x.po}`).includes(q)) && (!state.terms || String(x.terms) === state.terms),
  );
  const list = pool.filter(CHIPS.find(([k]) => k === state.chip)[2]);
  render(
    $('#ivChips'),
    html`${CHIPS.map(([k, label, test]) => html`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">${label}<small>${pool.filter(test).length}</small></button>`)}`,
  );
  $('#ivCount').textContent = `${plural(list.length, 'invoice')} · ${money(
    list.reduce((s, x) => s + totals(x).total, 0),
    0,
  )}`;
  grid.setRows(list);
  drawStats();
  charts();
}
let typing;
$('#ivQ').addEventListener('input', (e) => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
$('#ivTerms').addEventListener('change', (e) => {
  state.terms = e.target.value;
  paint();
});
$('#ivChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-chip]');
  if (!b) return;
  state.chip = b.dataset.chip;
  paint();
  $(`#ivChips [data-chip="${state.chip}"]`).focus();
});
$('#ivExport').addEventListener('click', () => {
  download(
    'northwind-invoices.csv',
    csv(INVOICES, [
      ['Invoice', (x) => x.no],
      ['Client', (x) => x.company],
      ['Contact', (x) => x.client.name],
      ['Issued', (x) => x.issued.toISOString().slice(0, 10)],
      ['Due', (x) => x.due.toISOString().slice(0, 10)],
      ['Amount', (x) => totals(x).total.toFixed(2)],
      ['Balance', (x) => totals(x).balance.toFixed(2)],
      ['Status', (x) => x.status],
    ]),
  );
  toast('Invoices saved as northwind-invoices.csv');
});
paint();
