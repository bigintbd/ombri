// What a first-time buyer would notice, from the page-by-page review of the built template: in dark mode every
// surface in a hero colour (dashboard hero cards, the lock screen, the sign-in panel, the landing page's closing
// band) is a deep shade, not the full colour; the sign-in panels share one colour per scheme; on a phone the stat
// strips keep two columns, so a list page's list starts on the first screen, and a data table keeps each cell on
// one line, and any table that scrolls sideways fades at its edge (core/scrollhint.js); typed English keeps its full stop at its
// end in a right-to-left page; the footer sits at the bottom of a short page; the pin map draws coasts and names
// once zoomed in; and each layout page shows something that proves its layout.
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
const VT = /view transition|ViewTransition/i;

// the relative luminance (0 dark to 1 light) of an element's background colour, read through a canvas so any
// colour syntax the browser returns (oklch, color-mix) is turned into sRGB
const lumOf = (sel) => {
  const el = document.querySelector(sel);
  if (!el) return -1;
  const c = document.createElement('canvas').getContext('2d');
  c.fillStyle = getComputedStyle(el).backgroundColor;
  c.fillRect(0, 0, 1, 1);
  const [r, g, b] = c.getImageData(0, 0, 1, 1).data;
  return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
};

(async () => {
  const b = await launch();
  const errs = [];
  const open = async (settings, viewport = { width: 1440, height: 900 }) => {
    const ctx = await b.newContext({ viewport, reducedMotion: 'reduce' });
    await ctx.addInitScript((s) => localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: s })), settings);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => VT.test(e.message) || errs.push(p.url() + ': ' + e.message));
    const go = async (f) => {
      await p.goto(BASE + f);
      await p.waitForTimeout(700);
    };
    return { ctx, p, go };
  };

  // 1. hero surfaces: full colour in light mode, a deep shade in dark mode, in every scheme
  const HEROES = [
    ['index.html', '.hero'],
    ['crm.html', '.hero'],
    ['dashboard-finance.html', '.hero'],
    ['dashboard-projects.html', '.hero'],
    ['analytics.html', '.hero'],
    ['auth-lock.html', '.lock'],
    ['auth-sign-in.html', '.auth-stage'],
    ['landing.html', '.fr-band'],
  ];
  for (const [label, settings] of [
    ['dark', { scheme: 'dark' }],
    ['Crimson at night', { scheme: 'dark', light: 'crimson' }],
  ]) {
    const { ctx, p, go } = await open(settings);
    for (const [f, sel] of HEROES) {
      await go(f);
      const lum = await p.evaluate(lumOf, sel);
      ok(lum >= 0 && lum < 0.2, `${label}: ${f} ${sel} is a deep shade (${lum.toFixed(2)})`);
    }
    await ctx.close();
  }
  {
    const { ctx, p, go } = await open({ scheme: 'slate' });
    for (const [f, sel] of [
      ['index.html', '.hero'],
      ['auth-lock.html', '.lock'],
    ]) {
      await go(f);
      const lum = await p.evaluate(lumOf, sel);
      ok(lum > 0.2, `slate: ${f} ${sel} keeps its full colour (${lum.toFixed(2)})`);
    }

    // 8. every sign-in page with a panel shows the same panel colour
    const colours = new Set();
    for (const n of ['sign-in', 'register', 'register-steps', 'forgot', 'reset', 'two-step', 'verify', 'signed-out']) {
      await go(`auth-${n}.html`);
      colours.add(await p.evaluate(() => getComputedStyle(document.querySelector('.auth-stage')).backgroundColor));
    }
    ok(colours.size === 1, `slate: the eight sign-in panels share one colour (${[...colours].join(' | ')})`);

    // 5. a short page puts its footer at the bottom of the window
    await go('starter.html');
    const gap = await p.evaluate(() => innerHeight - document.querySelector('.main > .foot').getBoundingClientRect().bottom);
    ok(gap >= 0 && gap < 40, `starter.html: the footer sits at the bottom of the window (${Math.round(gap)}px under it)`);

    // 6. the pin map: zoomed in, the fine land is drawn and the coarse dots step aside; names never overlap
    await go('maps.html');
    const map = await p.evaluate(() => {
      const el = document.querySelector('#mpSites');
      const fine = el.querySelector('.vland-fine');
      const tags = [...el.querySelectorAll('.vpn:not([hidden]) .vpn-t:not(.is-off)')].map((t) => t.getBoundingClientRect());
      let overlap = 0;
      tags.forEach((a, i) =>
        tags.slice(i + 1).forEach((c) => {
          if (a.left < c.right && a.right > c.left && a.top < c.bottom && a.bottom > c.top) overlap++;
        }),
      );
      return {
        fine: !!fine && getComputedStyle(fine).display !== 'none' && fine.getAttribute('d').length > 100000,
        coarse: getComputedStyle(el.querySelector('.vlands')).display,
        names: tags.length,
        overlap,
      };
    });
    ok(
      map.fine && map.coarse === 'none',
      `maps.html: zoomed in, the 1-degree land shows in place of the coarse dots (${JSON.stringify(map)})`,
    );
    ok(
      map.names >= 4 && map.overlap === 0,
      `maps.html: at least four place names show and none overlap (${map.names}, ${map.overlap} overlaps)`,
    );
    for (let i = 0; i < 6; i++) await p.click('#mpSites [data-z="out"]');
    await p.waitForTimeout(300);
    ok(
      await p.evaluate(() => getComputedStyle(document.querySelector('#mpSites .vlands')).display !== 'none'),
      'maps.html: the whole world uses the coarse dots again',
    );

    // 7. each layout page leads with what to try and shows content that proves the layout
    const DEMO = {
      sidebar: '#lyOrdersH',
      top: '#lyOrdersH',
      detached: '#lyBoardH',
      rail: '#lyBoardH',
      hover: '#lyBoardH',
      boxed: '#lyOrdersH',
      sticky: '#lyFeedH',
      rtl: '#lyArH',
    };
    for (const [n, sel] of Object.entries(DEMO)) {
      await go(`layout-${n}.html`);
      const r = await p.evaluate(
        (sel) => ({
          tryFirst: document.querySelector('.row.bento > :first-child .ly-try') !== null,
          tip: (document.querySelector('.ly-try p') || {}).textContent || '',
          demo: !!document.querySelector(sel),
          kpis: document.querySelectorAll('.main .kpi').length,
        }),
        sel,
      );
      ok(r.tryFirst && r.tip.length > 40 && !r.tip.includes('{{'), `layout-${n}.html: opens with what to try ("${r.tip.slice(0, 40)}…")`);
      ok(r.demo && r.kpis === 0, `layout-${n}.html: shows its own demo (${sel}) in place of the shared stat cards`);
    }
    await go('layout-sticky.html');
    await p.mouse.wheel(0, 1600);
    await p.waitForTimeout(600);
    ok(
      await p.evaluate(() => scrollY > 800 && Math.abs(document.querySelector('.top').getBoundingClientRect().top) < 2),
      'layout-sticky.html: the page is long enough to scroll, and the top bar stays at the top',
    );
    await go('layout-rtl.html');
    ok(
      await p.evaluate(() => {
        const c = document.querySelector('[aria-labelledby="lyArH"]');
        return c.lang === 'ar' && getComputedStyle(c).direction === 'rtl' && /[\u0600-\u06FF]/.test(c.textContent);
      }),
      'layout-rtl.html: the sample card is Arabic text, marked as Arabic and right to left',
    );
    await ctx.close();
  }

  // 2 and 3. phones: stat strips in two columns, list pages start their list on the first screen, data table
  // cells on one line, and a table that scrolls sideways fades at its edge
  {
    const { ctx, p, go } = await open({ scheme: 'slate' }, { width: 390, height: 844 });
    const lists = [
      'orders.html',
      'products.html',
      'customers.html',
      'invoices.html',
      'users.html',
      'tickets.html',
      'leads.html',
      'contacts.html',
    ];
    for (const f of lists) {
      await go(f);
      const r = await p.evaluate(() => {
        const s = [...document.querySelectorAll('.stats-row')][0];
        const cards = s ? [...s.children].map((c) => c.getBoundingClientRect()) : [];
        return {
          two: cards.length >= 2 && Math.abs(cards[0].top - cards[1].top) < 2,
          stripEnd: s ? s.getBoundingClientRect().bottom + scrollY : 0,
          sideways: document.scrollingElement.scrollWidth > innerWidth + 1,
        };
      });
      ok(r.two, `phone: ${f} stat strip has two columns`);
      ok(r.stripEnd < 844, `phone: ${f} stat strip ends on the first screen (${Math.round(r.stripEnd)}px)`);
      ok(!r.sideways, `phone: ${f} has no sideways scroll`);
    }
    await go('tables-data.html');
    const t = await p.evaluate(() => {
      const who = document.querySelector('.dt-t .dt-who b');
      const line = parseFloat(getComputedStyle(who).lineHeight) || 20;
      const box = document.querySelector('.dt-scroll');
      return {
        lines: Math.round(who.getBoundingClientRect().height / line),
        more: box.getAttribute('data-more'),
        fade: getComputedStyle(box, '::after').opacity,
      };
    });
    ok(t.lines === 1, `phone: tables-data.html keeps a customer's name on one line (${t.lines} lines)`);
    ok(t.more === 'end' && t.fade === '1', `phone: a data table that scrolls sideways fades at its end (${t.more}, ${t.fade})`);
    await go('tables-basic.html');
    ok(
      await p.evaluate(() => document.querySelector('.table-responsive[data-sh]')?.getAttribute('data-more') === 'end'),
      'phone: tables-basic.html tables that scroll sideways fade at their end',
    );
    await ctx.close();
  }

  // 4. right to left: typed English keeps its own direction, so its full stop stays at its end
  {
    const { ctx, p, go } = await open({ lang: 'ar', dir: 'rtl' });
    await go('settings.html');
    const r = await p.evaluate(() => {
      const ta = document.querySelector('textarea');
      return { bidi: getComputedStyle(ta).unicodeBidi, text: ta.value };
    });
    ok(
      r.bidi === 'plaintext' && /\.$/.test(r.text.trim()),
      `Arabic: settings.html text area lays out typed text in its own direction (${r.bidi})`,
    );
    await ctx.close();
  }

  ok(!errs.length, `no script errors (${[...new Set(errs)].slice(0, 3).join(' | ')})`);
  await b.close();
  console.log(`${pass} pass, ${fail} fail`);
  process.exit(fail ? 1 : 0);
})();
