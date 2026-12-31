// Server paging: loading state, pages, sort, search, filters, picks across pages, a failed request and retry, race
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
  for (const [w, h] of [
    [1440, 900],
    [390, 844],
  ]) {
    const p = await (await b.newContext({ viewport: { width: w, height: h } })).newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    await p.goto('' + BASE + 'tables-data.html');
    const A = '#accounts';
    ok(
      (await p.textContent(`${A} .dt-count`)).includes('Loading') ||
        (await p.$(`${A} .dt-waiting`)) !== null ||
        (await p.textContent(`${A} .dt-count`)).includes('of'),
      `${w}: first load shows loading or rows`,
    );
    const settle = () =>
      p.waitForFunction((s) => document.querySelector(`${s} table`).getAttribute('aria-busy') === 'false', A, { timeout: 5000 });
    await settle();
    const count = () => p.textContent(`${A} .dt-count`);
    ok((await count()) === '1–10 of 2,480', `${w}: first page of 2,480 (${await count()})`);
    ok((await p.$$(`${A} tbody tr[data-k]`)).length === 10, `${w}: ten rows in the page`);
    await p.$eval(A, (e) => e.scrollIntoView({ block: 'center' }));
    // next page: rows dim while it loads, then the next rows
    const first = await p.getAttribute(`${A} tbody tr[data-k]`, 'data-k');
    await p.click(`${A} .page-link[aria-label="Next page"]`);
    ok(
      await p.evaluate(
        (s) =>
          document.querySelector(s).classList.contains('dt-loading') && document.querySelectorAll(`${s} tbody tr[data-k]`).length === 10,
        A,
      ),
      `${w}: the last page stays, dimmed, while the next loads`,
    );
    await settle();
    ok(
      (await count()) === '11–20 of 2,480' && (await p.getAttribute(`${A} tbody tr[data-k]`, 'data-k')) !== first,
      `${w}: page 2 (${await count()})`,
    );
    // sort by seats descending
    await p.click(`${A} .dt-sort[data-i="3"]`);
    await settle();
    await p.click(`${A} .dt-sort[data-i="3"]`);
    await settle();
    const seats = await p.$$eval(`${A} tbody tr[data-k] td[data-col="3"]`, (t) => t.map((x) => Number(x.textContent.trim())));
    ok(
      seats.length === 10 && seats.every((v, i) => i === 0 || seats[i - 1] >= v) && seats[0] >= 150,
      `${w}: sorted by seats, most first (${seats.slice(0, 3)})`,
    );
    ok((await count()).startsWith('1–10'), `${w}: a new sort goes back to page 1 (${await count()})`);
    // pick a row, change page, pick another: two picked
    await p.click(`${A} tbody tr[data-k]:first-child .dt-one`);
    await p.click(`${A} .page-link[aria-label="Next page"]`);
    await settle();
    await p.click(`${A} tbody tr[data-k]:first-child .dt-one`);
    ok(
      (await p.textContent(`${A} .dt-picked`)).includes('2 selected'),
      `${w}: picks stay across pages (${await p.textContent(`${A} .dt-picked`)})`,
    );
    await p.click(`${A} .dt-clear`);
    // filter by plan and search
    await p.selectOption(`${A} .dt-filter select`, 'Business');
    await settle();
    const plans = await p.$$eval(`${A} tbody tr[data-k] td[data-col="1"]`, (t) => [...new Set(t.map((x) => x.textContent.trim()))]);
    ok(plans.join() === 'Business', `${w}: plan filter asks the server (${plans})`);
    const bizTotal = await count();
    if (w > 900) {
      await p.selectOption(`${A} select[data-cf="2"]`, 'Japan');
      await settle();
      const cs = await p.$$eval(`${A} tbody tr[data-k] td[data-col="2"]`, (t) => [...new Set(t.map((x) => x.textContent.trim()))]);
      ok(cs.join() === 'Japan' && (await count()) !== bizTotal, `${w}: column filter (${cs}, ${await count()})`);
      await p.selectOption(`${A} select[data-cf="2"]`, '');
    }
    // a quick run of searches: only the newest answer shows
    await p.fill(`${A} .dt-search input`, 'harb');
    await p.waitForTimeout(150);
    await p.fill(`${A} .dt-search input`, 'zzzz-nothing');
    await p.waitForTimeout(150);
    await settle();
    ok((await p.textContent(`${A} tbody`)).includes('No accounts match'), `${w}: the newest search wins, its empty state shows`);
    await p.click(`${A} .dt-reset`);
    await settle();
    ok((await count()).endsWith('of 2,480'), `${w}: Clear brings every account back (${await count()})`);
    // a failed request with rows on show: the note and Try again
    await p.click('#srvFail');
    await p.click(`${A} .page-link[aria-label="Next page"]`);
    await p.waitForSelector(`${A} .dt-srverr:not([hidden])`, { timeout: 5000 });
    ok((await p.textContent(`${A} .dt-srverr`)).includes('503'), `${w}: the failure says what happened`);
    ok((await p.$$(`${A} tbody tr[data-k]`)).length === 10, `${w}: the last rows stay`);
    await p.click(`${A} .dt-srverr .dt-retry`);
    await settle();
    ok((await p.isHidden(`${A} .dt-srverr`)) && (await count()).startsWith('11–20'), `${w}: Try again loads it (${await count()})`);
    ok(errs.length === 0, `${w}: no errors ${errs.join(' | ')}`);
    await p.close();
  }
  // a first load that fails: the empty state with Try again
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  await p.goto('' + BASE + 'tables-data.html');
  await p.waitForTimeout(900);
  await p.fill('#accounts .dt-search input', 'zzzz');
  await p.waitForFunction(() => document.querySelector('#accounts tbody').textContent.includes('No accounts match'));
  await p.click('#srvFail');
  await p.fill('#accounts .dt-search input', 'zzzzz');
  await p.waitForSelector('#accounts tbody [role="alert"]', { timeout: 5000 });
  ok(
    (await p.textContent('#accounts tbody')).includes("didn't load") && (await p.isVisible('#accounts tbody .dt-retry')),
    'a failed load with no rows shows the message and Try again',
  );
  await p.click('#accounts tbody .dt-retry');
  await p.waitForFunction(() => document.querySelector('#accounts table').getAttribute('aria-busy') === 'false');
  ok((await p.textContent('#accounts tbody')).includes('No accounts match'), 'retry answers');
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
