// Linked charts: hovering a month in one chart shows the same month in every chart with the same sync name
// (line, area, bars and a range chart, and the zoomable chart even when zoomed in), and leaving clears them all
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
const BOXES = ['#explore-c', '#lkCust', '#lkAov', '#lkFc'];

(async () => {
  const b = await launch();
  for (const dir of ['ltr', 'rtl']) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript(
      (d) => localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: { dir: d, motion: 'reduced' } })),
      dir,
    );
    const p = await ctx.newPage();
    const errs = [];
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(`${BASE}charts.html`);
    await p.waitForTimeout(600);
    await p.$eval('#linked', (e) => e.scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(600);

    // the category each chart shows its hover at (counted from its first shown month), or -1 when not hovering
    const state = (exploreN = 24) =>
      p.evaluate(
        ([boxes, n0]) =>
          boxes.map((sel, k) => {
            const s = document.querySelector(`${sel} > svg`);
            if (!s || !s.classList.contains('hover')) return -1;
            const n = k === 0 ? n0 : 24;
            const hit = s.querySelector('.vhit');
            const band = s.querySelector('.vband');
            const guide = s.querySelector('.vguide');
            const rel = (x) => (x - +hit.getAttribute('x')) / +hit.getAttribute('width');
            const bw = +band.getAttribute('width');
            // bars and ranges fill a slot each; lines put their points from edge to edge
            return bw > 0
              ? Math.round(rel(+band.getAttribute('x') + bw / 2) * n - 0.5)
              : Math.round(rel(+guide.getAttribute('x1')) * (n - 1));
          }),
        [BOXES, exploreN],
      );

    // point at the 7th of 24 months in each chart in turn: every other chart follows to the same month
    for (const from of BOXES.slice(1)) {
      const box = await p.$eval(`${from} .vhit`, (r) => {
        const b = r.getBoundingClientRect();
        // the 7th of 24 points on a line chart, inside the 7th slot on a bar or range chart
        return { x: b.left + b.width * (6.2 / 24), y: b.top + b.height / 2 };
      });
      await p.mouse.move(box.x, box.y);
      await p.waitForTimeout(120);
      const s = await state();
      ok(
        s.every((v) => v === 6),
        `${dir} ${from}: all four at the 7th month (${s})`,
      );
      ok(await p.$eval(`${from} .vtip`, (t) => t.classList.contains('show')), `${dir} ${from}: its own tooltip shows`);
      const others = await p.$$eval(
        BOXES.filter((x) => x !== from)
          .map((x) => `${x} .vtip.show`)
          .join(','),
        (t) => t.length,
      );
      ok(others === 0, `${dir} ${from}: no tooltip on the others (${others})`);
      await p.mouse.move(5, 5);
      await p.waitForTimeout(120);
      ok(
        (await state()).every((v) => v === -1),
        `${dir} ${from}: leaving clears every chart`,
      );
    }

    // zoom the explore chart in: it still follows by month, and a month it no longer shows clears it
    await p.click('[data-vx="in"]');
    await p.waitForTimeout(300);
    const shown = await p.$$eval('#explore-c > svg .vx', (t) => t.map((x) => x.textContent.trim()));
    const range = (await p.textContent('.vx-range')).trim();
    await p.$eval('#linked', (e) => e.scrollIntoView({ block: 'center' }));
    await p.waitForTimeout(400);
    const hover = async (i) => {
      const box = await p.$eval('#lkCust .vhit', (r) => {
        const b = r.getBoundingClientRect();
        return { l: b.left, w: b.width, y: b.top + b.height / 2 };
      });
      await p.mouse.move(box.l + (box.w * i) / 23, box.y);
      await p.waitForTimeout(120);
      return (await state(12))[0];
    };
    // Jul 2025 to Jun 2026 on show: Jun 2026 (the 18th month) is its 12th, Jan 2025 is not on it
    const last = await hover(17);
    ok(last === 11, `${dir}: zoomed in (${range}), Jun 2026 lines up as its 12th month (${last}; ${shown.slice(-1)})`);
    ok((await hover(0)) === -1, `${dir}: zoomed in, a month outside the view leaves it clear`);
    await p.mouse.move(5, 5);
    ok(errs.length === 0, `${dir}: no errors ${errs.join(' | ')}`);
    await ctx.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
