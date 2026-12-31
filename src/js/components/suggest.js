/**
 * Ombri's suggestion list for fields with a <datalist>, in place of the browser's own grey list.
 *
 * Every <input list="id"> gets it with no setup, including fields and lists that scripts draw later: the
 * datalist stays where it is and stays the source (scripts can keep filling it), and the field becomes an
 * ARIA combobox. Typing shows the suggestions that contain the text, those that start with it first; Down
 * (or Alt+Down) shows them all. Up and Down move, Enter or a click picks, Escape closes, Tab moves on.
 * Picking fills the field and fires "input" (inputType "insertReplacementText", as the browser's own list
 * does, so tag fields add the word) and "change".
 *
 * Opt out on one field with data-picker="native".
 */
import { fieldPopper, panelHost, scrollWithin } from '../core/popup.js';

const SEL = 'input[list]:not([data-picker="native"]), input[data-suggest-list]';
let lists = 0;
let open = null; // { input, box, popper, items, active }

// the browser's own list never opens: the field's list moves to data-suggest-list the first time it is reached
function adopt(input) {
  if (input.dataset.suggestList) return;
  const id = input.getAttribute('list');
  input.dataset.suggestList = id;
  input.removeAttribute('list');
  input.setAttribute('role', 'combobox');
  input.setAttribute('aria-autocomplete', 'list');
  input.setAttribute('aria-expanded', 'false');
  input.setAttribute('autocomplete', 'off');
}

function options(input, all) {
  const dl = document.getElementById(input.dataset.suggestList);
  if (!dl) return [];
  const q = all ? '' : input.value.trim().toLowerCase();
  const seen = new Set();
  const out = [];
  [...dl.options].forEach((o) => {
    const v = o.value;
    if (!v || seen.has(v) || o.disabled) return;
    seen.add(v);
    const at = v.toLowerCase().indexOf(q);
    if (q && at < 0) return;
    if (q && v.toLowerCase() === q) return; // already typed out in full
    out.push({ value: v, label: o.label && o.label !== v ? o.label : '', rank: at === 0 ? 0 : 1, at, len: q.length });
  });
  return out.sort((a, b) => a.rank - b.rank);
}

function close() {
  if (!open) return;
  open.popper?.destroy();
  open.box.remove();
  open.input.setAttribute('aria-expanded', 'false');
  open.input.removeAttribute('aria-activedescendant');
  open = null;
}

function mark(o) {
  const li = document.createElement('li');
  li.setAttribute('role', 'option');
  li.className = 'sg-o';
  li.dataset.value = o.value;
  const main = document.createElement('span');
  if (o.len) {
    const b = document.createElement('b');
    b.textContent = o.value.slice(o.at, o.at + o.len);
    main.append(o.value.slice(0, o.at), b, o.value.slice(o.at + o.len));
  } else {
    main.textContent = o.value;
  }
  li.append(main);
  if (o.label) {
    const small = document.createElement('small');
    small.textContent = o.label;
    li.append(small);
  }
  return li;
}

function show(input, all = false) {
  const items = options(input, all);
  if (!items.length) {
    close();
    return;
  }
  if (!open || open.input !== input) {
    close();
    const box = document.createElement('ul');
    box.className = 'sg-pop';
    box.setAttribute('role', 'listbox');
    box.id = `sg${++lists}`;
    const lab = input.labels?.[0];
    if (lab) box.setAttribute('aria-label', lab.textContent.trim());
    panelHost(input).append(box);
    input.setAttribute('aria-controls', box.id);
    input.setAttribute('aria-expanded', 'true');
    open = { input, box, active: -1, items: [] };
    // a tag field's box, not its small text input, is what the list hangs from
    const ref = input.closest('[data-tags]') || input;
    open.popper = fieldPopper(ref, box);
    box.style.setProperty('--sg-w', `${ref.offsetWidth}px`); // at least as wide as its field
    box.addEventListener('pointerdown', (e) => e.preventDefault()); // the field keeps focus
    box.addEventListener('click', (e) => {
      const li = e.target.closest('.sg-o');
      if (li) pick(li.dataset.value);
    });
  }
  open.items = items;
  open.active = -1;
  open.box.replaceChildren(
    ...items.map((o, i) => {
      const li = mark(o);
      li.id = `${open.box.id}-${i}`;
      li.setAttribute('aria-selected', 'false');
      return li;
    }),
  );
  input.removeAttribute('aria-activedescendant');
  open.popper.update();
}

function move(by) {
  const lis = [...open.box.children];
  if (!lis.length) return;
  open.active = open.active < 0 ? (by > 0 ? 0 : lis.length - 1) : (open.active + by + lis.length) % lis.length;
  lis.forEach((li, i) => li.setAttribute('aria-selected', String(i === open.active)));
  const li = lis[open.active];
  open.input.setAttribute('aria-activedescendant', li.id);
  scrollWithin(open.box, li);
}

let picking = false;
function pick(value) {
  const { input } = open;
  close();
  picking = true;
  input.value = value;
  input.dispatchEvent(new InputEvent('input', { bubbles: true, inputType: 'insertReplacementText', data: value }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  picking = false;
}

/** Gives every field with a list, now and later, Ombri’s suggestion list */
export function initSuggest() {
  document.addEventListener('focusin', (e) => {
    const input = e.target.closest?.(SEL);
    if (input) adopt(input);
    if (open && e.target !== open.input) close();
  });
  // a field reached by a click before focus: adopt it on the way in, so the browser's list never shows
  document.addEventListener(
    'pointerdown',
    (e) => {
      const input = e.target.closest?.(SEL);
      if (input) adopt(input);
    },
    true,
  );
  document.addEventListener('click', (e) => {
    const input = e.target.closest?.(SEL);
    if (input && document.activeElement === input && !open) show(input, !input.value);
    else if (open && !open.box.contains(e.target) && e.target !== open.input) close();
  });
  document.addEventListener('input', (e) => {
    if (picking) return;
    const input = e.target.closest?.(SEL);
    if (!input) return;
    adopt(input);
    if (input.value.trim()) show(input);
    else close();
  });
  document.addEventListener('focusout', (e) => {
    if (open && e.target === open.input) close();
  });
  // before the field's own keys (a tag field adds its text on Enter), so a picked suggestion wins
  document.addEventListener(
    'keydown',
    (e) => {
      const input = e.target.closest?.(SEL);
      if (!input) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        if (!open || open.input !== input) {
          if (e.key === 'ArrowDown') {
            e.preventDefault();
            show(input, true);
            if (open) move(1);
          }
          return;
        }
        e.preventDefault();
        move(e.key === 'ArrowDown' ? 1 : -1);
      } else if (e.key === 'Enter' && open?.input === input && open.active >= 0) {
        e.preventDefault();
        e.stopPropagation();
        pick(open.items[open.active].value);
      } else if (e.key === 'Escape' && open?.input === input) {
        e.preventDefault();
        e.stopPropagation();
        close();
      } else if (e.key === 'Tab') {
        close();
      }
    },
    true,
  );
}
