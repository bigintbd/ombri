/**
 * Tag field: [data-tags] holds a list of tags (.tag-list), a text input and a hidden input that carries the
 * tags as one comma-separated value for the form.
 *
 *   Enter or a comma adds what's typed as a tag; Backspace in the empty input removes the last tag;
 *   each tag has its own Remove button. data-max limits the count; data-suggest="a|b|c" offers
 *   suggestions (a native <datalist>). Duplicates are skipped and said so.
 *   data-required on the box makes at least one tag required (checked through the text input's validity).
 *   Each change after the first draw fires a change event on the hidden input, so pages can follow the tags.
 */
import { $, html, render, icon } from '../core/dom.js';

/** Switches on every [data-tags] field inside scope */
export function initTags({ toast, scope = document }) {
  scope.querySelectorAll('[data-tags]').forEach((box) => {
    const input = $('.tag-in', box);
    const list = $('.tag-list', box);
    const out = $('input[type="hidden"]', box);
    const live = $('.tag-live', box);
    const max = Number(box.dataset.max) || Infinity;
    const required = box.hasAttribute('data-required');
    let tags = out.value ? out.value.split(',').filter(Boolean) : [];
    let ready = false;

    const draw = () => {
      render(
        list,
        html`${tags.map(
          (t, i) =>
            html`<li class="tag">
              <span>${t}</span><button type="button" class="tag-x" data-i="${i}" aria-label="Remove ${t}">${icon('x')}</button>
            </li>`,
        )}`,
      );
      const was = out.value;
      out.value = tags.join(',');
      if (ready && was !== out.value) out.dispatchEvent(new Event('change', { bubbles: true }));
      input.setCustomValidity(required && !tags.length ? 'Add at least one tag' : '');
      input.placeholder = tags.length >= max ? `Up to ${max} tags` : box.dataset.placeholder || 'Add a tag';
      box.classList.toggle('full', tags.length >= max);
    };
    const say = (text) => {
      live.textContent = text;
    };
    const add = (raw) => {
      const t = raw.trim().replace(/,+$/, '');
      if (!t) return;
      if (tags.length >= max) {
        say(`You can add up to ${max} tags`);
        toast(`Up to ${max} tags`);
        return;
      }
      if (tags.some((x) => x.toLowerCase() === t.toLowerCase())) {
        say(`${t} is already added`);
        return;
      }
      tags.push(t);
      draw();
      say(`${t} added, ${tags.length} tags`);
    };

    input.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ',') {
        e.preventDefault();
        add(input.value);
        input.value = '';
      } else if (e.key === 'Backspace' && !input.value && tags.length) {
        const gone = tags.pop();
        draw();
        say(`${gone} removed`);
      }
    });
    // a suggestion picked from the list arrives as one input event with the whole word
    input.addEventListener('input', (e) => {
      if (e.inputType === 'insertReplacementText' || (box.dataset.suggest && box.dataset.suggest.split('|').includes(input.value))) {
        add(input.value);
        input.value = '';
      }
    });
    input.addEventListener('blur', () => {
      if (input.value.trim()) {
        add(input.value);
        input.value = '';
      }
    });
    list.addEventListener('click', (e) => {
      const x = e.target.closest('.tag-x');
      if (!x) return;
      const [gone] = tags.splice(Number(x.dataset.i), 1);
      draw();
      say(`${gone} removed`);
      input.focus();
    });
    box.addEventListener('click', (e) => {
      if (e.target === box || e.target === list) input.focus();
    });
    box.closest('form')?.addEventListener('reset', () => {
      tags = [];
      setTimeout(draw);
    });
    draw();
    ready = true;
  });
}
