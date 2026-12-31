/**
 * English text in a right-to-left page. The demo pages' own text is English, also when the interface is in
 * Arabic, and in a right-to-left block an English sentence shows its full stop at the wrong end ("Paid in full."
 * reads ".Paid in full"). Each element whose text starts in a left-to-right script gets .bidi-ltr
 * (base/_base.scss): its words read left to right, and where it lined up at the start it gets .bidi-start too,
 * so it keeps lining up the page's way. A phone number gets .bidi-num as well, as it has no letter to go by, and a
 * sentence with a button in it gets .bidi-run, which lays it out left to right.
 * A label beside its own icon is left alone, so the icon stays on the side the layout gives it.
 *
 * Runs only in a right-to-left page and only inside [data-content-lang="en"]: the layouts put that on the page's
 * content (not the top bar or the footer, which are translated). Take it off once a page's own text is in a
 * right-to-left language. Text that scripts add later (tables, lists, messages) is marked as it arrives.
 */
import { $$ } from './dom.js';

// the first letter that has a direction: Latin (left to right), or Hebrew and Arabic (right to left)
const STRONG = /[A-Za-z\u00C0-\u024F\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
const RIGHT_TO_LEFT = /[\u0590-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFF]/;
// code keeps its own direction; an element with its own dir has chosen; the top bar and footer are translated;
// what people type is theirs, and an editor's HTML is what gets saved, so it gets no classes
const SKIP = 'script, style, svg, code, pre, kbd, samp, input, textarea, select, option, [contenteditable], .top, .foot, [dir]:not(html)';
// a phone number has no letters, so it would read backwards ("+44 7700 900123" as "900123 7700 44+")
const PHONE = /^\+\d[\d\s().-]{5,}$/;
// a label beside its own icon stays as it is, so the icon keeps the side the layout gives it
const ICON = ':scope > :is(svg, img, .ico, .av)';

// every element with text under the given roots whose first letter reads left to right
function english(roots) {
  const seen = new Set();
  const found = [];
  roots.forEach((root) => {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    for (let node = walker.nextNode(); node; node = walker.nextNode()) {
      const el = node.parentElement;
      if (!el || seen.has(el) || !node.textContent.trim()) continue;
      seen.add(el);
      if (el.classList.contains('bidi-ltr') || el.closest(SKIP) || el.querySelector(ICON)) continue;
      const text = el.textContent.trim();
      const first = text.match(STRONG);
      if (first ? !RIGHT_TO_LEFT.test(first[0]) : PHONE.test(text)) found.push(el);
    }
  });
  return found;
}

// A sentence with a button or a pill in it ("No email after a minute? Send it again"): the browser treats the
// button as a neutral mark and, in a right-to-left block, sends the question mark to the button's side even when
// the sentence reads left to right. Such a block of text is laid out left to right instead (.bidi-run).
const ATOMIC = /^inline-(block|flex|grid)$/;
function atomicRun(el) {
  if (!/^(block|inline|list-item)$/.test(getComputedStyle(el).display)) return false;
  return [...el.children].some((c) => ATOMIC.test(getComputedStyle(c).display));
}

function mark(roots) {
  const found = english(roots);
  // read every alignment first and change classes after, so the page restyles once
  const start = found.map((el) => getComputedStyle(el).textAlign === 'start');
  const run = found.map(atomicRun);
  found.forEach((el, i) => {
    el.classList.add('bidi-ltr');
    if (!STRONG.test(el.textContent)) el.classList.add('bidi-num');
    if (start[i]) el.classList.add('bidi-start');
    if (run[i]) el.classList.add('bidi-run');
  });
}

/** Marks left-to-right text in right-to-left pages, now and as content is drawn, and follows language changes */
export function initBidi({ settings: S }) {
  const root = document.documentElement;
  const scopes = () => $$('[data-content-lang="en"]');
  const rtl = () => root.getAttribute('dir') === 'rtl';
  let queued = [];
  let raf = 0;
  const observer = new MutationObserver((records) => {
    // a script that sets textContent adds a text node, so the element around it is checked again
    records.forEach((r) => {
      if (r.type === 'characterData') queued.push(r.target.parentElement);
      r.addedNodes.forEach((n) => queued.push(n.nodeType === 1 ? n : n.parentElement));
    });
    if (!queued.length || raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      const added = [...new Set(queued)].filter((n) => n?.isConnected);
      queued = [];
      // a node inside another added node is walked with it
      mark(added.filter((n) => !added.some((o) => o !== n && o.contains(n))));
    });
  });
  const run = () => {
    observer.disconnect();
    if (!rtl()) return;
    const all = scopes();
    mark(all);
    all.forEach((scope) => observer.observe(scope, { childList: true, characterData: true, subtree: true }));
  };
  run();
  S.subscribe((s, changed) => {
    if (changed.includes('dir') || changed.includes('lang')) run();
  });
}
