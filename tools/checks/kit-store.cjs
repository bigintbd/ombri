// The pages added for 1.0, used the way a person would: the font tester and the live colour values; the video
// player's controls and keys; the slider's arrows, dots and keys, in both reading directions; the cart's totals,
// discount code, remove with undo and save for later; the category tree and its side panel; and one user's page,
// with a permission changed for that person alone; and the roles page's tree of modules, pages and actions.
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
  for (const dir of ['ltr', 'rtl']) {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    if (dir === 'rtl')
      await ctx.addInitScript(() =>
        localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: { lang: 'ar', dir: 'rtl' } })),
      );
    const p = await ctx.newPage();
    // leaving a page during its view transition makes the browser report the transition it dropped; not an error
    p.on('pageerror', (e) => /Transition was aborted/.test(e.message) || errs.push(`${dir} ${e.message}`));
    p.on('console', (m) => m.type() === 'error' && !/Transition was aborted/.test(m.text()) && errs.push(`${dir} ${m.text()}`));
    const go = async (f) => {
      await p.goto(BASE + f);
      await p.waitForTimeout(500);
    };
    const q = (f, a) => p.evaluate(f, a);
    const T = (m) => `${dir} ${m}`;

    /* ---------- Slider: arrows, dots and keys move a page at a time ---------- */
    await go('ui-carousel.html');
    const sl = '#crProducts .slider';
    const pos = () => q((s) => Math.abs(document.querySelector(`${s} .slider-track`).scrollLeft), sl);
    ok(await q((s) => document.querySelectorAll(`${s} .slider-dot`).length > 1, sl), T('slider: a dot for each page'));
    ok(await q((s) => document.querySelector(`${s} [data-sl="prev"]`).disabled, sl), T('slider: back is off at the start'));
    await p.click(`${sl} [data-sl="next"]`);
    await p.waitForTimeout(400);
    ok((await pos()) > 100, T('slider: next moves on a page'));
    ok(
      await q((s) => document.querySelector(`${s} .slider-dot[aria-current="true"]`) !== document.querySelector(`${s} .slider-dot`), sl),
      T('slider: the dot follows'),
    );
    await p.focus(`${sl} .slider-track`);
    await p.keyboard.press('Home');
    await p.waitForTimeout(400);
    ok((await pos()) < 2, T('slider: Home goes back to the start'));
    await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    await p.waitForTimeout(400);
    ok((await pos()) > 100, T('slider: the arrow key in the reading direction moves on'));
    ok(
      await q(() => !!document.querySelector('.cr-quotes [data-sl="pause"]')),
      T('slider: a slider that moves by itself has a pause button'),
    );
    await p.click('.cr-quotes [data-sl="pause"]');
    ok(
      await q(() => document.querySelector('.cr-quotes [data-sl="pause"]').getAttribute('aria-pressed') === 'true'),
      T('slider: pause is pressed'),
    );
    // the hero's own pause button
    await p.click('#crPause');
    ok(await q(() => document.getElementById('crPause').getAttribute('aria-pressed') === 'true'), T('hero carousel: pause stops it'));

    /* ---------- Video player ---------- */
    await go('ui-media.html');
    ok(
      await q(() => !document.querySelector('.player video').controls && !!document.querySelector('.player .pl-bar')),
      T("player: Ombri controls replace the browser's"),
    );
    await p.click('.player .pl-big');
    await p.waitForTimeout(600);
    ok(
      await q(() => !document.querySelector('.player video').paused && document.querySelector('.player').classList.contains('is-playing')),
      T('player: plays'),
    );
    await p.focus('.player [data-pl="mute"]');
    await p.keyboard.press('m');
    ok(await q(() => document.querySelector('.player video').muted), T('player: M mutes'));
    await p.focus('.player .pl-b[data-pl="play"]');
    await p.keyboard.press('k');
    await p.waitForTimeout(200);
    ok(await q(() => document.querySelector('.player video').paused), T('player: K pauses'));
    await p.click('.player [data-pl="speed"]');
    ok(await q(() => document.querySelector('.player video').playbackRate === 1.25), T('player: speed steps to 1.25'));
    // the slow picture arrives, and its shimmer stops
    await p.waitForTimeout(2200);
    ok(
      await q(() => document.getElementById('mdSlow').classList.contains('is-loaded')),
      T('picture placeholder: shimmer ends once the picture arrives'),
    );

    /* ---------- Typography and colours ---------- */
    await go('ui-typography.html');
    await p.fill('#tyWght', '500');
    await p.dispatchEvent('#tyWght', 'input');
    ok(
      await q(
        () =>
          /font-weight: 500/.test(document.getElementById('tyCss').textContent) &&
          getComputedStyle(document.getElementById('tyTry')).fontWeight === '500',
      ),
      T('font tester: weight follows'),
    );
    await go('ui-colours.html');
    const hex = () => q(() => document.querySelector('.cl-sw[data-token="--pri"] [data-hex]').textContent);
    const before = await hex();
    ok(/^#[0-9A-F]{6}$/.test(before), T('colours: the accent shows its hex value ' + before));
    ok(
      await q(() => /AA/.test(document.querySelector('.cl-sw[data-token="--pri"] [data-ratio]').textContent)),
      T('colours: the accent shows its contrast grade'),
    );
    await p.click('label[for="clS-dark"]');
    await p.waitForTimeout(700);
    ok((await hex()) !== before, T('colours: values follow the scheme'));
    await p.click('label[for="clS-slate"]');

    /* ---------- Cart ---------- */
    await go('cart.html');
    const total = () => q(() => document.querySelector('.ct-tot .is-total dd').textContent);
    const t0 = await total();
    await p.click('.ct-line:nth-child(3) .ct-qty button:last-child');
    await p.waitForTimeout(200);
    const t1 = await total();
    ok(t1 !== t0, T(`cart: a quantity changes the total ${t0} → ${t1}`));
    await p.fill('#ctCodeIn', 'SPRING10');
    await p.click('#ctCode button');
    ok(await q(() => !!document.querySelector('.ct-tot .is-off')), T('cart: a good code adds a discount line'));
    await p.fill('#ctCodeIn', 'NOPE');
    await p.click('#ctCode button');
    ok(
      await q(
        () => document.getElementById('ctCodeIn').getAttribute('aria-invalid') === 'true' && !document.querySelector('.ct-tot .is-off'),
      ),
      T('cart: a wrong code says so and drops the discount'),
    );
    const n = () => q(() => document.querySelectorAll('#ctLines .ct-line').length);
    const lines = await n();
    await p.click('#ctLines .ct-line:first-child [data-ct="remove"]');
    ok((await n()) === lines - 1, T('cart: remove takes the line out'));
    await p.click('.toast-o button, .toast button');
    await p.waitForTimeout(200);
    ok((await n()) === lines, T('cart: undo puts it back'));
    await p.click('#ctLines .ct-line:first-child [data-ct="later"]');
    ok(
      (await n()) === lines - 1 && (await q(() => document.querySelectorAll('#ctLater .ct-line').length)) === 2,
      T('cart: save for later moves the line down'),
    );
    await p.click('#ctClear');
    ok(
      await q(() => !document.getElementById('ctEmpty').hidden && document.getElementById('ctGo').disabled),
      T('cart: an empty cart shows its empty state'),
    );

    /* ---------- Categories ---------- */
    await go('categories.html');
    const rows = () => q(() => document.querySelectorAll('#caTable tbody tr').length);
    const r0 = await rows();
    await p.click('#caNew');
    await p.waitForTimeout(600);
    await p.fill('#caName', 'Candles & Scents');
    ok(
      await q(() => document.getElementById('caSlug').value === 'candles-and-scents'),
      T('categories: the web address is written from the name'),
    );
    await p.click('#caSave');
    await p.waitForTimeout(1400);
    ok(
      (await rows()) === r0 + 1 && (await q(() => /Candles &/.test(document.getElementById('caTable').textContent))),
      T('categories: a new category joins the tree'),
    );
    const vis = await q(() => document.querySelector('[data-vis]').checked);
    await p.click('[data-vis] >> nth=0');
    ok((await q(() => document.querySelector('[data-vis]').checked)) !== vis, T('categories: the switch shows or hides a category'));

    /* ---------- One user ---------- */
    await go('user.html?id=u5');
    ok(await q(() => document.getElementById('usName').textContent === 'Jordan Lee'), T('user: the person named in the address'));
    await p.click('#usT2');
    await p.waitForTimeout(400);
    await p.selectOption('[data-area="refunds"]', 'full');
    ok(
      await q(
        () =>
          document.querySelector('[data-area="refunds"]').closest('tr').classList.contains('is-changed') &&
          !document.getElementById('usSave').disabled,
      ),
      T('user: a changed area is marked, and Save comes on'),
    );
    await p.click('#usPermReset');
    ok(
      await q(() => !document.querySelector('.us-perms tr.is-changed, .ud-perms tr.is-changed')),
      T('user: back to the role clears the change'),
    );
    await go('users.html');
    ok(await q(() => !!document.querySelector('a[href="user.html?id=u2"]')), T("users: a name opens that person's page"));

    /* ---------- Roles: the tree view, with ticks that fill or half-fill ---------- */
    await go('roles.html');
    ok(await q(() => document.querySelectorAll('#roBody .ro-dot').length >= 3), T('roles: cells set page by page carry a dot'));
    await p.click('#roViews [data-view="tree"]');
    await p.waitForTimeout(200);
    ok(
      await q(() => !document.getElementById('roTreePane').hidden && document.getElementById('roGridPane').hidden),
      T('roles: Tree shows the tree'),
    );
    await p.selectOption('#roTreeRole', 'support');
    const box = (id) =>
      q((i) => {
        const b = document.getElementById(i);
        return b ? (b.indeterminate ? 'mixed' : b.checked ? 'on' : 'off') : 'none';
      }, id);
    ok((await box('rt-orders')) === 'mixed', T('roles: a module with some actions on is half-ticked'));
    ok((await box('rt-inventory')) === 'off', T('roles: a module with nothing on is clear'));
    await p.click('.ro-mod[data-area="orders"] .ro-twist');
    ok(await q(() => !document.getElementById('rt-orders-pages').hidden), T('roles: the module button opens its pages'));
    await p.check('#rt-orders-drafts');
    ok((await box('rt-orders-drafts')) === 'on', T('roles: ticking a page turns all its actions on'));
    ok(await q(() => document.querySelector('[data-key="orders.drafts.delete"]').checked), T('roles: ...down to each action'));
    ok(
      await q(() => document.querySelector('.ro-sel[data-r="support"][data-a="orders"]').value === 'full'),
      T('roles: the grid level follows the tree (delete makes it Full)'),
    );
    ok(await q(() => !document.getElementById('roBar').hidden), T('roles: the save bar counts the change'));
    await p.uncheck('[data-key="orders.list.view"]');
    ok(
      await q(() => ['create', 'edit'].every((x) => !document.querySelector(`[data-key="orders.list.${x}"]`).checked)),
      T('roles: clearing View clears the rest of that page'),
    );
    await p.click('.ro-mod[data-area="inventory"] .ro-twist');
    await p.check('[data-key="inventory.stock.edit"]');
    ok(await q(() => document.querySelector('[data-key="inventory.stock.view"]').checked), T('roles: ticking Edit ticks View'));
    await p.check('#rt-reports');
    ok((await box('rt-reports')) === 'on', T('roles: ticking a module turns everything in it on'));
    await p.uncheck('#rt-reports');
    ok((await box('rt-reports')) === 'off', T('roles: and clearing it turns it all off'));
    await p.focus('.ro-mod[data-area="team"] .ro-twist');
    await p.keyboard.press(dir === 'rtl' ? 'ArrowLeft' : 'ArrowRight');
    ok(await q(() => !document.getElementById('rt-team-pages').hidden), T('roles: the arrow along the reading direction opens a module'));
    await p.keyboard.press(dir === 'rtl' ? 'ArrowRight' : 'ArrowLeft');
    ok(await q(() => document.getElementById('rt-team-pages').hidden), T('roles: the other arrow closes it'));
    await p.fill('#roFind', 'refund');
    await p.waitForTimeout(250);
    ok(
      await q(() => [...document.querySelectorAll('.ro-mod')].map((m) => m.dataset.area).join() === 'refunds'),
      T('roles: find keeps the matching module'),
    );
    await p.fill('#roFind', 'zzzz');
    await p.waitForTimeout(250);
    ok(await q(() => !document.getElementById('roTreeEmpty').hidden), T('roles: no match shows the empty state'));
    await p.fill('#roFind', '');
    await p.click('#roDiscard');
    await p.waitForTimeout(150);
    ok(await q(() => document.getElementById('roBar').hidden), T('roles: Discard puts everything back'));
    await p.selectOption('#roTreeRole', 'owner');
    ok(
      await q(() => [...document.querySelectorAll('#roTree input')].every((i) => i.disabled && (i.checked || i.dataset.scope))),
      T('roles: the owner is fixed'),
    );
    await ctx.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  console.log(errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'no console errors');
  await b.close();
})();
