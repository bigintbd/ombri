/**
 * Field helpers, switched on by data attributes:
 *
 *   textarea[data-count="280"]    counts characters into the element named by aria-describedby's
 *                                  first id with the class .count; past the limit it says how many over
 *   input[data-range-out="id"]    writes a range's value into <output id> (data-unit adds a unit, data-prefix
 *                                  goes in front, data-labels="a|b|c" names each step)
 *   [data-stepper]                a number field between − and + buttons; the buttons stop at min and max
 *   [data-dual-range]             two range inputs over one track (a low and a high value) that can't cross;
 *                                  the filled part between them and the outputs [data-low] and [data-high] follow
 *   [data-dropzone="listId"]      a file input with a drop area: dropped or chosen files are listed in
 *                                  ul#listId with their size and a Remove button; a .dz-none line right after
 *                                  the list shows while it is empty
 */
import { $, $$, html, render, icon } from '../core/dom.js';

const kb = (n) => (n < 1024 ? `${n} B` : n < 1048576 ? `${(n / 1024).toFixed(0)} KB` : `${(n / 1048576).toFixed(1)} MB`);

/* ---------- Character count ---------- */
function counts(scope) {
  $$('textarea[data-count], input[data-count]', scope).forEach((field) => {
    const max = Number(field.dataset.count);
    const out = (field.getAttribute('aria-describedby') || '')
      .split(' ')
      .map((id) => document.getElementById(id))
      .find((el) => el && el.classList.contains('count'));
    if (!out) return;
    let said = '';
    const draw = () => {
      const left = max - field.value.length;
      const text = left >= 0 ? `${left} characters left` : `${-left} characters over the limit`;
      out.classList.toggle('over', left < 0);
      out.classList.toggle('near', left >= 0 && left <= max * 0.1);
      field.setCustomValidity(left < 0 ? text : '');
      if (text !== said) out.textContent = text;
      said = text;
    };
    field.addEventListener('input', draw);
    draw();
  });
}

/* ---------- A range's value beside it ---------- */
function rangeOuts(scope) {
  $$('input[data-range-out]', scope).forEach((range) => {
    const out = document.getElementById(range.dataset.rangeOut);
    if (!out) return;
    const labels = range.dataset.labels ? range.dataset.labels.split('|') : null;
    const say = () => {
      const v = Number(range.value);
      const text = labels
        ? labels[v - Number(range.min || 0)]
        : `${range.dataset.prefix || ''}${v.toLocaleString()}${range.dataset.unit || ''}`;
      out.value = text;
      if (labels) range.setAttribute('aria-valuetext', text);
      range.style.setProperty('--fill', `${((v - (+range.min || 0)) / ((+range.max || 100) - (+range.min || 0))) * 100}%`);
    };
    range.addEventListener('input', say);
    say();
  });
}

/* ---------- − and + around a number ---------- */
function steppers(scope) {
  $$('[data-stepper]', scope).forEach((box) => {
    const input = $('input', box);
    const [down, up] = $$('button', box);
    const min = input.min === '' ? -Infinity : Number(input.min);
    const max = input.max === '' ? Infinity : Number(input.max);
    const step = Number(input.step) || 1;
    const sync = () => {
      const v = Number(input.value);
      down.disabled = v <= min;
      up.disabled = v >= max;
    };
    const nudge = (d) => {
      const v = Math.min(max, Math.max(min, (Number(input.value) || 0) + d * step));
      input.value = String(v);
      input.dispatchEvent(new Event('input', { bubbles: true }));
      input.dispatchEvent(new Event('change', { bubbles: true }));
      sync();
      if ((d < 0 && down.disabled) || (d > 0 && up.disabled)) input.focus(); // the pressed button just switched off
    };
    down.addEventListener('click', () => nudge(-1));
    up.addEventListener('click', () => nudge(1));
    input.addEventListener('input', sync);
    sync();
  });
}

/* ---------- Low and high value on one track ---------- */
function dualRanges(scope) {
  $$('[data-dual-range]', scope).forEach((box) => {
    const [lo, hi] = $$('input[type="range"]', box);
    const outLo = $('[data-low]', box);
    const outHi = $('[data-high]', box);
    const min = Number(lo.min);
    const span = Number(lo.max) - min;
    const gap = Number(box.dataset.gap || lo.step || 1);
    const unit = box.dataset.prefix || '';
    const draw = (moved) => {
      let a = Number(lo.value);
      let b = Number(hi.value);
      if (a > b - gap) {
        if (moved === lo) a = b - gap;
        else b = a + gap;
        lo.value = String(a);
        hi.value = String(b);
      }
      box.style.setProperty('--lo', `${((a - min) / span) * 100}%`);
      box.style.setProperty('--hi', `${((b - min) / span) * 100}%`);
      if (outLo) outLo.value = `${unit}${a.toLocaleString()}`;
      if (outHi) outHi.value = `${unit}${b.toLocaleString()}`;
      lo.setAttribute('aria-valuetext', `${unit}${a.toLocaleString()}`);
      hi.setAttribute('aria-valuetext', `${unit}${b.toLocaleString()}`);
    };
    lo.addEventListener('input', () => draw(lo));
    hi.addEventListener('input', () => draw(hi));
    draw();
  });
}

/* ---------- Drop area for files ---------- */
const TYPE_ICON = (f) =>
  f.type.startsWith('image/') ? 'image' : f.type === 'application/pdf' ? 'file-text' : /sheet|csv|excel/.test(f.type) ? 'sheet' : 'file';
function dropzones(scope, toast) {
  $$('[data-dropzone]', scope).forEach((zone) => {
    const input = $('input[type="file"]', zone);
    const list = document.getElementById(zone.dataset.dropzone);
    const max = Number(zone.dataset.maxMb || 10) * 1048576;
    let files = [];
    const draw = () => {
      render(
        list,
        html`${files.map(
          (f, i) =>
            html`<li class="dz-file">
              <span class="dz-i" data-shape="soft">${icon(TYPE_ICON(f))}</span>
              <span class="dz-t"><b>${f.name}</b><small>${kb(f.size)}</small></span>
              <button type="button" class="dz-x" data-i="${i}" aria-label="Remove ${f.name}">${icon('x')}</button>
            </li>`,
        )}`,
      );
      zone.classList.toggle('has-files', files.length > 0);
      const none = list.nextElementSibling;
      if (none?.classList.contains('dz-none')) none.hidden = files.length > 0; // "nothing added yet"

      window.Ombri?.shapes?.apply(list);
    };
    const add = (picked) => {
      const big = [...picked].filter((f) => f.size > max);
      files = files.concat([...picked].filter((f) => f.size <= max));
      if (big.length) toast(`${big.map((f) => f.name).join(', ')} is over ${zone.dataset.maxMb || 10} MB and was left out`);
      else if (picked.length) toast(`${picked.length === 1 ? picked[0].name : `${picked.length} files`} added`);
      draw();
    };
    input.addEventListener('change', () => {
      add(input.files);
      input.value = ''; // the same file can be chosen again after removing it
    });
    ['dragenter', 'dragover'].forEach((t) =>
      zone.addEventListener(t, (e) => {
        e.preventDefault();
        zone.classList.add('over');
      }),
    );
    ['dragleave', 'drop'].forEach((t) => zone.addEventListener(t, () => zone.classList.remove('over')));
    zone.addEventListener('drop', (e) => {
      e.preventDefault();
      if (e.dataTransfer?.files?.length) add(e.dataTransfer.files);
    });
    list.addEventListener('click', (e) => {
      const x = e.target.closest('.dz-x');
      if (!x) return;
      const [gone] = files.splice(Number(x.dataset.i), 1);
      draw();
      toast(`${gone.name} removed`);
      ($('.dz-x', list) || input).focus();
    });
  });
}

/** Switches on the field helpers in the header above for every match inside scope */
export function initFields({ toast, scope = document }) {
  counts(scope);
  rangeOuts(scope);
  steppers(scope);
  dualRanges(scope);
  dropzones(scope, toast);
}
