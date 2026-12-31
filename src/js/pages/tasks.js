/**
 * Tasks: every task across the projects, grouped by when it is due (late, today, this week, next week,
 * later, done). A quick add gives a new task to you; ticking a task finishes it (with Undo); its title opens
 * the task side sheet (apps/taskpanel.js). Filters by word, project, person and priority, "only mine" and
 * "show done". At the side: the most pressing tasks, open work by project and tasks finished each week.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-folder-kanban i-calendar i-list-checks i-message-square i-plus i-chevron-down
 */
import { TODAY, when, plural } from '../apps/shop.js';
import { TEAM, ME, person, face } from '../apps/team.js';
import { PROJECTS, TASKS, PRI, project, priTag, dueText, isLate, daysLeft } from '../apps/work.js';
import { taskPanel } from '../apps/taskpanel.js';
import { fold } from '../apps/ui.js';

const { dom, toast, viz: V } = window.Ombri;
const { $, html, render, icon } = dom;

const state = { q: '', proj: '', who: '', pri: '', mine: false, done: false };
const folded = new Set(JSON.parse(localStorage.getItem('ombri.tasks.folded') || '[]'));

/* ---------- Groups by due date ---------- */
const GROUPS = [
  ['late', 'Late', (t) => isLate(t)],
  ['today', 'Today', (t) => t.status !== 'done' && daysLeft(t.due) === 0],
  ['week', 'This week', (t) => t.status !== 'done' && daysLeft(t.due) > 0 && daysLeft(t.due) <= 7],
  ['next', 'Next week', (t) => t.status !== 'done' && daysLeft(t.due) > 7 && daysLeft(t.due) <= 14],
  ['later', 'Later', (t) => t.status !== 'done' && daysLeft(t.due) > 14],
  ['done', 'Done', (t) => t.status === 'done'],
];

/* ---------- Filters ---------- */
PROJECTS.forEach((p) => $('#tkProj').append(new Option(p.name, p.id)));
TEAM.filter((m) => TASKS.some((t) => t.who === m.id)).forEach((m) => $('#tkWho').append(new Option(m.name, m.id)));
PRI.forEach(([id, n]) => $('#tkPri').append(new Option(n, id)));
const match = (t) =>
  (!state.q || fold(`${t.title} ${t.id} ${project(t.project).name}`).includes(fold(state.q))) &&
  (!state.proj || t.project === state.proj) &&
  (!state.who || t.who === state.who) &&
  (!state.pri || t.pri === state.pri) &&
  (!state.mine || t.who === ME.id) &&
  (state.done || t.status !== 'done');

/* ---------- One row ---------- */
const row = (t) => {
  const p = project(t.project);
  const subs = t.subs.filter((s) => s.done).length;
  const done = t.status === 'done';
  return html`<li class="tsk-row ${done ? 'is-done' : ''}" data-task="${t.id}">
    <input
      class="form-check-input"
      type="checkbox"
      id="tk-${t.id}"
      data-tick="${t.id}"
      ${done ? 'checked' : ''}
      aria-label="${done ? 'Reopen' : 'Finish'} ${t.title}"
    />
    <div class="tsk-main">
      <button type="button" class="tsk-t" data-open="${t.id}">${t.title}</button>
      <div class="board-meta">
        <span class="tsk-proj"><i class="tsk-sw ${p.tone}" aria-hidden="true"></i>${p.name}</span>
        ${t.subs.length ? html`<span title="Checklist">${icon('list-checks')}${subs}/${t.subs.length}</span>` : ''}
        ${t.comments ? html`<span title="Comments">${icon('message-square')}${t.comments}</span>` : ''}
      </div>
    </div>
    ${priTag(t.pri)}
    <span class="tsk-due ${isLate(t) ? 'is-late' : ''}">${icon('calendar')}${done ? 'Done' : dueText(t)}</span>
    ${face(person(t.who), 'av-xs')}<span class="visually-hidden">${person(t.who).name}</span>
  </li>`;
};

/* ---------- Paint ---------- */
function paint() {
  const list = TASKS.filter(match).sort(
    (a, b) => a.due - b.due || PRI.findIndex(([x]) => x === a.pri) - PRI.findIndex(([x]) => x === b.pri),
  );
  $('#tkCount').textContent =
    `${plural(list.filter((t) => t.status !== 'done').length, 'open task')}${state.done ? `, ${list.filter((t) => t.status === 'done').length} done` : ''}`;
  $('#tkNone').hidden = list.length > 0;
  render(
    $('#tkGroups'),
    html`${GROUPS.map(([id, name, test]) => {
      const rows = list.filter(test);
      if (!rows.length) return '';
      const open = !folded.has(id);
      return html`<section class="tsk-group tsk-g-${id}">
        <h3 class="tsk-gh">
          <button type="button" aria-expanded="${String(open)}" aria-controls="tkG-${id}" data-fold="${id}">
            ${icon('chevron-down')}${name}<small>${rows.length}</small>
          </button>
        </h3>
        <ul class="tsk-list" id="tkG-${id}" ${open ? '' : 'hidden'}>
          ${rows.map(row)}
        </ul>
      </section>`;
    })}`,
  );
  drawSide();
}

/* ---------- Ticking, folding and opening ---------- */
const panel = taskPanel({ onChange: paint, onDelete: (t) => remove(t) });
function remove(t) {
  const at = TASKS.indexOf(t);
  TASKS.splice(at, 1);
  paint();
  toast(`${t.title} deleted`, {
    undo: () => {
      TASKS.splice(at, 0, t);
      paint();
    },
  });
}
$('#tkGroups').addEventListener('change', (e) => {
  const t = TASKS.find((x) => x.id === e.target.dataset.tick);
  if (!t) return;
  const was = t.status;
  t.status = e.target.checked ? 'done' : 'todo';
  paint();
  // focus stays with the task, wherever it now sits; or the list when it is now hidden
  const again = $(`#tk-${CSS.escape(t.id)}`);
  (again || $('#tkQ')).focus();
  toast(t.status === 'done' ? `Done: ${t.title}` : `${t.title} reopened`, {
    undo: () => {
      t.status = was;
      paint();
    },
  });
});
$('#tkGroups').addEventListener('click', (e) => {
  const f = e.target.closest('[data-fold]');
  if (f) {
    const id = f.dataset.fold;
    if (folded.has(id)) folded.delete(id);
    else folded.add(id);
    localStorage.setItem('ombri.tasks.folded', JSON.stringify([...folded]));
    f.setAttribute('aria-expanded', String(!folded.has(id)));
    $(`#tkG-${id}`).hidden = folded.has(id);
    return;
  }
  const o = e.target.closest('[data-open]');
  if (o)
    panel.open(
      TASKS.find((t) => t.id === o.dataset.open),
      o,
    );
});

/* ---------- Tools ---------- */
let timer = 0;
$('#tkQ').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.q = e.target.value.trim();
    paint();
  }, 120);
});
[
  ['#tkProj', 'proj'],
  ['#tkWho', 'who'],
  ['#tkPri', 'pri'],
].forEach(([sel, key]) =>
  $(sel).addEventListener('change', (e) => {
    state[key] = e.target.value;
    paint();
  }),
);
$('#tkMine').addEventListener('change', (e) => {
  state.mine = e.target.checked;
  paint();
});
$('#tkDone').addEventListener('change', (e) => {
  state.done = e.target.checked;
  paint();
});

/* ---------- Quick add ---------- */
PROJECTS.filter((p) => p.status !== 'Done').forEach((p) => $('#tkAddP').append(new Option(p.name, p.id)));
let seq = 800;
$('#tkAdd').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#tkAddT');
  const title = input.value.trim();
  if (!title) {
    input.focus();
    return;
  }
  const n = Number($('#tkAddD').value);
  const t = {
    id: `T-${(seq += 1)}`,
    title,
    project: $('#tkAddP').value,
    who: ME.id,
    status: 'todo',
    pri: 'medium',
    due: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n),
    est: 2,
    logged: 0,
    subs: [],
    labels: [],
    comments: 0,
    files: 0,
  };
  TASKS.push(t);
  input.value = '';
  paint();
  input.focus();
  toast(`Added “${t.title}” for ${when(t.due)}`, {
    undo: () => {
      TASKS.splice(TASKS.indexOf(t), 1);
      paint();
    },
  });
});

/* ---------- Side cards ---------- */
function drawSide() {
  const pressing = TASKS.filter((t) => t.status !== 'done' && (isLate(t) || t.pri === 'urgent'))
    .sort((a, b) => a.due - b.due)
    .slice(0, 5);
  render(
    $('#tkFocus'),
    html`${pressing.map((t) => {
      const n = daysLeft(t.due);
      return html`<li>
        <span class="pj-date ${n < 0 ? 'is-late' : n <= 2 ? 'is-soon' : ''}"
          ><b>${t.due.getDate()}</b><small>${when(t.due).split(' ')[0]}</small></span
        >
        <span class="rec"
          ><span
            ><button type="button" class="tsk-t" data-open="${t.id}">${t.title}</button><small>${project(t.project).name}</small></span
          ></span
        >
        ${face(person(t.who), 'av-xs')}
      </li>`;
    })}`,
  );
  const live = PROJECTS.map((p) => ({ p, n: TASKS.filter((t) => t.project === p.id && t.status !== 'done').length }))
    .filter((x) => x.n)
    .sort((a, b) => b.n - a.n);
  const top = live.slice(0, 5);
  const rest = live.slice(5).reduce((s, x) => s + x.n, 0);
  const total = live.reduce((s, x) => s + x.n, 0);
  V.donut($('#tkBy'), {
    label: 'Open tasks by project',
    legend: $('#tkByL'),
    center: { value: String(total), label: 'open' },
    items: [
      ...top.map((x, i) => ({ name: x.p.name, value: x.n, color: `--ch-${i + 1}` })),
      ...(rest ? [{ name: 'Other projects', value: rest, color: '--ch-6' }] : []),
    ],
  });
}
$('#tkFocus').addEventListener('click', (e) => {
  const o = e.target.closest('[data-open]');
  if (o)
    panel.open(
      TASKS.find((t) => t.id === o.dataset.open),
      o,
    );
});

V.xy($('#tkWeek'), {
  label: 'Tasks finished each week',
  labels: Array.from({ length: 8 }, (_, w) => when(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - (7 - w) * 7))),
  series: [
    {
      name: 'Finished',
      type: 'bar',
      color: '--ch-2',
      values: [9, 12, 8, 14, 11, 15, 13, TASKS.filter((t) => t.status === 'done').length - 5],
    },
  ],
});

paint();
