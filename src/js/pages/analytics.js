/**
 * Analytics dashboard (sample data). Loads after js/ombri.min.js.
 * Icons used here: i-monitor i-smartphone i-tablet i-file-text i-users-round i-layers i-gauge i-target i-eye i-external-link
 *   i-copy i-ban i-grip-horizontal
 */
const { charts: C, command, dom, viz: V, data: D, table, stats, dateRange, toast } = window.Ombri;
const { $, $$, html, render, icon, fmt, tone, reducedMotion } = dom;

/** Save text as a file (a CSV gets a byte-order mark so spreadsheet apps read accents right) */
function saveText(name, text) {
  const url = URL.createObjectURL(new Blob([`\ufeff${text}`], { type: 'text/csv;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: name });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`${name} saved`);
}

/* ---------- Traffic: 30 days with a weekly rhythm ---------- */
const DAYS = Array.from({ length: 30 }, (_, i) => new Date(2026, 10, 21 + i));
const LABELS = DAYS.map((d) => d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));
const daily = (base, grow, amp, seed) =>
  DAYS.map((d, i) => {
    const wk = (d.getDay() + 6) % 7; // 0 = Monday
    const week = wk >= 5 ? 0.78 : 1 + (wk === 1 || wk === 2 ? 0.06 : 0);
    return Math.round((base + grow * i) * week + Math.sin(i * 1.3 + seed) * amp);
  });
const SERIES = {
  s: { cur: daily(1460, 9, 70, 1), prev: daily(1380, 4, 60, 3) },
  u: { cur: daily(1080, 7, 55, 2), prev: daily(1030, 3, 48, 5) },
  v: { cur: daily(4700, 30, 220, 4), prev: daily(4450, 14, 190, 6) },
};
let metric = 's';
const area = $('#area');
const drawArea = (animate) =>
  C.area(area, {
    label: 'Traffic chart',
    animate,
    labels: LABELS,
    series: [
      { name: 'This period', values: SERIES[metric].cur, color: '--ch-1' },
      { name: 'Previous period', values: SERIES[metric].prev, color: '--ch-2' },
    ],
  });
const moveInd = C.tabs($('#tabs'), (m) => {
  metric = m;
  drawArea(true);
});

/* ---------- Sources ---------- */
C.ring($('#ring'), $('#rl'), [
  ['Organic search', 41, '--ch-1'],
  ['Direct', 24, '--ch-2'],
  ['Referral', 15, '--ch-3'],
  ['Social', 12, '--ch-4'],
  ['Email', 8, '--ch-5'],
]);

/* ---------- Top pages with a 14-day sparkline ---------- */
const PAGES = [
  ['/', 'Home', 18420, '1m 12s', 34.1, [6, 7, 6, 8, 7, 9, 8, 9, 10, 9, 11, 10, 12, 13]],
  ['/collections/winter', 'Winter collection', 9310, '2m 48s', 28.6, [3, 3, 4, 4, 5, 6, 6, 7, 8, 8, 9, 11, 12, 14]],
  ['/products/linen-tote', 'Linen tote', 6204, '3m 05s', 22.4, [7, 7, 6, 7, 6, 6, 7, 6, 5, 6, 6, 5, 6, 6]],
  ['/blog/gift-guide-2026', 'Gift guide 2026', 5187, '4m 31s', 41.9, [2, 2, 3, 3, 4, 6, 8, 9, 11, 10, 12, 13, 12, 14]],
  ['/checkout', 'Checkout', 3926, '1m 54s', 12.8, [5, 6, 5, 6, 6, 7, 6, 7, 7, 8, 7, 8, 8, 9]],
  ['/account/orders', 'Your orders', 2410, '0m 58s', 18.3, [6, 6, 5, 5, 6, 5, 5, 4, 5, 4, 4, 5, 4, 4]],
  ['/collections/kitchen', 'Kitchen', 2122, '2m 02s', 31.4, [4, 4, 5, 4, 5, 5, 6, 5, 6, 6, 7, 6, 7, 7]],
  ['/products/wool-throw', 'Wool throw', 1984, '3m 21s', 24.0, [5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 9, 10, 11, 11]],
  ['/about', 'About us', 1406, '1m 37s', 46.2, [4, 4, 4, 3, 4, 4, 3, 4, 4, 3, 4, 4, 3, 4]],
  ['/cart', 'Basket', 1288, '1m 08s', 15.1, [5, 5, 6, 6, 6, 7, 6, 7, 7, 8, 8, 8, 9, 9]],
  ['/blog/caring-for-linen', 'Caring for linen', 1102, '5m 12s', 38.7, [2, 3, 3, 3, 4, 4, 4, 5, 5, 5, 6, 6, 6, 7]],
  ['/contact', 'Contact', 846, '0m 49s', 52.3, [3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3, 3]],
];
let allPages = false;
const spark = (v) => V.inline(v, { width: 72, height: 24, color: v[v.length - 1] >= v[0] ? '--good' : '--bad', label: '14-day trend' });
const drawPages = () =>
  render(
    $('#pages'),
    html`<div class="tr th" aria-hidden="true">
        <span>Page</span><span class="e">Views</span><span class="e hide-sm">Time</span><span class="e">Bounce</span
        ><span class="e hide-sm">14 days</span>
      </div>
      ${PAGES.slice(0, allPages ? PAGES.length : 6).map(
        (p) =>
          html`<div class="tr">
            <span class="ell"><span class="path">${p[0]}</span><small>${p[1]}</small></span
            ><span class="e num">${fmt(p[2])}</span><span class="e num hide-sm">${p[3]}</span><span class="e num">${p[4].toFixed(1)}%</span
            ><span class="e hide-sm">${spark(p[5])}</span>
          </div>`,
      )}`,
  );
drawPages();
$('#pagesMore').addEventListener('click', (e) => {
  allPages = !allPages;
  drawPages();
  e.currentTarget.setAttribute('aria-expanded', String(allPages));
  render(e.currentTarget, html`${allPages ? 'Top 6 only' : 'All pages'}${icon(allPages ? 'chevron-up' : 'chevron-down')}`);
});
$('#anExport').addEventListener('click', () =>
  saveText(
    'northwind-audience.csv',
    ['Day,Sessions,Users,Page views', ...LABELS.map((l, i) => [l, SERIES.s.cur[i], SERIES.u.cur[i], SERIES.v.cur[i]].join(','))].join(
      '\r\n',
    ),
  ),
);

/* ---------- Devices and browsers ---------- */
const DEVICES = [
  ['Desktop', 'monitor', 26030, 54, '+3.2%', '--ch-1', 0],
  ['Mobile', 'smartphone', 18800, 39, '+14.8%', '--ch-2', 1],
  ['Tablet', 'tablet', 3370, 7, '−6.5%', '--ch-3', 2],
];
const trend = (t) => (t.startsWith('−') ? 'down' : 'up');
render($('#segbar'), html`${DEVICES.map((d) => html`<i data-var-share="${d[3]}" data-var-c="var(${d[5]})"></i>`)}`);
render(
  $('#dev'),
  html`${DEVICES.map(
    (d) =>
      html`<li>
        <span class="di ${tone(d[6])}">${icon(d[1])}</span><span><b>${d[0]}</b><small>${d[3]}% of sessions</small></span
        ><span class="v"><b>${fmt(d[2])}</b><span class="dl ${trend(d[4])}">${d[4]}</span></span>
      </li>`,
  )}`,
);
const BROWSERS = [
  ['Chrome', 61],
  ['Safari', 24],
  ['Edge', 8],
  ['Firefox', 5],
  ['Other', 2],
];
render($('#brw'), html`${BROWSERS.map(([n, v]) => html`<span><b class="tn">${v}%</b>${n}</span>`)}`);

/* ---------- Retention cohorts ---------- */
const COHORTS = [
  ['Oct 26', 3120, [100, 42, 31, 26, 22, 20, 18, 17]],
  ['Nov 2', 3384, [100, 44, 33, 27, 24, 21, 19]],
  ['Nov 9', 3011, [100, 39, 29, 24, 21, 19]],
  ['Nov 16', 3562, [100, 47, 35, 29, 25]],
  ['Nov 23', 4208, [100, 51, 38, 31]],
  ['Nov 30', 4791, [100, 49, 36]],
  ['Dec 7', 5034, [100, 53]],
  ['Dec 14', 4876, [100]],
];
const WEEKS = Array.from({ length: 8 }, (_, i) => i);
render(
  $('#cohort'),
  html`<thead>
      <tr>
        <th class="hd hd-start" scope="col">Week</th>
        ${WEEKS.map((i) => html`<th class="hd" scope="col">W${i}</th>`)}
      </tr>
    </thead>
    <tbody>
      ${COHORTS.map(
        ([w, n, v]) =>
          html`<tr>
            <th class="rh" scope="row">${w}<small>${fmt(n)}</small></th>
            ${WEEKS.map((i) =>
              i < v.length
                ? html`<td
                    class="c${v[i] >= 55 ? ' hi' : ''}"
                    data-var-v="${Math.round(v[i] * 0.92)}%"
                    title="${w}, week ${i}: ${v[i]}% came back"
                  >
                    ${v[i]}
                  </td>`
                : html`<td class="c e"><span class="visually-hidden">Not yet</span></td>`,
            )}
          </tr>`,
      )}
    </tbody>`,
);

/* ---------- Countries ---------- */
const COUNTRIES = [
  ['US', 'United States', 16840, '+6.2%'],
  ['GB', 'United Kingdom', 6120, '+11.4%'],
  ['DE', 'Germany', 4980, '+3.9%'],
  ['CA', 'Canada', 3710, '−1.8%'],
  ['AU', 'Australia', 2950, '+8.1%'],
  ['NL', 'Netherlands', 1870, '+4.4%'],
];
const topCountry = COUNTRIES[0][2];
render(
  $('#geo'),
  html`${COUNTRIES.map(
    (g) =>
      html`<li>
        <span class="cc">${g[0]}</span
        ><span
          >${g[1]}<span class="gb"><span data-var-w="${(g[2] / topCountry) * 100}%"></span></span></span
        ><span class="v"><b>${fmt(g[2])}</b><span class="dl ${trend(g[3])}">${g[3]}</span></span>
      </li>`,
  )}`,
);

/* ---------- Live visitors: a new bar every few seconds ---------- */
const pulse = $('#pulse');
const pulseNow = $('#pulseNow');
const liveN = $('#liveN');
let vals = [38, 41, 44, 40, 46, 49, 45, 43, 47, 51, 54, 50, 48, 52, 57, 55, 53, 49, 46, 50, 54, 58, 61, 57, 55, 52, 56, 59, 54, 52];
const scale = () => Math.max(...vals) * 1.1;
const bar = (v, m, isNew) => html`<i class="${isNew ? 'new' : ''}" data-var-v="${(v / m) * 100}%"></i>`;
const drawPulse = () => {
  const m = scale();
  render(pulse, html`${vals.map((v) => bar(v, m))}`);
  pulseNow.textContent = `${vals[vals.length - 1]} / min`;
};
drawPulse();
let live = 1482;
setInterval(() => {
  if (document.hidden) return;
  const next = Math.max(30, Math.min(72, Math.round(vals[vals.length - 1] + (Math.random() - 0.48) * 9)));
  vals = [...vals.slice(1), next];
  live = Math.max(1200, live + Math.round((Math.random() - 0.45) * 22));
  render(liveN, C.figure(fmt(live)));
  if (reducedMotion()) {
    drawPulse();
    return;
  }
  const m = scale();
  pulse.firstElementChild?.remove();
  pulse.append(bar(next, m, true));
  [...pulse.children].forEach((b, i) => b.style.setProperty('--v', `${(vals[i] / m) * 100}%`));
  pulseNow.textContent = `${next} / min`;
}, 4000);

/* ---------- Command palette: jump to a top page ---------- */
command.register(
  PAGES.map((p, i) => ({
    id: `page:${p[0]}`,
    group: 'Top pages',
    label: `${p[1]} · ${p[0]}`,
    hint: `${fmt(p[2])} views`,
    icon: 'file-text',
    keywords: `${p[0]} ${p[1]} page analytics views`,
    run: () => {
      const row = $$('#pages a.tr')[i];
      row.scrollIntoView({ block: 'center', behavior: reducedMotion() ? 'auto' : 'smooth' });
      row.focus({ preventScroll: true });
    },
  })),
);

/* ---------- Date range: the stats and the channel chart follow it ---------- */
const TODAY = new Date(2026, 11, 20);
const sumOf = (list) => list.reduce((a, b) => a + b, 0);
const CHANNELS = [
  ['Organic search', 0.41, '--ch-1'],
  ['Direct', 0.24, '--ch-2'],
  ['Referral', 0.15, '--ch-3'],
  ['Social', 0.12, '--ch-4'],
  ['Email', 0.05, '--ch-5'],
  ['Paid', 0.03, '--ch-6'],
];
let span = 30;
let spanEnd = TODAY;
let chanType = 'area';
function channelData() {
  const dates = D.days(span, spanEnd);
  const seed = Math.round(spanEnd.getTime() / 864e5) % 991;
  const total = D.series(span, { seed: seed + 11, base: 1500, trend: 6, noise: 120, season: 220, period: 7 });
  const group = span <= 45 ? 1 : span <= 200 ? 7 : 30;
  const labels = [];
  const per = CHANNELS.map(() => []);
  for (let i = 0; i < span; i += group) {
    labels.push(group === 30 ? D.label(dates[i], 'month') : D.label(dates[i]));
    const part = sumOf(total.slice(i, i + group));
    CHANNELS.forEach(([, k], j) => per[j].push(Math.round(part * k * (0.9 + ((i * 7 + j * 13) % 10) / 50))));
  }
  return { labels, per, unit: group === 1 ? 'Daily' : group === 7 ? 'Weekly' : 'Monthly', total: sumOf(total) };
}

function showRange() {
  const d = channelData();
  const k = span / 30;
  stats($('#anStats'), [
    {
      label: 'Users',
      value: fmt(Math.round(31904 * k)),
      change: '+7.9%',
      icon: 'users-round',
      spark: D.series(12, { seed: 51, base: 900, trend: 12, noise: 60 }),
    },
    {
      label: 'Pages per session',
      value: '3.4',
      change: '+0.2',
      icon: 'layers',
      spark: D.series(12, { seed: 53, base: 3.1, trend: 0.03, noise: 0.15, round: false }),
      sparkType: 'line',
      color: '--ch-2',
    },
    {
      label: 'Engaged sessions',
      value: '61.8%',
      change: '+2.4 pt',
      icon: 'gauge',
      spark: D.series(12, { seed: 55, base: 58, trend: 0.3, noise: 1.5, round: false }),
      sparkType: 'bar',
      color: '--ch-3',
    },
    {
      label: 'Conversions',
      value: fmt(Math.round(1392 * k)),
      change: '−3.1%',
      trend: 'down',
      good: false,
      icon: 'target',
      spark: D.series(12, { seed: 57, base: 120, trend: -0.8, noise: 9 }),
      sparkType: 'line',
    },
  ]);
  render($('#chanSub'), `${d.unit}, stacked, ${span} days`);
  V.xy($('#chan'), {
    label: `${d.unit} sessions by channel`,
    labels: d.labels,
    stacked: true,
    legend: $('#chanL'),
    series: CHANNELS.map(([name, , color], j) => ({ name, color, type: chanType, values: d.per[j] })),
  });
}
dateRange($('#range'), {
  from: new Date(2026, 10, 21),
  to: TODAY,
  today: TODAY,
  onChange: ({ to, days, label }) => {
    span = days;
    spanEnd = to;
    showRange();
    toast(`Showing ${label}`);
  },
});
const moveChan = C.tabs($('#chanTabs'), (t) => {
  chanType = t;
  showRange();
});
showRange();

/* ---------- New and returning ---------- */
V.donut($('#visitors'), {
  label: 'New and returning visitors',
  pie: true,
  legend: $('#visitorsL'),
  items: [
    { name: 'New visitors', value: 20418, color: '--ch-1' },
    { name: 'Returning', value: 9122, color: '--ch-2' },
    { name: 'Signed-in customers', value: 2364, color: '--ch-3' },
  ],
});

/* ---------- Engagement radar ---------- */
V.radar($('#eng'), {
  label: 'Engagement scores, this period and last',
  axes: ['Scroll depth', 'Time on page', 'Pages per visit', 'Return rate', 'Goal rate', 'Shares'],
  max: 100,
  legend: $('#engL'),
  series: [
    { name: 'This period', values: [78, 71, 64, 58, 69, 46], color: '--ch-1' },
    { name: 'Last period', values: [70, 66, 61, 61, 57, 38], color: '--ch-2' },
  ],
});

/* ---------- Daily visitors for the year ---------- */
const YEAR_START = new Date(2025, 11, 29); // the Monday before Jan 1
const yearDays = Math.round((TODAY - YEAR_START) / 864e5) + 1;
const yearVals = D.series(yearDays, { seed: 61, base: 980, trend: 1.6, noise: 160, season: 210, period: 7 });
V.calendar($('#cal'), {
  label: 'Daily visitors in 2026',
  start: YEAR_START,
  values: yearVals,
  color: '--ch-1',
  unit: ' visitors',
  scale: $('#calKey'),
});
const best = yearVals.indexOf(Math.max(...yearVals));
render($('#calTop'), `${D.label(new Date(2025, 11, 29 + best))} · ${fmt(yearVals[best])}`);
render($('#calAvg'), fmt(Math.round(sumOf(yearVals) / yearVals.length)));
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
V.xy($('#weekday'), {
  label: 'Average visitors by weekday in 2026',
  labels: WEEKDAYS,
  unit: '',
  series: [
    {
      name: 'Average visitors',
      type: 'bar',
      color: '--ch-1',
      values: WEEKDAYS.map((_, d) => {
        const list = yearVals.filter((__, i) => i % 7 === d);
        return Math.round(sumOf(list) / list.length);
      }),
    },
  ],
});

/* ---------- Content performance ---------- */
const SECTIONS = [
  ['Blog', '--ch-1', 61],
  ['Product pages', '--ch-2', 67],
  ['Collections', '--ch-3', 71],
  ['Help centre', '--ch-4', 73],
];
V.scatter($('#anContent'), {
  label: 'Content performance: time on page against goal rate',
  bubble: true,
  legend: $('#anContentL'),
  x: { label: 'Average time on page (seconds)', unit: 's' },
  y: { label: 'Goal rate', pct: true },
  series: SECTIONS.map(([name, color, seed], j) => {
    const r = D.rng(seed);
    return {
      name,
      color,
      points: Array.from({ length: 7 }, (_, i) => ({
        x: Math.round(40 + j * 35 + r() * 160),
        y: +(0.6 + (j === 1 ? 2.4 : j === 2 ? 1.6 : 0.6) + r() * 2.4).toFixed(1),
        r: Math.round(400 + r() * 9000),
        label: `${name} page ${i + 1}`,
      })),
    };
  }),
});

/* ---------- Core Web Vitals ---------- */
const VITALS = [
  ['#lcp', 'LCP', 'Largest paint', 2.1, 0, 6, [2.5, 4], ' s', 1, 'Loads fast enough'],
  ['#inp', 'INP', 'Response to input', 168, 0, 800, [200, 500], ' ms', 0, 'Responds quickly'],
  ['#cls', 'CLS', 'Layout shift', 0.06, 0, 0.4, [0.1, 0.25], '', 2, 'Stays still while loading'],
];
VITALS.forEach(([sel, name, , value, min, max, [good, ok], unit, decimals]) =>
  V.gauge($(sel), {
    label: `${name}: ${value}${unit}`,
    value,
    min,
    max,
    unit,
    decimals,
    caption: name,
    bands: [
      { to: good, color: '--good' },
      { to: ok, color: '--warn' },
      { to: max, color: '--bad' },
    ],
  }),
);
render(
  $('#cwvL'),
  html`${VITALS.map(
    ([, name, what, value, , , [good], unit, decimals, note]) =>
      html`<li>
        <span class="pos">${name}</span><span><b>${what}</b><small>${note}</small></span
        ><span class="mini-v">${value.toFixed(decimals)}${unit}<small>good under ${good}${unit}</small></span>
      </li>`,
  )}`,
);

/* ---------- Top referrers ---------- */
const TYPES = { Search: 'tone-4', Social: 'tone-2', Referral: 'tone-3', Email: 'tone-1', Paid: 'tone-5' };
const REFS = [
  ['Google', 'google.com', 'Search', 14210, 34.2, 3.4],
  ['Instagram', 'instagram.com', 'Social', 4830, 52.8, 1.9],
  ['Winter newsletter', 'mail campaign', 'Email', 3920, 28.4, 5.2],
  ['Bing', 'bing.com', 'Search', 2108, 36.9, 2.8],
  ['Pinterest', 'pinterest.com', 'Social', 1940, 48.1, 2.2],
  ['The Gift Edit', 'thegiftedit.co', 'Referral', 1622, 31.5, 4.6],
  ['Holiday ads', 'paid search', 'Paid', 1504, 44.2, 3.9],
  ['DuckDuckGo', 'duckduckgo.com', 'Search', 1186, 33.0, 3.1],
  ['Reddit', 'reddit.com', 'Social', 1033, 61.4, 1.2],
  ['Home & Hearth blog', 'homeandhearth.blog', 'Referral', 884, 27.9, 5.8],
  ['TikTok', 'tiktok.com', 'Social', 812, 66.2, 0.9],
  ['Cart reminder', 'mail flow', 'Email', 640, 22.5, 8.4],
].map(([name, host, type, sessions, bounce, goal], i) => ({
  id: `ref-${i}`,
  name,
  host,
  type,
  sessions,
  bounce,
  goal,
  i,
  trend: D.series(14, { seed: 70 + i, base: 50, trend: i % 3 === 1 ? -1.2 : 1.4, noise: 6 }),
}));
table($('#refs'), {
  label: 'Top referrers',
  rows: REFS,
  pageSize: 6,
  search: { placeholder: 'Search sources', keys: ['name', 'host'] },
  filter: { key: 'type', label: 'Source type', options: ['All types', ...Object.keys(TYPES)] },
  columns: [
    {
      key: 'name',
      label: 'Source',
      sort: true,
      cell: (r) =>
        html`<span class="dt-who"
          ><span class="av ${tone(r.i)}">${dom.initials(r.name)}</span><span><b>${r.name}</b><small>${r.host}</small></span></span
        >`,
    },
    { key: 'type', label: 'Type', sort: true, hide: 'sm', cell: (r) => html`<span class="st ${TYPES[r.type]}">${r.type}</span>` },
    { key: 'sessions', label: 'Sessions', sort: true, align: 'end', cell: (r) => html`<span class="num">${fmt(r.sessions)}</span>` },
    {
      key: 'bounce',
      label: 'Bounce',
      sort: true,
      align: 'end',
      hide: 'md',
      cell: (r) => html`<span class="num">${r.bounce.toFixed(1)}%</span>`,
    },
    { key: 'goal', label: 'Goal rate', sort: true, align: 'end', cell: (r) => html`<span class="num">${r.goal.toFixed(1)}%</span>` },
    {
      key: 'trend',
      label: '14 days',
      hide: 'sm',
      align: 'end',
      cell: (r) =>
        V.inline(r.trend, {
          width: 80,
          height: 24,
          color: r.trend[13] >= r.trend[0] ? '--good' : '--bad',
          label: `${r.name}, 14-day trend`,
        }),
    },
  ],
  actions: () => [
    { id: 'copy', label: 'Copy tracking link', icon: 'copy' },
    { id: 'exclude', label: 'Exclude source', icon: 'ban', danger: true },
  ],
  onAction: (id, r) => {
    if (id === 'copy')
      navigator.clipboard?.writeText(`https://northwind.store/?utm_source=${encodeURIComponent(r.name.toLowerCase())}`).then(
        () => toast(`Link for ${r.name} copied`),
        () => toast('Copying was blocked by the browser'),
      );
    else toast(`${r.name} is left out of these reports from now on`);
  },
  empty: { title: 'No sources match', text: 'Try another name or source type.' },
});

/* ---------- Goals ---------- */
const GOALS = [
  ['Sign-ups', 82, '--ch-1', '1,640 of 2,000'],
  ['Wishlist adds', 67, '--ch-2', '4,020 of 6,000'],
  ['Newsletter', 94, '--ch-3', '2,820 of 3,000'],
];
V.radialBars($('#goals'), {
  label: 'Goals against target',
  items: GOALS.map(([name, value, color]) => ({ name, value, color })),
  center: { value: '81%', label: 'overall' },
});
render(
  $('#goalsL'),
  html`${GOALS.map(
    ([name, value, color, note]) =>
      html`<li>
        <div class="goal-t">
          <span class="sw" data-var-c="var(${color})"></span><span>${name}</span><span class="tn">${note} · ${value}%</span>
        </div>
      </li>`,
  )}`,
);

/* ---------- Top events ---------- */
V.hbar($('#events'), {
  label: 'Top events, this period and last',
  labels: ['page_view', 'scroll', 'view_item', 'add_to_cart', 'search', 'begin_checkout'],
  nameWidth: 116,
  legend: $('#eventsL'),
  series: [
    { name: 'This period', values: [61240, 38110, 21480, 5620, 4380, 3010], color: '--ch-1' },
    { name: 'Last period', values: [57390, 36020, 19870, 5940, 3960, 3180], color: '--ch-2' },
  ],
});

/* ---------- Engagement time ---------- */
const WEEK_LABELS = D.days(12 * 7, TODAY)
  .filter((_, i) => i % 7 === 6)
  .map((d) => D.label(d));
V.xy($('#time'), {
  label: 'Average engagement time per user, by week',
  labels: WEEK_LABELS,
  unit: ' s',
  legend: $('#timeL'),
  series: [
    { name: 'This year', values: D.series(12, { seed: 81, base: 150, trend: 2.4, noise: 9 }), type: 'area', color: '--ch-1' },
    { name: 'Last year', values: D.series(12, { seed: 83, base: 138, trend: 1.1, noise: 8 }), type: 'line', color: '--ch-3', dashed: true },
  ],
});

/* ---------- Site search ---------- */
const SEARCH = [
  ['linen tote', 1284, 0],
  ['gift card', 962, 0],
  ['wool throw', 711, 0],
  ['candles', 538, 0],
  ['return policy', 402, 0],
  ['oak table', 214, 1],
];
render(
  $('#search'),
  html`${SEARCH.map(
    ([term, n, none], i) =>
      html`<li>
        <span class="pos${i === 0 ? ' p1' : ''}">${i + 1}</span
        ><span
          ><b>${term}</b
          ><span
            class="meter sm"
            data-var-p="${((n / SEARCH[0][1]) * 100).toFixed(1)}%"
            data-var-c="var(${none ? '--bad' : '--ch-1'})"
          ></span></span
        ><span class="mini-v">${fmt(n)}<small>${none ? 'out of stock' : 'searches'}</small></span>
      </li>`,
  )}`,
);

const draw = (animate) => {
  drawArea(animate);
  moveInd();
  moveChan();
};
dom.onResize(area, () => draw(false));
draw(true);
