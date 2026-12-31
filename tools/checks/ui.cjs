// Clicks through the eight UI pages and the overview: every live example opens, closes, stays on screen and says what it did.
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
  const combos = [
    [1440, 900, 'slate', 'ltr'],
    [1440, 900, 'dark', 'rtl'],
    [390, 844, 'warm', 'ltr'],
    [390, 844, 'white', 'rtl'],
  ];
  for (const [w, h, scheme, dir] of combos) {
    const tag = `${w} ${scheme} ${dir}`;
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('pageerror', (e) => errs.push(`${tag} ${e.message}`));
    p.on('console', (m) => {
      if (m.type() === 'error') errs.push(`${tag} ${m.text()}`);
    });
    const go = async (f) => {
      await p.goto(BASE + f);
      await p.evaluate(
        ([s, d]) => {
          Ombri.settings.set('scheme', s);
          Ombri.settings.set('motion', 'reduced');
          Ombri.settings.set('dir', d === 'rtl' ? 'rtl' : 'ltr');
        },
        [scheme, dir],
      );
      await p.waitForTimeout(250);
    };
    const vis = (sel) =>
      p.evaluate((s) => {
        const e = document.querySelector(s);
        if (!e) return null;
        const r = e.getBoundingClientRect();
        const cs = getComputedStyle(e);
        return {
          shown: cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0,
          in: r.left >= -1 && r.right <= innerWidth + 1 && r.top >= -1 && r.bottom <= innerHeight + 1,
          r: [r.left, r.top, r.right, r.bottom].map(Math.round),
        };
      }, sel);
    const toastText = () =>
      p.evaluate(() => {
        const t = document.querySelector('.toast-o.on');
        return t ? t.textContent : '';
      });
    const noOverflow = async (f) =>
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${tag} ${f} no sideways scroll`);

    // overview
    await go('components.html');
    await noOverflow('components');
    ok((await p.locator('.ov-card').count()) === 12, `${tag} overview has 12 page cards`);
    ok(
      await p.evaluate(() => [...document.querySelectorAll('.ov-card')].every((a) => !a.querySelector('a, button, input, [tabindex]'))),
      `${tag} overview cards hold nothing focusable`,
    );
    ok(
      await p.evaluate(() => {
        const g = [...document.querySelectorAll('li.ni.has-cur > button[aria-expanded]')].find((x) => x.textContent.includes('Components'));
        return g && g.getAttribute('aria-expanded') === 'true';
      }),
      `${tag} Components menu opens on its overview`,
    );

    // buttons
    await go('ui-buttons.html');
    await noOverflow('buttons');
    const busy = p.locator('[data-busy-demo]');
    await busy.scrollIntoViewIfNeeded();
    await busy.click();
    ok((await busy.getAttribute('aria-busy')) === 'true', `${tag} busy button marks itself busy`);
    await p.waitForTimeout(1600);
    ok(
      (await busy.getAttribute('aria-busy')) === null && (await toastText()).includes('Saved'),
      `${tag} busy button finishes and says Saved`,
    );
    await p.locator('label[for="tgAlignC"]').click();
    ok(await p.evaluate(() => document.querySelector('#tgAlignC').checked), `${tag} radio toggle picks one`);
    const dd = p.locator('#menus [data-bs-toggle="dropdown"]').first();
    await dd.scrollIntoViewIfNeeded();
    await dd.click();
    await p.waitForTimeout(250);
    let v = await vis('#menus .dropdown-menu.show');
    ok(v && v.shown && v.in, `${tag} menu button opens on screen ${JSON.stringify(v)}`);
    await p.keyboard.press('Escape');

    // badges: chips
    await go('ui-badges.html');
    await noOverflow('badges');
    const nChips = await p.locator('#kitChips .chip-x').count();
    await p.locator('#kitChips .chip-x button').first().click();
    await p.waitForTimeout(150);
    ok((await p.locator('#kitChips .chip-x').count()) === nChips - 1, `${tag} chip removes`);
    ok(
      await p.evaluate(() => document.activeElement && document.activeElement.closest('#kitChips') !== null),
      `${tag} focus stays with the chips`,
    );
    ok((await toastText()).includes('removed'), `${tag} chip removal is announced`);
    ok(
      await p.evaluate(() => {
        const a = getComputedStyle(document.querySelector('.badge.text-bg-note')).backgroundColor;
        const b = getComputedStyle(document.querySelector('.badge.text-bg-accent')).backgroundColor;
        return a !== b;
      }),
      `${tag} solid badges take their own colours`,
    );

    // alerts
    await go('ui-alerts.html');
    await noOverflow('alerts');
    const nAl = await p.locator('#actions .alert').count();
    await p.locator('#actions [data-dismiss-toast]').first().click();
    await p.waitForTimeout(400);
    ok((await p.locator('#actions .alert').count()) === nAl - 1, `${tag} alert action closes its alert`);
    ok((await toastText()).length > 0, `${tag} alert action says what happened`);
    await p.locator('[data-page-toast-undo]').click();
    await p.waitForTimeout(150);
    ok(await p.evaluate(() => !!document.querySelector('.toast-o.on [data-toast-undo]')), `${tag} undo toast shows its button`);
    await p.locator('.toast-o.on [data-toast-undo]').click();
    await p.waitForTimeout(150);
    ok((await toastText()).includes('restored'), `${tag} undo restores`);
    for (const c of ['top-end', 'bottom-start']) {
      const btn = p.locator(`[data-corner="${c}"]`);
      await btn.scrollIntoViewIfNeeded();
      await btn.click();
      await p.waitForTimeout(350);
      v = await vis(`[data-corner-box="${c}"] .toast.show`);
      ok(v && v.shown && v.in, `${tag} corner toast ${c} on screen ${JSON.stringify(v)}`);
    }
    ok(
      await p.evaluate(() => getComputedStyle(document.querySelector('.kit-toasts .toast')).boxShadow !== 'none'),
      `${tag} toasts have their shadow`,
    );

    // cards
    await go('ui-cards.html');
    await noOverflow('cards');
    await p.locator('#kitCarousel .carousel-control-next').click();
    await p.waitForTimeout(900);
    ok(
      await p.evaluate(
        () => [...document.querySelectorAll('#kitCarousel .carousel-item')].findIndex((e) => e.classList.contains('active')) === 1,
      ),
      `${tag} carousel moves on`,
    );
    ok(
      await p.evaluate(() => {
        const c = document.querySelector('.card-solid-accent');
        return getComputedStyle(c.querySelector('.card-body')).color === getComputedStyle(c).color;
      }),
      `${tag} solid card text uses the on-colour`,
    );
    const kt = p.locator('#kitTabs [data-bs-toggle="tab"]');
    if (await kt.count()) {
      await kt.nth(1).click();
      await p.waitForTimeout(250);
      ok(
        await p.evaluate(() => document.querySelectorAll('#kitTabs [data-bs-toggle="tab"]')[1].classList.contains('active')),
        `${tag} card tabs switch`,
      );
    }

    // navs
    await go('ui-navs.html');
    await noOverflow('navs');
    for (const id of ['nvTabs', 'vtTabs']) {
      const t = p.locator(`#${id} [data-bs-toggle]`);
      await t.nth(1).scrollIntoViewIfNeeded();
      await t.nth(1).click();
      await p.waitForTimeout(250);
      ok(
        await p.evaluate((i) => {
          const x = document.querySelectorAll(`#${i} [data-bs-toggle]`)[1];
          return x.classList.contains('active') && document.querySelector(x.dataset.bsTarget).classList.contains('show');
        }, id),
        `${tag} ${id} switches`,
      );
    }

    // overlays
    await go('ui-overlays.html');
    await noOverflow('overlays');
    for (const id of ['mdSm', 'mdLg', 'mdXl', 'mdFull', 'mdConfirm', 'mdScroll']) {
      const btn = p.locator(`[data-bs-target="#${id}"]`);
      await btn.scrollIntoViewIfNeeded();
      await btn.click();
      await p.waitForTimeout(450);
      v = await vis(`#${id} .modal-content`);
      ok(v && v.shown && (v.in || id === 'mdScroll'), `${tag} dialog ${id} opens on screen ${JSON.stringify(v)}`);
      ok(await p.evaluate((i) => !!document.activeElement.closest(`#${i}`), id), `${tag} dialog ${id} takes focus`);
      ok(
        await p.evaluate((i) => getComputedStyle(document.querySelector(`#${i} .modal-content`)).boxShadow !== 'none', id),
        `${tag} dialog ${id} casts its shadow`,
      );
      await p.keyboard.press('Escape');
      await p.waitForTimeout(450);
      ok(!(await vis(`#${id} .modal-content`)).shown, `${tag} dialog ${id} closes on Escape`);
    }
    await p.locator('[data-bs-target="#mdStatic"]').click();
    await p.waitForTimeout(450);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(400);
    ok((await vis('#mdStatic .modal-content')).shown, `${tag} locked dialog stays on Escape`);
    await p.locator('#mdStatic :is(.btn-primary, .btn-accent)').click();
    await p.waitForTimeout(450);
    await p.locator('[data-bs-target="#mdForm"]').click();
    await p.waitForTimeout(450);
    await p.locator('#mdForm [type="submit"]').click();
    await p.waitForTimeout(150);
    ok(
      await p.evaluate(() => document.querySelector('#mdForm form').classList.contains('was-validated')),
      `${tag} invite form checks its field`,
    );
    await p.fill('#mdMail', 'leo@northwind.co');
    await p.locator('#mdForm [type="submit"]').click();
    await p.waitForTimeout(1500);
    ok(!(await vis('#mdForm .modal-content')).shown && (await toastText()).length > 0, `${tag} invite form closes and says so`);
    for (const id of ['ocEnd', 'ocStart', 'ocTop', 'ocBottom']) {
      const btn = p.locator(`[data-bs-target="#${id}"]`);
      await btn.scrollIntoViewIfNeeded();
      await btn.click();
      await p.waitForTimeout(450);
      v = await vis(`#${id}`);
      ok(v && v.shown && v.in, `${tag} side sheet ${id} on screen ${JSON.stringify(v)}`);
      await p.locator(`#${id} .btn-close`).click();
      await p.waitForTimeout(450);
      ok(!(await vis(`#${id}`)).shown, `${tag} side sheet ${id} closes`);
    }
    const ddc = p.locator('#rich-menus [data-bs-toggle="dropdown"]').first();
    await ddc.scrollIntoViewIfNeeded();
    await ddc.click();
    await p.waitForTimeout(250);
    await p.locator('#rich-menus .dropdown-menu.show label').nth(2).click();
    await p.waitForTimeout(200);
    ok(!!(await p.$('#rich-menus .dropdown-menu.show')), `${tag} checks menu stays open while ticking`);
    await p.keyboard.press('Escape');
    for (const sel of ['#popovers [data-bs-toggle="popover"]']) {
      const n = await p.locator(sel).count();
      for (let i = 0; i < n - 1; i++) {
        const btn = p.locator(sel).nth(i);
        await btn.scrollIntoViewIfNeeded();
        await btn.click();
        await p.waitForTimeout(300);
        v = await vis('.popover.show');
        ok(v && v.shown && v.in, `${tag} popover ${i} on screen ${JSON.stringify(v)}`);
        await btn.click();
        await p.waitForTimeout(300);
      }
    }
    if (w > 500) {
      const tips = p.locator('#tooltips [data-bs-toggle="tooltip"]');
      const n = await tips.count();
      for (let i = 0; i < n; i++) {
        const t = tips.nth(i);
        await t.scrollIntoViewIfNeeded();
        await t.hover();
        await p.waitForTimeout(300);
        v = await vis('.tooltip.show');
        ok(v && v.shown && v.in, `${tag} tooltip ${i} on screen ${JSON.stringify(v)}`);
        await p.mouse.move(1, 1);
        await p.waitForTimeout(250);
      }
    }

    // lists
    await go('ui-lists.html');
    await noOverflow('lists');
    await p.locator('#lsAcc .accordion-button').nth(1).click();
    await p.waitForTimeout(450);
    ok(
      await p.evaluate(() => document.querySelectorAll('#lsAcc .accordion-collapse.show').length === 1),
      `${tag} accordion keeps one open`,
    );
    await p.locator('[data-bs-target="#lsO3"]').click();
    await p.waitForTimeout(450);
    ok(
      await p.evaluate(() => document.querySelectorAll('#faq .accordion-collapse.show').length === 3),
      `${tag} several-open accordion keeps all open`,
    );
    const more = p.locator('[data-more-label]');
    await more.scrollIntoViewIfNeeded();
    await more.click();
    await p.waitForTimeout(450);
    ok(
      (await more.textContent()) === 'Show less' && (await more.getAttribute('aria-expanded')) === 'true',
      `${tag} show more opens and relabels`,
    );
    await more.click();
    await p.waitForTimeout(450);
    ok((await more.textContent()) === 'Show more', `${tag} show more closes and relabels`);

    // progress
    await go('ui-progress.html');
    await noOverflow('progress');
    ok(
      await p.evaluate(() =>
        [...document.querySelectorAll('.cring[data-meter]')].every(
          (r) => r.style.getPropertyValue('--v') !== '' && r.getAttribute('role') === 'meter',
        ),
      ),
      `${tag} ring meters read their value`,
    );
    await p.locator('#pgSkel').click();
    await p.waitForTimeout(100);
    ok(
      await p.evaluate(
        () =>
          document.querySelector('#pgSkelBox').hidden &&
          !document.querySelector('#pgSkelReal').hidden &&
          document.querySelector('#pgSkel').getAttribute('aria-pressed') === 'true',
      ),
      `${tag} skeleton swaps for content`,
    );
    await p.close();
  }
  await b.close();
  console.log(`${pass} pass, ${fail} fail`);
  if (errs.length) console.log('ERRORS', [...new Set(errs)].slice(0, 15));
})();
