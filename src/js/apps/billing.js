/**
 * Sample invoices to trade customers, shared by the invoice list, invoice and invoice editor pages.
 *
 *   INVOICES   newest first: { id, no, client, company, issued, due, lines: [{ desc, qty, rate }], discount (%),
 *              tax (%), status, paid, payments: [{ date, amount, how }], notes, i }
 *   totals(inv)        { sub, off, tax, total, balance }
 *   invoice(id)        one invoice
 *   dueText(inv)       "Due in 5 days", "12 days late", "Paid Dec 3"
 *   statusTag(status)  a badge
 *   STORE              the sender's details for the invoice header
 */
import { CUSTOMERS, PRODUCTS, TODAY, when } from './shop.js';

const { data: D, dom } = window.Ombri;
const { html } = dom;
const r = D.rng(909);

export const STORE = {
  name: 'Northwind Home Ltd',
  lines: ['4 Mill Lane', 'Leeds LS1 4AB', 'United Kingdom'],
  email: 'accounts@northwind.store',
  vat: 'GB 284 1931 07',
  company: 'Company no. 11928374',
  bank: [
    ['Bank', 'Northern Sample Bank'],
    ['Account name', 'Northwind Home Ltd'],
    ['Sort code', '00-00-00'],
    ['Account', '00000000'],
  ],
};
const COMPANIES = [
  'Harbour Interiors',
  'Fjeld Hotel Group',
  'Kettle & Co Cafés',
  'Linden Gift Shop',
  'Atelier Rousseau',
  'Brightside Offices',
  'Moss Wellness Spa',
  'Canalside Florists',
];
const SERVICES = [
  ['Room styling, half day', 240],
  ['Delivery and set-up', 85],
  ['Gift wrapping, per box', 4.5],
];
const days = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);

export const INVOICES = Array.from({ length: 40 }, (_, n) => {
  const client = CUSTOMERS[((n % COMPANIES.length) * 3 + 1) % CUSTOMERS.length];
  const issued = days(TODAY, -Math.round(n * 4.4 + r() * 3));
  const terms = [14, 30, 30, 30, 60][n % 5];
  const due = days(issued, terms);
  const lines = [];
  const count = 2 + Math.floor(r() * 3);
  for (let k = 0; k < count; k++) {
    if (k === count - 1 && r() > 0.5) {
      const [desc, rate] = D.pick(SERVICES, r);
      lines.push({ desc, qty: desc.includes('box') ? 10 + Math.floor(r() * 30) : 1, rate });
    } else {
      const p = D.pick(PRODUCTS, r);
      if (lines.some((l) => l.desc === p.name)) continue;
      lines.push({ desc: p.name, sku: p.sku, qty: 2 + Math.floor(r() * 18), rate: Math.round(p.price * 0.7 * 100) / 100 });
    }
  }
  const inv = {
    id: String(184 - n),
    no: `INV-2026-${String(184 - n).padStart(4, '0')}`,
    client,
    company: COMPANIES[n % COMPANIES.length],
    po: n % 3 === 0 ? `PO-${7000 + n * 13}` : '',
    issued,
    due,
    terms,
    lines,
    discount: n % 4 === 0 ? 5 : 0,
    tax: 20,
    payments: [],
    notes: 'Thank you for your order. Trade prices include a 30% discount on the shop price.',
    i: n,
  };
  const t = totals(inv);
  const late = TODAY > due;
  const paidOn = (after) => {
    const d = days(issued, after);
    return d < TODAY ? d : days(TODAY, -1);
  };
  if (n < 2) inv.status = 'Draft';
  else if (!late) {
    if (n % 6 === 1) {
      inv.status = 'Partly paid';
      inv.payments.push({ date: paidOn(6), amount: Math.round(t.total * 0.4 * 100) / 100, how: 'Bank transfer' });
    } else if (n % 4 === 3) {
      inv.status = 'Paid';
      inv.payments.push({ date: paidOn(3 + Math.floor(r() * 6)), amount: t.total, how: 'Card' });
    } else inv.status = 'Sent';
  } else if (n < 26 && (n % 5 === 2 || n % 7 === 3)) inv.status = 'Overdue';
  else if (n % 9 === 4) {
    inv.status = 'Partly paid';
    inv.payments.push({ date: paidOn(terms - 3), amount: Math.round(t.total * 0.5 * 100) / 100, how: 'Bank transfer' });
  } else {
    inv.status = 'Paid';
    inv.payments.push({ date: paidOn(Math.round(terms * (0.4 + r() * 0.7))), amount: t.total, how: n % 2 ? 'Bank transfer' : 'Card' });
  }
  return inv;
});

export function totals(inv) {
  const sub = inv.lines.reduce((s, l) => s + l.qty * l.rate, 0);
  const off = Math.round(sub * (inv.discount / 100) * 100) / 100;
  const tax = Math.round((sub - off) * (inv.tax / 100) * 100) / 100;
  const total = Math.round((sub - off + tax) * 100) / 100;
  const paid = inv.payments.reduce((s, p) => s + p.amount, 0);
  return { sub, off, tax, total, paid, balance: Math.round((total - paid) * 100) / 100 };
}
export const invoice = (id) => INVOICES.find((x) => x.id === String(id) || x.no === id);

export function dueText(inv) {
  if (inv.status === 'Paid') return `Paid ${when(inv.payments[inv.payments.length - 1].date)}`;
  if (inv.status === 'Draft') return 'Not sent yet';
  const d = Math.round((inv.due - TODAY) / 864e5);
  if (d === 0) return 'Due today';
  return d > 0 ? `Due in ${d} ${d === 1 ? 'day' : 'days'}` : `${-d} ${d === -1 ? 'day' : 'days'} late`;
}
const TONE = { Paid: 'positive', Sent: 'note', Overdue: 'critical', Draft: 'neutral', 'Partly paid': 'caution' };
export const statusTag = (s) => html`<span class="badge badge-dot rounded-pill badge-soft-${TONE[s]}">${s}</span>`;

/* ---------- The invoice as a printable page (invoice page and the editor's preview) ---------- */
const money2 = (v) => `$${dom.fmt(v, 2)}`;
const long = (d) => d.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
/** The invoice drawn as a printable page: used by the invoice page and the editor’s live preview */
export function paper(inv) {
  const t = totals(inv);
  return html`<article class="inv-paper" aria-label="Invoice ${inv.no}">
    <header class="inv-top">
      <div class="inv-brand">
        <span class="inv-logo" aria-hidden="true"></span>
        <div><b>${STORE.name}</b>${STORE.lines.map((l) => html`<span>${l}</span>`)}<span>${STORE.email}</span></div>
      </div>
      <div class="inv-title">
        <h2>Invoice</h2>
        <span class="mono">${inv.no}</span>
        ${statusTag(inv.status)}
      </div>
    </header>
    <div class="inv-meta">
      <div>
        <h3>Bill to</h3>
        <b>${inv.company || 'Choose a client'}</b>
        ${inv.client ? html`<span>For ${inv.client.name}</span><span>${inv.client.street}</span><span>${inv.client.city} ${inv.client.postcode}</span><span>${inv.client.country}</span>` : ''}
      </div>
      <dl>
        <div>
          <dt>Issued</dt>
          <dd>${long(inv.issued)}</dd>
        </div>
        <div>
          <dt>Due</dt>
          <dd>${long(inv.due)}</dd>
        </div>
        <div>
          <dt>Terms</dt>
          <dd>${inv.terms} days</dd>
        </div>
        ${
          inv.po
            ? html`<div>
                <dt>Their order</dt>
                <dd class="mono">${inv.po}</dd>
              </div>`
            : ''
        }
      </dl>
    </div>
    <table class="inv-lines">
      <caption class="visually-hidden">
        What the invoice is for
      </caption>
      <thead>
        <tr>
          <th scope="col">Item</th>
          <th scope="col" class="text-end">Qty</th>
          <th scope="col" class="text-end">Price</th>
          <th scope="col" class="text-end">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${
          inv.lines.length
            ? inv.lines.map(
                (l) =>
                  html`<tr>
                    <td><b>${l.desc || 'Item'}</b>${l.sku ? html`<small class="mono">${l.sku}</small>` : ''}</td>
                    <td class="text-end">${l.qty}</td>
                    <td class="text-end">${money2(l.rate)}</td>
                    <td class="text-end">${money2(l.qty * l.rate)}</td>
                  </tr>`,
              )
            : html`<tr>
                <td colspan="4" class="inv-empty">Add an item</td>
              </tr>`
        }
      </tbody>
    </table>
    <div class="inv-foot">
      <div class="inv-notes">
        ${
          inv.notes
            ? html`<h3>Notes</h3>
                <p>${inv.notes}</p>`
            : ''
        }
        <h3>Pay by bank transfer</h3>
        <dl>
          ${STORE.bank.map(
            ([k, v]) =>
              html`<div>
                <dt>${k}</dt>
                <dd>${v}</dd>
              </div>`,
          )}
          <div>
            <dt>Reference</dt>
            <dd class="mono">${inv.no}</dd>
          </div>
        </dl>
      </div>
      <dl class="sums inv-sums">
        <div>
          <dt>Subtotal</dt>
          <dd>${money2(t.sub)}</dd>
        </div>
        ${
          t.off
            ? html`<div class="is-off">
                <dt>Trade discount<small>${inv.discount}%</small></dt>
                <dd>−${money2(t.off)}</dd>
              </div>`
            : ''
        }
        <div>
          <dt>VAT<small>${inv.tax}%</small></dt>
          <dd>${money2(t.tax)}</dd>
        </div>
        <div class="is-total">
          <dt>Total</dt>
          <dd>${money2(t.total)}</dd>
        </div>
        ${
          t.paid
            ? html`<div>
                  <dt>Paid</dt>
                  <dd>−${money2(t.paid)}</dd>
                </div>
                <div class="inv-due-row">
                  <dt>Left to pay</dt>
                  <dd>${money2(t.balance)}</dd>
                </div>`
            : ''
        }
      </dl>
    </div>
    <footer class="inv-legal">${STORE.name} · ${STORE.company} · VAT ${STORE.vat}</footer>
  </article>`;
}
