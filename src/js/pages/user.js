/**
 * User details: the team member named by ?id= (Mia Reyes when there is none), from the shared team data. Their
 * profile, contact and details on the left; tabs for an overview of the month, their role and permissions (each
 * area can differ from the role for this one person), security (two-step sign-in, devices, sign-ins) and their
 * activity. Suspend, remove, password reset and saving access work on this sample without sending anything.
 *
 * Icons used here: i-mail i-copy i-message-square i-map-pin i-users i-calendar i-clock-3 i-globe i-languages
 * i-laptop i-smartphone i-monitor i-log-out i-package i-message-circle i-check-check i-circle-check
 * i-shield i-shield-check i-shield-alert i-log-in i-user-plus i-pencil i-rotate-ccw i-truck i-ban i-key-round
 */
import { TEAM, ROLES, AREAS, person, role, ME, face, STATUS_LABEL } from '../apps/team.js';

const { dom, toast } = window.Ombri;
const { $, $$, html, render, icon, fmt } = dom;
const { Modal, Tab } = window.bootstrap;

const id = new URLSearchParams(window.location.search).get('id');
const p = person(id) || person('u2');
const isMe = p === ME;
const LEVELS = ['none', 'view', 'edit', 'full'];
const LEVEL_LABEL = { none: 'No access', view: 'Can view', edit: 'Can edit', full: 'Full control' };
const ST_TONE = { online: 'positive', away: 'caution', busy: 'critical', offline: 'neutral', invited: 'note', suspended: 'critical' };

// a small seeded random, so each person keeps the same sample figures on every visit
let seed = p.i * 9301 + 49297;
const rnd = () => (seed = (seed * 9301 + 49297) % 233280) / 233280;
const pick = (a) => a[Math.floor(rnd() * a.length)];

const monthName = (d) => d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
const roleName = () => role(p.role).name;

/* ---------- Head ---------- */
function drawHead() {
  document.title = `${p.name} · Users · Ombri`;
  $('#usName').textContent = p.name;
  $('#usSub').textContent = `${roleName()} · ${p.team} team`;
  $('#usMail').href = `email.html?to=${encodeURIComponent(p.email)}`;
  $('#usChat').href = `chat.html#${p.first.toLowerCase()}`;
  const crumb = $('.head .breadcrumb-item.active, .head [aria-current="page"]');
  if (crumb) crumb.textContent = p.name;
  const sus = p.status === 'suspended';
  ['#usSuspendItem span', '#usSuspendBtn span'].forEach((s) => ($(s).textContent = sus ? 'Restore access' : 'Suspend access'));
  $$('[data-us="suspend"] use').forEach((u) => u.setAttribute('href', sus ? '#i-rotate-ccw' : '#i-ban'));
  $$('[data-us="suspend"], [data-us="remove"]').forEach((b) => (b.disabled = isMe));
  $('#usDangerP').textContent = isMe
    ? 'The owner can’t be suspended or removed. Hand over ownership in Settings first.'
    : sus
      ? 'Their access is suspended: their work and history are kept, and they can’t sign in until you restore it'
      : 'Suspending keeps their work and history; they can’t sign in until restored';
}

/* ---------- Profile ---------- */
const offset = { 'Leeds, UK': 0, 'Dublin, IE': 0, 'Rotterdam, NL': 1, 'Oslo, NO': 1, 'Lyon, FR': 1, Remote: 0 };
const LANG = { 'Rotterdam, NL': 'English, Dutch', 'Oslo, NO': 'English, Norwegian', 'Lyon, FR': 'French, English' };

function drawProfile() {
  render(
    $('#usId'),
    html`${face(p, 'av-xl', true)}
      <div>
        <h3>${p.name}${isMe ? html` <span class="ud-you">You</span>` : ''}</h3>
        <p>
          <span class="badge rounded-pill badge-soft-accent">${roleName()}</span>
          <span class="badge badge-dot rounded-pill badge-soft-${ST_TONE[p.status]}">${STATUS_LABEL[p.status]}</span>
        </p>
        <small>${icon('clock-3')}${p.status === 'online' ? 'Active now' : `Last active ${p.last.toLowerCase()}`}</small>
      </div>`,
  );
  window.Ombri.shapes.apply($('#usId'));
  const tasks = 3 + (p.i % 5);
  render(
    $('#usFigs'),
    html`<div>
        <dt>Joined</dt>
        <dd>${monthName(p.joined)}</dd>
      </div>
      <div>
        <dt>Open tasks</dt>
        <dd>${tasks}</dd>
      </div>`,
  );
  render(
    $('#usContact'),
    html`<li>
        ${icon('mail')}<a href="email.html?to=${encodeURIComponent(p.email)}">${p.email}</a
        ><button type="button" class="btn btn-light btn-icon btn-sm" data-copy-text="${p.email}" aria-label="Copy email address">
          ${icon('copy')}
        </button>
      </li>
      <li>${icon('message-square')}<a href="chat.html#${p.first.toLowerCase()}">Message ${p.first} in chat</a></li>`,
  );
  const off = offset[p.place] ?? 0;
  render(
    $('#usKv'),
    html`<div>
        <dt>${icon('users')}Team</dt>
        <dd>${p.team}</dd>
      </div>
      <div>
        <dt>${icon('map-pin')}Works from</dt>
        <dd>${p.place}</dd>
      </div>
      <div>
        <dt>${icon('globe')}Time zone</dt>
        <dd>${off ? 'Central European Time' : 'UK and Ireland time'}</dd>
      </div>
      <div>
        <dt>${icon('languages')}Speaks</dt>
        <dd>${LANG[p.place] || 'English'}</dd>
      </div>
      <div>
        <dt>${icon('calendar')}Started</dt>
        <dd>${p.joined.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}</dd>
      </div>`,
  );
}

/* ---------- Overview ---------- */
const ROLE_WORK = {
  owner: ['Plan the spring buying trip', 'Approve the holiday rota', 'Review December sales'],
  admin: ['Set up the new payment provider', 'Tidy the old discount codes', 'Check staff access before January'],
  manager: ['Write the spring range copy', 'Brief the photographer', 'Plan the January sale'],
  support: ['Answer the refund queue', 'Update the returns help page', 'Call back the wholesale buyer'],
  warehouse: ['Count the candle stock', 'Pack the wholesale order', 'Sort the returns shelf'],
  viewer: ['Read the November report', 'Check the VAT figures', 'Prepare the board slides'],
};

function drawOverview() {
  const sup = p.role === 'support';
  const wh = p.role === 'warehouse';
  const figs = sup
    ? [
        ['Tickets solved', 40 + Math.floor(rnd() * 80)],
        ['Replies sent', 160 + Math.floor(rnd() * 200)],
        ['First reply', `${8 + Math.floor(rnd() * 20)} min`],
        ['Happy customers', `${92 + Math.floor(rnd() * 7)}%`],
      ]
    : wh
      ? [
          ['Orders packed', 300 + Math.floor(rnd() * 400)],
          ['Returns sorted', 20 + Math.floor(rnd() * 40)],
          ['Stock counts', 4 + Math.floor(rnd() * 6)],
          ['Packed on time', `${95 + Math.floor(rnd() * 5)}%`],
        ]
      : [
          ['Orders handled', 80 + Math.floor(rnd() * 300)],
          ['Tasks done', 12 + Math.floor(rnd() * 30)],
          ['Messages', 90 + Math.floor(rnd() * 200)],
          ['Hours in Ombri', 60 + Math.floor(rnd() * 80)],
        ];
  render(
    $('#usMonth'),
    ...figs.map(
      ([t, v]) =>
        html`<div>
          <dt>${t}</dt>
          <dd class="tn">${typeof v === 'number' ? fmt(v) : v}</dd>
        </div>`,
    ),
  );
  const work = ROLE_WORK[p.role] || ROLE_WORK.viewer;
  const dues = ['Today', 'Tomorrow', 'Friday', 'Next week'];
  render(
    $('#usWork'),
    ...work.map((t, i) => {
      const pct = [70, 40, 15][i];
      return html`<li>
        <span class="ud-work-t"><b>${t}</b><small>Due ${dues[(i + p.i) % dues.length].toLowerCase()} · Kanban</small></span>
        <span class="ud-work-m">
          <span
            class="progress progress-xs"
            role="progressbar"
            aria-label="${t}"
            aria-valuenow="${pct}"
            aria-valuemin="0"
            aria-valuemax="100"
            ><span class="progress-bar w-p${pct}"></span
          ></span>
          <small class="tn">${pct}%</small>
        </span>
      </li>`;
    }),
  );
  render($('#usLately'), ...ACTS.slice(0, 4).map(actItem));
}

/* ---------- Activity ---------- */
const ACT_POOL = [
  ['orders', 'package', 'Fulfilled order #4931', 'Two items, by courier'],
  ['orders', 'rotate-ccw', 'Refunded $48.00 on order #4902', 'Damaged in delivery'],
  ['orders', 'truck', 'Marked order #4888 as shipped', 'Tracking number added'],
  ['team', 'message-circle', 'Replied in #store-team', 'About the January sale'],
  ['team', 'check-check', 'Finished a task', 'Brief the photographer'],
  ['team', 'pencil', 'Edited the product Linen tote', 'New pictures and price'],
  ['sign', 'log-in', 'Signed in', 'Chrome on a Mac'],
  ['sign', 'shield-check', 'Confirmed a two-step code', 'Phone app'],
];
const WHEN = [
  'Today, 09:14',
  'Today, 08:02',
  'Yesterday, 17:45',
  'Yesterday, 11:20',
  'Dec 17, 15:05',
  'Dec 16, 10:30',
  'Dec 15, 16:40',
  'Dec 14, 09:00',
  'Dec 12, 13:15',
  'Dec 11, 08:50',
];
// the timeline's narrow first column takes the time for today and the date for earlier days
const short = (w) => {
  const [day, time] = w.split(', ');
  return day === 'Today' ? [time, ''] : [day === 'Yesterday' ? 'Dec 18' : day, time];
};
const ACTS = WHEN.map((when, i) => {
  const [kind, ic, t, s] = ACT_POOL[(i * 3 + p.i) % ACT_POOL.length];
  return { kind, ic, t, s, when };
});
const actItem = (a, i) => {
  const [first, time] = short(a.when);
  return html`<li class="${i === 0 ? 'now' : ''}">
    <span class="tl-t">${first}</span><span class="tl-d" aria-hidden="true"></span
    ><span><b>${icon(a.ic)} ${a.t}</b><small>${a.s}${time ? ` · ${time}` : ''}</small></span>
  </li>`;
};
function drawActivity(kind = '') {
  const list = ACTS.filter((a) => !kind || a.kind === kind);
  render(
    $('#usActivity'),
    ...(list.length ? list.map(actItem) : [html`<li class="ud-none">Nothing of this kind in the last two weeks.</li>`]),
  );
}
$$('[name="usAf"]').forEach((r) => r.addEventListener('change', () => drawActivity(r.value)));
$('#usAllAct').addEventListener('click', () => Tab.getOrCreateInstance($('#usT4')).show());

/* ---------- Access ---------- */
let roleId = p.role;
const own = {}; // areas where this person differs from the role
let saved = { roleId, own: {} };

function drawRoles() {
  $('#usRoleNote').textContent = isMe
    ? 'The owner’s role changes only by handing over ownership in Settings.'
    : `Changing the role changes every permission below, apart from the ones changed for ${p.first}.`;
  const fs = $('#usRoles');
  render(
    fs,
    html`<legend class="visually-hidden">Role</legend>`,
    ...ROLES.filter((r) => r.id !== 'owner' || isMe).map(
      (r) =>
        html`<label class="ud-role">
          <input class="form-check-input" type="radio" name="usRole" value="${r.id}" />
          <span><b>${r.name}</b><small>${r.about}</small></span>
        </label>`,
    ),
  );
  $$('[name="usRole"]', fs).forEach((x) => {
    x.checked = x.value === roleId;
    x.disabled = isMe;
  });
}

function drawPerms() {
  const r = role(roleId);
  render(
    $('#usPerms'),
    ...AREAS.map(([a, name, about]) => {
      const base = r.perms[a];
      const mine = own[a] || base;
      const changed = !!own[a] && own[a] !== base;
      const sel = html`<select class="form-select form-select-sm" data-area="${a}" aria-label="${name} for ${p.name}">
        ${LEVELS.map((l) => html`<option value="${l}">${LEVEL_LABEL[l]}</option>`)}
      </select>`;
      sel.querySelector('select').value = mine;
      sel.querySelector('select').disabled = isMe;
      return html`<tr class="${changed ? 'is-changed' : ''}">
        <th scope="row"><b>${name}</b><small>${about}</small></th>
        <td><span class="ud-lvl lvl-${base}">${LEVEL_LABEL[base]}</span></td>
        <td><span class="ud-mine">${sel}${changed ? html`<span class="badge badge-soft-note">Changed</span>` : ''}</span></td>
      </tr>`;
    }),
  );
  const n = Object.keys(own).length;
  $('#usPermReset').hidden = !n;
  const dirty = roleId !== saved.roleId || JSON.stringify(own) !== JSON.stringify(saved.own);
  $('#usSave').disabled = !dirty;
  $('#usDirty').textContent = dirty ? 'Changes not saved yet' : n ? `${n} ${n === 1 ? 'area differs' : 'areas differ'} from the role` : '';
}

$('#usRoles').addEventListener('change', (e) => {
  if (e.target.name !== 'usRole') return;
  roleId = e.target.value;
  Object.keys(own).forEach((a) => own[a] === role(roleId).perms[a] && delete own[a]);
  drawPerms();
});
$('#usPerms').addEventListener('change', (e) => {
  const s = e.target.closest('[data-area]');
  if (!s) return;
  const base = role(roleId).perms[s.dataset.area];
  if (s.value === base) delete own[s.dataset.area];
  else own[s.dataset.area] = s.value;
  drawPerms();
  $(`[data-area="${s.dataset.area}"]`).focus();
});
$('#usPermReset').addEventListener('click', () => {
  Object.keys(own).forEach((a) => delete own[a]);
  drawPerms();
});
$('#usSave').addEventListener('click', () => {
  const was = p.role;
  p.role = roleId;
  saved = { roleId, own: { ...own } };
  drawPerms();
  drawHead();
  drawProfile();
  toast(was !== roleId ? `${p.name} is now ${roleName()}` : `Access saved for ${p.name}`);
});

/* ---------- Security ---------- */
const DEVICES = [
  ['laptop', 'Chrome on a Mac'],
  ['smartphone', 'Safari on an iPhone'],
  ['monitor', 'Edge on Windows'],
];
let devs = ['invited', 'suspended'].includes(p.status)
  ? []
  : DEVICES.slice(0, 1 + (p.i % 3)).map(([ic, what], i) => ({
      ic,
      what,
      where: i === 2 ? 'Rotterdam, NL' : p.place,
      when: i ? `${i + 1} days ago` : p.last,
      here: i === 0,
    }));

function drawSecurity() {
  $('#us2fa').checked = p.twoStep;
  $('#us2faWarn').hidden = p.twoStep || p.status === 'invited';
  $('#usSecBadge').hidden = p.twoStep || p.status === 'invited';
  $('#us2faSay').textContent = p.twoStep ? 'On, with a code from an app on their phone' : 'Off: only their password protects the account';
  $('#usLong').checked = p.role === 'warehouse';
  $('#usPwSay').textContent =
    p.status === 'invited'
      ? 'Not set yet; the invitation is waiting'
      : `Changed ${pick(['3 weeks', '2 months', '5 months', '8 days'])} ago`;
  render(
    $('#usDevs'),
    ...(devs.length
      ? devs.map(
          (d, i) =>
            html`<li>
              <span class="ud-dev-i" aria-hidden="true">${icon(d.ic)}</span>
              <span class="ud-dev-t"
                ><b>${d.what}</b><small>${d.where} · ${d.when === 'Now' ? 'active now' : d.when.toLowerCase()}</small></span
              >
              ${d.here ? html`<span class="badge badge-soft-positive">Most recent</span>` : ''}
              <button type="button" class="btn btn-light btn-sm" data-dev="${i}">
                ${icon('log-out')}<span class="lbl-md">Sign out</span>
              </button>
            </li>`,
        )
      : [html`<li class="ud-none">No devices signed in.</li>`]),
  );
  $('#usOutAll').hidden = !devs.length;
  const rows = devs.length ? 6 : 0;
  render(
    $('#usSigns'),
    ...Array.from({ length: rows }, (_, i) => {
      const d = devs[i % devs.length];
      const failed = i === 3 && !p.twoStep;
      return html`<tr>
        <td class="tn">${WHEN[i * 1 + 1]}</td>
        <td>${d.what}</td>
        <td>${failed ? 'Unknown, Lagos' : d.where}</td>
        <td class="text-end">
          ${failed ? html`<span class="badge badge-dot rounded-pill badge-soft-critical">Wrong password</span>` : html`<span class="badge badge-dot rounded-pill badge-soft-positive">Signed in</span>`}
        </td>
      </tr>`;
    }),
  );
  if (!rows)
    render(
      $('#usSigns'),
      html`<tr>
        <td colspan="4" class="ud-none">No sign-ins yet.</td>
      </tr>`,
    );
}

$('#us2fa').addEventListener('change', (e) => {
  if (e.target.checked) {
    e.target.checked = false;
    toast(`${p.first} turns two-step on from their own account; a reminder has been sent`);
    return;
  }
  p.twoStep = false;
  drawSecurity();
  toast(`Two-step sign-in turned off for ${p.first}`, {
    undo: () => {
      p.twoStep = true;
      drawSecurity();
    },
  });
});
['#usLong', '#usAlerts'].forEach((s) => $(s).addEventListener('change', (e) => toast(e.target.checked ? 'Turned on' : 'Turned off')));
$('#usDevs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-dev]');
  if (!b) return;
  const d = devs[Number(b.dataset.dev)];
  devs = devs.filter((x) => x !== d);
  drawSecurity();
  toast(`${d.what} signed out`);
});
$('#usOutAll').addEventListener('click', () => {
  const n = devs.length;
  devs = [];
  drawSecurity();
  toast(`${p.first} is signed out on ${n} ${n === 1 ? 'device' : 'devices'}`);
});

/* ---------- Actions ---------- */
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-us]');
  if (!b || b.disabled) return;
  const a = b.dataset.us;
  if (a === 'reset') toast(`Password reset link sent to ${p.email}`);
  else if (a === 'copy')
    navigator.clipboard?.writeText(p.email).then(
      () => toast('Email address copied'),
      () => toast(p.email),
    );
  else if (a === 'remind') toast(`Reminder sent to ${p.first} to turn on two-step sign-in`);
  else if (a === 'suspend') {
    const was = p.status;
    p.status = was === 'suspended' ? 'offline' : 'suspended';
    if (p.status === 'suspended') devs = [];
    drawHead();
    drawProfile();
    drawSecurity();
    toast(p.status === 'suspended' ? `${p.name} can’t sign in now` : `${p.name} can sign in again`, {
      undo: () => {
        p.status = was;
        drawHead();
        drawProfile();
        drawSecurity();
      },
    });
  } else if (a === 'remove') {
    $('#usRemoveH').textContent = `Remove ${p.name} from the team?`;
    $('#usHandTo').replaceChildren(
      ...TEAM.filter((x) => x !== p && !['invited', 'suspended'].includes(x.status)).map((x) => new Option(x.name, x.id)),
    );
    Modal.getOrCreateInstance($('#usRemove')).show();
  }
});
$('#usRemoveGo').addEventListener('click', () => {
  Modal.getOrCreateInstance($('#usRemove')).hide();
  toast(`${p.name} removed; their tasks went to ${$('#usHandTo').selectedOptions[0].text}. Back to all users…`);
  setTimeout(() => (window.location.href = 'users.html'), 1600);
});

drawHead();
drawProfile();
drawOverview();
drawActivity();
drawRoles();
drawPerms();
drawSecurity();
