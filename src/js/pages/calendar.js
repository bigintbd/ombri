/**
 * Calendar: month, week, day and list views of the team's events, a mini calendar, calendars to show or hide,
 * search, coming up, and a form to add, change, copy and delete events (with Undo). Events can be dragged to
 * another day (month) or another day and time (week and day); the form does the same from the keyboard.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-clock i-map-pin i-users i-repeat i-bell i-calendar-days i-text i-calendar-plus
 */
import { TODAY, time, plural, download } from '../apps/shop.js';
import { TEAM, ME, person, face } from '../apps/team.js';
import { setTags, fold } from '../apps/ui.js';

const { dom, toast, shapes } = window.Ombri;
const { $, $$, html, render, icon } = dom;
const { Modal } = window.bootstrap;

/* ---------- Data ---------- */
const CALS = [
  { id: 'team', name: 'Team', c: 1 },
  { id: 'deliveries', name: 'Deliveries', c: 4 },
  { id: 'marketing', name: 'Marketing', c: 5 },
  { id: 'leave', name: 'Days off', c: 3 },
  { id: 'holidays', name: 'Bank holidays', c: 2 },
];
const NOW = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate(), 15, 4);
const D = (y, m, d, h = 0, min = 0) => new Date(y, m, d, h, min);
const day0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, d.getHours(), d.getMinutes());
const same = (a, b) => a.toDateString() === b.toDateString();
let seq = 0;
const ev = (title, cal, start, end, o = {}) => ({
  id: `e${++seq}`,
  title,
  cal,
  start,
  end,
  all: !!o.all,
  where: o.where || '',
  who: o.who || [],
  note: o.note || '',
  repeat: o.repeat || '',
  remind: o.remind ?? '10',
});
const EVENTS = [
  ev('Team stand-up', 'team', D(2026, 11, 14, 9, 30), D(2026, 11, 14, 9, 45), {
    where: 'Video call',
    who: ['u1', 'u2', 'u3', 'u4', 'u5'],
    repeat: 'week',
  }),
  ev('Team stand-up', 'team', D(2026, 11, 21, 9, 30), D(2026, 11, 21, 9, 45), {
    where: 'Video call',
    who: ['u1', 'u2', 'u3', 'u4', 'u5'],
    repeat: 'week',
  }),
  ev('Team stand-up', 'team', D(2026, 11, 28, 9, 30), D(2026, 11, 28, 9, 45), {
    where: 'Video call',
    who: ['u1', 'u2', 'u3', 'u4', 'u5'],
    repeat: 'week',
  }),
  ev('Courier collection: 64 parcels', 'deliveries', D(2026, 11, 21, 15, 0), D(2026, 11, 21, 18, 0), {
    where: 'Leeds loading bay',
    who: ['u7'],
    note: 'Two pallets. Labels printed the day before.',
  }),
  ev('Linen & Loom delivery', 'deliveries', D(2026, 11, 22, 8, 0), D(2026, 11, 22, 10, 0), {
    where: 'Leeds loading bay',
    who: ['u7', 'u8'],
  }),
  ev('Check the November VAT return', 'team', D(2026, 11, 22, 11, 0), D(2026, 11, 22, 12, 0), {
    who: ['u1', 'u9'],
    note: 'Due to be filed by 7 January.',
  }),
  ev('January sale emails: final review', 'marketing', D(2026, 11, 22, 14, 0), D(2026, 11, 22, 15, 0), {
    where: 'Studio room',
    who: ['u1', 'u12', 'u4'],
  }),
  ev('Photo shoot: spring cushions', 'marketing', D(2026, 11, 22, 13, 30), D(2026, 11, 22, 17, 0), { where: 'Studio', who: ['u4'] }),
  ev('Christmas lunch', 'team', D(2026, 11, 23, 13, 0), D(2026, 11, 23, 15, 30), {
    where: 'The place by the canal',
    who: TEAM.slice(0, 12).map((p) => p.id),
  }),
  ev('Warehouse closes at 14:00', 'deliveries', D(2026, 11, 24), D(2026, 11, 24), { all: true }),
  ev('Christmas Day', 'holidays', D(2026, 11, 25), D(2026, 11, 25), { all: true }),
  ev('Boxing Day', 'holidays', D(2026, 11, 26), D(2026, 11, 26), { all: true }),
  ev('Mia: days off', 'leave', D(2026, 11, 28), D(2026, 11, 31), { all: true, who: ['u2'] }),
  ev('Stock count', 'team', D(2026, 11, 17, 7, 0), D(2026, 11, 17, 12, 0), { where: 'Leeds warehouse', who: ['u7', 'u8', 'u2'] }),
  ev('Interview: support role', 'team', D(2026, 11, 16, 10, 0), D(2026, 11, 16, 11, 0), { where: 'Meeting room 2', who: ['u1', 'u5'] }),
  ev('Interview: support role', 'team', D(2026, 11, 16, 10, 30), D(2026, 11, 16, 11, 30), { where: 'Video call', who: ['u6'] }),
  ev('Fjordwood bookshelves arrive', 'deliveries', D(2027, 0, 6, 9, 0), D(2027, 0, 6, 11, 0), { where: 'Leeds loading bay', who: ['u7'] }),
  ev('January sale starts', 'marketing', D(2027, 0, 4), D(2027, 0, 11), { all: true }),
  ev('Early access email goes out', 'marketing', D(2027, 0, 2, 8, 0), D(2027, 0, 2, 8, 30), { who: ['u12'] }),
  ev('New Year’s Day', 'holidays', D(2027, 0, 1), D(2027, 0, 1), { all: true }),
  ev('Leo at the Frankfurt fair', 'leave', D(2027, 0, 15), D(2027, 0, 19), { all: true, who: ['u3'] }),
  ev('Checkout speed review', 'team', D(2026, 11, 18, 16, 0), D(2026, 11, 18, 16, 45), { who: ['u1', 'u11'] }),
  ev('Newsletter: gift guide', 'marketing', D(2026, 11, 10, 8, 0), D(2026, 11, 10, 8, 30), { who: ['u12'] }),
  ev('Swiftpost collection', 'deliveries', D(2026, 11, 14, 15, 0), D(2026, 11, 14, 17, 0), { where: 'Leeds loading bay' }),
  ev('Swiftpost collection', 'deliveries', D(2026, 11, 7, 15, 0), D(2026, 11, 7, 17, 0), { where: 'Leeds loading bay' }),
  ev('Budget for 2027', 'team', D(2026, 11, 3, 10, 0), D(2026, 11, 3, 12, 0), { who: ['u1', 'u9', 'u2'] }),
  ev('Jordan: half day', 'leave', D(2026, 11, 11), D(2026, 11, 11), { all: true, who: ['u5'] }),
  ev('Website freeze for Christmas', 'team', D(2026, 11, 20, 18, 0), D(2026, 11, 20, 19, 0), { who: ['u11'] }),
];

/* ---------- State ---------- */
const KEY = 'ombri.calendar.view';
const state = { view: 'month', at: day0(TODAY), mini: new Date(TODAY.getFullYear(), TODAY.getMonth(), 1), hidden: new Set(), q: '' };
try {
  const saved = window.localStorage.getItem(KEY);
  if (['month', 'week', 'day', 'agenda'].includes(saved)) state.view = saved;
} catch {
  /* storage may be off */
}
const cal = (id) => CALS.find((c) => c.id === id);
const pad = (n) => String(n).padStart(2, '0');
const iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const fromIso = (s, t = '00:00') => {
  const [y, m, d] = s.split('-').map(Number);
  const [h, min] = t.split(':').map(Number);
  return new Date(y, m - 1, d, h, min);
};
const long = (d) => d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
const monthName = (d) => d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
const weekStart = (d) => addDays(day0(d), -((d.getDay() + 6) % 7));
const visible = () =>
  EVENTS.filter((e) => !state.hidden.has(e.cal) && (!state.q || fold(`${e.title} ${e.where} ${e.note}`).includes(fold(state.q))));
const onDay = (list, d) =>
  list.filter((e) => day0(e.start) <= day0(d) && day0(e.end) >= day0(d)).sort((a, b) => b.all - a.all || a.start - b.start);
const span = (e) =>
  e.all
    ? same(e.start, e.end)
      ? 'All day'
      : `${e.start.getDate()} to ${e.end.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })}`
    : `${time(e.start)} to ${time(e.end)}`;
const WD = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

/* ---------- Side: mini calendar, calendars, coming up ---------- */
function drawMini() {
  $('#kMiniH').textContent = monthName(state.mini);
  const start = weekStart(state.mini);
  const list = visible();
  const rows = [];
  for (let w = 0; w < 6; w++) {
    rows.push(
      html`<tr>
        ${Array.from({ length: 7 }, (_, i) => {
          const d = addDays(start, w * 7 + i);
          const busy = onDay(list, d).length > 0;
          const cls = [
            d.getMonth() !== state.mini.getMonth() ? 'is-out' : '',
            same(d, TODAY) ? 'is-today' : '',
            same(d, state.at) ? 'is-sel' : '',
            busy ? 'is-busy' : '',
          ].join(' ');
          return html`<td>
            <button type="button" class="${cls}" data-go="${iso(d)}" aria-pressed="${same(d, state.at)}">
              ${d.getDate()}<span class="visually-hidden">, ${long(d)}${busy ? ', has events' : ''}</span>
            </button>
          </td>`;
        })}
      </tr>`,
    );
  }
  render(
    $('#kMini'),
    html`<caption class="visually-hidden">
        Pick a day to show
      </caption>
      <thead>
        <tr>
          ${WD.map((w) => html`<th scope="col" abbr="${w}">${w[0]}</th>`)}
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>`,
  );
}
function drawCals() {
  render(
    $('#kCals'),
    html`${CALS.map((c) => {
      const n = EVENTS.filter((e) => e.cal === c.id && e.start.getMonth() === state.at.getMonth()).length;
      return html`<div class="form-check cal-check lab-${c.c}">
        <input
          class="form-check-input"
          type="checkbox"
          id="kc-${c.id}"
          data-cal="${c.id}"
          ${state.hidden.has(c.id) ? '' : dom.raw('checked')}
        /><label class="form-check-label" for="kc-${c.id}">${c.name}<small>${n}</small></label>
      </div>`;
    })}`,
  );
}
function drawSoon() {
  const soon = visible()
    .filter((e) => e.end >= NOW || (e.all && day0(e.end) >= day0(NOW)))
    .sort((a, b) => a.start - b.start)
    .slice(0, 5);
  render(
    $('#kSoon'),
    soon.length
      ? html`${soon.map(
          (e) =>
            html`<li>
              <button type="button" class="cal-soon-i lab-${cal(e.cal).c}" data-ev="${e.id}">
                <b>${e.title}</b
                ><small
                  >${same(e.start, TODAY) ? 'Today' : same(e.start, addDays(TODAY, 1)) ? 'Tomorrow' : e.start.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short' })},
                  ${e.all ? 'all day' : time(e.start)}</small
                >
              </button>
            </li>`,
        )}`
      : html`<li class="cal-none">Nothing coming up</li>`,
  );
}

/* ---------- Views ---------- */
const chip = (e, d) => {
  const starts = same(e.start, d);
  return html`<button
    type="button"
    class="cal-ev lab-${cal(e.cal).c} ${e.all ? 'is-all' : ''} ${!starts ? 'is-cont' : ''}"
    data-ev="${e.id}"
    draggable="true"
  >
    ${e.all ? '' : html`<time>${time(e.start)}</time>`}<span>${e.title}</span
    ><span class="visually-hidden">, ${span(e)}, ${cal(e.cal).name}</span>
  </button>`;
};
// on phones a month cell is one button for its day, with a dot for each event
const phone = window.matchMedia('(width < 768px)');
const small = () => phone.matches;
phone.addEventListener('change', () => draw());
function month() {
  const first = new Date(state.at.getFullYear(), state.at.getMonth(), 1);
  const start = weekStart(first);
  const list = visible();
  const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  return html`<div class="cal-month" role="grid" aria-label="${monthName(state.at)}">
    <div class="cal-wd" role="row">${WD.map((w) => html`<span role="columnheader">${w}</span>`)}</div>
    ${[0, 1, 2, 3, 4, 5].map(
      (w) =>
        html`<div class="cal-week" role="row">
          ${cells.slice(w * 7, w * 7 + 7).map((d) => {
            const evs = onDay(list, d);
            const more = evs.length - 3;
            return html`<div
              class="cal-day ${d.getMonth() !== first.getMonth() ? 'is-out' : ''} ${same(d, TODAY) ? 'is-today' : ''} ${[5, 6].includes((d.getDay() + 6) % 7) ? 'is-wkend' : ''}"
              role="gridcell"
              data-drop="${iso(d)}"
            >
              <button type="button" class="cal-dn" data-day="${iso(d)}">
                ${d.getDate() === 1 ? d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' }) : d.getDate()}<span
                  class="visually-hidden"
                  >, ${long(d)}${evs.length ? `, ${plural(evs.length, 'event')}` : ''}. Show the day</span
                >
              </button>
              ${
                small()
                  ? html`<span class="cal-dots" aria-hidden="true"
                      >${evs.slice(0, 4).map((e) => html`<i class="lab-${cal(e.cal).c} ${e.all ? 'is-all' : ''}"></i>`)}${evs.length > 4 ? html`<b>+${evs.length - 4}</b>` : ''}</span
                    >`
                  : html`<div class="cal-evs">
                      ${evs.slice(0, more > 0 ? 2 : 3).map((e) => chip(e, d))}${more > 0 ? html`<button type="button" class="cal-more" data-day="${iso(d)}">${more + 1} more<span class="visually-hidden"> on ${long(d)}</span></button>` : ''}
                    </div>`
              }
              <button type="button" class="cal-add" data-add="${iso(d)}" aria-label="Add an event on ${long(d)}">${icon('plus')}</button>
            </div>`;
          })}
        </div>`,
    )}
  </div>`;
}
const H0 = 7;
const H1 = 21;
const ROW = 52;
function columns(evs) {
  // events that overlap share the column's width side by side
  const placed = [];
  evs.forEach((e) => {
    const lanes = placed.filter((p) => p.e.start < e.end && e.start < p.e.end).map((p) => p.lane);
    let lane = 0;
    while (lanes.includes(lane)) lane++;
    placed.push({ e, lane });
  });
  return placed.map((p) => ({
    ...p,
    of: Math.max(1, ...placed.filter((q) => q.e.start < p.e.end && p.e.start < q.e.end).map((q) => q.lane + 1)),
  }));
}
function timeGrid(days) {
  const list = visible();
  const hours = Array.from({ length: H1 - H0 }, (_, i) => H0 + i);
  const nowTop = ((NOW.getHours() - H0) * 60 + NOW.getMinutes()) * (ROW / 60);
  return html`<div class="cal-tg" data-var-days="${days.length}">
    <div class="cal-tg-h">
      <span></span>${days.map(
        (d) =>
          html`<button type="button" class="cal-tg-d ${same(d, TODAY) ? 'is-today' : ''}" data-day="${iso(d)}">
            <small>${WD[(d.getDay() + 6) % 7]}</small><b>${d.getDate()}</b><span class="visually-hidden">, ${long(d)}. Show the day</span>
          </button>`,
      )}
    </div>
    <div class="cal-tg-all">
      <span>All day</span>${days.map(
        (d) =>
          html`<div data-drop="${iso(d)}">
            ${onDay(list, d)
              .filter((e) => e.all)
              .map((e) => chip(e, d))}
          </div>`,
      )}
    </div>
    <div class="cal-tg-b">
      <ol class="cal-hours" aria-hidden="true">
        ${hours.map((h) => html`<li>${pad(h)}:00</li>`)}
      </ol>
      ${days.map((d) => {
        const evs = columns(onDay(list, d).filter((e) => !e.all));
        return html`<div class="cal-col ${same(d, TODAY) ? 'is-today' : ''}" data-col="${iso(d)}" aria-label="${long(d)}">
          ${evs.map(({ e, lane, of }) => {
            const top = ((e.start.getHours() - H0) * 60 + e.start.getMinutes()) * (ROW / 60);
            const h = Math.max(22, ((e.end - e.start) / 6e4) * (ROW / 60) - 2);
            return html`<button
              type="button"
              class="cal-blk lab-${cal(e.cal).c} ${h < 30 ? 'is-short' : ''}"
              data-ev="${e.id}"
              draggable="true"
              data-var-top="${top}px"
              data-var-h="${h}px"
              data-var-lane="${lane}"
              data-var-of="${of}"
            >
              <b>${e.title}</b><small>${span(e)}${e.where ? `, ${e.where}` : ''}</small>
            </button>`;
          })}
          ${same(d, TODAY) && NOW.getHours() >= H0 && NOW.getHours() < H1 ? html`<span class="cal-now" data-var-top="${nowTop}px" aria-hidden="true"></span>` : ''}
        </div>`;
      })}
    </div>
  </div>`;
}
function agenda() {
  const start = day0(state.at);
  const list = visible();
  const days = Array.from({ length: 21 }, (_, i) => addDays(start, i)).filter((d) => onDay(list, d).length);
  return days.length
    ? html`<ol class="cal-ag">
        ${days.map(
          (d) =>
            html`<li class="${same(d, TODAY) ? 'is-today' : ''}">
              <h3>
                <b>${d.getDate()}</b
                ><span
                  >${d.toLocaleDateString('en-GB', { weekday: 'long' })}<small
                    >${d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' })}</small
                  ></span
                >
              </h3>
              <ul>
                ${onDay(list, d).map(
                  (e) =>
                    html`<li>
                      <button type="button" class="cal-ag-ev lab-${cal(e.cal).c}" data-ev="${e.id}">
                        <span class="cal-ag-t">${e.all ? 'All day' : `${time(e.start)} to ${time(e.end)}`}</span><i aria-hidden="true"></i
                        ><span class="cal-ag-n"><b>${e.title}</b>${e.where ? html`<small>${icon('map-pin')}${e.where}</small>` : ''}</span
                        ><span class="avs">${e.who.slice(0, 3).map((id) => face(person(id), 'av-xs'))}</span>
                      </button>
                    </li>`,
                )}
              </ul>
            </li>`,
        )}
      </ol>`
    : html`<div class="empty cal-empty">
        <span class="empty-pic" data-scene="box"></span><b>Nothing in the next three weeks</b>
        <p>Try another calendar or clear the search.</p>
      </div>`;
}
function draw() {
  const v = state.view;
  $$('#kViews [data-view]').forEach((b) => {
    b.setAttribute('aria-pressed', String(b.dataset.view === v));
    b.classList.toggle('active', b.dataset.view === v);
  });
  const ws = weekStart(state.at);
  $('#kTitle').textContent =
    v === 'month'
      ? monthName(state.at)
      : v === 'week'
        ? `${ws.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' })} to ${addDays(ws, 6).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}`
        : v === 'day'
          ? long(state.at)
          : `From ${state.at.toLocaleDateString('en-GB', { day: 'numeric', month: 'long' })}`;
  const days = v === 'week' ? Array.from({ length: 7 }, (_, i) => addDays(ws, i)) : [state.at];
  render($('#kBody'), v === 'month' ? month() : v === 'agenda' ? agenda() : timeGrid(days));
  $('#kBody').dataset.view = v;
  shapes.apply($('#kBody'));
  if (v === 'week' || v === 'day') {
    const b = $('.cal-tg-b');
    b.scrollTop = (8 - H0) * ROW;
  }
  state.mini = new Date(state.at.getFullYear(), state.at.getMonth(), 1);
  drawMini();
  drawCals();
  drawSoon();
}
function step(n) {
  const v = state.view;
  const d = state.at;
  state.at = v === 'month' ? new Date(d.getFullYear(), d.getMonth() + n, 1) : addDays(d, n * (v === 'week' ? 7 : v === 'agenda' ? 21 : 1));
  draw();
}
function setView(v) {
  state.view = v;
  try {
    window.localStorage.setItem(KEY, v);
  } catch {
    /* storage may be off */
  }
  draw();
}

/* ---------- Clicks ---------- */
$('#kViews').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (b) setView(b.dataset.view);
});
$('#kToday').addEventListener('click', () => {
  state.at = day0(TODAY);
  draw();
});
$('#kPrev').addEventListener('click', () => step(-1));
$('#kNext').addEventListener('click', () => step(1));
$('#kMiniPrev').addEventListener('click', () => {
  state.mini = new Date(state.mini.getFullYear(), state.mini.getMonth() - 1, 1);
  drawMini();
});
$('#kMiniNext').addEventListener('click', () => {
  state.mini = new Date(state.mini.getFullYear(), state.mini.getMonth() + 1, 1);
  drawMini();
});
$('#kMini').addEventListener('click', (e) => {
  const b = e.target.closest('[data-go]');
  if (!b) return;
  state.at = fromIso(b.dataset.go);
  draw();
  $(`#kMini [data-go="${b.dataset.go}"]`)?.focus();
});
$('#kCals').addEventListener('change', (e) => {
  const id = e.target.dataset.cal;
  if (e.target.checked) state.hidden.delete(id);
  else state.hidden.add(id);
  draw();
  $(`#kc-${id}`).focus();
});
let typing;
$('#kQ').addEventListener('input', (e) => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    state.q = e.target.value.trim();
    draw();
  }, 150);
});
document.addEventListener('click', (e) => {
  const evb = e.target.closest('#cal [data-ev]');
  const dayb = e.target.closest('#cal [data-day]');
  const add = e.target.closest('#cal [data-add], [data-new-event]');
  if (evb) show(EVENTS.find((x) => x.id === evb.dataset.ev));
  else if (dayb) {
    state.at = fromIso(dayb.dataset.day);
    setView('day');
  } else if (add) edit(null, add.dataset.add ? fromIso(add.dataset.add, '09:00') : null);
});
$('#kBody').addEventListener('dblclick', (e) => {
  const col = e.target.closest('[data-col]');
  if (!col || e.target.closest('[data-ev]')) return;
  const mins = Math.floor(((e.clientY - col.getBoundingClientRect().top) / ROW) * 4) * 15;
  const at = fromIso(col.dataset.col);
  at.setHours(H0, mins);
  edit(null, at);
});

/* ---------- One event ---------- */
let current = null;
function show(e) {
  current = e;
  const c = cal(e.cal);
  $('#kViewH').textContent = e.title;
  $('#kViewBar').className = `cal-ev-bar lab-${c.c}`;
  const REP = { week: 'Every week', '2week': 'Every two weeks', month: 'Every month' };
  const REM = { 10: '10 minutes before', 60: '1 hour before', 1440: 'The day before' };
  render(
    $('#kViewB'),
    html`<ul class="contact-list cal-facts">
        <li>
          ${icon('calendar-days')}<span>${e.all && !same(e.start, e.end) ? `${long(e.start)} to ${long(e.end)}` : long(e.start)}</span>
        </li>
        <li>
          ${icon('clock')}<span
            >${e.all ? 'All day' : `${time(e.start)} to ${time(e.end)} (${Math.round((e.end - e.start) / 6e4)} minutes)`}</span
          >
        </li>
        ${e.where ? html`<li>${icon('map-pin')}<span>${e.where}</span></li>` : ''}
        ${e.repeat ? html`<li>${icon('repeat')}<span>${REP[e.repeat]}</span></li>` : ''}
        ${e.remind ? html`<li>${icon('bell')}<span>Reminder ${REM[e.remind].toLowerCase()}</span></li>` : ''}
        <li><span class="mail-dot lab-${c.c}" aria-hidden="true"></span><span>${c.name} calendar</span></li>
      </ul>
      ${e.note ? html`<p class="cal-note">${e.note}</p>` : ''}
      ${
        e.who.length
          ? html`<h3 class="side-h">${icon('users')} ${plural(e.who.length, 'person', 'people')}</h3>
              <ul class="ppl-list cal-who">
                ${e.who.map((id) => {
                  const p = person(id);
                  return html`<li>
                    ${face(p, 'av-sm', true)}<span class="mini-t"
                      ><b>${p === ME ? `${p.name} (you)` : p.name}</b><small>${['Going', 'Going', 'Maybe', 'Going'][p.i % 4]}</small></span
                    >
                  </li>`;
                })}
              </ul>`
          : ''
      }`,
  );
  Modal.getOrCreateInstance($('#kView')).show();
}
$('#kEdit').addEventListener('click', () => {
  if (!current) return;
  Modal.getOrCreateInstance($('#kView')).hide();
  edit(current);
});
$('#kCopy').addEventListener('click', () => {
  if (!current) return;
  const copy = { ...current, id: `e${++seq}`, title: `${current.title} (copy)`, who: current.who.slice() };
  EVENTS.push(copy);
  Modal.getOrCreateInstance($('#kView')).hide();
  draw();
  toast(`Copied: ${copy.title}`, {
    undo: () => {
      EVENTS.splice(EVENTS.indexOf(copy), 1);
      draw();
    },
  });
});
$('#kDel').addEventListener('click', () => {
  if (!current) return;
  const e = current;
  const i = EVENTS.indexOf(e);
  EVENTS.splice(i, 1);
  Modal.getOrCreateInstance($('#kView')).hide();
  draw();
  toast(`Deleted: ${e.title}`, {
    undo: () => {
      EVENTS.splice(i, 0, e);
      draw();
    },
  });
});

/* ---------- The form ---------- */
render($('#kfCal'), html`${CALS.map((c) => html`<option value="${c.id}">${c.name}</option>`)}`);
render(
  $('#kfPeople'),
  html`${TEAM.filter((p) => !['invited', 'suspended'].includes(p.status)).map((p) => html`<option value="${p.name}"></option>`)}`,
);
let editing = null;
function edit(e, at = null) {
  editing = e;
  const start = e ? e.start : at || new Date(state.at.getFullYear(), state.at.getMonth(), state.at.getDate(), 9, 0);
  const end = e ? e.end : new Date(start.getTime() + 60 * 6e4);
  $('#kFormH').textContent = e ? 'Change event' : 'New event';
  $('#kSave').textContent = e ? 'Save changes' : 'Add event';
  $('#kfTitle').value = e ? e.title : '';
  $('#kfCal').value = e ? e.cal : 'team';
  $('#kfAll').checked = e ? e.all : false;
  $('#kfDay').value = iso(start);
  $('#kfEndDay').value = iso(end);
  $('#kfFrom').value = `${pad(start.getHours())}:${pad(start.getMinutes())}`;
  $('#kfTo').value = `${pad(end.getHours())}:${pad(end.getMinutes())}`;
  $('#kfRepeat').value = e ? e.repeat : '';
  $('#kfRemind').value = e ? e.remind : '10';
  $('#kfWhere').value = e ? e.where : '';
  $('#kfNote').value = e ? e.note : '';
  setTags($('#kfWhoIn').closest('[data-tags]'), e ? e.who.map((id) => person(id).name) : [ME.name]);
  allDay();
  $('#kFormF').classList.remove('was-validated');
  Modal.getOrCreateInstance($('#kForm')).show();
}
function allDay() {
  const all = $('#kfAll').checked;
  $('#kfFrom').hidden = all;
  $('#kfTo').hidden = all;
}
$('#kfAll').addEventListener('change', allDay);
$('#kForm').addEventListener('shown.bs.modal', () => $('#kfTitle').focus());
$('#kView').addEventListener('shown.bs.modal', () => shapes.apply($('#kViewB')));
function checkEnd() {
  const all = $('#kfAll').checked;
  const s = fromIso($('#kfDay').value || iso(TODAY), all ? '00:00' : $('#kfFrom').value || '00:00');
  const en = fromIso($('#kfEndDay').value || iso(TODAY), all ? '00:00' : $('#kfTo').value || '00:00');
  $('#kfEndDay').setCustomValidity(
    all ? (en < s ? 'The end needs to be after the start' : '') : en <= s ? 'The end needs to be after the start' : '',
  );
  return [s, en];
}
['#kfDay', '#kfEndDay', '#kfFrom', '#kfTo', '#kfAll'].forEach((id) => $(id).addEventListener('input', checkEnd));
$('#kfDay').addEventListener('change', () => {
  if ($('#kfEndDay').value < $('#kfDay').value) $('#kfEndDay').value = $('#kfDay').value;
  checkEnd();
});
$('#kFormF').addEventListener('submit', checkEnd, true);
$('#kFormF').addEventListener('ombri:valid', () => {
  const [start, end] = checkEnd();
  const who = $('#kfWho')
    .value.split(',')
    .filter(Boolean)
    .map((n) => TEAM.find((p) => p.name === n)?.id)
    .filter(Boolean);
  const data = {
    title: $('#kfTitle').value.trim(),
    cal: $('#kfCal').value,
    all: $('#kfAll').checked,
    start,
    end,
    where: $('#kfWhere').value.trim(),
    note: $('#kfNote').value.trim(),
    repeat: $('#kfRepeat').value,
    remind: $('#kfRemind').value,
    who,
  };
  Modal.getOrCreateInstance($('#kForm')).hide();
  if (editing) {
    const before = { ...editing };
    Object.assign(editing, data);
    const e = editing;
    draw();
    toast(`Saved: ${e.title}`, {
      undo: () => {
        Object.assign(e, before);
        draw();
      },
    });
  } else {
    const e = ev(data.title, data.cal, start, end, data);
    EVENTS.push(e);
    state.at = day0(start);
    draw();
    toast(`Added: ${e.title}, ${long(start)}`, {
      undo: () => {
        EVENTS.splice(EVENTS.indexOf(e), 1);
        draw();
      },
    });
  }
});

/* ---------- Drag and drop ---------- */
let dragged = null;
const body = $('#kBody');
body.addEventListener('dragstart', (e) => {
  const b = e.target.closest('[data-ev]');
  if (!b) return;
  dragged = EVENTS.find((x) => x.id === b.dataset.ev);
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', dragged.title);
  b.classList.add('is-drag');
});
body.addEventListener('dragend', () => {
  dragged = null;
  $$('.is-over', body).forEach((x) => x.classList.remove('is-over'));
});
body.addEventListener('dragover', (e) => {
  const t = e.target.closest('[data-drop], [data-col]');
  if (!t || !dragged) return;
  e.preventDefault();
  $$('.is-over', body).forEach((x) => x !== t && x.classList.remove('is-over'));
  t.classList.add('is-over');
});
body.addEventListener('drop', (e) => {
  const t = e.target.closest('[data-drop], [data-col]');
  if (!t || !dragged) return;
  e.preventDefault();
  const ev2 = dragged;
  const before = { start: ev2.start, end: ev2.end, all: ev2.all };
  const len = ev2.end - ev2.start;
  if (t.dataset.col) {
    const mins = Math.max(0, Math.round(((e.clientY - t.getBoundingClientRect().top) / ROW) * 4) * 15);
    const s = fromIso(t.dataset.col);
    s.setHours(H0, mins);
    ev2.start = s;
    ev2.end = new Date(s.getTime() + (ev2.all ? 60 * 6e4 : len));
    ev2.all = false;
  } else {
    const d = fromIso(t.dataset.drop);
    const shift = Math.round((d - day0(ev2.start)) / 864e5);
    ev2.start = addDays(ev2.start, shift);
    ev2.end = addDays(ev2.end, shift);
  }
  draw();
  toast(`Moved: ${ev2.title} to ${long(ev2.start)}${ev2.all ? '' : `, ${time(ev2.start)}`}`, {
    undo: () => {
      Object.assign(ev2, before);
      draw();
    },
  });
});

/* ---------- Keys and export ---------- */
document.addEventListener('keydown', (e) => {
  if (
    e.target.closest('input, textarea, select, [contenteditable="true"]') ||
    e.ctrlKey ||
    e.metaKey ||
    e.altKey ||
    document.querySelector('.modal.show')
  )
    return;
  const k = e.key.toLowerCase();
  const views = { m: 'month', w: 'week', d: 'day', l: 'agenda' };
  if (views[k]) setView(views[k]);
  else if (k === 't') $('#kToday').click();
  else if (k === 'n') step(1);
  else if (k === 'p') step(-1);
});
$('#kExport').addEventListener('click', () => {
  const stamp = (d, all) => (all ? iso(d).replace(/-/g, '') : `${iso(d).replace(/-/g, '')}T${pad(d.getHours())}${pad(d.getMinutes())}00`);
  const lines = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Ombri//Calendar//EN'];
  EVENTS.forEach((e) => {
    lines.push(
      'BEGIN:VEVENT',
      `UID:${e.id}@ombri.example`,
      `SUMMARY:${e.title}`,
      `DTSTART${e.all ? ';VALUE=DATE' : ''}:${stamp(e.start, e.all)}`,
      `DTEND${e.all ? ';VALUE=DATE' : ''}:${stamp(e.all ? addDays(e.end, 1) : e.end, e.all)}`,
    );
    if (e.where) lines.push(`LOCATION:${e.where}`);
    lines.push('END:VEVENT');
  });
  lines.push('END:VCALENDAR');
  download('northwind-calendar.ics', lines.join('\r\n'), 'text/calendar;charset=utf-8');
  toast(`${plural(EVENTS.length, 'event')} saved as northwind-calendar.ics`);
});

draw();
