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
  for (const [w, h, mob] of [
    [1440, 900, false],
    [390, 844, true],
  ]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h }, isMobile: mob, hasTouch: mob })).newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    const t0 = Date.now();
    await p.goto('' + BASE + 'tables-data.html');
    await p.waitForTimeout(800);
    const host = '#lines';
    await p.$eval('#lines', (e) => e.scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(300);
    const rows = () => p.$$eval(`${host} tbody tr[data-k]`, (r) => r.length);
    ok((await rows()) < 60, `${w}: only a few rows drawn (${await rows()})`);
    ok((await p.getAttribute(`${host} table`, 'aria-rowcount')) === '50001', `${w}: aria-rowcount 50001`);
    ok((await p.textContent(`${host} .dt-count`)).startsWith('50,000 rows'), `${w}: count says 50,000`);
    const sh = await p.$eval(`${host} .dt-scroll`, (s) => s.scrollHeight);
    ok(sh > 50000 * 30, `${w}: scroll length holds every row (${sh})`);
    // jump to the end
    await p.$eval(`${host} .dt-scroll`, (s) => {
      s.scrollTop = s.scrollHeight;
    });
    await p.waitForTimeout(400);
    await p.$eval('#lines .dt-scroll', (e) => e.scrollIntoView({ block: 'end' }));
    await p.waitForTimeout(1500);
    const last = await p.$$eval(`${host} tbody tr[data-k]`, (r) => r.map((x) => x.dataset.k));
    ok(last.includes('L-50000'), `${w}: the last row is drawn at the end (${last.slice(-1)})`);
    ok((await p.getAttribute(`${host} tr[data-k="L-50000"]`, 'aria-rowindex')) === '50001', `${w}: last row's aria-rowindex`);
    const vis = await p.$eval(`${host} .dt-scroll`, (s) => {
      const r = s.getBoundingClientRect();
      const el = document.elementFromPoint(r.left + r.width / 2, r.bottom - 20);
      return el?.closest('tr')?.dataset.k || el?.closest('tr')?.className;
    });
    ok(vis && vis.startsWith('L-'), `${w}: a real row sits at the bottom of the box (${vis})`);
    // the middle
    await p.$eval(`${host} .dt-scroll`, (s) => {
      s.scrollTop = s.scrollHeight / 2;
    });
    await p.waitForTimeout(400);
    const mid = await p.$eval(`${host} .dt-scroll`, (s) => {
      const r = s.getBoundingClientRect();
      return document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)?.closest('tr')?.dataset.k;
    });
    ok(mid && +mid.slice(2) > 20000 && +mid.slice(2) < 30000, `${w}: the middle is about row 25,000 (${mid})`);
    ok((await p.textContent(`${host} .dt-count`)).includes('from row 2'), `${w}: count follows the scroll`);
    // search goes back to the top and narrows
    await p.fill(`${host} .dt-search input`, 'L-4999');
    await p.waitForTimeout(500);
    ok(
      (await rows()) === 10 && (await p.$eval(`${host} .dt-scroll`, (s) => s.scrollTop)) === 0,
      `${w}: search narrows to 10 rows at the top (${await rows()})`,
    );
    await p.fill(`${host} .dt-search input`, '');
    await p.waitForTimeout(500);
    // select all picks every row in view, not only those drawn
    await p.click(`${host} thead input[type="checkbox"]`);
    ok(
      (await p.textContent(`${host} .dt-picked`)).includes('50000 selected') ||
        (await p.textContent(`${host} .dt-picked`)).includes('50,000'),
      `${w}: select all picks 50,000 (${await p.textContent(`${host} .dt-picked`)})`,
    );
    await p.click(`${host} .dt-clear`);
    // sort by total, descending
    await p.click(`${host} th .dt-sort >> text=Total`);
    await p.click(`${host} th .dt-sort >> text=Total`);
    const firstTotal = await p.textContent(`${host} tbody tr[data-k] .num`);
    ok(firstTotal.includes('756'), `${w}: sorted by total, largest first (${firstTotal})`);
    ok(errs.length === 0, `${w}: errors ${errs.join(' | ')}`);
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${w}: no sideways scroll`);
    console.log(`${w}: page ready in ${Date.now() - t0} ms`);
  }
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
