/**
 * Sign-up in steps: the web address follows the store name until someone edits it themselves.
 * The steps, checks and review are the shared wizard (components/wizard.js).
 */
const { $ } = window.Ombri.dom;

const store = $('#suStore');
const slug = $('#suSlug');
let edited = false;
const toSlug = (s) =>
  s
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 30);

store.addEventListener('input', () => {
  if (!edited) slug.value = toSlug(store.value);
});
slug.addEventListener('input', () => {
  edited = slug.value !== '';
  slug.value = slug.value.toLowerCase();
});
