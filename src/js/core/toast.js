/**
 * Toasts: one short status message at a time, with an optional Undo.
 * createToast(host, className) returns show(message, { undo, ms }).
 * The page toast sits at the foot of the page. The customizer makes its own inside its dialog,
 * because a modal dialog's top layer would cover the page one.
 */
import { html, render } from './dom.js';
import { t } from './i18n.js';

export function createToast(host, className) {
  const el = document.createElement('div');
  el.className = className;
  el.setAttribute('role', 'status');
  el.setAttribute('aria-live', 'polite');
  host.appendChild(el);
  let timer = 0;
  let undoFn = null;

  function hide() {
    clearTimeout(timer);
    el.classList.remove('on');
    undoFn = null;
  }
  function show(message, { undo = null, ms = undo ? 7000 : 3400 } = {}) {
    clearTimeout(timer);
    undoFn = undo;
    render(el, html`<span>${message}</span>${undo ? html`<button type="button" data-toast-undo>${t('toast.undo')}</button>` : ''}`);
    el.classList.add('on');
    timer = setTimeout(hide, ms);
  }
  el.addEventListener('click', (e) => {
    if (!e.target.closest('[data-toast-undo]') || !undoFn) return;
    const fn = undoFn;
    hide();
    fn();
  });
  return Object.assign(show, { hide, element: el });
}
