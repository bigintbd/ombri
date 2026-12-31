// Pickers and menus: the top bar's menus match, and every browser-default control opens Ombri's own (dates,
// times, colours, suggestions, select lists, validation messages, title tooltips), in both directions and on phones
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
  const watch = (p, pg) => {
    p.on('pageerror', (e) => errs.push(`${pg}: ${e.message}`));
    p.on('console', (m) => m.type() === 'error' && errs.push(`${pg}: ${m.text()}`));
  };

  /* ---------- the top bar's menus ---------- */
  for (const [w, h] of [
    [1440, 900],
    [390, 844],
  ]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } });
    const p = await ctx.newPage();
    watch(p, `index ${w}`);
    await p.goto(BASE + 'index.html');
    await p.waitForTimeout(500);
    const seen = [];
    for (const btn of ['#langBtn', '#msgBtn', '#noteBtn', '.me-chip']) {
      await p.click(btn);
      await p.waitForTimeout(300);
      const m = await p.evaluate((sel) => {
        const menu = document.querySelector(sel).parentElement.querySelector('.dropdown-menu');
        const r = menu.getBoundingClientRect();
        const cs = getComputedStyle(menu);
        const head = menu.querySelector('.pop-h, .pop-who');
        return {
          left: r.left,
          right: innerWidth - r.right,
          radius: cs.borderRadius,
          shadow: cs.boxShadow,
          bg: cs.backgroundColor,
          headPad: head && getComputedStyle(head).paddingInlineStart,
          title: head && getComputedStyle(head.querySelector('.pop-title, b')).fontSize,
        };
      }, btn);
      seen.push(m);
      ok(m.left >= 11.5 && m.right >= 11.5, `${w}px ${btn}: 12px clear of both edges (${Math.round(m.left)}, ${Math.round(m.right)})`);
      ok(m.headPad === '16px' && m.title === '15px', `${w}px ${btn}: the same header (${m.headPad}, ${m.title})`);
      await p.keyboard.press('Escape');
      await p.mouse.click(5, h - 5);
      await p.waitForTimeout(200);
    }
    ok(new Set(seen.map((m) => `${m.radius}|${m.shadow}|${m.bg}`)).size === 1, `${w}px: the four menus share one panel`);
    // the language menu: a code and a name on each row, the one in use ticked
    await p.click('#langBtn');
    await p.waitForTimeout(250);
    ok(
      (await p.$$eval('#langMenu .pop-code', (l) => l.map((x) => x.textContent).join())) === 'en,es,fr,de,ar,bn',
      `${w}px: language codes`,
    );
    ok((await p.$$('#langMenu [aria-checked="true"] svg')).length === 1, `${w}px: the language in use is ticked`);
    await ctx.close();
  }
  // the top menu's panels: the same panel as the top bar's menus
  {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    const p = await ctx.newPage();
    watch(p, 'layout-top');
    await p.goto(BASE + 'layout-top.html');
    await p.waitForTimeout(500);
    await p.click('.hn-b');
    await p.waitForTimeout(250);
    const [panel, menu] = await p.evaluate(() => {
      const a = getComputedStyle(document.querySelector('.hn-p:not([hidden])'));
      const lang = document.querySelector('#langMenu');
      const bb = getComputedStyle(lang);
      return [
        `${a.borderRadius}|${a.backgroundColor}`,
        `${bb.borderRadius}|${getComputedStyle(lang).getPropertyValue('--bs-dropdown-bg') && bb.backgroundColor}`,
      ];
    });
    ok(panel === menu, `top menu panel matches the top bar's menus (${panel} / ${menu})`);
    await ctx.close();
  }

  /* ---------- date and time pickers ---------- */
  for (const dir of ['ltr', 'rtl']) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
    const p = await ctx.newPage();
    watch(p, `forms-elements ${dir}`);
    await p.goto(BASE + 'forms-elements.html');
    await p.waitForTimeout(500);
    if (dir === 'rtl') {
      await p.evaluate(() => window.Ombri.i18n.use('ar'));
      await p.waitForTimeout(700);
    }
    const tag = dir;
    for (const id of ['pkDate', 'pkTime', 'pkDt', 'pkMonth', 'pkWeek']) {
      await p.locator(`#${id}`).scrollIntoViewIfNeeded();
      await p.click(`#${id}`);
      await p.waitForTimeout(250);
      ok(await p.isVisible('.dp-pop'), `${tag} #${id}: Ombri's panel opens on a click`);
      ok((await p.getAttribute(`#${id}`, 'aria-expanded')) === 'true', `${tag} #${id}: the field says it is open`);
      const role = await p.getAttribute('.dp-pop', 'role');
      ok(role === 'dialog' && (await p.getAttribute('.dp-pop', 'aria-label')), `${tag} #${id}: the panel is a named dialog`);
      await p.keyboard.press('Escape');
      await p.waitForTimeout(150);
      ok(!(await p.isVisible('.dp-pop')), `${tag} #${id}: Escape closes it`);
    }
    // a day, by mouse
    await p.click('#pkDate');
    await p.waitForTimeout(200);
    await p.click('.dp-d[data-day="2027-01-20"]');
    ok((await p.inputValue('#pkDate')) === '2027-01-20', `${tag}: a click picks the day`);
    ok(!(await p.isVisible('.dp-pop')), `${tag}: the panel closes after a day is picked`);
    // a day, by keys: Alt+Down opens on the chosen day, the arrows follow the reading direction
    await p.focus('#pkDate');
    await p.keyboard.press('Alt+ArrowDown');
    await p.waitForTimeout(150);
    ok((await p.evaluate(() => document.activeElement.dataset.day)) === '2027-01-20', `${tag}: Alt+Down focuses the chosen day`);
    await p.keyboard.press('ArrowRight');
    const after = await p.evaluate(() => document.activeElement.dataset.day);
    ok(after === (dir === 'rtl' ? '2027-01-19' : '2027-01-21'), `${tag}: Right moves ${dir === 'rtl' ? 'back' : 'on'} a day (${after})`);
    await p.keyboard.press('ArrowDown');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
    const kb = await p.inputValue('#pkDate');
    ok(kb === (dir === 'rtl' ? '2027-01-26' : '2027-01-28'), `${tag}: Enter picks the day (${kb})`);
    ok((await p.evaluate(() => document.activeElement.id)) === 'pkDate', `${tag}: focus goes back to the field`);
    // a far-off year through months and years
    await p.click('#pkDate');
    await p.waitForTimeout(150);
    await p.click('.dp-title');
    await p.click('.dp-title');
    ok((await p.$$('.dp-m[data-year]')).length === 12, `${tag}: the title opens twelve years`);
    await p.click('.dp-prev');
    await p.click('.dp-m[data-year="2010"]');
    await p.click('.dp-m[data-month="2010-03"]');
    await p.click('.dp-d[data-day="2010-03-15"]');
    ok((await p.inputValue('#pkDate')) === '2010-03-15', `${tag}: a day in 2010 through years and months`);
    // min, max and step on a time
    await p.click('#pkMin');
    await p.waitForTimeout(150);
    const times = await p.$$eval('.dp-t', (l) => l.map((x) => x.dataset.time));
    ok(times[0] === '06:00' && times.at(-1) === '12:00' && times.length === 25, `${tag}: times keep min, max and step (${times.length})`);
    await p.click('.dp-t[data-time="10:15"]');
    ok((await p.inputValue('#pkMin')) === '10:15', `${tag}: a time is picked`);
    // week, month, date and time
    await p.click('#pkWeek');
    await p.click('.dp-d[data-day="2027-01-27"]');
    ok((await p.inputValue('#pkWeek')) === '2027-W04', `${tag}: a day picks its ISO week (${await p.inputValue('#pkWeek')})`);
    await p.click('#pkMonth');
    await p.click('.dp-m[data-month="2027-05"]');
    ok((await p.inputValue('#pkMonth')) === '2027-05', `${tag}: a month is picked`);
    await p.click('#pkDt');
    await p.click('.dp-d[data-day="2027-01-15"]');
    await p.click('.dp-t[data-time="14:30"]');
    await p.click('.dp-done');
    ok((await p.inputValue('#pkDt')) === '2027-01-15T14:30', `${tag}: a date and a time are picked`);
    // each pick fires input and change, as typing does
    const fired = await p.evaluate(() => {
      const el = document.getElementById('pkDate');
      const got = [];
      el.addEventListener('input', () => got.push('input'), { once: true });
      el.addEventListener('change', () => got.push('change'), { once: true });
      window.Ombri.picker.open(el);
      document.querySelector('.dp-d:not(.is-sel):not(:disabled)').click();
      return got.join();
    });
    ok(fired === 'input,change', `${tag}: a pick fires input and change (${fired})`);
    // names follow the language
    if (dir === 'rtl') {
      await p.click('#pkDate');
      ok(/[\u0600-\u06ff]/.test(await p.textContent('.dp-title')), 'rtl: month names in Arabic');
      await p.keyboard.press('Escape');
    }
    await ctx.close();
  }
  // min on a date: days before it can't be picked
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
    const p = await ctx.newPage();
    watch(p, 'forms-validation');
    await p.goto(BASE + 'forms-validation.html');
    await p.waitForTimeout(400);
    await p.locator('#ruDate').scrollIntoViewIfNeeded();
    await p.click('#ruDate');
    ok(await p.isDisabled('.dp-d[data-day="2026-12-22"]'), 'a day before min is off');
    ok(!(await p.isDisabled('.dp-d[data-day="2026-12-23"]')), 'the min day can be picked');
    await ctx.close();
  }
  // inside a modal, Escape closes the panel and leaves the modal open
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
    const p = await ctx.newPage();
    watch(p, 'deals');
    await p.goto(BASE + 'deals.html');
    await p.waitForTimeout(500);
    await p.evaluate(() => window.bootstrap.Modal.getOrCreateInstance(document.getElementById('dlNewClose').closest('.modal')).show());
    await p.waitForTimeout(500);
    await p.click('#dlNewClose');
    await p.waitForTimeout(200);
    ok(await p.isVisible('.dp-pop'), 'modal: the panel opens');
    await p.keyboard.press('Escape');
    await p.waitForTimeout(400);
    ok(!(await p.isVisible('.dp-pop')) && (await p.isVisible('.modal.show')), 'modal: Escape closes the panel, not the modal');
    await ctx.close();
  }
  // phones: the panel rises from the bottom, and a tap picks
  {
    const ctx = await b.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
    const p = await ctx.newPage();
    watch(p, 'forms-elements phone');
    await p.goto(BASE + 'forms-elements.html');
    await p.waitForTimeout(500);
    await p.locator('#pkDate').scrollIntoViewIfNeeded();
    await p.tap('#pkDate');
    await p.waitForTimeout(900); // the page's own smooth scroll and the panel's rise both settle
    const r = await p.evaluate(() => {
      const b = document.querySelector('.dp-pop').getBoundingClientRect();
      return { gapBottom: Math.round(innerHeight - b.bottom), left: Math.round(b.left), right: Math.round(innerWidth - b.right) };
    });
    ok(r.gapBottom <= 14 && r.left === 12 && r.right === 12, `phone: the panel sits at the bottom (${JSON.stringify(r)})`);
    await p.tap('.dp-d[data-day="2027-01-21"]');
    ok((await p.inputValue('#pkDate')) === '2027-01-21', 'phone: a tap picks the day');
    await ctx.close();
  }

  /* ---------- colour, suggestions, selects, messages, tooltips ---------- */
  {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
    let p = await ctx.newPage();
    watch(p, 'forms-elements colour');
    await p.goto(BASE + 'forms-elements.html');
    await p.waitForTimeout(500);
    await p.locator('#pkColor').scrollIntoViewIfNeeded();
    await p.click('#pkColor');
    await p.waitForTimeout(200);
    ok(await p.isVisible('.cpk-pop'), 'colour: Ombri\u2019s panel opens');
    await p.click('.cpk-sw[data-c="#7c3aed"]');
    ok(
      (await p.inputValue('#pkColor')) === '#7c3aed' && (await p.inputValue('#pkColorHex')) === '#7c3aed',
      'colour: a swatch sets the field and its hex twin',
    );
    await p.fill('.cpk-hex', '#0369a1');
    ok((await p.inputValue('#pkColor')) === '#0369a1', 'colour: typing a hex sets the field');
    await p.focus('.cpk-hue');
    await p.keyboard.press('ArrowRight');
    ok((await p.inputValue('#pkColor')) !== '#0369a1', 'colour: the hue strip moves with the keys');
    await p.keyboard.press('Escape');
    ok(!(await p.isVisible('.cpk-pop')), 'colour: Escape closes it');
    // the customizer's own colour
    await p.click('.cz-tab');
    await p.waitForTimeout(400);
    const pick = await p.$('.cz-pick');
    if (pick) {
      await pick.scrollIntoViewIfNeeded();
      await pick.click();
      await p.waitForTimeout(200);
      ok(await p.isVisible('.cpk-pop'), 'colour: the customizer\u2019s picker opens Ombri\u2019s panel');
      await p.keyboard.press('Escape');
    }

    // a select opens an Ombri list where the browser can draw one
    const ap = await p.evaluate(() =>
      CSS.supports('appearance', 'base-select')
        ? getComputedStyle(document.querySelector('select.form-select:not([multiple])')).appearance
        : 'base-select',
    );
    ok(ap === 'base-select', `selects use base-select (${ap})`);

    // suggestions from a datalist add a tag
    await p.close();
    p = await ctx.newPage();
    watch(p, 'forms-advanced');
    await p.goto(BASE + 'forms-advanced.html');
    await p.waitForTimeout(500);
    // a handle, not a locator: the field's list attribute moves to data-suggest-list once it is reached
    const tag = await p.$('input[list="faTagHints"]');
    await tag.scrollIntoViewIfNeeded();
    await tag.click();
    ok(
      (await tag.getAttribute('list')) === null && (await tag.getAttribute('role')) === 'combobox',
      'suggest: the browser\u2019s list is off, the field is a combobox',
    );
    await p.keyboard.type('gi');
    await p.waitForTimeout(150);
    ok((await p.$$eval('.sg-o', (l) => l.map((x) => x.textContent).join())) === 'Gift idea', 'suggest: typing filters the list');
    await p.keyboard.press('ArrowDown');
    ok((await tag.getAttribute('aria-activedescendant')) !== null, 'suggest: Down marks a suggestion');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
    const tags = await tag.evaluate((el) => el.closest('[data-tags]').querySelector('.tag-list').textContent);
    ok(/Gift idea/.test(tags) && (await tag.inputValue()) === '', 'suggest: Enter adds the picked word as a tag');

    // a field the browser would complain about gets Ombri's message, not the grey bubble
    const edit = p.locator('[data-inline-edit] .ie-edit').first();
    await edit.scrollIntoViewIfNeeded();
    await edit.click();
    const f = p.locator('.ie-form:not([hidden]) input').first();
    await f.fill('');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(150);
    const msg = await f.evaluate((el) => ({
      bad: el.classList.contains('is-invalid'),
      text: el
        .getAttribute('aria-describedby')
        .split(' ')
        .map((id) => document.getElementById(id))
        .find((x) => x && x.classList.contains('invalid-feedback'))?.textContent,
    }));
    ok(msg.bad && msg.text, `validation: the field is marked and the message is under it (${msg.text})`);
    await f.fill('Northwind');
    ok(!(await f.evaluate((el) => el.classList.contains('is-invalid'))), 'validation: the mark goes once the field is right');

    // a plain title shows as an Ombri tooltip
    const titled = await p.evaluateHandle(() =>
      [...document.querySelectorAll('[title]:not(input, textarea, select, iframe, .ib)')].find(
        (el) => el.getClientRects().length && el.offsetParent,
      ),
    );
    if (titled.asElement()) {
      await titled.asElement().scrollIntoViewIfNeeded();
      await titled.asElement().hover();
      await p.waitForTimeout(400);
      ok(await p.isVisible('.tooltip'), 'title: an Ombri tooltip shows');
      ok((await titled.asElement().getAttribute('title')) === null, 'title: the browser\u2019s own box is gone');
    }
    await ctx.close();
  }

  ok(errs.length === 0, `no errors ${errs.join(' | ')}`);
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
