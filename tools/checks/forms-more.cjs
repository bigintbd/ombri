// Behaviour checks for the 0.9 form additions. node formtest2.js [scheme] [dir]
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
  for (const [scheme, dir] of [
    ['slate', 'ltr'],
    ['dark', 'rtl'],
  ]) {
    const open = async (pg, w = 1440) => {
      const p = await b.newPage({ viewport: { width: w, height: 900 } });
      p.on('pageerror', (e) => errs.push(pg + ' ' + e.message));
      p.on('console', (m) => {
        if (m.type() === 'error') errs.push(pg + ' ' + m.text());
      });
      await p.goto(BASE + pg);
      await p.evaluate(([s, d]) => Ombri.settings.set({ scheme: s, dir: d, motion: 'reduced' }), [scheme, dir]);
      await p.waitForTimeout(300);
      return p;
    };
    const val = (p, sel) => p.$eval(sel, (e) => e.value);
    // ---- Elements
    let p = await open('forms-elements.html');
    ok(await p.$eval('#ckD1', (e) => e.indeterminate), 'indeterminate starts');
    await p.click('label[for="ckAll"]');
    ok(await p.$$eval('input[name="notify[]"]', (a) => a.every((x) => x.checked)), 'tick all ticks kids');
    await p.click('label[for="ckN2"]');
    ok(await p.$eval('#ckAll', (e) => e.indeterminate && !e.checked), 'tick all goes mixed');
    await p.fill('#pkColorHex', '#2563eb');
    await p.$eval('#pkColorHex', (e) => e.dispatchEvent(new Event('change')));
    ok((await val(p, '#pkColor')) === '#2563eb', 'hex text sets colour well');
    await p.click('[data-color-pick="#db2777"]');
    ok((await val(p, '#pkColorHex')) === '#db2777', 'preset sets hex');
    ok(await p.$eval('[data-color-pick="#db2777"]', (e) => e.getAttribute('aria-pressed') === 'true'), 'preset pressed');
    ok(await p.$eval('.color-box', (e) => e.style.getPropertyValue('--pick') === '#db2777'), 'sample colour follows');
    const h0 = await p.$eval('#taGrow', (e) => e.offsetHeight);
    await p.fill('#taGrow', 'a\nb\nc\nd\ne\nf');
    const h1 = await p.$eval('#taGrow', (e) => e.offsetHeight);
    ok(h1 > h0, 'textarea grows');
    await p.fill('#taGrow', Array(20).fill('line').join('\n'));
    ok(await p.$eval('#taGrow', (e) => getComputedStyle(e).overflowY === 'auto'), 'textarea caps and scrolls');
    await p.setInputFiles('#feAvatar', { name: 'a.png', mimeType: 'image/png', buffer: Buffer.from('89504e470d0a1a0a', 'hex') });
    ok(await p.$eval('#feAvatarImg', (e) => e.src.startsWith('blob:')), 'avatar preview');
    await p.click('[data-avatar-clear="feAvatar"]');
    ok(await p.$eval('#feAvatarImg', (e) => e.src.startsWith('data:')), 'avatar reset');
    await p.setInputFiles('#feAvatar', { name: 'a.txt', mimeType: 'text/plain', buffer: Buffer.from('hi') });
    ok(await p.$eval('#feAvatarImg', (e) => e.src.startsWith('data:')), 'non-picture refused');
    await p.close();
    // ---- Advanced
    p = await open('forms-advanced.html');
    await p.click('#mkCard');
    await p.keyboard.type('4242424242424242');
    ok((await val(p, '#mkCard')) === '4242 4242 4242 4242', 'card spaced');
    ok((await p.textContent('#mkBrand')) === 'Visa', 'card brand');
    await p.fill('#mkCard', '');
    await p.click('#mkCard');
    await p.keyboard.type('378282246310005');
    ok((await val(p, '#mkCard')) === '3782 822463 10005', 'amex grouping');
    await p.click('#mkExp');
    await p.keyboard.type('829');
    ok((await val(p, '#mkExp')) === '08 / 29', 'expiry pads month');
    await p.click('#mkDate');
    await p.keyboard.type('24122026');
    ok((await val(p, '#mkDate')) === '24/12/2026', 'date slashes');
    ok(await p.$eval('#mkDate', (e) => e.checkValidity()), 'date valid');
    await p.click('#mkTime');
    await p.keyboard.type('0930');
    ok((await val(p, '#mkTime')) === '09:30', 'time colon');
    ok((await val(p, '#mkMoney')) === '1,250,000.5', 'money starts formatted');
    await p.fill('#mkMoney', '');
    await p.click('#mkMoney');
    await p.keyboard.type('98765.432');
    ok((await val(p, '#mkMoney')) === '98,765.43', 'money commas and 2 decimals');
    // inline edit
    await p.click('[data-inline-edit="Store name"] .ie-edit');
    ok(await p.$eval('[data-inline-edit="Store name"] .ie-form', (e) => !e.hidden), 'inline edit opens');
    await p.fill('[data-inline-edit="Store name"] .ie-form input', 'Northwind Living');
    await p.keyboard.press('Enter');
    ok((await p.textContent('[data-inline-edit="Store name"] .ie-value')) === 'Northwind Living', 'inline saves');
    ok(await p.evaluate(() => document.activeElement.classList.contains('ie-edit')), 'focus back on Edit');
    await p.click('[data-inline-edit="Order prefix"] .ie-edit');
    await p.fill('[data-inline-edit="Order prefix"] input', 'bad prefix');
    await p.keyboard.press('Enter');
    ok(await p.$eval('[data-inline-edit="Order prefix"] .ie-form', (e) => !e.hidden), 'inline invalid stays open');
    await p.keyboard.press('Escape');
    ok((await p.textContent('[data-inline-edit="Order prefix"] .ie-value')) === 'NW-', 'escape cancels');
    // transfer
    const n = (i) => p.$$eval('.xfer-pane', (ps, i) => ps[i].querySelectorAll('.xfer-item').length, i);
    ok((await n(0)) === 7 && (await n(1)) === 2, 'transfer starts 7/2');
    ok(await p.$eval('[data-xfer="add"]', (e) => e.disabled), 'add disabled without ticks');
    await p.click('.xfer-pane >> nth=0 >> text=Refund orders');
    await p.click('.xfer-pane >> nth=0 >> text=See reports');
    await p.click('[data-xfer="add"]');
    ok((await n(0)) === 5 && (await n(1)) === 4, 'two moved');
    ok((await p.$eval('input[name="permissions"]', (e) => e.value)).split(',').length === 4, 'hidden value');
    await p.fill('.xfer-pane >> nth=0 >> input[type="search"]', 'prod');
    ok((await p.$$eval('.xfer-pane:first-child .xfer-item:not([hidden])', (a) => a.length)) === 1, 'filter');
    await p.click('[data-xfer="add-all"]');
    ok((await n(1)) === 5, 'add all shown');
    await p.dblclick('.xfer-pane >> nth=1 >> text=Ship orders');
    ok((await n(1)) === 4, 'double click moves back');
    // cascade
    await p.selectOption('#csCountry', 'Netherlands');
    ok(!(await p.$eval('#csRegion', (e) => e.disabled)), 'region enabled');
    await p.selectOption('#csRegion', 'South Holland');
    await p.selectOption('#csCity', 'Rotterdam');
    ok((await p.textContent('#csOut')).includes('Rotterdam, South Holland, Netherlands'), 'cascade summary');
    await p.selectOption('#csCountry', '');
    ok(await p.$eval('#csCity', (e) => e.disabled), 'cascade resets');
    // editor
    await p.click('.ed-area p');
    await p.keyboard.press('End');
    await p.keyboard.type(' Extra words here.');
    ok((await p.textContent('.ed-count')).includes('words'), 'word count');
    await p.evaluate(() => {
      const p = document.querySelector('.ed-area p');
      const r = document.createRange();
      r.selectNodeContents(p.firstChild);
      const s = getSelection();
      s.removeAllRanges();
      s.addRange(r);
    });
    await p.click('[data-cmd="italic"]');
    ok(await p.$eval('[data-cmd="italic"]', (e) => e.getAttribute('aria-pressed') === 'true'), 'italic pressed');
    ok(await p.$eval('input[name="description"]', (e) => /<i>|<em>/.test(e.value)), 'hidden html has italic');
    await p.focus('[data-cmd="bold"]');
    await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    ok(await p.evaluate(() => document.activeElement.dataset.cmd === 'italic'), 'toolbar arrows');
    await p.click('[data-cmd="link"]');
    ok(await p.$eval('.ed-link', (e) => !e.hidden), 'link row opens');
    await p.fill('.ed-link input', 'javascript:alert(1)');
    await p.keyboard.press('Enter');
    ok(!(await p.$eval('.ed-area', (e) => e.innerHTML.includes('javascript:'))), 'unsafe link refused');
    await p.close();
    // ---- Layouts
    p = await open('forms-layouts.html');
    await p.click('[data-bs-target="#flModal"]');
    await p.waitForTimeout(400);
    ok(await p.$eval('#flModal', (e) => e.classList.contains('show')), 'modal opens');
    await p.fill('#qaTitle', 'Vase');
    await p.click('#qaPrice');
    await p.keyboard.type('25');
    await p.click('#flModal [type="submit"]');
    await p.waitForTimeout(1500);
    ok(!(await p.$eval('#flModal', (e) => e.classList.contains('show'))), 'modal closes after save');
    await p.click('#checkout [type="submit"]');
    ok(await p.$eval('#checkout form', (e) => e.classList.contains('was-validated')), 'checkout validates');
    await p.close();
    // ---- Wizards
    p = await open('forms-wizard.html');
    const v = '.wz-v';
    await p.click(`${v} [data-wz="next"]`);
    ok(await p.$eval(`${v} .wz-panel`, (e) => e.classList.contains('was-validated')), 'vertical blocks empty');
    await p.selectOption('#wvClient', 'Lumen Studio');
    await p.fill('#wvMail', 'ap@lumen.studio');
    await p.click(`${v} [data-wz="next"]`);
    await p.click(`${v} [data-wz="next"]`);
    await p.click(`${v} [data-wz="next"]`);
    ok((await p.textContent(`${v} [data-review="client"]`)) === 'Lumen Studio', 'vertical review');
    ok(await p.$eval(`${v} .wz-bar`, (e) => e.style.getPropertyValue('--done') === '100%'), 'vertical bar full');
    await p.click(`${v} [type="submit"]`);
    ok(await p.$eval(`${v}`, (e) => e.hidden), 'vertical done');
    const t = '.wz-t';
    ok(
      await p.$eval(`${t} .wz-bar`, (e) => Math.round(parseFloat(e.style.getPropertyValue('--done'))) === 33),
      'tabs bar counts first step',
    );
    await p.fill('#wtTitle', 'Lamp');
    await p.click(`${t} [data-wz="next"]`);
    await p.click(`${t} [data-wz="next"]`);
    ok(await p.$eval('#wtPrice', (e) => e.matches(':invalid')), 'tabs price required');
    await p.click('#wtPrice');
    await p.keyboard.type('49');
    await p.click(`${t} [data-wz="next"]`);
    ok(await p.$eval(`${t} .wz-bar`, (e) => e.style.getPropertyValue('--done') === '100%'), 'tabs bar full');
    await p.click(`${t} [type="submit"]`);
    ok(await p.$eval(`${t}`, (e) => e.hidden), 'tabs done');
    await p.close();
    // ---- Validation
    p = await open('forms-validation.html');
    await p.click('#every [type="submit"]');
    const sum = await p.textContent('#vaSum .form-sum-t-text');
    ok(/1[0-1] things need fixing/.test(sum), 'summary count ' + sum);
    ok(await p.evaluate(() => document.activeElement.id === 'vaSum'), 'summary focused');
    await p.click('#lvSlug');
    await p.keyboard.type('northwind');
    await p.waitForTimeout(1200);
    ok(await p.$eval('#lvSlug', (e) => e.classList.contains('is-invalid')), 'taken name marked');
    await p.fill('#lvSlug', '');
    await p.click('#lvSlug');
    await p.keyboard.type('maple-goods');
    await p.waitForTimeout(1200);
    ok(await p.$eval('#lvSlug', (e) => e.classList.contains('is-valid')), 'free name marked');
    await p.click('#svForm [type="submit"]');
    await p.waitForTimeout(1100);
    ok(await p.$eval('#svSum', (e) => !e.hidden && e.querySelectorAll('li').length === 2), 'server errors listed');
    ok(await p.$eval('#svMail', (e) => e.classList.contains('is-invalid')), 'server marks field');
    await p.fill('#svMail', 'sam@maple.co');
    await p.fill('#svCoupon', 'WINTER25');
    await p.click('#svForm [type="submit"]');
    await p.waitForTimeout(1100);
    ok(await p.$eval('#svSum', (e) => e.hidden), 'server passes');
    await p.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  console.log(errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'no console errors');
  await b.close();
})();
