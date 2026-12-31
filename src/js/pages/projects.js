/**
 * Projects: health chips, search, kind, sort and "only mine" drive a card grid and a data table. A new
 * project form adds one; a card's menu holds it, marks it done or deletes it with Undo. Below: milestones
 * due in the next 30 days and each person's open tasks by priority. Loads after js/ombri.min.js.
 *
 * Icons used here: i-folder-kanban i-calendar-clock i-list-checks i-wallet i-calendar i-ellipsis i-eye
 * i-pause i-play i-circle-check i-trash-2 i-flag i-milestone i-users
 */
import { TODAY, when, plural, money } from '../apps/shop.js';
import { TEAM, ME, person, face } from '../apps/team.js';
import { PROJECTS, TASKS, HEALTH, tasksOf, progress, healthTag, faces, daysLeft, isLate, PRI, PRI_COLOR } from '../apps/work.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, viz: V, initTips } = window.Ombri;
const { $, $$, html, render, icon, fmt } = dom;
const { Modal } = window.bootstrap;

const KINDS = [...new Set(PROJECTS.map((p) => p.kind))].sort();
const state = { health: 'All', q: '', kind: '', sort: 'due', mine: false, view: localStorage.getItem('ombri.projects.view') || 'cards' };

/* ---------- Stats ---------- */
function drawStats() {
  const live = PROJECTS.filter((p) => p.status !== 'Done');
  const open = TASKS.filter((t) => t.status !== 'done');
  const budget = live.reduce((s, p) => s + p.budget, 0);
  const spent = live.reduce((s, p) => s + p.spent, 0);
  stats($('#pjStats'), [
    {
      label: 'Active projects',
      value: String(live.filter((p) => p.status !== 'On hold').length),
      change: '+2',
      icon: 'folder-kanban',
      spark: [5, 5, 6, 6, 7, 7, 7, 8, 8, 8],
      note: `${live.filter((p) => p.status === 'At risk' || p.status === 'Off track').length} need attention`,
    },
    {
      label: 'Due in 30 days',
      value: String(live.filter((p) => daysLeft(p.due) >= 0 && daysLeft(p.due) <= 30).length),
      icon: 'calendar-clock',
      spark: [2, 3, 3, 2, 4, 3, 4, 5, 4, 5],
      sparkType: 'bar',
      note: `${live.filter((p) => daysLeft(p.due) < 0).length} past their date`,
    },
    {
      label: 'Open tasks',
      value: fmt(open.length),
      change: '−6',
      icon: 'list-checks',
      spark: [48, 46, 47, 44, 43, 41, 40, 39, 38, 37],
      note: `${open.filter(isLate).length} late`,
    },
    {
      label: 'Budget used',
      value: `${Math.round((spent / budget) * 100)}%`,
      icon: 'wallet',
      spark: [22, 26, 30, 33, 37, 40, 44, 47, 50, 52],
      note: `${money(spent, 0)} of ${money(budget, 0)}`,
    },
  ]);
}

/* ---------- Filters ---------- */
const SORTS = {
  due: (a, b) => (a.status === 'Done') - (b.status === 'Done') || a.due - b.due,
  progress: (a, b) => progress(a) - progress(b),
  budget: (a, b) => b.spent / b.budget - a.spent / a.budget,
  name: (a, b) => a.name.localeCompare(b.name),
};
function base(p) {
  const q = fold(state.q.trim());
  if (q && !fold([p.name, p.kind, person(p.lead).name, p.about].join(' ')).includes(q)) return false;
  if (state.kind && p.kind !== state.kind) return false;
  if (state.mine && !p.team.includes(ME.id)) return false;
  return true;
}
KINDS.forEach((k) => $('#pjKind').append(new Option(k, k)));

function drawChips() {
  const seen = PROJECTS.filter(base);
  const count = (h) => (h === 'All' ? seen.length : seen.filter((p) => p.status === h).length);
  render(
    $('#pjChips'),
    html`${['All', ...HEALTH].map(
      (h) =>
        html`<button type="button" class="app-chip" data-health="${h}" aria-pressed="${String(state.health === h)}">
          ${h}<small>${count(h)}</small>
        </button>`,
    )}`,
  );
}

/* ---------- Bits each view shares ---------- */
const barClass = (p) => ({ 'At risk': 'is-risk', 'Off track': 'is-off', Done: 'is-done' })[p.status] || '';
const bar = (p) => {
  const pc = progress(p);
  return html`<span class="bar-p ${barClass(p)}" role="img" aria-label="${pc}% done"
    ><span><i data-var-w="${pc}%"></i></span><b>${pc}%</b></span
  >`;
};
function dueLine(p) {
  if (p.status === 'Done') return `Finished ${when(p.due)}`;
  const n = daysLeft(p.due);
  if (n < 0) return `${plural(-n, 'day')} past ${when(p.due)}`;
  return n === 0 ? 'Due today' : `Due ${when(p.due)} · ${plural(n, 'day')} left`;
}
const menu = (p) =>
  html`<div class="dropdown">
    <button
      type="button"
      class="btn btn-light btn-icon btn-sm"
      data-bs-toggle="dropdown"
      aria-expanded="false"
      aria-label="${p.name}: more"
    >
      ${icon('ellipsis')}
    </button>
    <ul class="dropdown-menu dropdown-menu-end">
      <li><a class="dropdown-item" href="project.html?id=${p.id}">${icon('eye')}Open</a></li>
      ${
        p.status === 'Done'
          ? ''
          : html`<li>
                <button class="dropdown-item" type="button" data-act="hold" data-id="${p.id}">
                  ${p.status === 'On hold' ? html`${icon('play')}Start again` : html`${icon('pause')}Put on hold`}
                </button>
              </li>
              <li>
                <button class="dropdown-item" type="button" data-act="done" data-id="${p.id}">${icon('circle-check')}Mark as done</button>
              </li>`
      }
      <li><hr class="dropdown-divider" /></li>
      <li><button class="dropdown-item danger" type="button" data-act="delete" data-id="${p.id}">${icon('trash-2')}Delete</button></li>
    </ul>
  </div>`;

/* ---------- Cards ---------- */
const card = (p) => {
  const ts = tasksOf(p);
  const open = ts.filter((t) => t.status !== 'done').length;
  return html`<li class="rcard">
    <div class="rcard-top">
      <span class="pj-mark ${p.tone}" data-shape="cookie" aria-hidden="true">${icon('folder-kanban')}</span>
      <span class="badge rounded-pill badge-soft-neutral">${p.kind}</span>
      ${menu(p)}
    </div>
    <h3 class="rcard-t"><a href="project.html?id=${p.id}">${p.name}</a></h3>
    <p class="pj-about" dir="auto">${p.about}</p>
    ${bar(p)}
    <dl class="rcard-figs">
      <div>
        <dt>Tasks</dt>
        <dd>${open ? `${open} open` : 'All done'}</dd>
      </div>
      <div>
        <dt>Budget</dt>
        <dd>${Math.round((p.spent / p.budget) * 100)}% used</dd>
      </div>
    </dl>
    <div class="rcard-foot">
      ${faces(p.team, face)}
      <span class="visually-hidden">Team: ${p.team.map((id) => person(id).name).join(', ')}</span>
      ${healthTag(p.status)}
    </div>
    <p class="pj-due ${p.status !== 'Done' && daysLeft(p.due) < 0 ? 'is-late' : ''}">${icon('calendar')}${dueLine(p)}</p>
  </li>`;
};

/* ---------- Table ---------- */
const grid = table($('#pjTable'), {
  label: 'Projects',
  rows: [],
  pageSizes: [10, 20],
  columnsMenu: true,
  export: { file: 'northwind-projects', title: 'Northwind projects' },
  columns: [
    {
      key: 'name',
      label: 'Project',
      sort: true,
      toggle: false,
      cell: (p) =>
        html`<span class="rec"
          ><span class="pj-mark pj-mark-sm ${p.tone}" data-shape="cookie" aria-hidden="true">${icon('folder-kanban')}</span
          ><span><a href="project.html?id=${p.id}">${p.name}</a><small>${p.kind}</small></span></span
        >`,
      csv: (p) => p.name,
    },
    {
      key: 'lead',
      label: 'Lead',
      sort: true,
      hide: 'md',
      sortValue: (p) => person(p.lead).name,
      cell: (p) => html`<span class="dt-who">${face(person(p.lead), 'av-xs')}<span>${person(p.lead).name}</span></span>`,
      csv: (p) => person(p.lead).name,
    },
    { key: 'progress', label: 'Done', sort: true, sortValue: progress, cell: bar, csv: (p) => progress(p) },
    {
      key: 'due',
      label: 'Due',
      sort: true,
      sortValue: (p) => p.due.getTime(),
      cell: (p) => html`<span class="${p.status !== 'Done' && daysLeft(p.due) < 0 ? 'pj-late' : ''}">${when(p.due)}</span>`,
      csv: (p) => p.due.toISOString().slice(0, 10),
    },
    {
      key: 'budget',
      label: 'Budget',
      sort: true,
      align: 'end',
      hide: 'sm',
      sortValue: (p) => p.spent / p.budget,
      cell: (p) => html`<span class="num">${money(p.spent, 0)}</span><small class="pj-of"> of ${money(p.budget, 0)}</small>`,
      csv: (p) => p.spent,
    },
    { key: 'status', label: 'Health', sort: true, cell: (p) => healthTag(p.status), csv: (p) => p.status },
  ],
  actions: () => [
    { id: 'open', label: 'Open', icon: 'eye' },
    { id: 'done', label: 'Mark as done', icon: 'circle-check' },
    { id: 'delete', label: 'Delete', icon: 'trash-2', danger: true },
  ],
  onAction: (id, p) => (id === 'open' ? (window.location.href = `project.html?id=${p.id}`) : act(id, p)),
  empty: { title: 'No projects match', text: 'Try another name, health or kind.' },
});

/* ---------- Paint ---------- */
function paint() {
  const list = PROJECTS.filter((p) => base(p) && (state.health === 'All' || p.status === state.health)).sort(SORTS[state.sort]);
  drawChips();
  drawStats();
  $('#pjCount').textContent = plural(list.length, 'project');
  const cards = state.view === 'cards';
  $('#pjCards').hidden = !cards || !list.length;
  $('#pjTable').hidden = cards;
  $('#pjNone').hidden = !cards || list.length > 0;
  if (cards) {
    render($('#pjCards'), html`${list.map(card)}`);
    initTips($('#pjCards'));
  } else grid.setRows(list);
  $$('.view-sw [data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
}

/* ---------- Acting on a project ---------- */
function act(what, p) {
  const before = { status: p.status };
  if (what === 'delete') {
    const at = PROJECTS.indexOf(p);
    PROJECTS.splice(at, 1);
    paint();
    toast(`${p.name} deleted`, {
      undo: () => {
        PROJECTS.splice(at, 0, p);
        paint();
      },
    });
    return;
  }
  p.status = what === 'done' ? 'Done' : p.status === 'On hold' ? 'On track' : 'On hold';
  paint();
  toast(what === 'done' ? `${p.name} marked as done` : p.status === 'On hold' ? `${p.name} is on hold` : `${p.name} started again`, {
    undo: () => {
      p.status = before.status;
      paint();
    },
  });
}
$('#pjCards').addEventListener('click', (e) => {
  const b = e.target.closest('[data-act]');
  if (b)
    act(
      b.dataset.act,
      PROJECTS.find((p) => p.id === b.dataset.id),
    );
});

/* ---------- Tools ---------- */
$('#pjChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-health]');
  if (!b) return;
  state.health = b.dataset.health;
  paint();
  $(`#pjChips [data-health="${CSS.escape(state.health)}"]`).focus();
});
let timer = 0;
$('#pjQ').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
$('#pjKind').addEventListener('change', (e) => {
  state.kind = e.target.value;
  paint();
});
$('#pjSort').addEventListener('change', (e) => {
  state.sort = e.target.value;
  paint();
});
$('#pjMine').addEventListener('change', (e) => {
  state.mine = e.target.checked;
  paint();
});
$$('.view-sw [data-view]').forEach((b) =>
  b.addEventListener('click', () => {
    state.view = b.dataset.view;
    localStorage.setItem('ombri.projects.view', state.view);
    paint();
  }),
);

/* ---------- New project ---------- */
KINDS.forEach((k) => $('#pjNewKind').append(new Option(k, k)));
TEAM.filter((m) => m.status !== 'invited' && m.status !== 'suspended').forEach((m) => $('#pjNewLead').append(new Option(m.name, m.id)));
$('#pjNewLead').value = ME.id;
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const due = $('#pjNewDue');
due.min = iso(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 1));
due.value = iso(new Date(TODAY.getFullYear(), TODAY.getMonth() + 2, TODAY.getDate()));
$('#pjNewForm').addEventListener('ombri:valid', () => {
  const [y, m, d] = due.value.split('-').map(Number);
  const lead = $('#pjNewLead').value;
  const p = {
    id: `p${PROJECTS.length + 100}`,
    name: $('#pjNewName').value.trim(),
    about: $('#pjNewAbout').value.trim() || 'A new project',
    kind: $('#pjNewKind').value,
    lead,
    team: [lead],
    status: 'On track',
    start: TODAY,
    due: new Date(y, m - 1, d),
    budget: Number($('#pjNewBudget').value) || 0,
    spent: 0,
    tone: `tone-${(PROJECTS.length % 5) + 1}`,
    i: PROJECTS.length,
    milestones: [],
  };
  PROJECTS.unshift(p);
  Modal.getInstance($('#pjNew')).hide();
  $('#pjNewForm').reset();
  $('#pjNewForm').classList.remove('was-validated');
  $('#pjNewLead').value = ME.id;
  state.health = 'All';
  paint();
  toast(`${p.name} created`, {
    undo: () => {
      PROJECTS.splice(PROJECTS.indexOf(p), 1);
      paint();
    },
  });
});

/* ---------- Coming up: milestones in the next 30 days ---------- */
const ahead = PROJECTS.flatMap((p) =>
  p.milestones.filter((m) => !m.done && daysLeft(m.due) >= -3 && daysLeft(m.due) <= 30).map((m) => ({ ...m, p })),
)
  .sort((a, b) => a.due - b.due)
  .slice(0, 7);
render(
  $('#pjMiles'),
  html`${ahead.map((m) => {
    const n = daysLeft(m.due);
    return html`<li>
      <span class="pj-date ${n < 0 ? 'is-late' : n <= 7 ? 'is-soon' : ''}"
        ><b>${m.due.getDate()}</b><small>${when(m.due).split(' ')[0]}</small></span
      >
      <span class="rec"
        ><span
          ><b>${m.name}</b><small><a href="project.html?id=${m.p.id}">${m.p.name}</a></small></span
        ></span
      >
      <span class="dated-when">${n < 0 ? `${plural(-n, 'day')} late` : n === 0 ? 'Today' : `In ${plural(n, 'day')}`}</span>
    </li>`;
  })}`,
);

/* ---------- Who has what ---------- */
const people = TEAM.filter((m) => TASKS.some((t) => t.who === m.id && t.status !== 'done'))
  .map((m) => ({ m, ts: TASKS.filter((t) => t.who === m.id && t.status !== 'done') }))
  .sort((a, b) => b.ts.length - a.ts.length)
  .slice(0, 8);
V.hbar($('#pjLoad'), {
  label: 'Open tasks per person, by priority',
  labels: people.map((x) => x.m.name),
  stacked: true,
  legend: $('#pjLoadL'),
  series: PRI.map(([id, name]) => ({ name, values: people.map((x) => x.ts.filter((t) => t.pri === id).length), color: PRI_COLOR[id] })),
});

paint();
