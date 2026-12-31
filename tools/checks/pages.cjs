// Behaviour checks for Profile, Settings, Pricing and FAQ in four combinations of size, scheme and direction.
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
          Ombri.settings.set('dir', d);
        },
        [scheme, dir],
      );
      await p.waitForTimeout(250);
    };
    const toastText = () => p.evaluate(() => document.querySelector('.toast-o.on')?.textContent || '');
    const noOverflow = async (f) =>
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${tag} ${f} no sideways scroll`);
    const visible = (sel) =>
      p.evaluate((s) => [...document.querySelectorAll(s)].filter((e) => !e.hidden && e.offsetParent !== null).length, sel);

    // ---------- Profile ----------
    await go('profile.html');
    await noOverflow('profile');
    ok(
      await p.evaluate(() => document.querySelector('.ni a[href="profile.html"]')?.getAttribute('aria-current') === 'page'),
      `${tag} sidebar marks Profile`,
    );
    const fol = p.locator('.prof-acts [data-follow]');
    await fol.click();
    ok(
      (await fol.getAttribute('aria-pressed')) === 'true' && (await p.textContent('[data-follow-count]')) === '313',
      `${tag} follow toggles and counts`,
    );
    ok((await toastText()).includes('You follow Alex'), `${tag} follow says so`);
    await fol.click();
    ok((await p.textContent('[data-follow-count]')) === '312', `${tag} unfollow counts back`);
    const seeAll = p.locator('[data-tab-go]');
    await seeAll.scrollIntoViewIfNeeded();
    await seeAll.click();
    await p.waitForTimeout(300);
    ok(
      await p.evaluate(() => document.querySelector('#prP2').classList.contains('show') && document.activeElement.id === 'prT2'),
      `${tag} See all opens Activity`,
    );
    await p.click('[data-act-filter="order"]');
    ok((await visible('.prof-act > li')) === 3, `${tag} activity filter shows 3 orders`);
    await p.click('[data-act-filter="team"]');
    ok((await visible('.prof-act > li')) === 2, `${tag} activity filter shows 2 team items`);
    await p.click('#prT3');
    await p.waitForTimeout(300);
    ok(await p.evaluate(() => document.querySelector('#prP3').classList.contains('show')), `${tag} Projects tab opens`);
    await p.click('#prT5');
    await p.waitForTimeout(300);
    const cf = p.locator('#prP5 [data-follow]').nth(2);
    await cf.click();
    ok(
      (await cf.getAttribute('aria-pressed')) === 'true' && (await cf.textContent()).includes('Following'),
      `${tag} connection follow toggles`,
    );

    // ---------- Settings ----------
    await go('settings.html');
    await noOverflow('settings');
    await p.locator('.set-nav a[href="#billing"]').click();
    await p.waitForTimeout(400);
    ok(
      await p.evaluate(() => document.querySelector('.set-nav a[aria-current="true"]')?.hash === '#billing'),
      `${tag} side menu marks Billing`,
    );
    ok(
      await p.evaluate(() => {
        const r = document.querySelector('#billing').getBoundingClientRect();
        return r.top >= 0 && r.top < 260;
      }),
      `${tag} Billing scrolls into view below the top bar`,
    );
    ok(
      await p.evaluate((s) => document.querySelector(`[name="stScheme"][value="${s}"]`).checked, scheme),
      `${tag} scheme tile shows the scheme in use`,
    );
    const other = scheme === 'dark' ? 'warm' : 'dark';
    await p.locator(`label[for="stSch${other[0].toUpperCase() + other.slice(1)}"]`).click();
    await p.waitForTimeout(200);
    ok(await p.evaluate(() => Ombri.settings.get().scheme), `${tag} scheme read`);
    ok((await p.evaluate(() => Ombri.settings.get().scheme)) === other, `${tag} scheme tile changes the real scheme`);
    await p.evaluate((s) => Ombri.settings.set('scheme', s), scheme);
    await p.waitForTimeout(150);
    ok(
      await p.evaluate((s) => document.querySelector(`[name="stScheme"][value="${s}"]`).checked, scheme),
      `${tag} tiles follow a change made elsewhere`,
    );
    await p.locator('[data-check-all="ntSms[]"]').scrollIntoViewIfNeeded();
    await p.locator('[data-check-all="ntSms[]"]').click();
    ok(
      await p.evaluate(() => [...document.querySelectorAll('[name="ntSms[]"]')].every((c) => c.checked)),
      `${tag} column tick-all ticks every text alert`,
    );
    const nSess = await p.locator('#security .set-list li').count();
    await p.locator('[data-signout]').first().click();
    ok(
      (await p.locator('#security .set-list li').count()) === nSess - 1 && (await toastText()).startsWith('Signed out of'),
      `${tag} sign out removes the device`,
    );
    await p.locator('[data-signout-all]').click();
    ok((await p.locator('#security .set-list li').count()) === 1, `${tag} sign out everywhere leaves this device`);
    const nMem = await p.locator('.set-members li').count();
    await p.locator('[data-remove-member]').first().scrollIntoViewIfNeeded();
    await p.locator('[data-remove-member]').first().click();
    ok((await p.locator('.set-members li').count()) === nMem - 1, `${tag} remove member`);
    await p.locator('.toast-o.on [data-toast-undo]').click();
    await p.waitForTimeout(100);
    ok((await p.locator('.set-members li').count()) === nMem, `${tag} undo brings the member back`);
    await p.selectOption('#stRoleLeo', 'Manager');
    ok((await toastText()).includes('Leo Kim is now Manager'), `${tag} role change says so`);
    await p.locator('[data-revoke]').first().scrollIntoViewIfNeeded();
    await p.locator('[data-revoke]').first().click();
    ok(await p.evaluate(() => document.querySelector('[data-revoke]').disabled), `${tag} revoke disables the key`);
    await p.locator('[data-bs-target="#stDelModal"]').scrollIntoViewIfNeeded();
    await p.locator('[data-bs-target="#stDelModal"]').click();
    await p.waitForTimeout(450);
    ok(await p.evaluate(() => document.querySelector('#stDelGo').disabled), `${tag} delete starts locked`);
    await p.fill('#stDelName', 'Northwind');
    ok(!(await p.evaluate(() => document.querySelector('#stDelGo').disabled)), `${tag} typing the name unlocks delete`);
    await p.click('#stDelGo');
    await p.waitForTimeout(450);
    ok(
      !(await p.evaluate(() => document.querySelector('#stDelModal').classList.contains('show'))) &&
        (await toastText()).includes('Nothing was deleted'),
      `${tag} delete closes and says nothing was deleted`,
    );
    await p.fill('#stFirst', '');
    await p.locator('#account [type="submit"]').scrollIntoViewIfNeeded();
    await p.locator('#account [type="submit"]').click();
    await p.waitForTimeout(150);
    ok(
      await p.evaluate(
        () => document.querySelector('#account form').classList.contains('was-validated') && document.activeElement.id === 'stFirst',
      ),
      `${tag} account form checks the name`,
    );
    ok((await p.textContent('#stBioCount')).includes('characters left'), `${tag} bio counter shows what's left`);

    // ---------- Pricing ----------
    await go('pricing.html');
    await noOverflow('pricing');
    const growth = () => p.textContent('#pp2 ~ .pr-price b');
    ok((await growth()) === '$29', `${tag} Growth $29 a month`);
    await p.click('[data-cycle="y"]');
    ok(
      (await growth()) === '$23' &&
        !(await p.evaluate(() => document.querySelector('#pp2').parentElement.querySelector('[data-yearly-note]').hidden)),
      `${tag} yearly price and note`,
    );
    ok((await p.textContent('#pp2 ~ [data-yearly-note] [data-price-year]')) === '$276', `${tag} yearly total`);
    await p.selectOption('#prCur', 'gbp');
    ok((await growth()) === '£19', `${tag} yearly in pounds`);
    await p.click('[data-cycle="m"]');
    await p.selectOption('#prCur', 'usd');
    ok((await growth()) === '$29', `${tag} back to monthly dollars`);
    await p.locator('#prProducts').scrollIntoViewIfNeeded();
    await p.evaluate(() => {
      const r = document.querySelector('#prProducts');
      r.value = 600;
      r.dispatchEvent(new Event('input', { bubbles: true }));
    });
    ok((await p.textContent('#prFit')) === 'Scale', `${tag} 600 products need Scale`);
    await p.evaluate(() => {
      const r = document.querySelector('#prProducts');
      r.value = 20;
      r.dispatchEvent(new Event('input', { bubbles: true }));
      const s = document.querySelector('#prSeats');
      s.value = 1;
      s.dispatchEvent(new Event('input', { bubbles: true }));
    });
    ok((await p.textContent('#prFit')) === 'Starter', `${tag} small store fits Starter`);
    await p.evaluate(() => {
      const s = document.querySelector('#prSeats');
      s.value = 18;
      s.dispatchEvent(new Event('input', { bubbles: true }));
    });
    ok((await p.textContent('#prFit')) === 'Enterprise', `${tag} 18 seats need Enterprise`);
    await p.locator('label[for="prAdd1"]').scrollIntoViewIfNeeded();
    await p.click('label[for="prAdd1"]');
    await p.click('label[for="prAdd2"]');
    ok((await p.textContent('#prAddSum')) === '$28', `${tag} add-ons add up`);
    await p.locator('label[for="prPick3"]').scrollIntoViewIfNeeded();
    await p.click('label[for="prPick3"]');
    ok((await p.textContent('[data-pick-go]')) === 'Continue with Scale', `${tag} plan list labels its button`);

    // ---------- FAQ ----------
    await go('faq.html');
    await noOverflow('faq');
    await p.fill('#fqQ', 'refund');
    await p.waitForTimeout(400);
    const n = await visible('[data-q]');
    ok(n >= 1 && n < 18 && (await p.textContent('#fqCount')).includes(`${n} of 18`), `${tag} search narrows (${n})`);
    ok(
      await p.evaluate(() =>
        [...document.querySelectorAll('[data-q]:not([hidden]) .accordion-collapse')].every(
          (c) => c.classList.contains('show') || c.classList.contains('collapsing'),
        ),
      ),
      `${tag} matches open`,
    );
    await p.fill('#fqQ', 'zzqq');
    await p.waitForTimeout(400);
    ok(
      (await visible('[data-q]')) === 0 && !(await p.evaluate(() => document.querySelector('.fq-none').hidden)),
      `${tag} no match shows the empty state`,
    );
    await p.click('[data-clear]');
    await p.waitForTimeout(150);
    ok((await visible('[data-q]')) === 18, `${tag} clear shows all`);
    await p.locator('.fq-cat[data-cat="payments"]').scrollIntoViewIfNeeded();
    await p.click('.fq-cat[data-cat="payments"]');
    await p.waitForTimeout(150);
    ok(
      (await visible('[data-q]')) === 3 && (await p.getAttribute('.fq-cat[data-cat="payments"]', 'aria-pressed')) === 'true',
      `${tag} topic shows its answers`,
    );
    await p.click('.fq-cat[data-cat="all"]');
    await p.locator('[data-fill="payout"]').scrollIntoViewIfNeeded();
    await p.click('[data-fill="payout"]');
    await p.waitForTimeout(150);
    ok((await p.inputValue('#fqQ')) === 'payout' && (await visible('[data-q]')) >= 1, `${tag} popular word fills the search`);
    const yes = p.locator('[data-q]:not([hidden]) [data-helpful="yes"]').first();
    await yes.scrollIntoViewIfNeeded();
    await yes.click();
    ok((await p.locator('.fq-thanks').count()) === 1, `${tag} helpful answer thanks`);
    await p.close();
  }
  await b.close();
  console.log(`${pass} pass, ${fail} fail`);
  if (errs.length) console.log('ERRORS', [...new Set(errs)].slice(0, 15));
})();
