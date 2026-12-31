/**
 * Loading and empty states, exposed as Ombri.states.
 *
 *   loading(el, ms)  shows a shimmer skeleton over el for ms, then resolves; with reduced motion it resolves at once
 *   empty(el, { scene, icon, title, text, action: { label, run } })  writes an empty state into el, with a scene
 *                    drawing (core/scenes.js: box by default, search for no results); give icon instead for a small icon
 *
 * Icons used here: whichever icon an empty state names
 */
import { $, html, raw, render, icon, reducedMotion } from '../core/dom.js';
import { scene } from '../core/scenes.js';
import { applyShapes } from '../core/shapes.js';

export function loading(el, ms = 700) {
  if (reducedMotion()) return Promise.resolve();
  el.classList.add('is-loading');
  el.setAttribute('aria-busy', 'true');
  return new Promise((done) =>
    setTimeout(() => {
      el.classList.remove('is-loading');
      el.removeAttribute('aria-busy');
      done();
    }, ms),
  );
}

export function empty(el, o) {
  render(
    el,
    html`<div class="empty">
      ${
        o.icon
          ? html`<span class="empty-i" data-shape="cookie">${icon(o.icon, '')}</span>`
          : html`<span class="empty-pic">${raw(scene(o.scene || 'box'))}</span>`
      }<b>${o.title}</b>
      ${o.text ? html`<p>${o.text}</p>` : ''}
      ${o.action ? html`<button type="button" class="btn btn-neutral btn-sm">${o.action.label}</button>` : ''}
    </div>`,
  );
  applyShapes(el);
  if (o.action) $('.empty .btn', el).addEventListener('click', o.action.run);
}
