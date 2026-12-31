/**
 * Docs, Charts page: one short, complete example for each kind of chart, plus stat cards.
 */
const { viz, stats, dom, toast } = window.Ombri;
const { $ } = dom;

// #region xy
viz.xy($('#dxXy'), {
  label: 'Sales and conversion by month',
  labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
  money: true,
  series: [
    { name: 'Sales', values: [42, 48, 45, 53, 58, 61], type: 'bar', color: '--ch-1' },
    { name: 'Last year', values: [38, 41, 44, 46, 49, 52], type: 'line', color: '--ch-3', dashed: true },
  ],
  legend: $('#dxXyLegend'),
});
// #endregion xy

// #region donut
viz.donut($('#dxDonut'), {
  label: 'Orders by channel',
  items: [
    { name: 'Online store', value: 620, color: '--ch-1' },
    { name: 'Marketplace', value: 310, color: '--ch-2' },
    { name: 'Showroom', value: 140, color: '--ch-3' },
  ],
  center: { value: '1,070', label: 'orders' },
  legend: $('#dxDonutLegend'),
});
// #endregion donut

// #region bloom
const hours = Array.from({ length: 24 }, (_, h) => Math.round(4 + 30 * Math.exp(-((h - 13) ** 2) / 18)));
viz.bloom($('#dxBloom'), {
  label: 'Orders by hour today',
  values: hours,
  labels: hours.map((_, h) => `${String(h).padStart(2, '0')}:00`),
  now: 15,
  unit: 'orders',
  slot: 'Hour',
  measure: 'Orders',
});
// #endregion bloom

// #region gauge
viz.gauge($('#dxGauge'), {
  label: 'Store health',
  value: 82,
  min: 0,
  max: 100,
  bands: [
    { to: 50, color: '--bad' },
    { to: 75, color: '--warn' },
    { to: 100, color: '--good' },
  ],
  unit: '%',
  caption: 'Good',
});
// #endregion gauge

// #region candle
viz.candle($('#dxCandle'), {
  label: 'Weekly cash position',
  labels: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6'],
  items: [
    { o: 380, h: 396, l: 372, c: 391 },
    { o: 391, h: 402, l: 380, c: 384 },
    { o: 384, h: 410, l: 381, c: 406 },
    { o: 406, h: 418, l: 398, c: 415 },
    { o: 415, h: 421, l: 395, c: 399 },
    { o: 399, h: 426, l: 396, c: 422 },
  ],
  volume: [80, 64, 120, 96, 140, 110],
  money: true,
});
// #endregion candle

// #region boxplot
viz.boxplot($('#dxBox'), {
  label: 'Days to get paid by tier',
  labels: ['Gold', 'Silver', 'Bronze'],
  unit: ' days',
  items: [
    { min: 9, q1: 18, median: 24, q3: 31, max: 42, out: [58], color: '--ch-1' },
    { min: 6, q1: 12, median: 17, q3: 23, max: 33, color: '--ch-3' },
    { min: 2, q1: 7, median: 11, q3: 16, max: 24, color: '--ch-5' },
  ],
});
// #endregion boxplot

// #region range
viz.range($('#dxRange'), {
  label: 'Revenue with the likely range ahead',
  labels: ['Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar'],
  low: [140, 146, 150, 151, 158, 163, 160, 158, 156],
  high: [148, 154, 158, 160, 166, 171, 178, 184, 192],
  mid: [144, 150, 154, 156, 162, 167, 169, 171, 174],
  names: { band: 'Likely range', mid: 'Revenue' },
  legend: $('#dxRangeLegend'),
  money: true,
});
// #endregion range

// #region polar
viz.polarArea($('#dxPolar'), {
  label: 'Spending by category',
  money: true,
  items: [
    { name: 'Stock', value: 68400, color: '--ch-1' },
    { name: 'Wages', value: 41200, color: '--ch-2' },
    { name: 'Delivery', value: 18900, color: '--ch-3' },
    { name: 'Rent', value: 12500, color: '--ch-4' },
  ],
  legend: $('#dxPolarLegend'),
});
// #endregion polar

// #region gantt
viz.gantt($('#dxGantt'), {
  label: 'Spring launch',
  from: new Date(2026, 11, 1),
  to: new Date(2027, 1, 14),
  today: new Date(2026, 11, 20),
  rows: [
    { name: 'Choose the range', start: new Date(2026, 11, 1), end: new Date(2026, 11, 12), done: 100, color: '--ch-1' },
    { name: 'Photo shoot', start: new Date(2027, 0, 14), end: new Date(2027, 0, 15), done: 0, color: '--ch-2' },
    { name: 'Product pages', start: new Date(2026, 11, 14), end: new Date(2027, 0, 20), done: 40, color: '--ch-3' },
    { name: 'Launch email', start: new Date(2027, 1, 9), end: new Date(2027, 1, 10), done: 0, color: '--ch-4' },
  ],
});
// #endregion gantt

// #region pinmap
viz.pinmap($('#dxPins'), {
  label: 'Warehouses and shops',
  center: [2, 53],
  scale: 4,
  pins: [
    { id: 'lds', name: 'Leeds warehouse', lat: 53.8, lon: -1.55, color: '--ch-4', size: 3, note: 'Ships to the UK' },
    { id: 'dub', name: 'Dublin shop', lat: 53.35, lon: -6.26, color: '--ch-1' },
    { id: 'edi', name: 'Edinburgh shop', lat: 55.95, lon: -3.19, color: '--ch-1' },
  ],
  routes: [
    { from: 'lds', to: 'dub', color: '--ch-4' },
    { from: 'lds', to: 'edi', color: '--ch-4' },
  ],
  onPick: (pin) => toast(`${pin.name}: ${pin.note || 'shop'}`),
});
// the call returns { focus(id), zoomTo(scale, [lon, lat]), reset(), redraw() }
// #endregion pinmap

// #region stats
const wave = (k) => Array.from({ length: 12 }, (_, i) => 10 + Math.round(6 * Math.sin(i / 2 + k) + i));
stats($('#dxStats'), [
  { label: 'Revenue', value: '$84.2k', change: '+12.4%', icon: 'banknote', spark: wave(1), sparkType: 'area', color: '--ch-1' },
  { label: 'Orders', value: '1,284', change: '+6.1%', icon: 'shopping-bag', spark: wave(2), sparkType: 'bar', color: '--ch-2' },
  { label: 'Refunds', value: '$2.1k', change: '−18%', trend: 'down', good: true, icon: 'rotate-ccw', spark: wave(3), color: '--ch-3' },
]);
// Icons used here: i-banknote i-shopping-bag i-rotate-ccw
// #endregion stats

// #region explore
viz.explore($('#dxExplore'), {
  label: 'Visitors by week',
  file: 'visitors',
  labels: Array.from({ length: 26 }, (_, i) => `W${i + 1}`),
  series: [
    {
      name: 'Visitors',
      values: Array.from({ length: 26 }, (_, i) => Math.round(2400 + i * 60 + Math.sin(i / 2) * 400)),
      type: 'area',
      color: '--ch-1',
    },
  ],
  legend: $('#dxExploreLegend'),
});
// #endregion explore

// #region live
let level = 40;
viz.live($('#dxLive'), {
  label: 'Visitors on the site, each second',
  labels: [],
  points: 40,
  every: 1000,
  series: [{ name: 'Visitors', values: [], type: 'area', color: '--ch-2' }],
  legend: $('#dxLiveLegend'),
  // one reading a beat; from a server this would return fetch(...).then((r) => r.json())
  next: () => {
    level = Math.max(10, Math.min(90, level + (Math.random() - 0.5) * 12));
    return [Math.round(level)];
  },
});
// #endregion live
