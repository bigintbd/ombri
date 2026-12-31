/**
 * Ombri's colour panel for the browser's colour fields, exposed as Ombri.colorPicker.
 *
 * Every <input type="color"> gets it with no markup and no setup: a click, Enter, Space or Alt+Down opens a
 * panel in place of the system's colour window. The field stays the browser's own, with its id, name and value
 * (#rrggbb); choosing writes the value and fires "input" while dragging and "change" when done, as the
 * browser's own window does.
 *
 *   the shade square    saturation across, brightness down; drag, or the arrow keys (Shift for bigger steps)
 *   the hue strip       the colour round the wheel; drag, or Left and Right
 *   the hex field       type a colour (#1e7a5f or 1e7a5f)
 *   swatches            Ombri's palette, one press each
 *   pick from screen    where the browser can (the EyeDropper API)
 *
 * Opt out on one field with data-picker="native". Escape closes and goes back to the field.
 *
 * Icons used here: i-pipette
 */
import { fieldPopper, panelHost } from '../core/popup.js';
import { html, render, icon } from '../core/dom.js';
import { t } from '../core/i18n.js';

const SEL = 'input[type="color"]:not([data-picker="native"])';
const SWATCHES = [
  '#1e7a5f',
  '#0f766e',
  '#0369a1',
  '#2563eb',
  '#4f46e5',
  '#7c3aed',
  '#c026d3',
  '#db2777',
  '#dc2626',
  '#ea580c',
  '#ca8a04',
  '#65a30d',
  '#0f172a',
  '#475569',
  '#94a3b8',
  '#e2e8f0',
];

const clamp = (n, a, b) => Math.min(b, Math.max(a, n));
const hex2 = (n) => Math.round(n).toString(16).padStart(2, '0');
function toRgb(hex) {
  const m = /^#?([0-9a-f]{6}|[0-9a-f]{3})$/i.exec(String(hex).trim());
  if (!m) return null;
  const h = m[1].length === 3 ? [...m[1]].map((c) => c + c).join('') : m[1];
  return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16));
}
function toHsv([r, g, b]) {
  const [R, G, B] = [r / 255, g / 255, b / 255];
  const max = Math.max(R, G, B);
  const d = max - Math.min(R, G, B);
  let h = 0;
  if (d) h = max === R ? ((G - B) / d) % 6 : max === G ? (B - R) / d + 2 : (R - G) / d + 4;
  return { h: (h * 60 + 360) % 360, s: max ? d / max : 0, v: max };
}
function toHex({ h, s, v }) {
  const f = (n) => {
    const k = (n + h / 60) % 6;
    return v - v * s * Math.max(0, Math.min(k, 4 - k, 1));
  };
  return `#${hex2(f(5) * 255)}${hex2(f(3) * 255)}${hex2(f(1) * 255)}`;
}

// a field drawn as a small swatch or hidden inside a button-like label anchors the panel to that label
const host = panelHost;
const anchor = (input) => (input.getBoundingClientRect().width < 8 && input.closest('label')) || input;

let open = null; // { input, pop, popper, hsv, start }

function emit(type) {
  open.input.dispatchEvent(new Event(type, { bubbles: true }));
}

function set(hsv, { fire = 'input', redraw = true } = {}) {
  open.hsv = hsv;
  const hex = toHex(hsv);
  if (open.input.value !== hex) {
    open.input.value = hex;
    emit(fire);
  }
  if (redraw) paint();
}

function paint() {
  const { pop, hsv } = open;
  const hex = toHex(hsv);
  pop.style.setProperty('--cpk-hue', `hsl(${hsv.h} 100% 50%)`);
  pop.style.setProperty('--cpk-x', `${hsv.s * 100}%`);
  pop.style.setProperty('--cpk-y', `${(1 - hsv.v) * 100}%`);
  pop.style.setProperty('--cpk-h', `${(hsv.h / 360) * 100}%`);
  pop.style.setProperty('--cpk-now', hex);
  const area = pop.querySelector('.cpk-area');
  area.setAttribute(
    'aria-valuetext',
    `${t('colour.saturation')} ${Math.round(hsv.s * 100)}%, ${t('colour.brightness')} ${Math.round(hsv.v * 100)}%`,
  );
  const hue = pop.querySelector('.cpk-hue');
  hue.setAttribute('aria-valuenow', String(Math.round(hsv.h)));
  const field = pop.querySelector('.cpk-hex');
  if (document.activeElement !== field) field.value = hex;
  pop.querySelectorAll('.cpk-sw').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.c === hex)));
}

function draw() {
  const drop = 'EyeDropper' in window;
  render(
    open.pop,
    html`<div
        class="cpk-area"
        role="slider"
        tabindex="0"
        aria-label="${t('colour.shade')}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
      >
        <span class="cpk-knob"></span>
      </div>
      <div class="cpk-row">
        <span class="cpk-now" aria-hidden="true"></span>
        <div class="cpk-hue" role="slider" tabindex="0" aria-label="${t('colour.hue')}" aria-valuemin="0" aria-valuemax="360">
          <span class="cpk-knob"></span>
        </div>
        ${drop ? html`<button type="button" class="ib cpk-drop" aria-label="${t('colour.fromScreen')}">${icon('pipette')}</button>` : ''}
      </div>
      <label class="cpk-hexrow"
        ><span>${t('colour.hex')}</span
        ><input type="text" class="form-control form-control-sm cpk-hex" spellcheck="false" autocomplete="off" maxlength="7"
      /></label>
      <div class="cpk-sws" role="group" aria-label="${t('colour.swatches')}">
        ${SWATCHES.map((c) => html`<button type="button" class="cpk-sw" data-c="${c}" aria-label="${c}" aria-pressed="false"></button>`)}
      </div>`,
  );
  open.pop.querySelectorAll('.cpk-sw').forEach((b) => b.style.setProperty('--sw', b.dataset.c));
  paint();
}

function drag(el, e, fn) {
  const r = el.getBoundingClientRect();
  const move = (ev) => fn(clamp((ev.clientX - r.left) / r.width, 0, 1), clamp((ev.clientY - r.top) / r.height, 0, 1));
  move(e);
  el.setPointerCapture(e.pointerId);
  const up = () => {
    el.removeEventListener('pointermove', move);
    el.removeEventListener('pointerup', up);
    emit('change');
  };
  el.addEventListener('pointermove', move);
  el.addEventListener('pointerup', up);
}

const rtl = () => getComputedStyle(open.pop).direction === 'rtl';

function openPicker(input, { focus = false } = {}) {
  if (!input || input.disabled || (open && open.input === input)) return;
  closePicker();
  const pop = document.createElement('div');
  pop.className = 'cpk-pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-label', t('colour.choose'));
  host(input).append(pop);
  open = { input, pop, hsv: toHsv(toRgb(input.value) || [0, 0, 0]), start: input.value, popper: null };
  input.setAttribute('aria-expanded', 'true');
  draw();
  open.popper = fieldPopper(anchor(input), pop);
  requestAnimationFrame(() => pop.classList.add('show'));

  pop.addEventListener('pointerdown', (e) => {
    const area = e.target.closest('.cpk-area');
    const hue = e.target.closest('.cpk-hue');
    if (area) {
      e.preventDefault();
      area.focus();
      drag(area, e, (x, y) => set({ ...open.hsv, s: x, v: 1 - y }));
    } else if (hue) {
      e.preventDefault();
      hue.focus();
      drag(hue, e, (x) => set({ ...open.hsv, h: (rtl() ? 1 - x : x) * 359.9 }));
    }
  });
  pop.addEventListener('click', async (e) => {
    const sw = e.target.closest('.cpk-sw');
    if (sw) {
      set(toHsv(toRgb(sw.dataset.c)));
      emit('change');
      return;
    }
    if (e.target.closest('.cpk-drop')) {
      try {
        const { sRGBHex } = await new window.EyeDropper().open();
        if (open) {
          set(toHsv(toRgb(sRGBHex)));
          emit('change');
        }
      } catch {
        // the person pressed Escape: nothing changes
      }
    }
  });
  pop.addEventListener('input', (e) => {
    if (!e.target.classList.contains('cpk-hex')) return;
    e.stopPropagation();
    const rgb = toRgb(e.target.value);
    if (rgb) set(toHsv(rgb));
  });
  pop.addEventListener('change', (e) => {
    if (!e.target.classList.contains('cpk-hex')) return;
    e.stopPropagation();
    e.target.value = toHex(open.hsv);
    emit('change');
  });
  pop.addEventListener('keydown', (e) => {
    const area = e.target.closest('.cpk-area');
    const hue = e.target.closest('.cpk-hue');
    if (!area && !hue) return;
    const big = e.shiftKey ? 10 : 1;
    let k = e.key;
    if (rtl() && (k === 'ArrowLeft' || k === 'ArrowRight')) k = k === 'ArrowLeft' ? 'ArrowRight' : 'ArrowLeft';
    const h = { ...open.hsv };
    if (area) {
      if (k === 'ArrowLeft') h.s = clamp(h.s - 0.01 * big, 0, 1);
      else if (k === 'ArrowRight') h.s = clamp(h.s + 0.01 * big, 0, 1);
      else if (k === 'ArrowUp') h.v = clamp(h.v + 0.01 * big, 0, 1);
      else if (k === 'ArrowDown') h.v = clamp(h.v - 0.01 * big, 0, 1);
      else return;
    } else if (k === 'ArrowLeft' || k === 'ArrowDown') h.h = (h.h - big + 360) % 360;
    else if (k === 'ArrowRight' || k === 'ArrowUp') h.h = (h.h + big) % 360;
    else return;
    e.preventDefault();
    set(h, { fire: 'input' });
  });
  pop.addEventListener('keyup', (e) => {
    if (e.key.startsWith('Arrow')) emit('change');
  });
  if (focus) pop.querySelector('.cpk-area').focus();
}

function closePicker({ refocus = false } = {}) {
  if (!open) return;
  const { input, pop, popper } = open;
  open = null;
  popper?.destroy();
  pop.remove();
  input.setAttribute('aria-expanded', 'false');
  if (refocus) input.focus();
}

/** Gives every colour field on the page, now and later, Ombri’s colour panel */
export function initColorPickers() {
  document.addEventListener('focusin', (e) => {
    const input = e.target.closest?.(SEL);
    if (input && !input.hasAttribute('aria-haspopup')) {
      input.setAttribute('aria-haspopup', 'dialog');
      input.setAttribute('aria-expanded', 'false');
    }
    if (open && e.target !== open.input && !open.pop.contains(e.target)) closePicker();
  });
  document.addEventListener('click', (e) => {
    const input = e.target.closest?.(SEL);
    if (input) {
      // the system's colour window stays shut
      e.preventDefault();
      if (open && open.input === input) closePicker();
      else openPicker(input, { focus: e.detail === 0 });
      return;
    }
    if (open && !open.pop.contains(e.target)) closePicker();
  });
  document.addEventListener(
    'keydown',
    (e) => {
      if (!open) {
        const input = e.target.closest?.(SEL);
        if (input && e.altKey && e.key === 'ArrowDown') {
          e.preventDefault();
          openPicker(input, { focus: true });
        }
        return;
      }
      // Tab from the field goes into its open panel
      if (e.key === 'Tab' && !e.shiftKey && e.target === open.input) {
        e.preventDefault();
        open.pop.querySelector('.cpk-area').focus();
        return;
      }
      if (e.key === 'Escape' && (e.target === open.input || open.pop.contains(e.target))) {
        e.preventDefault();
        e.stopPropagation(); // a panel inside a modal closes, the modal stays
        closePicker({ refocus: true });
      }
    },
    true,
  );
  // another script setting the field's value moves the open panel with it
  document.addEventListener('input', (e) => {
    if (open && e.target === open.input && toHex(open.hsv) !== e.target.value) {
      const rgb = toRgb(e.target.value);
      if (rgb) {
        open.hsv = toHsv(rgb);
        paint();
      }
    }
  });
  document.addEventListener('ombri:lang', () => open && draw());
}

export const colorPicker = { open: (input) => openPicker(input, { focus: true }), close: () => closePicker() };
