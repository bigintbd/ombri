/**
 * Buttons page (UI > Components > Buttons). Bootstrap runs the toggles and menus from their data
 * attributes; this file only wires the button that shows it is busy.
 */
const { dom, toast } = window.Ombri;
const { $ } = dom;

const busy = $('[data-busy-demo]');
busy.addEventListener('click', () => {
  if (busy.getAttribute('aria-busy') === 'true') return;
  const spin = busy.querySelector('.spinner-border');
  busy.setAttribute('aria-busy', 'true');
  spin.classList.remove('d-none');
  setTimeout(() => {
    busy.removeAttribute('aria-busy');
    spin.classList.add('d-none');
    toast('Saved');
  }, 1400);
});
