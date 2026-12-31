// File manager: navigation, selection, keyboard, rename, new folder, move, drag, trash, upload, search, preview, phones
const { launch, BASE: SITE } = require('./lib.cjs');
const fs = require('fs');
const BASE = `${SITE}file-manager.html`;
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
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto(BASE);
  await p.waitForTimeout(600);
  const names = () => p.$$eval('#fItems .fm-n', (n) => n.map((x) => x.textContent));
  const title = () => p.textContent('#fH');
  const toastText = () => p.evaluate(() => document.querySelector('[role="status"].on, .toast-o.on')?.textContent || '');
  const item = (name) =>
    p.locator('#fItems .fm-it', { has: p.locator('.fm-n', { hasText: new RegExp(`^${name.replace(/[.()]/g, '\\$&')}$`) }) });

  // start: root, folders first then files, sorted by name
  let n = await names();
  ok(n[0] === 'Invoices 2026' && n.indexOf('Warehouse') < n.indexOf('Team rota.xlsx'), `root order ${n}`);
  ok((await title()) === 'My files', 'title My files');
  ok((await p.getAttribute('#fm', 'data-look')) === 'grid', 'grid look on a wide screen');

  // open a folder by double-click; path and tree follow
  await item('Marketing').dblclick();
  await p.waitForTimeout(200);
  ok((await title()) === 'Marketing', 'opened Marketing');
  ok(
    (await p.$$eval('#fPath li', (l) => l.map((x) => x.textContent.trim()))).join('/') === 'My files/Marketing',
    'path My files/Marketing',
  );
  ok((await p.getAttribute('[data-tree] .fm-tn.on', 'data-drop')) !== 'root', 'tree marks Marketing');
  await item('Brand kit').dblclick();
  await p.waitForTimeout(200);
  ok((await title()) === 'Brand kit', 'nested folder');
  // Backspace goes up and focuses the folder it came from
  await p.focus('#fItems .fm-it');
  await p.keyboard.press('Backspace');
  await p.waitForTimeout(200);
  ok(
    (await title()) === 'Marketing' && (await p.evaluate(() => document.activeElement.textContent.includes('Brand kit'))),
    'Backspace goes up to Marketing, focus on Brand kit',
  );
  // the path button goes home
  await p.click('#fPath [data-go="root"]');
  ok((await title()) === 'My files', 'path goes home');

  // selection: click, ctrl-click, shift-click
  await item('Invoices 2026').click();
  await item('Reports').click({ modifiers: ['Control'] });
  ok((await p.$$('#fItems .is-sel')).length === 2, 'ctrl-click adds');
  ok(!(await p.isHidden('#fBulk')) && (await p.textContent('#fPicked')).startsWith('2 selected'), 'bulk bar shows 2 selected');
  await item('Marketing').click();
  await item('Supplier contracts').click({ modifiers: ['Shift'] });
  ok((await p.$$('#fItems .is-sel')).length === 4, 'shift-click picks a run (Marketing to Supplier contracts)');
  // keyboard: arrows, Space, Ctrl+A, Escape
  await p.click('#fPath', { position: { x: 1, y: 1 } }).catch(() => {});
  await item('Invoices 2026').click();
  await p.keyboard.press('ArrowRight');
  ok(await p.evaluate(() => document.activeElement.textContent.includes('Marketing')), 'ArrowRight moves in the grid');
  await p.keyboard.press('ArrowDown');
  const below = await p.evaluate(() => document.activeElement.querySelector('.fm-n').textContent);
  ok(below === 'Store opening hours.docx', `ArrowDown moves a row (${below})`);
  await p.keyboard.press('Shift+ArrowLeft');
  ok((await p.$$('#fItems .is-sel')).length === 2, 'Shift+arrow extends');
  await p.keyboard.press('Control+a');
  ok((await p.$$('#fItems .is-sel')).length === (await names()).length, 'Ctrl+A selects all');
  await p.keyboard.press('Escape');
  ok((await p.$$('#fItems .is-sel')).length === 0, 'Escape clears');
  ok(
    (await p.getAttribute('#fItems', 'role')) === 'listbox' && (await p.getAttribute('#fItems', 'aria-multiselectable')) === 'true',
    'listbox, multiselectable',
  );

  // new folder: empty and duplicate names refused, then made
  await p.click('#fNewOn');
  await p.waitForSelector('#fName.show');
  await p.fill('#fNameIn', '');
  await p.click('#fNameGo');
  ok(await p.$eval('#fNameIn', (i) => i.classList.contains('is-invalid')), 'empty name refused');
  await p.fill('#fNameIn', 'marketing');
  await p.click('#fNameGo');
  ok((await p.textContent('#fNameErr')).includes('already has'), 'duplicate name refused (any case)');
  await p.fill('#fNameIn', 'Returns');
  await p.click('#fNameGo');
  await p.waitForTimeout(500);
  ok((await names()).includes('Returns'), 'folder Returns made');
  ok(await p.evaluate(() => document.activeElement.textContent.includes('Returns')), 'new folder focused');
  // rename with F2; the ending is not picked
  await item('Team rota.xlsx').click();
  await p.keyboard.press('F2');
  await p.waitForSelector('#fName.show');
  await p.waitForTimeout(400);
  const selRange = await p.$eval('#fNameIn', (i) => [i.selectionStart, i.selectionEnd]);
  ok(selRange[0] === 0 && selRange[1] === 'Team rota'.length, `rename picks the name without the ending ${selRange}`);
  await p.fill('#fNameIn', 'Team rota 2027.xlsx');
  await p.click('#fNameGo');
  await p.waitForTimeout(500);
  ok((await names()).includes('Team rota 2027.xlsx'), 'renamed');
  ok((await toastText()).includes('Renamed'), 'rename toast with undo');
  await p.click('[data-toast-undo]');
  await p.waitForTimeout(200);
  ok((await names()).includes('Team rota.xlsx'), 'rename undone');

  // move by dialog
  await item('Team rota.xlsx').click();
  await p.click('#fBulkActs [data-do="move"]');
  await p.waitForSelector('#fMove.show');
  const disabledSelf = await p.$$eval('#fMoveL input[disabled]', (i) => i.length);
  ok(disabledSelf === 0, 'a file blocks no folder');
  await p.check('#fMoveL input[value]:not([value="root"]) >> nth=0'); // first folder (Invoices 2026)
  const dest = await p.$eval('#fMoveL input:checked', (i) => i.closest('label').textContent.trim());
  await p.click('#fMove button[type="submit"]');
  await p.waitForTimeout(500);
  ok(!(await names()).includes('Team rota.xlsx'), `moved away to ${dest}`);
  ok((await toastText()).includes('moved to'), 'move toast');
  await p.click('[data-toast-undo]');
  await p.waitForTimeout(200);
  ok((await names()).includes('Team rota.xlsx'), 'move undone');
  // a folder can't go inside itself
  await item('Marketing').click();
  await p.click('#fBulkActs [data-do="move"]');
  await p.waitForSelector('#fMove.show');
  const blocked = await p.$$eval('#fMoveL input[disabled]', (i) => i.map((x) => x.closest('label').textContent.trim()));
  ok(
    blocked.some((x) => x.startsWith('Marketing')) && blocked.some((x) => x.startsWith('Brand kit')),
    `folder and its children blocked ${blocked}`,
  );
  await p.click('#fMove .btn-close');
  await p.waitForTimeout(400);

  // drag onto a folder
  await item('Store opening hours.docx').dragTo(item('Reports'));
  await p.waitForTimeout(400);
  ok(!(await names()).includes('Store opening hours.docx'), 'dragged into Reports');
  await item('Reports').dblclick();
  await p.waitForTimeout(200);
  ok((await names()).includes('Store opening hours.docx'), 'it is in Reports');
  // drag onto the path to move it back home
  await item('Store opening hours.docx').dragTo(p.locator('#fPath [data-go="root"]'));
  await p.waitForTimeout(400);
  ok(!(await names()).includes('Store opening hours.docx'), 'dragged onto the path');
  await p.click('#fPath [data-go="root"]');
  ok((await names()).includes('Store opening hours.docx'), 'back home');

  // trash with undo, the trash view, restore and delete for good
  await item('Website backup.zip').click();
  await p.keyboard.press('Delete');
  await p.waitForTimeout(200);
  ok(!(await names()).includes('Website backup.zip'), 'Delete moves to trash');
  await p.click('[data-toast-undo]');
  await p.waitForTimeout(200);
  ok((await names()).includes('Website backup.zip'), 'trash undone');
  await item('Website backup.zip').click();
  await p.click('#fBulkActs [data-do="trash"]');
  await p.click('[data-place="trash"]');
  await p.waitForTimeout(200);
  n = await names();
  ok(n.includes('Website backup.zip') && n.includes('Old price list.xlsx'), `trash lists ${n}`);
  await item('Website backup.zip').click();
  ok(
    !(await p.isHidden('#fBulkActs [data-do="restore"]')) && (await p.isHidden('#fBulkActs [data-do="move"]')),
    'trash offers Restore, not Move',
  );
  await p.click('#fBulkActs [data-do="restore"]');
  await p.waitForTimeout(200);
  ok(!(await names()).includes('Website backup.zip'), 'restored out of the trash');
  await item('Old price list.xlsx').click();
  await p.click('#fBulkActs [data-do="trash"]');
  await p.waitForSelector('#fEmptyAsk.show');
  await p.click('#fEmptyGo');
  await p.waitForTimeout(500);
  ok(!(await names()).includes('Old price list.xlsx'), 'deleted for good');

  // places
  await p.click('[data-place="starred"]');
  n = await names();
  ok(n.includes('Product photos') && n.includes('Brand kit'), `starred ${n}`);
  await p.click('[data-place="recent"]');
  ok((await names()).length > 5 && (await p.$$('#fItems .is-dir')).length === 0, 'recent shows files only');
  await p.click('[data-place="shared"]');
  ok((await names()).includes('Influencer list.xlsx'), 'shared with me');

  // search across the drive, kind chips, empty result
  await p.fill('#fQ', 'agreement');
  await p.waitForTimeout(400);
  n = await names();
  ok(n.length === 5 && n.every((x) => x.includes('agreement')), `search finds the 5 agreements ${n.length}`);
  ok((await title()).includes('agreement'), 'search title');
  ok((await p.textContent('#fItems .fm-sub')).includes('Supplier contracts'), 'results say where they are');
  await p.fill('#fQ', 'zzzz');
  await p.waitForTimeout(400);
  ok(!(await p.isHidden('#fEmpty')) && (await p.textContent('#fEmpty')).includes('Nothing matches'), 'no results state');
  await p.click('#fEmpty button');
  await p.waitForTimeout(200);
  ok((await p.inputValue('#fQ')) === '', 'clear search from the empty state');
  await p.click('[data-place="files"]');
  await item('Marketing').dblclick();
  await p.click('[data-kind="media"]');
  n = await names();
  ok(n.includes('Brand kit') && !n.includes('Campaign results 2026.xlsx'), 'kind chip keeps folders, drops documents');
  await p.click('[data-kind=""]');

  // sort by size, reverse
  await p.click('#fPath [data-go="root"]');
  await item('Invoices 2026').dblclick();
  await p.selectOption('#fSort', 'size');
  await p.click('#fDir');
  n = await names();
  ok(n[0] === 'VAT return Q3.xlsx' || n[n.length - 1] === 'VAT return Q3.xlsx', `size sort reaches the small VAT file ${n[0]}`);
  await p.selectOption('#fSort', 'name');
  await p.click('#fDir');

  // list look, the column header and the details panel
  await p.click('.view-sw [data-view="list"]');
  ok((await p.getAttribute('#fm', 'data-look')) === 'list' && !(await p.isHidden('#fCols')), 'list look with columns');
  await item('Supplier invoices December.pdf').click();
  await p.click('#fInfoOn');
  ok(!(await p.isHidden('#fInfo')), 'details open');
  const dl = await p.textContent('#fInfoB .fm-dl');
  ok(dl.includes('PDF document') && dl.includes('Invoices 2026'), 'details name kind and place');
  ok((await p.$$('#fInfoB .fm-people li')).length >= 1 && (await p.$$('#fInfoB .fm-log li')).length >= 1, 'details people and history');
  await p.click('#fInfoX');
  ok(await p.isHidden('#fInfo'), 'details close');

  // preview with next and previous
  await item('Supplier invoices December.pdf').dblclick();
  await p.waitForSelector('#fPrev.show');
  await p.waitForTimeout(450); // Bootstrap ignores Escape until the dialog has finished opening
  ok((await p.textContent('#fPrevH')) === 'Supplier invoices December.pdf', 'preview opens');
  const before = await p.textContent('#fPrevH');
  await p.click('#fPrevNext');
  ok((await p.textContent('#fPrevH')) !== before, 'next file');
  await p.keyboard.press('ArrowLeft');
  ok((await p.textContent('#fPrevH')) === before, 'ArrowLeft goes back');
  await p.keyboard.press('Escape');
  await p.waitForSelector('#fPrev', { state: 'hidden' });
  await p.waitForTimeout(300);

  // pictures preview as pictures
  await p.click('#fPath [data-go="root"]');
  await item('Product photos').dblclick();
  ok((await p.$$('#fItems .fm-pic.is-img')).length >= 18, 'product photos show as pictures');

  // upload by the file picker: a picture shows as itself
  await p.click('#fPath [data-go="root"]');
  const png = '/tmp/w/up-test.png';
  fs.writeFileSync(
    png,
    Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==', 'base64'),
  );
  fs.writeFileSync('/tmp/w/notes.txt', 'hello');
  await p.setInputFiles('#fUp', [png, '/tmp/w/notes.txt']);
  ok(!(await p.isHidden('#fUps')), 'upload list shows');
  await p.waitForFunction(() => document.getElementById('fUpsH').textContent === 'Uploads finished', null, { timeout: 8000 });
  n = await names();
  ok(n.includes('up-test.png') && n.includes('notes.txt'), 'uploaded files appear');
  ok((await item('up-test.png').locator('img').count()) === 1, 'uploaded picture shows itself');
  // the same name again gets a number
  await p.setInputFiles('#fUp', ['/tmp/w/notes.txt']);
  await p.waitForFunction(() => document.getElementById('fUpsH').textContent === 'Uploads finished', null, { timeout: 8000 });
  ok((await names()).includes('notes (2).txt'), 'a second upload with the same name is numbered');

  // right-click menu acts on the item
  await item('notes.txt').click({ button: 'right' });
  await p.waitForTimeout(200);
  ok(await p.isVisible('#fCtx'), 'context menu opens');
  ok((await p.textContent('#fCtx .ctx-for')) === 'notes.txt', 'menu heads with the item');
  await p.click('#fCtx [data-ctx="star"]');
  await p.waitForTimeout(200);
  ok((await item('notes.txt').locator('.fm-star').count()) === 1, 'starred from the menu');
  await p.locator('#fBody').click({ button: 'right', position: { x: 6, y: 6 } });
  await p.waitForTimeout(200);
  ok(
    (await p.$eval('#fCtx [data-ctx="rename"]', (b) => b.disabled)) && !(await p.$eval('#fCtx [data-ctx="newfolder"]', (b) => b.disabled)),
    'empty space: only New folder',
  );
  await p.keyboard.press('Escape');

  // tree keyboard
  await p.focus('#fTree [tabindex="0"]');
  await p.keyboard.press('ArrowDown');
  await p.keyboard.press('ArrowDown');
  const tn = await p.evaluate(() => document.activeElement.querySelector('.fm-tn span').textContent);
  await p.keyboard.press('Enter');
  ok((await title()) === tn, `tree Enter opens ${tn}`);

  ok(errs.length === 0, `errors: ${errs.join(' | ')}`);

  // phones: list look, tap opens, the check adds, places in a drawer
  const c2 = await b.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
  const q = await c2.newPage();
  q.on('pageerror', (e) => errs.push(`phone: ${e.message}`));
  await q.goto(BASE);
  await q.waitForTimeout(600);
  ok((await q.getAttribute('#fm', 'data-look')) === 'list', 'phone starts in the list look');
  ok(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'no sideways scroll on a phone');
  await q.tap('#fItems .fm-it:nth-child(2) .fm-n');
  await q.waitForTimeout(300);
  ok((await q.textContent('#fH')) === 'Marketing', 'tap opens a folder');
  await q.tap('#fItems .fm-it:nth-child(1) [data-check]');
  ok((await q.$$('#fItems .is-sel')).length === 1, 'the check selects');
  await q.tap('#fItems .fm-it:nth-child(2) .fm-n');
  ok((await q.$$('#fItems .is-sel')).length === 2, 'with something picked, a tap adds');
  await q.tap('[aria-controls="fNav"]');
  await q.waitForTimeout(500);
  ok(await q.isVisible('#fPlaces'), 'places drawer opens');
  await q.tap('[data-place="trash"]');
  await q.waitForTimeout(900);
  ok((await q.textContent('#fH')) === 'Trash' && !(await q.isVisible('#fNav .offcanvas-body')), 'drawer closes after a pick');
  await q.tap('#fInfoOn');
  ok(await q.evaluate(() => document.documentElement.scrollWidth <= innerWidth), 'details on a phone: no sideways scroll');
  ok(errs.length === 0, `phone errors: ${errs.join(' | ')}`);

  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
