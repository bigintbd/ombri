// Forms and tables pages: behaviour checks. NODE_PATH=/tmp/ombri-tools/node_modules BASE=' + BASE + ' node formtest.js
const { launch, BASE } = require('./lib.cjs');
const fs = require('fs');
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
    const ctx = await b.newContext({ viewport: { width: 1366, height: 900 }, acceptDownloads: true });
    await ctx.addInitScript(
      ([s, d]) => {
        if (!sessionStorage.x) {
          localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: { scheme: s, dir: d } }));
          sessionStorage.x = 1;
        }
      },
      [scheme, dir],
    );
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(scheme + ' ' + p.url() + ': ' + e.message));
    p.on('console', (m) => {
      if (m.type() === 'error') errs.push(scheme + ' ' + p.url() + ': ' + m.text());
    });
    const go = async (f) => {
      await p.goto(BASE + f);
      await p.waitForTimeout(500);
    };
    const q = (f, a) => p.evaluate(f, a);
    const T = (m) => `${scheme}/${dir} ${m}`;
    const toastHas = (re) => q((s) => new RegExp(s).test(document.querySelector('.toast-o')?.textContent || ''), re.source);

    // menu
    await go('forms-elements.html');
    ok(
      await q(() => {
        const li = document.querySelector('.side a[href="forms-elements.html"]').closest('.ni.open, .sub')?.closest('.ni');
        return (
          li &&
          li.classList.contains('open') &&
          document.querySelector('.side a[href="forms-elements.html"]').getAttribute('aria-current') === 'page'
        );
      }),
      T('Forms branch open with Form elements current'),
    );
    ok(
      await q(() =>
        [
          'forms-elements.html',
          'forms-advanced.html',
          'forms-layouts.html',
          'forms-wizard.html',
          'tables-basic.html',
          'tables-data.html',
        ].every((h) => {
          const a = document.querySelector(`.side a[href="${h}"]`);
          return a && !a.hasAttribute('data-soon');
        }),
      ),
      T('all 6 pages linked in the sidebar'),
    );

    // character count
    ok(
      await q(
        () =>
          document.getElementById('feBioCount').textContent === `${160 - document.getElementById('feBio').value.length} characters left`,
      ),
      T('count shows characters left'),
    );
    await p.fill('#feBio', 'x'.repeat(170));
    ok(
      await q(() => {
        const c = document.getElementById('feBioCount');
        return (
          c.textContent === '10 characters over the limit' &&
          c.classList.contains('over') &&
          !document.getElementById('feBio').checkValidity()
        );
      }),
      T('count over the limit flags the field'),
    );
    // range read-out with labels
    await p.focus('#feDay');
    await p.keyboard.press('ArrowUp');
    await p.keyboard.press('ArrowUp');
    ok(
      await q(
        () =>
          document.getElementById('feDayOut').value === 'Wednesday' &&
          document.getElementById('feDay').getAttribute('aria-valuetext') === 'Wednesday',
      ),
      T('range names its step'),
    );
    await p.focus('#feVol');
    await p.keyboard.press('ArrowUp');
    ok(await q(() => document.getElementById('feVolOut').value === '20%'), T('range read-out with unit'));
    // dropzone
    fs.writeFileSync('/tmp/w/sample.png', Buffer.alloc(2048, 1));
    fs.writeFileSync('/tmp/w/brief.pdf', Buffer.alloc(300 * 1024, 1));
    await p.setInputFiles('#feUpload', ['/tmp/w/sample.png', '/tmp/w/brief.pdf']);
    await p.waitForTimeout(200);
    ok(
      await q(() => {
        const li = [...document.querySelectorAll('#feFiles .dz-file')];
        return (
          li.length === 2 && /2 KB/.test(li[0].textContent) && /300 KB/.test(li[1].textContent) && document.querySelector('.dz-none').hidden
        );
      }),
      T('drop area lists two files with sizes'),
    );
    await p.click('#feFiles .dz-x >> nth=0');
    await p.waitForTimeout(150);
    ok(
      await q(
        () =>
          document.querySelectorAll('#feFiles .dz-file').length === 1 &&
          /brief\.pdf/.test(document.activeElement.getAttribute('aria-label') || ''),
      ),
      T('remove a file, focus moves to the next Remove'),
    );
    await p.click('#feFiles .dz-x');
    await p.waitForTimeout(150);
    ok(await q(() => !document.querySelector('.dz-none').hidden), T('empty list shows the note again'));

    // advanced: tags
    await go('forms-advanced.html');
    ok(
      await q(() => [...document.querySelectorAll('.tag span')].map((s) => s.textContent).join() === 'Handmade,Eco'),
      T('tags start from the hidden value'),
    );
    await p.click('#faTagIn');
    await p.keyboard.type('Gift idea');
    await p.keyboard.press('Enter');
    await p.keyboard.type('eco,');
    ok(
      await q(
        () =>
          document.querySelector('input[name="tags"]').value === 'Handmade,Eco,Gift idea' &&
          /already added/.test(document.querySelector('.tag-live').textContent),
      ),
      T('Enter adds, a duplicate is skipped and said'),
    );
    await p.fill('#faTagIn', '');
    await p.keyboard.press('Backspace');
    ok(await q(() => document.querySelector('input[name="tags"]').value === 'Handmade,Eco'), T('Backspace removes the last tag'));
    await p.click('.tag-x >> nth=0');
    await p.click('.tag-x >> nth=0');
    ok(
      await q(
        () =>
          document.querySelectorAll('.tag').length === 0 &&
          !document.getElementById('faTagIn').checkValidity() &&
          document.activeElement.id === 'faTagIn',
      ),
      T('removing every tag makes the field required, focus in input'),
    );
    // combobox
    await p.click('#faOwner');
    ok(await q(() => document.getElementById('faOwner').getAttribute('aria-expanded') === 'true'), T('combo opens on click'));
    await p.keyboard.type('le');
    ok(
      await q(
        () =>
          [...document.querySelectorAll('#faOwnerList [role="option"]')]
            .filter((o) => !o.hidden)
            .map((o) => o.dataset.value)
            .join() === 'leo,jordan',
      ),
      T('combo filters as you type'),
    );
    await p.keyboard.press('ArrowDown');
    ok(
      await q(
        () => document.getElementById(document.getElementById('faOwner').getAttribute('aria-activedescendant'))?.dataset.value === 'jordan',
      ),
      T('ArrowDown moves the active option'),
    );
    await p.keyboard.press('Enter');
    ok(
      await q(
        () =>
          document.getElementById('faOwner').value === 'Jordan Lee' &&
          document.querySelector('input[name="owner"]').value === 'jordan' &&
          document.getElementById('faOwner').getAttribute('aria-expanded') === 'false' &&
          document.getElementById('faOwner').checkValidity(),
      ),
      T('Enter picks the option'),
    );
    await p.fill('#faOwner', 'Nobody');
    ok(
      await q(
        () =>
          !document.querySelector('.combo-none').hidden &&
          document.querySelector('input[name="owner"]').value === '' &&
          !document.getElementById('faOwner').checkValidity(),
      ),
      T('typed text that is no option is not a choice'),
    );
    await p.keyboard.press('Escape');
    ok(await q(() => document.getElementById('faOwner').getAttribute('aria-expanded') === 'false'), T('Escape closes'));
    ok(await q(() => document.getElementById('faCountry').value === 'United Kingdom'), T('preset value shows its label'));
    // stepper
    await p.click('[aria-label="One fewer"]');
    ok(
      await q(
        () =>
          document.getElementById('faQty').value === '1' &&
          document.querySelector('[aria-label="One fewer"]').disabled &&
          document.activeElement.id === 'faQty',
      ),
      T('stepper stops at min, focus kept'),
    );
    await p.fill('#faSeats', '45');
    await p.click('[aria-label="5 more"]');
    ok(
      await q(() => document.getElementById('faSeats').value === '50' && document.querySelector('[aria-label="5 more"]').disabled),
      T('stepper stops at max'),
    );
    // dual range
    await p.focus('[aria-label="Lowest price"]');
    for (let i = 0; i < 40; i++) await p.keyboard.press('ArrowUp');
    ok(
      await q(() => {
        const [a, b] = [...document.querySelectorAll('.dual .form-range')].map((x) => Number(x.value));
        return a <= b - 10 && document.querySelector('[data-low]').value === `$${a}`;
      }),
      T('low handle never passes the high one'),
    );
    // rating
    await p.click('label[for="faRate2"]');
    ok(await q(() => document.getElementById('faRate2').checked), T('rating picks 2 stars'));

    // layouts: summary and live checks
    await go('forms-layouts.html');
    await p.click('#check [type="submit"]');
    await p.waitForTimeout(150);
    ok(
      await q(() => {
        const s = document.getElementById('flSum');
        return (
          !s.hidden && document.activeElement === s && /5 things need fixing/.test(s.textContent) && s.querySelectorAll('li').length === 5
        );
      }),
      T('summary lists 5 problems and takes focus'),
    );
    await p.click('#flSum li a >> nth=2');
    ok(await q(() => document.activeElement.id === 'flEmail'), T('a summary link focuses its field'));
    await p.fill('#flEmail', 'not-an-email');
    await p.press('#flEmail', 'Tab');
    ok(await q(() => document.getElementById('flEmail').classList.contains('is-invalid')), T('live check flags a bad email on leaving'));
    await p.fill('#flEmail', 'mia@example.com');
    ok(await q(() => document.getElementById('flEmail').classList.contains('is-valid')), T('live check clears as it is fixed'));
    await p.fill('#flFirst', 'Mia');
    await p.fill('#flLast', 'Reyes');
    await p.selectOption('#flRole', 'Manager');
    await p.check('#flAgree');
    await p.click('#check [type="submit"]');
    await p.waitForTimeout(1000);
    ok(
      (await q(() => document.getElementById('flSum').hidden)) && (await toastHas(/Invite sent/)),
      T('valid form hides the summary and finishes'),
    );

    // wizard
    await go('forms-wizard.html');
    ok(
      await q(
        () =>
          document.querySelector('.wz-count').textContent === 'Step 1 of 4' &&
          document.querySelector('[data-wz="back"]').hidden &&
          document.querySelector('form[data-wizard]').querySelectorAll('.wz-step:disabled').length === 3,
      ),
      T('wizard starts on step 1, later steps locked'),
    );
    await p.click('[data-wz="next"]');
    ok(
      await q(() => !document.querySelectorAll('.wz-panel')[0].hidden && document.activeElement.id === 'wzName'),
      T('Continue with empty fields stays and focuses the first'),
    );
    await p.fill('#wzName', 'Alex Morgan');
    await p.fill('#wzEmail', 'alex@northwind.example');
    await p.fill('#wzPw', 'Abcdefgh12!x');
    await p.click('[data-wz="next"]');
    ok(
      await q(
        () =>
          !document.querySelectorAll('.wz-panel')[1].hidden &&
          document.activeElement.id === 'wz2' &&
          document.querySelector('.wz-steps li').classList.contains('is-done'),
      ),
      T('step 2 shown, heading focused, step 1 done'),
    );
    await p.fill('#wzStore', 'Northwind');
    await p.fill('#wzSlug', 'Bad Slug');
    await p.keyboard.press('Enter');
    ok(await q(() => !document.querySelectorAll('.wz-panel')[1].hidden), T('Enter checks the step too (bad address stays)'));
    await p.fill('#wzSlug', 'northwind');
    await p.selectOption('#wzCat', 'Homeware');
    await p.click('[data-wz="next"]');
    await p.click('[data-wz="next"]');
    ok(
      await q(
        () =>
          !document.querySelectorAll('.wz-panel')[2].hidden && getComputedStyle(document.querySelector('.wz-plan-err')).display === 'block',
      ),
      T('no plan picked shows the message'),
    );
    await p.click('label[for="wzP2"]');
    await p.click('label[for="wzB2"]');
    await p.click('[data-wz="next"]');
    ok(
      await q(() => {
        const v = (n) => document.querySelector(`[data-review="${n}"]`).textContent;
        return (
          v('name') === 'Alex Morgan' &&
          v('slug') === 'northwind' &&
          v('plan') === 'Growth' &&
          v('billing') === 'Yearly' &&
          v('currency') === 'GBP, British pound' &&
          v('category') === 'Homeware'
        );
      }),
      T('review sums up every step'),
    );
    await p.click('.wz-step >> nth=0');
    ok(
      await q(() => !document.querySelectorAll('.wz-panel')[0].hidden && !document.querySelectorAll('.wz-step')[3].disabled),
      T('a done step can be revisited, later ones stay open'),
    );
    await p.click('.wz-step >> nth=3');
    await p.click('[data-wz="next"]').catch(() => {});
    await p.click('form[data-wizard] [type="submit"]');
    ok(await q(() => getComputedStyle(document.getElementById('wzTermsErr')).display === 'block'), T('finish without the box flags it'));
    await p.check('#wzTerms');
    await p.click('form[data-wizard] [type="submit"]');
    await p.waitForTimeout(200);
    ok(
      await q(
        () =>
          document.querySelector('form[data-wizard]').hidden &&
          !document.querySelector('.wz-done').hidden &&
          document.activeElement === document.querySelector('.wz-done h2'),
      ),
      T('finish shows the done panel'),
    );
    await p.click('[data-wz="again"]');
    ok(
      await q(
        () =>
          !document.querySelector('form[data-wizard]').hidden &&
          document.querySelector('.wz-count').textContent === 'Step 1 of 4' &&
          document.getElementById('wzName').value === '',
      ),
      T('Start again resets'),
    );

    // data table
    await go('tables-data.html');
    const rows = () => q(() => document.querySelectorAll('#orders tbody tr[data-k]').length);
    ok(
      (await rows()) === 8 && (await q(() => /1–8 of 64/.test(document.querySelector('#orders .dt-count').textContent))),
      T('orders: 8 rows of 64'),
    );
    await p.selectOption('#orders .dt-size select', '16');
    ok((await rows()) === 16, T('rows per page changes to 16'));
    ok(
      await q(() => getComputedStyle(document.querySelector('#orders th[data-col="4"]')).display === 'none'),
      T('Items column starts hidden'),
    );
    await p.click('#orders .dt-cols .btn');
    await p.click('#orders .dt-colopt:has([data-col="4"])');
    await p.click('#orders .dt-colopt:has([data-col="3"])');
    ok(
      await q(
        () =>
          getComputedStyle(document.querySelector('#orders th[data-col="4"]')).display !== 'none' &&
          getComputedStyle(document.querySelector('#orders tbody tr[data-k] td:nth-child(7)')).display !== 'none' &&
          getComputedStyle(document.querySelector('#orders th[data-col="3"]')).display === 'none',
      ),
      T('columns menu shows Items, hides Channel'),
    );
    await p.keyboard.press('Escape');
    await p.click('#orders .dt-exp > button');
    const [dl] = await Promise.all([p.waitForEvent('download', { timeout: 5000 }).catch(() => null), p.click('#orders [data-exp="csv"]')]);
    const csv = dl ? fs.readFileSync(await dl.path(), 'utf8') : '';
    ok(
      dl &&
        dl.suggestedFilename() === 'northwind-orders.csv' &&
        csv.split('\r\n').length === 65 &&
        /^\ufeffOrder,Customer,Date,Items,Status,Total/.test(csv),
      T('CSV has 64 rows and the shown columns ' + csv.slice(0, 60)),
    );
    await p.selectOption('#orders .dt-filter select', 'Pending');
    const pend = await q(() => document.querySelectorAll('#orders tbody tr[data-k]').length);
    await p.click('#orders .dt-all');
    ok(
      await q(
        (n) =>
          new RegExp(`${n} selected`).test(document.querySelector('#orders .dt-picked').textContent) &&
          !!document.querySelector('#orders [data-bulk="ship"]'),
        pend,
      ),
      T(`select all ${pend} pending shows bulk buttons`),
    );
    await p.click('#orders [data-bulk="ship"]');
    ok(
      (await toastHas(new RegExp(`${pend} orders? marked shipped`))) &&
        (await q(() => document.querySelectorAll('#orders tbody tr[data-k]').length === 0)),
      T('bulk ship moves them out of Pending'),
    );
    await p.selectOption('#orders .dt-filter select', 'Any status');
    await p.click('#orders tbody tr[data-k] .dt-xbtn >> nth=0');
    ok(
      await q(() => {
        const b = document.querySelector('#orders .dt-xbtn[aria-expanded="true"]');
        const d = b && document.getElementById(b.getAttribute('aria-controls'));
        return d && !d.hidden && d.querySelectorAll('.od-lines li').length >= 1 && document.activeElement === b;
      }),
      T('detail row opens with the order lines'),
    );
    await p.click('#orders .dt-one >> nth=0');
    await p.click('#orders .dt-one >> nth=1');
    await p.click('#orders [data-bulk="delete"]');
    ok(
      (await q(() => /1–16 of 62/.test(document.querySelector('#orders .dt-count').textContent))) && (await toastHas(/2 orders deleted/)),
      T('bulk delete removes 2'),
    );
    await p.click('.toast-o button').catch(() => {});
    await p.waitForTimeout(150);
    ok(await q(() => /of 64/.test(document.querySelector('#orders .dt-count').textContent)), T('Undo brings them back'));
    await p.fill('#orders input[type="search"]', 'zzz');
    await p.waitForTimeout(250);
    ok(
      await q(() => !!document.querySelector('#orders .dt-empty') && document.querySelector('#orders .dt-empty td').colSpan === 9),
      T('empty state spans every shown column'),
    );
    ok(
      await q(
        () =>
          document.querySelectorAll('#customers tbody tr[data-k]').length === 6 &&
          !document.querySelector('#customers .dt-cols, #customers .dt-csv, #customers .dt-exp, #customers .dt-size'),
      ),
      T('customers table has only its parts'),
    );

    // basic tables
    await go('tables-basic.html');
    const sticky = await q(() => {
      const box = document.querySelector('#wide .table-responsive');
      box.scrollLeft = 400 * (document.dir === 'rtl' ? -1 : 1);
      const th = box.querySelector('tbody th');
      const r = th.getBoundingClientRect(),
        br = box.getBoundingClientRect();
      return document.dir === 'rtl' ? Math.abs(r.right - br.right) < 2 : Math.abs(r.left - br.left) < 2;
    });
    ok(sticky, T('first column stays put while the table scrolls sideways'));
    await p.click('#team .dt-more >> nth=0');
    await p.waitForTimeout(250);
    ok(await q(() => !!document.querySelector('#team .dropdown-menu.show')), T('row menu opens'));

    for (const f of [
      'forms-elements.html',
      'forms-advanced.html',
      'forms-layouts.html',
      'forms-wizard.html',
      'tables-basic.html',
      'tables-data.html',
    ]) {
      await go(f);
      ok(
        await q(() => document.querySelectorAll('h1').length === 1 && document.scrollingElement.scrollWidth <= innerWidth),
        T(f + ': one h1, no sideways scroll'),
      );
    }
    await ctx.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  console.log(errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'no console errors');
  await b.close();
})();
