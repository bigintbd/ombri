/**
 * Guided tour, switched on by data attributes: a short walk through a page, one highlighted part at a time.
 *
 *   <button type="button" data-tour-start="sales">Take the tour</button>
 *   <section data-tour="sales" data-tour-step="1" data-tour-title="Revenue" data-tour-text="What came in…">…</section>
 *   <div data-tour="sales" data-tour-step="2" data-tour-title="…" data-tour-text="…">…</div>
 *
 * Steps run in data-tour-step order and skip parts that aren't shown. Each step scrolls its part into view,
 * lights it up and dims the rest of the page, and puts a card beside it with Back, Next (Done on the last) and
 * End tour; Escape ends it too, and focus goes back to the button that started it. The card is a non-modal
 * dialog: the page stays usable, and the card follows its part when the page scrolls or changes size.
 * Ombri.tour(name) starts it from a script. Fires "ombri:tour" on document with detail { name, step, done }.
 */
import { $, $$, html, render, reducedMotion } from '../core/dom.js';

let ui = null;
const st = { name: '', steps: [], at: 0, back: null };

function build() {
  ui = html`<div class="tour" hidden>
    <div class="tour-hole" aria-hidden="true"></div>
    <div class="tour-pop" role="dialog" aria-modal="false" aria-labelledby="tourH" aria-describedby="tourT">
      <span class="tour-n" id="tourN"></span>
      <h2 class="tour-h" id="tourH"></h2>
      <p class="tour-t" id="tourT"></p>
      <div class="tour-dots" id="tourDots" aria-hidden="true"></div>
      <div class="tour-acts">
        <button type="button" class="btn btn-link btn-sm" data-tour-do="end">End tour</button>
        <span class="grow"></span>
        <button type="button" class="btn btn-neutral btn-sm" data-tour-do="back">Back</button>
        <button type="button" class="btn btn-accent btn-sm" data-tour-do="next">Next</button>
      </div>
    </div>
  </div>`.firstElementChild;
  document.body.append(ui);
  ui.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tour-do]');
    if (!b) return;
    const k = b.dataset.tourDo;
    if (k === 'end') end(false);
    else if (k === 'back') step(st.at - 1);
    else if (st.at === st.steps.length - 1) end(true);
    else step(st.at + 1);
  });
  ui.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      end(false);
    } else if (e.key === 'ArrowRight' && st.at < st.steps.length - 1 && !e.target.closest('input, textarea')) step(st.at + 1);
    else if (e.key === 'ArrowLeft' && st.at > 0 && !e.target.closest('input, textarea')) step(st.at - 1);
  });
  let frame = 0;
  const follow = () => {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(place);
  };
  window.addEventListener('scroll', follow, { passive: true, capture: true });
  window.addEventListener('resize', follow);
}

function place() {
  if (!ui || ui.hidden) return;
  const el = st.steps[st.at];
  const r = el.getBoundingClientRect();
  const pad = 6;
  const hole = $('.tour-hole', ui);
  hole.style.setProperty('--x', `${r.left - pad}px`);
  hole.style.setProperty('--y', `${r.top - pad}px`);
  hole.style.setProperty('--w', `${r.width + pad * 2}px`);
  hole.style.setProperty('--hh', `${r.height + pad * 2}px`);
  const pop = $('.tour-pop', ui);
  const pw = pop.offsetWidth;
  const ph = pop.offsetHeight;
  const vw = document.documentElement.clientWidth;
  const vh = window.innerHeight;
  const gap = 14;
  // below the part when there is room, else above, else over its top edge
  let top = r.bottom + gap;
  if (top + ph > vh - 8) top = r.top - gap - ph >= 8 ? r.top - gap - ph : Math.max(8, Math.min(vh - ph - 8, r.top + 8));
  const left = Math.max(8, Math.min(vw - pw - 8, r.left + r.width / 2 - pw / 2));
  pop.style.setProperty('--px', `${left}px`);
  pop.style.setProperty('--py', `${top}px`);
}

function step(i) {
  st.at = Math.max(0, Math.min(st.steps.length - 1, i));
  const el = st.steps[st.at];
  const n = st.steps.length;
  $('#tourN', ui).textContent = `Step ${st.at + 1} of ${n}`;
  $('#tourH', ui).textContent = el.dataset.tourTitle || '';
  $('#tourT', ui).textContent = el.dataset.tourText || '';
  render($('#tourDots', ui), html`${st.steps.map((_, k) => html`<i class="${k === st.at ? 'on' : ''}"></i>`)}`);
  $('[data-tour-do="back"]', ui).hidden = st.at === 0;
  $('[data-tour-do="next"]', ui).textContent = st.at === n - 1 ? 'Done' : 'Next';
  el.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
  place();
  // a smooth scroll moves the part after this; place again as it settles
  setTimeout(place, 350);
  $('[data-tour-do="next"]', ui).focus({ preventScroll: true });
  document.dispatchEvent(new CustomEvent('ombri:tour', { detail: { name: st.name, step: st.at + 1, done: false } }));
}

function end(done) {
  if (!ui || ui.hidden) return;
  ui.hidden = true;
  document.documentElement.classList.remove('tour-on');
  document.dispatchEvent(new CustomEvent('ombri:tour', { detail: { name: st.name, step: st.at + 1, done } }));
  st.back?.focus();
  if (done) window.Ombri?.toast?.('That’s the tour. Start it again any time.');
}

/** Starts the tour named name; focus goes back to back when it ends */
export function startTour(name, back = document.activeElement) {
  const steps = $$(`[data-tour="${CSS.escape(name)}"]`)
    .filter((el) => el.getClientRects().length)
    .sort((a, b) => (+a.dataset.tourStep || 0) - (+b.dataset.tourStep || 0));
  if (!steps.length) return;
  if (!ui) build();
  Object.assign(st, { name, steps, back });
  ui.hidden = false;
  document.documentElement.classList.add('tour-on');
  step(0);
}

/** Starts a tour from any [data-tour-start] button: one listener on the document */
export function initTour() {
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-tour-start]');
    if (b) startTour(b.dataset.tourStart, b);
  });
}
