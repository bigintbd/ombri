/**
 * CRM dashboard (sample data). Loads after js/ombri.min.js.
 * Icons used here: i-phone i-video i-mail i-users i-trophy i-arrow-right-left i-mail-open i-user-plus
 * i-calendar-check i-briefcase-business i-arrow-down i-wallet i-percent i-handshake i-timer i-eye i-pencil i-user-round
 * i-trash-2 i-plus
 */
const { charts: C, command, dom, shapes, toast, viz: V, data: D, table, stats, dateRange } = window.Ombri;
const { $, $$, html, svg, render, icon, fmt, initials, tone, reducedMotion } = dom;

const SHAPES = ['cookie', 'flower', 'clover', 'soft', 'flower'];
const k = (v) => (v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : `$${Math.round(v / 1000)}k`);

/* ---------- Pipeline value by stage (hero strip) ---------- */
const STAGES = [
  ['Lead', 612400],
  ['Qualified', 548900],
  ['Proposal', 486300],
  ['Negotiation', 431200],
  ['Closing', 339800],
];
const total = STAGES.reduce((a, s) => a + s[1], 0);
const stagesEl = $('#stages');
render(stagesEl, html`${STAGES.map(([n, v]) => html`<i data-var-share="${v}" title="${n}: ${k(v)}"></i>`)}`);
render($('#stagesLab'), html`${STAGES.map(([n, v]) => html`<span data-var-share="${v}"><b class="tn">${k(v)}</b>${n}</span>`)}`);
stagesEl.setAttribute('aria-label', `Pipeline value by stage: ${STAGES.map(([n, v]) => `${n} ${k(v)}`).join(', ')}, total ${k(total)}`);

/* ---------- Forecast: won against target ---------- */
const DATA = {
  m: {
    labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
    won: [182, 205, 196, 221, 248, 215, 232, 241, 268],
    target: [190, 195, 200, 210, 220, 230, 235, 240, 250],
    ahead: 3,
  },
  q: { labels: ['Q1 26', 'Q2 26', 'Q3 26', 'Q4 26', 'Q1 27'], won: [498, 541, 583, 684, 741], target: [520, 550, 585, 660, 725], ahead: 1 },
};
let range = 'm';
const barsEl = $('#bars');
function drawBars() {
  const d = DATA[range];
  const geo = C.bars(barsEl, {
    label: 'Won against target',
    money: true,
    labels: d.labels,
    series: [
      { name: 'Won', values: d.won.map((v) => v * 1000), color: '--ch-1' },
      { name: 'Target', values: d.target.map((v) => v * 1000), color: '--ch-2' },
    ],
  });
  const chart = $('svg', barsEl);
  if (!chart || !geo) return;
  // the periods still ahead are a forecast: lighter bars on a tinted band
  const won = $$('.bar-r', chart).filter((_, i) => i % 2 === 0);
  won.slice(-d.ahead).forEach((p) => {
    p.classList.add('ahead');
    p.querySelector('title').textContent += ' (forecast)';
  });
  const x0 = geo.left + geo.slot * (d.labels.length - d.ahead);
  chart.prepend(
    svg`<rect class="ch-band" x="${x0}" y="0" width="${barsEl.clientWidth - x0}" height="${geo.plotBottom}" rx="10"></rect><text class="ch-band-t" x="${x0 + 8}" y="16">Forecast</text>`,
  );
}
const moveInd = C.tabs($('#tabs'), (r) => {
  range = r;
  drawBars();
});

/* ---------- Funnel ---------- */
const FUNNEL = [
  ['Leads', 342, 'fn-1'],
  ['Qualified', 214, 'fn-2'],
  ['Proposal', 128, 'fn-3'],
  ['Negotiation', 79, 'fn-4'],
  ['Won', 47, 'fn-5'],
];
render(
  $('#funnel'),
  html`${FUNNEL.map(
    ([n, v, cls], i) =>
      html`${i ? html`<li aria-hidden="true"><span class="cv">${icon('arrow-down')}${Math.round((v / FUNNEL[i - 1][1]) * 100)}%</span></li>` : ''}
        <li>
          <span class="fb ${cls}" data-var-w="${Math.max(36, (v / FUNNEL[0][1]) * 100)}%"><span>${n}</span><b>${v}</b></span>
        </li>`,
  )}`,
);

/* ---------- Deals closing soon ---------- */
const DEALS = [
  ['Halcyon Health', 'Platform renewal, 3 years', 'Maya Chen', 'nego', 'Negotiation', 128000, 'Dec 23', 80],
  ['Brightline Freight', 'Fleet tracking, 240 seats', 'Omar Haddad', 'close', 'Closing', 86500, 'Dec 27', 90],
  ['Quill & Co.', 'Design suite upgrade', 'Sofia Rossi', 'prop', 'Proposal', 42300, 'Jan 6', 55],
  ['Northgate Bank', 'Analytics add-on', 'Maya Chen', 'qual', 'Qualified', 214000, 'Jan 12', 35],
  ['Pioneer Schools', 'District licence', 'Ken Ito', 'nego', 'Negotiation', 67800, 'Jan 15', 70],
  ['Lumen Studios', 'Seats for the new office', 'Lena Park', 'prop', 'Proposal', 31200, 'Jan 19', 50],
];
render(
  $('#deals'),
  html`<div class="tr th" aria-hidden="true">
      <span>Deal</span><span class="hide-sm">Owner</span><span class="hide-sm">Stage</span><span class="e">Value</span
      ><span class="hide-sm">Chance</span>
    </div>
    ${DEALS.map(
      (d, i) =>
        html`<a href="#allDeals" class="tr" data-deal="${d[0]}"
          ><span class="who"
            ><span class="av ${tone(i % 4)}" data-shape="${SHAPES[i % 4]}">${initials(d[0])}</span
            ><span><b>${d[0]}</b><small>${d[1]} · closes ${d[6]}</small></span></span
          ><span class="ell hide-sm">${d[2]}</span><span class="hide-sm"><span class="st ${d[3]}">${d[4]}</span></span
          ><span class="e num">$${fmt(d[5])}</span
          ><span class="prob hide-sm"
            ><span class="bar"><span data-var-w="${d[7]}%"></span></span><span class="num">${d[7]}%</span></span
          ></a
        >`,
    )}`,
);

/* ---------- Today's tasks: ticks are kept for the day in local storage ---------- */
const TASKS = [
  ['call-1', 'phone', 'Call Ana at Halcyon Health', 'Confirm the 3-year terms', '09:30', true],
  ['mtg-1', 'video', 'Demo for Northgate Bank', 'With their data team, 45 min', '11:00', true],
  ['mail-1', 'mail', 'Send the Quill & Co. proposal', 'Revised pricing attached', '13:00', false],
  ['call-2', 'phone', 'Follow up with Pioneer Schools', 'Board meets on Friday', '14:30', false],
  ['mtg-2', 'users', 'Pipeline review', 'Weekly, whole team', '16:00', false],
  ['mail-2', 'mail', 'Thank-you note to Brightline', 'After yesterday’s call', '17:15', false],
];
const KEY = 'ombri.demo.crm.tasks';
const today = new Date().toISOString().slice(0, 10);
let saved = {};
try {
  const s = JSON.parse(localStorage.getItem(KEY) || '{}');
  if (s.day === today) saved = s.done || {};
} catch {
  saved = {};
}
const isDone = (t) => (t[0] in saved ? saved[t[0]] : t[5]);
const tasks = $('#tasks');
render(
  tasks,
  html`${TASKS.map(
    (t, i) =>
      html`<li class="${isDone(t) ? 'done' : ''}">
        <input type="checkbox" id="tk-${t[0]}" data-id="${t[0]}" aria-describedby="tm-${t[0]}" /><span
          class="ti ${tone(i % 4)}"
          data-shape="${SHAPES[i % 4]}"
          >${icon(t[1])}</span
        ><label for="tk-${t[0]}"><b>${t[2]}</b><small>${t[3]}</small></label
        ><span class="tm" id="tm-${t[0]}">${t[4]}</span>
      </li>`,
  )}`,
);
$$('input', tasks).forEach((cb, i) => {
  cb.checked = isDone(TASKS[i]);
});
const count = () => {
  $('#tasksN').textContent = `${$$('input:checked', tasks).length} of ${TASKS.length} done`;
};
tasks.addEventListener('change', (e) => {
  const cb = e.target.closest('input');
  if (!cb) return;
  cb.closest('li').classList.toggle('done', cb.checked);
  saved[cb.dataset.id] = cb.checked;
  localStorage.setItem(KEY, JSON.stringify({ day: today, done: saved }));
  count();
  if (!$('input:not(:checked)', tasks)) toast('All of today’s tasks are done.');
});
count();

/* ---------- Sales team ---------- */
const TEAM = [
  ['Maya Chen', 'Enterprise', 214600, 12, 200000],
  ['Omar Haddad', 'Mid-market', 168300, 14, 180000],
  ['Sofia Rossi', 'Mid-market', 142900, 9, 180000],
  ['Ken Ito', 'Public sector', 98400, 7, 150000],
  ['Lena Park', 'SMB', 60000, 5, 120000],
];
render(
  $('#rank'),
  html`${TEAM.map((t, i) => {
    const pct = Math.round((t[2] / t[4]) * 100);
    return html`<li>
      <span class="n">${i + 1}</span
      ><span class="who"
        ><span class="av ${tone(i)}" data-shape="${SHAPES[i]}">${initials(t[0])}</span
        ><span><b>${t[0]}</b><small>${t[1]}</small></span></span
      ><span class="q"
        ><small><span>Quota</span><span class="tn">${pct}%</span></small
        ><span class="bar${pct >= 100 ? ' over' : ''}"><span data-var-w="${Math.min(pct, 100)}%"></span></span></span
      ><span class="dw">${t[3]} won</span><span class="num">$${fmt(t[2])}</span>
    </li>`;
  })}`,
);

/* ---------- Activity ---------- */
const FEED = [
  ['trophy', 'Omar won Brightline Freight, $86,500', '12 min ago'],
  ['arrow-right-left', 'Halcyon Health moved to Negotiation', '40 min ago'],
  ['mail-open', 'Northgate Bank opened your proposal twice', '1 hour ago'],
  ['user-plus', '18 new leads from the December webinar', '2 hours ago'],
  ['calendar-check', 'Sofia booked a demo with Quill & Co.', '3 hours ago'],
];
render(
  $('#feed'),
  html`${FEED.map(
    (f, i) =>
      html`<li>
        <span class="fi ${tone(i % 4)}" data-shape="${SHAPES[i]}">${icon(f[0])}</span><span>${f[1]}<small>${f[2]}</small></span>
      </li>`,
  )}`,
);

/* ---------- Date range and pipeline health ---------- */
const TODAY = new Date(2026, 11, 20);
const showStats = (days) => {
  const q = days / 91;
  stats($('#crmStats'), [
    {
      label: 'Open pipeline',
      value: k(2418600 * Math.min(1.4, Math.max(0.5, q))),
      change: '+11.2%',
      icon: 'wallet',
      spark: D.series(12, { seed: 91, base: 1900, trend: 45, noise: 80 }),
    },
    {
      label: 'Win rate',
      value: '27.4%',
      change: '+1.9 pt',
      icon: 'percent',
      spark: D.series(12, { seed: 93, base: 24, trend: 0.3, noise: 1.2, round: false }),
      sparkType: 'line',
      color: '--ch-2',
    },
    {
      label: 'Average deal',
      value: '$48.6k',
      change: '+$2.1k',
      icon: 'handshake',
      spark: D.series(12, { seed: 95, base: 44, trend: 0.4, noise: 2.5, round: false }),
      sparkType: 'bar',
      color: '--ch-3',
    },
    {
      label: 'Sales cycle',
      value: '41 days',
      change: '−3 days',
      trend: 'down',
      icon: 'timer',
      spark: D.series(12, { seed: 97, base: 47, trend: -0.5, noise: 1.5 }),
      sparkType: 'line',
      color: '--ch-4',
    },
  ]);
};
dateRange($('#range'), {
  from: new Date(2026, 9, 1),
  to: TODAY,
  today: TODAY,
  onChange: ({ days, label }) => {
    showStats(days);
    toast(`Showing ${label}`);
  },
});
showStats(81);

/* ---------- Pipeline by owner ---------- */
const STAGE_COLORS = ['--ch-1', '--ch-2', '--ch-3', '--ch-4', '--ch-5'];
const OWNERS = TEAM.map((t) => t[0]);
const ownerRng = D.rng(101);
V.hbar($('#owners'), {
  label: 'Open pipeline by owner and stage',
  labels: OWNERS,
  stacked: true,
  money: true,
  nameWidth: 108,
  legend: $('#ownersL'),
  series: STAGES.map(([name, v], j) => ({
    name,
    color: STAGE_COLORS[j],
    values: OWNERS.map((_, i) => Math.round(((v / OWNERS.length) * (1.45 - i * 0.18) * (0.75 + ownerRng() * 0.5)) / 100) * 100),
  })),
});

/* ---------- Win rate ---------- */
V.gauge($('#winRate'), {
  label: 'Win rate this quarter',
  value: 27.4,
  min: 0,
  max: 50,
  pct: true,
  decimals: 1,
  caption: 'target 30%',
  bands: [
    { to: 20, color: '--bad' },
    { to: 30, color: '--warn' },
    { to: 50, color: '--good' },
  ],
});

/* ---------- Lead sources ---------- */
V.donut($('#sources'), {
  label: 'New leads by source',
  legend: $('#sourcesL'),
  center: { value: '342', label: 'new leads' },
  items: [
    { name: 'Website', value: 118, color: '--ch-1' },
    { name: 'Referrals', value: 76, color: '--ch-2' },
    { name: 'Events', value: 61, color: '--ch-3' },
    { name: 'Outbound', value: 52, color: '--ch-4' },
    { name: 'Partners', value: 35, color: '--ch-5' },
  ],
});

/* ---------- Quota attainment ---------- */
const QUOTA = [
  ['Enterprise', 107, '--ch-1', '$642k of $600k'],
  ['Mid-market', 86, '--ch-2', '$516k of $600k'],
  ['Public sector & SMB', 68, '--ch-3', '$272k of $400k'],
];
V.radialBars($('#quota'), {
  label: 'Quota attainment by team',
  items: QUOTA.map(([name, value, color]) => ({ name, value, color })),
  center: { value: '89%', label: 'all teams' },
});
render(
  $('#quotaL'),
  html`${QUOTA.map(
    ([name, value, color, note]) =>
      html`<li>
        <div class="goal-t">
          <span class="sw" data-var-c="var(${color})"></span><span>${name}</span><span class="tn">${note} · ${value}%</span>
        </div>
      </li>`,
  )}`,
);

/* ---------- Lost reasons ---------- */
V.hbar($('#lost'), {
  label: 'Why deals were lost this quarter',
  labels: ['Price', 'Chose a rival', 'No budget', 'No decision', 'Timing', 'Missing feature'],
  series: [{ name: 'Deals', values: [34, 29, 21, 17, 14, 9], color: '--ch-5' }],
});

/* ---------- All deals ---------- */
const STAGE_CLS = { Lead: 'lead', Qualified: 'qual', Proposal: 'prop', Negotiation: 'nego', Closing: 'close' };
const COMPANIES = [
  ['Halcyon Health', 'Healthcare'],
  ['Brightline Freight', 'Logistics'],
  ['Quill & Co.', 'Media'],
  ['Northgate Bank', 'Finance'],
  ['Pioneer Schools', 'Education'],
  ['Lumen Studios', 'Media'],
  ['Arbor Energy', 'Energy'],
  ['Copperleaf Retail', 'Retail'],
  ['Meridian Labs', 'Healthcare'],
  ['Sable Insurance', 'Finance'],
  ['Tidewater Ports', 'Logistics'],
  ['Kestrel Robotics', 'Manufacturing'],
  ['Juniper Foods', 'Retail'],
  ['Orchard Clinics', 'Healthcare'],
  ['Vantage Steel', 'Manufacturing'],
  ['Fieldstone Realty', 'Real estate'],
  ['Harbor City Council', 'Public sector'],
  ['Atlas Mobility', 'Logistics'],
];
const PRODUCTS = ['Platform', 'Analytics add-on', 'Seats expansion', 'Support plan', 'Data connectors', 'Renewal'];
const dealRng = D.rng(131);
const STAGE_NAMES = STAGES.map((st) => st[0]);
const ALL_DEALS = COMPANIES.map(([company, industry], i) => {
  const stage = STAGE_NAMES[Math.min(4, Math.floor(dealRng() * 5))];
  const chance = [10, 25, 50, 70, 90][STAGE_NAMES.indexOf(stage)] + Math.round((dealRng() - 0.5) * 10);
  const close = new Date(2026, 11, 22 + Math.round(dealRng() * 70));
  return {
    id: `deal-${i}`,
    company,
    industry,
    product: PRODUCTS[i % PRODUCTS.length],
    owner: OWNERS[i % OWNERS.length],
    oi: i % OWNERS.length,
    stage,
    value: Math.round((12 + dealRng() * 220) * 100) * 10,
    chance,
    close,
    touched: Math.round(dealRng() * 12),
  };
});
const dealsTable = table($('#allDeals'), {
  label: 'All deals',
  rows: ALL_DEALS,
  pageSize: 8,
  select: true,
  search: { placeholder: 'Search deals', keys: ['company', 'product', 'owner', 'industry'] },
  filter: { key: 'stage', label: 'Stage', options: ['All stages', ...STAGE_NAMES] },
  columns: [
    {
      key: 'company',
      label: 'Deal',
      sort: true,
      cell: (r) =>
        html`<span class="dt-who"
          ><span><b>${r.company}</b><small>${r.product} · ${r.industry}</small></span></span
        >`,
    },
    {
      key: 'owner',
      label: 'Owner',
      sort: true,
      hide: 'sm',
      cell: (r) => html`<span class="dt-who"><span class="av ${tone(r.oi)}">${initials(r.owner)}</span>${r.owner}</span>`,
    },
    {
      key: 'stage',
      label: 'Stage',
      sort: true,
      cell: (r) => html`<span class="st ${STAGE_CLS[r.stage]}">${r.stage}</span>`,
      sortValue: (r) => STAGE_NAMES.indexOf(r.stage),
    },
    { key: 'value', label: 'Value', sort: true, align: 'end', cell: (r) => html`<span class="num">$${fmt(r.value)}</span>` },
    {
      key: 'chance',
      label: 'Chance',
      sort: true,
      hide: 'md',
      cell: (r) =>
        html`<span class="crm-ch"><span class="meter sm" data-var-p="${r.chance}%"></span><span class="num">${r.chance}%</span></span>`,
    },
    {
      key: 'close',
      label: 'Closes',
      sort: true,
      hide: 'sm',
      cell: (r) => html`<span class="num">${D.label(r.close)}</span>`,
      sortValue: (r) => r.close.getTime(),
    },
    {
      key: 'touched',
      label: 'Last touch',
      sort: true,
      hide: 'md',
      cell: (r) => (r.touched === 0 ? 'Today' : r.touched === 1 ? 'Yesterday' : `${r.touched} days ago`),
    },
  ],
  actions: (r) => [
    ...(r.stage !== 'Closing'
      ? [{ id: 'next', label: `Move to ${STAGE_NAMES[STAGE_NAMES.indexOf(r.stage) + 1]}`, icon: 'arrow-right' }]
      : []),
    { id: 'won', label: 'Mark as won', icon: 'trophy' },
    { id: 'lost', label: 'Mark as lost', icon: 'circle-x' },
    { id: 'delete', label: 'Delete', icon: 'trash-2', danger: true },
  ],
  onAction: (id, r) => {
    const at = ALL_DEALS.indexOf(r);
    const before = { stage: r.stage, chance: r.chance };
    if (id === 'next') {
      r.stage = STAGE_NAMES[STAGE_NAMES.indexOf(r.stage) + 1];
      r.chance = Math.min(95, r.chance + 15);
      dealsTable.refresh();
      toast(`${r.company} moved to ${r.stage}`, {
        undo: () => {
          Object.assign(r, before);
          dealsTable.refresh();
        },
      });
      return;
    }
    ALL_DEALS.splice(at, 1);
    dealsTable.setRows(ALL_DEALS);
    toast(id === 'won' ? `${r.company} won: $${fmt(r.value)}` : id === 'lost' ? `${r.company} marked as lost` : `${r.company} deleted`, {
      undo: () => {
        ALL_DEALS.splice(at, 0, r);
        dealsTable.setRows(ALL_DEALS);
      },
    });
  },
  empty: { title: 'No deals match', text: 'Try another search or stage.' },
});

/* ---------- Deal velocity ---------- */
V.scatter($('#velocity'), {
  label: 'Deal velocity: days in the pipeline against deal value',
  legend: $('#velocityL'),
  x: { label: 'Days in the pipeline', unit: ' d' },
  y: { label: 'Deal value', money: true },
  series: STAGE_NAMES.slice(1).map((name, j) => {
    const r = D.rng(141 + j);
    return {
      name,
      color: STAGE_COLORS[j + 1],
      points: Array.from({ length: 9 }, (_, i) => ({
        x: Math.round(8 + j * 14 + r() * 40),
        y: Math.round((15 + r() * 160 + j * 20) * 1000),
        label: `${COMPANIES[(i * 3 + j) % COMPANIES.length][0]}`,
      })),
    };
  }),
});

/* ---------- Revenue by industry ---------- */
V.treemap($('#industry'), {
  label: 'Revenue won by industry this year',
  money: true,
  items: [
    { name: 'Healthcare', value: 812000, color: '--ch-1' },
    { name: 'Finance', value: 644000, color: '--ch-2' },
    { name: 'Logistics', value: 498000, color: '--ch-3' },
    { name: 'Retail', value: 372000, color: '--ch-4' },
    { name: 'Education', value: 268000, color: '--ch-5' },
    { name: 'Manufacturing', value: 231000, color: '--ch-6' },
    { name: 'Media', value: 158000, color: '--ch-1' },
    { name: 'Public sector', value: 117000, color: '--ch-2' },
    { name: 'Real estate', value: 74000, color: '--ch-3' },
  ],
});

/* ---------- Team activity ---------- */
const WORKDAYS = D.days(18, TODAY).filter((d) => d.getDay() % 6 !== 0);
const actRng = D.rng(151);
V.heatmap($('#activity'), {
  label: 'Activities logged per rep, last two weeks',
  rows: OWNERS.map((n) => n.split(' ')[0]),
  cols: WORKDAYS.map((d) => `${D.label(d, 'weekday')} ${d.getDate()}`),
  rowWidth: 52,
  color: '--ch-2',
  unit: ' activities',
  scale: $('#actKey'),
  values: OWNERS.map((_, i) => WORKDAYS.map((d) => Math.round((22 - i * 2.4) * (d.getDay() === 5 ? 0.7 : 1) * (0.6 + actRng() * 0.8)))),
});

/* ---------- Upcoming meetings ---------- */
const MEETINGS = [
  ['09:00', 'Pipeline review', 'Whole sales team · 30 min', [0, 1, 2, 3, 4], 'now'],
  ['10:30', 'Halcyon Health, contract call', 'Maya with their legal team', [0], ''],
  ['13:00', 'Brightline Freight, rollout plan', 'Omar and Ken · on site', [1, 3], ''],
  ['15:30', 'Quill & Co. pricing review', 'Sofia · video call', [2], ''],
  ['17:00', 'Forecast sign-off', 'With the finance lead', [0, 4], ''],
];
render(
  $('#meetings'),
  html`${MEETINGS.map(
    ([t, title, note, who, state]) =>
      html`<li class="${state}">
        <span class="tl-t">${t}</span><span class="tl-d"></span
        ><span
          ><b>${title}</b><small>${note}</small
          ><span class="avs"
            >${who.map((i) => html`<span class="av ${tone(i)}" title="${TEAM[i][0]}">${initials(TEAM[i][0])}</span>`)}</span
          ></span
        >
      </li>`,
  )}`,
);

/* ---------- Command palette: deals ---------- */
command.register(
  DEALS.map((d, i) => ({
    id: `deal:${d[0]}`,
    group: 'Deals',
    label: `${d[0]} · ${d[4]}`,
    hint: `$${fmt(d[5])} · ${d[2]}`,
    icon: 'briefcase-business',
    keywords: `${d[0]} ${d[1]} ${d[2]} deal crm`,
    run: () => {
      const row = $$('#deals a.tr')[i];
      row.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
      row.focus({ preventScroll: true });
    },
  })),
);

const draw = () => {
  drawBars();
  moveInd();
  shapes.apply();
};
dom.onResize(barsEl, draw);
draw();
C.countUp($('#amt'), 2418600);

/* ---------- Closing soon opens the deal in the table below ---------- */
$('#deals').addEventListener('click', (e) => {
  const a = e.target.closest('[data-deal]');
  if (!a) return;
  const q = $('#allDeals input[type="search"]');
  if (!q) return;
  q.value = a.dataset.deal;
  q.dispatchEvent(new Event('input', { bubbles: true }));
});

/* ---------- Older activity ---------- */
const OLDER = [
  ['circle-x', 'Arbor Energy chose another supplier', 'Yesterday'],
  ['file-text', 'Maya sent the Halcyon Health contract', 'Yesterday'],
  ['phone', 'Ken called Pioneer Schools, 22 min', '2 days ago'],
  ['trophy', 'Lena won Copperleaf Retail, $38,400', '2 days ago'],
  ['user-plus', 'Kestrel Robotics signed up for a trial', '3 days ago'],
];
$('#feedMore').addEventListener('click', (e) => {
  const b = e.currentTarget;
  const open = b.getAttribute('aria-expanded') !== 'true';
  b.setAttribute('aria-expanded', String(open));
  if (open) {
    $('#feed').append(
      html`${OLDER.map(
        (f, i) =>
          html`<li class="is-older">
            <span class="fi ${tone((i + 1) % 4)}" data-shape="${SHAPES[i % 4]}">${icon(f[0])}</span
            ><span>${f[1]}<small>${f[2]}</small></span>
          </li>`,
      )}`,
    );
    shapes.apply($('#feed'));
  } else $$('#feed .is-older').forEach((li) => li.remove());
  render(b, html`${open ? 'Less activity' : 'Older activity'}${icon(open ? 'chevron-up' : 'chevron-down')}`);
});

/* ---------- New deal ---------- */
render($('#dnWhat'), html`${PRODUCTS.map((x) => html`<option>${x}</option>`)}`);
render($('#dnInd'), html`${[...new Set(COMPANIES.map((c) => c[1]))].sort().map((x) => html`<option>${x}</option>`)}`);
render($('#dnOwner'), html`${OWNERS.map((x) => html`<option>${x}</option>`)}`);
render($('#dnStage'), html`${STAGE_NAMES.map((x) => html`<option>${x}</option>`)}`);
$('#dealNew').addEventListener('show.bs.modal', () => {
  $('#dealForm').reset();
  $$('#dealForm .is-invalid').forEach((x) => x.classList.remove('is-invalid'));
});
$('#dealNew').addEventListener('shown.bs.modal', () => $('#dnCo').focus());
$('#dealForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const co = $('#dnCo').value.trim();
  const value = Number($('#dnValue').value);
  $('#dnCo').classList.toggle('is-invalid', !co);
  $('#dnValue').classList.toggle('is-invalid', !(value >= 100));
  if (!co || !(value >= 100)) {
    (!co ? $('#dnCo') : $('#dnValue')).focus();
    return;
  }
  const stage = $('#dnStage').value;
  const deal = {
    id: `deal-new-${Date.now()}`,
    company: co,
    industry: $('#dnInd').value,
    product: $('#dnWhat').value,
    owner: $('#dnOwner').value,
    oi: OWNERS.indexOf($('#dnOwner').value),
    stage,
    value,
    chance: [10, 25, 50, 70, 90][STAGE_NAMES.indexOf(stage)],
    close: new Date(`${$('#dnClose').value || '2027-01-31'}T12:00`),
    touched: 0,
  };
  ALL_DEALS.unshift(deal);
  dealsTable.setRows(ALL_DEALS);
  window.bootstrap.Modal.getOrCreateInstance($('#dealNew')).hide();
  $('#allDeals').scrollIntoView({ block: 'start', behavior: reducedMotion() ? 'auto' : 'smooth' });
  toast(`${co} added at ${stage}`, {
    undo: () => {
      ALL_DEALS.splice(ALL_DEALS.indexOf(deal), 1);
      dealsTable.setRows(ALL_DEALS);
    },
  });
});
