/**
 * Ombri's scene drawings: small flat pictures for the moments a page has nothing else to show (a missing page,
 * a locked one, a server error, maintenance, a page still to come, an empty list, a search with no results).
 *
 *   scene(name)          the drawing as SVG markup, 120 by 120; names: map, lock, plug, toolbox, sprout, box, search
 *   initScenes(scope)    fills every element with data-scene="name" with that drawing (it stays decorative), here
 *                        and, called on the document, in markup added later (empty states drawn by scripts)
 *
 * They are drawn exactly like the product drawings (apps/art.js) and the people (core/faces.js): flat shapes with
 * no outlines, one darker shade under each colour, small solid ink details, and every shape carrying a role class
 * (o, d, l, w, k, m, md, mt, mtd, g, lf, lf2, fl, rd, sh, and the stroke roles so, sd, sl, sk, smd) styled in
 * components/_pic.scss. The main colour (o) is --pic, which the box sets: the seed by default, or a status colour.
 */
import { $$, html, raw, render } from './dom.js';

const SHADOW = '<ellipse class="sh" cx="60" cy="101" rx="36" ry="5"/>';

const SCENES = {
  // a folded map with a dotted route and a pin: the page isn't where the link said
  map: '<path class="w" d="M22 34l25-8 26 8 25-8v62l-25 8-26-8-25 8z"/><path class="l" d="M47 26l26 8v62l-26-8z"/><path class="so" stroke-dasharray="1 8" d="M31 80c8-16 16-8 24-18s15-12 21-9"/><path class="d" d="M85 23c-8 0-13 6-13 12.5 0 9 13 21 13 21s13-12 13-21C98 29 93 23 85 23z"/><path class="o" d="M85 21c-8 0-13 6-13 12.5 0 9 13 21 13 21s13-12 13-21C98 27 93 21 85 21z"/><circle class="w" cx="85" cy="33.5" r="4.5"/>',
  // a padlock: the page is there, but not for this account
  lock: '<path class="mtd" d="M42 58V43a18 18 0 0 1 36 0v15h-8V43a10 10 0 0 0-20 0v15z"/><rect class="d" x="32" y="56" width="56" height="42" rx="9"/><rect class="o" x="32" y="54" width="56" height="38" rx="9"/><rect class="l" x="39" y="61" width="5" height="18" rx="2.5"/><circle class="k" cx="60" cy="69" r="5"/><path class="k" d="M57.4 71h5.2l1.8 10h-8.8z"/>',
  // a plug pulled from its socket, with a spark: something broke on the server
  plug: '<path class="sk" d="M6 86c12 0 18-14 30-14"/><rect class="d" x="34" y="62" width="24" height="24" rx="6"/><rect class="o" x="34" y="60" width="24" height="22" rx="6"/><rect class="mt" x="58" y="64" width="11" height="4" rx="2"/><rect class="mt" x="58" y="74" width="11" height="4" rx="2"/><rect class="mtd" x="82" y="50" width="26" height="46" rx="8"/><rect class="w" x="84" y="48" width="24" height="44" rx="8"/><circle class="k" cx="96" cy="64" r="2.5"/><circle class="k" cx="96" cy="76" r="2.5"/><path class="fl" d="M76 44l-6 10h6l-5 11 11-13h-6l4-8z"/>',
  // a toolbox with a screwdriver: work in progress
  toolbox:
    '<path class="sk" d="M47 50v-9h26v9"/><rect class="rd" x="76" y="22" width="8" height="18" rx="3.5" transform="rotate(18 80 31)"/><path class="mt" d="M80.5 40l-4 14 3 1 4-14z"/><rect class="d" x="22" y="52" width="76" height="46" rx="7"/><rect class="o" x="22" y="50" width="76" height="42" rx="7"/><rect class="d" x="22" y="62" width="76" height="5"/><rect class="mt" x="53" y="58" width="14" height="12" rx="2.5"/><rect class="l" x="28" y="74" width="5" height="12" rx="2.5"/>',
  // a sprout in a pot under a small sun: on its way
  sprout:
    '<circle class="fl" cx="92" cy="28" r="8"/><rect class="lf" x="58.5" y="40" width="3" height="26" rx="1.5"/><path class="lf" d="M60 52c-12 0-19-8-19-17 11 0 19 7 19 17z"/><path class="lf2" d="M60 45c0-10 7-17 18-17 0 10-7 17-18 17z"/><path class="o" d="M40 70h40l-6 28H46z"/><path class="d" d="M42.6 82h34.8l-3.4 16H46z"/><rect class="d" x="35" y="64" width="50" height="11" rx="3.5"/>',
  // an open, empty carton: nothing here yet
  box: '<path class="md" d="M28 56l9-11h46l9 11z"/><path class="m" d="M28 56L15 43l20-6 10 10z"/><path class="m" d="M92 56l13-13-20-6-10 10z"/><rect class="md" x="28" y="56" width="64" height="42" rx="3"/><rect class="m" x="28" y="56" width="64" height="38" rx="3"/><rect class="w" x="48" y="69" width="24" height="13" rx="2"/><path class="sk" d="M53 74h14M53 78h9"/>',
  // a magnifier over an empty card: nothing matched
  search:
    '<rect class="w" x="22" y="30" width="58" height="68" rx="6"/><path class="sl" d="M32 46h30M32 56h22M32 66h26"/><rect class="d" x="78" y="76" width="9" height="28" rx="4.5" transform="rotate(-45 82.5 90)"/><circle class="g" cx="68" cy="64" r="19"/><circle class="so" cx="68" cy="64" r="19"/><path class="sl" d="M58 58a12 12 0 0 1 8-6"/>',
};

/** The scene drawing as SVG markup; an unknown name draws the empty box */
export const scene = (name) =>
  `<svg class="pic scene" viewBox="0 0 120 120" aria-hidden="true" focusable="false">${SHADOW}${SCENES[name] || SCENES.box}</svg>`;

const draw = (el) => {
  if (el.dataset.drawn === el.dataset.scene) return;
  el.dataset.drawn = el.dataset.scene;
  render(el, html`${raw(scene(el.dataset.scene))}`);
};

/** Fill every [data-scene] inside scope with its drawing; on the document, also those added later */
export function initScenes(scope = document) {
  const run = (root) => {
    if (root.matches?.('[data-scene]')) draw(root);
    if (root.querySelectorAll) $$('[data-scene]', root).forEach(draw);
  };
  run(scope);
  if (scope !== document) return;
  new MutationObserver((list) => {
    for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1) run(n);
  }).observe(document.body, { childList: true, subtree: true });
}
