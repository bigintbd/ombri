// Arrange: on every dashboard, Arrange shows a grip on each card, the arrow keys and a drag move a card, the order
// is kept after a reload, Reset puts the page's own order back, Escape and Done end arranging, in both directions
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
const PAGES = [
  ['index.html', '#ecGrid'],
  ['analytics.html', '#anGrid'],
  ['crm.html', '#crmGrid'],
  ['dashboard-projects.html', '#dpGrid'],
  ['dashboard-finance.html', '#fdGrid'],
];

(async () => {
  const b = await launch();
  for (const dir of ['ltr', 'rtl']) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript((d) => {
      if (!sessionStorage.getItem('seeded')) {
        localStorage.clear();
        localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: { dir: d, motion: 'reduced' } }));
        sessionStorage.setItem('seeded', '1');
      }
    }, dir);
    for (const [page, grid] of PAGES) {
      const p = await ctx.newPage();
      const errs = [];
      p.on('pageerror', (e) => errs.push(e.message));
      await p.goto(`${BASE}${page}`);
      await p.waitForTimeout(700);
      const order = () => p.$$eval(`${grid} > *`, (c) => c.map((x) => x.dataset.arrangeId));
      const first = await order();
      const n = first.length;
      const toggle = `[data-arrange-toggle="${grid}"]`;
      ok(n >= 4, `${dir} ${page}: ${n} cards`);

      await p.click(toggle);
      await p.waitForTimeout(150);
      ok((await p.getAttribute(toggle, 'aria-pressed')) === 'true', `${dir} ${page}: Arrange is pressed`);
      ok((await p.$$(`${grid} > * > .arr-grip`)).length === n, `${dir} ${page}: a grip on each card`);
      ok(await p.isVisible(`[data-arrange-reset="${grid}"]`), `${dir} ${page}: Reset shows`);
      ok(await p.evaluate(() => document.activeElement?.classList.contains('arr-grip')), `${dir} ${page}: the first grip has focus`);
      const label = await p.getAttribute(`${grid} > :first-child > .arr-grip`, 'aria-label');
      ok(/^Move .+/.test(label), `${dir} ${page}: grip says what it moves (${label})`);

      // keyboard: the first card moves down one place
      await p.keyboard.press('ArrowDown');
      await p.waitForTimeout(150);
      const moved = await order();
      ok(moved[1] === first[0] && moved[0] === first[1], `${dir} ${page}: arrow down moves the first card one place`);

      // pointer: drag the last card's grip onto the first card
      const last = await p.$(`${grid} > :last-child > .arr-grip`);
      const target = await p.$(`${grid} > :first-child`);
      await last.scrollIntoViewIfNeeded();
      const a = await last.boundingBox();
      await p.mouse.move(a.x + a.width / 2, a.y + a.height / 2);
      await p.mouse.down();
      await target.scrollIntoViewIfNeeded();
      const t = await target.boundingBox();
      for (let i = 1; i <= 8; i++) {
        await p.mouse.move(t.x + t.width * 0.3, t.y + 10 + i);
        await p.waitForTimeout(30);
      }
      await p.mouse.up();
      await p.waitForTimeout(200);
      const dragged = await order();
      ok(dragged.indexOf(first[n - 1]) < n - 1, `${dir} ${page}: a drag moves the last card up (${dragged.indexOf(first[n - 1])})`);

      // Escape on a grip ends arranging
      await p.focus(`${grid} > :first-child > .arr-grip`);
      await p.keyboard.press('Escape');
      await p.waitForTimeout(100);
      ok((await p.$$(`${grid} .arr-grip`)).length === 0, `${dir} ${page}: Escape ends arranging`);
      ok((await p.getAttribute(toggle, 'aria-pressed')) === 'false', `${dir} ${page}: Arrange no longer pressed`);

      // the order is kept after a reload
      const kept = await order();
      await p.reload();
      await p.waitForTimeout(700);
      ok(JSON.stringify(await order()) === JSON.stringify(kept), `${dir} ${page}: the order is kept after a reload`);

      // Reset puts the page's own order back, and it stays after a reload
      await p.click(toggle);
      await p.click(`[data-arrange-reset="${grid}"]`);
      await p.waitForTimeout(100);
      ok(JSON.stringify(await order()) === JSON.stringify(first), `${dir} ${page}: Reset puts the first order back`);
      await p.click(toggle);
      await p.reload();
      await p.waitForTimeout(700);
      ok(JSON.stringify(await order()) === JSON.stringify(first), `${dir} ${page}: still the first order after a reload`);
      ok(errs.length === 0, `${dir} ${page}: no errors ${errs.join(' | ')}`);
      await p.close();
    }
    await ctx.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
