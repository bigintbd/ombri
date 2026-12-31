/**
 * DOM helpers shared by every Ombri script.
 *
 * html`…` and svg`…` build DOM from a template literal. Every interpolated value is escaped unless it is
 * a Node (for example another html`…` result), an array of those, or wrapped in raw() for trusted markup.
 * Dynamic values that CSS needs go in data-var-* attributes: data-var-w="40%" becomes the custom property
 * --w on that element, set through the CSSOM, so pages need no style="" attributes.
 */

const ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const RAW = Symbol('ombri.raw');

/** querySelector, scoped to root */
export const $ = (selector, root = document) => root.querySelector(selector);
/** querySelectorAll as an array, scoped to root */
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
/** Escape text for use inside HTML */
export const esc = (text) => String(text).replace(/[&<>"']/g, (c) => ESC[c]);
/** Mark a trusted markup string so html`…` inserts it without escaping */
export const raw = (markup) => ({ [RAW]: String(markup) });

/** Turn data-var-* attributes into CSS custom properties (inside root, root included) */
export function applyVars(root) {
  const els = root.querySelectorAll ? [...root.querySelectorAll('*')] : [];
  if (root.attributes) els.unshift(root);
  els.forEach((el) => {
    [...el.attributes].forEach((a) => {
      if (!a.name.startsWith('data-var-')) return;
      el.style.setProperty(`--${a.name.slice(9)}`, a.value);
      el.removeAttribute(a.name);
    });
  });
}

function build(strings, values, inSvg) {
  const nodes = [];
  const part = (v) => {
    if (v === null || v === undefined || v === false) return '';
    if (Array.isArray(v)) return v.map(part).join('');
    if (v instanceof Node) {
      nodes.push(v);
      return `<!--ombri:${nodes.length - 1}-->`;
    }
    if (typeof v === 'object' && RAW in v) return v[RAW];
    return esc(v);
  };
  let markup = strings[0];
  values.forEach((v, i) => {
    markup += part(v) + strings[i + 1];
  });
  const tpl = document.createElement('template');
  tpl.innerHTML = inSvg ? `<svg>${markup}</svg>` : markup;
  let frag = tpl.content;
  if (inSvg) {
    const host = frag.firstChild;
    frag = document.createDocumentFragment();
    frag.append(...host.childNodes);
  }
  if (nodes.length) {
    const walker = document.createTreeWalker(frag, NodeFilter.SHOW_COMMENT);
    const marks = [];
    while (walker.nextNode()) if (walker.currentNode.data.startsWith('ombri:')) marks.push(walker.currentNode);
    marks.forEach((m) => m.replaceWith(nodes[Number(m.data.slice(6))]));
  }
  applyVars(frag);
  return frag;
}

/** Build HTML from a template literal; returns a DocumentFragment */
export const html = (strings, ...values) => build(strings, values, false);
/** Build SVG children (paths, groups, text) from a template literal; returns a DocumentFragment */
export const svg = (strings, ...values) => build(strings, values, true);

/** Replace an element's children */
export const render = (el, ...content) => el.replaceChildren(...content);

/** Ombri's spinner, small, for a line that says something is loading (a track with a turning arc; still when motion is off) */
export const spinner = () => html`<span class="spinner-border spinner-border-sm" aria-hidden="true"></span>`;

/** Icon from the sprite: 'sm' is 16px, '' is 20px */
export const icon = (name, size = 'sm') =>
  html`<svg class="${size ? `ico-${size}` : 'ico'}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;

/** Number with thousands separators */
export const fmt = (n, decimals = 0) =>
  Number(n).toLocaleString('en-US', { minimumFractionDigits: decimals, maximumFractionDigits: decimals });

/** Initials from a name: "Priya Raman" -> "PR" */
export const initials = (name, max = 2) =>
  name
    .split(' ')
    .map((p) => p[0])
    .join('')
    .slice(0, max);

/** Colour tone class for avatars and icons, cycling through the theme's five tonal pairs */
export const tone = (i) => `tone-${(i % 5) + 1}`;

/** True while the user (or the customizer) asks for reduced motion */
export const reducedMotion = () => document.documentElement.dataset.motion === 'reduced';

/** True while the sidebar or the navigation is changing the page's width (layout/shell.js) */
export const layoutMoving = () => document.documentElement.classList.contains('is-moving');

// Redraws share the frames: a few milliseconds of them a frame, so a page of charts that all changed size
// at once fills in over a few frames and never holds one up. Nothing redraws while the layout moves.
const redraws = new Set();
let redrawRaf = 0;
function redraw() {
  redrawRaf = 0;
  if (layoutMoving()) return;
  const until = performance.now() + 8;
  for (const fn of redraws) {
    redraws.delete(fn);
    fn();
    if (performance.now() > until) break;
  }
  if (redraws.size) redrawRaf = requestAnimationFrame(redraw);
}

/**
 * Call fn when el changes size, at most once a frame. While the layout is moving, fn waits: the shell
 * fires "ombri:relayout" once the move settles, so a chart or table redraws once and not every frame.
 * Returns a function that asks for the same redraw.
 */
export function onResize(el, fn) {
  const ask = () => {
    redraws.add(fn);
    redrawRaf ||= requestAnimationFrame(redraw);
  };
  new ResizeObserver(ask).observe(el);
  document.addEventListener('ombri:relayout', ask);
  return ask;
}
