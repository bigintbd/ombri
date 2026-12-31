// From a test in real Chrome, Edge, Firefox and Safari's engine: a colour key (.vscale) keeps its width and its
// figures stay on one line, even when its card header has little room (Firefox and Safari had squeezed it to a
// character a line; the check squeezes the header's tools on purpose, so it fails in any engine if the key can
// be squeezed again); every page and docs page links the favicon and the files are there; keyboard keys are
// 11px or more; and in Arabic the English descriptions on the project and kanban cards fit their box, with
// their own direction.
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
const VT = /view transition|ViewTransition/i;
const DIST = path.join(ROOT, 'dist');

(async () => {
  const b = await launch();
  const errs = [];
  const page = async (viewport, settings) => {
    const ctx = await b.newContext({ viewport, reducedMotion: 'reduce' });
    if (settings)
      await ctx.addInitScript((s) => localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: s })), settings);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => VT.test(e.message) || errs.push(p.url() + ': ' + e.message));
    return { ctx, p };
  };

  // 1. colour keys, as drawn and with their header's tools squeezed to 100px
  const keys = () =>
    [...document.querySelectorAll('.vscale')]
      .filter((k) => k.offsetParent)
      .map((k) => {
        const figs = [...k.querySelectorAll('.tn')];
        const lh = (el) => parseFloat(getComputedStyle(el).lineHeight) || 18;
        return {
          id: k.id,
          oneLine: figs.every((f) => f.getBoundingClientRect().height <= lh(f) + 1),
          full: figs.every((f) => f.scrollWidth <= f.clientWidth + 1) && k.scrollWidth <= k.clientWidth + 1,
          inCard: k.getBoundingClientRect().right <= k.closest('.card, section, main').getBoundingClientRect().right + 1,
        };
      });
  for (const [f, widths] of [
    ['charts.html', [390, 1440]],
    ['analytics.html', [390, 1440]],
    ['crm.html', [390, 1440]],
  ]) {
    for (const w of widths) {
      const { ctx, p } = await page({ width: w, height: 900 });
      await p.goto(BASE + f);
      await p.waitForTimeout(700);
      const before = await p.evaluate(keys);
      ok(before.length > 0, `${w}px: ${f} has a colour key`);
      for (const k of before) ok(k.oneLine && k.full && k.inCard, `${w}px: ${f} colour key ${k.id} keeps its width, figures on one line`);
      await p.addStyleTag({ content: '.c-h > .end:has(> .vscale) { width: 100px; flex: 0 1 100px; }' });
      await p.waitForTimeout(100);
      const squeezed = await p.evaluate(keys);
      for (const k of squeezed) ok(k.oneLine && k.full, `${w}px: ${f} colour key ${k.id} can't be squeezed by a narrow header`);
      await ctx.close();
    }
  }

  // 2. the favicon on every page and docs page, and its files
  const pages = [
    ...fs.readdirSync(DIST).filter((n) => n.endsWith('.html')),
    ...fs
      .readdirSync(path.join(DIST, 'docs'))
      .filter((n) => n.endsWith('.html'))
      .map((n) => 'docs/' + n),
  ];
  const missing = pages.filter((n) => {
    const html = fs.readFileSync(path.join(DIST, n), 'utf8');
    return (
      !/<link rel="icon" href="(\.\.\/)?img\/favicon\.svg" type="image\/svg\+xml">/.test(html) ||
      !/<link rel="apple-touch-icon" href="(\.\.\/)?img\/apple-touch-icon\.png">/.test(html)
    );
  });
  ok(!missing.length, `every page links the favicon (${missing.slice(0, 4).join(', ')})`);
  for (const file of ['favicon.svg', 'favicon-32.png', 'apple-touch-icon.png'])
    ok(fs.existsSync(path.join(DIST, 'img', file)), `dist/img/${file} is there`);
  {
    const { ctx, p } = await page({ width: 1280, height: 800 });
    const bad = [];
    p.on('response', (r) => r.status() >= 400 && bad.push(`${r.status()} ${r.url()}`));
    for (const f of ['index.html', 'docs/index.html', 'auth-sign-in.html']) {
      await p.goto(BASE + f);
      await p.waitForTimeout(400);
      const icon = await p.evaluate(async () => (await fetch(document.querySelector('link[rel="icon"]').href)).status);
      ok(icon === 200, `${f}: the favicon loads (${icon})`);
    }
    ok(!bad.length, `no file is missing on first load (${bad.slice(0, 3).join(' | ')})`);
    await ctx.close();
  }

  // 3. keyboard keys are 11px or more
  {
    const { ctx, p } = await page({ width: 1280, height: 800 });
    for (const f of ['search.html', 'docs/tables.html', 'docs/javascript.html']) {
      await p.goto(BASE + f);
      await p.waitForTimeout(400);
      const small = await p.evaluate(() =>
        [...document.querySelectorAll('kbd')]
          .filter((k) => k.offsetParent && parseFloat(getComputedStyle(k).fontSize) < 10.99)
          .map((k) => k.textContent),
      );
      ok(!small.length, `${f}: keyboard keys are 11px or more (${small.slice(0, 3).join(', ')})`);
    }
    await ctx.close();
  }

  // 4. Arabic: the English card descriptions fit their box and take their own direction
  for (const [f, sel, w, h] of [
    ['projects.html', 'p.pj-about', 320, 568],
    ['kanban.html', 'p.kb-d', 390, 844],
  ]) {
    const { ctx, p } = await page({ width: w, height: h }, { lang: 'ar', dir: 'rtl' });
    await p.goto(BASE + f);
    await p.waitForTimeout(700);
    const r = await p.evaluate((s) => {
      const all = [...document.querySelectorAll(s)];
      return { n: all.length, over: all.filter((e) => e.scrollWidth > e.clientWidth + 1).length, auto: all.every((e) => e.dir === 'auto') };
    }, sel);
    ok(r.n > 0 && !r.over && r.auto, `Arabic ${w}px: ${f} ${sel} fit their box in their own direction (${r.over} of ${r.n} cut)`);
    await ctx.close();
  }

  ok(!errs.length, `no script errors (${[...new Set(errs)].slice(0, 3).join(' | ')})`);
  await b.close();
  console.log(`${pass} pass, ${fail} fail`);
  process.exit(fail ? 1 : 0);
})();
