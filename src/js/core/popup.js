/**
 * Panels that hang from a form field (the date, time and colour pickers, suggestion lists, the select list):
 * one rule for where they open and one way to scroll the lists inside them.
 *
 *   fieldPopper(ref, panel)   places panel under ref, lined up with ref's start edge (its end edge in a
 *                             right-to-left page), 6px below it, and keeps it 12px inside the window. It turns
 *                             up over the field only when there is no room under it, and never opens to a side.
 *   panelHost(field)          where a panel goes in the page: the field's modal, side sheet or dialog (so their
 *                             focus trap lets it in), or the page itself, never inside a card whose
 *                             reveal-on-scroll transform would carry a fixed panel off with it
 *   scrollWithin(box, item, where)
 *                             scrolls box, and only box, so item shows: 'center' puts it in the middle (the
 *                             chosen row of a list that has just opened), 'nearest' moves it just into view
 *                             (the active row as the arrow keys go). The page itself never moves.
 */
import { createPopper } from '@popperjs/core';

/** Places panel under ref, flipping above only when it has no room below; returns the Popper instance */
export function fieldPopper(ref, panel) {
  const rtl = getComputedStyle(ref).direction === 'rtl';
  return createPopper(ref, panel, {
    placement: rtl ? 'bottom-end' : 'bottom-start',
    strategy: 'fixed',
    modifiers: [
      { name: 'offset', options: { offset: [0, 6] } },
      { name: 'preventOverflow', options: { padding: 12 } },
      { name: 'flip', options: { padding: 12, fallbackPlacements: [rtl ? 'top-end' : 'top-start'] } },
    ],
  });
}

/** The element a field's panel is appended to */
export const panelHost = (field) => field.closest('.modal, .offcanvas, dialog') || document.body;

/** Scrolls box so item shows, in its middle ('center') or just inside it ('nearest'); the page stays put */
export function scrollWithin(box, item, where = 'nearest') {
  if (!box || !item) return;
  const b = box.getBoundingClientRect();
  const r = item.getBoundingClientRect();
  const top = r.top - b.top - box.clientTop + box.scrollTop; // item's place inside the scrolled content
  if (where === 'center') box.scrollTop = top - (box.clientHeight - r.height) / 2;
  else if (top < box.scrollTop) box.scrollTop = top;
  else if (top + r.height > box.scrollTop + box.clientHeight) box.scrollTop = top + r.height - box.clientHeight;
}
