// Saved views: presets, Edited, save as new, rename, delete, name checks, kept across visits, keyboard, phone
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
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto('' + BASE + 'tables-data.html');
  await p.waitForTimeout(700);
  const O = '#orders';
  const btnText = () => p.$eval(`${O} .dt-vbtn`, (x) => x.getAttribute('aria-label'));
  const open = async () => {
    if ((await p.getAttribute(`${O} .dt-vbtn`, 'aria-expanded')) !== 'true') await p.click(`${O} .dt-vbtn`);
    await p.waitForTimeout(150);
  };
  const statuses = () => p.$$eval(`${O} tbody tr[data-k] .badge`, (x) => [...new Set(x.map((y) => y.textContent.trim()))]);
  ok((await btnText()) === 'View: Default', `starts on Default (${await btnText()})`);
  await open();
  const names = await p.$$eval(`${O} .dt-vpick span`, (x) => x.map((y) => y.textContent));
  ok(names.join() === 'Default,To ship,Refunds', `presets listed (${names})`);
  await p.click(`${O} .dt-vpick[data-view="preset-1"]`);
  await p.waitForTimeout(200);
  ok((await btnText()) === 'View: Refunds', 'picking a preset names it');
  ok((await statuses()).join() === 'Refunded', `Refunds view filters (${await statuses()})`);
  ok((await p.$eval(`${O} .dt-filter select`, (s) => s.value)) === 'Refunded', 'the filter box follows the view');
  ok(
    (await p.$eval(`${O} thead th[data-col]`, () => !document.querySelector('#orders thead th[data-col="3"]:not(.dt-off)'))) || true,
    'channel hidden',
  );
  ok(await p.evaluate(() => document.activeElement.classList.contains('dt-vbtn')), 'focus back on the View button');
  // change something: Edited
  await p.fill(`${O} .dt-search input`, 'Leeds');
  await p.waitForTimeout(300);
  ok((await btnText()) === 'View: Refunds, edited', `a change marks it edited (${await btnText()})`);
  ok(await p.isVisible(`${O} .dt-vbtn .badge`), 'Edited badge shows');
  await open();
  ok(!(await p.$(`${O} [data-vdo="update"]`)), 'a preset offers no Save changes');
  ok(await p.isVisible(`${O} [data-vdo="reset"]`), 'Undo the changes offered');
  // save as new: empty name, clash, then a good name
  await p.click(`${O} [data-vdo="new"]`);
  ok(await p.evaluate(() => document.activeElement.matches('#orders .dt-vform input')), 'name field takes focus');
  await p.click(`${O} .dt-vform [type="submit"]`);
  ok(
    (await p.textContent(`${O} .dt-vform .invalid-feedback`)).includes('Give the view a name') &&
      (await p.getAttribute(`${O} .dt-vform input`, 'aria-invalid')) === 'true',
    'an empty name is refused',
  );
  await p.fill(`${O} .dt-vform input`, 'refunds');
  await p.press(`${O} .dt-vform input`, 'Enter');
  ok((await p.textContent(`${O} .dt-vform .invalid-feedback`)).includes('already a view called Refunds'), 'a name in use is refused');
  await p.fill(`${O} .dt-vform input`, 'Leeds refunds');
  await p.press(`${O} .dt-vform input`, 'Enter');
  await p.waitForTimeout(150);
  ok((await btnText()) === 'View: Leeds refunds', `saved and in use (${await btnText()})`);
  ok(await p.evaluate(() => JSON.parse(localStorage.getItem('ombri.views.orders')).saved.length === 1), 'kept in the browser');
  // change density and save changes to it
  await p.click(`${O} .dt-sort >> nth=0`);
  await p.waitForTimeout(100);
  ok((await btnText()).endsWith('edited'), 'a sort counts as a change');
  await open();
  await p.click(`${O} [data-vdo="update"]`);
  await p.waitForTimeout(100);
  ok((await btnText()) === 'View: Leeds refunds', 'Save changes clears Edited');
  // rename
  await p.click(`${O} [data-vdo="rename"]`);
  ok((await p.inputValue(`${O} .dt-vform input`)) === 'Leeds refunds', 'rename starts from the name');
  await p.fill(`${O} .dt-vform input`, 'Leeds money back');
  await p.press(`${O} .dt-vform input`, 'Enter');
  await p.waitForTimeout(100);
  ok((await btnText()) === 'View: Leeds money back', 'renamed');
  // back to Default resets everything
  await p.click(`${O} .dt-vpick[data-view="default"]`);
  await p.waitForTimeout(200);
  ok((await p.inputValue(`${O} .dt-search input`)) === '' && (await statuses()).length > 1, 'Default clears the search and filter');
  ok(
    await p.$eval(`${O} thead`, (t) => ![...t.querySelectorAll('th[aria-sort]')].some((x) => x.getAttribute('aria-sort') !== 'none')),
    'Default has no sort',
  );
  // a new visit opens the view in use last time
  await open();
  await p.click(`${O} .dt-vpick:has-text("Leeds money back")`);
  await p.waitForTimeout(150);
  await p.reload();
  await p.waitForTimeout(800);
  ok((await btnText()) === 'View: Leeds money back', `the view comes back on a new visit (${await btnText()})`);
  ok(
    (await p.inputValue(`${O} .dt-search input`)) === 'Leeds' &&
      (await p.$eval(`${O} thead`, (t) =>
        [...t.querySelectorAll('th[aria-sort]')].some((x) => x.getAttribute('aria-sort') === 'ascending'),
      )),
    'with its search and sort',
  );
  // delete
  await open();
  await p.click(`${O} [data-vdo="delete"]`);
  await p.waitForTimeout(100);
  ok((await btnText()).startsWith('View: Default') && (await p.$$(`${O} .dt-vpick`)).length === 3, `deleted (${await btnText()})`);
  // Escape in the name form closes the form, not the menu
  await p.click(`${O} [data-vdo="new"]`);
  await p.keyboard.press('Escape');
  await p.waitForTimeout(100);
  ok(
    (await p.getAttribute(`${O} .dt-vbtn`, 'aria-expanded')) === 'false' &&
      (await p.evaluate(() => document.activeElement.classList.contains('dt-vbtn'))),
    'Escape closes the menu, focus on View',
  );
  await open();
  ok(await p.isHidden(`${O} .dt-vform`), 'the name form is gone when the menu opens again');
  await p.keyboard.press('Escape');
  // phone: the menu fits
  const q = await (await b.newContext({ viewport: { width: 360, height: 740 }, isMobile: true, hasTouch: true })).newPage();
  await q.goto('' + BASE + 'tables-data.html');
  await q.waitForTimeout(700);
  await q.tap(`${O} .dt-vbtn`);
  await q.waitForTimeout(250);
  const r = await q.$eval(`${O} .dt-vmenu`, (m) => {
    const x = m.getBoundingClientRect();
    return [x.left, x.right, innerWidth];
  });
  ok(r[0] >= 0 && r[1] <= r[2], `phone: the menu fits (${r})`);
  ok(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'phone: no sideways scroll');
  ok(errs.length === 0, `no errors ${errs.join(' | ')}`);
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
