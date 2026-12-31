/**
 * Ombri's list for select fields where the browser can't draw its own list in Ombri's style.
 *
 * Chrome and Edge 135 and later style the browser's own list (appearance: base-select, skin/_select-panel.scss):
 * it opens under the field with the chosen option in the middle, and this file does nothing there. Firefox and
 * Safari on a computer would show the system's grey list instead, which scrolls the chosen option to its top.
 * There, every <select class="form-select"> (one choice, no size above 1) opens this list in its place: the same
 * panel as Ombri's suggestion lists, under the field and lined up with its start edge (over it only when the
 * window has no room under it), the chosen option in the middle and ticked, groups named, disabled options greyed.
 *
 * The select stays the browser's own control and the only source: its value, forms, labels and change events
 * work as before, and options a script adds later show up the next time the list opens.
 * Up and Down move, Home and End go to the ends, Page Up and Page Down jump eight, typing jumps to an option that
 * starts with the letters, Enter or Space picks, Escape closes and goes back to the field, Tab moves on.
 * The list opens with a click, Space, Alt+Down, F4, and on Apple computers the arrow keys too.
 *
 * Phones and tablets get it too: their system picker opens full screen or as a sheet in the phone's own theme
 * and font, which on a light page in a dark phone reads as another app. A tap opens the list under the field,
 * with rows tall enough for a finger; a swipe that starts on the field still scrolls the page.
 * The status filter in Ombri.table's bar (.dt-filter select) is one of these fields too.
 * Opt out on one field with data-picker="native".
 */
import { fieldPopper, panelHost, scrollWithin } from '../core/popup.js';

const SEL = ':is(select.form-select, .dt-filter select):not([multiple], [data-picker="native"])';
const apple = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
let lists = 0;
let open = null; // { select, box, popper, rows, active }
let typed = '';
let typedAt = 0;

/** True where this list stands in for the browser's own */
const needed = (select) => select?.matches?.(SEL) && select.size <= 1 && !select.disabled && !CSS.supports('appearance', 'base-select');

function close(refocus = false) {
  if (!open) return;
  const { select, box, popper } = open;
  open = null;
  popper.destroy();
  box.remove();
  select.setAttribute('aria-expanded', 'false');
  if (refocus) select.focus({ preventScroll: true });
}

// one row for each option, a name for each group and a rule for each <hr>, in the select's own order
function rows(select, box) {
  const out = [];
  const row = (o) => {
    const li = document.createElement('li');
    li.className = 'sg-o';
    li.setAttribute('role', 'option');
    li.id = `${box.id}-${o.index}`;
    li.dataset.i = o.index;
    li.textContent = o.label || o.text;
    li.setAttribute('aria-selected', String(o.selected));
    if (o.disabled || o.parentElement.disabled) li.setAttribute('aria-disabled', 'true');
    out.push(li);
    return li;
  };
  const items = [];
  [...select.children].forEach((el) => {
    if (el.tagName === 'OPTION') items.push(row(el));
    else if (el.tagName === 'HR') {
      const hr = document.createElement('li');
      hr.className = 'sg-hr';
      hr.setAttribute('role', 'separator');
      items.push(hr);
    } else if (el.tagName === 'OPTGROUP') {
      const g = document.createElement('li');
      g.setAttribute('role', 'group');
      const name = document.createElement('span');
      name.className = 'sg-g';
      name.id = `${box.id}-g${items.length}`;
      name.textContent = el.label;
      g.setAttribute('aria-labelledby', name.id);
      const ul = document.createElement('ul');
      ul.setAttribute('role', 'none');
      ul.append(...[...el.querySelectorAll('option')].map(row));
      g.append(name, ul);
      items.push(g);
    }
  });
  box.replaceChildren(...items);
  return out;
}

function activate(i, where = 'nearest') {
  const r = open.rows[i];
  if (!r) return;
  open.rows[open.active]?.classList.remove('is-active');
  open.active = i;
  r.classList.add('is-active');
  open.box.setAttribute('aria-activedescendant', r.id);
  scrollWithin(open.box, r, where);
}

// the next option that can be picked, from i in steps of by (or the last one there is)
function step(i, by) {
  const n = open.rows.length;
  let j = Math.max(0, Math.min(n - 1, i + by));
  const dir = by < 0 ? -1 : 1;
  while (j >= 0 && j < n && open.rows[j].hasAttribute('aria-disabled')) j += dir;
  return j >= 0 && j < n ? j : open.active;
}

function pick(i) {
  const { select } = open;
  const r = open.rows[i];
  if (!r || r.hasAttribute('aria-disabled')) return;
  const changed = select.selectedIndex !== Number(r.dataset.i);
  select.selectedIndex = Number(r.dataset.i);
  close(true);
  if (changed) {
    select.dispatchEvent(new Event('input', { bubbles: true }));
    select.dispatchEvent(new Event('change', { bubbles: true }));
  }
}

function keys(e) {
  const k = e.key;
  const moves = { ArrowDown: 1, ArrowUp: -1, PageDown: 8, PageUp: -8 };
  if (k in moves) activate(step(open.active, moves[k]));
  else if (k === 'Home') activate(step(-1, 1));
  else if (k === 'End') activate(step(open.rows.length, -1));
  else if (k === 'Enter' || k === ' ') pick(open.active);
  else if (k === 'Escape') {
    e.stopPropagation(); // a list inside a modal closes, the modal stays
    close(true);
  } else if (k === 'Tab') {
    close(true); // focus goes back to the field, and Tab carries on from there
    return;
  } else if (k.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey) {
    // typing jumps to the next option that starts with the letters typed in the last half second
    typed = performance.now() - typedAt > 500 ? k.toLowerCase() : typed + k.toLowerCase();
    typedAt = performance.now();
    const n = open.rows.length;
    const from = typed.length === 1 ? open.active + 1 : open.active;
    for (let s = 0; s < n; s++) {
      const r = open.rows[(from + s) % n];
      if (!r.hasAttribute('aria-disabled') && r.textContent.trim().toLowerCase().startsWith(typed)) {
        activate((from + s) % n);
        break;
      }
    }
  } else return;
  e.preventDefault();
}

function show(select) {
  close();
  const box = document.createElement('ul');
  box.className = 'sg-pop sel-pop';
  box.id = `sel${++lists}`;
  box.tabIndex = -1;
  box.setAttribute('role', 'listbox');
  const lab = select.labels?.[0]?.textContent.trim() || select.getAttribute('aria-label');
  if (lab) box.setAttribute('aria-label', lab);
  panelHost(select).append(box);
  box.style.setProperty('--sg-w', `${select.offsetWidth}px`); // at least as wide as its field
  open = { select, box, popper: fieldPopper(select, box), rows: rows(select, box), active: -1 };
  select.setAttribute('aria-controls', box.id);
  select.setAttribute('aria-expanded', 'true');
  const chosen = open.rows.findIndex((r) => r.getAttribute('aria-selected') === 'true');
  activate(chosen >= 0 ? chosen : step(-1, 1), 'center'); // the chosen option in the middle of the list
  box.focus({ preventScroll: true });
  box.addEventListener('keydown', keys);
  box.addEventListener('pointerdown', (e) => e.preventDefault()); // a click picks; the list keeps focus till then
  box.addEventListener('click', (e) => {
    const r = e.target.closest('.sg-o');
    if (r) pick(open.rows.indexOf(r));
  });
  box.addEventListener('pointermove', (e) => {
    const r = e.target.closest('.sg-o');
    if (r && !r.hasAttribute('aria-disabled') && open.rows.indexOf(r) !== open.active) activate(open.rows.indexOf(r));
  });
  box.addEventListener('focusout', (e) => {
    if (open?.box === box && !box.contains(e.relatedTarget)) close();
  });
}

/** Gives every select field, now and later, Ombri's list where the browser can't draw its own in Ombri's style */
export function initSelectLists() {
  if (CSS.supports('appearance', 'base-select')) return; // the browser's own list, styled, is the one
  // a press opens Ombri's list instead of the system's
  document.addEventListener(
    'mousedown',
    (e) => {
      const select = e.target.closest?.('select');
      if (e.button !== 0 || !needed(select)) return;
      e.preventDefault();
      if (open?.select === select) close(true);
      else {
        select.focus({ preventScroll: true });
        show(select);
      }
    },
    true,
  );
  // a tap: the finger's lift opens the list, and the browser's own picker, which opens on that lift or on the
  // press it would send next, never does; a finger that moves is scrolling the page and is left alone
  let tap = null;
  document.addEventListener(
    'touchstart',
    (e) => {
      const select = e.target.closest?.('select');
      tap = needed(select) && e.touches.length === 1 ? { select, x: e.touches[0].clientX, y: e.touches[0].clientY } : null;
    },
    { capture: true, passive: true },
  );
  document.addEventListener(
    'touchend',
    (e) => {
      const t = tap;
      tap = null;
      const end = e.changedTouches[0];
      if (!t || e.target.closest?.('select') !== t.select || Math.hypot(end.clientX - t.x, end.clientY - t.y) > 10) return;
      e.preventDefault();
      if (open?.select === t.select) close(true);
      else {
        t.select.focus({ preventScroll: true });
        show(t.select);
      }
    },
    { capture: true, passive: false },
  );
  document.addEventListener(
    'keydown',
    (e) => {
      const select = e.target.closest?.('select');
      if (!needed(select) || open) return;
      const arrows = e.key === 'ArrowDown' || e.key === 'ArrowUp';
      if (e.key === ' ' || e.key === 'F4' || (arrows && (e.altKey || apple))) {
        e.preventDefault();
        show(select);
      }
    },
    true,
  );
}
