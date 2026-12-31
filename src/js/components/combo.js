/**
 * Searchable select (ARIA combobox with a list box): [data-combo] holds
 *   input.combo-in[role="combobox"][aria-controls=listId]   what the person types
 *   ul[role="listbox"]#listId > li[role="option"][data-value]  the choices (any markup inside)
 *   input[type="hidden"]                                     the chosen value, sent with the form
 *
 * Typing filters the list; Up and Down move through it, Enter picks, Escape closes (and clears the text
 * when the list is already closed), Tab picks nothing. Opening it again shows every choice, with the one
 * picked in the middle of the list. The list opens under the field, and over it only when there is no room. Picking fills the input with the option's
 * data-label (or its text) and the hidden input with data-value. Focus stays in the input the whole time
 * (aria-activedescendant points at the active option).
 */
import { $, $$ } from '../core/dom.js';
import { scrollWithin } from '../core/popup.js';

let combos = 0;

/** Switches on every [data-combo] searchable select inside scope */
export function initCombos({ scope = document } = {}) {
  scope.querySelectorAll('[data-combo]').forEach((box) => {
    const n = ++combos;
    const input = $('.combo-in', box);
    const list = $('[role="listbox"]', box);
    const out = $('input[type="hidden"]', box);
    const empty = $('.combo-none', box);
    const options = $$('[role="option"]', list);
    const label = (o) => o.dataset.label || o.textContent.trim();
    options.forEach((o, i) => {
      o.id ||= `combo${n}-o${i}`;
      o.setAttribute('aria-selected', 'false');
    });
    let active = -1;
    let picked = options.find((o) => o.dataset.value === out.value) || null;

    const shown = () => options.filter((o) => !o.hidden);
    const setActive = (i) => {
      const vis = shown();
      active = vis.length ? (i + vis.length) % vis.length : -1;
      options.forEach((o) => o.classList.remove('active'));
      const o = vis[active];
      if (o) {
        o.classList.add('active');
        input.setAttribute('aria-activedescendant', o.id);
        scrollWithin(list, o);
      } else input.removeAttribute('aria-activedescendant');
    };
    // under the field, or over it when the window has no room under it and more above
    const place = () => {
      box.classList.remove('up');
      const f = input.getBoundingClientRect();
      const below = innerHeight - f.bottom - 18;
      box.classList.toggle('up', list.offsetHeight > below && f.top - 18 > below);
    };
    const open = () => {
      if (box.classList.contains('open')) return;
      box.classList.add('open');
      input.setAttribute('aria-expanded', 'true');
      place();
    };
    const close = () => {
      box.classList.remove('open');
      input.setAttribute('aria-expanded', 'false');
      input.removeAttribute('aria-activedescendant');
      active = -1;
      options.forEach((o) => o.classList.remove('active'));
    };
    // every choice when the text is empty or is the choice already picked, else those that match it
    const filter = () => {
      const typed = input.value.trim().toLowerCase();
      const q = picked && input.value === label(picked) ? '' : typed;
      options.forEach((o) => {
        o.hidden = q !== '' && !label(o).toLowerCase().includes(q); // the name, not the line under it
      });
      if (empty) empty.hidden = shown().length > 0;
    };
    const pick = (o) => {
      picked = o;
      options.forEach((x) => x.setAttribute('aria-selected', String(x === o)));
      input.value = label(o);
      out.value = o.dataset.value;
      out.dispatchEvent(new Event('change', { bubbles: true }));
      input.setCustomValidity('');
      close();
    };
    const check = () => {
      // typed text that isn't a choice doesn't count as one
      if (picked && input.value === label(picked)) return;
      picked = null;
      out.value = '';
      options.forEach((x) => x.setAttribute('aria-selected', 'false'));
      input.setCustomValidity(input.required || input.value ? 'Pick one from the list' : '');
    };

    input.addEventListener('input', () => {
      filter();
      open();
      setActive(0);
      check();
    });
    input.addEventListener('focus', () => {
      filter();
    });
    // opened again: every choice, the picked one in the middle of the list
    const reopen = () => {
      filter();
      open();
      setActive(Math.max(0, shown().indexOf(picked)));
      if (picked && !picked.hidden) scrollWithin(list, picked, 'center');
    };
    input.addEventListener('click', () => {
      if (box.classList.contains('open')) close();
      else reopen();
    });
    input.addEventListener('keydown', (e) => {
      const isOpen = box.classList.contains('open');
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        if (!isOpen) reopen();
        else setActive(active + (e.key === 'ArrowDown' ? 1 : -1));
      } else if (e.key === 'Enter' && isOpen) {
        e.preventDefault();
        const o = shown()[active];
        if (o) pick(o);
      } else if (e.key === 'Escape') {
        if (isOpen) {
          e.preventDefault();
          e.stopPropagation(); // don't close a dialog the field sits in
          close();
        } else if (input.value) {
          input.value = '';
          check();
        }
      } else if (e.key === 'Tab') close();
    });
    list.addEventListener('pointerdown', (e) => e.preventDefault()); // keep focus in the input
    list.addEventListener('click', (e) => {
      const o = e.target.closest('[role="option"]');
      if (o) pick(o);
    });
    input.addEventListener('blur', () => {
      close();
      check();
    });
    box.closest('form')?.addEventListener('reset', () => {
      picked = null;
      setTimeout(() => {
        out.value = '';
        input.setCustomValidity(input.required ? 'Pick one from the list' : '');
        options.forEach((x) => x.setAttribute('aria-selected', 'false'));
      });
    });
    if (picked) pick(picked);
    else check();
  });
}
