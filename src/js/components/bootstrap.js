/**
 * Bootstrap's scripts that the shell itself uses, bundled into ombri.min.js: dropdowns (the top bar's menus,
 * the date picker), collapse (accordions and collapsing panels), tooltips and popovers. Bootstrap's other scripts
 * (modals, offcanvas, tabs, toasts, dismissible alerts, toggle buttons, carousels and scrollspy) are in
 * js/ombri-bs.min.js (src/js/ombri-bs.js), which the build adds only to the pages that use them.
 * Both set their parts on window.bootstrap, so Bootstrap's own API works (bootstrap.Modal.getOrCreateInstance(el)).
 *
 * Bootstrap's shared internals (the base component, its event handler, selector engine, data store and helpers)
 * are handed to the add-on as SHARED_PARTS (Ombri.bootstrapParts), so the add-on doesn't carry a second copy.
 *
 * Tooltips and popovers are opt-in in Bootstrap; initTips(scope) switches on every
 * [data-bs-toggle="tooltip"] and [data-bs-toggle="popover"] inside scope. The shell runs it once for the page.
 * It also turns any plain title="" into an Ombri tooltip the first time it is pointed at or reached, so no
 * page shows the browser's own yellow box: fields keep their title (it words their pattern message), and a
 * popover's title stays its heading.
 */
import Collapse from 'bootstrap/js/dist/collapse';
import Dropdown from 'bootstrap/js/dist/dropdown';
import Popover from 'bootstrap/js/dist/popover';
import Tooltip from 'bootstrap/js/dist/tooltip';
import BaseComponent from 'bootstrap/js/dist/base-component';
import Data from 'bootstrap/js/dist/dom/data';
import EventHandler from 'bootstrap/js/dist/dom/event-handler';
import Manipulator from 'bootstrap/js/dist/dom/manipulator';
import SelectorEngine from 'bootstrap/js/dist/dom/selector-engine';
import Config from 'bootstrap/js/dist/util/config';
import * as util from 'bootstrap/js/dist/util/index';
import { $$ } from '../core/dom.js';

export const bootstrap = { Collapse, Dropdown, Popover, Tooltip };

// Every dropdown keeps 12px clear of the window's edges, so a wide menu on a phone never touches the side. A menu
// that opens to the side (dropend, dropstart) tries the other side and then below or above, so on a phone with no
// room beside its button it drops down instead of running off the screen.
const SIDE_FALLBACKS = {
  right: ['left-start', 'bottom-start', 'top-start'],
  left: ['right-start', 'bottom-end', 'top-end'],
};
const menuPopper = (cfg) => ({
  ...cfg,
  modifiers: [
    ...(cfg.modifiers || []),
    { name: 'preventOverflow', options: { padding: 12 } },
    ...(SIDE_FALLBACKS[cfg.placement?.split('-')[0]]
      ? [{ name: 'flip', options: { fallbackPlacements: SIDE_FALLBACKS[cfg.placement.split('-')[0]], padding: 12 } }]
      : []),
  ],
});
Dropdown.Default.popperConfig = menuPopper;

// A menu inside a box that scrolls or clips (a wide table on a phone, an app's scrolling list) is placed against
// the window instead (Popper's fixed strategy), so the box neither cuts it off nor lets it run off the screen.
// Its Dropdown is made with that setting just before Bootstrap's own click or key handler makes one: Bootstrap
// listens on the document in the capture phase, so this listens on the window, which comes first.
const scrolls = (el) => {
  for (let x = el.parentElement; x && x !== document.body; x = x.parentElement) {
    const cs = getComputedStyle(x);
    if (/auto|scroll|hidden/.test(cs.overflowX + cs.overflowY)) return true;
  }
  return false;
};
const fixedMenus = (e) => {
  const t = e.target.closest?.('[data-bs-toggle="dropdown"]');
  if (!t || t.dataset.menuFixed || !scrolls(t)) return;
  const made = Dropdown.getInstance(t);
  if (t.getAttribute('aria-expanded') === 'true') return;
  made?.dispose(); // one made earlier, before the menu's box was known to scroll
  new Dropdown(t, { popperConfig: (cfg) => ({ ...menuPopper(cfg), strategy: 'fixed' }) });
  t.dataset.menuFixed = 'true';
};
window.addEventListener('click', fixedMenus, true);
window.addEventListener('keydown', fixedMenus, true);

// keyed by their path inside bootstrap/js/dist, as the add-on's modules ask for them (tools/build.mjs)
export const SHARED_PARTS = {
  'base-component.js': BaseComponent,
  'dom/data.js': Data,
  'dom/event-handler.js': EventHandler,
  'dom/manipulator.js': Manipulator,
  'dom/selector-engine.js': SelectorEngine,
  'util/config.js': Config,
  'util/index.js': util,
};

// a title written later by a script (el.title = …) is picked up on the next hover as well
const TITLED = '[title]:not(input, textarea, select, iframe, svg *, [data-bs-toggle="popover"], .ib)';
function titleTips() {
  if (titleTips.done) return;
  titleTips.done = true;
  const upgrade = (e) => {
    const el = e.target.closest?.(TITLED);
    if (!el || !el.title.trim()) return;
    const text = el.title;
    el.removeAttribute('title');
    el.dataset.bsOriginalTitle = text;
    // an icon-only control keeps its name for screen readers, as Bootstrap does for a title it moves
    if (!el.hasAttribute('aria-label') && !el.textContent.trim()) el.setAttribute('aria-label', text);
    let tip = Tooltip.getInstance(el);
    if (tip) {
      tip.setContent({ '.tooltip-inner': text });
      return;
    }
    tip = new Tooltip(el, { title: () => el.dataset.bsOriginalTitle });
    if (!touched() && (e.type === 'mouseover' || el.matches(':focus-visible'))) tip.show();
  };
  document.addEventListener('mouseover', upgrade);
  document.addEventListener('focusin', upgrade);
  // a tip never covers what its control opens: it hides as the menu or popover opens, and doesn't come back
  // while that is open (aria-expanded is Bootstrap's own mark of an open menu)
  const quiet = (e) => Tooltip.getInstance(e.target)?.hide();
  document.addEventListener('show.bs.dropdown', quiet);
  document.addEventListener('show.bs.popover', quiet);
  document.addEventListener('show.bs.tooltip', (e) => {
    if (e.target.getAttribute('aria-expanded') === 'true' || touched()) e.preventDefault();
  });
}

// A tap is not a hover: on a touch screen a tip would open on the tap and stay, since no pointer ever leaves,
// and a second tap on the next button would leave two showing. So a tip doesn't open for a finger or a pen;
// the control keeps its name for screen readers, and a mouse or the keyboard still shows the tip.
let touchAt = -Infinity;
document.addEventListener(
  'pointerdown',
  (e) => {
    if (e.pointerType !== 'mouse') touchAt = e.timeStamp;
    else touchAt = -Infinity;
  },
  true,
);
const touched = () => performance.now() - touchAt < 1500;

export function initTips(scope = document) {
  titleTips();
  $$('[data-bs-toggle="tooltip"]', scope).forEach((el) => Tooltip.getOrCreateInstance(el));
  $$('[data-bs-toggle="popover"]', scope).forEach((el) => Popover.getOrCreateInstance(el));
  // short tips on icon buttons in the apps (data-tip="Archive"); the top bar draws its own (.ib)
  $$('[data-tip]:not(.ib)', scope).forEach((el) => Tooltip.getOrCreateInstance(el, { title: el.dataset.tip }));
}
