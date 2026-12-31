/**
 * Lightbox, switched on by data attributes: pictures open large in a viewer over the page.
 *
 *   <a href="large.jpg" data-lightbox="spring" data-caption="Linen throw, sand">
 *     <img src="small.jpg" alt="Linen throw in sand">
 *   </a>
 *   <button type="button" data-lightbox="spring" data-caption="…">…a drawing or any picture…</button>
 *
 * Items with the same data-lightbox value form one set that the viewer steps through, in page order. A link's
 * href is shown large (an image); a button shows a copy of what it holds. data-caption, else the picture's alt
 * text, names it.
 *
 * In the viewer: the arrow buttons, the left and right arrow keys (the other way round in right-to-left pages),
 * Home and End, a swipe on touch screens and the thumbnails move between pictures; the zoom button, a double
 * click, + and − and 0 zoom; while zoomed, drag to look around. Escape or the close button shuts it and puts
 * focus back where it was. "ombri:lightbox" fires on the item shown with detail { index, total }.
 *
 * Icons used here: i-x i-chevron-left i-chevron-right i-zoom-in i-zoom-out i-download
 */
import { $, $$, html, render, icon, reducedMotion } from '../core/dom.js';

let dlg = null;
const state = { set: [], at: 0, zoom: 1, x: 0, y: 0, back: null };

function build() {
  dlg = html`<dialog class="lbx" aria-labelledby="lbxCap">
    <div class="lbx-top">
      <span class="lbx-n" id="lbxN"></span>
      <p class="lbx-cap" id="lbxCap"></p>
      <button type="button" class="lbx-b" data-lbx="zoom" aria-pressed="false" aria-label="Zoom in">${icon('zoom-in', '')}</button>
      <a class="lbx-b" data-lbx="save" download aria-label="Download" hidden>${icon('download', '')}</a>
      <button type="button" class="lbx-b" data-lbx="close" aria-label="Close">${icon('x', '')}</button>
    </div>
    <div class="lbx-stage" id="lbxStage">
      <button type="button" class="lbx-b lbx-go lbx-prev" data-lbx="prev" aria-label="Previous picture">${icon('chevron-left', '')}</button>
      <div class="lbx-view"><div class="lbx-media" id="lbxMedia"></div></div>
      <button type="button" class="lbx-b lbx-go lbx-next" data-lbx="next" aria-label="Next picture">${icon('chevron-right', '')}</button>
    </div>
    <div class="lbx-thumbs" id="lbxThumbs" role="group" aria-label="All pictures"></div>
    <p class="visually-hidden" aria-live="polite" id="lbxSay"></p>
  </dialog>`.firstElementChild;
  document.body.append(dlg);

  dlg.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lbx]');
    if (b) {
      const k = b.dataset.lbx;
      if (k === 'close') close();
      else if (k === 'prev') go(state.at - 1);
      else if (k === 'next') go(state.at + 1);
      else if (k === 'zoom') zoom(state.zoom > 1 ? 1 : 2);
      return;
    }
    const t = e.target.closest('[data-lbx-i]');
    if (t) {
      go(+t.dataset.lbxI);
      return;
    }
    // a click on the dark space round the picture closes it
    if (e.target === dlg || e.target.classList.contains('lbx-view') || e.target.id === 'lbxStage') close();
  });
  dlg.addEventListener('close', () => {
    document.documentElement.classList.remove('lbx-open');
    state.back?.focus();
  });
  dlg.addEventListener('keydown', (e) => {
    const rtl = document.dir === 'rtl';
    const k = e.key;
    if (k === 'ArrowRight' || k === 'ArrowLeft') {
      if (state.zoom > 1) {
        pan((k === 'ArrowRight' ? -1 : 1) * 60, 0);
      } else go(state.at + ((k === 'ArrowRight') !== rtl ? 1 : -1));
    } else if ((k === 'ArrowUp' || k === 'ArrowDown') && state.zoom > 1) pan(0, (k === 'ArrowDown' ? -1 : 1) * 60);
    else if (k === 'Home') go(0);
    else if (k === 'End') go(state.set.length - 1);
    else if (k === '+' || k === '=') zoom(Math.min(4, state.zoom + 1));
    else if (k === '-') zoom(Math.max(1, state.zoom - 1));
    else if (k === '0') zoom(1);
    else return;
    e.preventDefault();
  });

  // dragging: a swipe moves between pictures, or, zoomed in, the picture moves under the pointer
  const stage = $('#lbxStage', dlg);
  let drag = null;
  stage.addEventListener('pointerdown', (e) => {
    if (e.target.closest('button') || e.button !== 0) return;
    drag = { x: e.clientX, y: e.clientY, ox: state.x, oy: state.y, id: e.pointerId };
    stage.setPointerCapture(e.pointerId);
  });
  stage.addEventListener('pointermove', (e) => {
    if (!drag || state.zoom === 1) return;
    state.x = drag.ox + (e.clientX - drag.x);
    state.y = drag.oy + (e.clientY - drag.y);
    place();
  });
  stage.addEventListener('pointerup', (e) => {
    if (!drag) return;
    const dx = e.clientX - drag.x;
    const dy = e.clientY - drag.y;
    if (state.zoom === 1 && Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.5) {
      const rtl = document.dir === 'rtl';
      go(state.at + (dx < 0 !== rtl ? 1 : -1));
    }
    drag = null;
  });
  stage.addEventListener('pointercancel', () => {
    drag = null;
  });
  stage.addEventListener('dblclick', (e) => {
    if (!e.target.closest('button')) zoom(state.zoom > 1 ? 1 : 2);
  });
}

const close = () => dlg.close();

function place() {
  const m = $('#lbxMedia', dlg);
  // keep a zoomed picture from leaving its box entirely
  const box = m.parentElement.getBoundingClientRect();
  const lim = (v, size) => Math.max((-size * (state.zoom - 1)) / 2, Math.min((size * (state.zoom - 1)) / 2, v));
  state.x = lim(state.x, box.width);
  state.y = lim(state.y, box.height);
  m.style.setProperty('--z', state.zoom);
  m.style.setProperty('--x', `${state.x}px`);
  m.style.setProperty('--y', `${state.y}px`);
  dlg.classList.toggle('is-zoomed', state.zoom > 1);
}
function pan(dx, dy) {
  state.x += dx;
  state.y += dy;
  place();
}
function zoom(z) {
  state.zoom = z;
  if (z === 1) {
    state.x = 0;
    state.y = 0;
  }
  const b = $('[data-lbx="zoom"]', dlg);
  b.setAttribute('aria-pressed', String(z > 1));
  b.setAttribute('aria-label', z > 1 ? 'Zoom out' : 'Zoom in');
  render(b, icon(z > 1 ? 'zoom-out' : 'zoom-in', ''));
  place();
}

const captionOf = (el) => el.dataset.caption || $('img', el)?.alt || el.getAttribute('aria-label') || el.textContent.trim();
function mediaOf(el) {
  const href = el.tagName === 'A' ? el.getAttribute('href') : '';
  if (href) return html`<img src="${href}" alt="${captionOf(el)}" decoding="async" />`;
  // a copy of what the button holds, minus any ids so nothing in the page is named twice
  const copy = document.createElement('div');
  copy.className = 'lbx-copy';
  copy.append(...[...el.childNodes].map((n) => n.cloneNode(true)));
  $$('[id]', copy).forEach((x) => x.removeAttribute('id'));
  copy.setAttribute('role', 'img');
  copy.setAttribute('aria-label', captionOf(el));
  return copy;
}

function go(i) {
  const n = state.set.length;
  if (!n) return;
  state.at = (i + n) % n;
  const el = state.set[state.at];
  zoom(1);
  const m = $('#lbxMedia', dlg);
  render(m, mediaOf(el));
  if (!reducedMotion()) {
    m.classList.remove('is-in');
    void m.offsetWidth;
    m.classList.add('is-in');
  }
  $('#lbxCap', dlg).textContent = captionOf(el);
  $('#lbxN', dlg).textContent = n > 1 ? `${state.at + 1} / ${n}` : '';
  $('#lbxSay', dlg).textContent = `${captionOf(el)}, picture ${state.at + 1} of ${n}`;
  const save = $('[data-lbx="save"]', dlg);
  const href = el.tagName === 'A' ? el.getAttribute('href') : '';
  save.hidden = !href;
  if (href) save.setAttribute('href', href);
  $$('.lbx-go', dlg).forEach((b) => {
    b.hidden = n < 2;
  });
  $('#lbxThumbs', dlg).hidden = n < 2;
  $$('[data-lbx-i]', dlg).forEach((t) => {
    const on = +t.dataset.lbxI === state.at;
    t.toggleAttribute('aria-current', on);
    if (on) t.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  });
  el.dispatchEvent(new CustomEvent('ombri:lightbox', { bubbles: true, detail: { index: state.at, total: n } }));
}

/** Opens the viewer on this picture link, with the others of its data-lightbox group to step through */
export function openLightbox(el) {
  if (!dlg) build();
  const group = el.dataset.lightbox;
  state.set = group ? $$(`[data-lightbox="${CSS.escape(group)}"]`) : [el];
  state.back = el;
  render(
    $('#lbxThumbs', dlg),
    html`${state.set.map(
      (x, i) =>
        html`<button type="button" class="lbx-t" data-lbx-i="${i}" aria-label="${`Picture ${i + 1}: ${captionOf(x)}`}">
          ${x.tagName === 'A' && $('img', x) ? html`<img src="${$('img', x).getAttribute('src')}" alt="" />` : mediaOf(x)}
        </button>`,
    )}`,
  );
  $$('.lbx-t [role="img"]', dlg).forEach((x) => {
    x.removeAttribute('role');
    x.removeAttribute('aria-label');
    x.setAttribute('aria-hidden', 'true');
  });
  document.documentElement.classList.add('lbx-open');
  dlg.showModal();
  go(state.set.indexOf(el));
  $('[data-lbx="close"]', dlg).focus();
}

/** Opens the viewer from any [data-lightbox] link: one listener on the document */
export function initLightbox() {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-lightbox]');
    if (!el || e.ctrlKey || e.metaKey || e.shiftKey) return;
    e.preventDefault();
    openLightbox(el);
  });
}
