/**
 * Contacts: stage chips, search, company and owner drive a data table with a score for each person. Bulk
 * actions email, change owner or delete (with Undo); a form adds a contact. Below: the people going cold and
 * contacts by company. Loads after js/ombri.min.js.
 *
 * Icons used here: i-contact i-user-plus i-handshake i-flame i-eye i-mail i-phone i-trash-2 i-user-round-cog
 * i-building-2
 */
import { TODAY, plural, ago } from '../apps/shop.js';
import { TEAM, person, face } from '../apps/team.js';
import { COMPANIES, CONTACTS, DEALS, company, contactTag, pic, logo, scoreBar, k } from '../apps/crm.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, viz: V, initTips, shapes } = window.Ombri;
const { $, html, render, icon, fmt } = dom;
const { Modal } = window.bootstrap;

const STAGES = ['Lead', 'Prospect', 'Customer', 'Churned'];
const state = { stage: 'All', q: '', co: '', owner: '' };
const OWNERS = [...new Set(CONTACTS.map((c) => c.owner))];
const daysSince = (d) => Math.round((TODAY - d) / 86400000);

/* ---------- Stats ---------- */
function drawStats() {
  const open = DEALS.filter((d) => d.stage !== 'won' && d.stage !== 'lost');
  stats($('#ctStats'), [
    {
      label: 'Contacts',
      value: fmt(CONTACTS.length),
      change: '+4',
      icon: 'contact',
      spark: [18, 19, 19, 21, 22, 22, 23, 24, 25, 26],
      note: `At ${COMPANIES.length} companies`,
    },
    {
      label: 'New this month',
      value: String(CONTACTS.filter((c) => c.stage === 'Lead').length),
      change: '+2',
      icon: 'user-plus',
      spark: [1, 2, 1, 3, 2, 2, 4, 3, 3, 5],
      sparkType: 'bar',
      note: 'Still leads',
    },
    {
      label: 'In open deals',
      value: String(new Set(open.map((d) => d.contact)).size),
      icon: 'handshake',
      spark: [9, 10, 10, 11, 12, 12, 13, 14, 15, 15],
      note: `${k(open.reduce((s, d) => s + d.value, 0))} in play`,
    },
    {
      label: 'Hot contacts',
      value: String(CONTACTS.filter((c) => c.score >= 70).length),
      change: '+1',
      icon: 'flame',
      spark: [4, 5, 5, 6, 6, 7, 7, 8, 8, 9],
      note: 'Score of 70 or more',
    },
  ]);
}

/* ---------- Filters ---------- */
COMPANIES.forEach((c) => $('#ctCo').append(new Option(c.name, c.id)));
OWNERS.forEach((id) => $('#ctOwner').append(new Option(person(id).name, id)));
function base(c) {
  const q = fold(state.q.trim());
  if (q && !fold([c.name, c.email, c.title, company(c.company).name, ...c.tags].join(' ')).includes(q)) return false;
  if (state.co && c.company !== state.co) return false;
  if (state.owner && c.owner !== state.owner) return false;
  return true;
}
function drawChips() {
  const seen = CONTACTS.filter(base);
  render(
    $('#ctChips'),
    html`${['All', ...STAGES].map(
      (s) =>
        html`<button type="button" class="app-chip" data-stage="${s}" aria-pressed="${String(state.stage === s)}">
          ${s}<small>${s === 'All' ? seen.length : seen.filter((c) => c.stage === s).length}</small>
        </button>`,
    )}`,
  );
}

/* ---------- Table ---------- */
const grid = table($('#ctTable'), {
  label: 'Contacts',
  rows: [],
  pageSizes: [10, 20, 30],
  select: true,
  columnsMenu: true,
  density: true,
  export: { file: 'northwind-contacts', title: 'Northwind contacts' },
  columns: [
    {
      key: 'name',
      label: 'Contact',
      sort: true,
      toggle: false,
      cell: (c) =>
        html`<span class="rec"
          >${pic(c, 'av-sm')}<span><a href="contact.html?id=${c.id}">${c.name}</a><small>${c.title}</small></span></span
        >`,
      csv: (c) => c.name,
    },
    {
      key: 'company',
      label: 'Company',
      sort: true,
      sortValue: (c) => company(c.company).name,
      cell: (c) =>
        html`<span class="rec"
          >${logo(company(c.company), 'av-xs')}<span><b>${company(c.company).name}</b></span></span
        >`,
      csv: (c) => company(c.company).name,
    },
    {
      key: 'email',
      label: 'Email',
      hide: 'md',
      cell: (c) => html`<a class="ct-mail" href="mailto:${c.email}">${c.email}</a>`,
      csv: (c) => c.email,
    },
    { key: 'stage', label: 'Stage', sort: true, cell: (c) => contactTag(c.stage), csv: (c) => c.stage },
    { key: 'score', label: 'Score', sort: true, align: 'end', hide: 'sm', cell: (c) => scoreBar(c.score), csv: (c) => c.score },
    {
      key: 'last',
      label: 'Last contact',
      sort: true,
      hide: 'md',
      sortValue: (c) => c.last.getTime(),
      cell: (c) => html`<span class="${daysSince(c.last) > 21 ? 'ct-cold-t' : ''}">${ago(c.last)}</span>`,
      csv: (c) => c.last.toISOString().slice(0, 10),
    },
    {
      key: 'owner',
      label: 'Owner',
      sort: true,
      hide: 'md',
      sortValue: (c) => person(c.owner).name,
      cell: (c) => html`<span class="dt-who">${face(person(c.owner), 'av-xs')}<span>${person(c.owner).first}</span></span>`,
      csv: (c) => person(c.owner).name,
    },
    {
      key: 'tags',
      label: 'Tags',
      hidden: true,
      cell: (c) => html`${c.tags.map((t) => html`<span class="badge badge-soft-neutral me-1">${t}</span>`)}`,
      csv: (c) => c.tags.join('; '),
    },
  ],
  bulk: [
    { id: 'mail', label: 'Email', icon: 'mail' },
    { id: 'owner', label: 'Give to me', icon: 'user-round-cog' },
    { id: 'delete', label: 'Delete', icon: 'trash-2', danger: true },
  ],
  onBulk: (id, rows) => {
    if (id === 'mail') {
      window.location.href = `mailto:${rows.map((c) => c.email).join(',')}`;
      return;
    }
    if (id === 'owner') {
      const was = rows.map((c) => [c, c.owner]);
      rows.forEach((c) => (c.owner = TEAM[0].id));
      paint();
      toast(`${plural(rows.length, 'contact')} now yours`, {
        undo: () => {
          was.forEach(([c, o]) => (c.owner = o));
          paint();
        },
      });
      return;
    }
    const before = CONTACTS.slice();
    const gone = new Set(rows);
    CONTACTS.splice(0, CONTACTS.length, ...CONTACTS.filter((c) => !gone.has(c)));
    paint();
    toast(`${plural(rows.length, 'contact')} deleted`, {
      undo: () => {
        CONTACTS.splice(0, CONTACTS.length, ...before);
        paint();
      },
    });
  },
  actions: () => [
    { id: 'view', label: 'View', icon: 'eye' },
    { id: 'mail', label: 'Email', icon: 'mail' },
    { id: 'call', label: 'Call', icon: 'phone' },
  ],
  onAction: (id, c) => {
    if (id === 'view') window.location.href = `contact.html?id=${c.id}`;
    else if (id === 'mail') window.location.href = `mailto:${c.email}`;
    else window.location.href = `tel:${c.phone.replace(/\s/g, '')}`;
  },
  empty: { title: 'No contacts match', text: 'Try another name, stage or company.' },
});

function paint() {
  const list = CONTACTS.filter((c) => base(c) && (state.stage === 'All' || c.stage === state.stage));
  drawChips();
  drawStats();
  $('#ctCount').textContent = plural(list.length, 'contact');
  grid.setRows(list);
  drawCold();
}

/* ---------- Tools ---------- */
$('#ctChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-stage]');
  if (!b) return;
  state.stage = b.dataset.stage;
  paint();
  $(`#ctChips [data-stage="${state.stage}"]`).focus();
});
let timer = 0;
$('#ctQ').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
$('#ctCo').addEventListener('change', (e) => {
  state.co = e.target.value;
  paint();
});
$('#ctOwner').addEventListener('change', (e) => {
  state.owner = e.target.value;
  paint();
});

/* ---------- New contact ---------- */
COMPANIES.forEach((c) => $('#ctNewCo').append(new Option(c.name, c.id)));
$('#ctNewForm').addEventListener('ombri:valid', () => {
  const co = company($('#ctNewCo').value);
  const c = {
    id: `ct${CONTACTS.length + 100}`,
    name: $('#ctNewName').value.trim(),
    title: $('#ctNewTitle').value.trim() || 'Contact',
    company: co.id,
    email: $('#ctNewEmail').value.trim(),
    phone: '',
    owner: co.owner,
    stage: $('#ctNewStage').value,
    last: TODAY,
    score: 50,
    tags: [],
    i: CONTACTS.length,
  };
  CONTACTS.unshift(c);
  Modal.getInstance($('#ctNew')).hide();
  $('#ctNewForm').reset();
  $('#ctNewForm').classList.remove('was-validated');
  state.stage = 'All';
  paint();
  toast(`${c.name} added at ${co.name}`, {
    undo: () => {
      CONTACTS.splice(CONTACTS.indexOf(c), 1);
      paint();
    },
  });
});

/* ---------- Going cold ---------- */
function drawCold() {
  const cold = CONTACTS.filter((c) => c.stage !== 'Churned' && c.stage !== 'Lead' && daysSince(c.last) > 21)
    .sort((a, b) => a.last - b.last)
    .slice(0, 6);
  render(
    $('#ctCold'),
    cold.length
      ? html`${cold.map(
          (c) =>
            html`<li>
              <span class="rec"
                >${pic(c, 'av-sm')}<span
                  ><a href="contact.html?id=${c.id}">${c.name}</a><small>${company(c.company).name} · ${c.title}</small></span
                ></span
              >
              <span class="ct-ago">${plural(daysSince(c.last), 'day')} ago</span>
              <a class="btn btn-light btn-icon btn-sm" href="mailto:${c.email}" aria-label="Email ${c.name}" data-tip="Email"
                >${icon('mail')}</a
              >
            </li>`,
        )}`
      : html`<li class="ct-none">Everyone has heard from you in the last three weeks.</li>`,
  );
  initTips($('#ctCold'));
  shapes.apply($('#ctCold'));
}

/* ---------- By company ---------- */
const byCo = COMPANIES.map((co) => ({ co, n: CONTACTS.filter((c) => c.company === co.id).length }))
  .filter((x) => x.n)
  .sort((a, b) => b.n - a.n)
  .slice(0, 7);
V.hbar($('#ctBy'), {
  label: 'Contacts by company',
  labels: byCo.map((x) => x.co.name),
  series: [{ name: 'Contacts', values: byCo.map((x) => x.n), color: '--ch-2' }],
});

paint();
