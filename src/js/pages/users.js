/**
 * Users: the team as a table (role changes in place) or cards, filtered by status chips, search, role and
 * team. Invitations (several addresses at once, with a role), suspending, restoring and removing people,
 * each with Undo and a line in the audit log. Seats, roles in use and sign-in safety below.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-users i-circle-dot i-mail-plus i-shield-alert i-user-round i-key-round i-ban i-rotate-ccw
 * i-user-minus i-shield-check i-shield i-send i-pencil i-chevron-right
 */
import { TEAM, ROLES, role, face, STATUS_LABEL, ME } from '../apps/team.js';
import { csv, download, plural } from '../apps/shop.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, viz: V, shapes, initTips } = window.Ombri;
const { $, $$, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const SEATS = 15;
const ST_TONE = { online: 'positive', away: 'caution', busy: 'critical', offline: 'neutral', invited: 'note', suspended: 'critical' };
const state = { chip: 'all', q: '', role: '', team: '', view: localStorage.getItem('ombri.users.view') || 'table' };
const log = [
  ['09:12', 'Alex Morgan changed Leo Kim to Admin', 'shield'],
  ['08:40', 'Kenji Sato turned on two-step sign-in', 'shield-check'],
  ['Fri', 'Alex Morgan invited Omar Farouk as Read only', 'mail-plus'],
  ['Dec 16', 'Mia Reyes suspended Isla Brennan', 'ban'],
  ['Dec 12', 'Sara Patel reset her password', 'key-round'],
];
const seatsUsed = () => TEAM.filter((p) => p.status !== 'suspended').length;

/* ---------- Choices ---------- */
ROLES.forEach((r) => $('#usRole').append(new Option(r.name, r.id)));
[...new Set(TEAM.map((p) => p.team))].sort().forEach((t) => $('#usTeam').append(new Option(t, t)));
render(
  $('#usInvRoles'),
  html`${ROLES.filter((r) => r.id !== 'owner').map(
    (r, i) =>
      html`<div class="tile">
        <input
          class="form-check-input"
          type="radio"
          name="invRole"
          id="usIr${i}"
          value="${r.id}"
          ${r.id === 'support' ? dom.raw('checked') : ''}
        /><label for="usIr${i}"
          ><span class="tile-t"><b>${r.name}</b><small>${r.about}</small></span></label
        >
      </div>`,
  )}`,
);

/* ---------- Stats ---------- */
function drawStats() {
  stats($('#usStats'), [
    {
      label: 'Team members',
      value: String(TEAM.filter((p) => p.status !== 'invited').length),
      change: '+2',
      icon: 'users',
      spark: [8, 8, 9, 10, 10, 11, 11, 12, 12, 13],
      note: `${seatsUsed()} of ${SEATS} seats used`,
    },
    {
      label: 'Online now',
      value: String(TEAM.filter((p) => p.status === 'online').length),
      change: '+1',
      icon: 'circle-dot',
      spark: [3, 5, 4, 6, 5, 7, 6, 5, 6, 6],
      sparkType: 'bar',
      note: 'Across 4 places',
    },
    {
      label: 'Invitations waiting',
      value: String(TEAM.filter((p) => p.status === 'invited').length),
      change: '0',
      trend: 'flat',
      icon: 'mail-plus',
      spark: [1, 2, 1, 1, 2, 1, 1, 1, 1, 1],
      note: 'Expire after 7 days',
    },
    {
      label: 'Without two-step sign-in',
      value: String(TEAM.filter((p) => !p.twoStep && p.status !== 'invited').length),
      change: '−1',
      trend: 'down',
      good: true,
      icon: 'shield-alert',
      spark: [6, 6, 5, 5, 4, 4, 4, 3, 3, 3],
      note: 'Ask them to turn it on',
    },
  ]);
}

/* ---------- Table ---------- */
const statusTag = (p) => html`<span class="badge badge-dot rounded-pill badge-soft-${ST_TONE[p.status]}">${STATUS_LABEL[p.status]}</span>`;
const grid = table($('#usTable'), {
  label: 'Team',
  rows: [],
  pageSizes: [10, 20],
  select: true,
  columnsMenu: true,
  columns: [
    {
      key: 'name',
      label: 'Person',
      sort: true,
      toggle: false,
      cell: (p) =>
        html`<span class="dt-who"
          >${face(p, 'av-sm', true)}<span
            ><b
              ><a class="us-link" href="${p === ME ? 'profile.html' : `user.html?id=${p.id}`}">${p.name}</a>${
                p === ME ? html` <span class="us-you">You</span>` : ''
              }</b
            ><small>${p.email}</small></span
          ></span
        >`,
    },
    {
      key: 'role',
      label: 'Role',
      sort: true,
      sortValue: (p) => ROLES.indexOf(role(p.role)),
      edit: 'select',
      options: ROLES.filter((r) => r.id !== 'owner').map((r) => r.name),
      cell: (p) => role(p.role).name,
    },
    { key: 'team', label: 'Team', sort: true, hide: 'md' },
    { key: 'place', label: 'Works from', sort: true, hidden: true },
    {
      key: 'twoStep',
      label: 'Two-step',
      sort: true,
      hide: 'md',
      cell: (p) =>
        p.twoStep
          ? html`<span class="us-2fa on">${icon('shield-check')}On</span>`
          : html`<span class="us-2fa">${icon('shield-alert')}Off</span>`,
    },
    { key: 'last', label: 'Last active', sort: true, hide: 'sm' },
    { key: 'status', label: 'Status', sort: true, cell: statusTag },
  ],
  onEdit: (p, key, value, before) => {
    if (p === ME) {
      toast('The owner’s role can’t change. Hand over ownership in Settings first.');
      return;
    }
    const was = p.role;
    const r = ROLES.find((x) => x.name === value);
    p.role = r.id;
    log.unshift(['Now', `Alex Morgan changed ${p.name} to ${r.name}`, 'shield']);
    paint();
    toast(`${p.name} is now ${r.name}`, {
      undo: () => {
        p.role = was;
        log.shift();
        paint();
      },
    });
    void before;
  },
  bulk: [
    { id: 'suspend', label: 'Suspend', icon: 'ban' },
    { id: 'restore', label: 'Restore', icon: 'rotate-ccw' },
    { id: 'remind', label: 'Ask to turn on two-step', icon: 'shield-check' },
  ],
  onBulk: (id, rows) => {
    rows = rows.filter((p) => p !== ME);
    if (id === 'remind') {
      const off = rows.filter((p) => !p.twoStep);
      toast(off.length ? `Reminder sent to ${plural(off.length, 'person', 'people')}` : 'They all use two-step sign-in already');
      return;
    }
    setStatus(rows, id === 'suspend' ? 'suspended' : 'offline');
  },
  actions: (p) =>
    p === ME
      ? [{ id: 'profile', label: 'Your profile', icon: 'user-round' }]
      : [
          { id: 'profile', label: 'Details and access', icon: 'user-round' },
          { id: 'reset', label: 'Send a password reset', icon: 'key-round' },
          p.status === 'suspended'
            ? { id: 'restore', label: 'Restore access', icon: 'rotate-ccw' }
            : { id: 'suspend', label: 'Suspend', icon: 'ban' },
          { id: 'remove', label: 'Remove from the team', icon: 'user-minus', danger: true },
        ],
  onAction: (id, p) => act(id, p),
});

function act(id, p) {
  if (id === 'profile') {
    if (p === ME) window.location.href = 'profile.html';
    else openPerson(p);
  } else if (id === 'reset') toast(`Password reset link sent to ${p.email}`);
  else if (id === 'suspend') setStatus([p], 'suspended');
  else if (id === 'restore') setStatus([p], 'offline');
  else if (id === 'remove') askRemove(p);
}
function setStatus(rows, to) {
  if (!rows.length) return;
  const was = rows.map((p) => p.status);
  rows.forEach((p) => (p.status = to));
  log.unshift([
    'Now',
    `Alex Morgan ${to === 'suspended' ? 'suspended' : 'restored'} ${rows.map((p) => p.first).join(', ')}`,
    to === 'suspended' ? 'ban' : 'rotate-ccw',
  ]);
  paint();
  toast(`${rows.length === 1 ? rows[0].name : plural(rows.length, 'person', 'people')} ${to === 'suspended' ? 'suspended' : 'restored'}`, {
    undo: () => {
      rows.forEach((p, i) => (p.status = was[i]));
      log.shift();
      paint();
    },
  });
}

/* ---------- Remove ---------- */
let leaving = null;
function askRemove(p) {
  leaving = p;
  $('#usRemoveH').textContent = `Remove ${p.name} from the team?`;
  $('#usHandTo').replaceChildren(
    ...TEAM.filter((x) => x !== p && x.status !== 'invited' && x.status !== 'suspended').map((x) => new Option(x.name, x.id)),
  );
  Modal.getOrCreateInstance($('#usRemove')).show();
}
$('#usRemoveGo').addEventListener('click', () => {
  const p = leaving;
  const i = TEAM.indexOf(p);
  TEAM.splice(i, 1);
  log.unshift(['Now', `Alex Morgan removed ${p.name}`, 'user-minus']);
  Modal.getOrCreateInstance($('#usRemove')).hide();
  paint();
  toast(`${p.name} removed. Their tasks went to ${$('#usHandTo').selectedOptions[0].text}.`, {
    undo: () => {
      TEAM.splice(i, 0, p);
      log.shift();
      paint();
    },
  });
});

/* ---------- Cards ---------- */
const card = (p) =>
  html`<li class="us-card">
    ${face(p, 'av-xl', true)}
    <b>${p.name}</b>
    <small>${role(p.role).name} · ${p.team}</small>
    ${statusTag(p)}
    <dl class="us-card-kv">
      <div>
        <dt>Works from</dt>
        <dd>${p.place}</dd>
      </div>
      <div>
        <dt>Last active</dt>
        <dd>${p.last}</dd>
      </div>
    </dl>
    <div class="us-card-f">
      <button type="button" class="btn btn-light btn-sm" data-person="${p.id}">${icon('user-round')}<span>Details</span></button>
      <a class="btn btn-light btn-sm" href="email.html?to=${encodeURIComponent(p.email)}">${icon('mail-plus')}<span>Email</span></a>
    </div>
  </li>`;

/* ---------- One person: details, safety, devices and activity in a side panel ---------- */
const DEVICES = [
  ['laptop', 'Chrome on a Mac', 'Leeds, UK'],
  ['smartphone', 'Safari on an iPhone', 'Leeds, UK'],
  ['monitor', 'Edge on Windows', 'Rotterdam, NL'],
];
const devs = new Map();
let current = null;
function devicesOf(p) {
  if (!devs.has(p.id)) {
    const n = ['invited', 'suspended'].includes(p.status) ? 0 : 1 + (p.i % 3);
    devs.set(
      p.id,
      DEVICES.slice(0, n).map(([ic, what, where], i) => ({ ic, what, where: i ? where : p.place, when: i ? `${i + 1} days ago` : p.last })),
    );
  }
  return devs.get(p.id);
}
function drawPerson() {
  const p = current;
  render($('#upFace'), face(p, 'av-lg', true));
  render($('#upName'), p.name);
  render($('#upSub'), `${role(p.role).name} · ${STATUS_LABEL[p.status]}${p.status === 'online' ? '' : `, ${p.last.toLowerCase()}`}`);
  $('#upMail').href = `email.html?to=${encodeURIComponent(p.email)}`;
  $('#upChat').href = `chat.html#${p.first.toLowerCase()}`;
  $('#upPage').href = p === ME ? 'profile.html' : `user.html?id=${p.id}`;
  render($('#upRole'), html`${ROLES.map((r) => html`<option value="${r.id}">${r.name}</option>`)}`);
  $('#upRole').value = p.role;
  $('#upRole').disabled = p === ME;
  render($('#upRoleNote'), p === ME ? 'The owner’s role changes only by handing over ownership in Settings.' : role(p.role).about || '');
  const teams = [...new Set(TEAM.map((x) => x.team))].sort();
  render($('#upTeam'), html`${teams.map((t) => html`<option>${t}</option>`)}`);
  $('#upTeam').value = p.team;
  $('#upPlace').value = p.place;
  render(
    $('#upSafe'),
    html`<li>
        <span class="us-safe-i ${p.twoStep ? 'is-on' : 'is-off'}">${icon(p.twoStep ? 'shield-check' : 'shield-alert')}</span>
        <span
          ><b>${p.twoStep ? 'Two-step sign-in is on' : 'Password only'}</b
          ><small>${p.twoStep ? 'Codes from an authenticator app' : 'Anyone with the password can sign in'}</small></span
        >
        ${p.twoStep || p === ME ? '' : html`<button type="button" class="btn btn-light btn-sm" data-up="remind">Ask to turn on</button>`}
      </li>
      <li>
        <span class="us-safe-i">${icon('key-round')}</span>
        <span><b>Password</b><small>Changed ${p.i % 2 ? '3 months ago' : 'last month'}</small></span>
        ${p === ME ? '' : html`<button type="button" class="btn btn-light btn-sm" data-up="reset">Send a reset link</button>`}
      </li>`,
  );
  const list = devicesOf(p);
  render(
    $('#upDevs'),
    list.length
      ? html`${list.map(
          (d, i) =>
            html`<li>
              <span class="us-safe-i">${icon(d.ic)}</span>
              <span><b>${d.what}</b><small>${d.where} · ${d.when}</small></span>
              <button type="button" class="btn btn-light btn-sm" data-up="out" data-i="${i}">Sign out</button>
            </li>`,
        )}`
      : html`<li class="us-devs-none">Not signed in anywhere.</li>`,
  );
  const mine = log.filter(([, what]) => what.includes(p.name) || what.includes(p.first)).slice(0, 5);
  render(
    $('#upLog'),
    mine.length
      ? html`${mine.map(
          ([t, what, ic]) =>
            html`<li>
              <span class="tl-t">${t}</span><span class="tl-d" aria-hidden="true"></span><span><b>${icon(ic)} ${what}</b></span>
            </li>`,
        )}`
      : html`<li>
          <span class="tl-t">${p.last}</span><span class="tl-d" aria-hidden="true"></span><span><b>Last active</b></span>
        </li>`,
  );
  render(
    $('#upDanger'),
    p === ME
      ? ''
      : html`${
            p.status === 'suspended'
              ? html`<button type="button" class="btn btn-neutral btn-sm" data-up="restore">${icon('rotate-ccw')}Restore access</button>`
              : html`<button type="button" class="btn btn-neutral btn-sm" data-up="suspend">${icon('ban')}Suspend</button>`
          }
          <button type="button" class="btn btn-outline-critical btn-sm" data-up="remove">
            ${icon('user-minus')}Remove from the team
          </button>`,
  );
  shapes.apply($('#usPerson'));
}
function openPerson(p) {
  current = p;
  drawPerson();
  window.bootstrap.Offcanvas.getOrCreateInstance($('#usPerson')).show();
}
$('#usPerson').addEventListener('shown.bs.offcanvas', () => shapes.apply($('#usPerson')));
$('#upForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const p = current;
  const before = { role: p.role, team: p.team, place: p.place };
  const next = { role: p === ME ? p.role : $('#upRole').value, team: $('#upTeam').value, place: $('#upPlace').value.trim() || p.place };
  if (next.role === before.role && next.team === before.team && next.place === before.place) {
    toast('Nothing to save');
    return;
  }
  Object.assign(p, next);
  if (next.role !== before.role) log.unshift(['Now', `Alex Morgan changed ${p.name} to ${role(next.role).name}`, 'shield']);
  paint();
  drawPerson();
  toast(`${p.name} saved`, {
    undo: () => {
      Object.assign(p, before);
      if (next.role !== before.role) log.shift();
      paint();
      drawPerson();
    },
  });
});
$('#usPerson').addEventListener('click', (e) => {
  const b = e.target.closest('[data-up]');
  if (!b) return;
  const p = current;
  const what = b.dataset.up;
  if (what === 'remind') toast(`Reminder sent to ${p.email}`);
  else if (what === 'reset') toast(`Password reset link sent to ${p.email}`);
  else if (what === 'out') {
    const list = devicesOf(p);
    const i = Number(b.dataset.i);
    const [gone] = list.splice(i, 1);
    drawPerson();
    toast(`${p.first} signed out of ${gone.what}`, {
      undo: () => {
        list.splice(i, 0, gone);
        drawPerson();
      },
    });
  } else if (what === 'suspend' || what === 'restore') {
    setStatus([p], what === 'suspend' ? 'suspended' : 'offline');
    drawPerson();
  } else if (what === 'remove') {
    window.bootstrap.Offcanvas.getOrCreateInstance($('#usPerson')).hide();
    askRemove(p);
  }
});
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-person]');
  if (b) openPerson(TEAM.find((x) => x.id === b.dataset.person));
});

/* ---------- Side cards ---------- */
function side() {
  const used = seatsUsed();
  render(
    $('#usSeat'),
    html`<div class="prog-row mt-3">
      <span>Seats used</span><span class="tn">${used} of ${SEATS}</span>
      <div
        class="progress progress-sm"
        role="progressbar"
        aria-label="Seats used"
        aria-valuenow="${used}"
        aria-valuemin="0"
        aria-valuemax="${SEATS}"
      >
        <div class="progress-bar w-var ${used / SEATS > 0.85 ? 'bg-caution' : ''}" data-var-w="${Math.round((used / SEATS) * 100)}%"></div>
      </div>
    </div>`,
  );
  render(
    $('#usRoles'),
    html`${ROLES.map((r) => {
      const who = TEAM.filter((p) => p.role === r.id);
      return html`<li>
        <span class="us-stack">${who.slice(0, 3).map((p) => face(p, 'av-xs'))}</span>
        <span class="mini-t"><b>${r.name}</b><small>${plural(who.length, 'person', 'people')}</small></span>
        <a class="btn btn-light btn-icon btn-sm" href="roles.html#role-${r.id}" aria-label="See what ${r.name} can do"
          >${icon('chevron-right')}</a
        >
      </li>`;
    })}`,
  );
  const active = TEAM.filter((p) => p.status !== 'invited');
  const on = active.filter((p) => p.twoStep).length;
  V.donut($('#usSafe'), {
    label: 'Two-step sign-in across the team',
    legend: $('#usSafeL'),
    center: { value: `${Math.round((on / active.length) * 100)}%`, label: 'protected' },
    items: [
      { name: 'Two-step on', value: on, color: '--good' },
      { name: 'Password only', value: active.length - on, color: '--warn' },
    ],
  });
  render(
    $('#usLog'),
    html`${log.slice(0, 6).map(
      ([t, what, ic], i) =>
        html`<li class="${i === 0 ? 'now' : ''}">
          <span class="tl-t">${t}</span><span class="tl-d" aria-hidden="true"></span><span><b>${icon(ic)} ${what}</b></span>
        </li>`,
    )}`,
  );
  shapes.apply($('#usRoles'));
}

/* ---------- Paint ---------- */
const CHIPS = [
  ['all', 'Everyone', () => true],
  ['active', 'Active', (p) => !['invited', 'suspended'].includes(p.status)],
  ['online', 'Online now', (p) => p.status === 'online'],
  ['invited', 'Invited', (p) => p.status === 'invited'],
  ['suspended', 'Suspended', (p) => p.status === 'suspended'],
  ['nofa', 'No two-step', (p) => !p.twoStep && p.status !== 'invited'],
];
function paint() {
  const q = fold(state.q.trim());
  const pool = TEAM.filter(
    (p) =>
      (!q || fold(`${p.name} ${p.email}`).includes(q)) && (!state.role || p.role === state.role) && (!state.team || p.team === state.team),
  );
  const list = pool.filter(CHIPS.find(([k]) => k === state.chip)[2]);
  render(
    $('#usChips'),
    html`${CHIPS.map(([k, label, test]) => html`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">${label}<small>${pool.filter(test).length}</small></button>`)}`,
  );
  $('#usCount').textContent = plural(list.length, 'person', 'people');
  grid.setRows(list);
  $('#usTable').hidden = state.view !== 'table';
  $('#usCards').hidden = state.view !== 'cards';
  if (state.view === 'cards') {
    render($('#usCards'), html`${list.map(card)}`);
    shapes.apply($('#usCards'));
  }
  $$('.view-sw [data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
  drawStats();
  side();
}

/* ---------- Wiring ---------- */
let typing;
$('#usQ').addEventListener('input', (e) => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
$('#usTools').addEventListener('change', (e) => {
  if (e.target.id === 'usRole') state.role = e.target.value;
  else if (e.target.id === 'usTeam') state.team = e.target.value;
  else return;
  paint();
});
$('#usChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-chip]');
  if (!b) return;
  state.chip = b.dataset.chip;
  paint();
  $(`#usChips [data-chip="${state.chip}"]`).focus();
});
$('.view-sw').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (!b) return;
  state.view = b.dataset.view;
  localStorage.setItem('ombri.users.view', state.view);
  paint();
});

/* ---------- Invite ---------- */
const emails = () => ($('#usInviteForm').elements.namedItem('emails').value || '').split(',').filter(Boolean);
function seatSay() {
  const n = emails().length;
  const left = SEATS - seatsUsed();
  $('#usInvSeats').textContent = n > left ? `Only ${left} seats left: add seats first` : `${left - n} seats left after this`;
}
$('#usInviteForm').addEventListener('change', seatSay);
$('#usInvite').addEventListener('show.bs.modal', seatSay);
$('#usInviteForm').addEventListener('ombri:valid', () => {
  const list = emails();
  const bad = list.filter((m) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m));
  if (bad.length) {
    toast(`${bad[0]} doesn’t look like an email address`);
    $('#usInvIn').focus();
    return;
  }
  const r = role($('input[name="invRole"]:checked').value);
  list.forEach((m, k) => {
    const name = m
      .split('@')[0]
      .replace(/[._-]+/g, ' ')
      .replace(/\b\w/g, (x) => x.toUpperCase());
    TEAM.push({
      id: `n${Date.now()}${k}`,
      name,
      first: name.split(' ')[0],
      email: m,
      role: r.id,
      team: 'New',
      place: 'Not set',
      status: 'invited',
      last: 'Never',
      joined: new Date(),
      twoStep: false,
      i: TEAM.length + k,
    });
  });
  log.unshift(['Now', `Alex Morgan invited ${plural(list.length, 'person', 'people')} as ${r.name}`, 'mail-plus']);
  Modal.getOrCreateInstance($('#usInvite')).hide();
  $('#usInviteForm').reset();
  state.chip = 'invited';
  paint();
  toast(`${plural(list.length, 'invitation')} sent as ${r.name}. Nothing leaves this sample page.`);
});

$('#usLogCsv').addEventListener('click', () => {
  download(
    'northwind-audit-log.csv',
    csv(log, [
      ['When', (l) => l[0]],
      ['What', (l) => l[1]],
    ]),
  );
  toast('Audit log saved as northwind-audit-log.csv');
});

paint();
initTips($('.view-sw'));
