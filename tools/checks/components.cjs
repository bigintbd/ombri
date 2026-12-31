// New components on the UI and form pages: sortable lists, drag between lists, trees, card actions,
// draggable tiles, repeating fields, the signature pad and the right-click menu.
const { launch, BASE } = require('./lib.cjs');
let pass = 0;
let fail = 0;
const ok = (c, m) => {
  if (c) pass++;
  else {
    fail++;
    console.log('FAIL', m);
  }
};
const B = BASE;

(async () => {
  const b = await launch();
  for (const [scheme, dir] of [
    ['slate', 'ltr'],
    ['dark', 'rtl'],
  ]) {
    const tag = `[${scheme} ${dir}]`;
    const open = async (page) => {
      const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
      p.errs = [];
      p.on('pageerror', (e) => p.errs.push(e.message));
      p.on('console', (m) => m.type() === 'error' && p.errs.push(m.text()));
      await p.goto(B + page);
      await p.evaluate(([s, d]) => Ombri.settings.set({ scheme: s, dir: d }), [scheme, dir]);
      await p.waitForTimeout(500);
      return p;
    };
    const toastText = (p) => p.evaluate(() => document.querySelector('.toast-o.on')?.textContent || '');
    const say = (p, id) => p.evaluate((i) => document.getElementById(i)?.textContent || '', id);

    /* ================= Lists page ================= */
    let p = await open('ui-lists.html');
    const names = (sel) => p.locator(`${sel} > li`).evaluateAll((a) => a.map((x) => x.dataset.sortName));
    // keyboard reorder
    const before = await names('#prioList');
    await p.locator('#prioList > li').nth(0).locator('[data-sort-grip]').focus();
    await p.keyboard.press('ArrowDown');
    let after = await names('#prioList');
    ok(after[1] === before[0] && after[0] === before[1], `${tag} ArrowDown moves the first priority down one place`);
    ok(
      (await p.evaluate(() => document.activeElement?.closest('li')?.dataset.sortName)) === before[0],
      `${tag} focus stays on the moved row's grip`,
    );
    ok((await say(p, 'ombri-sort-say')).includes(before[0]), `${tag} the move is announced (${await say(p, 'ombri-sort-say')})`);
    await p.keyboard.press('ArrowUp');
    ok(JSON.stringify(await names('#prioList')) === JSON.stringify(before), `${tag} ArrowUp moves it back`);
    // pointer reorder: drag the first row below the third
    await p.evaluate(() => document.getElementById('prioList').scrollIntoView({ block: 'center', behavior: 'instant' }));
    await p.waitForTimeout(300);
    const g0 = await p.locator('#prioList > li').nth(0).locator('[data-sort-grip]').boundingBox();
    const r2 = await p.locator('#prioList > li').nth(2).boundingBox();
    await p.mouse.move(g0.x + g0.width / 2, g0.y + g0.height / 2);
    await p.mouse.down();
    await p.mouse.move(g0.x + g0.width / 2, g0.y + 20, { steps: 3 });
    ok(await p.locator('#prioList > li.sort-held').count(), `${tag} the dragged row is lifted`);
    await p.mouse.move(g0.x + g0.width / 2, r2.y + r2.height * 0.75, { steps: 10 });
    await p.mouse.up();
    after = await names('#prioList');
    ok(after.indexOf(before[0]) === 2, `${tag} pointer drag drops the row in third place (${after.indexOf(before[0])})`);
    ok(
      !(await p.locator('.sort-held').count()) && !(await p.evaluate(() => document.documentElement.classList.contains('sorting'))),
      `${tag} the drag cleans up after itself`,
    );

    // between lists by keyboard: Alt + inline-end arrow moves to the next list
    const toPack0 = await names('#toPack');
    await p.locator('#toPack > li').nth(0).locator('[data-sort-grip]').focus();
    await p.keyboard.press(dir === 'rtl' ? 'Alt+ArrowLeft' : 'Alt+ArrowRight');
    ok(
      (await names('#packed')).includes(toPack0[0]) && !(await names('#toPack')).includes(toPack0[0]),
      `${tag} Alt+arrow moves an order into Packed`,
    );
    ok(
      (await p.textContent('#nToPack')) === String(toPack0.length - 1) && (await p.textContent('#nPacked')) === '3',
      `${tag} lane counts follow`,
    );
    ok((await toastText(p)).includes(`${toPack0[0]} packed`), `${tag} toast says the order was packed`);
    // between lists by pointer: drag the next order into the Packed lane
    await p.locator('#between').scrollIntoViewIfNeeded();
    await p.waitForTimeout(700);
    const g1 = await p.locator('#toPack > li').nth(0).locator('[data-sort-grip]').boundingBox();
    const lane = await p.locator('#packed > li').last().boundingBox();
    await p.mouse.move(g1.x + g1.width / 2, g1.y + g1.height / 2);
    await p.mouse.down();
    await p.mouse.move(g1.x + 10, g1.y + 10, { steps: 3 });
    await p.mouse.move(lane.x + lane.width / 2, lane.y + lane.height * 0.8, { steps: 14 });
    await p.mouse.up();
    ok((await p.textContent('#nPacked')) === '4', `${tag} pointer drag moves an order across lanes (${await p.textContent('#nPacked')})`);

    // tree with ticks
    const tree = p.locator('#catTree');
    const first = tree.locator('[role="treeitem"]').first();
    ok((await tree.locator('[tabindex="0"]').count()) === 1, `${tag} one tree row takes Tab`);
    await first.focus();
    await p.keyboard.press(' ');
    ok((await first.getAttribute('aria-checked')) === 'true', `${tag} Space ticks Lighting`);
    ok(
      (await p.textContent('#treePicked')) === '3 picked',
      `${tag} ticking a folder ticks its 3 categories (${await p.textContent('#treePicked')})`,
    );
    await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    ok(
      (await p.evaluate(() => document.activeElement.querySelector('.tree-row').textContent)).includes('Floor lamps'),
      `${tag} the inline-end arrow on an open folder goes to its first row`,
    );
    await p.keyboard.press(' ');
    ok((await first.getAttribute('aria-checked')) === 'mixed', `${tag} unticking one child leaves the folder mixed`);
    const kitchen = tree.locator(':scope > [role="treeitem"]').nth(1);
    const serving = kitchen.locator('[role="treeitem"]').nth(1);
    ok((await serving.getAttribute('aria-expanded')) === 'false', `${tag} Serving starts shut`);
    await serving.locator(':scope > .tree-row .tree-arrow').click();
    ok(
      (await serving.getAttribute('aria-expanded')) === 'true' && (await serving.locator('[role="group"]').isVisible()),
      `${tag} clicking the arrow opens Serving`,
    );
    await p.keyboard.press('Home');
    ok(
      (await p.evaluate(() => document.activeElement.querySelector('.tree-row')?.textContent)).includes('Lighting'),
      `${tag} Home goes to the first row`,
    );
    // plain tree: Left shuts a folder, and * is not required
    const ft = p.locator('[aria-label="Project files"]');
    const root = ft.locator('[role="treeitem"]').first();
    await root.focus();
    await p.keyboard.press(dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft');
    ok((await root.getAttribute('aria-expanded')) === 'false', `${tag} the inline-start arrow shuts a folder`);
    ok(!p.errs.length, `${tag} lists page has no errors (${p.errs})`);
    await p.close();

    /* ================= Cards page ================= */
    p = await open('ui-cards.html');
    const card = p.locator('#actions');
    const fold = card.locator('[data-card="collapse"]');
    await fold.click();
    await p.waitForTimeout(450);
    ok(
      (await fold.getAttribute('aria-expanded')) === 'false' && !(await p.locator('#fold1').isVisible()),
      `${tag} fold hides the card body`,
    );
    await fold.click();
    await p.waitForTimeout(450);
    ok((await fold.getAttribute('aria-expanded')) === 'true' && (await p.locator('#fold1').isVisible()), `${tag} fold opens it again`);
    await card.locator('[data-card="refresh"]').click();
    ok((await card.locator('[data-card="refresh"]').getAttribute('aria-busy')) === 'true', `${tag} refresh marks the card busy`);
    await p.waitForTimeout(1600);
    ok(!(await card.locator('[aria-busy="true"]').count()), `${tag} refresh finishes`);
    await card.locator('[data-card="full"]').click();
    await p.waitForTimeout(400);
    const fb = await card.boundingBox();
    ok(
      (await card.evaluate((c) => c.classList.contains('card-full'))) && fb.width > 1300,
      `${tag} full screen covers the page (${Math.round(fb.width)})`,
    );
    ok((await card.locator('[data-card="full"]').getAttribute('aria-pressed')) === 'true', `${tag} full-screen button is pressed`);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(300);
    ok(!(await card.evaluate((c) => c.classList.contains('card-full'))), `${tag} Escape leaves full screen`);
    ok((await p.evaluate(() => document.activeElement?.dataset.card)) === 'full', `${tag} focus returns to the full-screen button`);
    const low = p.locator('[aria-labelledby="h-act2"]');
    await low.locator('[data-card="remove"]').click();
    await p.waitForTimeout(500);
    ok(!(await p.locator('[aria-labelledby="h-act2"]').count()) || !(await low.isVisible()), `${tag} remove takes the card away`);
    ok((await toastText(p)).includes('Low stock removed'), `${tag} toast names the removed card (${await toastText(p)})`);
    await p.locator('.toast-o.on button').first().click();
    await p.waitForTimeout(500);
    ok(await p.locator('[aria-labelledby="h-act2"]').isVisible(), `${tag} Undo brings the card back`);
    // draggable tiles
    const tiles = () => p.locator('#tiles > li').evaluateAll((a) => a.map((x) => x.dataset.sortName));
    const t0 = await tiles();
    await p.locator('#tiles > li').nth(0).locator('[data-sort-grip]').focus();
    await p.keyboard.press('ArrowDown');
    ok((await tiles())[1] === t0[0], `${tag} a tile moves one place by keyboard`);
    ok((await toastText(p)).includes('Layout saved'), `${tag} toast says the layout was saved`);
    await p.locator('#dashboard').scrollIntoViewIfNeeded();
    await p.waitForTimeout(700);
    const tg = await p.locator('#tiles > li').nth(0).locator('[data-sort-grip]').boundingBox();
    const last = await p.locator('#tiles > li').nth(4).boundingBox();
    await p.mouse.move(tg.x + tg.width / 2, tg.y + tg.height / 2);
    await p.mouse.down();
    await p.mouse.move(tg.x + 8, tg.y + 8, { steps: 3 });
    await p.mouse.move(last.x + last.width / 2, last.y + last.height / 2, { steps: 14 });
    await p.mouse.up();
    ok((await tiles()).join() !== [t0[1], t0[0], ...t0.slice(2)].join(), `${tag} a tile moves by pointer in the grid`);
    await p.click('#tileReset');
    ok((await tiles()).join() === t0.join(), `${tag} Reset layout restores the first order`);
    ok(!p.errs.length, `${tag} cards page has no errors (${p.errs})`);
    await p.close();

    /* ================= Forms page: repeater and signature ================= */
    p = await open('forms-advanced.html');
    const rep = p.locator('[data-repeater]');
    const items = rep.locator('.rep-item');
    ok((await items.count()) === 1, `${tag} the repeater starts with one contact`);
    ok(
      (await rep.locator('#ct1-name').count()) === 1 && (await rep.locator('label[for="ct1-name"]').count()) === 1,
      `${tag} the first group is numbered 1`,
    );
    ok(await rep.locator('[data-repeater-remove]').isDisabled(), `${tag} the only contact cannot be removed`);
    await rep.locator('#ct1-name').fill('Mia Reyes');
    await rep.locator('[data-repeater-add]').click();
    await rep.locator('[data-repeater-add]').click();
    ok((await items.count()) === 3, `${tag} Add makes three contacts`);
    ok((await p.evaluate(() => document.activeElement.id)) === 'ct3-name', `${tag} focus goes to the new contact's name`);
    await rep.locator('#ct3-name').fill('Leo Park');
    await items.nth(2).locator('[data-repeater-up]').click();
    ok((await rep.locator('#ct2-name').inputValue()) === 'Leo Park', `${tag} moving up renumbers the fields`);
    ok((await rep.locator('#ct2-name').getAttribute('name')) === 'contact[2][name]', `${tag} names follow the new number`);
    ok((await items.nth(1).locator('.rep-n').textContent()) === '2', `${tag} the badge shows the new number`);
    ok(
      (await items.nth(0).locator('[data-repeater-up]').isDisabled()) && (await items.nth(2).locator('[data-repeater-down]').isDisabled()),
      `${tag} ends cannot move further`,
    );
    await items.nth(0).locator('[data-repeater-remove]').click();
    ok(
      (await items.count()) === 2 && (await rep.locator('#ct1-name').inputValue()) === 'Leo Park',
      `${tag} removing the first renumbers the rest`,
    );
    for (let k = 0; k < 4; k++) await rep.locator('[data-repeater-add]').click();
    ok((await items.count()) === 6 && (await rep.locator('[data-repeater-add]').isDisabled()), `${tag} Add stops at six`);
    ok(
      (await rep.locator('[data-repeater-remove]').first().getAttribute('aria-label')) === 'Remove contact 1',
      `${tag} button names carry the number`,
    );
    // signature
    const sig = p.locator('[data-signature]');
    await sig.scrollIntoViewIfNeeded();
    await p.waitForTimeout(700);
    const pad = await sig.locator('.sig-pad').boundingBox();
    await p.mouse.move(pad.x + 40, pad.y + 90);
    await p.mouse.down();
    for (let k = 1; k <= 12; k++) await p.mouse.move(pad.x + 40 + k * 18, pad.y + 90 + Math.sin(k) * 20);
    await p.mouse.up();
    ok(!(await sig.evaluate((s) => s.classList.contains('is-empty'))), `${tag} drawing fills the pad`);
    ok((await sig.locator('input[type="hidden"]').inputValue()).startsWith('data:image/png'), `${tag} the hidden field holds the drawing`);
    ok((await p.textContent('#sigState')) === 'Signed', `${tag} status says Signed`);
    const ink = await p.evaluate(() => {
      const c = document.querySelector('.sig-pad');
      const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
      let n = 0;
      for (let i = 3; i < d.length; i += 4) if (d[i]) n++;
      return n;
    });
    ok(ink > 200, `${tag} ink is on the canvas (${ink} pixels)`);
    await sig.locator('[data-sig="undo"]').click();
    ok(await sig.evaluate((s) => s.classList.contains('is-empty')), `${tag} Undo removes the only stroke`);
    await sig.locator('[data-sig="type"]').click();
    ok(
      (await sig.locator('[data-sig="type"]').getAttribute('aria-pressed')) === 'true' && (await p.locator('#sigName').isVisible()),
      `${tag} Type instead shows the name field`,
    );
    await p.locator('#sigName').fill('Ihtesham Alam');
    ok((await sig.locator('.sig-typed').textContent()) === 'Ihtesham Alam', `${tag} the typed name shows on the line`);
    ok((await sig.locator('input[type="hidden"]').inputValue()) === 'typed:Ihtesham Alam', `${tag} the hidden field holds the typed name`);
    ok((await p.textContent('#sigState')) === 'Signed by typing', `${tag} status says Signed by typing`);
    await sig.locator('[data-sig="clear"]').click();
    ok(
      (await sig.evaluate((s) => s.classList.contains('is-empty'))) && (await p.textContent('#sigState')) === 'Not signed yet',
      `${tag} Clear empties it`,
    );
    ok(!p.errs.length, `${tag} forms page has no errors (${p.errs})`);
    await p.close();

    /* ================= Overlays page: right-click menu ================= */
    p = await open('ui-overlays.html');
    const menu = p.locator('#fileMenu');
    const f0 = p.locator('[data-context-item]').nth(0);
    await f0.scrollIntoViewIfNeeded();
    await p.waitForTimeout(700);
    const fb0 = await f0.boundingBox();
    await p.mouse.click(fb0.x + 30, fb0.y + 20, { button: 'right' });
    await p.waitForTimeout(150);
    ok(await menu.isVisible(), `${tag} right-click opens the menu`);
    const mb = await menu.boundingBox();
    ok(
      Math.abs(mb.y - Math.min(fb0.y + 20, 900 - mb.height - 8)) < 4,
      `${tag} the menu opens at the pointer (${Math.round(mb.y)} vs ${Math.round(fb0.y + 20)})`,
    );
    ok((await menu.locator('.ctx-for').textContent()) === 'Lookbook winter.pdf', `${tag} the menu names the file`);
    ok((await p.evaluate(() => document.activeElement.getAttribute('role'))) === 'menuitem', `${tag} focus moves into the menu`);
    await p.keyboard.press('ArrowDown');
    ok((await p.evaluate(() => document.activeElement.dataset.ctx)) === 'rename', `${tag} ArrowDown moves to Rename`);
    await p.keyboard.press('End');
    ok((await p.evaluate(() => document.activeElement.dataset.ctx)) === 'trash', `${tag} End goes to the last item`);
    await p.keyboard.press('Escape');
    ok(
      !(await menu.isVisible()) && (await p.evaluate(() => document.activeElement.dataset.contextName)) === 'Lookbook winter.pdf',
      `${tag} Escape closes and returns focus`,
    );
    await p.keyboard.press('Shift+F10');
    ok(await menu.isVisible(), `${tag} Shift+F10 opens it from the keyboard`);
    await menu.locator('[data-ctx="copy"]').click();
    ok(
      !(await menu.isVisible()) && (await toastText(p)).includes('Lookbook winter.pdf duplicated'),
      `${tag} picking an item acts on the file (${await toastText(p)})`,
    );
    const f2 = p.locator('[data-context-item]').nth(2);
    await f2.focus();
    await p.keyboard.press('ContextMenu');
    await menu.locator('[data-ctx="trash"]').click();
    ok(!(await p.locator('[data-context-name="Price list 2027.xlsx"]').count()), `${tag} Move to trash takes the file away`);
    await p.locator('.toast-o.on button').first().click();
    ok(
      (await p.locator('[data-context-item]').nth(2).getAttribute('data-context-name')) === 'Price list 2027.xlsx',
      `${tag} Undo puts it back in place`,
    );
    // a right-click outside a file gives the browser's own menu
    const hb = await p.locator('#context .c-h').boundingBox();
    await p.mouse.click(hb.x + 10, hb.y + 10, { button: 'right' });
    ok(!(await menu.isVisible()), `${tag} outside the files the menu stays shut`);
    // near the window edge, the menu stays on screen
    await p.waitForTimeout(300);
    const lastFile = p.locator('[data-context-item]').last();
    const lb = await lastFile.boundingBox();
    await p.mouse.click(lb.x + lb.width - 4, lb.y + 10, { button: 'right' });
    const mb2 = await menu.boundingBox();
    ok(mb2.x + mb2.width <= 1440 && mb2.x >= 0, `${tag} the menu stays inside the window (${Math.round(mb2.x)}+${Math.round(mb2.width)})`);
    await p.keyboard.press('Escape');
    ok(!p.errs.length, `${tag} overlays page has no errors (${p.errs})`);
    await p.close();
  }
  await b.close();
  console.log(`${pass} pass, ${fail} fail`);
})();
