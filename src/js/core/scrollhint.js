/**
 * Scroll hints: a box that scrolls sideways (a wide table, a row of chips or tabs) fades out at each edge that
 * has more behind it, so on a phone it is plain that the table or the row goes on.
 *
 * The fades themselves are CSS (base/_scrollhint.scss): two edges, drawn over the rows, that show by the
 * box's data-more attribute. This file keeps that attribute true: "start", "end", both or none, as the box
 * is scrolled, resized or filled. In a table whose first columns stay put (.t-sticky, Ombri.table's pin),
 * --sh-pin holds the width of those columns, so the start fade sits at their edge, not over them, and the
 * table snaps a column to that edge rather than leaving a sliver of one beside it.
 *
 * Every box that matches SEL, now or added later by a script, is looked after; add data-scroll-hint to any
 * other box that scrolls sideways.
 */
export const HINTED = '.table-responsive, .dt-scroll, .app-chips, .app-tabs, [data-scroll-hint]';

const seen = new WeakSet();
let sizes = null;

// the width of the columns that stay put at the start edge, from the first row's sticky cells
function pinned(box) {
  const row = box.querySelector('tr');
  if (!row) return 0;
  const rtl = getComputedStyle(box).direction === 'rtl';
  const edge = box.getBoundingClientRect();
  let w = 0;
  for (const cell of row.children) {
    const cs = getComputedStyle(cell);
    if (cs.position !== 'sticky' || cs.insetInlineStart === 'auto') continue;
    const r = cell.getBoundingClientRect();
    w = Math.max(w, rtl ? edge.right - r.left : r.right - edge.left);
  }
  return Math.round(w);
}

/** Sets a box's data-more from where it is scrolled to */
export function markScroll(box) {
  const room = box.scrollWidth - box.clientWidth;
  if (room <= 1) {
    if (box.hasAttribute('data-more')) box.removeAttribute('data-more');
    return;
  }
  const at = Math.abs(box.scrollLeft); // right-to-left boxes count towards the left in negative numbers
  const more = [at > 1 && 'start', at < room - 1 && 'end'].filter(Boolean).join(' ');
  if (box.getAttribute('data-more') !== more) box.setAttribute('data-more', more);
}

function watch(box) {
  if (seen.has(box)) return;
  seen.add(box);
  sizes.observe(box);
  if (box.firstElementChild) sizes.observe(box.firstElementChild);
  measure(box);
}

function measure(box) {
  if (box.querySelector('.t-sticky, .dt-pin')) {
    const w = pinned(box);
    if (w) box.style.setProperty('--sh-pin', `${w}px`);
    else box.style.removeProperty('--sh-pin');
  }
  markScroll(box);
}

// a box holding one table or one list, or a row of chips, takes the fades (base/_scrollhint.scss lays it out
// as a flex row, which would put two children side by side)
function fit(box) {
  const ok = box.matches('.app-chips') || box.children.length === 1;
  if (ok !== box.hasAttribute('data-sh')) box.toggleAttribute('data-sh', ok);
}

function scan(root = document) {
  const boxes = [...(root.matches?.(HINTED) ? [root] : []), ...(root.querySelectorAll?.(HINTED) || [])];
  boxes.forEach((box) => {
    fit(box);
    watch(box);
  });
}

// a chip or tab picked in a row that scrolls comes fully into view, clear of the fade, as do the row's
// pressed chip on the next frame (a page may draw the row again as it filters)
function reveal(row) {
  const on = row.querySelector('[aria-pressed="true"], [aria-selected="true"], .active, .is-on');
  if (!on || row.scrollWidth <= row.clientWidth + 1) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const r = on.getBoundingClientRect();
  const b = row.getBoundingClientRect();
  const room = parseFloat(getComputedStyle(row).getPropertyValue('--sh-w')) || 32;
  let by = 0;
  if (r.left < b.left + room) by = r.left - b.left - room;
  else if (r.right > b.right - room) by = r.right - b.right + room;
  if (by) row.scrollBy({ left: by, behavior: calm ? 'auto' : 'smooth' });
}

/** Starts the scroll hints for the page, and for anything a script adds to it later */
export function initScrollHints() {
  if (sizes) return;
  document.addEventListener('click', (e) => {
    const row = e.target.closest?.('.app-chips, .app-tabs');
    if (row) requestAnimationFrame(() => row.isConnected && reveal(row));
  });
  sizes = new ResizeObserver((entries) => {
    for (const { target } of entries) measure(target.matches(HINTED) ? target : target.parentElement);
  });
  document.addEventListener(
    'scroll',
    (e) => {
      if (e.target.matches?.(HINTED)) markScroll(e.target);
    },
    { capture: true, passive: true },
  );
  let queued = false;
  new MutationObserver(() => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      scan(); // boxes a script has added; a box's own size changes reach the ResizeObserver
    });
  }).observe(document.body, { childList: true, subtree: true });
  scan();
}
