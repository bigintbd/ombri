/**
 * Ombri's own pickers for the browser's date and time fields, exposed as Ombri.picker.
 *
 * Every <input type="date">, "time", "datetime-local", "month" and "week" on a page gets them with no markup
 * and no setup, including fields that scripts add later: a click on the field, Alt+Down or F4 opens an Ombri
 * panel in place of the browser's own. The field itself stays the browser's: it keeps its id, name, value
 * (always the standard form: 2027-01-12, 09:30, 2027-01-12T09:30, 2027-01, 2027-W02), min, max, step,
 * required and validation, and typing into it still works. Choosing in the panel writes the value and fires
 * "input" and "change", as typing does.
 *
 *   date             a month of days; the title opens months, then years, for a far-off date
 *   month            the months of a year
 *   week             a month of days with week numbers; a day picks its whole week (ISO weeks, Monday first)
 *   time             a list of times in the field's step (15 minutes when its step is under 5 minutes)
 *   datetime-local   the days and the times side by side, then Done
 *
 * Days, months and times outside min and max can't be chosen. Names, the first day of the week and the clock
 * follow the interface language. On phones the panel opens from the bottom of the screen.
 * Keys: arrows move a day (a week up and down; a row in months and years), Page Up and Page Down a month
 * (with Shift, a year), Home and End the week's ends, Enter picks, Escape closes and goes back to the field.
 *
 * Opt out on one field with data-picker="native". Ombri.picker.open(input) opens the panel from a script.
 *
 * Icons used here: i-chevron-left i-chevron-right
 */
import { fieldPopper, panelHost, scrollWithin } from '../core/popup.js';
import { html, render, icon, raw } from '../core/dom.js';
import { t, lang } from '../core/i18n.js';

const TYPES = ['date', 'time', 'datetime-local', 'month', 'week'];
const SEL = TYPES.map((k) => `input[type="${k}"]:not([data-picker="native"])`).join(',');
const pad = (n, w = 2) => String(n).padStart(w, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const hm = (m) => `${pad(Math.floor(m / 60))}:${pad(m % 60)}`;
const mins = (s) => (/^(\d\d):(\d\d)/.test(s || '') ? +s.slice(0, 2) * 60 + +s.slice(3, 5) : null);
const day = (s) => {
  const m = /^(\d{4,})-(\d\d)-(\d\d)/.exec(s || '');
  return m ? new Date(+m[1], +m[2] - 1, +m[3]) : null;
};
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d, n) => {
  const last = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), last));
};

// ISO week: weeks start on Monday, and week 1 holds the year's first Thursday
function isoWeek(d) {
  const th = addDays(d, 3 - ((d.getDay() + 6) % 7));
  const y = th.getFullYear();
  const doy = Math.round((th - new Date(y, 0, 1)) / 864e5); // whole days, so a clock change doesn't matter
  return { y, w: 1 + Math.floor(doy / 7) };
}
const weekStr = (d) => {
  const { y, w } = isoWeek(d);
  return `${y}-W${pad(w)}`;
};
function weekMonday(s) {
  const m = /^(\d{4,})-W(\d\d)/.exec(s || '');
  if (!m) return null;
  const jan4 = new Date(+m[1], 0, 4);
  return addDays(jan4, (+m[2] - 1) * 7 - ((jan4.getDay() + 6) % 7));
}

// the language's own names and first day of the week, with Western digits as the rest of Ombri uses
const loc = () => `${lang()}-u-nu-latn`;
const fmt = (o) => new Intl.DateTimeFormat(loc(), o);
function firstDay() {
  try {
    const l = new Intl.Locale(lang());
    const info = (l.getWeekInfo && l.getWeekInfo()) || l.weekInfo;
    if (info) return info.firstDay % 7;
  } catch {
    // older browsers: Monday, as most of the world
  }
  return lang() === 'en' ? 0 : 1;
}

// a field drawn as a small swatch or hidden inside a button-like label anchors the panel to that label
const host = panelHost;
const anchor = (input) => (input.getBoundingClientRect().width < 8 && input.closest('label')) || input;

let open = null; // { input, pop, popper, type, view, cursor, mode }

function parse(input) {
  const v = input.value;
  switch (input.type) {
    case 'time':
      return { time: mins(v) };
    case 'datetime-local':
      return { date: day(v), time: mins(v.slice(11)) };
    case 'month':
      return { date: /^\d{4,}-\d\d$/.test(v) ? day(`${v}-01`) : null };
    case 'week':
      return { date: weekMonday(v) };
    default:
      return { date: day(v) };
  }
}

// a day, month or time against the field's min and max, compared as the field writes them
function allowed(input, value) {
  const lo = input.min;
  const hi = input.max;
  return !(lo && value < lo.slice(0, value.length)) && !(hi && value > hi.slice(0, value.length));
}

function setValue(input, v) {
  if (input.value === v) return;
  input.value = v;
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
}

function today() {
  const n = new Date();
  return new Date(n.getFullYear(), n.getMonth(), n.getDate());
}

/* ---------- drawing ---------- */

function daysView(st) {
  const { input, cursor } = st;
  const sel = st.value.date;
  const week = input.type === 'week';
  const fd = week ? 1 : firstDay();
  const first = new Date(cursor.getFullYear(), cursor.getMonth(), 1);
  const lead = (first.getDay() - fd + 7) % 7;
  const start = addDays(first, -lead);
  const longDay = fmt({ weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const short = fmt({ weekday: 'narrow' });
  const now = today();
  const heads = [];
  if (week) heads.push(html`<span class="dp-w dp-wk" aria-hidden="true">${t('picker.wk')}</span>`);
  for (let i = 0; i < 7; i++) heads.push(html`<span class="dp-w" aria-hidden="true">${short.format(addDays(start, i))}</span>`);
  const rows = [];
  for (let r = 0; r < 6; r++) {
    const rowStart = addDays(start, r * 7);
    if (r > 0 && rowStart.getMonth() !== cursor.getMonth()) break;
    const cells = [];
    const wk = isoWeek(rowStart);
    const rowWeek = `${wk.y}-W${pad(wk.w)}`;
    const rowPicked = week && input.value === rowWeek;
    if (week) cells.push(html`<span class="dp-wk${rowPicked ? ' is-sel' : ''}" aria-hidden="true">${wk.w}</span>`);
    for (let i = 0; i < 7; i++) {
      const d = addDays(rowStart, i);
      const v = week ? rowWeek : iso(d);
      const out = d.getMonth() !== cursor.getMonth();
      const picked = week ? rowPicked : sel && iso(sel) === iso(d);
      const cls = ['dp-d', out ? 'is-out' : '', iso(d) === iso(now) ? 'is-today' : '', picked ? 'is-sel' : ''].filter(Boolean).join(' ');
      const label = week ? `${t('picker.weekOf', { n: wk.w })}, ${longDay.format(d)}` : longDay.format(d);
      cells.push(
        html`<button
          type="button"
          class="${cls}"
          data-day="${iso(d)}"
          tabindex="${iso(d) === iso(cursor) ? '0' : '-1'}"
          aria-label="${label}"
          aria-pressed="${String(Boolean(picked))}"
          ${raw(allowed(input, v) ? '' : 'disabled')}
        >
          ${d.getDate()}
        </button>`,
      );
    }
    rows.push(html`<div class="dp-row${rowPicked ? ' is-sel' : ''}" role="group">${cells}</div>`);
  }
  return {
    title: fmt({ month: 'long', year: 'numeric' }).format(cursor),
    titleLabel: t('picker.chooseMonth'),
    prev: t('picker.prevMonth'),
    next: t('picker.nextMonth'),
    body: html`<div class="dp-days${week ? ' has-wk' : ''}">
      <div class="dp-row dp-head">${heads}</div>
      ${rows}
    </div>`,
  };
}

function monthsView(st) {
  const { input, cursor } = st;
  const y = cursor.getFullYear();
  const name = fmt({ month: 'short' });
  const long = fmt({ month: 'long', year: 'numeric' });
  const sel = st.value.date;
  const cells = [];
  for (let m = 0; m < 12; m++) {
    const d = new Date(y, m, 1);
    const v = `${y}-${pad(m + 1)}`;
    const picked = sel && sel.getFullYear() === y && sel.getMonth() === m;
    // in the date picker a month only opens its days, so it is never out of range as a whole month is
    const ok = input.type === 'month' ? allowed(input, v) : true;
    cells.push(
      html`<button
        type="button"
        class="dp-m${picked ? ' is-sel' : ''}${today().getFullYear() === y && today().getMonth() === m ? ' is-today' : ''}"
        data-month="${v}"
        tabindex="${m === cursor.getMonth() ? '0' : '-1'}"
        aria-label="${long.format(d)}"
        aria-pressed="${String(Boolean(picked))}"
        ${raw(ok ? '' : 'disabled')}
      >
        ${name.format(d)}
      </button>`,
    );
  }
  return {
    title: String(y),
    titleLabel: t('picker.chooseYear'),
    prev: t('picker.prevYear'),
    next: t('picker.nextYear'),
    body: html`<div class="dp-grid12">${cells}</div>`,
  };
}

function yearsView(st) {
  const y0 = st.cursor.getFullYear() - (st.cursor.getFullYear() % 12);
  const sel = st.value.date;
  const cells = [];
  for (let y = y0; y < y0 + 12; y++) {
    const picked = sel && sel.getFullYear() === y;
    cells.push(
      html`<button
        type="button"
        class="dp-m${picked ? ' is-sel' : ''}${today().getFullYear() === y ? ' is-today' : ''}"
        data-year="${y}"
        tabindex="${y === st.cursor.getFullYear() ? '0' : '-1'}"
        aria-pressed="${String(Boolean(picked))}"
      >
        ${y}
      </button>`,
    );
  }
  return {
    title: `${y0} – ${y0 + 11}`,
    titleLabel: '',
    prev: t('picker.prevYears'),
    next: t('picker.nextYears'),
    body: html`<div class="dp-grid12">${cells}</div>`,
  };
}

function timeList(st) {
  const { input } = st;
  let step = Math.round((+input.step || 60) / 60);
  if (!(step >= 5)) step = 15;
  const lo = input.type === 'time' ? mins(input.min) || 0 : 0;
  const hi = input.type === 'time' && mins(input.max) !== null ? mins(input.max) : 24 * 60 - 1;
  const clock = fmt({ hour: 'numeric', minute: '2-digit' });
  const cur = st.value.time;
  const items = [];
  for (let m = lo; m <= hi; m += step) {
    const d = new Date(2000, 0, 1, Math.floor(m / 60), m % 60);
    items.push(
      html`<button
        type="button"
        class="dp-t${cur === m ? ' is-sel' : ''}"
        role="option"
        data-time="${hm(m)}"
        aria-selected="${String(cur === m)}"
        tabindex="-1"
      >
        ${clock.format(d)}
      </button>`,
    );
  }
  return html`<div class="dp-times" role="listbox" aria-label="${t('picker.time')}">${items}</div>`;
}

function draw() {
  const st = open;
  if (!st) return;
  const type = st.input.type;
  const parts = [];
  if (type !== 'time') {
    const v = st.view === 'years' ? yearsView(st) : st.view === 'months' ? monthsView(st) : daysView(st);
    parts.push(
      html`<div class="dp-cal">
        <div class="dp-nav">
          <button type="button" class="ib dp-prev" aria-label="${v.prev}">${icon('chevron-left')}</button>
          ${
            v.titleLabel
              ? html`<button type="button" class="dp-title" aria-label="${v.title}, ${v.titleLabel}">${v.title}</button>`
              : html`<b class="dp-title">${v.title}</b>`
          }
          <button type="button" class="ib dp-next" aria-label="${v.next}">${icon('chevron-right')}</button>
        </div>
        ${v.body}
      </div>`,
    );
  }
  if (type === 'time' || type === 'datetime-local') parts.push(timeList(st));
  const foot = [];
  if (!st.input.required) foot.push(html`<button type="button" class="btn btn-neutral btn-sm dp-clear">${t('picker.clear')}</button>`);
  const nowKey =
    { time: 'picker.now', 'datetime-local': 'picker.now', month: 'picker.thisMonth', week: 'picker.thisWeek' }[type] || 'picker.today';
  foot.push(html`<button type="button" class="btn btn-neutral btn-sm dp-now">${t(nowKey)}</button>`);
  if (type === 'datetime-local') foot.push(html`<button type="button" class="btn btn-accent btn-sm dp-done">${t('picker.done')}</button>`);
  render(
    st.pop,
    html`<div class="dp-body">${parts}</div>
      <div class="dp-foot">${foot}</div>`,
  );
  // the chosen time sits in the middle of its list
  const list = st.pop.querySelector('.dp-times');
  if (list) {
    const pick = list.querySelector('.is-sel') || nearest(list, st);
    if (pick) {
      pick.tabIndex = 0;
      scrollWithin(list, pick, 'center');
    }
  }
}

// with no time chosen, the list opens near the present hour
function nearest(list, st) {
  if (st.value.time !== null && st.value.time !== undefined) return null;
  const n = new Date();
  const now = n.getHours() * 60 + n.getMinutes();
  return [...list.children].find((b) => mins(b.dataset.time) >= now) || list.lastElementChild;
}

/* ---------- opening and closing ---------- */

const phone = () => matchMedia('(max-width: 575.98px)').matches;

function openPicker(input, { focus = false } = {}) {
  if (!input || input.disabled || input.readOnly || !TYPES.includes(input.type)) return;
  if (open && open.input === input) return;
  closePicker();
  const value = parse(input);
  const type = input.type;
  const base = value.date || (type === 'time' ? null : today());
  const pop = document.createElement('div');
  pop.className = `dp-pop dp-${type}${phone() ? ' is-sheet' : ''}`;
  pop.setAttribute('role', 'dialog');
  const label = { time: 'picker.chooseTime', month: 'picker.chooseMonth', week: 'picker.chooseWeek' }[type] || 'picker.chooseDate';
  pop.setAttribute('aria-label', t(label));
  host(input).append(pop);
  open = {
    input,
    pop,
    type,
    value,
    cursor: base,
    view: type === 'month' ? 'months' : 'days',
    popper: null,
  };
  input.setAttribute('aria-expanded', 'true');
  draw();
  if (!pop.classList.contains('is-sheet')) {
    open.popper = fieldPopper(anchor(input), pop);
  }
  requestAnimationFrame(() => pop.classList.add('show'));
  if (focus) focusCursor();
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

function focusCursor() {
  if (!open) return;
  const p = open.pop;
  const el =
    p.querySelector('.dp-cal [tabindex="0"]:not(:disabled)') ||
    p.querySelector('.dp-cal .is-sel:not(:disabled)') ||
    p.querySelector('.dp-cal button:not(:disabled):not(.dp-prev):not(.dp-next):not(.dp-title)') ||
    p.querySelector('.dp-times [tabindex="0"]') ||
    p.querySelector('.dp-times button');
  el?.focus({ preventScroll: true });
}

/* ---------- choosing ---------- */

function pickDay(d) {
  const st = open;
  const { input } = st;
  if (input.type === 'week') {
    setValue(input, weekStr(d));
    closePicker({ refocus: true });
  } else if (input.type === 'datetime-local') {
    const tm = st.value.time ?? mins(input.min?.slice(11)) ?? 9 * 60;
    st.value = { date: d, time: tm };
    st.cursor = d;
    setValue(input, `${iso(d)}T${hm(tm)}`);
    draw();
    st.pop.querySelector(`[data-day="${iso(d)}"]`)?.focus();
  } else {
    setValue(input, iso(d));
    closePicker({ refocus: true });
  }
}

function pickTime(s) {
  const st = open;
  const { input } = st;
  if (input.type === 'time') {
    setValue(input, s);
    closePicker({ refocus: true });
    return;
  }
  const d = st.value.date || st.cursor;
  st.value = { date: d, time: mins(s) };
  setValue(input, `${iso(d)}T${s}`);
  draw();
  st.pop.querySelector(`[data-time="${s}"]`)?.focus();
}

function onPopClick(e) {
  const st = open;
  if (!st || !st.pop.contains(e.target)) return;
  const b = e.target.closest('button');
  if (!b || b.disabled) return;
  const { input } = st;
  if (b.dataset.day) {
    pickDay(day(b.dataset.day));
  } else if (b.dataset.time) {
    pickTime(b.dataset.time);
  } else if (b.dataset.month) {
    const d = day(`${b.dataset.month}-01`);
    if (input.type === 'month') {
      setValue(input, b.dataset.month);
      closePicker({ refocus: true });
      return;
    }
    st.cursor = new Date(d.getFullYear(), d.getMonth(), Math.min(st.cursor.getDate(), 28));
    st.view = 'days';
    draw();
    focusCursor();
  } else if (b.dataset.year) {
    st.cursor = new Date(+b.dataset.year, st.cursor.getMonth(), 1);
    st.view = 'months';
    draw();
    focusCursor();
  } else if (b.classList.contains('dp-title')) {
    st.view = st.view === 'days' ? 'months' : 'years';
    draw();
    st.pop.querySelector('.dp-title')?.focus();
  } else if (b.classList.contains('dp-prev') || b.classList.contains('dp-next')) {
    const dir = b.classList.contains('dp-prev') ? -1 : 1;
    const c = st.cursor;
    st.cursor =
      st.view === 'years'
        ? new Date(c.getFullYear() + dir * 12, c.getMonth(), 1)
        : st.view === 'months'
          ? new Date(c.getFullYear() + dir, c.getMonth(), 1)
          : addMonths(c, dir);
    draw();
    st.pop.querySelector(b.classList.contains('dp-prev') ? '.dp-prev' : '.dp-next')?.focus();
  } else if (b.classList.contains('dp-clear')) {
    setValue(input, '');
    closePicker({ refocus: true });
  } else if (b.classList.contains('dp-now')) {
    const n = new Date();
    const v = {
      date: iso(n),
      time: hm(n.getHours() * 60 + n.getMinutes()),
      'datetime-local': `${iso(n)}T${hm(n.getHours() * 60 + n.getMinutes())}`,
      month: iso(n).slice(0, 7),
      week: weekStr(n),
    }[input.type];
    if (allowed(input, v)) setValue(input, v);
    closePicker({ refocus: true });
  } else if (b.classList.contains('dp-done')) {
    closePicker({ refocus: true });
  }
}

/* ---------- keys ---------- */

function onPopKey(e) {
  const st = open;
  if (!st) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    e.stopPropagation(); // a picker inside a modal closes, the modal stays
    closePicker({ refocus: true });
    return;
  }
  const b = e.target.closest('button');
  if (!b) return;
  const rtl = getComputedStyle(st.pop).direction === 'rtl';
  const side = (k) => (rtl ? { ArrowLeft: 'ArrowRight', ArrowRight: 'ArrowLeft' }[k] || k : k);
  const k = side(e.key);
  if (b.dataset.time) {
    const list = [...st.pop.querySelectorAll('.dp-t')];
    const i = list.indexOf(b);
    const to = { ArrowDown: i + 1, ArrowUp: i - 1, Home: 0, End: list.length - 1, PageDown: i + 8, PageUp: i - 8 }[k];
    if (to === undefined) return;
    e.preventDefault();
    e.stopPropagation();
    const nb = list[Math.max(0, Math.min(list.length - 1, to))];
    b.tabIndex = -1;
    nb.tabIndex = 0;
    nb.focus({ preventScroll: true });
    scrollWithin(nb.closest('.dp-times'), nb);
    return;
  }
  if (b.dataset.day) {
    const d = day(b.dataset.day);
    const wd = (d.getDay() - (st.input.type === 'week' ? 1 : firstDay()) + 7) % 7;
    const moves = {
      ArrowLeft: () => addDays(d, -1),
      ArrowRight: () => addDays(d, 1),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      Home: () => addDays(d, -wd),
      End: () => addDays(d, 6 - wd),
      PageUp: () => addMonths(d, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(d, e.shiftKey ? 12 : 1),
    };
    if (!moves[k]) return;
    e.preventDefault();
    e.stopPropagation();
    st.cursor = moves[k]();
    draw();
    focusCursor();
    return;
  }
  if (b.dataset.month || b.dataset.year) {
    const step = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -3, ArrowDown: 3 }[k];
    if (step === undefined) return;
    e.preventDefault();
    e.stopPropagation();
    const c = st.cursor;
    st.cursor = b.dataset.year
      ? new Date(c.getFullYear() + step, c.getMonth(), 1)
      : addMonths(new Date(c.getFullYear(), c.getMonth(), 1), step);
    draw();
    focusCursor();
  }
}

/* ---------- wiring: one set of listeners for every field, now and later ---------- */

export function initPickers() {
  // the field says it opens a panel the first time it is reached
  document.addEventListener('focusin', (e) => {
    const input = e.target.closest?.(SEL);
    if (input && !input.hasAttribute('aria-haspopup')) {
      input.setAttribute('aria-haspopup', 'dialog');
      input.setAttribute('aria-expanded', 'false');
    }
    // focus that leaves the field and its panel closes the panel
    if (open && e.target !== open.input && !open.pop.contains(e.target)) closePicker();
  });

  // a click on the field opens Ombri's panel; the browser's own (its icon in Chrome, the whole field in
  // Firefox and Safari) stays shut
  document.addEventListener('click', (e) => {
    const input = e.target.closest?.(SEL);
    if (input) {
      e.preventDefault();
      if (open && open.input === input) return;
      openPicker(input);
      return;
    }
    if (open && open.pop.contains(e.target)) {
      onPopClick(e);
      return;
    }
    if (open) closePicker();
  });

  // on a touch screen the phone's own wheel would open on the first touch, so the touch opens Ombri's instead
  document.addEventListener(
    'touchend',
    (e) => {
      const input = e.target.closest?.(SEL);
      if (!input || input.disabled || input.readOnly) return;
      e.preventDefault();
      openPicker(input, { focus: true });
    },
    { passive: false },
  );

  document.addEventListener(
    'keydown',
    (e) => {
      if (open && open.pop.contains(e.target)) {
        onPopKey(e);
        return;
      }
      const input = e.target.closest?.(SEL);
      if (!input) return;
      if ((e.altKey && e.key === 'ArrowDown') || e.key === 'F4') {
        e.preventDefault();
        openPicker(input, { focus: true });
      } else if (e.key === 'Escape' && open?.input === input) {
        e.preventDefault();
        e.stopPropagation();
        closePicker();
      } else if (e.key === 'Tab' && open?.input === input && !e.shiftKey) {
        // Tab from the field goes into its open panel, so the panel can be used from the keyboard
        e.preventDefault();
        focusCursor();
      }
    },
    true,
  ); // before a modal's own Escape, so Escape closes the panel and leaves the modal open

  // typing into the field moves the open panel with it
  document.addEventListener('input', (e) => {
    if (!open || e.target !== open.input) return;
    open.value = parse(open.input);
    if (open.value.date) open.cursor = open.value.date;
    draw();
  });

  // the panel follows the language
  document.addEventListener('ombri:lang', () => draw());
  window.addEventListener('resize', () => {
    if (open && open.pop.classList.contains('is-sheet') !== phone()) closePicker();
  });
}

export const picker = { open: (input) => openPicker(input, { focus: true }), close: () => closePicker() };
