// Behaviour checks for the 0.11 app pages, desktop and phone, two schemes and both directions.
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
const APPS = [
  ['products.html', 'products'],
  ['product.html', 'products'],
  ['product-edit.html', 'products'],
  ['orders.html', 'orders'],
  ['order.html', 'orders'],
  ['order-edit.html', 'orders'],
  ['customers.html', 'customers'],
  ['customer.html', 'customers'],
  ['customer-edit.html', 'customers'],
  ['users.html', 'users.html'],
  ['roles.html', 'roles.html'],
  ['invoices.html', 'invoices.html'],
  ['invoice.html', 'invoices.html'],
  ['invoice-edit.html', 'invoices.html'],
  ['email.html', 'email.html'],
  ['chat.html', 'chat.html'],
  ['calendar.html', 'calendar.html'],
  ['kanban.html', 'kanban.html'],
];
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
    const phone = w < 768;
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
    const click = (sel) => p.evaluate((s) => document.querySelector(s).click(), sel);
    const text = (sel) => p.evaluate((s) => document.querySelector(s)?.textContent.trim() || '', sel);
    const count = (sel) => p.evaluate((s) => document.querySelectorAll(s).length, sel);

    // every page: loads, no sideways scroll, sidebar marks it
    for (const [f, mark] of APPS) {
      await go(f);
      ok(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1), `${tag} ${f} no sideways scroll`);
      ok(
        await p.evaluate(
          (m) =>
            !!document.querySelector(`.side [aria-current="page"]`) &&
            (document.querySelector('.side [aria-current="page"]').getAttribute('href') || '').includes(m.replace('.html', '')),
          mark,
        ),
        `${tag} ${f} sidebar marks it`,
      );
    }

    // ---------- Invoices ----------
    await go('invoices.html');
    const all = await count('#ivTable tbody tr');
    await click('#ivChips [data-chip="Overdue"]');
    ok(
      (await text('#ivCount')).startsWith('7 invoices') || (await count('#ivTable tbody tr')) < all,
      `${tag} invoices: Overdue chip filters`,
    );
    await click('#ivExport');
    ok((await toastText()).includes('northwind-invoices.csv'), `${tag} invoices: export says so`);

    await go('invoice.html');
    ok((await text('#inTitle')).startsWith('INV-2026-'), `${tag} invoice: shows a number`);
    await click('[data-act="pay"]');
    await p.waitForTimeout(400);
    await click('#inPayForm [type="submit"]');
    await p.waitForTimeout(1100);
    ok((await text('#inDue small')).includes('Paid in full'), `${tag} invoice: recording the whole balance marks it paid`);
    ok((await count('#inPays li')) >= 1 && (await toastText()).includes('recorded'), `${tag} invoice: payment listed and said`);

    await go('invoice-edit.html');
    await click('[data-add^="Delivery"]');
    ok((await text('#iePaper .inv-lines')).includes('Delivery and set-up'), `${tag} invoice editor: quick line shows on the preview`);
    await click('#ieForm [value="draft"]');
    await p.waitForTimeout(300);
    ok(
      await p.evaluate(() => !document.querySelector('#ieSum').hidden),
      `${tag} invoice editor: saving without a client shows the error summary`,
    );
    await p.selectOption('#ieClient', { index: 1 });
    await p.fill('#ieD0', 'Linen throw');
    await p.waitForTimeout(100);
    await click('#ieForm [value="draft"]');
    await p.waitForTimeout(1100);
    ok((await toastText()).includes('saved as a draft'), `${tag} invoice editor: draft saves`);
    ok(
      (await text('#iePaper')).includes('Harbour Interiors') || (await text('#iePaper .inv-meta b')) !== 'Choose a client',
      `${tag} invoice editor: client on the preview`,
    );

    // ---------- Email ----------
    await go('email.html');
    const unread0 = await text('#mFolders [data-folder="inbox"] small');
    if (!phone) ok(await p.evaluate(() => !document.querySelector('#mOpen').hidden), `${tag} email: first message open on wide screens`);
    await click('#mRows li:nth-child(2) [data-open]');
    await p.waitForTimeout(200);
    ok((await text('#mSubj')).includes('waffle'), `${tag} email: opening a message shows it`);
    if (phone)
      ok(
        await p.evaluate(() => getComputedStyle(document.querySelector('.mail-list')).display === 'none'),
        `${tag} email: phone shows one pane`,
      );
    ok((await text('#mFolders [data-folder="inbox"] small')) !== unread0, `${tag} email: reading lowers the unread count`);
    await click('#mOneStar');
    ok(
      await p.evaluate(() => document.querySelector('#mOneStar').getAttribute('aria-pressed') === 'false'),
      `${tag} email: star toggles off`,
    );
    await click('[data-one="archive"]');
    await p.waitForTimeout(150);
    ok((await toastText()).includes('archived'), `${tag} email: archive says so`);
    await click('[data-folder="archive"]');
    await p.waitForTimeout(150);
    ok((await text('#mRows')).includes('waffle'), `${tag} email: archived message in Archive`);
    await click('#mNav [data-folder="inbox"]');
    await click('.head [data-compose]');
    await p.waitForTimeout(200);
    await click('#mcForm [type="submit"]');
    ok(await p.evaluate(() => !document.querySelector('#mcToErr').hidden), `${tag} email: send with nobody says so`);
    await p.fill('#mcTo', 'mia@northwind.store');
    await p.press('#mcTo', 'Enter');
    await p.fill('#mcSubj', 'Test');
    await click('#mcForm [type="submit"]');
    await p.waitForTimeout(150);
    ok((await toastText()).startsWith('Sent to Mia'), `${tag} email: sending says who to`);
    await click('[data-folder="sent"]');
    ok((await text('#mRows')).includes('Test'), `${tag} email: sent message in Sent`);
    await click('#mNav [data-folder="inbox"]');
    await p.fill('#mQ', 'zzzz');
    await p.waitForTimeout(250);
    ok((await text('#mRows')).includes('Nothing matches'), `${tag} email: empty search says so`);

    // ---------- Chat ----------
    await go('chat.html#warehouse');
    ok((await text('#cTitle')) === '#warehouse', `${tag} chat: hash opens a conversation`);
    const before = await count('#cMsgs .ch-msg');
    await p.fill('#cText', 'Hello team');
    await p.press('#cText', 'Enter');
    await p.waitForTimeout(150);
    ok(
      (await count('#cMsgs .ch-msg')) === before + 1 && (await text('#cMsgs .ch-msg:last-child .ch-t')) === 'Hello team',
      `${tag} chat: Enter sends`,
    );
    await p.evaluate(() => document.querySelector('#cMsgs .ch-msg:last-child [data-react="👍"]').click());
    ok((await count('#cMsgs .ch-msg:last-child .ch-react')) === 1, `${tag} chat: reacting adds a reaction`);
    await p.focus('#cText');
    await p.press('#cText', 'ArrowUp');
    ok(
      (await p.inputValue('#cText')) === 'Hello team' && !(await p.evaluate(() => document.querySelector('#cQuote').hidden)),
      `${tag} chat: Up arrow edits the last message`,
    );
    await p.fill('#cText', 'Hello all');
    await p.press('#cText', 'Enter');
    await p.waitForTimeout(100);
    ok(
      (await text('#cMsgs .ch-msg:last-child .ch-t')).startsWith('Hello all') &&
        (await text('#cMsgs .ch-msg:last-child .ch-ed')) === '(edited)',
      `${tag} chat: edit saves and is marked`,
    );
    if (phone) {
      await click('#cBack');
      await p.waitForTimeout(100);
    }
    await click('[data-conv="mia"]');
    await p.waitForTimeout(150);
    ok((await text('#cTitle')) === 'Mia Reyes' && (await count('#cMsgs .ch-new')) === 1, `${tag} chat: unread line shows`);
    await p.fill('#cText', 'Go live today');
    await p.press('#cText', 'Enter');
    await p.waitForTimeout(2800);
    ok((await text('#cMsgs .ch-msg:last-child .ch-by b')) === 'Mia Reyes', `${tag} chat: someone online answers`);

    // ---------- Calendar ----------
    await go('calendar.html');
    for (const v of ['week', 'day', 'agenda', 'month']) {
      await click(`#kViews [data-view="${v}"]`);
      ok(await p.evaluate((x) => document.querySelector('#kBody').dataset.view === x, v), `${tag} calendar: ${v} view`);
    }
    await click('.head [data-new-event]');
    await p.waitForTimeout(500);
    await p.fill('#kfTitle', 'Test event');
    await p.fill('#kfDay', '2026-12-22');
    await p.fill('#kfEndDay', '2026-12-22');
    await p.fill('#kfFrom', '10:00');
    await p.fill('#kfTo', '09:00');
    await click('#kSave');
    await p.waitForTimeout(300);
    ok(await p.evaluate(() => document.querySelector('#kForm').classList.contains('show')), `${tag} calendar: end before start is refused`);
    await p.fill('#kfTo', '11:00');
    await click('#kSave');
    await p.waitForTimeout(1300);
    ok((await toastText()).startsWith('Added: Test event'), `${tag} calendar: event added`);
    if (phone) {
      await click('#kBody [data-day="2026-12-22"]');
      await p.waitForTimeout(150);
    }
    ok((await text('#kBody')).includes('Test event'), `${tag} calendar: event shown`);
    await p.evaluate(() => [...document.querySelectorAll('#kBody [data-ev]')].find((e) => e.textContent.includes('Test event'))?.click());
    await p.waitForTimeout(500);
    await click('#kDel');
    await p.waitForTimeout(600);
    ok(!(await text('#kBody')).includes('Test event') && (await toastText()).startsWith('Deleted'), `${tag} calendar: event deleted`);
    await click('#kViews [data-view="month"]');
    await click('#kNext');
    ok((await text('#kTitle')).startsWith('January 2027'), `${tag} calendar: next month`);

    // ---------- Kanban ----------
    await go('kanban.html');
    const doing = await count('[data-col="doing"] .kb-card');
    await p.focus('[data-col="todo"] .kb-card:first-child .kb-open');
    await p.keyboard.press('Alt+ArrowRight');
    await p.waitForTimeout(150);
    ok((await count('[data-col="doing"] .kb-card')) === doing + 1, `${tag} kanban: Alt+Right moves a card`);
    ok(
      await p.evaluate(() => document.querySelector('[data-col="doing"]').classList.contains('is-over-limit')),
      `${tag} kanban: over the limit shows`,
    );
    await click('[data-add-card="review"]');
    await p.fill('#ka-review', 'Check the banner');
    await p.press('#ka-review', 'Enter');
    await p.waitForTimeout(150);
    ok((await text('[data-col="review"]')).includes('Check the banner'), `${tag} kanban: card added`);
    await click('[data-col="review"] .kb-card:first-child .kb-open');
    await p.waitForTimeout(500);
    await p.fill('#bcItem', 'First item');
    await p.press('#bcItem', 'Enter');
    await click('#bcForm [type="submit"]');
    await p.waitForTimeout(500);
    ok((await text('[data-col="review"] .kb-card:first-child .kb-f')).includes('0/1'), `${tag} kanban: checklist saved on the card`);
    await p.selectOption('#bDue', 'late');
    ok((await count('.kb-card')) === 1, `${tag} kanban: Late filter`);
    await click('#bClear');
    await click('#bViews [data-view="list"]');
    ok((await count('.kb-list tbody tr')) >= 14, `${tag} kanban: list view`);

    // ---------- Orders, products, customers views still switch ----------
    await go('products.html');
    await p.evaluate(() => document.querySelector('[data-view="grid"]')?.click());
    await p.waitForTimeout(150);
    ok((await count('.pcard')) > 0, `${tag} products: grid view`);
    await p.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  console.log(errs.length ? 'console errors:\n' + [...new Set(errs)].join('\n') : 'no console errors');
  await b.close();
})();
