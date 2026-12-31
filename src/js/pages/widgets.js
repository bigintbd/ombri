/**
 * Widgets page (UI > Widgets): 62 ready-made cards in seven groups, drawn from the sample store so their
 * figures agree with the dashboards. Each card is plain markup on Ombri's classes (card, c-h, badges, avatars,
 * the product drawings) with Ombri.stats and Ombri.viz for figures and charts; copy a card's markup from the
 * built page or its builder below. The few interactive ones (the to-do list, follow, the survey, the currency
 * converter, dismissing the notice) work in the page and save nothing.
 * Icons used here: i-shopping-bag i-users i-receipt i-wallet i-eye i-rotate-ccw i-star i-truck i-mouse-pointer-click
 * i-repeat i-package i-timer i-target i-hard-drive i-graduation-cap i-calendar-clock i-check i-ellipsis
 * i-file-text i-image i-file-spreadsheet i-message-circle i-map-pin i-mail i-phone i-quote i-cake i-gift
 * i-user-plus i-arrow-up-right i-arrow-down-left i-credit-card i-landmark i-piggy-bank i-repeat-2 i-x
 * i-rocket i-megaphone i-smartphone i-wrench i-sparkles i-plus i-download i-send i-bell i-calendar
 */
import { PRODUCTS, ORDERS, CUSTOMERS, money, art, avatar, payTag, when, time } from '../apps/shop.js';

const { dom, toast, stats, viz: V, data: D } = window.Ombri;
const { $, $$, html, render, icon, tone, fmt, raw } = dom;

let n = 0;
/** One card: a heading row (title, optional note and a corner) and its body. */
const card = (title, note, body, { cls = '', corner = '' } = {}) => {
  n += 1;
  const id = `wg${n}`;
  return html`<article class="card wg ${cls}" aria-labelledby="${id}">
    <div class="c-h">
      <div>
        <h3 id="${id}">${title}</h3>
        ${note ? html`<p>${note}</p>` : ''}
      </div>
      ${corner}
    </div>
    ${body}
  </article>`;
};
const more = (what) =>
  html`<button type="button" class="ib wg-more" aria-label="More for ${what}" data-toast="${what}: menu actions go here">
    ${icon('ellipsis')}
  </button>`;
const bar = (pct, cls = '') =>
  html`<span
    class="wg-bar ${cls}"
    role="progressbar"
    aria-valuenow="${Math.round(pct)}"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-label="${Math.round(pct)}%"
    ><span data-var-w="${Math.min(100, pct)}%"></span
  ></span>`;
const r = D.rng(62);
// small figures (a rating, a rate) keep their decimals, or the line would jump between whole numbers
const sp = (seed, base = 100, trend = 1) => D.series(14, { seed, base, trend, noise: base * 0.12, round: base >= 50 });

/* ---------- Numbers: 12 stat cards ---------- */
const NUMBERS = [
  { label: 'Revenue today', value: '$8,412', change: '+12.4%', icon: 'wallet', spark: sp(1, 800, 12) },
  { label: 'Orders', value: '186', change: '+6.1%', icon: 'shopping-bag', spark: sp(2, 160, 2), sparkType: 'bar' },
  { label: 'New customers', value: '42', change: '+18%', icon: 'users', spark: sp(3, 30, 0.8) },
  { label: 'Average order', value: '$65.64', change: '−1.4%', trend: 'down', good: false, icon: 'receipt', spark: sp(4, 66, -0.2) },
  { label: 'Visitors', value: '12.8k', change: '+9.2%', icon: 'eye', spark: sp(5, 900, 18), sparkType: 'line' },
  { label: 'Refund rate', value: '1.9%', change: '−0.4 pt', trend: 'down', good: true, icon: 'rotate-ccw', spark: sp(6, 3, -0.06) },
  { label: 'Review score', value: '4.7', change: '+0.1', icon: 'star', spark: sp(7, 4.5, 0.01), sparkType: 'line' },
  { label: 'On-time delivery', value: '96.4%', change: '+1.2 pt', icon: 'truck', spark: sp(8, 94, 0.15) },
  { label: 'Conversion', value: '3.82%', change: '+0.4 pt', icon: 'mouse-pointer-click', spark: sp(9, 3.4, 0.03), sparkType: 'line' },
  { label: 'Returning buyers', value: '38%', change: 'No change', trend: 'flat', icon: 'repeat', spark: sp(10, 38, 0) },
  {
    label: 'Items in stock',
    value: '4,127',
    change: '−212',
    trend: 'down',
    good: false,
    icon: 'package',
    spark: sp(11, 4300, -14),
    sparkType: 'bar',
  },
  { label: 'Reply time', value: '1 h 12 m', change: '−18 m', trend: 'down', good: true, icon: 'timer', spark: sp(12, 90, -1.5) },
];
render(
  $('#wgNum'),
  html`${NUMBERS.map(() => {
    n += 1;
    return html`<article class="card wg wg-stat" aria-label="Stat card ${n}"></article>`;
  })}`,
);
$$('#wgNum .wg-stat').forEach((host, i) => {
  stats(host, [{ ...NUMBERS[i], note: i % 3 === 0 ? 'Compared with yesterday' : '' }]);
  host.setAttribute('aria-label', NUMBERS[i].label);
});

/* ---------- Goals and progress: 8 ---------- */
const goalEl = $('#wgGoal');
render(
  goalEl,
  html`
    ${card(
      'December sales goal',
      '$186,400 of $240,000',
      html`<p class="wg-big tn">78<small>%</small></p>
        ${bar(78)}
        <p class="wg-foot"><span>11 days left</span><span class="tn">$4,870 a day to go</span></p>`,
      { corner: more('December sales goal') },
    )}
    ${card(
      'Storage',
      '38.2 GB of 50 GB used',
      html`<div class="wg-ringrow">
        <span class="wg-ring" role="img" aria-label="76% used" data-var-p="76"><b class="tn">76%</b></span>
        <ul class="wg-keys">
          <li><i class="k1"></i>Pictures<b class="tn">24.1 GB</b></li>
          <li><i class="k2"></i>Files<b class="tn">9.6 GB</b></li>
          <li><i class="k3"></i>Backups<b class="tn">4.5 GB</b></li>
        </ul>
      </div>`,
    )}
    ${card(
      'Finish your profile',
      '3 of 5 done',
      html`<ul class="wg-check">
        <li class="is-done">${icon('check')}Add a photo</li>
        <li class="is-done">${icon('check')}Verify your email</li>
        <li class="is-done">${icon('check')}Turn on two-step sign-in</li>
        <li>${icon('check')}<a href="settings.html">Add a phone number</a></li>
        <li>${icon('check')}<a href="settings.html">Set your time zone</a></li>
      </ul>`,
    )}
    ${card('Quarter target', 'Net revenue against plan', html`<div class="chart wg-ch" id="wgGauge"></div>`)}
    ${card('Team targets', 'Calls, demos and deals this week', html`<div class="chart wg-ch" id="wgRings"></div>`)}
    ${card(
      'Course progress',
      'Shop basics · 6 lessons',
      html`<div class="wg-steps" role="list">
          ${['Set up', 'Products', 'Payments', 'Shipping', 'Taxes', 'Launch'].map(
            (s, i) =>
              html`<span role="listitem" class="wg-step${i < 4 ? ' is-done' : i === 4 ? ' is-now' : ''}"
                ><span class="visually-hidden">${i < 4 ? 'Done: ' : i === 4 ? 'Now: ' : 'Next: '}</span>${s}</span
              >`,
          )}
        </div>
        <p class="wg-foot"><span>Lesson 5 of 6</span><a href="faq.html">Carry on</a></p>`,
      { corner: html`<span class="wg-ic tone-3" data-shape="flower" aria-hidden="true">${icon('graduation-cap')}</span>` },
    )}
    ${card(
      'Orders shipped on time',
      'Past 30 days',
      html`<p class="wg-big tn">96.4<small>%</small></p>
        <div class="wg-split">
          <span><b class="tn">1,284</b><small>On time</small></span>
          <span><b class="tn">48</b><small>Late</small></span>
          <span><b class="tn">3</b><small>Lost</small></span>
        </div>
        ${bar(96.4, 'is-ok')}`,
    )}
    ${card(
      'Plan renews',
      'Team plan · $49 a month',
      html`<div class="wg-count" role="timer" aria-label="Renews in 12 days">
          ${[
            ['12', 'days'],
            ['04', 'hours'],
            ['37', 'minutes'],
          ].map(([v, u]) => html`<span><b class="tn">${v}</b><small>${u}</small></span>`)}
        </div>
        <p class="wg-foot"><span>Jan 1, 2027</span><a href="pricing.html">Change plan</a></p>`,
      { corner: html`<span class="wg-ic tone-2" data-shape="cookie" aria-hidden="true">${icon('calendar-clock')}</span>` },
    )}
  `,
);
V.gauge($('#wgGauge'), {
  value: 72,
  min: 0,
  max: 100,
  unit: '%',
  label: 'Quarter target, 72% reached',
  caption: '$302k of $420k',
  bands: [
    { to: 50, color: '--bad' },
    { to: 80, color: '--warn' },
    { to: 100, color: '--ok' },
  ],
});
V.radialBars($('#wgRings'), {
  label: 'Team targets',
  center: { value: '81%', label: 'average' },
  items: [
    { name: 'Calls', value: 92, color: '--ch-1' },
    { name: 'Demos', value: 76, color: '--ch-2' },
    { name: 'Deals', value: 64, color: '--ch-3' },
  ],
});

/* ---------- Charts: 10 ---------- */
const DAYS14 = D.days(14).map((d) => D.label(d));
render(
  $('#wgChart'),
  html`
    ${card('Revenue', 'Past 14 days', html`<div class="chart wg-ch" id="wgArea"></div>`, { corner: html`<b class="wg-corner tn">$96.2k</b>` })}
    ${card('Orders by day', 'This week against last', html`<div class="chart wg-ch" id="wgBars"></div>`)}
    ${card(
      'Traffic sources',
      'Visits this month',
      html`<div class="wg-dn">
        <div class="chart wg-ch" id="wgDonut"></div>
        <ul class="rl wg-lgd" id="wgDonutL"></ul>
      </div>`,
    )}
    ${card('Devices', 'Share of orders', html`<div class="chart wg-ch" id="wgPie"></div>`)}
    ${card('Checkout funnel', 'Visitors to paid orders', html`<div class="chart wg-ch wg-ch-tall" id="wgFunnel"></div>`)}
    ${card('Busiest hours', 'Orders by weekday and hour', html`<div class="chart wg-ch" id="wgHeat"></div>`)}
    ${card('Channel strengths', 'Scored out of 100', html`<div class="chart wg-ch wg-ch-tall" id="wgRadar"></div>`)}
    ${card('Top collections', 'Revenue this month', html`<div class="chart wg-ch wg-ch-tall" id="wgHbar"></div>`)}
    ${card('Price and rating', 'Each dot is a product', html`<div class="chart wg-ch wg-ch-tall" id="wgScatter"></div>`)}
    ${card('Visitors by country', 'Past 7 days', html`<div class="chart wg-ch wg-ch-map" id="wgMap"></div>`, { cls: 'wg-wide' })}
  `,
);
V.xy($('#wgArea'), {
  labels: DAYS14,
  series: [{ name: 'Revenue', values: sp(21, 6800, 60), type: 'area', color: '--ch-1' }],
  money: true,
  label: 'Revenue, past 14 days',
});
V.xy($('#wgBars'), {
  labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  series: [
    { name: 'This week', values: [142, 168, 151, 189, 204, 236, 178], type: 'bar', color: '--ch-1' },
    { name: 'Last week', values: [131, 149, 160, 171, 182, 210, 169], type: 'line', dashed: true, color: '--ch-3' },
  ],
  label: 'Orders by day',
});
V.donut($('#wgDonut'), {
  label: 'Traffic sources',
  legend: $('#wgDonutL'),
  center: { value: '48.2k', label: 'visits' },
  items: [
    { name: 'Search', value: 18400, color: '--ch-1' },
    { name: 'Direct', value: 12100, color: '--ch-2' },
    { name: 'Social', value: 9800, color: '--ch-3' },
    { name: 'Email', value: 7900, color: '--ch-4' },
  ],
});
V.donut($('#wgPie'), {
  pie: true,
  label: 'Orders by device',
  unit: '%',
  items: [
    { name: 'Phone', value: 61, color: '--ch-1' },
    { name: 'Computer', value: 31, color: '--ch-2' },
    { name: 'Tablet', value: 8, color: '--ch-3' },
  ],
});
V.funnel($('#wgFunnel'), {
  label: 'Checkout funnel',
  steps: [
    { name: 'Visited', value: 48200 },
    { name: 'Viewed a product', value: 21900 },
    { name: 'Added to bag', value: 6400 },
    { name: 'Checked out', value: 2410 },
    { name: 'Paid', value: 1842 },
  ],
});
V.heatmap($('#wgHeat'), {
  label: 'Orders by weekday and hour',
  rows: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
  cols: Array.from({ length: 12 }, (_, i) => `${8 + i}`),
  values: Array.from({ length: 7 }, (_, d) =>
    Array.from({ length: 12 }, (_, h) => Math.round(8 + Math.sin((h / 11) * Math.PI) * 22 + (d > 4 ? 10 : 0) + r() * 8)),
  ),
  colEvery: 3,
});
V.radar($('#wgRadar'), {
  label: 'Channel strengths',
  max: 100,
  axes: ['Reach', 'Conversion', 'Order size', 'Loyalty', 'Cost'],
  series: [
    { name: 'Online store', values: [82, 74, 68, 77, 61], color: '--ch-1' },
    { name: 'Marketplace', values: [94, 58, 52, 40, 72], color: '--ch-2' },
  ],
});
const byCat = {};
PRODUCTS.forEach((p) => (byCat[p.cat] = (byCat[p.cat] || 0) + p.revenue));
const cats = Object.entries(byCat)
  .sort((a, b) => b[1] - a[1])
  .slice(0, 6);
V.hbar($('#wgHbar'), {
  labels: cats.map((c) => c[0]),
  series: [{ name: 'Revenue', values: cats.map((c) => Math.round(c[1] / 10)), color: '--ch-1' }],
  money: true,
  label: 'Revenue by collection',
});
V.scatter($('#wgScatter'), {
  label: 'Price against rating',
  x: { label: 'Price', money: true },
  y: { label: 'Rating' },
  series: [{ name: 'Products', color: '--ch-2', points: PRODUCTS.map((p) => ({ x: p.price, y: p.rating, label: p.name })) }],
});
V.worldmap($('#wgMap'), {
  label: 'Visitors by country',
  items: [
    { code: 'GB', value: 4210 },
    { code: 'US', value: 3380 },
    { code: 'DE', value: 1620 },
    { code: 'FR', value: 1240 },
    { code: 'NL', value: 980 },
    { code: 'ES', value: 760 },
    { code: 'JP', value: 540 },
    { code: 'AU', value: 410 },
  ],
});

/* ---------- Lists and feeds: 10 ---------- */
const top = PRODUCTS.slice()
  .sort((a, b) => b.revenue - a.revenue)
  .slice(0, 5);
const recent = ORDERS.slice(0, 5);
const best = CUSTOMERS.slice()
  .sort((a, b) => b.spent - a.spent)
  .slice(0, 5);
const TODO = [
  ['Reply to Leo about the replacement', true],
  ['Approve the January newsletter', false],
  ['Restock Herb seed kit', false],
  ['Check the DPD late deliveries', false],
  ['Send Loom Works their invoice', true],
];
render(
  $('#wgList'),
  html`
    ${card(
      'Best sellers',
      'By revenue this month',
      html`<ol class="wg-rows">
        ${top.map(
          (p, i) =>
            html`<li>
              <span class="wg-rank tn">${i + 1}</span>${art(p, 'art-sm')}
              <span class="wg-rt"><a href="product.html?id=${p.id}">${p.name}</a><small>${fmt(p.sold)} sold</small></span>
              <b class="tn">${money(p.revenue, 0)}</b>
            </li>`,
        )}
      </ol>`,
      { corner: more('Best sellers') },
    )}
    ${card(
      'Latest orders',
      'Updated a minute ago',
      html`<ul class="wg-rows">
        ${recent.map(
          (o) =>
            html`<li>
              ${avatar(o.who)}
              <span class="wg-rt"
                ><a href="order.html?id=${o.id}">${o.no} · ${o.who.name}</a><small>${when(o.date)} · ${time(o.date)}</small></span
              >
              <span class="wg-re"><b class="tn">${money(o.total)}</b>${payTag(o.pay)}</span>
            </li>`,
        )}
      </ul>`,
      { cls: 'wg-w2', corner: html`<a class="wg-link" href="orders.html">All orders</a>` },
    )}
    ${card(
      'Top customers',
      'By money spent',
      html`<ul class="wg-rows">
        ${best.map(
          (c) =>
            html`<li>
              ${avatar(c)}
              <span class="wg-rt"><a href="customer.html?id=${c.id}">${c.name}</a>${bar((c.spent / best[0].spent) * 100)}</span>
              <b class="tn">${money(c.spent, 0)}</b>
            </li>`,
        )}
      </ul>`,
    )}
    ${card(
      'To do',
      html`<span id="wgTodoN"></span>`,
      html`<ul class="wg-todo" id="wgTodo">
          ${TODO.map(
            ([t, done], i) =>
              html`<li>
                <input class="form-check-input" type="checkbox" id="wgT${i}" ${raw(done ? 'checked' : '')} /><label for="wgT${i}"
                  >${t}</label
                >
              </li>`,
          )}
        </ul>
        <form class="wg-add" id="wgTodoAdd">
          <label class="visually-hidden" for="wgTodoIn">New task</label>
          <input class="form-control form-control-sm" id="wgTodoIn" placeholder="Add a task" autocomplete="off" />
          <button class="btn btn-sm btn-soft-accent" type="submit" aria-label="Add task">${icon('plus')}</button>
        </form>`,
    )}
    ${card(
      'Team online',
      '4 of 7 working now',
      html`<ul class="wg-rows">
        ${[
          ['Maya Reyes', 'Sales lead', 'on'],
          ['Leo Kim', 'Support', 'on'],
          ['Sara Patel', 'Finance', 'away'],
          ['Ben Adeyemi', 'Support', 'on'],
          ['Hana Novak', 'Warehouse', 'off'],
        ].map(
          ([name, role, st], i) =>
            html`<li>
              <span class="wg-av">${avatar({ name, i: i + 3 })}<i class="wg-st is-${st}" aria-hidden="true"></i></span>
              <span class="wg-rt"><b>${name}</b><small>${role}</small></span>
              <span class="wg-stt">${st === 'on' ? 'Online' : st === 'away' ? 'Away' : 'Offline'}</span>
            </li>`,
        )}
      </ul>`,
    )}
    ${card(
      'Coming up',
      'Your next 4 events',
      html`<ul class="wg-rows wg-cal">
        ${[
          ['Dec', '21', 'Supplier call with Loom Works', '10:00 · 30 min'],
          ['Dec', '22', 'Photo shoot for spring', '13:30 · Studio 2'],
          ['Dec', '23', 'Warehouse stock count', 'All day'],
          ['Jan', '02', 'Quarterly review', '09:00 · Board room'],
        ].map(
          ([m, d, t, s]) =>
            html`<li>
              <span class="wg-date"><small>${m}</small><b class="tn">${d}</b></span>
              <span class="wg-rt"><b>${t}</b><small>${s}</small></span>
            </li>`,
        )}
      </ul>`,
      { corner: html`<a class="wg-link" href="calendar.html">Calendar</a>` },
    )}
    ${card(
      'Recent files',
      'Shared with the team',
      html`<ul class="wg-rows">
        ${[
          ['file-text', 'Spring catalogue.pdf', '4.2 MB · Maya', 1],
          ['image', 'Linen tote, sand.jpg', '1.8 MB · Leo', 2],
          ['file-spreadsheet', 'December stock.xlsx', '96 KB · Sara', 3],
          ['file-text', 'Returns policy.docx', '42 KB · Alex', 4],
        ].map(
          ([ic, name, meta, t]) =>
            html`<li>
              <span class="wg-ic ${tone(t)}" data-shape="soft" aria-hidden="true">${icon(ic)}</span>
              <span class="wg-rt"><a href="file-manager.html">${name}</a><small>${meta}</small></span>
              <button type="button" class="ib" aria-label="Download ${name}" data-toast="Downloads are a sample">
                ${icon('download')}
              </button>
            </li>`,
        )}
      </ul>`,
    )}
    ${card(
      'Messages',
      '3 unread',
      html`<ul class="wg-rows wg-msgs">
        ${[
          ['Priya Nair', 'Can I change the colour on my order?', '2 min', true],
          ['Tom Okafor', 'The lamp arrived, it’s lovely, thank you!', '1 h', true],
          ['Mia Reyes', 'Do you ship to Iceland?', '3 h', true],
          ['Kenji Sato', 'Thanks, that fixed it.', 'Yesterday', false],
        ].map(
          ([who, text, ago, unread], i) =>
            html`<li class="${unread ? 'is-unread' : ''}">
              ${avatar({ name: who, i })}
              <span class="wg-rt"><a href="chat.html">${who}</a><small>${text}</small></span>
              <small class="wg-ago">${ago}</small>
            </li>`,
        )}
      </ul>`,
      { cls: 'wg-w2', corner: html`<a class="wg-link" href="chat.html">Open chat</a>` },
    )}
    ${card(
      'Top countries',
      'Orders this month',
      html`<ul class="wg-rows">
        ${[
          ['GB', 'United Kingdom', 412],
          ['US', 'United States', 288],
          ['DE', 'Germany', 151],
          ['FR', 'France', 97],
          ['NL', 'Netherlands', 64],
        ].map(
          ([code, name, v]) =>
            html`<li>
              <span class="wg-cc">${code}</span>
              <span class="wg-rt"><b>${name}</b>${bar((v / 412) * 100)}</span>
              <b class="tn">${v}</b>
            </li>`,
        )}
      </ul>`,
    )}
    ${card(
      'Activity',
      'Today',
      html`<ul class="tl wg-tl">
        <li>
          <span class="tl-t">15:02</span><span class="tl-d" aria-hidden="true"></span
          ><span><b>Order #4931 paid</b><small>Priya Nair · $248.00</small></span>
        </li>
        <li>
          <span class="tl-t">13:40</span><span class="tl-d" aria-hidden="true"></span
          ><span><b>6 orders shipped</b><small>Leo Kim · DPD</small></span>
        </li>
        <li>
          <span class="tl-t">11:12</span><span class="tl-d" aria-hidden="true"></span
          ><span><b>Price changed</b><small>Linen tote · $38 to $34</small></span>
        </li>
        <li class="next">
          <span class="tl-t">17:00</span><span class="tl-d" aria-hidden="true"></span
          ><span><b>Courier collection</b><small>Expected</small></span>
        </li>
      </ul>`,
    )}
  `,
);
const todoN = () => {
  const all = $$('#wgTodo input');
  render($('#wgTodoN'), `${all.filter((x) => x.checked).length} of ${all.length} done`);
};
$('#wgTodo').addEventListener('change', todoN);
$('#wgTodoAdd').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#wgTodoIn');
  const text = input.value.trim();
  if (!text) return input.focus();
  const i = $$('#wgTodo li').length;
  $('#wgTodo').append(html`<li><input class="form-check-input" type="checkbox" id="wgT${i}" /><label for="wgT${i}">${text}</label></li>`);
  input.value = '';
  todoN();
  return undefined;
});
todoN();

/* ---------- People: 6 ---------- */
const FOLLOWERS = 1284;
render(
  $('#wgPpl'),
  html`
    ${card(
      'Profile',
      '',
      html`<div class="wg-prof">
        <span class="wg-cover" aria-hidden="true"></span>
        <span class="wg-face" aria-hidden="true">${raw(window.Ombri.faces.face('Alex Morgan'))}</span>
        <b class="wg-name">Alex Morgan</b><small>Owner · Northwind</small>
        <div class="wg-split">
          <span><b class="tn">96</b><small>Orders</small></span>
          <span><b class="tn" id="wgFolN">${fmt(FOLLOWERS)}</b><small>Followers</small></span>
          <span><b class="tn">4.9</b><small>Rating</small></span>
        </div>
        <button type="button" class="btn btn-accent btn-sm" id="wgFollow" aria-pressed="false">
          ${icon('user-plus')}<span>Follow</span>
        </button>
      </div>`,
      { cls: 'wg-prof-card' },
    )}
    ${card(
      'Contact',
      'Account manager',
      html`<div class="wg-contact">
          ${avatar({ name: 'Sara Patel', i: 2 }, 'av-lg')}
          <span class="wg-rt"><b>Sara Patel</b><small>Finance · Leeds</small></span>
        </div>
        <ul class="wg-kv">
          <li>${icon('mail')}<a href="mailto:sara@northwind.example">sara@northwind.example</a></li>
          <li>${icon('phone')}<a href="tel:+447700900123">+44 7700 900123</a></li>
          <li>${icon('map-pin')}<span>12 Mill Lane, Leeds</span></li>
        </ul>`,
    )}
    ${card(
      'Your team',
      '7 people · 2 invites waiting',
      html`<div class="avs wg-avs">
          ${['Maya Reyes', 'Leo Kim', 'Sara Patel', 'Ben Adeyemi', 'Hana Novak'].map((name, i) => avatar({ name, i }))}<span
            class="av wg-plus"
            >+2</span
          >
        </div>
        <div class="wg-split">
          <span><b class="tn">3</b><small>Admins</small></span>
          <span><b class="tn">4</b><small>Staff</small></span>
          <span><b class="tn">2</b><small>Invited</small></span>
        </div>
        <a class="btn btn-sm btn-soft-accent" href="roles.html">${icon('user-plus')}Invite people</a>`,
    )}
    ${card(
      'What customers say',
      '',
      html`<figure class="wg-quote">
        <span class="wg-qi" aria-hidden="true">${icon('quote')}</span>
        <blockquote>The throw is even softer than it looks. Packed beautifully, and it came in two days.</blockquote>
        <figcaption>
          ${avatar({ name: 'Hana Novak', i: 4 })}<span class="wg-rt"><b>Hana Novak</b><small>Bought the Wool throw</small></span>
        </figcaption>
      </figure>`,
    )}
    ${card(
      'Celebrations',
      'This week',
      html`<ul class="wg-rows">
        <li>
          <span class="wg-ic tone-4" data-shape="flower" aria-hidden="true">${icon('cake')}</span
          ><span class="wg-rt"><b>Leo Kim’s birthday</b><small>Tomorrow</small></span
          ><button type="button" class="btn btn-sm btn-light" data-toast="Card sent to Leo (sample)">Send a card</button>
        </li>
        <li>
          <span class="wg-ic tone-1" data-shape="cookie" aria-hidden="true">${icon('gift')}</span
          ><span class="wg-rt"><b>Maya’s 3 years at Northwind</b><small>Friday</small></span
          ><button type="button" class="btn btn-sm btn-light" data-toast="Note sent to Maya (sample)">Say thanks</button>
        </li>
      </ul>`,
    )}
    ${card(
      'Invite a friend',
      'Give $20, get $20',
      html`<p class="wg-txt">When a friend opens a store with your link, you both get $20 off your next bill.</p>
        <div class="wg-copy">
          <code id="wgRef">ombri.app/r/alex-7f3a</code>
          <button type="button" class="btn btn-sm btn-accent" data-copy="wgRef">Copy link</button>
        </div>`,
      { cls: 'wg-tinted' },
    )}
  `,
);
const follow = $('#wgFollow');
follow.addEventListener('click', () => {
  const on = follow.getAttribute('aria-pressed') !== 'true';
  follow.setAttribute('aria-pressed', String(on));
  follow.classList.toggle('btn-accent', !on);
  follow.classList.toggle('btn-outline-neutral', on);
  render($('span', follow), on ? 'Following' : 'Follow');
  render($('#wgFolN'), fmt(FOLLOWERS + (on ? 1 : 0)));
});

/* ---------- Money: 8 ---------- */
const RATES = { USD: 1, EUR: 0.92, GBP: 0.79, JPY: 151.4, BDT: 117.5 };
render(
  $('#wgMoneyGrid'),
  html`
    ${card(
      'Balance',
      'Available to pay out',
      html`<p class="wg-big tn">$12,408<small>.62</small></p>
        <div class="wg-bank" aria-label="Business card ending 4242" role="img">
          <span class="wg-chip" aria-hidden="true"></span>
          <span class="wg-num tn">•••• 4242</span>
          <span class="wg-cn">Northwind Ltd</span><span class="wg-exp tn">09/29</span>
        </div>`,
      { corner: more('Balance') },
    )}
    ${card(
      'Transactions',
      'Latest 4',
      html`<ul class="wg-rows">
        ${[
          ['in', 'Payout from card sales', 'Dec 19', 4812.4],
          ['out', 'DPD shipping', 'Dec 18', -642.1],
          ['out', 'Loom Works · stock', 'Dec 17', -2140],
          ['in', 'Marketplace sales', 'Dec 16', 1268.3],
        ].map(
          ([dir, t, d, v]) =>
            html`<li>
              <span class="wg-io is-${dir}" aria-hidden="true">${icon(dir === 'in' ? 'arrow-down-left' : 'arrow-up-right')}</span>
              <span class="wg-rt"><b>${t}</b><small>${d}</small></span>
              <b class="tn wg-amt is-${dir}">${v > 0 ? '+' : ''}${money(v)}</b>
            </li>`,
        )}
      </ul>`,
    )}
    ${card(
      'Monthly budget',
      '$7,820 of $10,000 spent',
      html`<ul class="wg-budget">
        ${[
          ['Stock', 4200, 5000],
          ['Shipping', 1680, 2000],
          ['Ads', 1340, 1500],
          ['Software', 600, 1500],
        ].map(
          ([k, v, max]) =>
            html`<li>
              <span class="wg-bl"><b>${k}</b><small class="tn">${money(v, 0)} of ${money(max, 0)}</small></span>
              ${bar((v / max) * 100, v / max > 0.85 ? 'is-warn' : '')}
            </li>`,
        )}
      </ul>`,
    )}
    ${card(
      'Invoice due',
      'INV-2041 · Loom Works',
      html`<p class="wg-big tn">$3,240<small>.00</small></p>
        <p class="wg-due"><span class="badge badge-dot rounded-pill badge-soft-caution">Due in 3 days</span><span>Dec 23</span></p>
        <div class="wg-btns">
          <a class="btn btn-sm btn-accent" href="invoice.html">View invoice</a
          ><button type="button" class="btn btn-sm btn-light" data-toast="Reminder sent to Loom Works (sample)">
            ${icon('send')}Remind
          </button>
        </div>`,
    )}
    ${card(
      'Next payouts',
      'To the account ending 0921',
      html`<ul class="wg-rows">
        ${[
          ['Mon', 'Dec 22', 1840.2],
          ['Tue', 'Dec 23', 2210.75],
          ['Wed', 'Dec 24', 960.0],
        ].map(
          ([d, date, v]) =>
            html`<li>
              <span class="wg-date"><small>${d}</small><b class="tn">${date.split(' ')[1]}</b></span>
              <span class="wg-rt"><b>${date}</b><small>Card and wallet sales</small></span>
              <b class="tn">${money(v)}</b>
            </li>`,
        )}
      </ul>`,
      { corner: html`<span class="wg-ic tone-2" data-shape="cookie" aria-hidden="true">${icon('landmark')}</span>` },
    )}
    ${card(
      'Currency',
      'Today’s rates, sample',
      html`<form class="wg-fx" id="wgFx">
        <label class="form-label" for="wgFxAmt">Amount in US dollars</label>
        <input class="form-control" id="wgFxAmt" type="number" min="0" step="0.01" value="100" inputmode="decimal" />
        <label class="form-label" for="wgFxTo">Into</label>
        <select class="form-select" id="wgFxTo">
          ${Object.keys(RATES)
            .filter((c) => c !== 'USD')
            .map((c) => html`<option value="${c}">${c}</option>`)}
        </select>
        <output class="wg-fx-out tn" id="wgFxOut" for="wgFxAmt wgFxTo" aria-live="polite"></output>
      </form>`,
    )}
    ${card(
      'Your plan',
      '',
      html`<p class="wg-plan"><b>Team</b><span class="badge rounded-pill badge-soft-accent">Monthly</span></p>
        <p class="wg-big tn">$49<small> a month</small></p>
        <ul class="wg-check wg-check-sm">
          <li class="is-done">${icon('check')}Up to 10 people</li>
          <li class="is-done">${icon('check')}Unlimited products</li>
          <li class="is-done">${icon('check')}Saved views and exports</li>
        </ul>
        <a class="btn btn-sm btn-outline-neutral" href="pricing.html">Compare plans</a>`,
    )}
    ${card(
      'Savings pot',
      'For the new warehouse shelves',
      html`<div class="wg-ringrow">
        <span class="wg-ring is-alt" role="img" aria-label="62% saved" data-var-p="62"><b class="tn">62%</b></span>
        <div class="wg-rt">
          <b class="tn">$6,200 saved</b><small>of $10,000</small><small>$500 added each week</small><small>Full by Feb 14</small>
        </div>
      </div>`,
      { corner: html`<span class="wg-ic tone-4" data-shape="flower" aria-hidden="true">${icon('piggy-bank')}</span>` },
    )}
  `,
);
const fx = () => {
  const v = Number($('#wgFxAmt').value) || 0;
  const to = $('#wgFxTo').value;
  render($('#wgFxOut'), `${new Intl.NumberFormat('en-US', { style: 'currency', currency: to }).format(v * RATES[to])}`);
};
$('#wgFx').addEventListener('input', fx);
$('#wgFx').addEventListener('submit', (e) => e.preventDefault());
fx();

/* ---------- Actions and notices: 8 ---------- */
render(
  $('#wgAct'),
  html`
    ${card(
      'Grow with Business',
      'Lower card fees and a second warehouse',
      html`<p class="wg-txt">Stores your size save about $210 a month on fees with Business.</p>
        <a class="btn btn-sm btn-light" href="pricing.html">${icon('rocket')}See Business</a>`,
      { cls: 'wg-hero' },
    )}
    ${card(
      'Announcement',
      'From the Ombri team',
      html`<p class="wg-txt">Saved views are here: keep a search, filter and sort on any list under a name.</p>
        <div class="wg-btns">
          <a class="btn btn-sm btn-soft-accent" href="tables-data.html">Try it</a
          ><button type="button" class="btn btn-sm btn-link" data-dismiss-card>Dismiss</button>
        </div>`,
      { corner: html`<span class="wg-ic tone-1" data-shape="cookie" aria-hidden="true">${icon('megaphone')}</span>` },
    )}
    ${card(
      'No discounts yet',
      '',
      html`<div class="empty wg-empty">
        <span class="empty-pic" data-scene="sprout"></span>
        <b>Start a winter sale</b>
        <p>Make a code customers type at checkout, or a price cut on a collection.</p>
        <button type="button" class="btn btn-sm btn-accent" data-toast="Discounts are a sample page">${icon('plus')}Make a discount</button>
      </div>`,
    )}
    ${card(
      'How likely are you to recommend us?',
      '0 is not at all, 10 is very likely',
      html`<div class="wg-nps" role="radiogroup" aria-label="Score from 0 to 10" id="wgNps">
          ${Array.from({ length: 11 }, (_, i) => html`<button type="button" role="radio" aria-checked="false" data-v="${i}">${i}</button>`)}
        </div>
        <p class="wg-foot"><span>Not likely</span><span>Very likely</span></p>
        <p class="wg-thanks" id="wgNpsSay" aria-live="polite"></p>`,
    )}
    ${card(
      'Get the app',
      'Orders and alerts on your phone',
      html`<div class="wg-app">
        <span class="wg-phone" aria-hidden="true">${icon('smartphone', '')}</span>
        <div class="wg-btns wg-col">
          <button type="button" class="btn btn-sm btn-neutral" data-toast="App stores are a sample">${icon('download')}iPhone</button>
          <button type="button" class="btn btn-sm btn-neutral" data-toast="App stores are a sample">${icon('download')}Android</button>
        </div>
      </div>`,
    )}
    ${card(
      'Planned maintenance',
      'Sunday, Dec 28 · 02:00 to 03:00',
      html`<p class="wg-txt">Checkout keeps working. The dashboard may be slow for a few minutes.</p>
        <button type="button" class="btn btn-sm btn-light" data-toast="We’ll remind you on Saturday (sample)">
          ${icon('bell')}Remind me
        </button>`,
      { cls: 'wg-warn', corner: html`<span class="wg-ic" data-shape="soft" aria-hidden="true">${icon('wrench')}</span>` },
    )}
    ${card(
      'Rate your last delivery',
      'Order #4910 · arrived Friday',
      html`<div class="wg-rate" role="radiogroup" aria-label="Stars" id="wgRate">
          ${[1, 2, 3, 4, 5].map((s) => html`<button type="button" role="radio" aria-checked="false" aria-label="${s} ${s === 1 ? 'star' : 'stars'}" data-v="${s}">${icon('star')}</button>`)}
        </div>
        <p class="wg-thanks" id="wgRateSay" aria-live="polite"></p>`,
    )}
    ${card(
      'Quick actions',
      '',
      html`<div class="wg-quick">
        ${[
          ['plus', 'New product', 'product-edit.html'],
          ['receipt', 'New invoice', 'invoice-edit.html'],
          ['user-plus', 'Add customer', 'customer-edit.html'],
          ['send', 'Send email', 'email.html'],
          ['calendar', 'Plan event', 'calendar.html'],
          ['sparkles', 'Customize', '#'],
        ].map(([ic, t, href], i) =>
          href === '#'
            ? html`<button type="button" class="wg-q" data-customizer-open>
                <span class="wg-ic ${tone(i)}" data-shape="cookie" aria-hidden="true">${icon(ic)}</span>${t}
              </button>`
            : html`<a class="wg-q" href="${href}"
                ><span class="wg-ic ${tone(i)}" data-shape="cookie" aria-hidden="true">${icon(ic)}</span>${t}</a
              >`,
        )}
      </div>`,
    )}
  `,
);
const pickOne = (box, say, words) =>
  box.addEventListener('click', (e) => {
    const b = e.target.closest('[data-v]');
    if (!b) return;
    const v = Number(b.dataset.v);
    $$('[data-v]', box).forEach((x) => {
      x.setAttribute('aria-checked', String(x === b));
      x.classList.toggle('is-lit', Number(x.dataset.v) <= v);
    });
    render(say, words(v));
  });
pickOne($('#wgNps'), $('#wgNpsSay'), (v) =>
  v >= 9 ? 'Thank you! We’re glad you like it.' : v >= 7 ? 'Thanks. What would make it a 10?' : 'Thanks for telling us. We’ll be in touch.',
);
pickOne($('#wgRate'), $('#wgRateSay'), (v) => `You gave ${v} ${v === 1 ? 'star' : 'stars'}. Thanks!`);
$('#wgAct').addEventListener('click', (e) => {
  const b = e.target.closest('[data-dismiss-card]');
  if (!b) return;
  const c = b.closest('.card');
  const next = c.nextElementSibling || c.previousElementSibling;
  c.hidden = true;
  next?.querySelector('a, button')?.focus();
  toast('Announcement dismissed', {
    undo: () => {
      c.hidden = false;
      b.focus();
    },
  });
});

render($('#wgSum'), `${$$('.wg').length} ready-made cards to copy into any dashboard`);
window.Ombri.enhance(document.querySelector('main') || document);
