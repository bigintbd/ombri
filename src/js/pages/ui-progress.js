/**
 * Progress and loading page (UI > Components > Progress and loading). Ring meters take their value
 * from data-meter (shared inputs module); this file only swaps the skeleton for its content.
 */
const { dom } = window.Ombri;
const { $ } = dom;

const btn = $('#pgSkel');
const skel = $('#pgSkelBox');
const real = $('#pgSkelReal');
btn.addEventListener('click', () => {
  const showing = btn.getAttribute('aria-pressed') === 'true';
  btn.setAttribute('aria-pressed', String(!showing));
  btn.textContent = showing ? 'Show content' : 'Show skeleton';
  skel.hidden = !showing;
  real.hidden = showing;
});
