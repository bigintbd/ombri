// Saving charts: every card on the Charts page saves a PNG picture, an SVG drawing and CSV data from its menu, the
// zoomable chart saves the stretch on show, dashboard cards save theirs, and Ombri.viz.table gives rows for each chart
const fs = require('fs');
const { launch, BASE } = require('./lib.cjs');
let pass = 0,
  fail = 0;
const ok = (c, m) => {
  if (c) pass++;
  else {
    fail++;
    console.log('FAIL', m);
  }
};

(async () => {
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, acceptDownloads: true });
  await ctx.addInitScript(() => localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: { motion: 'reduced' } })));
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));

  // opens a menu, picks an item, and returns the saved file's name and text (or byte size for a picture)
  const save = async (menuBtn, item) => {
    await p.click(menuBtn);
    const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 5000 }), p.click(item)]);
    const path = await dl.path();
    const buf = fs.readFileSync(path);
    return { name: dl.suggestedFilename(), text: buf.toString('utf8'), size: buf.length, head: buf.subarray(0, 8) };
  };

  await p.goto(`${BASE}charts.html`);
  await p.waitForTimeout(800);
  const ids = await p.$$eval('.cg-tools .chart-save [data-chart-save="csv"]', (b) => b.map((x) => x.dataset.chart.slice(1)));
  ok(ids.length >= 20, `Charts page: a save menu on each card (${ids.length})`);

  // every card: CSV with a header and rows, from the chart's own figures
  for (const box of ids) {
    const card = `[data-tools="${box.replace(/-c$/, '')}"]`;
    await p.$eval(card, (e) => e.scrollIntoView({ block: 'center' }));
    const f = await save(`${card} .chart-save > button`, `${card} [data-chart-save="csv"]`);
    const lines = f.text
      .replace(/^\ufeff/, '')
      .trim()
      .split('\n');
    ok(f.name.endsWith('.csv') && lines.length >= 2 && lines[0].split(',').length >= 1, `${box}: CSV ${f.name}, ${lines.length} lines`);
  }

  // pictures for three different kinds of chart
  for (const box of ['line-c', 'donut-c', 'candle-c']) {
    if (!ids.includes(box)) continue;
    const card = `[data-tools="${box.replace(/-c$/, '')}"]`;
    await p.$eval(card, (e) => e.scrollIntoView({ block: 'center' }));
    const svg = await save(`${card} .chart-save > button`, `${card} [data-chart-save="svg"]`);
    ok(svg.name.endsWith('.svg') && svg.text.includes('<svg') && svg.text.includes('xmlns'), `${box}: SVG drawing (${svg.size} bytes)`);
    ok(!/class="/.test(svg.text), `${box}: SVG stands alone, no page classes`);
    const png = await save(`${card} .chart-save > button`, `${card} [data-chart-save="png"]`);
    ok(png.name.endsWith('.png') && png.head[1] === 0x50 && png.size > 3000, `${box}: PNG picture (${png.size} bytes)`);
  }

  // the zoomable chart saves only the stretch on show
  await p.$eval('#explore', (e) => e.scrollIntoView({ block: 'center' }));
  await p.click('[data-vx="in"]');
  await p.waitForTimeout(200);
  const zoomed = await save('#explore .vx-bar .dropdown > button', '#explore [data-vx="csv"]');
  const zl = zoomed.text
    .replace(/^\ufeff/, '')
    .trim()
    .split('\n');
  ok(zl.length === 13, `explore: zoomed CSV has 12 months and a header (${zl.length - 1})`);

  // Ombri.viz.table for every chart drawn on the page
  const tables = await p.evaluate(() =>
    [...document.querySelectorAll('.vbox')].map((el) => {
      const t = window.Ombri.viz.table(el);
      return [el.id, t ? t.length : 0];
    }),
  );
  const empty = tables.filter(([, n]) => n < 2).map(([id]) => id);
  ok(empty.length === 0, `every chart gives its figures as rows (${empty.join(', ') || 'all'})`);

  // a dashboard card
  await p.goto(`${BASE}index.html`);
  await p.waitForTimeout(800);
  await p.$eval('#aov', (e) => e.scrollIntoView({ block: 'center' }));
  const aov = await save('.card:has(#aov) .chart-save > button', '.card:has(#aov) [data-chart-save="csv"]');
  const al = aov.text
    .replace(/^\ufeff/, '')
    .trim()
    .split('\n');
  ok(
    aov.name === 'average-order-value.csv' && al[0] === 'Label,Returning,New,Store average' && al.length === 13,
    `ecommerce: ${aov.name} (${al[0]})`,
  );
  const aovPng = await save('.card:has(#aov) .chart-save > button', '.card:has(#aov) [data-chart-save="png"]');
  ok(aovPng.size > 3000, `ecommerce: PNG (${aovPng.size} bytes)`);

  ok(errs.length === 0, `no errors ${errs.join(' | ')}`);
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
