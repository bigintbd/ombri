/**
 * Leads: status chips, search, source, owner and a hot-only switch drive a data table with a score bar for
 * each lead. Bulk actions assign, mark contacted or disqualify (with Undo). Convert turns a lead into a
 * contact at a new company, with an optional deal. Below: the hottest leads nobody has contacted yet, and
 * leads by source. Loads after js/ombri.min.js.
 *
 * Icons used here: i-sparkles i-flame i-user-check i-percent i-mail i-phone-call i-user-round-cog i-ban
 * i-handshake i-contact
 */
import { TODAY, ago, plural } from '../apps/shop.js';
import { TEAM, ME, person, face } from '../apps/team.js';
import { LEADS, SOURCES, COMPANIES, CONTACTS, DEALS, stage, leadTag, scoreBar, pic } from '../apps/crm.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, viz: V, initTips, shapes } = window.Ombri;
const { $, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const STATUSES = ['New', 'Contacted', 'Qualified', 'Unqualified'];
const state = { status: 'All', q: '', source: '', owner: '', hot: false };
const daysOld = (l) => Math.round((TODAY - l.created) / 86400000);
let converted = 0;

/* ---------- Stats ---------- */
function drawStats() {
  const live = LEADS.filter((l) => l.status !== 'Unqualified');
  stats($('#ldStats'), [
    {
      label: 'New this week',
      value: String(LEADS.filter((l) => daysOld(l) <= 7).length),
      change: '+3',
      icon: 'sparkles',
      spark: [3, 5, 4, 6, 5, 7, 6, 8, 7, 9],
      sparkType: 'bar',
      note: `${LEADS.length} leads in all`,
    },
    {
      label: 'Average score',
      value: String(Math.round(live.reduce((s, l) => s + l.score, 0) / Math.max(1, live.length))),
      change: '+4',
      icon: 'flame',
      spark: [52, 54, 55, 57, 56, 59, 60, 62, 63, 64],
      note: 'Leaving out unqualified',
    },
    {
      label: 'Qualified',
      value: String(LEADS.filter((l) => l.status === 'Qualified').length),
      icon: 'user-check',
      spark: [1, 1, 2, 2, 2, 3, 3, 3, 3, 3],
      note: 'Ready to convert',
    },
    {
      label: 'Converted',
      value: `${18 + converted}%`,
      change: '+2 pts',
      icon: 'percent',
      spark: [12, 13, 13, 14, 15, 15, 16, 17, 17, 18],
      note: 'Leads that became contacts',
    },
  ]);
}

/* ---------- Filters ---------- */
SOURCES.forEach((s) => $('#ldSource').append(new Option(s, s)));
[...new Set(LEADS.map((l) => l.owner))].forEach((id) => $('#ldOwner').append(new Option(person(id).name, id)));
function base(l) {
  const q = fold(state.q.trim());
  if (q && !fold([l.name, l.company, l.email, l.title].join(' ')).includes(q)) return false;
  if (state.source && l.source !== state.source) return false;
  if (state.owner && l.owner !== state.owner) return false;
  return !state.hot || l.score >= 70;
}
function drawChips() {
  const seen = LEADS.filter(base);
  render(
    $('#ldChips'),
    html`${['All', ...STATUSES].map(
      (s) =>
        html`<button type="button" class="app-chip" data-status="${s}" aria-pressed="${String(state.status === s)}">
          ${s}<small>${s === 'All' ? seen.length : seen.filter((l) => l.status === s).length}</small>
        </button>`,
    )}`,
  );
}

/* ---------- Table ---------- */
function setStatus(rows, status, say) {
  const was = rows.map((l) => [l, l.status]);
  rows.forEach((l) => (l.status = status));
  paint();
  toast(say, {
    undo: () => {
      was.forEach(([l, s]) => (l.status = s));
      paint();
    },
  });
}
const grid = table($('#ldTable'), {
  label: 'Leads',
  rows: [],
  pageSizes: [10, 20],
  select: true,
  columnsMenu: true,
  export: { file: 'northwind-leads', title: 'Northwind leads' },
  columns: [
    {
      key: 'name',
      label: 'Lead',
      sort: true,
      toggle: false,
      cell: (l) =>
        html`<span class="rec"
          >${pic({ name: l.name, i: l.i + 5 }, 'av-sm')}<span><b>${l.name}</b><small>${l.title}, ${l.company}</small></span></span
        >`,
      csv: (l) => l.name,
    },
    {
      key: 'email',
      label: 'Email',
      hide: 'md',
      cell: (l) => html`<a class="ld-mail" href="mailto:${l.email}">${l.email}</a>`,
      csv: (l) => l.email,
    },
    {
      key: 'source',
      label: 'Source',
      sort: true,
      hide: 'sm',
      cell: (l) => html`<span class="badge rounded-pill badge-soft-neutral">${l.source}</span>`,
      csv: (l) => l.source,
    },
    { key: 'score', label: 'Score', sort: true, align: 'end', cell: (l) => scoreBar(l.score), csv: (l) => l.score },
    { key: 'status', label: 'Status', sort: true, cell: (l) => leadTag(l.status), csv: (l) => l.status },
    {
      key: 'created',
      label: 'Came in',
      sort: true,
      hide: 'md',
      sortValue: (l) => l.created.getTime(),
      cell: (l) => ago(l.created),
      csv: (l) => l.created.toISOString().slice(0, 10),
    },
    {
      key: 'owner',
      label: 'Owner',
      sort: true,
      hide: 'md',
      sortValue: (l) => person(l.owner).name,
      cell: (l) => html`<span class="dt-who">${face(person(l.owner), 'av-xs')}<span>${person(l.owner).first}</span></span>`,
      csv: (l) => person(l.owner).name,
    },
  ],
  bulk: [
    { id: 'mine', label: 'Give to me', icon: 'user-round-cog' },
    { id: 'contacted', label: 'Mark contacted', icon: 'phone-call' },
    { id: 'drop', label: 'Disqualify', icon: 'ban', danger: true },
  ],
  onBulk: (id, rows) => {
    if (id === 'mine') {
      const was = rows.map((l) => [l, l.owner]);
      rows.forEach((l) => (l.owner = ME.id));
      paint();
      toast(`${plural(rows.length, 'lead')} now yours`, {
        undo: () => {
          was.forEach(([l, o]) => (l.owner = o));
          paint();
        },
      });
    } else if (id === 'contacted') setStatus(rows, 'Contacted', `${plural(rows.length, 'lead')} marked as contacted`);
    else setStatus(rows, 'Unqualified', `${plural(rows.length, 'lead')} disqualified`);
  },
  actions: (l) =>
    [
      l.status !== 'Unqualified' && { id: 'convert', label: 'Convert', icon: 'user-check' },
      { id: 'mail', label: 'Email', icon: 'mail' },
      l.status !== 'Qualified' && { id: 'qualify', label: 'Mark qualified', icon: 'flame' },
    ].filter(Boolean),
  onAction: (id, l) => {
    if (id === 'convert') openConvert(l);
    else if (id === 'mail') window.location.href = `mailto:${l.email}`;
    else setStatus([l], 'Qualified', `${l.name} is qualified`);
  },
  empty: { title: 'No leads match', text: 'Try another name, status or source.' },
});

function paint() {
  const list = LEADS.filter((l) => base(l) && (state.status === 'All' || l.status === state.status)).sort((a, b) => b.created - a.created);
  drawChips();
  drawStats();
  $('#ldCount').textContent = plural(list.length, 'lead');
  grid.setRows(list);
  drawWait();
}

/* ---------- Tools ---------- */
$('#ldChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-status]');
  if (!b) return;
  state.status = b.dataset.status;
  paint();
  $(`#ldChips [data-status="${state.status}"]`).focus();
});
let timer = 0;
$('#ldQ').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
$('#ldSource').addEventListener('change', (e) => {
  state.source = e.target.value;
  paint();
});
$('#ldOwner').addEventListener('change', (e) => {
  state.owner = e.target.value;
  paint();
});
$('#ldHot').addEventListener('change', (e) => {
  state.hot = e.target.checked;
  paint();
});

/* ---------- Convert ---------- */
let current = null;
TEAM.filter((m) => ['u1', 'u2', 'u3', 'u12'].includes(m.id)).forEach((m) => $('#ldConvOwner').append(new Option(m.name, m.id)));
// with no deal, the deal fields hide and drop out of the form's checks
$('#ldConvDeal').addEventListener('change', (e) => {
  $('#ldConvDealBox').hidden = !e.target.checked;
  [$('#ldConvName'), $('#ldConvValue')].forEach((f) => (f.disabled = !e.target.checked));
});
function openConvert(l) {
  current = l;
  render(
    $('#ldConvWho'),
    html`${pic({ name: l.name, i: l.i + 5 }, 'av-md')}<span
        ><b>${l.name}</b><small>${l.title} at ${l.company} · score ${l.score}</small></span
      >`,
  );
  $('#ldConvOwner').value = l.owner;
  $('#ldConvName').value = `${l.company} first order`;
  $('#ldConvValue').value = String(Math.round(l.score * 0.8) * 100);
  $('#ldConv').addEventListener('shown.bs.modal', () => shapes.apply($('#ldConvWho')), { once: true });
  Modal.getOrCreateInstance($('#ldConv')).show();
}
$('#ldConvForm').addEventListener('ombri:valid', () => {
  const l = current;
  const owner = $('#ldConvOwner').value;
  const co = {
    id: `co${COMPANIES.length + 100}`,
    name: l.company,
    domain: l.email.split('@')[1],
    industry: 'New account',
    size: '1 to 10',
    city: '',
    country: '',
    owner,
    tier: 'Bronze',
    since: TODAY,
    health: 'Healthy',
    i: COMPANIES.length,
  };
  const ct = {
    id: `ct${CONTACTS.length + 100}`,
    name: l.name,
    title: l.title,
    company: co.id,
    email: l.email,
    phone: '',
    owner,
    stage: $('#ldConvStage').value,
    last: TODAY,
    score: l.score,
    tags: [l.source],
    i: CONTACTS.length,
  };
  COMPANIES.push(co);
  CONTACTS.push(ct);
  let deal = null;
  if ($('#ldConvDeal').checked) {
    deal = {
      id: `d${DEALS.length + 100}`,
      name: $('#ldConvName').value.trim(),
      company: co.id,
      contact: ct.id,
      owner,
      stage: 'qualified',
      value: Number($('#ldConvValue').value),
      prob: stage('qualified').prob,
      close: new Date(TODAY.getFullYear(), TODAY.getMonth() + 2, 1),
      next: 'First call',
      created: TODAY,
      i: DEALS.length,
    };
    DEALS.push(deal);
  }
  const at = LEADS.indexOf(l);
  LEADS.splice(at, 1);
  converted += 1;
  Modal.getInstance($('#ldConv')).hide();
  paint();
  toast(`${l.name} is now a contact${deal ? ' with a deal' : ''}`, {
    undo: () => {
      LEADS.splice(at, 0, l);
      COMPANIES.splice(COMPANIES.indexOf(co), 1);
      CONTACTS.splice(CONTACTS.indexOf(ct), 1);
      if (deal) DEALS.splice(DEALS.indexOf(deal), 1);
      converted -= 1;
      paint();
    },
  });
});

/* ---------- Waiting ---------- */
function drawWait() {
  const wait = LEADS.filter((l) => l.status === 'New')
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
  render(
    $('#ldWait'),
    wait.length
      ? html`${wait.map(
          (l) =>
            html`<li>
              <span class="rec"
                >${pic({ name: l.name, i: l.i + 5 }, 'av-sm')}<span
                  ><b>${l.name}</b><small>${l.company} · ${l.source} · ${ago(l.created)}</small></span
                ></span
              >
              ${scoreBar(l.score)}
              <button type="button" class="btn btn-light btn-sm" data-contacted="${l.id}">${icon('phone-call')}Contacted</button>
            </li>`,
        )}`
      : html`<li class="ld-none">Every new lead has heard from you.</li>`,
  );
  shapes.apply($('#ldWait'));
}
$('#ldWait').addEventListener('click', (e) => {
  const b = e.target.closest('[data-contacted]');
  if (!b) return;
  const l = LEADS.find((x) => x.id === b.dataset.contacted);
  setStatus([l], 'Contacted', `${l.name} marked as contacted`);
  $('#ldWait button')?.focus();
});

/* ---------- By source ---------- */
V.xy($('#ldSrc'), {
  label: 'Leads and average score by source',
  labels: SOURCES,
  legend: $('#ldSrcL'),
  series: [
    { name: 'Leads', type: 'bar', color: '--ch-2', values: SOURCES.map((s) => LEADS.filter((l) => l.source === s).length) },
    {
      name: 'Average score',
      type: 'line',
      axis: 'right',
      color: '--ch-4',
      values: SOURCES.map((s) => {
        const of = LEADS.filter((l) => l.source === s);
        return Math.round(of.reduce((t, l) => t + l.score, 0) / Math.max(1, of.length));
      }),
    },
  ],
});

initTips($('#ldTable'));
paint();
