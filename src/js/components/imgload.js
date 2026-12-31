/**
 * Picture placeholders: a box with .img-load shows a soft shimmer until the picture inside it has arrived, then
 * the picture fades in. It needs nothing else, and covers pictures added later too, because it listens on the
 * whole page.
 *
 *   <span class="img-load ratio ratio-4x3"><img src="…" loading="lazy" alt="…"></span>
 *
 * A picture that fails to load ends the shimmer as well, so the box never shimmers for ever.
 */

function done(img) {
  const box = img.parentElement;
  if (box && box.classList.contains('img-load')) box.classList.add('is-loaded');
}

/** Marks the pictures already loaded, and listens for the rest */
export function initImgLoad() {
  document.querySelectorAll('.img-load > img').forEach((img) => img.complete && img.naturalWidth && done(img));
  ['load', 'error'].forEach((type) => document.addEventListener(type, (e) => e.target instanceof HTMLImageElement && done(e.target), true));
}
