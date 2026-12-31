/**
 * A packing slip for one order, in the invoice paper's style, for printSheets().
 */
import { STORE } from './billing.js';
import { when } from './shop.js';

const { dom } = window.Ombri;
const { html } = dom;

export function slip(o) {
  const c = o.who;
  return html`<article class="inv-paper slip-paper" aria-label="Packing slip for order ${o.no}">
    <header class="inv-top">
      <div class="inv-brand">
        <span class="inv-logo" aria-hidden="true"></span>
        <div><b>${STORE.name}</b>${STORE.lines.map((l) => html`<span>${l}</span>`)}</div>
      </div>
      <div class="inv-title">
        <h2>Packing slip</h2>
        <span class="mono">${o.no}</span>
      </div>
    </header>
    <div class="inv-meta">
      <div>
        <h3>${o.method === 'Collect in store' ? 'Collecting' : 'Ship to'}</h3>
        <b>${c.name}</b>
        <span>${c.street}</span><span>${c.city} ${c.postcode}</span><span>${c.country}</span>
      </div>
      <dl>
        <div>
          <dt>Ordered</dt>
          <dd>${when(o.date, true)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>${o.method}</dd>
        </div>
        <div>
          <dt>Items</dt>
          <dd>${o.items}</dd>
        </div>
        ${
          o.method !== 'Collect in store'
            ? html`<div>
                <dt>Carrier</dt>
                <dd>${o.carrier}</dd>
              </div>`
            : ''
        }
      </dl>
    </div>
    <table class="inv-lines">
      <caption class="visually-hidden">
        What to pack
      </caption>
      <thead>
        <tr>
          <th scope="col">Item</th>
          <th scope="col">Code</th>
          <th scope="col" class="text-end">Qty</th>
          <th scope="col" class="text-end">Packed</th>
        </tr>
      </thead>
      <tbody>
        ${o.lines.map(
          (l) =>
            html`<tr>
              <td><b>${l.p.name}</b><small>${l.v.colour || ''}${l.v.size ? ` · ${l.v.size}` : ''}</small></td>
              <td class="mono">${l.v.sku}</td>
              <td class="text-end">${l.qty}</td>
              <td class="text-end"><span class="slip-box" aria-hidden="true"></span></td>
            </tr>`,
        )}
      </tbody>
    </table>
    <div class="slip-note">
      ${
        o.note
          ? html`<h3>Note from ${c.first}</h3>
              <p>${o.note}</p>`
          : ''
      }
      <p class="inv-legal">Thank you for shopping with ${STORE.name}. Returns are free within 30 days: keep this slip in the box.</p>
    </div>
  </article>`;
}
