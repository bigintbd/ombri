// Overlays on top: everything that opens over the page (the top bar's menus, menus and popovers in the content,
// tooltips, the date and colour pickers, the sidebar's flyout, the top menu's panels, dialogs and drawers) is
// checked where it opens. Points across the open overlay must hit the overlay itself, not a card, a chart or the
// top bar drawn over it, and it must sit inside the window's width (not clipped at an edge).
//
//   every page          the four top-bar menus (language, messages, notifications, account) on a desktop
//   every layout        the same four in each layout setting (sidebar, top menu, detached, glass, sticky,
//                       boxed, right to left) on a desktop and a phone
//   every page and      up to ten menus and four popovers on a desktop and a phone; three tooltips, three
//   docs page           dialogs, two drawers, two date fields and a colour field on a desktop
//   layout-rail.html    a parent's flyout;  layout-top.html  each top-menu panel
const fs = require('node:fs');
const path = require('node:path');
const { launch, BASE, ROOT } = require('./lib.cjs');

let pass = 0,
  fail = 0;
const ok = (c, m) => {
  if (c) pass++;
  else {
    fail++;
    console.log('FAIL', m);
  }
};
const dist = path.join(ROOT, 'dist');
const PAGES = fs
  .readdirSync(dist)
  .filter((f) => f.endsWith('.html'))
  .filter((f) => !process.env.OMBRI_ONLY_PAGES || process.env.OMBRI_ONLY_PAGES.split(',').includes(f))
  .sort();
const DOCS = fs
  .readdirSync(path.join(dist, 'docs'))
  .filter((f) => f.endsWith('.html'))
  .map((f) => `docs/${f}`)
  .filter((f) => !process.env.OMBRI_ONLY_PAGES || process.env.OMBRI_ONLY_PAGES.split(',').includes(f))
  .sort();

// Runs in the page: is the overlay drawn on top across its area, and inside the window's width?
function onTop(sel) {
  const el = typeof sel === 'string' ? document.querySelector(sel) : sel;
  if (!el) return { ok: false, why: 'not found' };
  const r = el.getBoundingClientRect();
  if (r.width < 4 || r.height < 4) return { ok: false, why: `no size ${Math.round(r.width)}x${Math.round(r.height)}` };
  const W = innerWidth;
  const H = innerHeight;
  const inset = 14; // clear of a rounded corner (the largest radius, a card's 28px)
  const xs = [r.left + inset, r.left + r.width / 2, r.right - inset];
  const ys = [r.top + inset, r.top + r.height / 2, r.bottom - inset];
  const bad = [];
  let tried = 0;
  for (const x of xs)
    for (const y of ys) {
      if (x < 0 || y < 0 || x >= W || y >= H) continue;
      tried++;
      const hit = document.elementFromPoint(x, y);
      if (!hit || !(el === hit || el.contains(hit))) {
        const name = hit ? `${hit.tagName.toLowerCase()}.${String(hit.className?.baseVal ?? hit.className).split(' ')[0]}` : 'nothing';
        const by = hit?.closest('.card, .top, .side, .hn, header, section, .modal, .offcanvas');
        bad.push(
          `${Math.round(x)},${Math.round(y)} hits ${name}${by && by !== hit ? ` in ${by.tagName.toLowerCase()}.${by.className.split(' ')[0]}` : ''}`,
        );
      }
    }
  const clipped = r.left < -1 || r.right > W + 1;
  return {
    ok: tried > 0 && !bad.length && !clipped,
    why: `${tried ? '' : 'off screen '}${clipped ? `clipped ${Math.round(r.left)}..${Math.round(r.right)} of ${W} ` : ''}${bad.slice(0, 2).join('; ')}`,
  };
}

const TOP_MENUS = [
  ['language', '#langBtn', '#langMenu'],
  ['messages', '#msgBtn', '[aria-labelledby="msgTitle"]'],
  ['notifications', '#noteBtn', '[aria-labelledby="noteTitle"]'],
  ['account', '.me-chip', '.pop-me'],
];

async function topMenus(p, tag) {
  for (const [name, btn, menu] of TOP_MENUS) {
    const b = await p.$(btn);
    if (!b || !(await b.isVisible())) continue;
    await b.click();
    await p.waitForTimeout(350);
    const r = await p.evaluate(onTop, menu);
    ok(r.ok, `${tag}: the ${name} menu opens on top ${r.why}`);
    await p.keyboard.press('Escape');
    await p.waitForTimeout(120);
  }
}

async function page(b, f, { w = 1440, h = 900, settings } = {}) {
  const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
  if (settings)
    await ctx.addInitScript((s) => localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: s })), settings);
  const p = await ctx.newPage();
  await p.goto(BASE + f);
  await p.waitForTimeout(500);
  return { p, ctx };
}

// Opens a toggle in the content, checks what it opened, then closes it
async function content(p, f, kind, toggle, find, close = 'Escape') {
  try {
    await toggle.scrollIntoViewIfNeeded();
    await p.waitForTimeout(80);
    // a pointer over the toggle's row, then the toggle: some show on hover only (a chat message's actions)
    const row = await toggle.evaluateHandle((t) => t.closest('li, tr') || t);
    await row.asElement()?.scrollIntoViewIfNeeded();
    const rowBox = await row.asElement()?.boundingBox();
    if (rowBox) await p.mouse.move(rowBox.x + rowBox.width / 2, rowBox.y + Math.min(rowBox.height / 2, 12));
    await p.waitForTimeout(150);
    const box = await toggle.boundingBox();
    if (box) await p.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await p.waitForTimeout(150);
    if (kind === 'tooltip') await toggle.hover({ timeout: 3000 });
    else await toggle.click({ timeout: 3000 });
    await p.waitForTimeout(400);
    // a menu is the one its toggle opens (a page can also show a menu open as a sample)
    const target =
      find === '@menu'
        ? await toggle.evaluateHandle(
            (t) =>
              (t.nextElementSibling?.matches('.dropdown-menu') && t.nextElementSibling) ||
              (t.previousElementSibling?.matches('.dropdown-menu') && t.previousElementSibling) ||
              t.closest('.dropdown, .dropup, .dropstart, .dropend, .btn-group')?.querySelector('.dropdown-menu') ||
              document.querySelector('.dropdown-menu.show'),
          )
        : find;
    const r = await p.evaluate(onTop, target);
    const label = await toggle.evaluate((t) => (t.getAttribute('aria-label') || t.textContent || t.id || t.name || '').trim().slice(0, 30));
    ok(r.ok, `${f}: ${kind} "${label}" opens on top ${r.why}`);
  } catch (e) {
    // a toggle that something else covers can't be pressed: that is a finding too
    ok(
      false,
      `${f}: ${kind} toggle can't be pressed: ${String(e.message).match(/<[^>]+> .*intercepts pointer events/)?.[0] || e.message.split('\n')[0]}`,
    );
  } finally {
    if (kind === 'tooltip') await p.mouse.move(1, 1);
    else if (close === 'toggle') await toggle.click().catch(() => {});
    else await p.keyboard.press('Escape');
    await p.waitForTimeout(250);
  }
}

(async () => {
  const b = await launch();

  /* ---------- the top bar's menus on every page ---------- */
  for (const f of PAGES) {
    const { p, ctx } = await page(b, f);
    if (await p.$('.main > .top')) await topMenus(p, `${f} 1440`);
    await ctx.close();
  }

  /* ---------- the same in every layout setting, desktop and phone ---------- */
  const LAYOUTS = [
    ['vertical', {}],
    ['horizontal', { layout: 'horizontal' }],
    ['detached', { layout: 'detached' }],
    ['glass', { nav: 'glass' }],
    ['sticky', { header: 'sticky' }],
    ['boxed', { width: 'boxed' }],
    ['rail', { sidebar: 'rail' }],
    ['hover', { sidebar: 'hover' }],
    ['rtl', { dir: 'rtl' }],
    ['dark', { scheme: 'dark' }],
  ];
  for (const [name, settings] of LAYOUTS)
    for (const [w, h] of [
      [1440, 900],
      [390, 844],
    ])
      for (const f of ['index.html', 'charts.html']) {
        const { p, ctx } = await page(b, f, { w, h, settings });
        await topMenus(p, `${f} ${name} ${w}`);
        if (settings.header === 'sticky') {
          // scrolled: the sticky bar's menus still open over the content under it
          await p.mouse.wheel(0, 900);
          await p.waitForTimeout(300);
          await topMenus(p, `${f} ${name} ${w} scrolled`);
        }
        await ctx.close();
      }

  /* ---------- menus, popovers, tooltips, pickers, dialogs and drawers in each page's content ---------- */
  // every page and docs page on a desktop; the menus and popovers again on a phone, where a menu near an edge
  // is the one that gets clipped
  const sweep = async (f, w, h, all) => {
    if (process.env.OMBRI_VERBOSE) console.error('content', f, w);
    const { p, ctx } = await page(b, f, { w, h });
    const tag = `${f} ${w}`;
    const visible = async (sel, n) => {
      const out = [];
      for (const el of await p.$$(sel)) {
        if (out.length >= n) break;
        // the top bar's and sidebar's own menus are checked on their own
        if ((await el.isVisible()) && !(await el.evaluate((e) => !!e.closest('.top, .side, .dtop, header')))) out.push(el);
      }
      return out;
    };
    for (const t of await visible('[data-bs-toggle="dropdown"]', 10)) await content(p, tag, 'menu', t, '@menu');
    for (const t of await visible('[data-bs-toggle="popover"]', 4)) await content(p, tag, 'popover', t, '.popover.show', 'toggle');
    if (all) {
      for (const t of await visible('[data-bs-toggle="tooltip"]', 3)) await content(p, tag, 'tooltip', t, '.tooltip.show');
      for (const t of await visible('[data-bs-toggle="modal"]', 3)) await content(p, tag, 'dialog', t, '.modal.show .modal-content');
      for (const t of await visible('[data-bs-toggle="offcanvas"]', 2)) await content(p, tag, 'drawer', t, '.offcanvas.show');
      for (const t of await visible('input[type="date"], input[type="datetime-local"], input[type="time"], input[type="month"]', 2))
        await content(p, tag, 'date picker', t, '.dp-pop');
      for (const t of await visible('input[type="color"]', 1)) await content(p, tag, 'colour picker', t, '.cpk-pop');
    }
    await ctx.close();
  };
  for (const f of [...PAGES, ...DOCS]) await sweep(f, 1440, 900, true);
  for (const f of [...PAGES, ...DOCS]) await sweep(f, 390, 844, false);

  /* ---------- the sidebar's flyout, the top menu's panels, the customizer and the command palette ---------- */
  {
    const { p, ctx } = await page(b, 'index.html', { settings: { sidebar: 'rail' } });
    const parent = (await p.$$('.side .nav-scroll .ni > button')).at(1);
    if (parent) {
      await parent.hover();
      await p.waitForTimeout(450);
      const r = await p.evaluate(onTop, '.fly');
      ok(r.ok, `rail: a parent's flyout opens on top ${r.why}`);
    }
    await ctx.close();
  }
  {
    const { p, ctx } = await page(b, 'charts.html', { settings: { layout: 'horizontal' } });
    for (const btn of await p.$$('.hn-b')) {
      if (!(await btn.isVisible())) continue;
      await btn.click();
      await p.waitForTimeout(300);
      const r = await p.evaluate(onTop, '.hn-p:not([hidden])');
      ok(r.ok, `top menu: the "${(await btn.textContent()).trim()}" panel opens on top ${r.why}`);
      await p.keyboard.press('Escape');
      await p.waitForTimeout(150);
    }
    await ctx.close();
  }
  for (const [name, opener, find] of [
    ['customizer', '.cz-tab', '#cust'],
    ['command palette', '.search', '.cmd-dialog, dialog[open], .modal.show .modal-content'],
  ]) {
    const { p, ctx } = await page(b, 'charts.html');
    await p.click(opener);
    await p.waitForTimeout(450);
    const r = await p.evaluate(onTop, find);
    ok(r.ok, `charts.html: the ${name} opens on top ${r.why}`);
    await ctx.close();
  }

  await b.close();
  console.log(`${pass} pass, ${fail} fail`);
  process.exit(fail ? 1 : 0);
})();
