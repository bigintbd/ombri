/**
 * Companies: tier chips, search, industry, health and sort drive cards or a table (the choice is saved).
 * A company opens a side sheet with its figures, people and deals. Below: won value by tier and a table of
 * companies and open deals by country. Loads after js/ombri.min.js.
 *
 * Icons used here: i-building-2 i-handshake i-trophy i-heart-pulse i-layout-grid i-table-2 i-map-pin i-globe
 * i-contact
 */
import { plural, when } from '../apps/shop.js';
import { person, face } from '../apps/team.js';
import { COMPANIES, CONTACTS, DEALS, contactsOf, dealsOf, healthTag, tierTag, contactTag, dealTag, logo, pic, k } from '../apps/crm.js';
import { fold } from '../apps/ui.js';

const { dom, table, stats, viz: V, initTips, shapes } = window.Ombri;
const { $, $$, html, render, icon } = dom;
const { Offcanvas } = window.bootstrap;

const TIERS = ['Platinum', 'Gold', 'Silver', 'Bronze'];
const TIER_COLOR = { Platinum: '--ch-1', Gold: '--ch-3', Silver: '--ch-5', Bronze: '--ch-2' };
const isOpen = (d) => d.stage !== 'won' && d.stage !== 'lost';
const sum = (list) => list.reduce((s, d) => s + d.value, 0);
const figs = (co) => {
  const deals = dealsOf(co);
  return { people: contactsOf(co).length, open: sum(deals.filter(isOpen)), won: sum(deals.filter((d) => d.stage === 'won')), deals };
};
const state = { tier: 'All', q: '', ind: '', health: '', sort: 'won', view: localStorage.getItem('ombri.companies.view') || 'cards' };
const SORTS = {
  won: (a, b) => figs(b).won - figs(a).won || figs(b).open - figs(a).open,
  open: (a, b) => figs(b).open - figs(a).open,
  people: (a, b) => figs(b).people - figs(a).people,
  name: (a, b) => a.name.localeCompare(b.name),
};

/* ---------- Stats ---------- */
const won = sum(DEALS.filter((d) => d.stage === 'won'));
const open = sum(DEALS.filter(isOpen));
stats($('#coStats'), [
  {
    label: 'Companies',
    value: String(COMPANIES.length),
    change: '+2',
    icon: 'building-2',
    spark: [9, 10, 10, 11, 11, 12, 12, 13, 13, 14],
    note: `${CONTACTS.length} people in them`,
  },
  {
    label: 'Open deals',
    value: k(open),
    change: '+12%',
    icon: 'handshake',
    spark: [210, 240, 250, 270, 300, 310, 330, 350, 370, 383],
    note: `${DEALS.filter(isOpen).length} deals`,
  },
  {
    label: 'Won this year',
    value: k(won),
    change: '+18%',
    icon: 'trophy',
    spark: [8, 12, 15, 18, 22, 26, 30, 33, 38, 44],
    sparkType: 'bar',
    note: 'Across 3 deals',
  },
  {
    label: 'At risk',
    value: String(COMPANIES.filter((c) => c.health === 'At risk').length),
    change: '-1',
    trend: 'down',
    icon: 'heart-pulse',
    spark: [4, 4, 3, 3, 3, 3, 2, 3, 2, 2],
    note: 'Healthy accounts first',
  },
]);

/* ---------- Filters ---------- */
[...new Set(COMPANIES.map((c) => c.industry))].sort().forEach((x) => $('#coInd').append(new Option(x, x)));
function base(co) {
  const q = fold(state.q.trim());
  if (q && !fold([co.name, co.city, co.country, co.industry].join(' ')).includes(q)) return false;
  if (state.ind && co.industry !== state.ind) return false;
  if (state.health && co.health !== state.health) return false;
  return true;
}
function drawChips() {
  const seen = COMPANIES.filter(base);
  render(
    $('#coChips'),
    html`${['All', ...TIERS].map(
      (t) =>
        html`<button type="button" class="app-chip" data-tier="${t}" aria-pressed="${String(state.tier === t)}">
          ${t}<small>${t === 'All' ? seen.length : seen.filter((c) => c.tier === t).length}</small>
        </button>`,
    )}`,
  );
}

/* ---------- Cards ---------- */
function card(co) {
  const f = figs(co);
  const people = contactsOf(co);
  return html`<li class="rcard">
    <div class="rcard-top">
      ${logo(co, 'av-md')}
      <div class="co-t">
        <h3 class="rcard-t"><button type="button" class="co-open" data-open="${co.id}">${co.name}</button></h3>
        <small>${co.industry} · ${co.city}, ${co.country}</small>
      </div>
    </div>
    <div class="co-tags">${tierTag(co.tier)}${healthTag(co.health)}</div>
    <dl class="rcard-figs">
      <div>
        <dt>Open deals</dt>
        <dd>${f.open ? k(f.open) : '–'}</dd>
      </div>
      <div>
        <dt>Won</dt>
        <dd>${f.won ? k(f.won) : '–'}</dd>
      </div>
      <div>
        <dt>Size</dt>
        <dd>${co.size}</dd>
      </div>
      <div>
        <dt>Customer since</dt>
        <dd>${when(co.since, true)}</dd>
      </div>
    </dl>
    <div class="rcard-foot">
      <span class="avs"
        >${people.slice(0, 4).map((c) => pic(c, 'av-xs'))}${people.length > 4 ? html`<span class="av av-xs av-more" aria-hidden="true">+${people.length - 4}</span>` : ''}</span
      >
      <span class="visually-hidden">${plural(people.length, 'person', 'people')}</span>
      <span class="dt-who">${face(person(co.owner), 'av-xs')}<span>${person(co.owner).first}</span></span>
    </div>
  </li>`;
}

/* ---------- Table ---------- */
const grid = table($('#coTable'), {
  label: 'Companies',
  rows: [],
  pageSizes: [10, 20],
  columnsMenu: true,
  export: { file: 'northwind-companies', title: 'Northwind companies' },
  columns: [
    {
      key: 'name',
      label: 'Company',
      sort: true,
      toggle: false,
      cell: (co) =>
        html`<span class="rec"
          >${logo(co, 'av-sm')}<span
            ><button type="button" class="co-open" data-open="${co.id}">${co.name}</button><small>${co.industry}</small></span
          ></span
        >`,
      csv: (co) => co.name,
    },
    {
      key: 'city',
      label: 'Where',
      sort: true,
      hide: 'md',
      cell: (co) => `${co.city}, ${co.country}`,
      csv: (co) => `${co.city}, ${co.country}`,
    },
    {
      key: 'tier',
      label: 'Tier',
      sort: true,
      sortValue: (co) => TIERS.indexOf(co.tier),
      cell: (co) => tierTag(co.tier),
      csv: (co) => co.tier,
    },
    { key: 'health', label: 'Health', sort: true, cell: (co) => healthTag(co.health), csv: (co) => co.health },
    {
      key: 'people',
      label: 'People',
      sort: true,
      align: 'end',
      hide: 'sm',
      sortValue: (co) => figs(co).people,
      cell: (co) => String(figs(co).people),
      csv: (co) => figs(co).people,
    },
    {
      key: 'open',
      label: 'Open',
      sort: true,
      align: 'end',
      sortValue: (co) => figs(co).open,
      cell: (co) => html`<span class="num">${k(figs(co).open)}</span>`,
      csv: (co) => figs(co).open,
    },
    {
      key: 'won',
      label: 'Won',
      sort: true,
      align: 'end',
      hide: 'sm',
      sortValue: (co) => figs(co).won,
      cell: (co) => html`<span class="num">${k(figs(co).won)}</span>`,
      csv: (co) => figs(co).won,
    },
    {
      key: 'owner',
      label: 'Owner',
      sort: true,
      hide: 'md',
      sortValue: (co) => person(co.owner).name,
      cell: (co) => html`<span class="dt-who">${face(person(co.owner), 'av-xs')}<span>${person(co.owner).first}</span></span>`,
      csv: (co) => person(co.owner).name,
    },
  ],
  empty: { title: 'No companies match', text: 'Try another name, tier or industry.' },
});

/* ---------- Paint ---------- */
function paint() {
  const list = COMPANIES.filter((co) => base(co) && (state.tier === 'All' || co.tier === state.tier)).sort(SORTS[state.sort]);
  drawChips();
  $('#coCount').textContent = plural(list.length, 'company', 'companies');
  const cards = state.view === 'cards';
  $('#coCards').hidden = !cards || !list.length;
  $('#coTable').hidden = cards;
  $('#coNone').hidden = !cards || list.length > 0;
  if (cards) {
    render($('#coCards'), html`${list.map(card)}`);
    shapes.apply($('#coCards'));
  } else grid.setRows(list);
  $$('.view-sw [data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
}

/* ---------- Tools ---------- */
$('#coChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tier]');
  if (!b) return;
  state.tier = b.dataset.tier;
  paint();
  $(`#coChips [data-tier="${state.tier}"]`).focus();
});
let timer = 0;
$('#coQ').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
[
  ['#coInd', 'ind'],
  ['#coHealth', 'health'],
  ['#coSort', 'sort'],
].forEach(([sel, key]) =>
  $(sel).addEventListener('change', (e) => {
    state[key] = e.target.value;
    paint();
  }),
);
$$('.view-sw [data-view]').forEach((b) =>
  b.addEventListener('click', () => {
    state.view = b.dataset.view;
    localStorage.setItem('ombri.companies.view', state.view);
    paint();
  }),
);

/* ---------- Side sheet ---------- */
const panel = $('#coPanel');
const sheet = Offcanvas.getOrCreateInstance(panel);
function openPanel(co) {
  const f = figs(co);
  const people = contactsOf(co);
  render(
    $('#coPanelId'),
    html`${logo(co, 'av-md')}<span><b id="coPanelH">${co.name}</b><small>${co.industry} · ${co.size} people</small></span>`,
  );
  render(
    $('#coPanelBody'),
    html`<div class="co-tags">${tierTag(co.tier)}${healthTag(co.health)}</div>
      <dl class="ent-figs co-figs">
        <div>
          <dt>Open deals</dt>
          <dd>${k(f.open)}</dd>
        </div>
        <div>
          <dt>Won</dt>
          <dd>${k(f.won)}</dd>
        </div>
        <div>
          <dt>People</dt>
          <dd>${f.people}</dd>
        </div>
        <div>
          <dt>Since</dt>
          <dd>${when(co.since, true)}</dd>
        </div>
      </dl>
      <ul class="contact-list">
        <li>${icon('map-pin')}<span>${co.city}, ${co.country}</span></li>
        <li>${icon('globe')}<a href="https://${co.domain}" rel="noopener">${co.domain}</a></li>
        <li>${face(person(co.owner), 'av-xs')}<span>Looked after by ${person(co.owner).name}</span></li>
      </ul>
      <h3 class="side-h">People</h3>
      <ul class="co-list list-unstyled">
        ${people.map(
          (c) =>
            html`<li>
              <span class="rec"
                >${pic(c, 'av-sm')}<span><a href="contact.html?id=${c.id}">${c.name}</a><small>${c.title}</small></span></span
              >${contactTag(c.stage)}
            </li>`,
        )}
      </ul>
      <h3 class="side-h">Deals</h3>
      <ul class="co-list list-unstyled">
        ${
          f.deals.length
            ? f.deals.map(
                (d) =>
                  html`<li>
                    <span class="rec"
                      ><span><b>${d.name}</b><small>${d.next}</small></span></span
                    >
                    <span class="co-deal">${dealTag(d.stage)}<b class="num">${k(d.value)}</b></span>
                  </li>`,
              )
            : html`<li class="co-none">No deals yet</li>`
        }
      </ul>`,
  );
  sheet.show();
  panel.addEventListener('shown.bs.offcanvas', () => shapes.apply(panel), { once: true });
}
let opener = null;
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-open]');
  if (!b) return;
  opener = b;
  openPanel(COMPANIES.find((c) => c.id === b.dataset.open));
});
panel.addEventListener('hidden.bs.offcanvas', () => opener?.focus());

/* ---------- Won by tier ---------- */
V.donut($('#coTier'), {
  label: 'Won by tier',
  legend: $('#coTierL'),
  center: { value: k(won), label: 'won' },
  items: TIERS.map((t) => ({
    name: t,
    value: sum(DEALS.filter((d) => d.stage === 'won' && COMPANIES.find((c) => c.id === d.company).tier === t)) || 0,
    color: TIER_COLOR[t],
  })).filter((x) => x.value),
});

/* ---------- Where they are ---------- */
const COUNTRIES = [...new Set(COMPANIES.map((c) => c.country))]
  .map((country) => {
    const cos = COMPANIES.filter((c) => c.country === country);
    return { country, n: cos.length, open: sum(DEALS.filter((d) => isOpen(d) && cos.some((c) => c.id === d.company))), cos };
  })
  .sort((a, b) => b.open - a.open);
table($('#coWhere'), {
  label: 'Companies by country',
  rows: COUNTRIES,
  pageSizes: [10],
  columns: [
    {
      key: 'country',
      label: 'Country',
      sort: true,
      cell: (r) =>
        html`<span class="rec"
          ><span><b>${r.country}</b><small>${r.cos.map((c) => c.city).join(', ')}</small></span></span
        >`,
    },
    { key: 'n', label: 'Companies', sort: true, align: 'end' },
    { key: 'open', label: 'Open deals', sort: true, align: 'end', cell: (r) => html`<span class="num">${k(r.open)}</span>` },
  ],
});

initTips($('.view-sw'));
paint();
