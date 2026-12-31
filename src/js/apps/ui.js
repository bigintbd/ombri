/**
 * Small helpers the app pages share for fields that the shared script switched on at load.
 *
 *   setTags(box, values)      fill a [data-tags] field the way a person would (so its own list, hidden input
 *                             and change event stay right)
 *   setCombo(input, value)    pick the option with that data-value in a [data-combo] field
 *   tabGo(scope)              buttons with data-tab-go="#tabId" open that Bootstrap tab and focus it
 *   fold(text)                lower case with accents taken off, so a search for "jose" finds "José"
 *   words(text)               the folded text split into words (letters, digits and hyphens)
 *   crumb(text)               name the current page in the breadcrumb, for pages that show one record
 */
const { $, $$ } = window.Ombri.dom;

export function setTags(box, values) {
  const input = $('.tag-in', box);
  const press = (key) => input.dispatchEvent(new KeyboardEvent('keydown', { key, bubbles: true }));
  while ($('.tag-list li', box)) {
    input.value = '';
    press('Backspace');
  }
  values.forEach((v) => {
    input.value = v;
    press('Enter');
  });
  input.value = '';
}

export function setCombo(input, value) {
  $$(`#${input.getAttribute('aria-controls')} [role="option"]`)
    .find((x) => x.dataset.value === value)
    ?.click();
}

export function tabGo(scope = document) {
  scope.addEventListener('click', (e) => {
    const go = e.target.closest('[data-tab-go]');
    if (!go) return;
    const tab = $(go.dataset.tabGo);
    window.bootstrap.Tab.getOrCreateInstance(tab).show();
    tab.focus();
    tab.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
}

export const fold = (s) =>
  String(s)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '');

export const words = (s) =>
  fold(s)
    .replace(/[^a-z0-9\s-]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

export function crumb(text) {
  const here = $('.crumbs [aria-current="page"]');
  if (here) here.textContent = text;
}
