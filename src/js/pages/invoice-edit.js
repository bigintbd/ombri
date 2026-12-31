/**
 * Invoice editor: client, dates and terms (the due date follows), line items (a product name fills its
 * trade price), quick lines, discount, VAT and notes, beside a live preview of the printed invoice. Three
 * layouts: side by side, form only, preview only. ?id= edits a draft, ?from= starts from a copy.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-trash-2 i-grip-vertical i-arrow-up i-arrow-down
 */
import { INVOICES, invoice, paper, totals } from '../apps/billing.js';
import { CUSTOMERS, PRODUCTS, param, money } from '../apps/shop.js';
import { crumb } from '../apps/ui.js';

const { dom, toast } = window.Ombri;
const { $, $$, html, render, icon } = dom;

const COMPANIES = [...new Map(INVOICES.map((x) => [x.company, x.client])).entries()];
const src = invoice(param('id')) || invoice(param('from'));
const editing = !!invoice(param('id'));
const inv = {
  no: editing ? src.no : `INV-2026-${String(185).padStart(4, '0')}`,
  status: 'Draft',
  company: src ? src.company : '',
  client: src ? src.client : null,
  po: src && editing ? src.po : '',
  issued: new Date(2026, 11, 20),
  terms: src ? src.terms : 30,
  lines: src ? src.lines.map((l) => ({ ...l })) : [{ desc: '', qty: 1, rate: 0 }],
  discount: src ? src.discount : 0,
  tax: 20,
  notes: $('#ieNotes').value,
  payments: [],
};
inv.due = new Date(inv.issued.getTime() + inv.terms * 864e5);

/* ---------- Choices ---------- */
COMPANIES.forEach(([company, c]) => $('#ieClient').append(new Option(`${company} (${c.name})`, company)));
render($('#ieProducts'), html`${PRODUCTS.filter((p) => p.status === 'Active').map((p) => html`<option value="${p.name}"></option>`)}`);
if (src) {
  $('#ieClient').value = inv.company;
  $('#iePo').value = inv.po;
  $('#ieTerms').value = String(inv.terms);
  $('#ieOff').value = inv.discount;
  $('#ieOff').dispatchEvent(new Event('input', { bubbles: true }));
}
if (editing) {
  $('#ieTitle').textContent = `Edit ${inv.no}`;
  document.title = `Edit ${inv.no} · Ombri`;
} else if (src) $('#ieSub').textContent = `A copy of ${src.no}. Dates start from today.`;
if (editing) crumb(`Edit ${inv.no}`);

/* ---------- Lines ---------- */
function lines() {
  render(
    $('#ieLines'),
    html`${inv.lines.map(
      (l, i) =>
        html`<li data-i="${i}">
          <span class="ie-n" aria-hidden="true">${i + 1}</span>
          <div class="ie-desc">
            <label class="visually-hidden" for="ieD${i}">Item ${i + 1}</label>
            <input
              type="text"
              class="form-control"
              id="ieD${i}"
              data-k="desc"
              list="ieProducts"
              value="${l.desc}"
              placeholder="What it is"
              autocomplete="off"
              ${i === 0 ? dom.raw('required') : ''}
            />
          </div>
          <div class="ie-qty">
            <label class="visually-hidden" for="ieQ${i}">Quantity of item ${i + 1}</label
            ><input type="number" class="form-control" id="ieQ${i}" data-k="qty" min="1" value="${l.qty}" />
          </div>
          <div class="ie-rate">
            <label class="visually-hidden" for="ieR${i}">Price of item ${i + 1}</label>
            <div class="input-group">
              <span class="input-group-text">$</span
              ><input type="number" class="form-control" id="ieR${i}" data-k="rate" min="0" step="0.01" value="${l.rate.toFixed(2)}" />
            </div>
          </div>
          <output class="ie-amt" data-amt>${money(l.qty * l.rate)}</output>
          <span class="ie-move">
            <button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-mv="-1"
              aria-label="Move item ${i + 1} up"
              ${i === 0 ? dom.raw('disabled') : ''}
            >
              ${icon('arrow-up')}</button
            ><button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-mv="1"
              aria-label="Move item ${i + 1} down"
              ${i === inv.lines.length - 1 ? dom.raw('disabled') : ''}
            >
              ${icon('arrow-down')}</button
            ><button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-rm
              aria-label="Remove item ${i + 1}"
              ${inv.lines.length === 1 ? dom.raw('disabled') : ''}
            >
              ${icon('trash-2')}
            </button>
          </span>
        </li>`,
    )}`,
  );
}
$('#ieLines').addEventListener('input', (e) => {
  const li = e.target.closest('[data-i]');
  const k = e.target.dataset.k;
  if (!li || !k) return;
  const l = inv.lines[Number(li.dataset.i)];
  l[k] = k === 'desc' ? e.target.value : Number(e.target.value) || 0;
  if (k === 'desc') {
    const p = PRODUCTS.find((x) => x.name === e.target.value);
    if (p) {
      l.rate = Math.round(p.price * 0.7 * 100) / 100;
      l.sku = p.sku;
      $('[data-k="rate"]', li).value = l.rate.toFixed(2);
    } else delete l.sku;
  }
  $('[data-amt]', li).textContent = money(l.qty * l.rate);
  preview();
});
$('#ieLines').addEventListener('click', (e) => {
  const li = e.target.closest('[data-i]');
  if (!li) return;
  const i = Number(li.dataset.i);
  const mv = e.target.closest('[data-mv]');
  if (mv) {
    const to = i + Number(mv.dataset.mv);
    const [l] = inv.lines.splice(i, 1);
    inv.lines.splice(to, 0, l);
    lines();
    preview();
    const again = $(`#ieLines [data-i="${to}"] [data-mv="${mv.dataset.mv}"]`);
    (again.disabled ? $(`#ieLines [data-i="${to}"] [data-k="desc"]`) : again).focus();
  } else if (e.target.closest('[data-rm]')) {
    const [l] = inv.lines.splice(i, 1);
    lines();
    preview();
    toast(`${l.desc || 'Empty line'} removed`, {
      undo: () => {
        inv.lines.splice(i, 0, l);
        lines();
        preview();
      },
    });
    $(`#ieLines [data-i="${Math.min(i, inv.lines.length - 1)}"] [data-k="desc"]`).focus();
  }
});
function addLine(desc = '', rate = 0, qty = 1) {
  const empty = inv.lines.findIndex((l) => !l.desc && !l.rate);
  if (desc && empty >= 0) inv.lines[empty] = { desc, qty, rate };
  else inv.lines.push({ desc, qty, rate });
  lines();
  preview();
  const last = desc && empty >= 0 ? empty : inv.lines.length - 1;
  $(`#ieLines [data-i="${last}"] [data-k="${desc ? 'qty' : 'desc'}"]`).focus();
}
$('#ieAdd').addEventListener('click', () => addLine());
$$('[data-add]').forEach((b) =>
  b.addEventListener('click', () => {
    const [d, r] = b.dataset.add.split('|');
    addLine(d, Number(r));
  }),
);

/* ---------- Preview ---------- */
const short = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
function preview() {
  inv.company = $('#ieClient').value;
  inv.client = (COMPANIES.find(([c]) => c === inv.company) || [])[1] || null;
  inv.po = $('#iePo').value.trim();
  inv.issued = new Date($('#ieIssued').value || '2026-12-20');
  inv.terms = Number($('#ieTerms').value);
  inv.due = new Date(inv.issued.getTime() + inv.terms * 864e5);
  inv.discount = Number($('#ieOff').value);
  inv.tax = Number($('#ieTax').value);
  inv.notes = $('#ieNotes').value.trim();
  $('#ieDue').textContent = short(inv.due);
  render($('#iePaper'), paper({ ...inv, lines: inv.lines.filter((l) => l.desc || l.rate) }));
  const t = totals(inv);
  $('#ieBarNote').textContent =
    `${inv.lines.filter((l) => l.desc).length} items · ${money(t.total)}${inv.company ? ` for ${inv.company}` : ''}`;
}
$('#ieForm').addEventListener('input', (e) => {
  if (!e.target.closest('#ieLines')) preview();
});
$('#ieForm').addEventListener('change', preview);

/* ---------- Layout ---------- */
$('.ie-sw').addEventListener('click', (e) => {
  const b = e.target.closest('[data-lay]');
  if (!b) return;
  $$('.ie-sw [data-lay]').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
  $('#ieWrap').dataset.lay = b.dataset.lay;
});

/* ---------- Save ---------- */
$('#ieForm').addEventListener('ombri:valid', (e) => {
  const send = e.detail.submitter?.value === 'send';
  inv.status = send ? 'Sent' : 'Draft';
  preview();
  toast(send ? `${inv.no} sent to ${inv.client.email}. Nothing leaves this sample page.` : `${inv.no} saved as a draft`);
});

lines();
preview();
void CUSTOMERS;
