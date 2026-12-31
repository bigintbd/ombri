/**
 * Input helpers, switched on by data attributes:
 *
 *   textarea[data-autosize]        grows with its text (data-max-rows caps it; past that it scrolls)
 *   input[type=file][data-avatar="imgId"]
 *                                  shows the chosen picture in img#imgId; a [data-avatar-clear="inputId"]
 *                                  button puts the original back
 *   input[type=color][data-color-sync="textId"]
 *                                  keeps a colour well and a hex text field (input#textId) in step; buttons with
 *                                  [data-color-pick="#hex"] inside [data-color-for="colorId"] set both
 *   input[data-mask="card|expiry|cvc|phone|date|time|money|digits"]
 *                                  formats as you type and sets a matching pattern check; a card field names
 *                                  its brand in the element given by data-mask-brand
 *   input[data-check-all="name"]   ticks or clears every checkbox with that name, and shows a dash when only
 *                                  some are ticked; input[data-indeterminate] starts with the dash
 *   [data-meter="72"]              sets --v on a ring meter (.cring) or anything drawn from a percentage
 *   [data-inline-edit]             a value shown as text with an Edit button; editing swaps in a field with
 *                                  Save and Cancel (Enter saves, Escape cancels)
 *   .chip-x > button               removes its chip, says so in the page toast and moves focus to the next chip
 *                                  (not inside [data-chip-own], whose page script handles its own chips)
 *   [data-more-label] (collapse)   the button reads data-more-label while its target is open
 */
import { $, $$ } from '../core/dom.js';

/* ---------- Growing text areas ---------- */
function autosize(scope) {
  $$('textarea[data-autosize]', scope).forEach((ta) => {
    const max = Number(ta.dataset.maxRows || 0);
    const fit = () => {
      ta.style.height = 'auto';
      const cs = getComputedStyle(ta);
      const line = parseFloat(cs.lineHeight) || 20;
      const pad =
        parseFloat(cs.paddingTop) + parseFloat(cs.paddingBottom) + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth);
      const cap = max ? max * line + pad : Infinity;
      const h = Math.min(ta.scrollHeight + parseFloat(cs.borderTopWidth) + parseFloat(cs.borderBottomWidth), cap);
      ta.style.height = `${h}px`;
      ta.style.overflowY = ta.scrollHeight > cap ? 'auto' : 'hidden';
    };
    ta.addEventListener('input', fit);
    new ResizeObserver(() => fit()).observe(ta.parentElement);
    fit();
  });
}

/* ---------- Picture preview ---------- */
function avatars(scope, toast) {
  $$('input[type="file"][data-avatar]', scope).forEach((input) => {
    const img = document.getElementById(input.dataset.avatar);
    if (!img) return;
    const original = img.getAttribute('src');
    let url = '';
    const set = (src) => {
      if (url) URL.revokeObjectURL(url);
      url = src && src !== original ? src : '';
      img.src = src || original;
    };
    input.addEventListener('change', () => {
      const file = input.files && input.files[0];
      if (!file) return;
      const maxMb = Number(input.dataset.maxMb || 0);
      if (!file.type.startsWith('image/')) {
        toast?.(`${file.name} isn’t a picture`);
        input.value = '';
        return;
      }
      if (maxMb && file.size > maxMb * 1048576) {
        toast?.(`${file.name} is over ${maxMb} MB`);
        input.value = '';
        return;
      }
      set(URL.createObjectURL(file));
      toast?.('New picture shown. It stays in your browser on this sample page.');
    });
    $$(`[data-avatar-clear="${input.id}"]`, scope).forEach((btn) =>
      btn.addEventListener('click', () => {
        input.value = '';
        set('');
      }),
    );
  });
}

/* ---------- Colour well and hex field ---------- */
const HEX = /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i;
const fullHex = (v) => {
  const m = v.trim().match(HEX);
  if (!m) return '';
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return `#${h.toLowerCase()}`;
};

function colors(scope) {
  $$('input[type="color"][data-color-sync]', scope).forEach((well) => {
    const text = document.getElementById(well.dataset.colorSync);
    if (!text) return;
    const show = (hex) => {
      well.value = hex;
      text.value = hex;
      text.setCustomValidity('');
      (well.closest('.color-box') || well.closest('.color-field'))?.style.setProperty('--pick', hex);
      $$(`[data-color-for="${well.id}"] [data-color-pick]`, scope).forEach((b) =>
        b.setAttribute('aria-pressed', String(fullHex(b.dataset.colorPick) === hex)),
      );
    };
    well.addEventListener('input', () => show(well.value));
    text.addEventListener('input', () => {
      const hex = fullHex(text.value);
      text.setCustomValidity(hex ? '' : 'Use a hex colour like #1e7a5f');
      if (hex) {
        well.value = hex;
        (well.closest('.color-box') || well.closest('.color-field'))?.style.setProperty('--pick', hex);
      }
    });
    text.addEventListener('change', () => {
      const hex = fullHex(text.value);
      if (hex) show(hex);
    });
    $$(`[data-color-for="${well.id}"] [data-color-pick]`, scope).forEach((b) =>
      b.addEventListener('click', () => show(fullHex(b.dataset.colorPick))),
    );
    show(fullHex(well.value) || '#000000');
  });
}

/* ---------- Masks ---------- */
const digits = (v) => v.replace(/\D/g, '');
const group = (d, sizes) => {
  const out = [];
  let i = 0;
  for (const n of sizes) {
    if (i >= d.length) break;
    out.push(d.slice(i, i + n));
    i += n;
  }
  return out;
};
const brandOf = (d) =>
  /^3[47]/.test(d)
    ? 'American Express'
    : /^4/.test(d)
      ? 'Visa'
      : /^(5[1-5]|2[2-7])/.test(d)
        ? 'Mastercard'
        : /^6(011|5)/.test(d)
          ? 'Discover'
          : '';

const MASKS = {
  card: {
    pattern: '[0-9 ]{15,23}',
    title: 'A card number of 15 or 16 digits',
    mode: 'numeric',
    format: (v) => {
      const d = digits(v).slice(0, 19);
      const amex = /^3[47]/.test(d);
      return group(d.slice(0, amex ? 15 : 19), amex ? [4, 6, 5] : [4, 4, 4, 4, 3]).join(' ');
    },
  },
  expiry: {
    pattern: '(0[1-9]|1[0-2]) / [0-9]{2}',
    title: 'Month and year, like 08 / 29',
    mode: 'numeric',
    format: (v, del) => {
      let d = digits(v).slice(0, 4);
      if (d.length === 1 && Number(d) > 1) d = `0${d}`;
      if (d.length >= 2) return del && d.length === 2 ? d : `${d.slice(0, 2)} / ${d.slice(2)}`;
      return d;
    },
  },
  cvc: { pattern: '[0-9]{3,4}', title: '3 or 4 digits', mode: 'numeric', format: (v) => digits(v).slice(0, 4) },
  phone: {
    pattern: '\\+?[0-9 ]{7,17}',
    title: 'A phone number of 7 to 15 digits',
    mode: 'tel',
    format: (v) => {
      const plus = v.trim().startsWith('+');
      const d = digits(v).slice(0, 15);
      return (plus ? '+' : '') + group(d, plus ? [2, 4, 3, 3, 3] : [5, 3, 3, 4]).join(' ');
    },
  },
  date: {
    pattern: '(0[1-9]|[12][0-9]|3[01])/(0[1-9]|1[0-2])/[0-9]{4}',
    title: 'Day, month and year, like 24/12/2026',
    mode: 'numeric',
    format: (v, del) => {
      const p = group(digits(v).slice(0, 8), [2, 2, 4]);
      const s = p.join('/');
      const full = (p.length === 1 && p[0].length === 2) || (p.length === 2 && p[1].length === 2);
      return !del && full ? `${s}/` : s;
    },
  },
  time: {
    pattern: '([01][0-9]|2[0-3]):[0-5][0-9]',
    title: 'A 24-hour time, like 09:30',
    mode: 'numeric',
    format: (v, del) => {
      const d = digits(v).slice(0, 4);
      if (d.length > 2 || (d.length === 2 && !del)) return `${d.slice(0, 2)}:${d.slice(2)}`;
      return d;
    },
  },
  money: {
    pattern: '[0-9,]+(\\.[0-9]{1,2})?',
    title: 'An amount, like 1,250.00',
    mode: 'decimal',
    format: (v) => {
      const clean = v.replace(/[^\d.]/g, '');
      const [whole = '', ...rest] = clean.split('.');
      const w = whole.replace(/^0+(?=\d)/, '').replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return rest.length ? `${w}.${rest.join('').slice(0, 2)}` : w;
    },
  },
  digits: { pattern: '[0-9]+', title: 'Numbers only', mode: 'numeric', format: (v) => digits(v) },
};

function masks(scope) {
  $$('input[data-mask]', scope).forEach((input) => {
    const m = MASKS[input.dataset.mask];
    if (!m) return;
    if (!input.hasAttribute('pattern')) input.setAttribute('pattern', m.pattern);
    if (!input.hasAttribute('inputmode')) input.setAttribute('inputmode', m.mode);
    if (!input.title) input.title = m.title;
    const brand = input.dataset.maskBrand ? document.getElementById(input.dataset.maskBrand) : null;
    const apply = (del) => {
      const before = input.value;
      const caretAtEnd = input.selectionStart === before.length;
      const next = m.format(before, del);
      if (next !== before) {
        input.value = next;
        if (caretAtEnd) input.setSelectionRange(next.length, next.length);
      }
      if (brand) {
        const b = brandOf(digits(next));
        brand.textContent = b || 'Card';
        brand.dataset.brand = b ? b.toLowerCase().replace(/\s+/g, '-') : '';
      }
    };
    input.addEventListener('input', (e) => apply((e.inputType || '').startsWith('delete')));
    if (input.value) apply(true);
  });
}

/* ---------- Meters ---------- */
function meters(scope) {
  $$('[data-meter]', scope).forEach((el) => {
    const v = Math.max(0, Math.min(100, Number(el.dataset.meter) || 0));
    el.style.setProperty('--v', String(v));
    if (!el.hasAttribute('role')) {
      el.setAttribute('role', 'meter');
      el.setAttribute('aria-valuemin', '0');
      el.setAttribute('aria-valuemax', '100');
    }
    el.setAttribute('aria-valuenow', String(v));
  });
}

/* ---------- Tick all ---------- */
function checkAll(scope) {
  $$('input[data-indeterminate]', scope).forEach((c) => {
    c.indeterminate = true;
  });
  $$('input[data-check-all]', scope).forEach((all) => {
    const kids = () => $$(`input[type="checkbox"][name="${all.dataset.checkAll}"]`, scope).filter((k) => !k.disabled);
    const draw = () => {
      const on = kids().filter((k) => k.checked).length;
      all.checked = on > 0 && on === kids().length;
      all.indeterminate = on > 0 && on < kids().length;
    };
    all.addEventListener('change', () => {
      kids().forEach((k) => {
        k.checked = all.checked;
      });
      draw();
    });
    kids().forEach((k) => k.addEventListener('change', draw));
    draw();
  });
}

/* ---------- Click to edit ---------- */
function inlineEdits(scope, toast) {
  $$('[data-inline-edit]', scope).forEach((box) => {
    const view = $('.ie-view', box);
    const form = $('.ie-form', box);
    const field = form && $('input, textarea, select', form);
    const value = $('.ie-value', box);
    const editBtn = $('.ie-edit', box);
    if (!view || !form || !field || !value || !editBtn) return;
    const open = () => {
      field.value = value.textContent.trim();
      view.hidden = true;
      form.hidden = false;
      field.focus();
      field.select?.();
    };
    const close = () => {
      form.hidden = true;
      view.hidden = false;
      editBtn.focus();
    };
    editBtn.addEventListener('click', open);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (!field.checkValidity()) {
        field.reportValidity();
        return;
      }
      const next = field.value.trim();
      const changed = next !== value.textContent.trim();
      value.textContent = next;
      close();
      if (changed) toast?.(`${box.dataset.inlineEdit || 'Value'} saved`);
    });
    $('.ie-cancel', form)?.addEventListener('click', close);
    form.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        close();
      }
    });
  });
}

/* ---------- Removable chips: .chip-x with a button inside; focus moves to the next chip ---------- */
function chips(scope, toast) {
  scope.addEventListener('click', (e) => {
    const btn = e.target.closest('.chip-x > button');
    // a list marked data-chip-own handles its own chips (filters in use on the app pages)
    if (!btn || btn.closest('[data-chip-own]')) return;
    const chip = btn.parentElement;
    const box = chip.parentElement;
    const all = $$('.chip-x > button', box);
    const i = all.indexOf(btn);
    const next = all[i + 1] || all[i - 1];
    const name = chip.textContent.trim();
    chip.remove();
    if (next) {
      next.focus();
    } else {
      box.setAttribute('tabindex', '-1');
      box.focus();
    }
    toast?.(`${name} removed`);
  });
}

/* ---------- "Show more" buttons: data-more-label swaps the label while the target is open ---------- */
function moreLabels(scope) {
  $$('[data-more-label][data-bs-target]', scope).forEach((btn) => {
    const target = document.querySelector(btn.dataset.bsTarget);
    if (!target) return;
    const closed = btn.textContent;
    const open = btn.dataset.moreLabel;
    target.addEventListener('shown.bs.collapse', () => {
      btn.textContent = open;
    });
    target.addEventListener('hidden.bs.collapse', () => {
      btn.textContent = closed;
    });
  });
}

/** Switches on the input helpers in the header above for every match inside scope */
export function initInputs({ toast, scope = document } = {}) {
  autosize(scope);
  avatars(scope, toast);
  colors(scope);
  masks(scope);
  checkAll(scope);
  meters(scope);
  inlineEdits(scope, toast);
  chips(scope, toast);
  moreLabels(scope);
}
