/**
 * Projects dashboard (sample data from apps/work.js). Tasks finished on time and projects by health in the
 * hero, four figures, work done against the plan, tasks by status, a project health table, milestones in the
 * next two weeks, each person's planned hours this week and recent activity. Loads after js/ombri.min.js.
 *
 * Icons used here: i-circle-check i-message-square i-flag i-user-plus i-arrow-right-left i-alarm-clock
 */
import { TODAY, when, plural } from '../apps/shop.js';
import { TEAM, person } from '../apps/team.js';
import { PROJECTS, TASKS, STATUS, HEALTH, progress, healthTag, isLate, daysLeft } from '../apps/work.js';

const { charts: C, dom, table, viz: V } = window.Ombri;
const { $, html, render, icon, fmt } = dom;

const live = PROJECTS.filter((p) => p.status !== 'Done');
const done = TASKS.filter((t) => t.status === 'done');
const open = TASKS.filter((t) => t.status !== 'done');

/* ---------- Hero ---------- */
// a finished task counts as on time unless it belongs to a project now marked off track
const onTime = Math.round(
  (done.filter((t) => PROJECTS.find((p) => p.id === t.project).status !== 'Off track').length / Math.max(1, done.length)) * 100,
);
C.countUp($('#dpOnTime'), onTime);
$('#dpOnTime').after(html`<small>%</small>`);
$('#dpNote').textContent = `${plural(done.length, 'task')} finished this quarter, up from 68% last quarter`;
const logged = TASKS.reduce((s, t) => s + t.logged, 0);
const planned = TASKS.reduce((s, t) => s + t.est, 0);
render(
  $('#dpStats'),
  html`<div><small>Open tasks</small><b>${fmt(open.length)}</b></div>
    <div><small>Hours logged</small><b>${fmt(logged)}</b></div>
    <div><small>Of planned hours</small><b>${Math.round((logged / planned) * 100)}%</b></div>`,
);
const counts = HEALTH.slice(0, 4)
  .map((h) => [h, live.filter((p) => p.status === h).length])
  .filter(([, n]) => n);
$('#dpLive').textContent = `${live.length} live`;
render(
  $('#dpStrip'),
  html`${counts.map(([h, n]) => html`<i class="dp-h-${h.toLowerCase().replace(/ /g, '-')}" data-var-share="${n}"></i>`)}`,
);
$('#dpStrip').setAttribute('aria-label', `Live projects by health: ${counts.map(([h, n]) => `${h} ${n}`).join(', ')}`);
render(
  $('#dpStripL'),
  html`${counts.map(
    ([h, n]) => html`<li><i class="dp-h-${h.toLowerCase().replace(/ /g, '-')}" aria-hidden="true"></i>${h}<b class="tn">${n}</b></li>`,
  )}`,
);

/* ---------- Work done against the plan: twelve weeks ---------- */
const WEEKS = Array.from({ length: 12 }, (_, w) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - (11 - w) * 7));
const doneEach = [3, 5, 4, 6, 7, 5, 8, 6, 9, 7, 8, 10];
const plannedEach = [4, 5, 5, 6, 6, 7, 7, 7, 8, 8, 9, 9];

/* ---------- Figures ---------- */
$('#dpK1').textContent = String(live.filter((p) => p.status !== 'On hold').length);
$('#dpK2').textContent = String(doneEach[doneEach.length - 1]);
$('#dpK3').textContent = String(open.filter(isLate).length);
$('#dpK4').textContent = fmt(logged);

V.xy($('#dpBurn'), {
  label: 'Tasks finished each week against the plan',
  labels: WEEKS.map((d) => when(d)),
  legend: $('#dpBurnL'),
  series: [
    { name: 'Finished', type: 'bar', color: '--ch-1', values: doneEach },
    { name: 'Planned', type: 'line', dashed: true, color: '--ch-3', values: plannedEach },
    { name: 'Late', type: 'line', color: '--bad', values: [1, 1, 2, 1, 0, 2, 1, 3, 2, 2, 1, open.filter(isLate).length] },
  ],
});

/* ---------- Tasks by status ---------- */
const liveTasks = TASKS.filter((t) => live.some((p) => p.id === t.project));
V.donut($('#dpStatus'), {
  label: 'Tasks by status',
  legend: $('#dpStatusL'),
  center: { value: String(liveTasks.length), label: 'tasks' },
  items: STATUS.map(([id, name], i) => ({
    name,
    value: liveTasks.filter((t) => t.status === id).length,
    color: ['--ch-3', '--ch-4', '--ch-2', '--ch-1'][i],
  })),
});

/* ---------- Project health ---------- */
const bar = (p) => {
  const pc = progress(p);
  const cls = { 'At risk': 'is-risk', 'Off track': 'is-off' }[p.status] || '';
  return html`<span class="bar-p ${cls}" role="img" aria-label="${pc}% done"
    ><span><i data-var-w="${pc}%"></i></span><b>${pc}%</b></span
  >`;
};
table($('#dpTable'), {
  label: 'Project health',
  rows: live.slice().sort((a, b) => a.due - b.due),
  pageSizes: [6, 12],
  columns: [
    {
      key: 'name',
      label: 'Project',
      sort: true,
      cell: (p) =>
        html`<span class="rec"
          ><span class="pj-mark pj-mark-sm ${p.tone}" data-shape="cookie" aria-hidden="true">${icon('folder-kanban')}</span
          ><span><a href="project.html?id=${p.id}">${p.name}</a><small>${person(p.lead).name}</small></span></span
        >`,
    },
    { key: 'progress', label: 'Done', sort: true, sortValue: progress, cell: bar },
    {
      key: 'due',
      label: 'Due',
      sort: true,
      hide: 'sm',
      sortValue: (p) => p.due.getTime(),
      cell: (p) => {
        const n = daysLeft(p.due);
        return html`<span class="dp-due ${n < 0 ? 'is-late' : ''}"
          ><b>${when(p.due)}</b><small>${n < 0 ? `${plural(-n, 'day')} past` : `${plural(n, 'day')} left`}</small></span
        >`;
      },
    },
    { key: 'status', label: 'Health', sort: true, cell: (p) => healthTag(p.status) },
  ],
});

/* ---------- Deadlines ---------- */
const soon = PROJECTS.flatMap((p) => p.milestones.filter((m) => !m.done && daysLeft(m.due) <= 14).map((m) => ({ ...m, p })))
  .sort((a, b) => a.due - b.due)
  .slice(0, 6);
render(
  $('#dpDue'),
  html`${soon.map((m) => {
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

/* ---------- Planned hours this week ---------- */
const WEEK = 32;
const people = TEAM.map((m) => {
  const mine = open.filter((t) => t.who === m.id && daysLeft(t.due) <= 7);
  return { m, h: mine.reduce((s, t) => s + Math.max(1, t.est - t.logged), 0) };
})
  .filter((x) => x.h)
  .sort((a, b) => b.h - a.h)
  .slice(0, 8);
V.hbar($('#dpCap'), {
  label: 'Planned hours this week against a 32-hour week',
  labels: people.map((x) => x.m.name),
  stacked: true,
  unit: ' h',
  legend: $('#dpCapL'),
  series: [
    { name: 'Within the week', values: people.map((x) => Math.min(WEEK, x.h)), color: '--ch-1' },
    { name: 'Over 32 hours', values: people.map((x) => Math.max(0, x.h - WEEK)), color: '--bad' },
  ],
});

/* ---------- Recent activity ---------- */
const FEED = [
  ['circle-check', () => `${person('u4').name} finished “Retouch the shoot” in Spring catalogue`, '12 min ago'],
  ['arrow-right-left', () => `${person('u11').name} moved “Saved cards for signed-in customers” to In review`, '40 min ago'],
  ['message-square', () => `${person('u2').name} commented on “Points shown in the basket”`, '1 hour ago'],
  ['flag', () => `${person('u3').name} marked Rotterdam warehouse move on track`, '2 hours ago'],
  ['user-plus', () => `${person('u12').name} added ${person('u9').name} to Spring catalogue`, '3 hours ago'],
  ['alarm-clock', () => `“Fix the coupon field on phones” is 2 days late`, 'This morning'],
];
render(
  $('#dpFeed'),
  html`${FEED.map(
    ([ic, text, w], i) =>
      html`<li>
        <span class="fi tone-${(i % 5) + 1}" data-shape="cookie" aria-hidden="true">${icon(ic)}</span>
        <div>${text()}<small>${w}</small></div>
      </li>`,
  )}`,
);
