// Cell keys: grid role, one Tab stop, arrows, Home/End, Shift blocks, copy as TSV, Enter/typing to edit, virtual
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
  const p = await (await b.newContext({ viewport: { width: 1440, height: 900 } })).newPage();
  const errs = [];
  p.on('pageerror', (e) => errs.push(e.message));
  p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto('' + BASE + 'tables-data.html');
  await p.waitForTimeout(800);
  await p.evaluate(() => {
    window.__copies = [];
    document.addEventListener('ombri:copy', (e) => window.__copies.push(e.detail));
  });
  const A = () =>
    p.evaluate(() => {
      const a = document.activeElement;
      const tr = a.closest('tr');
      return { tag: a.tagName, col: a.dataset.col, k: tr?.dataset.k, head: !!a.closest('thead'), text: a.textContent.trim().slice(0, 24) };
    });
  const M = '#monthly';
  ok((await p.getAttribute(`${M} table`, 'role')) === 'grid', 'role grid');
  ok(await p.evaluate((m) => document.querySelectorAll(`${m} table [tabindex="0"]`).length === 1, M), 'one cell in the Tab order');
  ok(
    await p.evaluate((m) => [...document.querySelectorAll(`${m} table button, ${m} table input`)].every((x) => x.tabIndex === -1), M),
    'controls out of the Tab order',
  );
  // click a body cell
  await p.click(`${M} tbody tr:nth-child(2) td[data-col="2"]`);
  let a = await A();
  ok(a.tag === 'TD' && a.col === '2', `click picks the cell ${JSON.stringify(a)}`);
  await p.keyboard.press('ArrowRight');
  a = await A();
  ok(a.col === '3', `right moves ${a.col}`);
  await p.keyboard.press('ArrowDown');
  const k2 = (await A()).k;
  ok(k2 && a.k !== k2, 'down moves to the next row');
  await p.keyboard.press('ArrowUp');
  await p.keyboard.press('ArrowUp');
  await p.keyboard.press('ArrowUp');
  a = await A();
  ok(a.head, `up past the first row reaches the heading ${JSON.stringify(a)}`);
  await p.keyboard.press('ArrowDown');
  await p.keyboard.press('Home');
  a = await A();
  ok(a.tag === 'TD', `Home ${JSON.stringify(a)}`);
  await p.keyboard.press('End');
  a = await A();
  ok(a.tag === 'TD', `End ${JSON.stringify(a)}`);
  // a block and copy
  await p.click(`${M} tbody tr:nth-child(1) td[data-col="1"]`);
  await p.keyboard.press('Shift+ArrowRight');
  await p.keyboard.press('Shift+ArrowRight');
  await p.keyboard.press('Shift+ArrowDown');
  ok((await p.$$(`${M} .dt-insel`)).length === 6, `a 3 by 2 block is picked (${(await p.$$(`${M} .dt-insel`)).length})`);
  ok((await p.$$(`${M} [aria-selected="true"]`)).length === 6, 'aria-selected on the block');
  await p.keyboard.press('Control+c');
  await p.waitForTimeout(100);
  let c = await p.evaluate(() => window.__copies.at(-1));
  ok(
    c && c.cells === 6 && c.text.split('\r\n').length === 2 && c.text.split('\r\n')[0].split('\t').length === 3,
    `copies 6 cells as 2 lines of 3 ${JSON.stringify(c)}`,
  );
  ok(await p.evaluate(() => /Copied 6 cells/.test(document.querySelector('#monthly .dt-say').textContent)), 'copy is announced');
  await p.keyboard.press('Escape');
  ok((await p.$$(`${M} .dt-insel`)).length === 0, 'Escape drops the block');
  // a block into the heading copies the heading label first
  await p.keyboard.press('Shift+ArrowUp');
  await p.keyboard.press('Shift+ArrowUp');
  await p.keyboard.press('Control+c');
  await p.waitForTimeout(50);
  c = await p.evaluate(() => window.__copies.at(-1));
  ok(c && c.text.split('\r\n').length >= 2, `a block into the heading ${JSON.stringify(c && c.text.slice(0, 60))}`);
  // Control+A
  await p.keyboard.press('Control+a');
  await p.keyboard.press('Control+c');
  await p.waitForTimeout(50);
  c = await p.evaluate(() => window.__copies.at(-1));
  ok(c && c.text.split('\r\n').length > 5, `Control A copies every row in view (${c && c.text.split('\r\n').length} lines)`);
  // Enter on a heading sorts and stays on the cell
  await p.evaluate((m) => document.querySelector(`${m} thead th[data-col="2"]`).focus(), M);
  await p.keyboard.press('Enter');
  await p.waitForTimeout(150);
  a = await A();
  ok(a.tag === 'TH' && a.col === '2', `Enter on a heading keeps focus on it ${JSON.stringify(a)}`);
  ok((await p.getAttribute(`${M} thead th[data-col="2"]`, 'aria-sort')) !== 'none', 'Enter on a heading sorts');
  // Tab leaves the grid in one step, Shift Tab comes back to the same cell
  await p.keyboard.press('Tab');
  a = await p.evaluate(() => !!document.activeElement.closest('#monthly table'));
  ok(!a, 'Tab leaves the table');
  await p.keyboard.press('Shift+Tab');
  a = await A();
  ok(a.tag === 'TH' && a.col === '2', `Shift Tab comes back to the same cell ${JSON.stringify(a)}`);

  // inline editing table: Enter edits, Escape out, typing starts editing
  const S = '#stock';
  await p.evaluate((s) => document.querySelector(`${s} tbody tr:first-child td.dt-ed`).focus(), S);
  const editCol = (await A()).col;
  await p.keyboard.press('Enter');
  await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.activeElement.classList.contains('dt-editin')), 'Enter opens the editor');
  await p.keyboard.press('Escape');
  await p.waitForTimeout(100);
  ok(await p.evaluate(() => document.activeElement.classList.contains('dt-editbtn')), 'Escape cancels, focus on the cell button');
  await p.keyboard.press('Escape');
  a = await A();
  ok(a.tag === 'TD' && a.col === editCol, `second Escape back to the cell ${JSON.stringify(a)}`);
  await p.evaluate((s) => {
    const td = [...document.querySelectorAll(`${s} tbody tr:first-child td.dt-ed`)].find(
      (x) => x.querySelector('.dt-editbtn') && !x.querySelector('select'),
    );
    td.focus();
  }, S);
  await p.keyboard.press('7');
  await p.waitForTimeout(100);
  ok(
    await p.evaluate(() => document.activeElement.classList.contains('dt-editin') && document.activeElement.value === '7'),
    'typing starts editing with the key',
  );
  await p.keyboard.press('Escape');
  await p.keyboard.press('Escape');

  // virtual: move far down with Page Down and Control+End
  const L = '#lines';
  await p.$eval(L, (e) => e.scrollIntoView({ block: 'center' }));
  await p.waitForTimeout(300);
  await p.click(`${L} tbody tr[data-k] td[data-col="0"]`);
  for (let i = 0; i < 5; i++) await p.keyboard.press('PageDown');
  await p.waitForTimeout(200);
  a = await A();
  ok(a.tag === 'TD' && a.k, `PageDown in a virtual table keeps a cell focused ${JSON.stringify(a)}`);
  await p.keyboard.press('Control+End');
  await p.waitForTimeout(300);
  a = await A();
  ok(a.k === 'L-50000', `Control End reaches the last of 50,000 rows ${JSON.stringify(a)}`);
  await p.keyboard.press('Control+Home');
  await p.waitForTimeout(300);
  a = await A();
  ok(a.head, `Control Home goes back to the heading ${JSON.stringify(a)}`);
  ok(errs.length === 0, `no errors ${errs.join(' | ')}`);
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
