/**
 * Tickets: the support inbox. Saved views (open, mine, unassigned, urgent, waiting, on hold, solved) and
 * groups pick the tickets, each with a live count; search, priority and channel narrow them. The table shows
 * priority, status, the first-reply clock and the agent. Bulk actions assign to me, raise priority or solve,
 * with Undo. A form opens a ticket. Below: tickets by channel, busy hours and the latest ratings.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-inbox i-timer i-gauge i-smile i-user-round-check i-flag i-circle-check i-eye i-life-buoy
 * i-user i-users i-zap i-clock i-pause i-folder i-star
 */
import { CUSTOMERS, avatar, plural } from '../apps/shop.js';
import { ME, person, face } from '../apps/team.js';
import {
  NOW,
  TICKETS,
  AGENTS,
  GROUPS,
  PRIS,
  PRI_NAME,
  CHANNELS,
  slaLeft,
  since,
  statusTag,
  priTag,
  slaTag,
  channelIcon,
} from '../apps/desk.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, viz: V, data: D, shapes } = window.Ombri;
const { $, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const live = (t) => t.status !== 'solved';
const VIEWS = [
  ['open', 'Open', 'inbox', (t) => live(t)],
  ['mine', 'Mine', 'user', (t) => live(t) && t.who === ME.id],
  ['none', 'Nobody yet', 'users', (t) => live(t) && !t.who],
  ['urgent', 'Urgent', 'zap', (t) => live(t) && (t.pri === 'urgent' || (slaLeft(t) ?? 1) < 0)],
  ['pending', 'Waiting on customer', 'clock', (t) => t.status === 'pending'],
  ['hold', 'On hold', 'pause', (t) => t.status === 'hold'],
  ['solved', 'Solved', 'circle-check', (t) => t.status === 'solved'],
];
const state = { view: 'open', group: '', q: '', pri: '', chan: '' };

/* ---------- Stats ---------- */
function drawStats() {
  const open = TICKETS.filter(live);
  const rated = TICKETS.filter((t) => t.csat);
  stats($('#tkStats'), [
    {
      label: 'Open tickets',
      value: String(open.length),
      change: '-3',
      trend: 'down',
      icon: 'inbox',
      spark: [22, 20, 21, 19, 18, 18, 17, 16, 15, open.length],
      note: `${open.filter((t) => !t.who).length} with nobody yet`,
    },
    {
      label: 'First reply',
      value: '72 min',
      change: '-18 min',
      trend: 'down',
      icon: 'timer',
      spark: [140, 128, 120, 110, 104, 96, 90, 84, 78, 72],
      note: 'Median this week',
    },
    {
      label: 'Past the reply clock',
      value: String(open.filter((t) => (slaLeft(t) ?? 1) < 0).length),
      change: '+1',
      trend: 'up',
      good: false,
      icon: 'gauge',
      spark: [1, 0, 2, 1, 1, 0, 1, 2, 1, 2],
      sparkType: 'bar',
      note: 'Waiting for a first reply',
    },
    {
      label: 'Satisfaction',
      value: `${Math.round((rated.filter((t) => t.csat >= 4).length / Math.max(1, rated.length)) * 100)}%`,
      change: '+3 pts',
      icon: 'smile',
      spark: [82, 84, 83, 86, 85, 87, 88, 86, 89, 90],
      note: `${rated.length} ratings this week`,
    },
  ]);
}

/* ---------- Views and groups ---------- */
function drawViews() {
  render(
    $('#tkViews'),
    html`${VIEWS.map(
      ([id, name, ic, test]) =>
        html`<li>
          <button type="button" class="tk-view" data-view="${id}" aria-pressed="${String(state.view === id && !state.group)}">
            ${icon(ic)}<span>${name}</span><small>${TICKETS.filter(test).length}</small>
          </button>
        </li>`,
    )}`,
  );
  render(
    $('#tkGroups'),
    html`${GROUPS.map(
      (g) =>
        html`<li>
          <button type="button" class="tk-view" data-group="${g}" aria-pressed="${String(state.group === g)}">
            ${icon('folder')}<span>${g}</span><small>${TICKETS.filter((t) => live(t) && t.group === g).length}</small>
          </button>
        </li>`,
    )}`,
  );
}
$('.tk-views').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view], [data-group]');
  if (!b) return;
  if (b.dataset.view) {
    state.view = b.dataset.view;
    state.group = '';
  } else {
    state.view = 'open';
    state.group = b.dataset.group;
  }
  paint();
  $(b.dataset.view ? `[data-view="${b.dataset.view}"]` : `[data-group="${b.dataset.group}"]`, $('.tk-views')).focus();
});

/* ---------- Filters ---------- */
PRIS.forEach(([id, name]) => $('#tkPri').append(new Option(name, id)));
Object.entries(CHANNELS).forEach(([id, [, name]]) => $('#tkChan').append(new Option(name, id)));
function shown() {
  const test = VIEWS.find((v) => v[0] === state.view)[3];
  const q = fold(state.q.trim());
  return TICKETS.filter((t) => {
    if (!test(t)) return false;
    if (state.group && t.group !== state.group) return false;
    if (state.pri && t.pri !== state.pri) return false;
    if (state.chan && t.channel !== state.chan) return false;
    return !q || fold([t.subject, t.customer.name, t.no, t.id, ...t.tags].join(' ')).includes(q);
  });
}

/* ---------- Table ---------- */
const PRI_ORDER = PRIS.map(([id]) => id);
const grid = table($('#tkTable'), {
  label: 'Tickets',
  rows: [],
  pageSizes: [10, 25],
  select: true,
  columnsMenu: true,
  density: true,
  export: { file: 'northwind-tickets', title: 'Northwind tickets' },
  columns: [
    {
      key: 'subject',
      label: 'Ticket',
      sort: true,
      toggle: false,
      sortValue: (t) => t.subject,
      cell: (t) =>
        html`<span class="rec tk-rec"
          >${avatar(t.customer, 'av-sm')}<span
            ><a href="ticket.html?id=${t.id}">${t.subject}</a><small>${channelIcon(t.channel)}${t.customer.name} · ${t.no}</small></span
          ></span
        >`,
      csv: (t) => `${t.no} ${t.subject}`,
    },
    {
      key: 'pri',
      label: 'Priority',
      sort: true,
      sortValue: (t) => PRI_ORDER.indexOf(t.pri),
      cell: (t) => priTag(t.pri),
      csv: (t) => PRI_NAME[t.pri],
    },
    { key: 'status', label: 'Status', sort: true, hide: 'sm', cell: (t) => statusTag(t.status), csv: (t) => t.status },
    {
      key: 'sla',
      label: 'Reply due',
      sort: true,
      hide: 'md',
      sortValue: (t) => slaLeft(t) ?? 99999,
      cell: (t) => slaTag(t) || html`<span class="tk-done">Replied</span>`,
      csv: (t) => slaLeft(t) ?? '',
    },
    {
      key: 'who',
      label: 'Agent',
      sort: true,
      hide: 'md',
      sortValue: (t) => (t.who ? person(t.who).name : 'zz'),
      cell: (t) =>
        t.who
          ? html`<span class="dt-who">${face(person(t.who), 'av-xs')}<span>${person(t.who).first}</span></span>`
          : html`<span class="tk-none">Nobody yet</span>`,
      csv: (t) => (t.who ? person(t.who).name : ''),
    },
    {
      key: 'updated',
      label: 'Updated',
      sort: true,
      hide: 'sm',
      sortValue: (t) => t.updated.getTime(),
      cell: (t) => since(t.updated),
      csv: (t) => t.updated.toISOString(),
    },
    { key: 'group', label: 'Group', hidden: true, sort: true, cell: (t) => t.group, csv: (t) => t.group },
  ],
  bulk: [
    { id: 'mine', label: 'Assign to me', icon: 'user-round-check' },
    { id: 'urgent', label: 'Make urgent', icon: 'flag' },
    { id: 'solve', label: 'Solve', icon: 'circle-check' },
  ],
  onBulk: (id, rows) => {
    const was = rows.map((t) => [t, { who: t.who, pri: t.pri, status: t.status }]);
    rows.forEach((t) => {
      if (id === 'mine') t.who = ME.id;
      else if (id === 'urgent') t.pri = 'urgent';
      else t.status = 'solved';
    });
    paint();
    const say = { mine: 'assigned to you', urgent: 'made urgent', solve: 'solved' }[id];
    toast(`${plural(rows.length, 'ticket')} ${say}`, {
      undo: () => {
        was.forEach(([t, w]) => Object.assign(t, w));
        paint();
      },
    });
  },
  actions: () => [{ id: 'open', label: 'Open', icon: 'eye' }],
  onAction: (id, t) => {
    window.location.href = `ticket.html?id=${t.id}`;
  },
  empty: { title: 'Nothing in this view', text: 'Every ticket here has been dealt with. Try another view.' },
});

function paint() {
  const list = shown().sort((a, b) => (slaLeft(a) ?? 99999) - (slaLeft(b) ?? 99999) || b.updated - a.updated);
  drawViews();
  drawStats();
  $('#tkH').textContent = state.group || VIEWS.find((v) => v[0] === state.view)[1];
  $('#tkCount').textContent = plural(list.length, 'ticket');
  grid.setRows(list);
}

/* ---------- Tools ---------- */
let timer = 0;
$('#tkQ').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
$('#tkPri').addEventListener('change', (e) => {
  state.pri = e.target.value;
  paint();
});
$('#tkChan').addEventListener('change', (e) => {
  state.chan = e.target.value;
  paint();
});

/* ---------- New ticket ---------- */
CUSTOMERS.forEach((c) => $('#tkNewWho').append(new Option(`${c.name} (${c.email})`, c.id)));
Object.entries(CHANNELS).forEach(([id, [, name]]) => $('#tkNewChan').append(new Option(name, id)));
GROUPS.forEach((g) => $('#tkNewGroup').append(new Option(g, g)));
PRIS.forEach(([id, name]) => $('#tkNewPri').append(new Option(name, id)));
$('#tkNewPri').value = 'normal';
AGENTS.filter((a) => a.status !== 'suspended').forEach((a) => $('#tkNewAgent').append(new Option(a.name, a.id)));
$('#tkNewForm').addEventListener('ombri:valid', () => {
  const customer = CUSTOMERS.find((c) => c.id === $('#tkNewWho').value);
  const no = Math.max(...TICKETS.map((t) => Number(t.id))) + 1;
  const pri = $('#tkNewPri').value;
  const t = {
    id: String(no),
    no: `#${no}`,
    subject: $('#tkNewSubj').value.trim(),
    customer,
    order: null,
    channel: $('#tkNewChan').value,
    status: 'open',
    pri,
    who: $('#tkNewAgent').value || null,
    group: $('#tkNewGroup').value,
    created: NOW,
    updated: NOW,
    due: new Date(+NOW + { urgent: 1, high: 4, normal: 8, low: 24 }[pri] * 3600000),
    tags: [],
    csat: null,
    thread: [{ kind: 'customer', by: customer.id, at: NOW, text: $('#tkNewText').value.trim() }],
    i: TICKETS.length,
  };
  TICKETS.unshift(t);
  Modal.getInstance($('#tkNew')).hide();
  $('#tkNewForm').reset();
  $('#tkNewForm').classList.remove('was-validated');
  $('#tkNewPri').value = 'normal';
  state.view = 'open';
  state.group = '';
  paint();
  toast(`Ticket ${t.no} opened for ${customer.name}`, {
    undo: () => {
      TICKETS.splice(TICKETS.indexOf(t), 1);
      paint();
    },
  });
});

/* ---------- Charts ---------- */
const CH_COLORS = ['--ch-1', '--ch-2', '--ch-3', '--ch-4'];
V.donut($('#tkCh'), {
  label: 'Tickets this week by channel',
  legend: $('#tkChL'),
  center: { value: '186', label: 'tickets' },
  items: Object.values(CHANNELS).map(([, name], i) => ({ name, value: [82, 61, 17, 26][i], color: CH_COLORS[i] })),
});
const hourRng = D.rng(53);
const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const HOURS = Array.from({ length: 14 }, (_, h) => `${String(h + 8).padStart(2, '0')}:00`);
const curve = (h) => 2 + 6 * Math.exp(-((h - 2) ** 2) / 6) + 5 * Math.exp(-((h - 11) ** 2) / 8);
V.heatmap($('#tkHr'), {
  label: 'New tickets by day and hour',
  rows: DAYS,
  cols: HOURS,
  colEvery: 3,
  unit: ' tickets',
  color: '--ch-4',
  values: DAYS.map((_, d) => HOURS.map((__, h) => Math.round(curve(h) * (d === 0 ? 1.4 : d >= 5 ? 0.6 : 1) * (0.7 + hourRng() * 0.6)))),
});

/* ---------- Ratings ---------- */
render(
  $('#tkCs'),
  html`${TICKETS.filter((t) => t.csat)
    .slice(0, 5)
    .map(
      (t) =>
        html`<li>
          ${avatar(t.customer, 'av-sm')}
          <div>
            <b>${t.customer.name}</b>
            <small><a href="ticket.html?id=${t.id}">${t.subject}</a></small>
          </div>
          <span class="tk-rate ${t.csat >= 4 ? 'is-good' : 'is-bad'}" role="img" aria-label="Rated ${t.csat} out of 5"
            >${icon('star')}${t.csat}</span
          >
        </li>`,
    )}`,
);
shapes.apply($('#tkCs'));

paint();
