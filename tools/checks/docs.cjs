// Docs site checks: links and anchors, copy buttons, the "On this page" list, live examples that need scripts.
// Usage: node tools/checks.mjs --only=docs   (or OMBRI_BASE=<server> node tools/checks/docs.cjs)
const { launch, BASE: SITE } = require('./lib.cjs');
const fs = require('fs');
const path = require('path');
const DIST = '/mnt/project-files/bs5-admin/ombri/dist';
const BASE = `${SITE}docs/`;
let pass = 0,
  fail = 0;
const ok = (c, m) => {
  if (c) pass++;
  else {
    fail++;
    console.log('FAIL', m);
  }
};

// 1. every link in the docs goes to a file that exists, and every #anchor to an id on that page
const pages = fs.readdirSync(path.join(DIST, 'docs')).filter((f) => f.endsWith('.html'));
const ids = (file) => new Set([...fs.readFileSync(file, 'utf8').matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
for (const pg of pages) {
  const html = fs.readFileSync(path.join(DIST, 'docs', pg), 'utf8').replace(/<pre[\s\S]*?<\/pre>/g, '');
  for (const m of html.matchAll(/\shref="([^"]+)"/g)) {
    const href = m[1];
    if (/^(https?:|mailto:|data:)/.test(href) || href.startsWith('#i-')) continue;
    const [file, hash] = href.split('#');
    const target = file ? path.resolve(path.join(DIST, 'docs'), file) : path.join(DIST, 'docs', pg);
    if (!file && !hash) continue;
    ok(fs.existsSync(target), `${pg}: link to missing file ${href}`);
    if (hash && fs.existsSync(target)) ok(ids(target).has(hash), `${pg}: link to missing anchor ${href}`);
  }
}

(async () => {
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  // reading the clipboard back needs a permission that only Chromium grants to a test; elsewhere the copy is
  // checked by its toast alone
  const canRead = await ctx
    .grantPermissions(['clipboard-read', 'clipboard-write'], { origin: new URL(SITE).origin })
    .then(() => true)
    .catch(() => false);
  const errs = [];
  const open = async (pg) => {
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(`${pg}: ${e.message}`));
    p.on('console', (m) => m.type() === 'error' && errs.push(`${pg}: ${m.text()}`));
    await p.goto(BASE + pg);
    await p.waitForTimeout(500);
    return p;
  };

  // 2. every page: one h1, a TOC that matches its h2s, a current menu item, examples with copy buttons whose code is there
  for (const pg of pages) {
    const p = await open(pg);
    const r = await p.evaluate(() => ({
      h1: document.querySelectorAll('h1').length,
      toc: [...document.querySelectorAll('.doc-toc a')].map((a) => a.hash.slice(1)),
      h2: [...document.querySelectorAll('.doc-body h2[id]')].filter((h) => !h.closest('.dx, #dxRange')).map((h) => h.id),
      current: document.querySelectorAll('.side [aria-current="page"]').length,
      copies: [...document.querySelectorAll('.dx-copy')].map((bt) => !!document.getElementById(bt.dataset.copy)),
      empty: [...document.querySelectorAll('.dx-pre code')].filter((c) => !c.textContent.trim()).length,
      dupIds: (() => {
        const seen = {};
        document.querySelectorAll('[id]').forEach((e) => (seen[e.id] = (seen[e.id] || 0) + 1));
        return Object.keys(seen).filter((k) => seen[k] > 1);
      })(),
    }));
    ok(r.h1 === 1, `${pg}: ${r.h1} h1`);
    if (pg !== 'changelog.html') ok(JSON.stringify(r.toc) === JSON.stringify(r.h2), `${pg}: TOC ${r.toc} vs h2 ${r.h2}`);
    ok(r.current === 1, `${pg}: ${r.current} current menu items`);
    ok(r.copies.every(Boolean), `${pg}: a copy button points nowhere`);
    ok(r.empty === 0, `${pg}: ${r.empty} empty code blocks`);
    ok(r.dupIds.length === 0, `${pg}: duplicate ids ${r.dupIds}`);
    await p.close();
  }

  // 3. copy a code block: the clipboard holds the code and a toast says so
  {
    const p = await open('buttons.html');
    await p.click('.dx-copy');
    await p.waitForTimeout(300);
    if (canRead) {
      const clip = await p.evaluate(() => navigator.clipboard.readText());
      ok(clip.includes('btn btn-accent'), `copy: clipboard ${clip.slice(0, 60)}`);
    }
    ok((await p.textContent('.toast-o')).includes('Code copied'), 'copy: toast');
    // a menu inside an example shows past the example's edge
    await p.click('.dx .dropdown-toggle');
    await p.waitForTimeout(300);
    const vis = await p.evaluate(() => {
      const m = document.querySelector('.dx .dropdown-menu.show');
      const r = m.getBoundingClientRect();
      const hit = document.elementFromPoint(r.left + r.width / 2, r.bottom - 6);
      return m.contains(hit);
    });
    ok(vis, 'menu in an example is not clipped');
    await p.close();
  }

  // 4. TOC: scrolling marks the section being read; a TOC click moves focus to it
  {
    const p = await open('tables.html');
    await p.evaluate(() => document.getElementById('data-table').scrollIntoView());
    await p.waitForTimeout(500);
    const cur = await p.getAttribute('.doc-toc a[aria-current="true"]', 'href');
    ok(cur === '#data-table', `toc current ${cur}`);
    await p.click('.doc-toc a[href="#plain"]');
    await p.waitForTimeout(300);
    ok(await p.evaluate(() => document.activeElement.id === 'plain'), 'toc click focuses section');
    // data tables drew rows; editing works
    ok((await p.$$('#dxBasic tbody tr')).length === 5, 'basic table 5 rows');
    ok((await p.$$('#dxInfinite tbody tr')).length >= 20, 'infinite table rows');
    await p.close();
  }

  // 5. customize: a try button changes the setting and shows as pressed
  {
    const p = await open('customize.html');
    const btn = await p.$('[data-try]');
    const val = await btn.getAttribute('data-try');
    await btn.click();
    await p.waitForTimeout(300);
    const [k, v] = val.split(' ')[0].split(':');
    ok(String(await p.evaluate((key) => window.Ombri.settings.get(key), k)) === v, `try ${val}`);
    ok((await btn.getAttribute('aria-pressed')) === 'true', 'try pressed');
    await p.evaluate(() => window.Ombri.settings.reset());
    await p.close();
  }

  // 6. overlays: dialog opens and closes, right-click menu opens from the keyboard and its pick fires
  {
    const p = await open('overlays.html');
    await p.click('[data-bs-target="#dxModal"]');
    await p.waitForTimeout(500);
    ok(await p.isVisible('#dxModal'), 'dialog opens');
    await p.keyboard.press('Escape');
    await p.waitForTimeout(500);
    ok(!(await p.isVisible('#dxModal')), 'dialog closes');
    await p.focus('#dxFiles [data-context-item]');
    await p.waitForTimeout(1200); // focusing scrolls the page smoothly, and a scroll closes the menu
    await p.keyboard.press('Shift+F10');
    await p.waitForTimeout(300);
    ok(await p.isVisible('#dxFileMenu'), 'context menu opens');
    await p.keyboard.press('Enter');
    await p.waitForTimeout(300);
    ok((await p.textContent('.toast-o')).includes('Lookbook'), 'context pick toast');
    await p.close();
  }

  // 7. charts and inputs drew; javascript examples run
  {
    const p = await open('charts.html');
    for (const id of ['dxXy', 'dxDonut', 'dxGauge', 'dxBloom']) ok(await p.$(`#${id} svg`), `chart ${id}`);
    ok((await p.$$('#dxStats > *')).length === 3, 'stat cards');
    await p.close();
    const q = await open('inputs.html');
    ok(await q.$('#dxRange button'), 'date range button');
    ok((await q.$$('.rep-list > li')).length >= 1, 'repeater starts with a group');
    await q.close();
    const j = await open('javascript.html');
    ok((await j.$$('#dxPeople li')).length === 3, 'html list');
    await j.click('#dxAddField');
    await j.fill('#dxNote1', 'hello');
    await j.waitForTimeout(200);
    ok(((await j.textContent('#dxNote1N')) || '').trim().length > 0, 'enhanced count');
    await j.evaluate(() => window.Ombri.settings.set('density', 'compact'));
    await j.waitForTimeout(300);
    ok((await j.textContent('#dxLog')).includes('ombri:settings'), 'events log');
    await j.evaluate(() => window.Ombri.settings.reset());
    await j.close();
  }

  ok(errs.length === 0, `console errors: ${errs.join(' | ')}`);
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
