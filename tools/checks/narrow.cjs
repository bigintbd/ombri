// Narrow phones, from a test on a phone that gives the page less than 360px (a large text setting does that):
// at 340 and 320 wide, on every page, no button or tab label breaks onto a second line, every search hint fits
// its field, and the page never scrolls sideways. Then the phone behaviour behind those pages: a table or a row
// of chips that scrolls sideways fades at the edge with more behind it, and the picked chip comes clear of the
// fade; a tap shows no tooltip; a table's toolbar keeps its Columns and Export icons together; the old price
// sits under the new one; the orders board shows one column per screen and stops at a column; the team cards
// sit two to a row; a table whose first column stays put snaps the next column to its edge.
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
const PAGES = fs
  .readdirSync(path.join(ROOT, 'dist'))
  .filter((f) => f.endsWith('.html'))
  .sort();

// labels that break inside one text run, hints longer than their field, and a page wider than the window
function survey() {
  const out = [];
  const seen = (el) => {
    if (!el.offsetParent || !el.getClientRects().length || el.closest('.side, [inert], [aria-hidden="true"]')) return false;
    const r = el.getBoundingClientRect();
    return r.right > 0 && r.left < innerWidth;
  };
  const broken = (el) => {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT);
    for (let n = walk.nextNode(); n; n = walk.nextNode()) {
      if (!n.textContent.trim()) continue;
      const rg = document.createRange();
      rg.selectNodeContents(n);
      const qs = [...rg.getClientRects()].filter((q) => q.width > 1);
      const h = Math.max(0, ...qs.map((q) => q.height));
      const ys = qs.map((q) => q.top).sort((a, b) => a - b);
      for (let i = 1; i < ys.length; i++) if (ys[i] - ys[i - 1] > h * 0.6) return true;
    }
    return false;
  };
  document.querySelectorAll('.btn, button, .badge, .nav-link, [role="tab"], .app-chip').forEach((el) => {
    const t = el.textContent.trim().replace(/\s+/g, ' ');
    if (t && t.length <= 28 && seen(el) && broken(el)) out.push(`label "${t}" breaks onto two lines`);
  });
  document.querySelectorAll('input[placeholder]').forEach((el) => {
    if (!seen(el) || el.value || !['text', 'search', 'email', 'tel', 'url'].includes(el.type)) return;
    el.value = el.placeholder;
    const over = el.scrollWidth - el.clientWidth;
    el.value = '';
    if (over > 1) out.push(`hint "${el.placeholder}" is ${over}px longer than its field`);
  });
  const wide = document.documentElement.scrollWidth - innerWidth;
  if (wide > 1) out.push(`the page scrolls sideways by ${wide}px`);
  return out;
}

(async () => {
  const b = await launch();
  const errs = [];
  const open = async (width) => {
    const ctx = await b.newContext({ viewport: { width, height: 760 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    const p = await ctx.newPage();
    p.on('pageerror', (e) => VT.test(e.message) || errs.push(p.url() + ': ' + e.message));
    const go = async (f) => {
      await p.goto(BASE + f);
      await p.waitForTimeout(450);
    };
    return { ctx, p, go };
  };

  // 1. every page at 340 and 320 wide
  for (const width of [340, 320]) {
    const { ctx, p, go } = await open(width);
    for (const f of PAGES) {
      await go(f);
      const found = await p.evaluate(survey);
      ok(!found.length, `${width}px: ${f}: ${found.slice(0, 4).join('; ')}`);
    }
    await ctx.close();
  }

  // 2. what those pages do on a phone
  const { ctx, p, go } = await open(360);
  await go('tables-data.html');
  const dt = await p.evaluate(() => {
    const box = document.querySelector('.dt-scroll');
    const acts = document.querySelector('.dt-acts');
    const icons = [...acts.querySelectorAll(':scope > .dt-cols > .btn, :scope > .dt-exp > .btn, :scope > .dt-csv')].map((x) =>
      x.getBoundingClientRect(),
    );
    return {
      more: box.getAttribute('data-more'),
      sh: box.hasAttribute('data-sh'),
      endFade: getComputedStyle(box, '::after').opacity,
      startFade: getComputedStyle(box, '::before').opacity,
      together: icons.length >= 2 && icons.every((r) => Math.abs(r.top - icons[0].top) < 2),
      square: icons.every((r) => Math.abs(r.width - 36) < 1),
    };
  });
  ok(
    dt.sh && dt.more === 'end' && dt.endFade === '1' && dt.startFade === '0',
    `a data table that scrolls sideways fades at its end only (${dt.more})`,
  );
  ok(dt.together && dt.square, "the table bar's Columns and Export are icons on one line");
  await p.evaluate(() => document.querySelector('.dt-scroll').scrollBy({ left: 10000 }));
  await p.waitForTimeout(300);
  const end = await p.evaluate(() => document.querySelector('.dt-scroll').getAttribute('data-more'));
  ok(end === 'start', `scrolled to its end, the table fades at its start only (${end})`);

  await go('orders.html');
  const tipBefore = await p.locator('.tooltip').count();
  await p.tap('[data-view="board"]');
  await p.waitForTimeout(500);
  ok((await p.locator('.tooltip.show').count()) === tipBefore, 'a tap on an icon button shows no tooltip');
  const board = await p.evaluate(() => {
    const el = document.querySelector('.od-board');
    const cols = [...el.children];
    const w = cols[0].getBoundingClientRect().width;
    return { ratio: w / el.clientWidth, snap: getComputedStyle(el).scrollSnapType, align: getComputedStyle(cols[0]).scrollSnapAlign };
  });
  ok(board.ratio > 0.8 && board.ratio < 1, `the orders board shows one column per screen (${board.ratio.toFixed(2)})`);
  ok(/x mandatory/.test(board.snap) && board.align === 'start', 'a swipe on the orders board stops at a column');
  await p.tap('[data-view="table"]');
  await p.waitForTimeout(300);
  const row = '#odChips';
  const last = await p.evaluate((s) => {
    const r = document.querySelector(s);
    return { more: r.getAttribute('data-more'), n: r.children.length };
  }, row);
  ok(last.more === 'end', `a row of chips that scrolls fades at its end (${last.more})`);
  await p
    .locator(`${row} > .app-chip`)
    .nth(last.n - 1)
    .tap();
  await p.waitForTimeout(700);
  const clear = await p.evaluate((s) => {
    const r = document.querySelector(s);
    const on = r.querySelector('[aria-pressed="true"]').getBoundingClientRect();
    const b = r.getBoundingClientRect();
    const more = r.getAttribute('data-more') || '';
    const clearEnd = !/end/.test(more) || on.right <= b.right - 20; // at the row's end there is no fade
    const clearStart = !/start/.test(more) || on.left >= b.left + 20;
    return on.left >= b.left - 1 && on.right <= b.right + 1 && clearEnd && clearStart;
  }, row);
  ok(clear, 'a picked chip comes clear of the fade');

  await go('products.html');
  const was = await p.evaluate(() => {
    const w = document.querySelector('.dt-t td .was');
    const n = w?.parentElement.querySelector('.num');
    return w && n ? w.getBoundingClientRect().top >= n.getBoundingClientRect().bottom - 2 : false;
  });
  ok(was, 'products: the old price sits under the new one');

  await go('users.html');
  await p.tap('[data-view="cards"]');
  await p.waitForTimeout(500);
  const cards = await p.evaluate(() => {
    const c = [...document.querySelectorAll('.us-card')].slice(0, 2).map((x) => x.getBoundingClientRect());
    return c.length === 2 && Math.abs(c[0].top - c[1].top) < 2;
  });
  ok(cards, 'users: the team cards sit two to a row');

  await go('tables-basic.html');
  const pin = await p.evaluate(async () => {
    const box = document.querySelector('.t-sticky').closest('[data-sh]');
    box.scrollTo({ left: 37 });
    await new Promise((r) => setTimeout(r, 600));
    const edge = parseFloat(box.style.getPropertyValue('--sh-pin'));
    const b = box.getBoundingClientRect();
    const cells = [...box.querySelectorAll('thead tr > :not(:first-child)')].map((c) => c.getBoundingClientRect().left - b.left);
    return { edge, at: cells.some((x) => Math.abs(x - edge) < 2), left: box.scrollLeft };
  });
  ok(pin.edge > 0 && pin.at, `a table whose first column stays put snaps the next column to its edge (${pin.left})`);
  await ctx.close();

  // 3. right to left: the fade is at the end, which is the left
  {
    const c = await b.newContext({ viewport: { width: 360, height: 760 }, isMobile: true, hasTouch: true, reducedMotion: 'reduce' });
    await c.addInitScript(() =>
      localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: { lang: 'ar', dir: 'rtl' } })),
    );
    const q = await c.newPage();
    await q.goto(BASE + 'tables-data.html');
    await q.waitForTimeout(600);
    const r = await q.evaluate(() => {
      const box = document.querySelector('.dt-scroll');
      const fade = getComputedStyle(box, '::after');
      return { more: box.getAttribute('data-more'), img: fade.backgroundImage, op: fade.opacity };
    });
    ok(r.more === 'end' && r.op === '1' && /to right|90deg/.test(r.img), `Arabic: the table fades at its left end (${r.more})`);
    await c.close();
  }

  ok(!errs.length, `no script errors (${[...new Set(errs)].slice(0, 3).join(' | ')})`);
  await b.close();
  console.log(`${pass} pass, ${fail} fail`);
  process.exit(fail ? 1 : 0);
})();
