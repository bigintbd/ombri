/**
 * Deals: the sales pipeline as a board whose cards drag between stages (the shared sortable component moves
 * the card; here the move becomes a stage change, with Undo), or as a table. Each stage shows its count,
 * value and weighted value. A form adds a deal. Below: the weighted forecast by month, the stage funnel and
 * the deals won and lost lately. Loads after js/ombri.min.js.
 *
 * Icons used here: i-handshake i-scale i-trophy i-percent i-kanban i-table-2 i-grip-vertical i-calendar
 * i-sparkles i-circle-check i-circle-x i-eye
 */
import { TODAY, when, plural } from '../apps/shop.js';
import { ME, person, face } from '../apps/team.js';
import { STAGES, OPEN_STAGES, DEALS, COMPANIES, stage, company, contact, contactsOf, dealTag, logo, k } from '../apps/crm.js';
import { fold } from '../apps/ui.js';

const { dom, table, toast, stats, viz: V, initTips, shapes } = window.Ombri;
const { $, $$, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const isOpen = (d) => d.stage !== 'won' && d.stage !== 'lost';
const sum = (list, f = (d) => d.value) => list.reduce((s, d) => s + f(d), 0);
const weighted = (d) => (d.value * d.prob) / 100;
const daysTo = (d) => Math.round((d - TODAY) / 86400000);
const state = { q: '', owner: '', close: '', closed: true, view: localStorage.getItem('ombri.deals.view') || 'board' };

/* ---------- Stats ---------- */
function drawStats() {
  const open = DEALS.filter(isOpen);
  const won = DEALS.filter((d) => d.stage === 'won');
  const lost = DEALS.filter((d) => d.stage === 'lost');
  stats($('#dlStats'), [
    {
      label: 'Open pipeline',
      value: k(sum(open)),
      change: '+12%',
      icon: 'handshake',
      spark: [210, 240, 250, 270, 300, 310, 330, 350, 370, 383],
      note: plural(open.length, 'open deal'),
    },
    {
      label: 'Weighted forecast',
      value: k(sum(open, weighted)),
      change: '+8%',
      icon: 'scale',
      spark: [110, 118, 122, 130, 141, 150, 158, 166, 172, 181],
      note: 'Value times the chance of winning',
    },
    {
      label: 'Won this quarter',
      value: k(sum(won)),
      change: '+18%',
      icon: 'trophy',
      spark: [4, 8, 12, 18, 22, 26, 30, 33, 38, 44],
      sparkType: 'bar',
      note: plural(won.length, 'deal'),
    },
    {
      label: 'Win rate',
      value: `${Math.round((won.length / Math.max(1, won.length + lost.length)) * 100)}%`,
      change: '+4 pts',
      icon: 'percent',
      spark: [48, 50, 52, 51, 55, 54, 57, 58, 59, 60],
      note: `${won.length} won, ${lost.length} lost`,
    },
  ]);
}

/* ---------- Filters ---------- */
[...new Set(DEALS.map((d) => d.owner))].forEach((id) => $('#dlOwner').append(new Option(person(id).name, id)));
function shown() {
  const q = fold(state.q.trim());
  return DEALS.filter((d) => {
    if (q && !fold([d.name, company(d.company).name, contact(d.contact).name].join(' ')).includes(q)) return false;
    if (state.owner && d.owner !== state.owner) return false;
    if (state.close === '30' && !(isOpen(d) && daysTo(d.close) >= 0 && daysTo(d.close) <= 30)) return false;
    if (state.close === 'late' && !(isOpen(d) && daysTo(d.close) < 0)) return false;
    return state.closed || isOpen(d);
  });
}

/* ---------- Board ---------- */
function closeText(d) {
  if (!isOpen(d)) return `Closed ${when(d.close)}`;
  const n = daysTo(d.close);
  return n < 0 ? `${plural(-n, 'day')} late` : n === 0 ? 'Closes today' : `Closes ${when(d.close)}`;
}
const cardOf = (d) => {
  const co = company(d.company);
  return html`<li class="board-card" data-deal="${d.id}" data-sort-name="${d.name}">
    <div class="board-meta">
      <span class="rec dl-co">${logo(co, 'av-xs')}<span>${co.name}</span></span>
      <button type="button" class="board-grip" data-sort-grip aria-label="Move ${d.name}">${icon('grip-vertical')}</button>
    </div>
    <b class="dl-t">${d.name}</b>
    <div class="dl-val"><b class="num">${k(d.value)}</b>${isOpen(d) ? html`<small>${d.prob}% likely</small>` : ''}</div>
    <div class="board-meta">
      <span class="${isOpen(d) && daysTo(d.close) < 0 ? 'dl-late' : ''}">${icon('calendar')}${closeText(d)}</span>
    </div>
    <div class="board-foot">
      <small class="dl-next">${d.next}</small>
      ${face(person(d.owner), 'av-xs')}<span class="visually-hidden">Owner: ${person(d.owner).name}</span>
    </div>
  </li>`;
};
function head(id, list) {
  const total = sum(list);
  return html`<span class="board-dot dl-dot-${id}" aria-hidden="true"></span>
    <h3 id="dlCol-${id}">${stage(id).name}</h3>
    <small data-count="${id}">${list.length}</small>
    <span class="dl-sum" data-sum="${id}"
      ><b class="num">${k(total)}</b
      >${OPEN_STAGES.some((s) => s.id === id) ? html`<small>${k(sum(list, weighted))} weighted</small>` : ''}</span
    >`;
}
function drawBoard(list) {
  const cols = state.closed ? STAGES : OPEN_STAGES;
  render(
    $('#dlBoard'),
    html`${cols.map((s) => {
      const col = list.filter((d) => d.stage === s.id).sort((a, b) => a.close - b.close);
      return html`<section class="board-col" aria-labelledby="dlCol-${s.id}">
        <div class="board-h" data-head="${s.id}">${head(s.id, col)}</div>
        <ol class="board-list" data-sortable="dl-deals" data-col="${s.id}" data-sort-label="${s.name}" aria-labelledby="dlCol-${s.id}">
          ${col.map(cardOf)}
        </ol>
        <p class="board-empty">No deals here. Drag one in.</p>
      </section>`;
    })}`,
  );
  shapes.apply($('#dlBoard'));
}
function refreshHeads() {
  $$('[data-head]', $('#dlBoard')).forEach((h) => {
    const id = h.dataset.head;
    render(
      h,
      head(
        id,
        $$('.board-card', $(`[data-col="${id}"]`, $('#dlBoard'))).map((c) => DEALS.find((d) => d.id === c.dataset.deal)),
      ),
    );
  });
}
$('#dlBoard').addEventListener('ombri:sort', (e) => {
  const { item, to } = e.detail;
  const d = DEALS.find((x) => x.id === item.dataset.deal);
  if (!d || d.stage === to.dataset.col) return;
  const was = { stage: d.stage, prob: d.prob, close: d.close };
  d.stage = to.dataset.col;
  d.prob = stage(d.stage).prob;
  if (!isOpen(d)) d.close = TODAY;
  refreshHeads();
  const hadFocus = item.contains(document.activeElement);
  item.replaceChildren(...cardOf(d).firstElementChild.childNodes);
  shapes.apply(item);
  if (hadFocus) $('[data-sort-grip]', item).focus();
  drawStats();
  drawCharts();
  const say =
    d.stage === 'won' ? `Won: ${d.name}` : d.stage === 'lost' ? `${d.name} marked as lost` : `${d.name} moved to ${stage(d.stage).name}`;
  toast(say, {
    undo: () => {
      Object.assign(d, was);
      paint();
    },
  });
});

/* ---------- Table ---------- */
const grid = table($('#dlTable'), {
  label: 'Deals',
  rows: [],
  pageSizes: [10, 25],
  select: true,
  columnsMenu: true,
  export: { file: 'northwind-deals', title: 'Northwind deals' },
  columns: [
    {
      key: 'name',
      label: 'Deal',
      sort: true,
      toggle: false,
      cell: (d) =>
        html`<span class="rec"
          ><span><b>${d.name}</b><small>${d.next}</small></span></span
        >`,
      csv: (d) => d.name,
    },
    {
      key: 'company',
      label: 'Company',
      sort: true,
      sortValue: (d) => company(d.company).name,
      cell: (d) =>
        html`<span class="rec"
          >${logo(company(d.company), 'av-xs')}<span
            ><a href="contact.html?id=${d.contact}">${contact(d.contact).name}</a><small>${company(d.company).name}</small></span
          ></span
        >`,
      csv: (d) => company(d.company).name,
    },
    {
      key: 'stage',
      label: 'Stage',
      sort: true,
      sortValue: (d) => STAGES.findIndex((s) => s.id === d.stage),
      cell: (d) => dealTag(d.stage),
      csv: (d) => stage(d.stage).name,
    },
    {
      key: 'value',
      label: 'Value',
      sort: true,
      align: 'end',
      cell: (d) => html`<span class="num">${k(d.value)}</span>`,
      csv: (d) => d.value,
    },
    { key: 'prob', label: 'Chance', sort: true, align: 'end', hide: 'sm', cell: (d) => `${d.prob}%`, csv: (d) => d.prob },
    {
      key: 'close',
      label: 'Close',
      sort: true,
      hide: 'md',
      sortValue: (d) => d.close.getTime(),
      cell: (d) => html`<span class="${isOpen(d) && daysTo(d.close) < 0 ? 'dl-late' : ''}">${when(d.close)}</span>`,
      csv: (d) => d.close.toISOString().slice(0, 10),
    },
    {
      key: 'owner',
      label: 'Owner',
      sort: true,
      hide: 'md',
      sortValue: (d) => person(d.owner).name,
      cell: (d) => html`<span class="dt-who">${face(person(d.owner), 'av-xs')}<span>${person(d.owner).first}</span></span>`,
      csv: (d) => person(d.owner).name,
    },
  ],
  bulk: [
    { id: 'won', label: 'Mark won', icon: 'circle-check' },
    { id: 'lost', label: 'Mark lost', icon: 'circle-x' },
  ],
  onBulk: (id, rows) => {
    const was = rows.map((d) => [d, { stage: d.stage, prob: d.prob, close: d.close }]);
    rows.forEach((d) => {
      d.stage = id;
      d.prob = stage(id).prob;
      d.close = TODAY;
    });
    paint();
    toast(`${plural(rows.length, 'deal')} marked as ${id}`, {
      undo: () => {
        was.forEach(([d, w]) => Object.assign(d, w));
        paint();
      },
    });
  },
  actions: () => [{ id: 'contact', label: 'Open contact', icon: 'eye' }],
  onAction: (id, d) => {
    window.location.href = `contact.html?id=${d.contact}`;
  },
  empty: { title: 'No deals match', text: 'Try another name, owner or close date.' },
});

/* ---------- Paint ---------- */
function paint() {
  const list = shown();
  $('#dlCount').textContent = `${plural(list.length, 'deal')} · ${k(sum(list.filter(isOpen)))} open`;
  const board = state.view === 'board';
  $('#dlBoard').hidden = !board;
  $('#dlHint').hidden = !board;
  $('#dlTable').hidden = board;
  if (board) drawBoard(list);
  else grid.setRows(list);
  $$('.view-sw [data-view]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
  drawStats();
  drawCharts();
}

/* ---------- Tools ---------- */
let timer = 0;
$('#dlQ').addEventListener('input', (e) => {
  clearTimeout(timer);
  timer = setTimeout(() => {
    state.q = e.target.value;
    paint();
  }, 120);
});
$('#dlOwner').addEventListener('change', (e) => {
  state.owner = e.target.value;
  paint();
});
$('#dlClose').addEventListener('change', (e) => {
  state.close = e.target.value;
  paint();
});
$('#dlClosed').addEventListener('change', (e) => {
  state.closed = e.target.checked;
  paint();
});
$$('.view-sw [data-view]').forEach((b) =>
  b.addEventListener('click', () => {
    state.view = b.dataset.view;
    localStorage.setItem('ombri.deals.view', state.view);
    paint();
  }),
);

/* ---------- New deal ---------- */
COMPANIES.forEach((c) => $('#dlNewCo').append(new Option(c.name, c.id)));
OPEN_STAGES.forEach((s) => $('#dlNewStage').append(new Option(`${s.name} (${s.prob}% likely)`, s.id)));
// the contact list follows the company picked; with none, it waits
function fillContacts() {
  const co = company($('#dlNewCo').value);
  const pick = $('#dlNewCt');
  pick.disabled = !co;
  pick.replaceChildren(
    new Option(co ? 'Choose a contact' : 'Choose a company first', ''),
    ...(co ? contactsOf(co).map((c) => new Option(c.name, c.id)) : []),
  );
  if (co && pick.options.length === 2) pick.selectedIndex = 1;
}
$('#dlNewCo').addEventListener('change', fillContacts);
fillContacts();
const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
$('#dlNewClose').min = iso(TODAY);
$('#dlNewClose').value = iso(new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, TODAY.getDate()));
$('#dlNewForm').addEventListener('ombri:valid', () => {
  const co = company($('#dlNewCo').value);
  const [y, m, day] = $('#dlNewClose').value.split('-').map(Number);
  const st = $('#dlNewStage').value;
  const d = {
    id: `d${DEALS.length + 100}`,
    name: $('#dlNewName').value.trim(),
    company: co.id,
    contact: $('#dlNewCt').value,
    owner: ME.id,
    stage: st,
    value: Number($('#dlNewValue').value),
    prob: stage(st).prob,
    close: new Date(y, m - 1, day),
    next: 'First call',
    created: TODAY,
    i: DEALS.length,
  };
  DEALS.push(d);
  Modal.getInstance($('#dlNew')).hide();
  $('#dlNewForm').reset();
  $('#dlNewForm').classList.remove('was-validated');
  $('#dlNewClose').value = iso(new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, TODAY.getDate()));
  fillContacts();
  paint();
  toast(`${d.name} added to ${stage(st).name}`, {
    undo: () => {
      DEALS.splice(DEALS.indexOf(d), 1);
      paint();
    },
  });
});

/* ---------- Charts ---------- */
const MONTHS = Array.from({ length: 4 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth() + i, 1));
const inMonth = (d, m) => d.close.getFullYear() === m.getFullYear() && d.close.getMonth() === m.getMonth();
function drawCharts() {
  const open = DEALS.filter(isOpen);
  V.xy($('#dlFc'), {
    label: 'Open deals by close month',
    labels: MONTHS.map((m) => m.toLocaleString('en', { month: 'short', year: 'numeric' })),
    legend: $('#dlFcL'),
    money: true,
    series: [
      { name: 'Total value', type: 'bar', color: '--ch-5', values: MONTHS.map((m) => sum(open.filter((d) => inMonth(d, m)))) },
      {
        name: 'Weighted',
        type: 'bar',
        color: '--ch-1',
        values: MONTHS.map((m) =>
          Math.round(
            sum(
              open.filter((d) => inMonth(d, m)),
              weighted,
            ),
          ),
        ),
      },
    ],
  });
}
// sample figures for the year: how many deals reached each stage (the board shows only today's deals)
const REACHED = [54, 38, 24, 14, 9];
V.funnel($('#dlFun'), {
  label: 'Deals that reached each stage',
  color: '--ch-2',
  steps: [...OPEN_STAGES.map((s) => s.name), 'Won'].map((name, i) => ({ name, value: REACHED[i] })),
});

/* ---------- Won and lost ---------- */
const closed = DEALS.filter((d) => !isOpen(d)).sort((a, b) => b.close - a.close);
render(
  $('#dlWhy'),
  html`${closed.map(
    (d) =>
      html`<li>
        <span class="dl-why-i ${d.stage === 'won' ? 'is-won' : 'is-lost'}" aria-hidden="true"
          >${icon(d.stage === 'won' ? 'circle-check' : 'circle-x')}</span
        >
        <span class="rec"
          ><span><b>${d.name}</b><small>${company(d.company).name} · ${when(d.close)}</small></span></span
        >
        <span class="dl-why">${d.next}</span>
        ${dealTag(d.stage)}
        <b class="num">${k(d.value)}</b>
      </li>`,
  )}`,
);

initTips($('.view-sw'));
paint();
