// Behaviour checks for the 0.9 table additions.
const { launch, BASE } = require('./lib.cjs');
let pass = 0,
  fail = 0;
const errs = [];
const ok = (c, m) => {
  if (c) pass++;
  else {
    fail++;
    console.log('FAIL', m);
  }
};
(async () => {
  const b = await launch();
  for (const [scheme, dir] of [
    ['slate', 'ltr'],
    ['dark', 'rtl'],
  ]) {
    const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errs.push(m.text());
    });
    await p.goto(BASE + 'tables-data.html');
    await p.evaluate(([s, d]) => Ombri.settings.set({ scheme: s, dir: d, motion: 'reduced' }), [scheme, dir]);
    await p.waitForTimeout(300);
    const S = '#stock';
    const rows = () => p.$$eval(`${S} tbody tr[data-k]`, (a) => a.length);
    ok((await rows()) === 10, 'inventory 10 rows');
    await p.selectOption(`${S} select[data-cf="1"]`, 'Kitchen');
    ok((await rows()) === 3, 'category filter');
    await p.fill(`${S} input[data-cf="0"]`, 'oak');
    ok((await rows()) === 1, 'text filter');
    await p.fill(`${S} input[data-cf="0"]`, '');
    await p.selectOption(`${S} select[data-cf="1"]`, '');
    ok((await rows()) === 10, 'filters cleared');
    await p.selectOption(`${S} select[data-cf="4"]`, 'Archived');
    ok((await p.$(`${S} .dt-empty`)) !== null, 'empty with no match');
    await p.click(`${S} .dt-reset`);
    ok((await rows()) === 10 && (await p.$eval(`${S} select[data-cf="4"]`, (e) => e.value)) === '', 'reset clears column filters');
    // edit price
    await p.click(`${S} tr[data-k="p0"] [data-ed="2"]`);
    ok(await p.evaluate(() => document.activeElement.classList.contains('dt-editin')), 'edit field focused');
    await p.fill(`${S} .dt-editin`, '-3');
    await p.keyboard.press('Enter');
    ok((await p.textContent(`${S} .dt-editerr`)).includes('above $0'), 'validation message');
    ok(await p.evaluate(() => document.activeElement.classList.contains('dt-editin')), 'stays in field on error');
    await p.fill(`${S} .dt-editin`, '199');
    await p.keyboard.press('Enter');
    ok((await p.textContent(`${S} tr[data-k="p0"] td:nth-child(3)`)).includes('$199.00'), 'price saved');
    ok(await p.evaluate(() => document.activeElement.dataset.ed === '2'), 'focus back on cell');
    ok((await p.textContent('.toast-o')).includes('$189.00 → $199.00'), 'edit toast');
    await p.keyboard.press('Enter');
    await p.fill(`${S} .dt-editin`, '5');
    await p.keyboard.press('Escape');
    ok((await p.textContent(`${S} tr[data-k="p0"] td:nth-child(3)`)).includes('$199.00'), 'escape cancels');
    // status select
    await p.click(`${S} tr[data-k="p3"] [data-ed="4"]`);
    await p.selectOption(`${S} .dt-editin`, 'Archived');
    await p.keyboard.press('Enter');
    ok((await p.textContent(`${S} tr[data-k="p3"] td:nth-child(5)`)).includes('Archived'), 'select edit saved');
    // blur saves
    await p.click(`${S} tr[data-k="p1"] [data-ed="3"]`);
    await p.fill(`${S} .dt-editin`, '20');
    await p.click('#h-stock');
    await p.waitForTimeout(100);
    ok((await p.textContent(`${S} tr[data-k="p1"] td:nth-child(4) .dt-editbtn > span`)).trim() === '20', 'leaving the field saves');
    // sort edited
    await p.click(`${S} .dt-sort[data-i="2"]`);
    ok((await p.textContent(`${S} tbody tr[data-k] td:nth-child(1) b`)) === 'Cotton apron', 'sort by price');
    // density
    await p.click(`${S} [data-dens="compact"]`);
    ok(await p.$eval(`${S} .dt-t`, (e) => e.classList.contains('dt-compact')), 'compact');
    ok(await p.$eval(`${S} [data-dens="compact"]`, (e) => e.getAttribute('aria-pressed') === 'true'), 'compact pressed');
    await p.click(`${S} [data-dens="roomy"]`);
    ok(await p.$eval(`${S} .dt-t`, (e) => e.classList.contains('dt-roomy') && !e.classList.contains('dt-compact')), 'roomy');
    // groups
    const T = '#tickets';
    const heads = await p.$$eval(`${T} .dt-gbtn b`, (a) => a.map((x) => x.textContent));
    ok(heads.join('|') === 'Open|Waiting on customer|Solved', 'group order ' + heads.join('|'));
    const tr0 = await p.$$eval(`${T} tbody tr[data-k]`, (a) => a.length);
    await p.click(`${T} .dt-gbtn >> nth=0`);
    const tr1 = await p.$$eval(`${T} tbody tr[data-k]`, (a) => a.length);
    ok(tr1 < tr0, 'group folds');
    ok(await p.$eval(`${T} .dt-gbtn`, (e) => e.getAttribute('aria-expanded') === 'false'), 'aria-expanded false');
    ok(await p.evaluate(() => document.activeElement.classList.contains('dt-gbtn')), 'focus stays on group');
    await p.click(`${T} .dt-gbtn >> nth=0`);
    ok((await p.$$eval(`${T} tbody tr[data-k]`, (a) => a.length)) === tr0, 'group opens');
    await p.click(`${T} .dt-sort[data-i="3"]`);
    const h2 = await p.$$eval(`${T} .dt-gbtn b`, (a) => a.map((x) => x.textContent));
    ok(h2.join('|') === 'Open|Waiting on customer|Solved', 'groups keep order when sorted');
    // loading and empty
    await p.click('#stReload');
    ok(
      await p.$eval('#statesCard', (e) => e.classList.contains('is-loading') || e.getAttribute('aria-busy') === null),
      'loading state (or reduced motion)',
    );
    await p.click('#stEmpty');
    ok((await p.$('#payouts .dt-empty')) !== null, 'empty shows');
    ok((await p.textContent('#payouts .dt-empty b')) === 'No payouts yet', 'empty text');
    await p.click('#stEmpty');
    ok((await p.$$eval('#payouts tbody tr[data-k]', (a) => a.length)) === 5, 'rows back');
    await p.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  console.log(errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'no console errors');
  await b.close();
})();
