/**
 * Shell behaviour every page shares: hero art, redraws after layout settings change, the scrolled
 * state for the sticky top bar, the liquid-glass lens where the browser can draw it, sample links
 * that announce themselves (data-toast), and the entrance once the page is ready.
 * Pages listen for "ombri:relayout" to redraw their charts.
 */
import { $, $$, svg, render, reducedMotion } from '../core/dom.js';
import { applyShapes, shapeData } from '../core/shapes.js';

const LAYOUT_KEYS = ['sidebar', 'nav', 'width', 'density', 'text', 'radius', 'figures', 'dir', 'header', 'motion'];

/** Starts the shared shell behaviour in the header above */
export function initShell({ settings: S, toast }) {
  const root = document.documentElement;

  /* Liquid glass lens where the browser can draw it (Chromium) */
  if (window.chrome && CSS.supports('backdrop-filter', 'url(#lensf) blur(3px)')) root.classList.add('lens');

  /* Hero art: nested bloom outlines, the brand mark's shape at scale */
  const ring = (kind, size, opacity) =>
    svg`<path d="${shapeData(kind, size, size)}" transform="translate(${200 - size / 2} ${200 - size / 2})" stroke-opacity="${opacity}"></path>`;
  $$('.hero-art').forEach((el) => {
    render(el, svg`<g>${ring('cookie', 380, 0.12)}${ring('cookie', 220, 0.14)}</g><g>${ring('flower', 300, 0.1)}</g>`);
  });

  /* Layout settings: ask pages to redraw once the transition settles. While the sidebar or the
     navigation moves the page width, html.is-moving holds charts and tables at the size they were
     drawn at (dom.onResize, components/_viz.scss), so the move costs one layout a frame and no redraws. */
  let redrawT = 0;
  const moveMs = (parseFloat(getComputedStyle(root).getPropertyValue('--sb-t')) || 0.24) * 1000;
  const relayout = () => {
    clearTimeout(redrawT);
    root.classList.remove('is-moving');
    applyShapes();
    document.dispatchEvent(new CustomEvent('ombri:relayout'));
  };
  // the sidebar and navigation animate, so charts redraw once that settles; every other
  // layout setting applies at once (ombri-settings.js), so charts redraw on the next frame
  const ANIMATED_KEYS = ['sidebar', 'nav'];
  S.subscribe((s, changed) => {
    if (!changed.some((k) => LAYOUT_KEYS.includes(k))) return;
    clearTimeout(redrawT);
    const wait = !reducedMotion() && changed.some((k) => ANIMATED_KEYS.includes(k));
    if (wait) {
      root.classList.add('is-moving');
      redrawT = setTimeout(relayout, moveMs + 40); // the sidebar's slide (layout/sidebar.js), and a frame or two
    } else requestAnimationFrame(relayout);
  });
  addEventListener('scroll', () => root.classList.toggle('scrolled', scrollY > 4), { passive: true });

  /* Sample links and buttons that have no page yet say so */
  document.addEventListener('click', (e) => {
    const t = e.target.closest('[data-toast]');
    if (!t) return;
    e.preventDefault();
    toast(t.dataset.toast);
  });

  /* Boot: shapes now and again once fonts settle, then the entrance */
  document.fonts.ready.then(relayout);
  applyShapes();
  requestAnimationFrame(() => {
    document.body.classList.add('ready');
    setTimeout(() => $('.head h1')?.classList.add('wide'), 250);
  });
}
