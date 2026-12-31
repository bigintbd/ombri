// Layouts: the top menu (keyboard, panels, current group), detached, fixed settings on demo pages, phones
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
  const errs = [];
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const open = async (pg, c = ctx) => {
    const p = await c.newPage();
    // Chrome reports a page-change animation it skipped (a quick second load under load) as an error, in the
    // console or as an uncaught page error: the browser's own notice about the CSS @view-transition, not the page's
    const skipped = (text) => /^Transition was aborted/.test(text);
    p.on('pageerror', (e) => !skipped(e.message) && errs.push(`${pg}: ${e.message}`));
    p.on('console', (m) => m.type() === 'error' && !skipped(m.text()) && errs.push(`${pg}: ${m.text()}`));
    await p.goto(BASE + pg);
    await p.waitForTimeout(500);
    return p;
  };

  for (const dir of ['ltr', 'rtl']) {
    const tag = dir;
    // top menu page: fixed layout, sidebar hidden, bar shown, current group marked
    let p = await open('layout-top.html');
    await p.evaluate((d) => window.Ombri.settings.set('dir', d), dir);
    await p.waitForTimeout(200);
    ok((await p.getAttribute('html', 'data-layout')) === 'horizontal', `${tag} top page applies horizontal`);
    ok((await p.evaluate(() => window.Ombri.settings.get('layout'))) === 'vertical', `${tag} fixed layout is not saved`);
    ok(!(await p.isVisible('.side')), `${tag} sidebar hidden`);
    ok(await p.isVisible('.hnav'), `${tag} menu bar shown`);
    const groups = await p.$$eval('.hn-b', (bs) => bs.map((b) => b.textContent.trim()));
    ok(JSON.stringify(groups) === JSON.stringify(['Dashboards', 'Apps', 'Pages', 'UI']), `${tag} groups ${groups}`);
    ok(
      (await p.$$eval('.hn-i.is-cur .hn-b', (bs) => bs.map((b) => b.textContent.trim()))).join() === 'Pages',
      `${tag} Pages marked current`,
    );
    const sideLinks = await p.$$eval('.side .nav-scroll a', (as) => as.length);
    const barLinks = await p.$$eval('.hnav a', (as) => as.length);
    ok(sideLinks === barLinks, `${tag} every sidebar link is in the bar (${sideLinks} vs ${barLinks})`);
    ok(
      (await p.$$eval('.hnav [aria-current="page"]', (a) => a.map((x) => x.getAttribute('href')))).join() === 'layout-top.html',
      `${tag} current link marked`,
    );
    // keyboard
    await p.focus('.hn-b');
    await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    ok((await p.evaluate(() => document.activeElement.textContent.trim())) === 'Apps', `${tag} arrow moves along the bar`);
    await p.keyboard.press('ArrowDown');
    ok(await p.isVisible('#hnP1'), `${tag} Down opens the panel`);
    ok((await p.evaluate(() => document.activeElement.closest('.hn-p')?.id)) === 'hnP1', `${tag} focus moves into the panel`);
    await p.keyboard.press('End');
    const last = await p.evaluate(() => document.activeElement.textContent.trim());
    ok(last.length > 0, `${tag} End goes to the last link (${last})`);
    await p.keyboard.press('Escape');
    ok(
      !(await p.isVisible('#hnP1')) && (await p.evaluate(() => document.activeElement.textContent.trim())) === 'Apps',
      `${tag} Escape closes and returns focus`,
    );
    // pointer: one open at a time, panel within the window, click outside closes
    await p.click('.hn-i:nth-child(3) .hn-b');
    await p.click('.hn-i:nth-child(4) .hn-b');
    ok(!(await p.isVisible('#hnP2')) && (await p.isVisible('#hnP3')), `${tag} one panel at a time`);
    const r = await p.evaluate(() => {
      const x = document.getElementById('hnP3').getBoundingClientRect();
      return [x.left, x.right, innerWidth];
    });
    ok(r[0] >= 0 && r[1] <= r[2], `${tag} panel inside the window ${r}`);
    await p.mouse.click(700, 600);
    ok(!(await p.isVisible('#hnP3')), `${tag} click elsewhere closes`);
    // following a link works
    await p.click('.hn-i:nth-child(1) .hn-b');
    await Promise.all([p.waitForNavigation(), p.click('#hnP0 a[href="analytics.html"]')]);
    ok(p.url().endsWith('analytics.html'), `${tag} a link in the panel goes there`);
    ok((await p.getAttribute('html', 'data-layout')) === 'vertical', `${tag} the next page has the saved layout again`);
    await p.close();
  }

  // the setting itself: horizontal on an ordinary page, then detached, then back
  {
    const p = await open('orders.html');
    await p.evaluate(() => window.Ombri.settings.set({ layout: 'horizontal', dir: 'ltr' }));
    await p.waitForTimeout(300);
    ok((await p.isVisible('.hnav')) && !(await p.isVisible('.side')), 'horizontal setting on orders');
    ok((await p.$$eval('.hn-i.is-cur .hn-b', (bs) => bs.map((b) => b.textContent.trim()))).join() === 'Apps', 'Apps marked on orders');
    await p.evaluate(() => window.Ombri.settings.set('layout', 'detached'));
    await p.waitForTimeout(500);
    const s = await p.evaluate(() => {
      const r = document.querySelector('.side').getBoundingClientRect();
      return [r.left, r.top];
    });
    ok(s[0] >= 10 && s[1] >= 10, `detached sidebar has a gap ${s}`);
    ok(!(await p.isVisible('.hnav')), 'no menu bar when detached');
    await p.evaluate(() => window.Ombri.settings.set('sidebar', 'rail'));
    await p.waitForTimeout(600);
    const w = await p.evaluate(() => document.querySelector('.side').getBoundingClientRect().width);
    ok(w < 80, `detached rail is narrow (${w})`);
    await p.evaluate(() => window.Ombri.settings.reset());
    await p.close();
  }

  // the customizer says a setting is fixed on a demo page, and not on others
  {
    const p = await open('layout-detached.html');
    await p.evaluate(() => window.Ombri.customizer.open());
    await p.waitForTimeout(400);
    ok((await p.$$eval('.cz-fixed', (n) => n.map((x) => x.textContent))).join().includes('Detached'), 'customizer notes the fixed layout');
    await p.close();
    const q = await open('index.html');
    ok((await q.$$('.cz-fixed')).length === 0, 'no note on an ordinary page');
    await q.close();
  }

  // phones: every layout is the drawer
  {
    const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
    for (const pg of ['layout-top.html', 'layout-detached.html']) {
      const p = await open(pg, c2);
      ok(!(await p.isVisible('.hnav')), `${pg} no menu bar on a phone`);
      await p.click('#sbToggle');
      await p.waitForTimeout(500);
      ok(await p.evaluate(() => document.body.classList.contains('menu-open')), `${pg} drawer opens`);
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${pg} no sideways scroll`);
      await p.close();
    }
    await c2.close();
  }

  // every demo page: its fixed values apply, it has one h1 and its menu item is current
  const demos = ['sidebar', 'top', 'detached', 'rail', 'hover', 'boxed', 'sticky', 'rtl'];
  for (const d of demos) {
    const p = await open(`layout-${d}.html`);
    const fixed = await p.evaluate(() => window.Ombri.settings.fixed);
    ok(Object.keys(fixed).length > 0, `${d} has fixed settings`);
    ok((await p.$$('h1')).length === 1, `${d} one h1`);
    ok((await p.getAttribute('.side a[aria-current="page"]', 'href')) === `layout-${d}.html`, `${d} menu item current`);
    await p.close();
  }

  ok(errs.length === 0, `console errors: ${errs.join(' | ')}`);
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
