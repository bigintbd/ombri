/**
 * Date-range picker, exposed as Ombri.dateRange(host, opts): a button that opens quick ranges and a
 * two-month calendar (one month on phones). Pick a start day and an end day, or a preset, then Apply.
 *
 * opts: { from: Date, to: Date, today: Date, onChange({ from, to, days, label }) }
 * Days after today are disabled. Returns { set(from, to) }.
 *
 * Icons used here: i-calendar i-chevron-down i-chevron-left i-chevron-right
 */
import Dropdown from 'bootstrap/js/dist/dropdown';
import { $, $$, html, raw, render, icon } from '../core/dom.js';

const M = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
const WD = ['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'];
const WDL = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const add = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const same = (a, b) => a && b && a.getTime() === b.getTime();
const fmt = (d) => `${M[d.getMonth()].slice(0, 3)} ${d.getDate()}`;
const span = (a, b) => Math.round((b - a) / 864e5) + 1;
/** A date range in words: "Dec 1 – Dec 20", one day as "Dec 20, 2026", the year added when the ends differ */
export const rangeLabel = (a, b) =>
  same(a, b)
    ? `${fmt(a)}, ${a.getFullYear()}`
    : `${fmt(a)} – ${fmt(b)}${a.getFullYear() !== b.getFullYear() ? `, ${b.getFullYear()}` : ''}`;

let pickers = 0;

export function dateRange(host, opts) {
  const n = ++pickers;
  const today = day(opts.today || new Date());
  const presets = [
    ['Today', today, today],
    ['Yesterday', add(today, -1), add(today, -1)],
    ['Last 7 days', add(today, -6), today],
    ['Last 30 days', add(today, -29), today],
    ['This month', new Date(today.getFullYear(), today.getMonth(), 1), today],
    ['Last month', new Date(today.getFullYear(), today.getMonth() - 1, 1), new Date(today.getFullYear(), today.getMonth(), 0)],
    ['Last 90 days', add(today, -89), today],
    ['This year', new Date(today.getFullYear(), 0, 1), today],
  ];
  let cur = { from: day(opts.from || add(today, -29)), to: day(opts.to || today) };
  let draft = { ...cur };
  let hover = null;
  let view = new Date(cur.to.getFullYear(), cur.to.getMonth() - 1, 1); // left month

  render(
    host,
    html`<div class="dropdown dr">
      <button type="button" class="range" data-bs-toggle="dropdown" data-bs-auto-close="outside" aria-expanded="false" id="drBtn${n}">
        ${icon('calendar')}<span class="dr-l"></span>${icon('chevron-down')}
      </button>
      <section class="dropdown-menu dropdown-menu-end pop dr-pop" aria-labelledby="drTitle${n}">
        <h2 class="visually-hidden" id="drTitle${n}">Choose a date range</h2>
        <div class="dr-in">
          <div class="dr-pre" role="group" aria-label="Quick ranges">
            ${presets.map((p, i) => html`<button type="button" data-p="${i}" aria-pressed="false">${p[0]}</button>`)}
          </div>
          <div class="dr-cal">
            <div class="dr-nav">
              <button type="button" class="ib dr-prev" aria-label="Previous month">${icon('chevron-left')}</button>
              <b class="dr-m1"></b><b class="dr-m2"></b>
              <button type="button" class="ib dr-next" aria-label="Next month">${icon('chevron-right')}</button>
            </div>
            <div class="dr-months">
              <div class="dr-grid" data-m="0"></div>
              <div class="dr-grid" data-m="1"></div>
            </div>
          </div>
        </div>
        <div class="dr-foot">
          <span class="dr-sum tn" aria-live="polite"></span><button type="button" class="btn btn-neutral btn-sm dr-cancel">Cancel</button
          ><button type="button" class="btn btn-accent btn-sm dr-apply">Apply</button>
        </div>
      </section>
    </div>`,
  );
  const btn = $('.range', host);
  const pop = $('.dr-pop', host);

  function month(m) {
    const first = new Date(view.getFullYear(), view.getMonth() + m, 1);
    const lead = (first.getDay() + 6) % 7;
    const count = new Date(first.getFullYear(), first.getMonth() + 1, 0).getDate();
    const a = draft.from;
    const b = draft.to || hover;
    const [lo, hi] = b && b < a ? [b, a] : [a, b];
    const cells = [];
    for (let i = 0; i < lead; i++) cells.push(html`<span class="dr-x" aria-hidden="true"></span>`);
    for (let d = 1; d <= count; d++) {
      const dt = new Date(first.getFullYear(), first.getMonth(), d);
      const cls = [
        hi && dt > lo && dt < hi ? 'in' : '',
        same(dt, lo) ? 'start' : '',
        same(dt, hi || lo) ? 'end' : '',
        same(dt, today) ? 'today' : '',
      ]
        .filter(Boolean)
        .join(' ');
      const picked = same(dt, lo) || same(dt, hi);
      cells.push(
        html`<button
          type="button"
          class="dr-d ${cls}"
          data-t="${dt.getTime()}"
          aria-label="${WDL[(dt.getDay() + 6) % 7]}, ${M[dt.getMonth()]} ${d}, ${dt.getFullYear()}"
          aria-pressed="${String(picked)}"
          ${raw(dt > today ? 'disabled' : '')}
        >
          ${d}
        </button>`,
      );
    }
    return { title: `${M[first.getMonth()]} ${first.getFullYear()}`, cells };
  }

  function draw() {
    [0, 1].forEach((m) => {
      const { title, cells } = month(m);
      render($(`.dr-m${m + 1}`, host), title);
      render($(`.dr-grid[data-m="${m}"]`, host), html`${WD.map((w) => html`<span class="dr-w" aria-hidden="true">${w}</span>`)}${cells}`);
    });
    $('.dr-next', host).disabled = new Date(view.getFullYear(), view.getMonth() + 2, 1) > today;
    const done = draft.to;
    render($('.dr-sum', host), done ? `${rangeLabel(draft.from, draft.to)} · ${span(draft.from, draft.to)} days` : 'Pick an end date');
    $('.dr-apply', host).disabled = !done;
    $$('.dr-pre button', host).forEach((b) => {
      const p = presets[b.dataset.p];
      b.setAttribute('aria-pressed', String(done && same(p[1], draft.from) && same(p[2], draft.to)));
    });
  }

  function show() {
    render($('.dr-l', host), rangeLabel(cur.from, cur.to));
    btn.setAttribute('aria-label', `Date range: ${rangeLabel(cur.from, cur.to)}`);
  }

  pop.addEventListener('click', (e) => {
    const d = e.target.closest('.dr-d');
    if (d) {
      const t = new Date(+d.dataset.t);
      if (!draft.from || draft.to) draft = { from: t, to: null };
      else if (t < draft.from) draft = { from: t, to: draft.from };
      else draft = { from: draft.from, to: t };
      hover = null;
      draw();
      $(`.dr-d[data-t="${t.getTime()}"]`, host)?.focus();
      return;
    }
    const p = e.target.closest('.dr-pre button');
    if (p) {
      const [, a, b] = presets[p.dataset.p];
      draft = { from: a, to: b };
      view = new Date(b.getFullYear(), b.getMonth() - 1, 1);
      draw();
      return;
    }
    if (e.target.closest('.dr-prev') || e.target.closest('.dr-next')) {
      view = new Date(view.getFullYear(), view.getMonth() + (e.target.closest('.dr-prev') ? -1 : 1), 1);
      draw();
      return;
    }
    if (e.target.closest('.dr-cancel')) {
      Dropdown.getOrCreateInstance(btn).hide();
      return;
    }
    if (e.target.closest('.dr-apply') && draft.to) {
      cur = { from: draft.from, to: draft.to };
      show();
      Dropdown.getOrCreateInstance(btn).hide();
      opts.onChange?.({ ...cur, days: span(cur.from, cur.to), label: rangeLabel(cur.from, cur.to) });
    }
  });
  pop.addEventListener('pointerover', (e) => {
    const d = e.target.closest('.dr-d');
    if (!d || !draft.from || draft.to) return;
    const t = new Date(+d.dataset.t);
    if (same(t, hover)) return;
    hover = t;
    draw();
  });
  btn.addEventListener('show.bs.dropdown', () => {
    draft = { ...cur };
    view = new Date(cur.to.getFullYear(), cur.to.getMonth() - 1, 1);
    draw();
  });

  show();
  draw();
  return {
    set(from, to) {
      cur = { from: day(from), to: day(to) };
      show();
    },
  };
}
