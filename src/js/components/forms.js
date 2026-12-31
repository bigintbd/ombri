/**
 * Form helpers, switched on by data attributes so any page can use them:
 *
 *   form[data-validate]        checks the form on submit with the browser's own rules and shows Bootstrap's
 *                              messages (.was-validated); a valid sample form then runs one of:
 *                              data-next="page.html"   go to that page
 *                              data-done="id"          swap the form's .auth-box for the panel with that id
 *                              data-done-toast="text"  show a toast and clear the form
 *                              (each pass also fires ombri:sent on the form, before any of these)
 *                              data-done-event         fire ombri:valid on the form (detail.submitter is the
 *                                                      button pressed) and leave the rest to the page
 *                              data-busy="Saving…"     the submit button's label while it works
 *                              data-summary="id"       lists every problem in element #id, each a link to its
 *                                                      field, and moves focus there
 *                              data-live               checks each field as soon as the person leaves it
 *   [data-pw-toggle="id"]      shows or hides the password in input #id
 *   [data-pw-meter="id"]       rates the password in input #id (data-level 0 to 4)
 *   input[data-match="id"]     must equal input #id (a new password typed twice)
 *   [data-otp]                 a one-time code split over one box per digit: typing moves on, Backspace moves
 *                              back, pasting fills every box, and a full code submits the form
 *   [data-resend="30"]         a "send again" button that then waits that many seconds; data-resend-say is the toast
 *   [data-echo="name"]         filled with the value of the field with that name when a form finishes
 *
 * And on every page: where the browser would show its own grey bubble ("Please fill out this field"), on a
 * form without novalidate or from reportValidity(), Ombri marks the field and writes the message under it
 * instead, in the field's .invalid-feedback (one is added when it has none) and in the language's own words
 * where the field gives them (its title, for a pattern). The first such field takes focus.
 *
 * Sample forms send nothing: a real app replaces what happens after the check.
 */
import { $, $$ } from '../core/dom.js';

const WAIT = 700; // the pretend round trip, so the busy state can be seen

function clock(sec) {
  return `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}

/* ---------- Show or hide a password ---------- */
function passwordToggles(scope) {
  $$('[data-pw-toggle]', scope).forEach((btn) => {
    const input = document.getElementById(btn.dataset.pwToggle);
    if (!input) return;
    btn.addEventListener('click', () => {
      const show = input.type === 'password';
      input.type = show ? 'text' : 'password';
      btn.setAttribute('aria-pressed', String(show)); // a toggle keeps one label, "Show password", and says pressed
      btn.querySelector('use').setAttribute('href', show ? '#i-eye-off' : '#i-eye');
    });
  });
}

/* ---------- Password strength ---------- */
const SAY = [
  'Use 8 or more characters with letters, numbers and a symbol.',
  'Too short: use 8 or more characters.',
  'Weak: add numbers, capitals or a symbol.',
  'Fair: a little longer makes it stronger.',
  'Strong password.',
];
/**
 * A password’s strength from 0 (empty) to 4 (strong): under 8 characters is 1, then a point each for length 12+, mixed case, a digit and a symbol
 */
export function passwordLevel(value) {
  if (!value) return 0;
  if (value.length < 8) return 1;
  const score = (value.length >= 12) + (/[a-z]/.test(value) && /[A-Z]/.test(value)) + /\d/.test(value) + /[^\w\s]/.test(value);
  return Math.min(4, Math.max(2, score + 1));
}
function passwordMeters(scope) {
  $$('[data-pw-meter]', scope).forEach((meter) => {
    const input = document.getElementById(meter.dataset.pwMeter);
    const say = $('.pw-say', meter);
    if (!input) return;
    const draw = () => {
      const level = passwordLevel(input.value);
      if (String(level) === meter.dataset.level) return; // only speak when the rating changes
      meter.dataset.level = String(level);
      say.textContent = SAY[level];
    };
    input.addEventListener('input', draw);
    draw();
  });
}

/* ---------- Two fields that must match ---------- */
function matches(scope) {
  $$('input[data-match]', scope).forEach((input) => {
    const other = document.getElementById(input.dataset.match);
    if (!other) return;
    const check = () => input.setCustomValidity(input.value && input.value !== other.value ? 'mismatch' : '');
    input.addEventListener('input', check);
    other.addEventListener('input', check);
    check();
  });
}

/* ---------- One-time code: one box per digit ---------- */
function otps(scope) {
  $$('[data-otp]', scope).forEach((set) => {
    const boxes = $$('.otp-i', set);
    const form = set.closest('form');
    const full = () => boxes.every((b) => /^\d$/.test(b.value));
    const fill = (from, digits) => {
      let i = from;
      for (const d of digits) {
        if (i >= boxes.length) break;
        boxes[i].value = d;
        i += 1;
      }
      boxes[Math.min(i, boxes.length - 1)].focus();
      if (full() && form) form.requestSubmit();
    };
    boxes.forEach((box, i) => {
      box.addEventListener('focus', () => box.select());
      box.addEventListener('input', () => {
        const digits = box.value.replace(/\D/g, '');
        box.value = '';
        if (digits) fill(i, digits);
      });
      box.addEventListener('keydown', (e) => {
        if (e.key === 'Backspace' && !box.value && i > 0) {
          e.preventDefault();
          boxes[i - 1].value = '';
          boxes[i - 1].focus();
        } else if (e.key === 'ArrowLeft' && i > 0) {
          e.preventDefault();
          boxes[i - 1].focus();
        } else if (e.key === 'ArrowRight' && i < boxes.length - 1) {
          e.preventDefault();
          boxes[i + 1].focus();
        }
      });
      box.addEventListener('paste', (e) => {
        const digits = (e.clipboardData?.getData('text') || '').replace(/\D/g, '');
        if (!digits) return;
        e.preventDefault();
        fill(i, digits);
      });
    });
  });
}

/* ---------- "Send again" with a wait ---------- */
function resends(scope, toast) {
  $$('[data-resend]', scope).forEach((btn) => {
    const label = btn.textContent;
    let left = 0;
    let timer = 0;
    btn.addEventListener('click', () => {
      if (left) return;
      toast(btn.dataset.resendSay || 'Sent again');
      left = Number(btn.dataset.resend) || 30;
      btn.setAttribute('aria-disabled', 'true'); // stays focusable, so keyboard focus isn't lost
      const tick = () => {
        if (!left) {
          clearInterval(timer);
          btn.textContent = label;
          btn.removeAttribute('aria-disabled');
          return;
        }
        btn.textContent = `Send again in ${clock(left)}`;
        left -= 1;
      };
      tick();
      timer = setInterval(tick, 1000);
    });
  });
}

/* ---------- Problems listed at the top of a long form ---------- */
function labelOf(field) {
  const id = field.id || field.closest('fieldset')?.id;
  const lab = (field.labels && field.labels[0]) || (id && document.querySelector(`label[for="${id}"]`));
  const legend = field.closest('fieldset')?.querySelector('legend');
  return (lab || legend)?.textContent.replace(/\s*\(optional\)/i, '').trim() || field.name;
}
function messageOf(field) {
  const ids = (field.getAttribute('aria-describedby') || '').split(' ');
  const fb = ids.map((id) => document.getElementById(id)).find((el) => el && el.classList.contains('invalid-feedback'));
  return fb ? fb.textContent.trim() : field.validationMessage;
}
function summarize(form, box) {
  const bad = [...form.elements].filter((f) => f.willValidate && !f.checkValidity());
  const seen = new Set();
  const rows = bad.filter((f) => {
    const k = f.type === 'radio' ? f.name : f.id || f.name;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
  box.hidden = false;
  const title = box.querySelector('.form-sum-t-text') || box.querySelector('.form-sum-t');
  const list = box.querySelector('ul');
  title.textContent = rows.length === 1 ? '1 thing needs fixing' : `${rows.length} things need fixing`;
  list.replaceChildren(
    ...rows.map((f) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = `#${f.id}`;
      a.textContent = `${labelOf(f)}: ${messageOf(f)}`;
      a.addEventListener('click', (e) => {
        e.preventDefault();
        f.focus();
      });
      li.append(a);
      return li;
    }),
  );
  box.focus();
}

/* ---------- Each field checked when it's left ---------- */
function live(form) {
  const mark = (f) => {
    if (!f.willValidate || f.type === 'checkbox' || f.type === 'radio') return;
    const ok = f.checkValidity();
    f.classList.toggle('is-invalid', !ok);
    f.classList.toggle('is-valid', ok && f.value !== '');
  };
  form.addEventListener('focusout', (e) => {
    if (e.target.matches('input, select, textarea') && (e.target.value || e.target.dataset.touched)) {
      e.target.dataset.touched = '1';
      mark(e.target);
    }
  });
  form.addEventListener('input', (e) => {
    if (e.target.dataset.touched) mark(e.target);
  });
  form.addEventListener('reset', () => {
    [...form.elements].forEach((f) => {
      f.classList.remove('is-valid', 'is-invalid');
      delete f.dataset.touched;
    });
  });
}

/* ---------- No browser bubbles: Ombri's own message under the field ---------- */
let bubbled = false;
let fbs = 0;
function quietBubbles() {
  if (quietBubbles.done) return;
  quietBubbles.done = true;
  document.addEventListener(
    'invalid',
    (e) => {
      const f = e.target;
      // a form that checks itself (novalidate, data-validate) draws its own messages; checkValidity() from a
      // script never shows a bubble, so only a submit or reportValidity() reaches here with one to replace
      if (f.form?.noValidate) return;
      e.preventDefault();
      let fb = (f.getAttribute('aria-describedby') || '')
        .split(' ')
        .map((id) => id && document.getElementById(id))
        .find((el) => el && el.classList.contains('invalid-feedback'));
      if (!fb) {
        fb = document.createElement('div');
        fb.className = 'invalid-feedback';
        fb.id = f.id ? `${f.id}Msg` : `ombriMsg${++fbs}`;
        (f.closest('.input-group') || f).after(fb);
        f.setAttribute('aria-describedby', `${f.getAttribute('aria-describedby') || ''} ${fb.id}`.trim());
      }
      if (!fb.dataset.own) fb.textContent = (f.validity.patternMismatch && f.title) || f.validationMessage;
      f.classList.add('is-invalid');
      f.setAttribute('aria-invalid', 'true');
      // the browser would focus the first field it complains about; one focus per check
      if (!bubbled) {
        bubbled = true;
        queueMicrotask(() => {
          bubbled = false;
        });
        f.focus();
      }
    },
    true,
  );
  // the mark goes as soon as the field is right
  document.addEventListener('input', (e) => {
    const f = e.target;
    if (f.classList?.contains('is-invalid') && f.getAttribute('aria-invalid') === 'true' && f.checkValidity?.()) {
      f.classList.remove('is-invalid');
      f.removeAttribute('aria-invalid');
    }
  });
}

/* ---------- Check, then finish a sample form ---------- */
function busy(btn, text) {
  const was = [...btn.childNodes];
  const spin = document.createElement('span');
  spin.className = 'spinner-border spinner-border-sm';
  spin.setAttribute('aria-hidden', 'true');
  const say = document.createElement('span');
  say.textContent = text;
  btn.replaceChildren(spin, say);
  btn.setAttribute('aria-busy', 'true');
  return () => {
    btn.replaceChildren(...was);
    btn.removeAttribute('aria-busy');
  };
}
function validation(scope, toast) {
  $$('form[data-validate]', scope).forEach((form) => {
    const summary = form.dataset.summary ? document.getElementById(form.dataset.summary) : null;
    if (form.hasAttribute('data-live')) live(form);
    form.addEventListener('reset', () => {
      form.classList.remove('was-validated');
      if (summary) summary.hidden = true;
    });
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (form.querySelector('[aria-busy="true"]')) return;
      if (!form.checkValidity()) {
        form.classList.add('was-validated');
        if (summary) summarize(form, summary);
        else form.querySelector(':invalid:not(fieldset)')?.focus();
        return;
      }
      if (summary) summary.hidden = true;
      const btn = form.querySelector('[type="submit"]');
      const restore = form.dataset.busy && btn ? busy(btn, form.dataset.busy) : () => {};
      setTimeout(() => {
        const { next, done, doneToast } = form.dataset;
        // every pass, whatever follows: drafts (autosave.js) and page scripts can tell the form was sent
        form.dispatchEvent(new CustomEvent('ombri:sent', { bubbles: true }));
        if (next) {
          location.href = next;
          return;
        }
        restore();
        if (form.hasAttribute('data-done-event')) {
          form.dispatchEvent(new CustomEvent('ombri:valid', { bubbles: true, detail: { submitter: e.submitter || null } }));
          return;
        }
        if (done) {
          $$('[data-echo]').forEach((el) => {
            const field = form.elements.namedItem(el.dataset.echo);
            if (field?.value) el.textContent = field.value;
          });
          const panel = document.getElementById(done);
          const box = form.closest('.auth-box');
          if (box) box.hidden = true;
          panel.hidden = false;
          $('h1, h2', panel)?.focus();
          return;
        }
        if (doneToast) toast(doneToast);
        form.reset();
        form.classList.remove('was-validated');
        const dialog = form.closest('.modal');
        // a form inside a modal is on a page with the Bootstrap add-on, so window.bootstrap has Modal
        if (dialog) window.bootstrap.Modal.getOrCreateInstance(dialog).hide();
      }, WAIT);
    });
  });
}

/** Switches on the form helpers in the header above for every match inside scope */
export function initForms({ toast, scope = document }) {
  passwordToggles(scope);
  passwordMeters(scope);
  matches(scope);
  otps(scope);
  resends(scope, toast);
  validation(scope, toast);
  quietBubbles();
}
