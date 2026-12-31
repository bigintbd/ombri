/**
 * Drag and drop into order, switched on by data attributes; no library.
 *
 *   [data-sortable]                    a list whose children can be dragged into a new order
 *   [data-sortable="group"]            lists with the same group name share their items: drag one across
 *   [data-sort-grip]                   inside an item: the part to drag by, a <button> (the whole item when
 *                                      there is none). From the keyboard, the grip's up and down arrows move
 *                                      the item, and Alt with the left or right arrow moves it to the list
 *                                      before or after in its group
 *   data-sort-name="…"                 on an item: what to call it when a move is read out (its text otherwise)
 *   data-sort-label="…"                on a list: what to call the list (its aria-label otherwise)
 *
 * The held item moves from place to place as the pointer passes, in rows, columns and grids (before or after
 * the nearest item), and the page scrolls near its top and bottom. Each move is read out through a polite live
 * region and fires "ombri:sort" on the list it lands in, with detail { item, from, to, index }. Nothing is
 * saved: the page decides what a new order means.
 */
import { $, $$ } from '../core/dom.js';

const ITEM = ':scope > :not(template, [hidden])';

/** Switches on every [data-sortable] list on the page */
export function initSortable() {
  let say = $('#ombri-sort-say');
  if (!say) {
    say = document.createElement('p');
    say.id = 'ombri-sort-say';
    say.className = 'visually-hidden';
    say.setAttribute('aria-live', 'polite');
    document.body.append(say);
  }
  const listOf = (el) => el.closest('[data-sortable]');
  const items = (list) => $$(ITEM, list);
  const nameOf = (item) => item.dataset.sortName || item.textContent.trim().replace(/\s+/g, ' ').slice(0, 60);
  const listName = (list) => list.dataset.sortLabel || list.getAttribute('aria-label') || 'the list';
  const group = (list) => (list.dataset.sortable ? $$(`[data-sortable="${CSS.escape(list.dataset.sortable)}"]`) : [list]);
  const rtl = (el) => getComputedStyle(el).direction === 'rtl';

  const done = (item, from, to) => {
    const index = items(to).indexOf(item);
    to.dispatchEvent(new CustomEvent('ombri:sort', { bubbles: true, detail: { item, from, to, index } }));
    say.textContent =
      from === to
        ? `${nameOf(item)}: place ${index + 1} of ${items(to).length}`
        : `${nameOf(item)} moved to ${listName(to)}, place ${index + 1} of ${items(to).length}`;
  };
  // a list whose first two items sit side by side is a row or a grid, not a column
  const across = (list) => {
    const [a, b] = items(list);
    if (!a || !b) return false;
    const ra = a.getBoundingClientRect();
    const rb = b.getBoundingClientRect();
    return Math.abs(ra.top - rb.top) < Math.min(ra.height, rb.height) / 2;
  };
  const refocus = (item) => ($('[data-sort-grip]', item) || item).focus();

  /* ---------- Keyboard: the grip's arrows ---------- */
  document.addEventListener('keydown', (e) => {
    const grip = e.target.closest?.('[data-sort-grip]');
    const item = grip && grip.parentElement && grip.closest('[data-sortable] > *');
    if (!item) return;
    const list = listOf(item);
    const all = items(list);
    const at = all.indexOf(item);
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      const to = at + (e.key === 'ArrowUp' ? -1 : 1);
      if (to < 0 || to >= all.length) return;
      e.preventDefault();
      if (e.key === 'ArrowUp') all[to].before(item);
      else all[to].after(item);
      refocus(item);
      done(item, list, list);
    } else if (e.altKey && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      const lists = group(list);
      const next = lists[lists.indexOf(list) + ((e.key === 'ArrowRight') !== rtl(list) ? 1 : -1)];
      if (!next) return;
      e.preventDefault();
      const there = items(next);
      const ref = there[Math.min(at, there.length)];
      if (ref) ref.before(item);
      else next.append(item);
      refocus(item);
      done(item, list, next);
    }
  });

  /* ---------- Pointer: lift, follow, drop ---------- */
  document.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    const grip = e.target.closest?.('[data-sort-grip]');
    let item = grip ? grip.closest('[data-sortable] > *') : null;
    // an item without a grip drags by itself, unless the press is on something of its own to use
    if (!item) {
      const whole = e.target.closest('[data-sortable] > *');
      if (!whole || $('[data-sort-grip]', whole) || e.target.closest('button, a, input, select, textarea, label')) return;
      item = whole;
    }
    const from = listOf(item);
    const lists = group(from);
    const start = { x: e.clientX, y: e.clientY };
    let lifted = false;
    const target = e.target;
    const lift = () => {
      // the item itself moves from place to place as the pointer passes, raised so it reads as held
      lifted = true;
      item.classList.add('sort-held');
      document.documentElement.classList.add('sorting');
      lists.forEach((l) => l.classList.add('sort-on'));
    };
    const move = (ev) => {
      if (!lifted) {
        if (Math.hypot(ev.clientX - start.x, ev.clientY - start.y) < 5) return;
        lift();
      }
      ev.preventDefault();
      // the list under the pointer, then the nearest item in it
      const under = document.elementFromPoint(ev.clientX, ev.clientY);
      const list = under && lists.find((l) => l.contains(under));
      if (list) {
        const others = items(list).filter((x) => x !== item);
        let best = null;
        let dist = Infinity;
        others.forEach((x) => {
          const r = x.getBoundingClientRect();
          const d = Math.hypot(ev.clientX - (r.left + r.width / 2), ev.clientY - (r.top + r.height / 2));
          if (d < dist) {
            dist = d;
            best = x;
          }
        });
        if (!best) list.append(item);
        else {
          const r = best.getBoundingClientRect();
          // in a grid or a row the pointer's side of the item decides; in a column, its half
          const inRow = across(list) && ev.clientY >= r.top && ev.clientY <= r.bottom;
          const after = inRow ? ev.clientX > r.left + r.width / 2 !== rtl(list) : ev.clientY > r.top + r.height / 2;
          if (after) best.after(item);
          else best.before(item);
        }
      }
      // scroll the page near its top and bottom edges
      if (ev.clientY < 40) window.scrollBy(0, -12);
      else if (ev.clientY > window.innerHeight - 40) window.scrollBy(0, 12);
    };
    const end = () => {
      document.removeEventListener('pointermove', move);
      document.removeEventListener('pointerup', end);
      document.removeEventListener('pointercancel', end);
      if (!lifted) return;
      item.classList.remove('sort-held');
      document.documentElement.classList.remove('sorting');
      lists.forEach((l) => l.classList.remove('sort-on'));
      // a drag is not a click on what it started on: swallow the click that may follow straight away
      const stop = (c) => {
        if (c.target === target || target.contains(c.target)) {
          c.preventDefault();
          c.stopPropagation();
        }
      };
      window.addEventListener('click', stop, true);
      setTimeout(() => window.removeEventListener('click', stop, true), 60);
      refocus(item);
      done(item, from, listOf(item));
    };
    document.addEventListener('pointermove', move, { passive: false });
    document.addEventListener('pointerup', end);
    document.addEventListener('pointercancel', end);
  });
}
