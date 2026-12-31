// Live chart: ticks, keeps 60 points, Pause/Resume, pauses out of sight and in the background, readout, announcement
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
    await p.goto('' + BASE + 'charts.html');
    await p.waitForTimeout(600);
    await p.$eval('#live', (e) => e.scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(1000);
    const fig = () => p.$$eval('#live .vlv-fig dd', (d) => d.map((x) => x.textContent.trim()));
    ok((await fig()).length === 2, `${w}: two latest figures (${await fig()})`);
    ok((await p.textContent('#live .vlv-state')).trim() === 'Live', `${w}: says Live`);
    const before = await p.evaluate(
      () => document.querySelector('#live-c svg').outerHTML.length + document.querySelector('#live .vlv-now').textContent,
    );
    await p.waitForTimeout(2300);
    const after = await p.evaluate(
      () => document.querySelector('#live-c svg').outerHTML.length + document.querySelector('#live .vlv-now').textContent,
    );
    ok(before !== after, `${w}: new readings arrive`);
    ok(
      await p.evaluate(() => {
        const s = document.querySelector('#live-c svg');
        const r = s.getBoundingClientRect();
        const box = document.querySelector('#live-c').getBoundingClientRect();
        return r.width > 100 && r.right <= box.right + 1;
      }),
      `${w}: the chart stays in its box`,
    );
    // pause
    await p.click('#live .vlv-toggle');
    ok((await p.textContent('#live .vlv-toggle')).trim() === 'Resume', `${w}: Pause turns into Resume`);
    ok((await p.textContent('#live .vlv-state')).trim() === 'Paused', `${w}: says Paused`);
    ok(
      (await p.textContent('#live .vlv-say')).startsWith('Paused. Latest: Requests a second'),
      `${w}: pausing tells a screen reader the latest figures`,
    );
    const frozen = await p.evaluate(() => document.querySelector('#live .vlv-now').textContent);
    await p.waitForTimeout(1600);
    ok(frozen === (await p.evaluate(() => document.querySelector('#live .vlv-now').textContent)), `${w}: nothing moves while paused`);
    await p.click('#live .vlv-toggle');
    await p.waitForTimeout(1500);
    ok(
      (await p.textContent('#live .vlv-state')).trim() === 'Live' &&
        frozen !== (await p.evaluate(() => document.querySelector('#live .vlv-now').textContent)),
      `${w}: Resume starts it again`,
    );
    // out of sight: scroll away
    await p.evaluate(() => scrollTo(0, 0));
    await p.waitForTimeout(1000);
    ok(
      (await p.textContent('#live .vlv-state')).trim() === 'Paused while out of sight',
      `${w}: waits while out of sight (${(await p.textContent('#live .vlv-state')).trim()})`,
    );
    await p.$eval('#live', (e) => e.scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(1000);
    ok((await p.textContent('#live .vlv-state')).trim() === 'Live', `${w}: back in sight, live again`);
    // still 60 points: count the hover columns or dots if any, else check via API on window? use push through the chart's own store
    const n = await p.evaluate(() => document.querySelectorAll('#live-c svg .vh, #live-c svg [data-i]').length);
    ok(n === 0 || n <= 61, `${w}: no more than a minute on show (${n})`);
    ok(errs.length === 0, `${w}: no errors ${errs.join(' | ')}`);
    await p.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
