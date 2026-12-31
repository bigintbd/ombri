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
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  await p.goto('' + BASE + 'tables-data.html');
  await p.waitForTimeout(800);
  const names = () => p.$$eval('#budget tbody tr[data-k] .dt-tc', (x) => x.map((e) => e.textContent.trim()));
  let n = await names();
  ok(n.join('|') === 'Marketing|Brand|Growth|Operations|Product', `Marketing open at first (${n})`);
  await p.click('#budget .dt-tbtn[data-tk="d1t2"]');
  n = await names();
  ok(n.includes('Search ads') && n.indexOf('Search ads') === n.indexOf('Growth') + 1, 'Growth opens under itself');
  ok(await p.evaluate(() => document.activeElement.dataset.tk === 'd1t2'), 'focus stays on the button');
  ok((await p.getAttribute('#budget .dt-tbtn[data-tk="d1t2"]', 'aria-expanded')) === 'true', 'aria-expanded true');
  await p.keyboard.press('ArrowLeft');
  ok(!(await names()).includes('Search ads'), 'ArrowLeft closes');
  await p.keyboard.press('ArrowRight');
  ok((await names()).includes('Search ads'), 'ArrowRight opens');
  const pad = await p.$$eval('#budget tbody tr[data-k] .dt-tree', (x) => x.map((e) => parseFloat(getComputedStyle(e).paddingInlineStart)));
  ok(pad[0] === 0 && pad[1] === 22 && pad.includes(44), `indented by depth (${pad.slice(0, 4)})`);
  // sort by budget, largest first: each level on its own
  await p.click('#budget th .dt-sort >> text=Budget');
  await p.click('#budget th .dt-sort >> text=Budget');
  n = await names();
  ok(n[0] === 'Operations', `departments sorted (${n[0]})`);
  ok(n.indexOf('Growth') < n.indexOf('Brand'), 'teams sorted inside Marketing');
  // search keeps the branches to a match, opened
  await p.fill('#budget .dt-search input', 'carriers');
  await p.waitForTimeout(500);
  n = await names();
  ok(n.join('|') === 'Operations|Shipping|Carriers', `search shows the path (${n})`);
  await p.fill('#budget .dt-search input', '');
  await p.waitForTimeout(500);
  await p.click('#treeAll');
  ok((await names()).length === 3 + 6 + 13, `open all shows every row (${(await names()).length})`);
  await p.click('#treeAll');
  ok((await names()).length === 3, 'close all');
  ok(errs.length === 0, errs.join('|'));
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
