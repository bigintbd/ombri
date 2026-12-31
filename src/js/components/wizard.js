/**
 * Step-by-step form: form[data-wizard] holds
 *   ol.wz-steps > li > button.wz-step       one per step (the step list; a finished step can be revisited)
 *   section.wz-panel                         one per step, in the same order (hidden but the current one)
 *   .wz-bar                                  the progress bar (its --done is set as steps finish; with
 *                                            data-wz-fill="count" on the form it counts the current step too)
 *   button[data-wz="back"], button[data-wz="next"], button[type="submit"]   the actions
 *   [data-review="name"]                     on the last step, filled with the value of the field with that
 *                                            name (a select shows its option's text, a radio its label)
 *   .wz-done                                 shown in place of the form's steps when it is finished
 *
 * Next checks the current step's fields with the browser's own rules before moving on.
 */
import { $, $$ } from '../core/dom.js';

function valueOf(form, name) {
  const el = form.elements.namedItem(name);
  if (!el) return '';
  if (el instanceof RadioNodeList || el.type === 'radio') {
    const on = [...(el.length ? el : [el])].find((r) => r.checked);
    return on ? (form.querySelector(`label[for="${on.id}"] .tile-t b`)?.textContent || on.value).trim() : '';
  }
  if (el.tagName === 'SELECT') return el.selectedOptions[0]?.textContent.trim() || '';
  if (el.type === 'checkbox') return el.checked ? 'Yes' : 'No';
  if (el.type === 'password') return el.value ? '•'.repeat(Math.min(12, el.value.length)) : '';
  return el.value.trim();
}

/** Switches on every form[data-wizard] inside scope */
export function initWizards({ toast, scope = document }) {
  $$('form[data-wizard]', scope).forEach((form) => {
    const steps = $$('.wz-step', form);
    const panels = $$('.wz-panel', form);
    const back = $('[data-wz="back"]', form);
    const next = $('[data-wz="next"]', form);
    const finish = $('[type="submit"]', form);
    const bar = $('.wz-bar', form);
    const count = $('.wz-count', form);
    let at = 0;
    let reached = 0;

    const fieldsOf = (panel) => $$('input, select, textarea', panel).filter((f) => !f.disabled && f.type !== 'hidden');
    const valid = (panel) => fieldsOf(panel).every((f) => f.checkValidity());

    const show = (i, focus = true) => {
      at = i;
      reached = Math.max(reached, i);
      panels.forEach((p, k) => {
        p.hidden = k !== i;
      });
      steps.forEach((s, k) => {
        const li = s.parentElement;
        li.classList.toggle('is-done', k < reached);
        li.classList.toggle('is-now', k === i);
        s.disabled = k > reached;
        if (k === i) s.setAttribute('aria-current', 'step');
        else s.removeAttribute('aria-current');
      });
      back.hidden = i === 0;
      next.hidden = i === panels.length - 1;
      finish.hidden = i !== panels.length - 1;
      const share = form.dataset.wzFill === 'count' ? (i + 1) / panels.length : i / (panels.length - 1);
      if (bar) bar.style.setProperty('--done', `${share * 100}%`);
      if (count) count.textContent = `Step ${i + 1} of ${panels.length}`;
      if (i === panels.length - 1) {
        $$('[data-review]', form).forEach((el) => {
          el.textContent = valueOf(form, el.dataset.review) || '—';
        });
      }
      if (focus) $('h2, h3', panels[i])?.focus();
    };

    const tryNext = () => {
      const panel = panels[at];
      if (!valid(panel)) {
        panel.classList.add('was-validated');
        fieldsOf(panel)
          .find((f) => !f.checkValidity())
          ?.focus();
        return false;
      }
      panel.classList.remove('was-validated');
      show(at + 1);
      return true;
    };

    next.addEventListener('click', tryNext);
    back.addEventListener('click', () => show(at - 1));
    steps.forEach((s, k) =>
      s.addEventListener('click', () => {
        if (k === at) return;
        if (k < at) show(k);
        else if (k <= reached && valid(panels[at])) show(k);
        else tryNext();
      }),
    );
    // Enter in a field moves on rather than sending the whole form early
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && e.target.matches('input:not([type="checkbox"], [type="radio"])') && at < panels.length - 1) {
        e.preventDefault();
        tryNext();
      }
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const panel = panels[at];
      if (!valid(panel)) {
        panel.classList.add('was-validated');
        fieldsOf(panel)
          .find((f) => !f.checkValidity())
          ?.focus();
        return;
      }
      const done = $('.wz-done', form.parentElement);
      form.hidden = true;
      if (done) {
        done.hidden = false;
        $('h2', done)?.focus();
      }
      toast(form.dataset.doneToast || 'All done');
    });
    $('[data-wz="again"]', form.parentElement)?.addEventListener('click', () => {
      form.reset();
      panels.forEach((p) => p.classList.remove('was-validated'));
      reached = 0;
      form.hidden = false;
      $('.wz-done', form.parentElement).hidden = true;
      form.dispatchEvent(new Event('input', { bubbles: true }));
      show(0);
    });
    show(0, false);
  });
}
