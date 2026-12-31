/**
 * Ombri's illustrated people: a small flat portrait drawn from a seed, in place of bare initials.
 *
 *   face(seed)          the portrait as SVG markup, drawn on a 64 by 64 grid and framed on the head; the same seed draws the same person
 *   initFaces(scope)    turns every avatar (.av) that holds only initials into a portrait, here and in markup added
 *                       later; the initials stay as hidden text for screen readers. Add .av-initials to keep letters.
 *
 * Portraits are drawn like the product drawings (apps/art.js): flat shapes with no outlines, each colour laid
 * once with one darker shade under it, and small solid ink details. The clothes use the drawings' role classes
 * (o, d, l, k in components/_pic.scss) with the avatar's own tone as their colour, so portraits follow the seed
 * colour and the scheme like the rest of the page; skin and hair come from small fixed palettes.
 */
import { html, raw, render } from './dom.js';

// each palette entry is [colour, its shade]
const SKIN = [
  ['oklch(0.88 0.04 70)', 'oklch(0.8 0.05 62)'],
  ['oklch(0.8 0.06 60)', 'oklch(0.72 0.07 54)'],
  ['oklch(0.7 0.08 55)', 'oklch(0.62 0.08 50)'],
  ['oklch(0.58 0.08 50)', 'oklch(0.5 0.07 46)'],
  ['oklch(0.45 0.06 45)', 'oklch(0.38 0.05 42)'],
];
const HAIR = [
  ['oklch(0.3 0.03 50)', 'oklch(0.22 0.025 50)'],
  ['oklch(0.22 0.01 260)', 'oklch(0.16 0.01 260)'],
  ['oklch(0.52 0.12 45)', 'oklch(0.43 0.1 42)'],
  ['oklch(0.8 0.1 85)', 'oklch(0.7 0.1 78)'],
  ['oklch(0.74 0.01 250)', 'oklch(0.64 0.01 250)'],
  ['oklch(0.4 0.06 40)', 'oklch(0.32 0.05 38)'],
];

// front hair, by style; style 3 is curls, style 4 also has hair behind the head and style 2 a bun
const FRONT = [
  'M20.5 27c-.6-9 5-15 11.5-15s12.4 6 11.5 15c-2.4-4.6-6.5-6.8-11.5-6.8S23 22.4 20.5 27z',
  'M20.5 29c-1-10 5-17 12-17 8 0 12.5 6 11.5 14-4-1-9-4-12-8-2 5-6 9-11.5 11z',
  'M20.5 27c-.6-9 5-15 11.5-15s12.4 6 11.5 15c-2.4-4.6-6.5-6.8-11.5-6.8S23 22.4 20.5 27z',
  '',
  'M21 26c2-7 6-10 11-10s9 3 11 10c-4-3-8-4-11-4s-7 1-11 4z',
  'M21.2 25c1-7 5.5-11 10.8-11s9.8 4 10.8 11c-3-3-7-4.3-10.8-4.3S24.2 22 21.2 25z',
];
// the shade under each front style: a band along the hairline, like the drawings' darker rims
const FRONT_SHADE = [
  'M20.5 27c2.5-4.6 6.5-6.8 11.5-6.8s9.1 2.2 11.5 6.8c-.1-1.4-.4-2.7-.8-3.9-2.6-2.8-6.3-4.4-10.7-4.4s-8.1 1.6-10.7 4.4c-.4 1.2-.7 2.5-.8 3.9z',
  'M20.5 29c5.5-2 9.5-6 11.5-11 3 4 8 7 12 8v-2.6c-3.7-1.2-8.2-4-11-7.6-2.4 4.5-6.6 8.6-12.6 10.7z',
  'M20.5 27c2.5-4.6 6.5-6.8 11.5-6.8s9.1 2.2 11.5 6.8c-.1-1.4-.4-2.7-.8-3.9-2.6-2.8-6.3-4.4-10.7-4.4s-8.1 1.6-10.7 4.4c-.4 1.2-.7 2.5-.8 3.9z',
  '',
  'M21 26c4-3 8-4 11-4s7 1 11 4l-.8-2.3c-3.6-2.3-7.1-3.2-10.2-3.2s-6.6.9-10.2 3.2z',
  'M21.2 25c3-3 7-4.3 10.8-4.3s7.8 1.3 10.8 4.3l-.5-2.2c-3-2.6-6.6-3.7-10.3-3.7s-7.3 1.1-10.3 3.7z',
];
const CURLS = [
  [22, 22, 5],
  [27, 16.5, 5.5],
  [34, 15.5, 5.5],
  [40, 19, 5],
  [43, 25, 4],
  [21, 28, 3.5],
];

const hash = (s) => {
  let h = 2166136261;
  for (const c of String(s)) h = Math.imul(h ^ c.codePointAt(0), 16777619);
  return h >>> 0;
};

export function face(seed) {
  const h = hash(seed);
  const [skin, skinD] = SKIN[h % SKIN.length];
  const [hair, hairD] = HAIR[(h >>> 3) % HAIR.length];
  const style = (h >>> 6) % FRONT.length;
  const beard = style !== 4 && (h >>> 9) % 4 === 0;
  const parts = [];
  if (style === 4) {
    parts.push(
      `<path fill="${hairD}" d="M19 30c-1-11 5-18 13-18s14 7 13 18v16c-3 2-23 2-26 0z"/>`,
      `<path fill="${hair}" d="M19 30c-1-11 5-18 13-18s14 7 13 18v9c-3 2-23 2-26 0z"/>`,
    );
  }
  parts.push(
    // clothes in the avatar's tone, with a shade at the collar and a light fold, as on the drawings
    '<path class="o" d="M8 64c1-12 11-19 24-19s23 7 24 19z"/>',
    '<path class="d" d="M24 46.6c2.4-.9 5.1-1.4 8-1.4s5.6.5 8 1.4L32 56z"/>',
    '<path class="l" opacity=".5" d="M14 64c1-6 3.5-10 7-12.6l1.5 1.4C19.8 55.4 18 59 17.3 64z"/>',
    `<rect fill="${skin}" x="27" y="35" width="10" height="13" rx="4"/>`,
    `<path fill="${skinD}" d="M27 38h10v4.5c-1.5 1.2-3.2 1.8-5 1.8s-3.5-.6-5-1.8z"/>`,
    `<circle fill="${skinD}" cx="20.6" cy="30.5" r="2.6"/><circle fill="${skinD}" cx="43.4" cy="30.5" r="2.6"/>`,
    `<ellipse fill="${skin}" cx="32" cy="29" rx="11.5" ry="12.5"/>`,
  );
  if (beard) {
    parts.push(
      `<path fill="${hairD}" d="M21.5 31c.5 8 5 12.5 10.5 12.5S42 39 42.5 31c-2.5 3.5-6 4.5-10.5 4.5S24 34.5 21.5 31z"/>`,
      `<path fill="${skin}" d="M28.5 36.6q3.5 1.6 7 0q-1 2.2-3.5 2.2t-3.5-2.2z"/>`,
    );
  }
  if (style === 3) parts.push(...CURLS.map(([x, y, r]) => `<circle fill="${hair}" cx="${x}" cy="${y}" r="${r}"/>`));
  else parts.push(`<path fill="${hair}" d="${FRONT[style]}"/>`, `<path fill="${hairD}" d="${FRONT_SHADE[style]}"/>`);
  if (style === 2) parts.push(`<circle fill="${hairD}" cx="32" cy="12" r="5.5"/><circle fill="${hair}" cx="32" cy="11" r="5"/>`);
  // small solid ink details: two eyes and a closed smile, the way the drawings mark handles and knobs
  parts.push(
    '<circle class="k" cx="27.8" cy="30.5" r="1.5"/><circle class="k" cx="36.2" cy="30.5" r="1.5"/>',
    beard ? '' : '<path class="k" d="M28.6 35.2q3.4 2 6.8 0q-.6 2.6-3.4 2.6t-3.4-2.6z"/>',
  );
  return `<svg class="face pic" viewBox="9 8 46 46" aria-hidden="true" focusable="false">${parts.join('')}</svg>`;
}

const LETTERS = /^[A-Z]{1,3}$/;
function convert(el) {
  if (el.dataset.face === 'done' || el.classList.contains('av-initials')) return;
  const text = el.textContent.trim();
  if (!LETTERS.test(text) || el.children.length) return;
  el.dataset.face = 'done';
  el.dataset.initials = text;
  render(el, html`${raw(face(el.dataset.seed || text))}<span class="visually-hidden">${text}</span>`);
}

export function initFaces(scope = document) {
  const run = (root) => {
    if (root.matches?.('.av')) convert(root);
    root.querySelectorAll?.('.av').forEach(convert);
  };
  run(scope);
  if (scope !== document) return;
  new MutationObserver((list) => {
    for (const m of list) for (const n of m.addedNodes) if (n.nodeType === 1) run(n);
  }).observe(document.body, { childList: true, subtree: true });
}
