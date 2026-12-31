/**
 * Project page: shows the project named by ?id= (the first live one when there is none). Overview with a
 * progress gauge, figures, a burn-up chart and milestones to tick; a task board whose cards drag between
 * columns (or move with Alt and an arrow key), a task list, and activity; about, team, budget and files at
 * the side. A card or row opens the task side sheet (apps/taskpanel.js). Loads after js/ombri.min.js.
 *
 * Icons used here: i-grip-vertical i-flag i-calendar i-list-checks i-message-square i-paperclip i-circle-check
 * i-user-plus i-pencil i-plus i-download i-file-text i-image i-file-spreadsheet i-arrow-right-left i-check
 */
import { TODAY, when, plural, money, param } from '../apps/shop.js';
import { ME, person, face, role } from '../apps/team.js';
import {
  PROJECTS,
  TASKS,
  STATUS,
  STATUS_NAME,
  PRI,
  HEALTH,
  project as find,
  tasksOf,
  progress,
  healthTag,
  taskTag,
  priTag,
  dueText,
  isLate,
  daysLeft,
} from '../apps/work.js';
import { saveFile, FILE_ICON } from '../apps/files.js';
import { taskPanel } from '../apps/taskpanel.js';
import { fold, crumb } from '../apps/ui.js';

const { dom, toast, table, viz: V } = window.Ombri;
const { $, $$, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const p = find(param('id')) || PROJECTS.find((x) => x.status !== 'Done');
const state = { q: '', who: '', view: localStorage.getItem('ombri.project.view') || 'board' };
const feed = [];

/* ---------- Header ---------- */
document.title = `${p.name} · Ombri`;
crumb(p.name);
$('#pvName').textContent = p.name;
$('#pvSub').textContent = `${p.kind} · led by ${person(p.lead).name} · ${p.status === 'Done' ? 'finished' : 'due'} ${when(p.due, true)}`;
function drawHealth() {
  render($('#pvHealth'), healthTag(p.status));
  render(
    $('#pvHealthMenu'),
    html`${HEALTH.map(
      (h) =>
        html`<li>
          <button class="dropdown-item" type="button" data-health="${h}" aria-current="${h === p.status ? 'true' : 'false'}">
            ${h === p.status ? icon('check') : html`<span class="pjv-noicon" aria-hidden="true"></span>`}${h}
          </button>
        </li>`,
    )}`,
  );
}
$('#pvHealthMenu').addEventListener('click', (e) => {
  const b = e.target.closest('[data-health]');
  if (!b || b.dataset.health === p.status) return;
  const was = p.status;
  p.status = b.dataset.health;
  log('arrow-right-left', `${ME.name} marked the project ${p.status.toLowerCase()}`);
  drawHealth();
  toast(`${p.name} is now ${p.status.toLowerCase()}`, {
    undo: () => {
      p.status = was;
      drawHealth();
    },
  });
});

/* ---------- Overview ---------- */
const mine = () => tasksOf(p);
function drawOverview() {
  const ts = mine();
  const done = ts.filter((t) => t.status === 'done').length;
  const pc = progress(p);
  V.gauge($('#pvGauge'), {
    value: pc,
    min: 0,
    max: 100,
    unit: '%',
    label: `${p.name}: ${pc}% of tasks done`,
    caption: `${done} of ${plural(ts.length, 'task')} done`,
    bands: [{ to: 100, color: p.status === 'Off track' ? '--bad' : p.status === 'At risk' ? '--warn' : '--ok' }],
  });
  const left = daysLeft(p.due);
  const logged = ts.reduce((s, t) => s + t.logged, 0);
  const est = ts.reduce((s, t) => s + t.est, 0);
  render(
    $('#pvFigs'),
    html`<div>
        <dt>Open tasks</dt>
        <dd>${ts.length - done}<small>${ts.filter(isLate).length} late</small></dd>
      </div>
      <div>
        <dt>${left < 0 ? 'Past the date' : 'Days left'}</dt>
        <dd>${Math.abs(left)}<small>${when(p.due, true)}</small></dd>
      </div>
      <div>
        <dt>Hours logged</dt>
        <dd>${logged}<small>of ${est} planned</small></dd>
      </div>
      <div>
        <dt>Budget used</dt>
        <dd>${Math.round((p.spent / p.budget) * 100)}%<small>${money(p.spent, 0)}</small></dd>
      </div>`,
  );
  $('#pvTaskN').textContent = String(ts.length - done);
}

// burn-up: tasks done each week since the start, against a straight line to every task by the due date
function drawBurn() {
  const ts = mine();
  const weeks = Math.max(2, Math.ceil((Math.min(+TODAY, +p.due) - p.start) / (7 * 86400000)));
  const total = Math.max(1, Math.ceil((p.due - p.start) / (7 * 86400000)));
  const labels = Array.from({ length: weeks + 1 }, (_, w) => when(new Date(+p.start + w * 7 * 86400000)));
  const done = ts.filter((t) => t.status === 'done').length;
  V.xy($('#pvBurn'), {
    label: 'Tasks done each week against the plan',
    labels,
    legend: $('#pvBurnL'),
    series: [
      { name: 'Done', type: 'area', color: '--ch-1', values: labels.map((_, w) => Math.round(done * Math.pow(w / weeks, 1.4))) },
      { name: 'Plan', type: 'line', dashed: true, color: '--ch-3', values: labels.map((_, w) => Math.round((ts.length * w) / total)) },
    ],
  });
}

function drawMiles() {
  render(
    $('#pvMiles'),
    p.milestones.length
      ? html`${p.milestones.map((m, k) => {
          const n = daysLeft(m.due);
          return html`<li class="${m.done ? 'is-done' : ''}">
            <span class="pj-date ${m.done ? '' : n < 0 ? 'is-late' : n <= 7 ? 'is-soon' : ''}"
              ><b>${m.due.getDate()}</b><small>${when(m.due).split(' ')[0]}</small></span
            >
            <span class="rec"
              ><span
                ><b>${m.name}</b
                ><small
                  >${m.done ? 'Reached' : n < 0 ? `${plural(-n, 'day')} late` : n === 0 ? 'Due today' : `In ${plural(n, 'day')}`}</small
                ></span
              ></span
            >
            <div class="form-check form-switch m-0">
              <input
                class="form-check-input"
                type="checkbox"
                role="switch"
                id="pvMile${k}"
                data-mile="${k}"
                ${m.done ? 'checked' : ''}
              /><label class="visually-hidden" for="pvMile${k}">${m.name} reached</label>
            </div>
          </li>`;
        })}`
      : html`<li class="pjv-none">No milestones yet</li>`,
  );
}
$('#pvMiles').addEventListener('change', (e) => {
  const m = p.milestones[e.target.dataset.mile];
  if (!m) return;
  m.done = e.target.checked;
  log('flag', `${ME.name} ${m.done ? 'reached' : 'reopened'} the milestone “${m.name}”`);
  drawMiles();
  $(`#pvMile${e.target.dataset.mile}`).focus();
  toast(m.done ? `Milestone reached: ${m.name}` : `${m.name} reopened`);
});

/* ---------- Tasks: board and list ---------- */
p.team.forEach((id) => $('#pvWho').append(new Option(person(id).name, id)));
const shown = () =>
  mine().filter(
    (t) => (!state.who || t.who === state.who) && (!state.q || fold(`${t.title} ${t.id} ${t.labels.join(' ')}`).includes(fold(state.q))),
  );

const cardOf = (t) => {
  const subs = t.subs.filter((s) => s.done).length;
  return html`<li class="board-card" data-task="${t.id}" data-sort-name="${t.title}">
    <div class="board-meta">
      ${priTag(t.pri)}
      <span class="pjv-id">${t.id}</span>
      <button type="button" class="board-grip" data-sort-grip aria-label="Move ${t.title}">${icon('grip-vertical')}</button>
    </div>
    <button type="button" class="pjv-open" data-open="${t.id}">${t.title}</button>
    <div class="board-meta">
      <span class="${isLate(t) ? 'pjv-late' : ''}">${icon('calendar')}${dueText(t)}</span>
      ${t.subs.length ? html`<span title="Checklist">${icon('list-checks')}${subs}/${t.subs.length}</span>` : ''}
      ${t.comments ? html`<span title="Comments">${icon('message-square')}${t.comments}</span>` : ''}
    </div>
    <div class="board-foot">
      <span>${t.labels.map((l) => html`<span class="badge rounded-pill badge-soft-neutral">${l}</span>`)}</span>
      ${face(person(t.who), 'av-xs')}<span class="visually-hidden">${person(t.who).name}</span>
    </div>
  </li>`;
};
function drawBoard() {
  const list = shown();
  render(
    $('#pvBoard'),
    html`${STATUS.map(([id, name]) => {
      const col = list.filter((t) => t.status === id);
      return html`<section class="board-col" aria-labelledby="pvCol-${id}">
        <div class="board-h">
          <span class="board-dot pjv-dot-${id}" aria-hidden="true"></span>
          <h3 id="pvCol-${id}">${name}</h3>
          <small data-count="${id}">${col.length}</small>
        </div>
        <ol class="board-list" data-sortable="pjv-tasks" data-col="${id}" data-sort-label="${name}" aria-labelledby="pvCol-${id}">
          ${col.map(cardOf)}
        </ol>
        <p class="board-empty">Nothing here. Drag a card in.</p>
      </section>`;
    })}`,
  );
}
// the shared sortable component moves the card; here the move becomes a status change
$('#pvBoard').addEventListener('ombri:sort', (e) => {
  const { item, to } = e.detail;
  const t = TASKS.find((x) => x.id === item.dataset.task);
  if (!t || t.status === to.dataset.col) return;
  const was = t.status;
  t.status = to.dataset.col;
  if (t.status === 'done') t.subs.forEach((s) => (s.done = true));
  $$('[data-count]', $('#pvBoard')).forEach((c) => {
    c.textContent = String($$('.board-card', $(`[data-col="${c.dataset.count}"]`, $('#pvBoard'))).length);
  });
  log('arrow-right-left', `${ME.name} moved “${t.title}” to ${STATUS_NAME[t.status]}`);
  drawOverview();
  toast(`${t.title} moved to ${STATUS_NAME[t.status]}`, {
    undo: () => {
      t.status = was;
      drawTasks();
      drawOverview();
    },
  });
});

const list = table($('#pvList'), {
  label: 'Tasks',
  rows: [],
  pageSizes: [10, 25],
  columns: [
    {
      key: 'title',
      label: 'Task',
      sort: true,
      toggle: false,
      cell: (t) =>
        html`<span class="rec"
          ><span><button type="button" class="pjv-open" data-open="${t.id}">${t.title}</button><small>${t.id}</small></span></span
        >`,
    },
    {
      key: 'who',
      label: 'Person',
      sort: true,
      hide: 'md',
      sortValue: (t) => person(t.who).name,
      cell: (t) => html`<span class="dt-who">${face(person(t.who), 'av-xs')}<span>${person(t.who).name}</span></span>`,
    },
    { key: 'status', label: 'Status', sort: true, cell: (t) => taskTag(t.status) },
    { key: 'pri', label: 'Priority', sort: true, sortValue: (t) => PRI.findIndex(([id]) => id === t.pri), cell: (t) => priTag(t.pri) },
    {
      key: 'due',
      label: 'Due',
      sort: true,
      sortValue: (t) => t.due.getTime(),
      cell: (t) => html`<span class="${isLate(t) ? 'pjv-late' : ''}">${when(t.due)}</span>`,
    },
  ],
  empty: { title: 'No tasks match', text: 'Try another word or person.' },
});

function drawTasks() {
  const board = state.view === 'board';
  $('#pvBoard').hidden = !board;
  $('#pvHint').hidden = !board;
  $('#pvList').hidden = board;
  if (board) drawBoard();
  else list.setRows(shown());
  $$('#pvP2 .view-sw [data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
}
$$('#pvP2 .view-sw [data-view]').forEach((b) =>
  b.addEventListener('click', () => {
    state.view = b.dataset.view;
    localStorage.setItem('ombri.project.view', state.view);
    drawTasks();
  }),
);
let timer = 0;
$('#pvQ').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.q = e.target.value.trim();
    drawTasks();
  }, 120);
});
$('#pvWho').addEventListener('change', (e) => {
  state.who = e.target.value;
  drawTasks();
});

/* ---------- The task side sheet ---------- */
const panel = taskPanel({
  onChange: (t, what) => {
    if (what === 'status') log('arrow-right-left', `${ME.name} moved “${t.title}” to ${STATUS_NAME[t.status]}`);
    drawTasks();
    drawOverview();
  },
  onDelete: (t) => {
    const at = TASKS.indexOf(t);
    TASKS.splice(at, 1);
    drawTasks();
    drawOverview();
    toast(`${t.title} deleted`, {
      undo: () => {
        TASKS.splice(at, 0, t);
        drawTasks();
        drawOverview();
      },
    });
  },
});
$('#pvP2').addEventListener('click', (e) => {
  const b = e.target.closest('[data-open]');
  if (b)
    panel.open(
      TASKS.find((t) => t.id === b.dataset.open),
      b,
    );
});

/* ---------- Add a task ---------- */
p.team.forEach((id) => $('#pvAddWho').append(new Option(person(id).name, id)));
$('#pvAddWho').value = p.team.includes(ME.id) ? ME.id : p.lead;
PRI.forEach(([id, n]) => $('#pvAddPri').append(new Option(n, id)));
$('#pvAddPri').value = 'medium';
STATUS.slice(0, 3).forEach(([id, n]) => $('#pvAddCol').append(new Option(n, id)));
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
$('#pvAddDue').value = iso(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 7));
let seq = 900;
$('#pvAddForm').addEventListener('ombri:valid', () => {
  const [y, m, d] = $('#pvAddDue').value.split('-').map(Number);
  const t = {
    id: `T-${(seq += 1)}`,
    title: $('#pvAddTitle').value.trim(),
    project: p.id,
    who: $('#pvAddWho').value,
    status: $('#pvAddCol').value,
    pri: $('#pvAddPri').value,
    due: new Date(y, m - 1, d),
    est: Number($('#pvAddEst').value) || 1,
    logged: 0,
    subs: [],
    labels: [],
    comments: 0,
    files: 0,
  };
  TASKS.push(t);
  Modal.getInstance($('#pvAdd')).hide();
  $('#pvAddTitle').value = '';
  $('#pvAddForm').classList.remove('was-validated');
  log('plus', `${ME.name} added “${t.title}”`);
  drawTasks();
  drawOverview();
  window.bootstrap.Tab.getOrCreateInstance($('#pvT2')).show();
  toast(`${t.title} added to ${STATUS_NAME[t.status]}`, {
    undo: () => {
      TASKS.splice(TASKS.indexOf(t), 1);
      drawTasks();
      drawOverview();
    },
  });
});

/* ---------- Activity ---------- */
function log(ic, text) {
  feed.unshift({ ic, text, when: 'Just now' });
  drawFeed();
}
const START = [
  [
    'circle-check',
    () => `${person(p.team[1] || p.lead).name} finished “${mine().find((t) => t.status === 'done')?.title || 'the brief'}”`,
    '2 hours ago',
  ],
  ['message-square', () => `${person(p.lead).name} commented on “${mine()[0]?.title || 'the plan'}”`, 'Yesterday'],
  ['user-plus', () => `${person(p.lead).name} added ${person(p.team[p.team.length - 1]).name} to the project`, '3 days ago'],
  ['pencil', () => `${person(p.lead).name} moved the due date to ${when(p.due)}`, 'Last week'],
  ['flag', () => `${person(p.lead).name} reached the milestone “${p.milestones.find((m) => m.done)?.name || 'Kick-off'}”`, '2 weeks ago'],
];
START.forEach(([ic, text, w]) => feed.push({ ic, text: text(), when: w }));
function drawFeed() {
  render(
    $('#pvFeed'),
    html`${feed.map(
      (f) =>
        html`<li>
          <span class="fi tone-${(feed.indexOf(f) % 5) + 1}" data-shape="cookie" aria-hidden="true">${icon(f.ic)}</span>
          <div>${f.text}<small>${f.when}</small></div>
        </li>`,
    )}`,
  );
}

/* ---------- Side: about, team, budget, files ---------- */
$('#pvAbout').textContent = p.about;
render(
  $('#pvDl'),
  html`<div>
      <dt>Kind</dt>
      <dd>${p.kind}</dd>
    </div>
    <div>
      <dt>Started</dt>
      <dd>${when(p.start, true)}</dd>
    </div>
    <div>
      <dt>${p.status === 'Done' ? 'Finished' : 'Due'}</dt>
      <dd>${when(p.due, true)}</dd>
    </div>
    <div>
      <dt>Lead</dt>
      <dd>${person(p.lead).name}</dd>
    </div>`,
);
function drawTeam() {
  $('#pvTeamN').textContent = plural(p.team.length, 'person', 'people');
  render(
    $('#pvTeam'),
    html`${p.team.map((id) => {
      const m = person(id);
      const open = mine().filter((t) => t.who === id && t.status !== 'done').length;
      return html`<li>
        <span class="rec"
          >${face(m, 'av-sm', true)}<span><b>${m.name}</b><small>${id === p.lead ? 'Project lead' : role(m.role).name}</small></span></span
        >
        <span class="pjv-open-n">${open ? plural(open, 'open task') : 'Nothing open'}</span>
      </li>`;
    })}`,
  );
}
const pct = Math.round((p.spent / p.budget) * 100);
render(
  $('#pvBudget'),
  html`<p class="pjv-money"><b>${money(p.spent, 0)}</b> of ${money(p.budget, 0)}</p>
    <span class="bar-p ${pct > 100 ? 'is-off' : pct > 85 ? 'is-risk' : ''}" role="img" aria-label="${pct}% of the budget used"
      ><span><i data-var-w="${Math.min(100, pct)}%"></i></span><b>${pct}%</b></span
    >
    <p class="pjv-left">${pct > 100 ? `${money(p.spent - p.budget, 0)} over budget` : `${money(p.budget - p.spent, 0)} left`}</p>`,
);
V.spark(
  $('#pvSpend'),
  Array.from({ length: 10 }, (_, i) => Math.round((p.spent / 10) * (0.6 + ((i * 7 + p.i) % 9) / 10))),
  { type: 'bar', label: 'Spend each week, last 10 weeks' },
);
const FILES = [
  { name: `${p.name} brief`, size: '184 KB', kind: 'pdf' },
  { name: 'Schedule', size: '42 KB', kind: 'sheet' },
  { name: 'Mood board', size: '3.1 MB', kind: 'image' },
];
render(
  $('#pvFiles'),
  html`${FILES.map(
    (f, k) =>
      html`<li>
        <span class="mail-fi ${f.kind}" aria-hidden="true">${icon(FILE_ICON[f.kind])}</span
        ><span class="mail-fn"><b>${f.name}</b><small>${f.size}</small></span
        ><button type="button" class="btn btn-light btn-icon btn-sm" data-file="${k}" aria-label="Download ${f.name}">
          ${icon('download')}
        </button>
      </li>`,
  )}`,
);
$('#pvFiles').addEventListener('click', (e) => {
  const b = e.target.closest('[data-file]');
  if (b) saveFile(FILES[b.dataset.file]);
});

drawHealth();
drawOverview();
drawBurn();
drawMiles();
drawTasks();
drawFeed();
drawTeam();
