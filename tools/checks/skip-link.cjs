// Skip link: first Tab stop, visible on focus, lands past the sidebar and top bar, on every layout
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
    for (const f of ['index.html', 'tables-data.html', 'layout-top.html', 'docs/tables.html', 'auth-sign-in.html', 'error-404.html']) {
      const p = await b.newPage({ viewport: { width: w, height: h } });
      await p.goto(BASE + f);
      await p.waitForTimeout(300);
      const gapBefore = await p.evaluate(() => {
        const t = document.querySelector('.main > .top');
        const n = document.querySelector('#content')?.nextElementSibling;
        return t && n ? Math.round(n.getBoundingClientRect().top - t.getBoundingClientRect().bottom) : null;
      });
      await p.keyboard.press('Tab');
      const first = await p.evaluate(() => {
        const a = document.activeElement;
        const r = a.getBoundingClientRect();
        return { skip: a.classList.contains('skip'), shown: r.top >= 0 && r.bottom <= innerHeight && r.width > 40, text: a.textContent };
      });
      ok(first.skip && first.shown, `${w} ${f}: first Tab is the skip link, on screen ${JSON.stringify(first)}`);
      await p.keyboard.press('Enter');
      await p.waitForTimeout(200);
      const landed = await p.evaluate(() => document.activeElement.id);
      ok(['content', 'docBody', 'main'].includes(landed), `${w} ${f}: lands on #${landed}`);
      await p.keyboard.press('Tab');
      const next = await p.evaluate(() => {
        const a = document.activeElement;
        return {
          inSide: !!a.closest('.side, .top, .hnav'),
          tag: a.tagName,
          txt: (a.textContent || a.getAttribute('aria-label') || '').trim().slice(0, 30),
        };
      });
      ok(!next.inSide, `${w} ${f}: next Tab is in the content (${JSON.stringify(next)})`);
      if (gapBefore !== null) console.log(`  ${w} ${f} gap top-bar to content ${gapBefore}px`);
      await p.close();
    }
  }
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
