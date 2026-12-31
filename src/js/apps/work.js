/**
 * Northwind's projects and their tasks, shared by the Projects dashboard and the Projects, Project and Tasks
 * pages, so a task ticked on one page is the same task everywhere. People come from apps/team.js.
 *
 *   PROJECTS     [{ id, name, about, kind, lead, team, status, start, due, budget, spent, tone, milestones }]
 *   TASKS        [{ id, title, project, who, status, pri, due, est, logged, subs, labels, comments, done }]
 *   STATUS       task columns, in order: [[id, name]]           PRI   priorities, most pressing first
 *   project(id), tasksOf(p), progress(p), health(p), taskTag(t), priTag(p), healthTag(s), dueText(d)
 */
import { TODAY, when, plural } from './shop.js';
import { TEAM, person } from './team.js';

const { dom } = window.Ombri;
const { html, icon } = dom;

const day = (n) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n);

export const STATUS = [
  ['todo', 'To do'],
  ['doing', 'In progress'],
  ['review', 'In review'],
  ['done', 'Done'],
];
/** A task status’s name by its id */
export const STATUS_NAME = Object.fromEntries(STATUS);
export const PRI = [
  ['urgent', 'Urgent'],
  ['high', 'High'],
  ['medium', 'Medium'],
  ['low', 'Low'],
];
/** A task priority’s name by its id */
export const PRI_NAME = Object.fromEntries(PRI);
const PRI_TONE = { urgent: 'critical', high: 'caution', medium: 'note', low: 'neutral' };
const STATUS_TONE = { todo: 'neutral', doing: 'accent', review: 'note', done: 'positive' };
/** A project’s possible health, in the order the filters list them */
export const HEALTH = ['On track', 'At risk', 'Off track', 'On hold', 'Done'];
const HEALTH_TONE = { 'On track': 'positive', 'At risk': 'caution', 'Off track': 'critical', 'On hold': 'neutral', Done: 'accent' };

// [name, about, kind, lead, team, health, start, due, budget, spent, tone]
const RAW = [
  [
    'Spring catalogue',
    'Shoot, write and lay out the 48-page spring catalogue and its web pages',
    'Marketing',
    'u12',
    ['u4', 'u2', 'u11'],
    'On track',
    -48,
    34,
    18000,
    9400,
    'tone-1',
  ],
  [
    'New checkout',
    'One-page checkout with saved cards, Apple Pay and address search',
    'Website',
    'u11',
    ['u3', 'u5', 'u4'],
    'At risk',
    -62,
    12,
    42000,
    33800,
    'tone-2',
  ],
  [
    'Rotterdam warehouse move',
    'Move stock and packing from the old unit to the new Rotterdam site',
    'Operations',
    'u3',
    ['u7', 'u8', 'u2'],
    'On track',
    -30,
    41,
    65000,
    21900,
    'tone-3',
  ],
  [
    'Loyalty programme',
    'Points for every order, three tiers and a birthday gift',
    'Growth',
    'u2',
    ['u12', 'u11', 'u9'],
    'Off track',
    -75,
    -4,
    24000,
    25600,
    'tone-4',
  ],
  [
    'Returns portal',
    'Customers start a return themselves, print a label and track the refund',
    'Website',
    'u5',
    ['u6', 'u10', 'u11'],
    'On track',
    -21,
    27,
    15000,
    4200,
    'tone-5',
  ],
  [
    'Wholesale price list',
    'A trade price list and order form for shops that stock Northwind',
    'Sales',
    'u1',
    ['u9', 'u13', 'u3'],
    'On hold',
    -40,
    60,
    6000,
    1800,
    'tone-1',
  ],
  [
    'Product photo refresh',
    'New photos for the 120 best sellers, on the same set and light',
    'Marketing',
    'u4',
    ['u12', 'u2'],
    'On track',
    -14,
    20,
    12000,
    3100,
    'tone-2',
  ],
  [
    'Help centre rewrite',
    'Rewrite the 40 most-read help answers in plain words',
    'Support',
    'u6',
    ['u5', 'u10', 'u14'],
    'At risk',
    -35,
    6,
    5000,
    4100,
    'tone-3',
  ],
  [
    'Autumn sale',
    'The September sale: prices, emails, banners and stock',
    'Marketing',
    'u12',
    ['u2', 'u4', 'u9'],
    'Done',
    -120,
    -70,
    9000,
    8600,
    'tone-4',
  ],
  [
    'Stock count app',
    'A phone app the warehouse uses to count stock by scanning shelves',
    'Operations',
    'u7',
    ['u8', 'u11'],
    'On track',
    -10,
    55,
    20000,
    2600,
    'tone-5',
  ],
];

// a few milestones per project: [name, day offset from today, done]
const MILES = [
  [
    ['Shot list agreed', -40, 1],
    ['Photo shoot', -18, 1],
    ['Copy and layout', 14, 0],
    ['To the printer', 34, 0],
  ],
  [
    ['Designs approved', -50, 1],
    ['Payments wired up', -9, 1],
    ['Testing with 5% of visitors', 5, 0],
    ['Everyone on the new checkout', 12, 0],
  ],
  [
    ['Lease signed', -28, 1],
    ['Racking fitted', 8, 0],
    ['Stock moved', 30, 0],
    ['Old unit handed back', 41, 0],
  ],
  [
    ['Tiers decided', -60, 1],
    ['Points engine', -20, 1],
    ['Emails and pages', -4, 0],
    ['Launch', 10, 0],
  ],
  [
    ['Flow designed', -15, 1],
    ['Label printing', 9, 0],
    ['Refund tracking', 21, 0],
    ['Live', 27, 0],
  ],
  [
    ['Prices agreed', -30, 1],
    ['Order form', 30, 0],
    ['First ten shops', 60, 0],
  ],
  [
    ['Set built', -10, 1],
    ['First 60 shot', 6, 0],
    ['All 120 live', 20, 0],
  ],
  [
    ['Top 40 picked', -30, 1],
    ['First 20 rewritten', -2, 0],
    ['All 40 live', 6, 0],
  ],
  [
    ['Prices set', -110, 1],
    ['Emails sent', -95, 1],
    ['Sale ended', -70, 1],
  ],
  [
    ['Screens designed', -5, 1],
    ['Scanning works', 25, 0],
    ['Warehouse trial', 55, 0],
  ],
];

export const PROJECTS = RAW.map(([name, about, kind, lead, team, status, s, d, budget, spent, tone], i) => ({
  id: `p${i + 1}`,
  name,
  about,
  kind,
  lead,
  team: [lead, ...team.filter((x) => x !== lead)],
  status,
  start: day(s),
  due: day(d),
  budget,
  spent,
  tone,
  i,
  milestones: MILES[i].map(([n, o, done]) => ({ name: n, due: day(o), done: !!done })),
}));
export const project = (id) => PROJECTS.find((p) => p.id === id);

// tasks: [project index, title, status, pri, due offset, hours estimated]
const T = [
  [0, 'Write the cover story', 'doing', 'high', 3, 6],
  [0, 'Pick the 60 hero products', 'done', 'medium', -20, 4],
  [0, 'Book the printer', 'todo', 'medium', 12, 1],
  [0, 'Lay out pages 1 to 24', 'doing', 'high', 8, 16],
  [0, 'Lay out pages 25 to 48', 'todo', 'medium', 16, 16],
  [0, 'Proofread every price', 'todo', 'urgent', 20, 5],
  [0, 'Web pages for each spread', 'todo', 'low', 28, 12],
  [0, 'Retouch the shoot', 'review', 'medium', 1, 10],
  [1, 'Address search on the delivery step', 'review', 'high', 0, 8],
  [1, 'Saved cards for signed-in customers', 'doing', 'urgent', 2, 14],
  [1, 'Apple Pay and Google Pay buttons', 'done', 'high', -6, 10],
  [1, 'Error messages in plain words', 'doing', 'medium', 4, 4],
  [1, 'Load test at sale-day traffic', 'todo', 'urgent', 6, 6],
  [1, 'Turn on for 5% of visitors', 'todo', 'high', 5, 2],
  [1, 'Fix the coupon field on phones', 'todo', 'high', -2, 3],
  [1, 'Track drop-off at each step', 'review', 'medium', 3, 5],
  [2, 'Order the new racking', 'done', 'high', -20, 2],
  [2, 'Plan the move weekend', 'doing', 'high', 6, 6],
  [2, 'Label every shelf', 'todo', 'medium', 14, 8],
  [2, 'Move slow stock first', 'todo', 'medium', 20, 20],
  [2, 'Set up the packing benches', 'todo', 'low', 26, 10],
  [2, 'Courier collections from the new site', 'doing', 'medium', 9, 3],
  [3, 'Points shown in the basket', 'doing', 'urgent', -3, 6],
  [3, 'Tier emails', 'review', 'high', -1, 5],
  [3, 'Birthday gift rules', 'todo', 'medium', 4, 3],
  [3, 'Points page in the account', 'doing', 'high', -4, 8],
  [3, 'Terms of the programme', 'todo', 'high', 2, 4],
  [3, 'Points engine', 'done', 'urgent', -20, 30],
  [4, 'Return reasons list', 'done', 'medium', -10, 2],
  [4, 'Label printing with the courier', 'doing', 'high', 9, 12],
  [4, 'Refund tracking page', 'todo', 'medium', 18, 8],
  [4, 'Emails at each step', 'todo', 'low', 22, 6],
  [4, 'Exchange for another size', 'todo', 'medium', 24, 10],
  [5, 'Draft trade prices', 'done', 'medium', -25, 4],
  [5, 'Order form for shops', 'todo', 'low', 30, 12],
  [5, 'Minimum order rules', 'todo', 'low', 34, 2],
  [6, 'Build the photo set', 'done', 'high', -10, 6],
  [6, 'Shoot kitchen and bath', 'doing', 'high', 3, 12],
  [6, 'Shoot home and lighting', 'todo', 'medium', 10, 12],
  [6, 'Upload and replace old photos', 'todo', 'medium', 18, 6],
  [7, 'Rewrite returns answers', 'review', 'high', -2, 5],
  [7, 'Rewrite delivery answers', 'doing', 'urgent', 1, 5],
  [7, 'Rewrite payment answers', 'todo', 'high', 4, 4],
  [7, 'Search terms for each answer', 'todo', 'medium', 6, 3],
  [8, 'Sale prices in the shop', 'done', 'high', -100, 3],
  [8, 'Banner and email artwork', 'done', 'medium', -96, 6],
  [8, 'Sale results write-up', 'done', 'low', -60, 2],
  [9, 'Scanning screen', 'doing', 'high', 7, 10],
  [9, 'Count by shelf', 'todo', 'medium', 18, 12],
  [9, 'Sync counts to the stock list', 'todo', 'high', 30, 14],
  [9, 'Trial with two pickers', 'todo', 'low', 50, 4],
];
const SUBS = [
  ['Draft', 'Check with the team', 'Final version'],
  ['Brief written', 'Done on a phone', 'Done on a laptop', 'Checked by someone else'],
  ['Agree the plan', 'Book the time'],
];
const LABELS = ['Design', 'Copy', 'Build', 'Photos', 'Ops', 'Legal'];
const LABEL_OF = {
  Marketing: ['Copy', 'Design', 'Photos'],
  Website: ['Build', 'Design'],
  Operations: ['Ops'],
  Growth: ['Build', 'Copy', 'Legal'],
  Sales: ['Copy'],
  Support: ['Copy'],
};

export const TASKS = T.map(([pi, title, status, pri, due, est], n) => {
  const p = PROJECTS[pi];
  const subs = SUBS[n % 3].map((t, k) => ({ t, done: status === 'done' || (status !== 'todo' && k < SUBS[n % 3].length - 1 - (n % 2)) }));
  return {
    id: `T-${140 + n}`,
    title,
    project: p.id,
    who: p.team[n % p.team.length],
    status,
    pri,
    due: day(due),
    est,
    logged: status === 'done' ? est : status === 'todo' ? 0 : Math.round(est * (0.3 + (n % 5) * 0.12)),
    subs,
    labels: [LABEL_OF[p.kind][n % LABEL_OF[p.kind].length]],
    comments: (n * 7) % 5,
    files: (n * 3) % 4,
  };
});
export { LABELS };
export const task = (id) => TASKS.find((t) => t.id === id);
export const tasksOf = (p) => TASKS.filter((t) => t.project === p.id);

/* ---------- Figures ---------- */
export const progress = (p) => {
  const ts = tasksOf(p);
  if (p.status === 'Done') return 100;
  return ts.length ? Math.round((ts.filter((t) => t.status === 'done').length / ts.length) * 100) : 0;
};
/** Whether a task is past its due date and not done */
export const isLate = (t) => t.status !== 'done' && t.due < TODAY;
/** Whole days from the sample “today” to a date (negative once it has passed) */
export const daysLeft = (d) => Math.round((d - TODAY) / 86400000);

/* ---------- Small read-outs ---------- */
const pill = (tone, text, dot = true) => html`<span class="badge ${dot ? 'badge-dot ' : ''}rounded-pill badge-soft-${tone}">${text}</span>`;
export const healthTag = (s) => pill(HEALTH_TONE[s], s);
export const taskTag = (s) => pill(STATUS_TONE[s], STATUS_NAME[s]);
export const priTag = (p) => html`<span class="pri pri-${p}">${icon('flag')}${PRI_NAME[p]}</span>`;
/** The badge tone for each task priority, for pages that draw their own badges */
export const PRI_TONE_OF = PRI_TONE;
// chart colours for the priorities, most pressing the warmest
export const PRI_COLOR = { urgent: '--bad', high: '--warn', medium: '--info', low: '--ch-5' };

/** "Due in 3 days", "Due today", "2 days late", or "Done" */
export function dueText(t) {
  if (t.status === 'done') return 'Done';
  const n = daysLeft(t.due);
  if (n < 0) return `${plural(-n, 'day')} late`;
  if (n === 0) return 'Due today';
  if (n === 1) return 'Due tomorrow';
  if (n < 7) return `Due in ${n} days`;
  return `Due ${when(t.due)}`;
}

/** A row of overlapping faces for a list of people ids, with "+n" past max */
export const faces = (ids, face, max = 4) =>
  html`<span class="avs"
    >${ids.slice(0, max).map((id) => face(person(id), 'av-xs'))}${
      ids.length > max ? html`<span class="av av-xs av-more" aria-hidden="true">+${ids.length - max}</span>` : ''
    }</span
  >`;

/** The names of the people with these ids, joined with commas */
export const teamNames = (ids) => ids.map((id) => person(id).name).join(', ');
/** Each person’s open tasks, as [{ m: person, open: [tasks] }], leaving out people with none */
export const workload = () =>
  TEAM.map((m) => ({
    m,
    open: TASKS.filter((t) => t.who === m.id && t.status !== 'done'),
  })).filter((x) => x.open.length);
