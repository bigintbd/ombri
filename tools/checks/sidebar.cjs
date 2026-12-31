// The sidebar: one branch open at a time, the rail coming and going in step with the page (checked frame by
// frame in every layout and in right to left), the hover rail, the rail's flyout and tooltip, reduced motion.
// Usage: node tools/checks.mjs --only=sidebar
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

(async () => {
  const b = await launch();
  const errs = [];
  const open = async (page, settings) => {
    const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
    await ctx.addInitScript((s) => localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: s })), settings);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(`${page}: ${e.message}`));
    await p.goto(BASE + page);
    await p.waitForTimeout(1500);
    return p;
  };
  // what the sidebar and the page look like now
  const probe = (p) =>
    p.evaluate(() => {
      const side = document.querySelector('.side');
      const s = side.getBoundingClientRect();
      const m = document.querySelector('.main').getBoundingClientRect();
      const rtl = document.documentElement.dir === 'rtl';
      return {
        side: s.width,
        edge: rtl ? s.left : s.right,
        main: rtl ? m.right : m.left,
        icon: side.querySelector('.nl > .ni .ico').getBoundingClientRect().x,
        label: +getComputedStyle(side.querySelector('.ni .lbl')).opacity,
      };
    });
  // click the toggle and hold every animation of the sidebar and the page, to step through them
  const toggle = (p) =>
    p.evaluate(() => {
      document.querySelector('#sbToggle').click();
      const side = document.querySelector('.side');
      const main = document.querySelector('.main');
      window.__held = document.getAnimations().filter((a) => a.effect && (a.effect.target === main || side.contains(a.effect.target)));
      window.__held.forEach((a) => a.pause());
      return window.__held.length;
    });
  const at = async (p, t) => {
    await p.evaluate(
      (t) => window.__held.forEach((a) => (a.currentTime = Math.min(t, (a.effect.getTiming().delay || 0) + a.effect.getTiming().duration))),
      t,
    );
    await p.waitForTimeout(30);
    return probe(p);
  };

  /* One branch open at a time */
  {
    const p = await open('index.html', {});
    const state = () =>
      p.evaluate(() => [...document.querySelectorAll('.side .nl > .ni:has(> button)')].map((li) => li.classList.contains('open')));
    const parents = await p.$$('.side .nl > .ni > button');
    await parents[2].click();
    await p.waitForTimeout(450);
    let s = await state();
    ok(s[2] && s.filter(Boolean).length === 1, 'a parent opens its children');
    await parents[3].click();
    await p.waitForTimeout(450);
    s = await state();
    ok(s[3] && !s[2] && s.filter(Boolean).length === 1, 'opening another parent closes the first');
    await parents[3].click();
    await p.waitForTimeout(450);
    ok(
      (await state()).every((x) => !x),
      'a parent closes again',
    );
    await p.context().close();
  }

  /* The rail coming and going, frame by frame */
  const layouts = [
    ['index.html', {}, 'left to right'],
    ['analytics.html', { dir: 'rtl', lang: 'ar' }, 'right to left'],
    ['dashboard-finance.html', { layout: 'detached' }, 'detached'],
    ['crm.html', { nav: 'glass' }, 'glass'],
    ['tables-data.html', { scheme: 'dark' }, 'data table'],
  ];
  for (const [page, settings, label] of layouts) {
    const p = await open(page, settings);
    const start = await probe(p);
    for (const phase of ['collapse', 'expand']) {
      ok((await toggle(p)) > 0, `${label} ${phase}: the sidebar and the page animate`);
      let apart = 0;
      let drift = 0;
      let early = false;
      for (const t of [0, 40, 80, 120, 160, 200, 240]) {
        const f = await at(p, t);
        apart = Math.max(apart, Math.abs(f.edge - f.main));
        drift = Math.max(drift, Math.abs(f.icon - start.icon));
        // collapsing: the words are gone before the sidebar is narrow; expanding: they wait for the room
        if (phase === 'collapse' && f.side < 120 && f.label > 0.1) early = true;
        if (phase === 'expand' && f.side < 180 && f.label > 0.1) early = true;
      }
      ok(apart <= 1, `${label} ${phase}: the page's edge meets the sidebar's on every frame (${apart.toFixed(1)}px apart at most)`);
      ok(drift <= 3.5, `${label} ${phase}: the icons hold still (${drift.toFixed(1)}px at most)`);
      ok(!early, `${label} ${phase}: no words show in a narrow sidebar`);
      await p.evaluate(() => window.__held.forEach((a) => a.finish()));
      await p.waitForTimeout(500);
      const end = await probe(p);
      if (phase === 'collapse')
        ok(end.side <= 70 && end.label === 0, `${label}: the rail ends ${Math.round(end.side)}px wide with no words`);
      else ok(Math.abs(end.side - start.side) <= 1 && end.label === 1, `${label}: the full sidebar comes back as it was`);
    }
    // charts and tables are back to their own size once the move settles
    const moving = await p.evaluate(() => document.documentElement.classList.contains('is-moving'));
    ok(!moving, `${label}: the page is not left moving`);
    await p.context().close();
  }

  /* The hover rail opens under the pointer, and shuts when it leaves */
  {
    const p = await open('products.html', { sidebar: 'hover' });
    await p.mouse.move(800, 300);
    await p.waitForTimeout(500);
    ok((await probe(p)).side <= 70, 'hover rail: a rail at rest');
    await p.mouse.move(30, 300);
    await p.waitForTimeout(600);
    const f = await probe(p);
    ok(f.side >= 240 && f.label === 1, 'hover rail: opens with its words under the pointer');
    await p.mouse.move(800, 300);
    await p.waitForTimeout(600);
    ok((await probe(p)).side <= 70, 'hover rail: shuts when the pointer leaves');
    await p.context().close();
  }

  /* The rail's flyout and tooltip */
  {
    const p = await open('products.html', { sidebar: 'rail' });
    await p.hover('.nl > .ni.has-cur > button');
    await p.waitForTimeout(400);
    const fly = await p.evaluate(() => {
      const f = document.querySelector('.fly');
      return f && f.classList.contains('show') ? f.querySelectorAll('a').length : 0;
    });
    ok(fly > 0, `rail: a parent's children show in a flyout (${fly} links)`);
    await p.mouse.move(800, 400);
    await p.waitForTimeout(500);
    await p.hover('.nl > .ni > a[href="invoices.html"]');
    await p.waitForTimeout(400);
    const tip = await p.evaluate(() => document.querySelector('.fly.tip')?.textContent.trim());
    ok(tip === 'Invoices', `rail: a leaf's name shows as a tooltip ("${tip}")`);
    await p.context().close();
  }

  /* Reduced motion: nothing animates */
  {
    const p = await open('index.html', { motion: 'reduced' });
    const n = await toggle(p);
    ok(n === 0, `reduced motion: the sidebar changes with no animation (${n} running)`);
    await p.waitForTimeout(100);
    ok((await probe(p)).side <= 70, 'reduced motion: the rail is in place at once');
    await p.context().close();
  }

  ok(errs.length === 0, `no script errors ${errs.join(' | ')}`);
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
  process.exit(fail ? 1 : 0);
})();
