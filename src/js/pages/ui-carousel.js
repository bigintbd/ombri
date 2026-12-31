/**
 * Carousel: the hero's pause button (it stops Bootstrap's carousel for good, and starts it again), and the
 * product slider, drawn from the sample products with the shared product card and then switched on.
 */
import { PRODUCTS, productCard } from '../apps/shop.js';

const { dom, enhance } = window.Ombri;
const { $, html, render } = dom;

/* ---------- Hero: a pause button for slides that move by themselves ---------- */
const hero = $('#crHero');
const pause = $('#crPause');
if (hero && pause) {
  const slides = window.bootstrap.Carousel.getOrCreateInstance(hero);
  pause.addEventListener('click', () => {
    const stopped = pause.getAttribute('aria-pressed') !== 'true';
    pause.setAttribute('aria-pressed', String(stopped));
    $('use', pause).setAttribute('href', stopped ? '#i-play' : '#i-pause');
    $('.visually-hidden', pause).textContent = stopped ? 'Start the slides moving' : 'Stop the slides moving';
    if (stopped) {
      slides.pause();
      hero.dataset.bsRide = 'false';
    } else {
      hero.dataset.bsRide = 'carousel';
      slides.cycle();
    }
  });
  // Bootstrap starts the cycle again when the pointer leaves; a stopped carousel stays stopped
  hero.addEventListener('mouseleave', () => pause.getAttribute('aria-pressed') === 'true' && slides.pause());
}

/* ---------- Product slider ---------- */
const host = $('#crProducts');
if (host) {
  const picks = PRODUCTS.filter((p) => p.status === 'Active').slice(0, 10);
  render(
    host,
    html`<section class="slider slider-4 cr-prod" data-slider aria-label="New this week">
      <ul class="slider-track list-unstyled mb-0">
        ${picks.map((p) => productCard(p))}
      </ul>
    </section>`,
  );
  host.querySelectorAll('.pcard').forEach((li) => li.classList.add('slider-item'));
  enhance(host);
}
