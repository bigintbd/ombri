/**
 * Slider, switched on by a data attribute: a row of cards that scrolls sideways and snaps to each card, with
 * arrow buttons, a dot for each page and, if asked, its own pace.
 *
 *   <section class="slider slider-3" data-slider aria-label="New this week">
 *     <div class="slider-track">
 *       <article class="slider-item">…</article> …
 *     </div>
 *   </section>
 *
 * .slider-2, .slider-3 and .slider-4 show up to that many cards at once (fewer on narrow screens); a plain
 * .slider shows one. It scrolls with a swipe, a trackpad, the arrows, the dots and the keyboard (focus the row,
 * then the arrow keys, Home and End), and it works in right-to-left pages. data-slider-auto="6000" moves on by
 * itself every 6 seconds; it stops while the pointer or focus is inside, when motion is reduced, and for good
 * when the pause button is pressed. "ombri:slide" fires on the slider with detail { page, pages }.
 *
 * Icons used here: i-chevron-left i-chevron-right i-pause i-play
 */
import { $, $$, html, icon, reducedMotion } from '../core/dom.js';
import { t } from '../core/i18n.js';

function build(box) {
  const track = $('.slider-track', box);
  if (!track || box.dataset.sliderOn) return;
  box.dataset.sliderOn = '1';
  box.setAttribute('aria-roledescription', t('slider.role'));
  if (!track.hasAttribute('tabindex')) track.tabIndex = 0;
  const items = $$('.slider-item', track);
  items.forEach((it, i) => {
    it.setAttribute('aria-roledescription', t('slider.item'));
    if (!it.hasAttribute('aria-label')) it.setAttribute('aria-label', t('slider.itemOf', { n: i + 1, total: items.length }));
  });

  const auto = Number(box.dataset.sliderAuto) || 0;
  const bar = html`<div class="slider-bar">
    <div class="slider-dots" role="group" aria-label="${t('slider.pages')}"></div>
    ${auto ? html`<button type="button" class="slider-b" data-sl="pause" aria-pressed="false" aria-label="${t('slider.pause')}">${icon('pause')}</button>` : ''}
    <button type="button" class="slider-b" data-sl="prev" aria-label="${t('slider.prev')}">${icon('chevron-left', 'sm flip-rtl')}</button>
    <button type="button" class="slider-b" data-sl="next" aria-label="${t('slider.next')}">${icon('chevron-right', 'sm flip-rtl')}</button>
  </div>`.firstElementChild;
  box.append(bar);
  const dots = $('.slider-dots', bar);
  const prev = $('[data-sl="prev"]', bar);
  const next = $('[data-sl="next"]', bar);

  // in right-to-left pages scrollLeft runs from 0 down to minus the width, so work with its size only
  const pos = () => Math.abs(track.scrollLeft);
  const span = () => Math.max(0, track.scrollWidth - track.clientWidth);
  const rtl = () => getComputedStyle(track).direction === 'rtl';
  // a last page may hold less than a full view (one card more than fits still needs a page of its own)
  const pages = () => (span() > 1 ? Math.ceil(span() / track.clientWidth - 0.02) + 1 : 1);
  const page = () => (span() ? Math.round((pos() / span()) * (pages() - 1)) : 0);
  const smooth = () => (reducedMotion() ? 'auto' : 'smooth');

  function go(n) {
    const total = pages();
    const p = Math.min(Math.max(0, n), total - 1);
    const left = total > 1 ? (span() * p) / (total - 1) : 0;
    track.scrollTo({ left: rtl() ? -left : left, behavior: smooth() });
  }

  function drawDots() {
    const total = pages();
    if (dots.childElementCount !== total) {
      dots.replaceChildren(
        ...Array.from({ length: total }, (_, i) => {
          const b = document.createElement('button');
          b.type = 'button';
          b.className = 'slider-dot';
          b.dataset.sl = String(i);
          b.setAttribute('aria-label', t('slider.page', { n: i + 1, total }));
          return b;
        }),
      );
    }
    box.classList.toggle('is-static', total < 2);
    mark();
  }

  let last = -1;
  function mark() {
    const p = page();
    $$('.slider-dot', dots).forEach((d, i) => d.setAttribute('aria-current', String(i === p)));
    prev.disabled = pos() < 2;
    next.disabled = pos() > span() - 2;
    if (p !== last) {
      last = p;
      box.dispatchEvent(new CustomEvent('ombri:slide', { bubbles: true, detail: { page: p, pages: pages() } }));
    }
  }

  bar.addEventListener('click', (e) => {
    const b = e.target.closest('[data-sl]');
    if (!b) return;
    const a = b.dataset.sl;
    if (a === 'prev') go(page() - 1);
    else if (a === 'next') go(page() + 1);
    else if (a === 'pause') {
      stopped = !stopped;
      b.setAttribute('aria-pressed', String(stopped));
      b.setAttribute('aria-label', t(stopped ? 'slider.play' : 'slider.pause'));
      $('use', b).setAttribute('href', stopped ? '#i-play' : '#i-pause');
      tick();
    } else go(Number(a));
  });

  track.addEventListener('keydown', (e) => {
    const back = rtl() ? 'ArrowRight' : 'ArrowLeft';
    const fwd = rtl() ? 'ArrowLeft' : 'ArrowRight';
    const map = { [back]: () => go(page() - 1), [fwd]: () => go(page() + 1), Home: () => go(0), End: () => go(pages() - 1) };
    if (e.target !== track || !map[e.key]) return;
    e.preventDefault();
    map[e.key]();
  });

  let frame = 0;
  track.addEventListener(
    'scroll',
    () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(mark);
    },
    { passive: true },
  );
  new ResizeObserver(drawDots).observe(track);

  // moving on by itself
  let stopped = false;
  let held = false;
  let timer = 0;
  function tick() {
    clearInterval(timer);
    if (!auto || stopped || held || reducedMotion()) return;
    timer = setInterval(() => go(page() + 1 >= pages() ? 0 : page() + 1), auto);
  }
  if (auto) {
    box.addEventListener('pointerenter', () => ((held = true), tick()));
    box.addEventListener('pointerleave', () => ((held = box.contains(document.activeElement)), tick()));
    box.addEventListener('focusin', () => ((held = true), tick()));
    box.addEventListener('focusout', (e) => {
      if (!box.contains(e.relatedTarget)) ((held = box.matches(':hover')), tick());
    });
    tick();
  }
  drawDots();
}

/** Switches on every [data-slider] inside scope, here and in markup added later through Ombri.enhance */
export function initSliders(scope = document) {
  scope.querySelectorAll('[data-slider]').forEach(build);
}
