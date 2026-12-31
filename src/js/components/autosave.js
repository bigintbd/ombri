/**
 * Autosave: a form keeps a draft in the browser as it is filled in, and offers it back on the next visit.
 *
 *   <form data-autosave="support-request">     the draft's name (kept in localStorage as "ombri.draft.<name>")
 *     <p data-autosave-status></p>              optional: says "Saving…" and "Draft saved at 10:42"
 *     <div data-autosave-note></div>            optional: where the "draft restored" note goes (else the form's top)
 *   data-autosave-days="7"                     drafts older than this are dropped (default 7)
 *   data-autosave-skip on a field (or a part of the form) leaves it out of the draft
 *
 * What is saved: every named field but passwords, files, buttons, card fields (autocomplete="cc-…") and the
 * parts marked data-autosave-skip; checkbox groups and multiple selects keep every value picked. A text editor
 * (data-editor) is saved by its hidden field and drawn again from it, keeping only the tags its toolbar
 * makes. Saving waits until typing pauses.
 *
 * On a new visit with a draft that differs from the form, the draft is filled in and a note says when it was
 * saved, with a Discard draft button that puts back what the page had. Each restored field sends input and
 * change events, so counters, tags and other helpers catch up. The draft is removed when the form is sent
 * (submit with no errors, or ombri:sent and ombri:valid from data-validate) or reset.
 *
 * Drafts stay in this browser only and are not encrypted: leave out anything private with data-autosave-skip.
 *
 * autosave(form, { key, days, status, note }) does the same from a script, for a form a page fills in first
 * (the page then calls it after filling), and returns { save(), clear(), restore(), discard(), draft() }.
 * Events on the form: ombri:draft-saved, ombri:draft-restored, ombri:draft-discarded.
 *
 * Icons used here: i-check i-history i-rotate-ccw
 */
import { $, $$, html, render, icon, spinner } from '../core/dom.js';
import { setEditorContent } from './editor.js';

const SKIP_TYPES = /^(password|file|submit|button|reset|image)$/;
const WAIT = 700;
const forms = new WeakMap();

const clock = (t) => new Date(t).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
const when = (t) => {
  const d = new Date(t);
  const today = new Date();
  return d.toDateString() === today.toDateString()
    ? `today at ${clock(t)}`
    : `${d.toLocaleDateString([], { month: 'short', day: 'numeric' })} at ${clock(t)}`;
};

export function autosave(form, o = {}) {
  if (forms.has(form)) return forms.get(form);
  const key = `ombri.draft.${o.key || form.dataset.autosave || form.id}`;
  const days = Number(o.days ?? form.dataset.autosaveDays ?? 7);
  const statusEl = o.status || $('[data-autosave-status]', form);
  let noteEl = o.note || $('[data-autosave-note]', form);
  let timer = 0;
  let writing = false; // while a draft is put back, its own input and change events are not typing

  /* ---------- Reading and writing the fields ---------- */
  const fields = () =>
    [...form.elements].filter(
      (el) =>
        el.name &&
        !SKIP_TYPES.test(el.type) &&
        !(el.autocomplete || '').startsWith('cc-') &&
        !el.closest('[data-autosave-skip]') &&
        !el.disabled,
    );
  function read() {
    const out = {};
    fields().forEach((el) => {
      const group = form.elements.namedItem(el.name);
      const many = group instanceof RadioNodeList && el.type === 'checkbox';
      if (el.type === 'radio') {
        if (el.checked) out[el.name] = el.value;
        else out[el.name] ??= '';
      } else if (el.type === 'checkbox') {
        if (many) {
          out[el.name] ??= [];
          if (el.checked) out[el.name].push(el.value);
        } else out[el.name] = el.checked;
      } else if (el.multiple) out[el.name] = [...el.selectedOptions].map((x) => x.value);
      else out[el.name] = el.value;
    });
    return out;
  }
  // set the fields; a field that changed tells its helpers (counters, tags, an editor) with input and change
  function write(values) {
    const changed = new Set();
    fields().forEach((el) => {
      if (!(el.name in values)) return;
      const v = values[el.name];
      let was;
      if (el.type === 'radio' || el.type === 'checkbox') {
        was = el.checked;
        el.checked = Array.isArray(v) ? v.includes(el.value) : el.type === 'radio' ? el.value === v : Boolean(v);
        if (was !== el.checked) changed.add(el);
      } else if (el.multiple) {
        was = [...el.selectedOptions].map((x) => x.value).join();
        [...el.options].forEach((x) => (x.selected = v.includes(x.value)));
        if (was !== v.join()) changed.add(el);
      } else if (el.value !== String(v)) {
        el.value = String(v);
        changed.add(el);
      }
    });
    writing = true;
    changed.forEach((el) => {
      // a text editor draws its hidden field's HTML again (only the tags its toolbar makes)
      const editor = el.type === 'hidden' ? el.closest('[data-editor]') : null;
      if (editor) setEditorContent(editor, el.value);
      el.dispatchEvent(new Event('input', { bubbles: true }));
      el.dispatchEvent(new Event('change', { bubbles: true }));
    });
    writing = false;
    return changed.size;
  }
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  /* ---------- The draft in the browser ---------- */
  const draft = () => {
    try {
      const d = JSON.parse(localStorage.getItem(key) || 'null');
      if (!d || !d.values) return null;
      if (days > 0 && Date.now() - d.at > days * 864e5) {
        localStorage.removeItem(key);
        return null;
      }
      return d;
    } catch {
      return null;
    }
  };
  const original = read(); // what the page put in the form: Discard draft goes back to this
  function status(text) {
    if (statusEl) render(statusEl, text);
  }
  function save() {
    clearTimeout(timer);
    const values = read();
    if (same(values, original)) {
      clear();
      status('');
      return;
    }
    const at = Date.now();
    try {
      localStorage.setItem(key, JSON.stringify({ at, values }));
      status(html`${icon('check')}Draft saved at <time datetime="${new Date(at).toISOString()}">${clock(at)}</time>`);
      form.dispatchEvent(new CustomEvent('ombri:draft-saved', { bubbles: true, detail: { at } }));
    } catch {
      status('This browser is not keeping drafts');
    }
  }
  function clear() {
    clearTimeout(timer);
    try {
      localStorage.removeItem(key);
    } catch {
      // nothing kept
    }
    hideNote();
  }

  /* ---------- The note after a restore ---------- */
  function hideNote() {
    if (noteEl) noteEl.hidden = true;
  }
  function showNote(at) {
    if (!noteEl) {
      noteEl = document.createElement('div');
      form.prepend(noteEl);
    }
    noteEl.hidden = false;
    noteEl.className = 'as-note';
    noteEl.setAttribute('role', 'status');
    render(
      noteEl,
      html`${icon('history')}<span>Your draft from ${when(at)} is back in the form.</span
        ><button type="button" class="btn btn-sm btn-neutral" data-autosave-discard>Discard draft</button>`,
    );
  }
  function restore() {
    const d = draft();
    if (!d || same(d.values, read())) return false;
    write(d.values);
    showNote(d.at);
    status(html`${icon('check')}Draft saved at <time datetime="${new Date(d.at).toISOString()}">${clock(d.at)}</time>`);
    form.dispatchEvent(new CustomEvent('ombri:draft-restored', { bubbles: true, detail: { at: d.at } }));
    return true;
  }
  function discard() {
    clear();
    write(original);
    status('');
    if (noteEl) {
      noteEl.hidden = false;
      render(noteEl, html`${icon('rotate-ccw')}<span>Draft discarded. The form is as it was.</span>`);
    }
    form.dispatchEvent(new CustomEvent('ombri:draft-discarded', { bubbles: true }));
  }

  /* ---------- Listening ---------- */
  const later = (e) => {
    if (writing || e.target.closest?.('[data-autosave-skip]')) return;
    clearTimeout(timer);
    status(html`${spinner()}Saving…`);
    timer = setTimeout(save, WAIT);
  };
  form.addEventListener('input', later);
  form.addEventListener('change', later);
  form.addEventListener('click', (e) => {
    if (e.target.closest('[data-autosave-discard]')) {
      discard();
      (fields()[0] || form).focus?.();
    }
  });
  // sent: the draft has done its job
  form.addEventListener('ombri:sent', clear);
  form.addEventListener('ombri:valid', clear);
  form.addEventListener('submit', () => {
    if (!form.hasAttribute('data-validate') && form.checkValidity()) clear();
  });
  form.addEventListener('reset', () => setTimeout(() => (clear(), status(''))));
  // a draft kept before the page closes, even mid-pause
  window.addEventListener('pagehide', () => timer && save());

  const api = { save, clear, restore, discard, draft };
  forms.set(form, api);
  restore();
  return api;
}

/** Switches on drafts for every form[data-autosave] inside scope */
export function initAutosave(scope = document) {
  $$('form[data-autosave]', scope).forEach((f) => autosave(f));
}
