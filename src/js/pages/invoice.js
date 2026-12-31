/**
 * Invoice page: the invoice named by ?id= as a printable page, its balance, actions that follow its status
 * (send a draft, remind, record a payment), the payment history, the client and a timeline.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-send i-bell i-banknote i-mail i-phone i-copy i-file-text i-eye i-circle-check-big
 */
import { INVOICES, invoice, totals, dueText, paper } from '../apps/billing.js';
import { param, money, when, avatar } from '../apps/shop.js';
import { crumb } from '../apps/ui.js';

const { dom, toast, shapes } = window.Ombri;
const { $, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const inv = invoice(param('id')) || INVOICES.find((x) => x.status === 'Overdue') || INVOICES[0];
const history = [];

document.title = `${inv.no} · Ombri`;
crumb(inv.no);
$('#inTitle').textContent = inv.no;
$('#inSub').textContent = `${inv.company} · issued ${when(inv.issued, true)}`;
$('#inCopy').href = `invoice-edit.html?from=${inv.id}`;
$('#inEdit').href = `invoice-edit.html?id=${inv.id}`;

function paint() {
  const t = totals(inv);
  render($('#inPaper'), paper(inv));
  $('#inEdit').hidden = inv.status !== 'Draft';
  render(
    $('#inDue'),
    html`<small>${inv.status === 'Paid' ? 'Paid in full' : 'Left to pay'}</small>
      <b>${money(inv.status === 'Paid' ? t.total : t.balance)}</b>
      <span class="${/late/.test(dueText(inv)) ? 'late' : ''}">${dueText(inv)}</span>
      <div
        class="progress progress-sm"
        role="progressbar"
        aria-label="Paid so far"
        aria-valuenow="${Math.round((t.paid / t.total) * 100)}"
        aria-valuemin="0"
        aria-valuemax="100"
      >
        <div class="progress-bar w-var bg-positive" data-var-w="${Math.round((t.paid / t.total) * 100)}%"></div>
      </div>
      <small>${money(t.paid)} of ${money(t.total)} paid</small>`,
  );
  const acts = [];
  if (inv.status === 'Draft')
    acts.push(html`<button type="button" class="btn btn-accent" data-act="send">${icon('send')}Send to ${inv.client.first}</button>`);
  if (['Sent', 'Overdue', 'Partly paid'].includes(inv.status)) {
    acts.push(html`<button type="button" class="btn btn-accent" data-act="pay">${icon('banknote')}Record a payment</button>`);
    acts.push(html`<button type="button" class="btn btn-outline-neutral" data-act="remind">${icon('bell')}Send a reminder</button>`);
  }
  if (inv.status === 'Paid')
    acts.push(html`<button type="button" class="btn btn-outline-neutral" data-act="receipt">${icon('mail')}Email the receipt</button>`);
  render($('#inActs'), html`${acts}`);
  render(
    $('#inPays'),
    inv.payments.length
      ? html`${inv.payments.map(
          (p) =>
            html`<li>
              <span class="stat-i tone-2" data-shape="cookie" aria-hidden="true">${icon('circle-check-big')}</span>
              <span class="mini-t"><b>${p.how}</b><small>${when(p.date, true)}</small></span>
              <b class="mini-e">${money(p.amount)}</b>
            </li>`,
        )}`
      : html`<li>
          <span class="mini-t"><b>No payments yet</b><small>Record one when the money arrives.</small></span>
        </li>`,
  );
  const events = [
    [inv.issued, 'Created', 'By Alex Morgan', 'file-text'],
    ...(inv.status !== 'Draft' ? [[new Date(inv.issued.getTime() + 36e5), 'Sent', `To ${inv.client.email}`, 'send']] : []),
    ...(inv.status !== 'Draft' ? [[new Date(inv.issued.getTime() + 864e5), 'Opened', `By ${inv.client.first}`, 'eye']] : []),
    ...(inv.status === 'Overdue'
      ? [[new Date(inv.due.getTime() + 864e5), 'Reminder sent', 'Automatic, the day after the due date', 'bell']]
      : []),
    ...inv.payments.map((p) => [p.date, 'Payment received', `${money(p.amount)} by ${p.how.toLowerCase()}`, 'banknote']),
    ...history,
  ].sort((a, b) => b[0] - a[0]);
  render(
    $('#inTl'),
    html`${events.map(
      ([d, t, s, ic], i) =>
        html`<li class="${i === 0 ? 'now' : ''}">
          <span class="tl-t">${when(d)}</span><span class="tl-d" aria-hidden="true"></span
          ><span><b>${icon(ic)} ${t}</b><small>${s}</small></span>
        </li>`,
    )}`,
  );
  shapes.apply($('#inPays'));
}

render(
  $('#inClient'),
  html`${avatar(inv.client, 'av-lg')}<span class="mini-t"
      ><b>${inv.company}</b><small>${inv.client.name}, ${inv.client.city}</small></span
    >`,
);
render(
  $('#inContact'),
  html`<li>
      ${icon('mail')}<a href="mailto:${inv.client.email}">${inv.client.email}</a
      ><button type="button" class="btn btn-light btn-icon btn-sm" data-copy-text="${inv.client.email}" aria-label="Copy email address">
        ${icon('copy')}
      </button>
    </li>
    <li>
      ${icon('phone')}<a href="tel:${inv.client.phone.replace(/\s/g, '')}">${inv.client.phone}</a
      ><button type="button" class="btn btn-light btn-icon btn-sm" data-copy-text="${inv.client.phone}" aria-label="Copy phone number">
        ${icon('copy')}
      </button>
    </li>`,
);
shapes.apply($('#inClient'));

$('#inActs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (!b) return;
  const now = new Date(2026, 11, 20, 15, 0);
  if (b.dataset.act === 'send') {
    inv.status = 'Sent';
    history.push([now, 'Sent', `To ${inv.client.email}`, 'send']);
    paint();
    toast(`${inv.no} sent to ${inv.client.email}`, {
      undo: () => {
        inv.status = 'Draft';
        history.pop();
        paint();
      },
    });
  } else if (b.dataset.act === 'remind') {
    history.push([now, 'Reminder sent', 'By Alex Morgan', 'bell']);
    paint();
    toast(`Reminder sent to ${inv.client.email}`);
  } else if (b.dataset.act === 'receipt') toast(`Receipt sent to ${inv.client.email}`);
  else {
    const left = totals(inv).balance;
    $('#inPayAmt').max = left;
    $('#inPayAmt').value = left.toFixed(2);
    Modal.getOrCreateInstance($('#inPay')).show();
  }
});
$('#inPayForm').addEventListener('ombri:valid', () => {
  const amount = Number($('#inPayAmt').value);
  const before = [inv.status, inv.payments.slice()];
  inv.payments.push({ date: new Date($('#inPayDate').value), amount, how: $('#inPayHow').value });
  inv.status = totals(inv).balance <= 0.005 ? 'Paid' : 'Partly paid';
  Modal.getOrCreateInstance($('#inPay')).hide();
  paint();
  toast(`${money(amount)} recorded`, {
    undo: () => {
      [inv.status, inv.payments] = before;
      paint();
    },
  });
});
$('#inPrint').addEventListener('click', () => window.print());
paint();
