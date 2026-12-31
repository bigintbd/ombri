// New data-table parts: resize, move columns, multi-sort, row drag, infinite loading, pinned columns, totals, add/edit/delete
const { launch, BASE } = require('./lib.cjs');
let pass = 0;
let fail = 0;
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
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    await p.goto('' + BASE + 'tables-data.html');
    await p.evaluate(([s, d]) => Ombri.settings.set({ scheme: s, dir: d }), [scheme, dir]);
    await p.waitForTimeout(600);
    const tag = `[${scheme} ${dir}]`;
    const toast = () => p.evaluate(() => document.querySelector('.toast-o.on')?.textContent || '');

    // --- resize by keyboard and by pointer
    const cat = p.locator('#catalog');
    await cat.scrollIntoViewIfNeeded();
    const th = cat.locator('thead th[data-col="0"]');
    const w0 = (await th.boundingBox()).width;
    const rz = th.locator('.dt-rz');
    await rz.focus();
    await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    const w1 = (await th.boundingBox()).width;
    ok(Math.abs(w1 - (w0 + 32)) < 3, `${tag} arrow keys widen the column by 16px each (${w0} -> ${w1})`);
    ok(await cat.locator('table.dt-fixed').count(), `${tag} table switches to fixed widths`);
    const box = await rz.boundingBox();
    await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await p.mouse.down();
    await p.mouse.move(box.x + box.width / 2 + (dir === 'rtl' ? 60 : -60), box.y + box.height / 2, { steps: 5 });
    await p.mouse.up();
    const w2 = (await th.boundingBox()).width;
    ok(Math.abs(w2 - (w1 - 60)) < 4, `${tag} dragging the edge narrows the column (${w1} -> ${w2})`);
    ok(
      (await rz.getAttribute('aria-valuenow')) === String(Math.round(w2)) || Math.abs(+(await rz.getAttribute('aria-valuenow')) - w2) < 2,
      `${tag} handle reports its width`,
    );

    // --- move a column with Alt+arrow
    const order = () =>
      cat
        .locator('thead tr:first-child th[data-col]')
        .evaluateAll((a) => a.filter((x) => !x.classList.contains('dt-off')).map((x) => x.textContent.trim()));
    const before = await order();
    await cat.locator('.dt-sort[data-i="2"]').focus();
    await p.keyboard.press(dir === 'rtl' ? 'Alt+ArrowRight' : 'Alt+ArrowLeft');
    const after = await order();
    ok(
      after[1].startsWith('Category') && before[2].startsWith('Category'),
      `${tag} Alt+arrow moves Category one place (${after.slice(0, 3)})`,
    );
    ok((await p.evaluate(() => document.activeElement?.dataset.i)) === '2', `${tag} focus stays on the moved column`);
    const cell1 = await cat.locator('tbody tr:first-child td[data-col]').nth(1).textContent();
    ok(['Lighting', 'Kitchen', 'Textiles', 'Decor'].includes(cell1.trim()), `${tag} body cells follow the column (${cell1.trim()})`);
    // drag a heading onto another
    const src = cat.locator('thead th[data-col="3"]');
    const dst = cat.locator('thead th[data-col="0"]');
    await src.dragTo(dst, { targetPosition: { x: 4, y: 10 } });
    await p.waitForTimeout(100);
    const afterDrag = await order();
    ok(
      afterDrag.indexOf('Price') < afterDrag.findIndex((x) => x.startsWith('Product')) ||
        afterDrag.indexOf('Price') !== after.indexOf('Price'),
      `${tag} dragging a heading moves the column (${afterDrag.slice(0, 4)})`,
    );

    // --- multi-sort
    await cat.locator('.dt-sort[data-i="2"]').click();
    await cat.locator('.dt-sort[data-i="3"]').click({ modifiers: ['Shift'] });
    const rank = await cat.locator('th[data-col="3"] .dt-rank').evaluate((x) => !x.hidden && x.textContent);
    ok(rank === '2', `${tag} Shift-click adds a second sort, numbered 2`);
    const pairs = await cat
      .locator('tbody tr')
      .evaluateAll((trs) =>
        trs.map((tr) => [
          tr.querySelector('td[data-col="2"]').textContent.trim(),
          +tr.querySelector('td[data-col="3"]').textContent.replace(/[^0-9.]/g, ''),
        ]),
      );
    let sorted = true;
    for (let i = 1; i < pairs.length; i++) {
      const [c0, p0] = pairs[i - 1];
      const [c1, p1] = pairs[i];
      if (c0.localeCompare(c1) > 0 || (c0 === c1 && p0 > p1)) sorted = false;
    }
    ok(sorted, `${tag} rows sort by category, then price`);

    // --- row drag: keyboard and pointer
    const feat = p.locator('#featured');
    await feat.scrollIntoViewIfNeeded();
    const names = () =>
      feat
        .locator('tbody tr td[data-col="1"]')
        .allTextContents()
        .then((a) => a.map((x) => x.trim()));
    const n0 = await names();
    await feat.locator('tbody tr').first().locator('.dt-grip').focus();
    await p.keyboard.press('ArrowDown');
    await p.keyboard.press('ArrowDown');
    const n1 = await names();
    ok(n1[2] === n0[0], `${tag} arrow keys move the first row to third`);
    ok(
      (await feat.locator('tbody tr').nth(2).locator('td[data-col="0"]').textContent()).trim() === '3',
      `${tag} place numbers follow the move`,
    );
    ok(
      (await p.evaluate(() => document.activeElement?.className)) === 'dt-grip' &&
        (await feat
          .locator('tbody tr')
          .nth(2)
          .locator('.dt-grip')
          .evaluate((g) => g === document.activeElement)),
      `${tag} focus stays on the moved row's grip`,
    );
    const g = await feat.locator('tbody tr').nth(5).locator('.dt-grip').boundingBox();
    const t0 = await feat.locator('tbody tr').nth(0).boundingBox();
    await p.mouse.move(g.x + g.width / 2, g.y + g.height / 2);
    await p.mouse.down();
    await p.mouse.move(g.x + g.width / 2, t0.y + 4, { steps: 8 });
    await p.mouse.up();
    const n2 = await names();
    ok(n2[0] === n1[5], `${tag} dragging the sixth row to the top moves it there (${n2[0]})`);
    ok((await toast()).includes('order saved'), `${tag} a move says the order is saved`);
    await p.click('#featReset');
    ok(JSON.stringify(await names()) === JSON.stringify(n0), `${tag} Reset order puts the rows back`);

    // --- infinite loading
    const led = p.locator('#ledger');
    await led.scrollIntoViewIfNeeded();
    const count = () => led.locator('tbody tr[data-k]').count();
    ok((await count()) === 25, `${tag} starts with 25 transactions`);
    await led.locator('.dt-scroll').evaluate((s) => s.scrollTo(0, s.scrollHeight));
    await p.waitForTimeout(1100);
    ok((await count()) === 50, `${tag} scrolling to the end fetches 25 more (${await count()})`);
    ok((await led.locator('.dt-count').textContent()).includes('of 1,000'), `${tag} footer says how many of 1,000`);
    await led.locator('.dt-more-btn').click();
    await p.waitForTimeout(900);
    ok((await count()) >= 75, `${tag} Load more fetches 25 more`);

    // --- pinned columns
    const mon = p.locator('#monthly');
    await mon.scrollIntoViewIfNeeded();
    const pinned = mon.locator('tbody tr:first-child td.dt-pin');
    ok((await pinned.count()) === 1, `${tag} one column is pinned`);
    const x0 = (await pinned.boundingBox()).x;
    await mon.locator('.dt-scroll').evaluate((s, rtl) => s.scrollTo(rtl ? -400 : 400, 0), dir === 'rtl');
    await p.waitForTimeout(100);
    const x1 = (await pinned.boundingBox()).x;
    ok(Math.abs(x0 - x1) < 2, `${tag} the store column stays put while the months scroll (${x0} ${x1})`);
    ok(await mon.locator('tbody tr:first-child td.dt-pin-end').count(), `${tag} the actions column is pinned to the far side`);
    const tot = (await mon.locator('tfoot td[data-col="13"]').textContent()).trim();
    ok(/^\$[\d,.]+k$/.test(tot), `${tag} the foot adds up the year (${tot})`);

    // --- add, edit, delete in the inline editing table
    const st = p.locator('#stock');
    await st.scrollIntoViewIfNeeded();
    await p.click('#stockAdd');
    await p.waitForTimeout(100);
    const input = st.locator('.dt-editin');
    ok(
      (await input.count()) === 1 && (await input.evaluate((x) => x === document.activeElement)),
      `${tag} Add product opens the new name to type`,
    );
    await input.fill('Linen throw');
    await p.keyboard.press('Enter');
    ok((await st.locator('.dt-editerr').textContent()).includes('Another product'), `${tag} a duplicate name is refused`);
    await st.locator('.dt-editin').fill('Jute rug');
    await p.keyboard.press('Enter');
    ok((await toast()).includes('Jute rug'), `${tag} the new name saves`);
    ok((await st.locator('tfoot').textContent()).includes('11 products'), `${tag} the foot counts 11 products`);
    const row = st.locator('tbody tr', { hasText: 'Jute rug' });
    await row.locator('.dt-more').click();
    await row.locator('[data-act="delete"]').click();
    ok((await st.locator('tbody tr', { hasText: 'Jute rug' }).count()) === 0, `${tag} Delete removes the row`);
    ok((await st.locator('tfoot').textContent()).includes('10 products'), `${tag} the foot counts 10 again`);

    ok(!errs.length, `${tag} no console errors ${errs.join(' | ')}`);
    await p.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
