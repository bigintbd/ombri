/**
 * Repeating groups of fields, switched on by markup: "Add another" for a list of the same few fields.
 *
 *   <div data-repeater data-repeater-min="1" data-repeater-max="8" data-repeater-name="Contact">
 *     <ol class="rep-list"></ol>
 *     <template> one group: fields whose id, for and name hold __n__ (a placeholder that is still a valid id) </template>
 *     <button type="button" data-repeater-add>Add another</button>
 *   </div>
 *   [data-repeater-remove] inside a group removes it; [data-repeater-up] and [data-repeater-down] move it
 *
 * Each group is a numbered <li>; __n__ in the template becomes its number (1, 2, 3…) and every id, for and name is
 * numbered again after a move or a removal, so labels stay tied to their fields and the form sends name[1],
 * name[2] in order. The group starts with min groups, Add stops at max, and Remove stops at min. Focus goes to
 * the new group's first field, or after a removal to the group that took its place. A change fires
 * "ombri:repeater" with detail { count }.
 */
import { $, $$ } from '../core/dom.js';

/** Switches on every [data-repeater] on the page */
export function initRepeaters({ toast }) {
  $$('[data-repeater]').forEach((rep) => {
    const list = $('.rep-list', rep);
    const tpl = $('template', rep);
    const add = $('[data-repeater-add]', rep);
    const min = Number(rep.dataset.repeaterMin || 0);
    const max = Number(rep.dataset.repeaterMax || 50);
    const noun = rep.dataset.repeaterName || 'Group';
    const groups = () => $$(':scope > li', list);

    // ids, for and name carry the group's number, so a move or removal numbers them again
    const renumber = () => {
      groups().forEach((li, k) => {
        const n = String(k + 1);
        li.dataset.n = n;
        $$('[data-rep-id], [data-rep-for], [data-rep-name], [data-rep-text]', li).forEach((el) => {
          if (el.dataset.repId) el.id = el.dataset.repId.replace(/__n__/g, n);
          if (el.dataset.repFor) el.htmlFor = el.dataset.repFor.replace(/__n__/g, n);
          if (el.dataset.repName) el.name = el.dataset.repName.replace(/__n__/g, n);
          if (el.dataset.repText) el.textContent = el.dataset.repText.replace(/__n__/g, n);
        });
        $$('[data-rep-label]', li).forEach((el) => el.setAttribute('aria-label', el.dataset.repLabel.replace(/__n__/g, n)));
      });
      const count = groups().length;
      add.disabled = count >= max;
      $$('[data-repeater-remove]', list).forEach((b) => {
        b.disabled = count <= min;
      });
      $$('[data-repeater-up]', list).forEach((b, k) => {
        b.disabled = k === 0;
      });
      $$('[data-repeater-down]', list).forEach((b, k) => {
        b.disabled = k === count - 1;
      });
      rep.dispatchEvent(new CustomEvent('ombri:repeater', { bubbles: true, detail: { count } }));
    };
    // the template's __n__ placeholders move to data-rep-* so they can be filled again later
    const fresh = () => {
      const li = document.createElement('li');
      li.className = 'rep-item';
      li.append(tpl.content.cloneNode(true));
      $$('[id], [for], [name], [aria-label], .rep-n', li).forEach((el) => {
        if (el.id?.includes('__n__')) el.dataset.repId = el.id;
        if (el.htmlFor?.includes('__n__')) el.dataset.repFor = el.htmlFor;
        if (el.getAttribute('name')?.includes('__n__')) el.dataset.repName = el.getAttribute('name');
        if (el.getAttribute('aria-label')?.includes('__n__')) el.dataset.repLabel = el.getAttribute('aria-label');
        if (el.classList.contains('rep-n')) el.dataset.repText = el.textContent;
      });
      return li;
    };
    const addGroup = (focus) => {
      if (groups().length >= max) return;
      const li = fresh();
      list.append(li);
      renumber();
      window.Ombri?.enhance?.(li);
      if (focus) $('input, select, textarea', li)?.focus();
    };
    // after a move, focus stays on the button pressed, or on the other one once that end is reached
    const keep = (li, pressed, other) => {
      const b = $(pressed, li);
      (b.disabled ? $(other, li) : b)?.focus();
    };
    for (let k = 0; k < Math.max(min, 1); k++) addGroup(false);

    add.addEventListener('click', () => {
      addGroup(true);
      if (groups().length >= max) toast(`That's the most: ${max} ${noun.toLowerCase()}s`);
    });
    list.addEventListener('click', (e) => {
      const li = e.target.closest('.rep-item');
      if (!li) return;
      if (e.target.closest('[data-repeater-remove]')) {
        const next = li.nextElementSibling || li.previousElementSibling;
        li.remove();
        renumber();
        $('input, select, textarea', next || rep)?.focus();
        toast(`${noun} removed`);
      } else if (e.target.closest('[data-repeater-up]') && li.previousElementSibling) {
        li.previousElementSibling.before(li);
        renumber();
        keep(li, '[data-repeater-up]', '[data-repeater-down]');
      } else if (e.target.closest('[data-repeater-down]') && li.nextElementSibling) {
        li.nextElementSibling.after(li);
        renumber();
        keep(li, '[data-repeater-down]', '[data-repeater-up]');
      }
    });
  });
}
