/**
 * Add or edit a customer. With ?id= the form opens filled in. Trade customers get company and VAT fields;
 * switching on marketing asks the person to confirm the customer agreed; the postcode label follows the
 * country (ZIP code, Eircode…); the preview follows every field; the save bar says when there are changes.
 * Checked by components/forms.js, which fires ombri:valid. Loads after js/ombri.min.js.
 */
import { customer, param } from '../apps/shop.js';
import { setTags } from '../apps/ui.js';

const { dom, toast, shapes } = window.Ombri;
const { $, html, render, icon, initials } = dom;

const form = $('#ceForm');
const f = (n) => form.elements.namedItem(n);
const c = customer(param('id'));

if (c) {
  document.title = `Edit ${c.name} · Ombri`;
  $('#ceTitle').textContent = `Edit ${c.name}`;
  $('#ceSub').textContent = `Customer since ${c.since.getFullYear()} · ${c.orders} ${c.orders === 1 ? 'order' : 'orders'}`;
  const crumb = $('.crumbs [aria-current="page"]');
  if (crumb) crumb.textContent = 'Edit';
  f('first').value = c.first;
  f('last').value = c.name.split(' ').slice(1).join(' ');
  f('email').value = c.email;
  f('phone').value = c.phone;
  f('country').value = c.country;
  f('street').value = c.street;
  f('city').value = c.city;
  f('post').value = c.postcode;
  f('mkEmail').checked = c.subscribed;
  f('mkSms').checked = c.sms;
  f('note').value = c.note;
  if (c.tags.includes('Wholesale')) $('#ceTypeW').checked = true;
  setTags($('#ceTagIn').closest('[data-tags]'), c.tags);
}

const POST = { 'United States': 'ZIP code', Ireland: 'Eircode', Japan: 'Postal code', Canada: 'Postal code', Australia: 'Postcode' };
let asked = false;
function sync() {
  const trade = $('#ceTypeW').checked;
  $('#ceTrade').hidden = !trade;
  $('#cePostL').textContent = POST[f('country').value] || 'Postcode';
  // new consent on a new customer needs the person to say the customer agreed
  const wants = (f('mkEmail').checked || f('mkSms').checked) && !(c && (c.subscribed || c.sms));
  $('#ceConsentRow').hidden = !wants;
  $('#ceConsent').required = wants;
  const name =
    [f('first').value, f('last').value]
      .map((s) => s.trim())
      .filter(Boolean)
      .join(' ') || 'New customer';
  const tags = (f('tags').value || '').split(',').filter(Boolean);
  render(
    $('#cePrev'),
    html`<span class="av av-lg ${c ? `tone-${(c.i % 5) + 1}` : 'tone-3'}" data-shape="flower" aria-hidden="true"
        >${initials(name) || '?'}</span
      >
      <span class="mini-t"
        ><b>${name}</b><small>${f('email').value || 'No email yet'}</small
        ><small>${icon('map-pin')}${[f('city').value, f('country').value].filter(Boolean).join(', ')}</small></span
      >
      <span class="ce-prev-tags"
        >${trade ? html`<span class="badge badge-soft-accent">Trade</span>` : ''}${tags.map((t) => html`<span class="badge badge-soft-neutral">${t}</span>`)}${
          f('mkEmail').checked ? html`<span class="badge badge-soft-positive">Subscribed</span>` : ''
        }</span
      >`,
  );
  shapes.apply($('#cePrev'));
}

let changed = false;
const bar = $('#ceBar');
form.addEventListener('input', () => {
  if (!changed) {
    changed = true;
    bar.classList.add('is-dirty');
    $('#ceBarNote').textContent = 'Unsaved changes';
  }
  sync();
});
form.addEventListener('change', (e) => {
  form.dispatchEvent(new Event('input'));
  if ((e.target.id === 'ceMk1' || e.target.id === 'ceMk2') && e.target.checked && !asked && !$('#ceConsentRow').hidden) {
    asked = true;
    $('#ceConsent').focus();
  }
});
window.addEventListener('beforeunload', (e) => {
  if (changed) e.preventDefault();
});
form.addEventListener('ombri:valid', () => {
  changed = false;
  bar.classList.remove('is-dirty');
  const name = [f('first').value, f('last').value].join(' ').trim();
  $('#ceBarNote').textContent = 'Saved';
  toast(`${name} saved${f('invite').checked ? ` and invited by email` : ''}. Nothing leaves your browser on this sample page.`);
});

sync();
$('#ceBarNote').textContent = c ? 'All changes saved' : 'No changes yet';
