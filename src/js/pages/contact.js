/**
 * Contact page: shows the contact named by ?id= (the highest score when there is none). Profile with score,
 * figures, contact rows, stage and tags; their company and colleagues; a form to log a note, call, email or
 * meeting; their history with kind filters; and their deals. Loads after js/ombri.min.js.
 *
 * Icons used here: i-mail i-phone i-globe i-copy i-sticky-note i-calendar-days i-handshake i-check
 */
import { TODAY, when, ago, plural, param } from '../apps/shop.js';
import { ME, person, face } from '../apps/team.js';
import {
  CONTACTS,
  company,
  contact as find,
  contactsOf,
  dealsOf,
  activityOf,
  contactTag,
  healthTag,
  tierTag,
  dealTag,
  pic,
  logo,
  scoreBar,
  k,
} from '../apps/crm.js';
import { crumb, setTags } from '../apps/ui.js';

const { dom, table, toast, shapes } = window.Ombri;
const { $, html, render, icon } = dom;

const c = find(param('id')) || CONTACTS.slice().sort((a, b) => b.score - a.score)[0];
const co = company(c.company);
const history = activityOf(c);
let shown = 'all';

/* ---------- Header ---------- */
document.title = `${c.name} · Ombri`;
crumb(c.name);
$('#cpName').textContent = c.name;
$('#cpSub').textContent = `${c.title} at ${co.name}`;
$('#cpMail').href = `mailto:${c.email}`;
$('#cpCall').href = `tel:${c.phone.replace(/\s/g, '')}`;

/* ---------- Profile ---------- */
function drawProfile() {
  const deals = dealsOf(c);
  const open = deals.filter((d) => d.stage !== 'won' && d.stage !== 'lost');
  const won = deals.filter((d) => d.stage === 'won');
  render(
    $('#cpId'),
    html`${pic(c, 'av-xl')}
      <div>
        <h3>${c.name}</h3>
        <p>${c.title}</p>
        <span class="cp-badges">${contactTag(c.stage)}${scoreBar(c.score)}</span>
      </div>`,
  );
  shapes.apply($('#cpId'));
  render(
    $('#cpFigs'),
    html`<div>
        <dt>Open deals</dt>
        <dd>${k(open.reduce((s, d) => s + d.value, 0))}<small>${plural(open.length, 'deal')}</small></dd>
      </div>
      <div>
        <dt>Won</dt>
        <dd>${k(won.reduce((s, d) => s + d.value, 0))}<small>${plural(won.length, 'deal')}</small></dd>
      </div>
      <div>
        <dt>Last contact</dt>
        <dd>${ago(c.last)}<small>${when(c.last)}</small></dd>
      </div>
      <div>
        <dt>Owner</dt>
        <dd class="cp-owner">${face(person(c.owner), 'av-xs')}${person(c.owner).first}</dd>
      </div>`,
  );
}
render(
  $('#cpContact'),
  html`<li>
      ${icon('mail')}<a href="mailto:${c.email}">${c.email}</a
      ><button type="button" class="btn btn-light btn-icon btn-sm" data-copy-text="${c.email}" aria-label="Copy email address">
        ${icon('copy')}
      </button>
    </li>
    <li>
      ${icon('phone')}<a href="tel:${c.phone.replace(/\s/g, '')}">${c.phone}</a
      ><button type="button" class="btn btn-light btn-icon btn-sm" data-copy-text="${c.phone}" aria-label="Copy phone number">
        ${icon('copy')}
      </button>
    </li>
    <li>${icon('globe')}<a href="https://${co.domain}" rel="noopener">${co.domain}</a></li>`,
);
$('#cpStage').value = c.stage;
$('#cpStage').addEventListener('change', (e) => {
  const was = c.stage;
  c.stage = e.target.value;
  addEntry({ kind: 'note', icon: 'sticky-note', what: 'Stage changed', text: `${was} to ${c.stage}` });
  drawProfile();
  toast(`${c.name} is now a ${c.stage.toLowerCase()}`, {
    undo: () => {
      c.stage = was;
      $('#cpStage').value = was;
      drawProfile();
    },
  });
});
setTags($('#cpTags'), c.tags);

/* ---------- Company ---------- */
render(
  $('#cpCo'),
  html`<div class="rec cp-co">
      ${logo(co, 'av-lg')}<span><b>${co.name}</b><small>${co.industry} · ${co.city}, ${co.country}</small></span>
    </div>
    <div class="cp-co-tags">${tierTag(co.tier)}${healthTag(co.health)}<span class="cp-size">${co.size} people</span></div>`,
);
const mates = contactsOf(co).filter((x) => x !== c);
render(
  $('#cpMates'),
  mates.length
    ? html`${mates.map(
        (m) =>
          html`<li>
            <span class="rec"
              >${pic(m, 'av-sm')}<span><a href="contact.html?id=${m.id}">${m.name}</a><small>${m.title}</small></span></span
            >
          </li>`,
      )}`
    : html`<li class="cp-none">Nobody else at ${co.name} yet</li>`,
);
shapes.apply($('#cpMates'));

/* ---------- Log activity ---------- */
const KIND = { note: ['sticky-note', 'Note'], call: ['phone', 'Call'], email: ['mail', 'Emailed'], meeting: ['calendar-days', 'Meeting'] };
function addEntry(e) {
  history.unshift({ ...e, at: TODAY, by: ME.id, mine: true });
  drawHistory();
}
$('#cpLog').addEventListener('submit', (e) => {
  e.preventDefault();
  const box = $('#cpLogText');
  const text = box.value.trim();
  box.classList.toggle('is-invalid', !text);
  if (!text) {
    box.focus();
    return;
  }
  const kind = $('input[name="cpKind"]:checked').value;
  addEntry({ kind, icon: KIND[kind][0], what: KIND[kind][1], text });
  if (kind !== 'note') c.last = TODAY;
  box.value = '';
  box.dispatchEvent(new Event('input'));
  drawProfile();
  const follow = $('#cpFollow').checked;
  $('#cpFollow').checked = false;
  toast(`${KIND[kind][1]} saved${follow ? '. We’ll remind you in a week.' : ''}`);
});
$('#cpLogText').addEventListener('input', (e) => e.target.value.trim() && e.target.classList.remove('is-invalid'));

/* ---------- History ---------- */
const FILTERS = [
  ['all', 'Everything'],
  ['call', 'Calls'],
  ['email', 'Emails'],
  ['meeting', 'Meetings'],
  ['note', 'Notes'],
];
function drawHistory() {
  render(
    $('#cpFilter'),
    html`${FILTERS.map(
      ([id, name]) =>
        html`<button type="button" class="app-chip" data-show="${id}" aria-pressed="${String(shown === id)}">
          ${name}<small>${id === 'all' ? history.length : history.filter((h) => h.kind === id).length}</small>
        </button>`,
    )}`,
  );
  const list = history.filter((h) => shown === 'all' || h.kind === shown);
  $('#cpHistN').textContent = plural(history.length, 'entry', 'entries');
  render(
    $('#cpFeed'),
    list.length
      ? html`${list.map(
          (h, i) =>
            html`<li>
              <span
                class="fi tone-${(['note', 'call', 'email', 'meeting', 'deal'].indexOf(h.kind) % 5) + 1}"
                data-shape="cookie"
                aria-hidden="true"
                >${icon(h.icon)}</span
              >
              <div>
                <b>${h.what}</b> · ${h.text}
                <small>${person(h.by).name} · ${h.mine && i < 3 ? 'Just now' : `${ago(h.at)}, ${when(h.at)}`}</small>
              </div>
            </li>`,
        )}`
      : html`<li class="cp-none">Nothing of this kind yet</li>`,
  );
  shapes.apply($('#cpFeed'));
}
$('#cpFilter').addEventListener('click', (e) => {
  const b = e.target.closest('[data-show]');
  if (!b) return;
  shown = b.dataset.show;
  drawHistory();
  $(`#cpFilter [data-show="${shown}"]`).focus();
});

/* ---------- Deals ---------- */
const deals = dealsOf(c);
$('#cpDealsSub').textContent = deals.length ? `${plural(deals.length, 'deal')} with ${c.name.split(' ')[0]}` : 'None yet';
table($('#cpDeals'), {
  label: 'Deals',
  rows: deals,
  columns: [
    {
      key: 'name',
      label: 'Deal',
      sort: true,
      cell: (d) =>
        html`<span class="rec"
          ><span><b>${d.name}</b><small>${d.next}</small></span></span
        >`,
    },
    { key: 'stage', label: 'Stage', sort: true, cell: (d) => dealTag(d.stage) },
    { key: 'value', label: 'Value', sort: true, align: 'end', cell: (d) => html`<span class="num">${k(d.value)}</span>` },
    { key: 'close', label: 'Closes', sort: true, hide: 'sm', sortValue: (d) => d.close.getTime(), cell: (d) => when(d.close) },
  ],
  empty: { title: 'No deals yet', text: 'Deals with this contact show here.' },
});

drawProfile();
drawHistory();
