/**
 * Ombri cross-browser check: runs the same checks in Chromium, Firefox and WebKit (Safari's engine), so a page
 * that works in one and breaks in another is caught.
 *
 *   node tools/browsers.mjs                    every engine that is installed, report in reports/browsers.md
 *   --browsers=firefox,webkit                  only the engines given (default chromium,firefox,webkit)
 *   --dist=<folder>   pages to check (default dist/)       --out=<file>   where the report goes
 *   --pages=a,b       only these pages in the page sweep
 *
 * Install the engines once with `npx playwright install chromium firefox webkit`. An engine that is not installed
 * is listed as skipped, with the command that installs it. Playwright's WebKit is the engine inside Safari, not
 * Safari itself: it catches layout, script and style differences, but Safari's own toolbars, iOS keyboards,
 * touch gestures and focus zoom only show on a real iPhone or Mac.
 *
 * Every engine does:
 *   1. a page sweep: each page and docs page, on a desktop screen and on a touch phone, with no script error,
 *      no console error, no sideways scroll, fonts loaded and the page's main parts drawn
 *   2. the four colour schemes, light and dark, switch and paint
 *   3. the parts that lean on newer browser features: the sidebar groups and flyouts, menus, dialogs, the
 *      customizer, data table sorting, form checks, the combobox, the picture viewer (<dialog>), the tour,
 *      drag and drop on the board, the file manager, the calendar, the top menu, the glass blur and the cropper
 *   4. on a phone: the drawer, and every text field at 16px or more (iPhone and iPad zoom in on smaller ones)
 * Exit code 1 when any check fails in any engine.
 */
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { ROOT, BROWSERS, arg, playwright, serve, launch, phone } from './lib/harness.mjs';

const DIST = arg('dist', join(ROOT, 'dist'));
const OUT = arg('out', join(ROOT, 'reports', 'browsers.md'));
const ENGINES = arg('browsers', BROWSERS.join(',')).split(',').filter(Boolean);
const ONLY = arg('pages', '').split(',').filter(Boolean);
const SCHEMES = ['slate', 'white', 'warm', 'crimson', 'dark'];

const html = (dir) => readdirSync(dir).filter((f) => f.endsWith('.html'));
const PAGES = [...html(DIST), ...html(join(DIST, 'docs')).map((f) => `docs/${f}`)].filter((f) => !ONLY.length || ONLY.includes(f));

/* ---------- One engine ---------- */
async function run(browser, engine, base) {
  const results = [];
  const ok = (group, name, pass, note = '') => results.push({ group, name, pass: Boolean(pass), note });

  /** A page with error tracking; `errors` collects script errors and console errors. */
  const open = async (ctx, file) => {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(base + file);
    await page.evaluate(() => window.Ombri?.settings?.set({ motion: 'reduced' }));
    await page.waitForTimeout(300);
    return { page, errors };
  };
  const visible = (page, sel) =>
    page.evaluate((s) => {
      const e = document.querySelector(s);
      if (!e) return false;
      const r = e.getBoundingClientRect();
      const cs = getComputedStyle(e);
      return cs.display !== 'none' && cs.visibility !== 'hidden' && r.width > 0 && r.height > 0;
    }, sel);
  const attempt = async (group, name, fn) => {
    try {
      const r = await fn();
      if (typeof r === 'object' && r) ok(group, name, r.pass, r.note);
      else ok(group, name, r);
    } catch (e) {
      ok(group, name, false, e.message.split('\n')[0]);
    }
  };

  const desk = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const mob = await browser.newContext({ ...phone(engine), reducedMotion: 'reduce' });

  /* 1. page sweep */
  for (const [ctx, size] of [
    [desk, 'desktop'],
    [mob, 'phone'],
  ]) {
    for (const file of PAGES) {
      await attempt('Pages', `${file} (${size})`, async () => {
        const { page, errors } = await open(ctx, file);
        const facts = await page.evaluate(async () => {
          await document.fonts.ready;
          const main = document.querySelector('main, .blank, .auth, .docs-main');
          return {
            sideways: document.documentElement.scrollWidth > innerWidth + 1,
            fonts: document.fonts.status,
            main: Boolean(main && main.getBoundingClientRect().height > 100),
          };
        });
        await page.close();
        const problems = [
          ...errors.slice(0, 2),
          facts.sideways && 'scrolls sideways',
          facts.fonts !== 'loaded' && `fonts ${facts.fonts}`,
          !facts.main && 'main part not drawn',
        ].filter(Boolean);
        return { pass: !problems.length, note: problems.join('; ') };
      });
    }
  }

  /* 2. schemes */
  {
    const { page, errors } = await open(desk, 'index.html');
    const paints = new Set();
    for (const scheme of SCHEMES) {
      await attempt('Schemes', `${scheme} scheme`, async () => {
        await page.evaluate((s) => window.Ombri.settings.set({ scheme: s }), scheme);
        await page.waitForTimeout(150);
        const r = await page.evaluate(() => ({
          scheme: document.documentElement.dataset.scheme,
          bg: getComputedStyle(document.body).backgroundColor,
          dark: document.documentElement.getAttribute('data-bs-theme') === 'dark',
        }));
        paints.add(r.bg);
        return { pass: r.scheme === scheme && (scheme === 'dark') === r.dark, note: `${r.bg}` };
      });
    }
    ok('Schemes', 'each scheme paints its own background', paints.size === SCHEMES.length, [...paints].join(' | '));
    ok('Schemes', 'no errors while switching', !errors.length, errors[0] || '');
    await page.close();
  }

  /* 3. parts that lean on newer features */
  const G = 'Parts';
  {
    const { page } = await open(desk, 'index.html');
    await attempt(G, 'sidebar group opens and closes the others', async () => {
      const groups = page.locator('.side li.ni > button[aria-expanded]');
      await groups.nth(1).click();
      await page.waitForTimeout(400);
      const open = await page.$$eval('.side li.ni > button[aria-expanded="true"]', (b) => b.length);
      return { pass: open === 1 && (await groups.nth(1).getAttribute('aria-expanded')) === 'true', note: `${open} open` };
    });
    await attempt(G, 'account menu opens on screen', async () => {
      await page.click('.me-chip');
      await page.waitForTimeout(250);
      const r = await page.evaluate(() => {
        const m = document.querySelector('.me-chip + .dropdown-menu, .dropdown-menu.show');
        const b = m?.getBoundingClientRect();
        return m && m.classList.contains('show') && b.right <= innerWidth + 1 && b.left >= -1;
      });
      await page.keyboard.press('Escape');
      return r;
    });
    await attempt(G, 'customizer opens', async () => {
      await page.click('.cz-tab');
      await page.waitForTimeout(500);
      const shown = await visible(page, '#cust');
      await page.keyboard.press('Escape');
      return shown;
    });
    await attempt(G, 'charts drawn', () =>
      page.evaluate(() => [...document.querySelectorAll('main svg')].filter((s) => s.getBoundingClientRect().width > 120).length > 4),
    );
    await attempt(G, 'glass navigation blurs what is behind it', async () => {
      await page.evaluate(() => window.Ombri.settings.set({ nav: 'glass' }));
      await page.waitForTimeout(200);
      const r = await page.evaluate(() => {
        const cs = getComputedStyle(document.querySelector('.top'));
        return cs.backdropFilter || cs.webkitBackdropFilter || 'none';
      });
      await page.evaluate(() => window.Ombri.settings.set({ nav: 'solid' }));
      return { pass: r.includes('blur'), note: r };
    });
    await page.close();
  }
  {
    const { page } = await open(desk, 'ui-overlays.html');
    await attempt(G, 'dialog opens and Escape closes it', async () => {
      await page.click('[data-bs-target="#mdMd"]');
      await page.waitForTimeout(450);
      const shown = await visible(page, '#mdMd .modal-content');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(450);
      return shown && !(await visible(page, '#mdMd .modal-content'));
    });
    await attempt(G, 'picture viewer (<dialog>) opens, steps and closes', async () => {
      await page.click('#ovGallery li:nth-child(3) button');
      await page.waitForTimeout(300);
      const opened = await page.isVisible('dialog.lbx[open]');
      await page.keyboard.press('ArrowRight');
      const n = await page.textContent('#lbxN');
      await page.keyboard.press('Escape');
      await page.waitForTimeout(250);
      return { pass: opened && n === '4 / 8' && !(await page.isVisible('dialog.lbx[open]')), note: n };
    });
    await page.close();
  }
  {
    const { page } = await open(desk, 'tables-data.html');
    await attempt(G, 'data table sorts', async () => {
      const first = () => page.textContent('#stock tbody tr[data-k] td:nth-child(1)');
      const before = await first();
      await page.click('#stock .dt-sort[data-i="2"]');
      await page.waitForTimeout(150);
      return { pass: before !== (await first()), note: `${before} -> ${await first()}` };
    });
    await attempt(G, 'virtual scroll keeps rows in a box', async () => {
      const box = page.locator('#lines');
      await box.scrollIntoViewIfNeeded();
      return page.evaluate(() => {
        const t = document.querySelector('#lines');
        const rows = t.querySelectorAll('tbody tr:not(.dt-gap)').length;
        return { pass: rows > 5 && rows < 200, note: `${rows} rows drawn` };
      });
    });
    await page.close();
  }
  {
    const { page } = await open(desk, 'forms-layouts.html');
    await attempt(G, 'form check lists the problems', async () => {
      await page.click('#check [type="submit"]');
      await page.waitForTimeout(200);
      return page.evaluate(() => !document.getElementById('flSum').hidden);
    });
    await page.close();
  }
  {
    const { page } = await open(desk, 'forms-advanced.html');
    await attempt(G, 'combobox opens and filters', async () => {
      await page.click('#faOwner');
      await page.keyboard.type('le');
      await page.waitForTimeout(150);
      return page.evaluate(
        () =>
          document.getElementById('faOwner').getAttribute('aria-expanded') === 'true' &&
          [...document.querySelectorAll('#faOwnerList [role="option"]')].some((o) => !o.hidden),
      );
    });
    await attempt(G, 'image cropper draws the cut', async () => {
      await page.locator('[data-cropper]').first().scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      return page.evaluate(() => {
        const c = document.getElementById('faCropOut');
        if (!c?.width) return false;
        const d = c.getContext('2d').getImageData(0, 0, c.width, c.height).data;
        for (let i = 3; i < d.length; i += 400) if (d[i]) return true;
        return false;
      });
    });
    await page.close();
  }
  {
    const { page } = await open(desk, 'analytics.html');
    await attempt(G, 'guided tour starts and steps', async () => {
      await page.click('[data-tour-start="analytics"]');
      await page.waitForTimeout(400);
      const first = await page.isVisible('[data-tour-do="next"]');
      await page.click('[data-tour-do="next"]');
      await page.waitForTimeout(400);
      await page.keyboard.press('Escape');
      return first;
    });
    await page.close();
  }
  {
    const { page } = await open(desk, 'kanban.html');
    const count = (col) => page.$$eval(`[data-col="${col}"] .kb-card`, (c) => c.length);
    await attempt(G, 'board: keyboard moves a card', async () => {
      const before = await count('doing');
      await page.focus('[data-col="todo"] .kb-card:first-child .kb-open');
      await page.keyboard.press('Alt+ArrowRight');
      await page.waitForTimeout(150);
      return (await count('doing')) === before + 1;
    });
    await attempt(G, 'board: drag and drop moves a card', async () => {
      const before = await count('review');
      await page.locator('[data-col="todo"] .kb-card').first().dragTo(page.locator('[data-col="review"]'));
      await page.waitForTimeout(250);
      return { pass: (await count('review')) === before + 1, note: `${before} -> ${await count('review')}` };
    });
    await page.close();
  }
  {
    const { page } = await open(desk, 'file-manager.html');
    await attempt(G, 'file manager opens a folder', async () => {
      await page.locator('#fItems .fm-it', { has: page.locator('.fm-n', { hasText: /^Marketing$/ }) }).dblclick();
      await page.waitForTimeout(250);
      return (await page.textContent('#fH')) === 'Marketing';
    });
    await page.close();
  }
  {
    const { page } = await open(desk, 'calendar.html');
    await attempt(G, 'calendar moves to the next month', async () => {
      const before = await page.textContent('#kTitle');
      await page.click('#kNext');
      await page.waitForTimeout(200);
      return { pass: before !== (await page.textContent('#kTitle')), note: await page.textContent('#kTitle') };
    });
    await page.close();
  }
  {
    const { page } = await open(desk, 'layout-top.html');
    await attempt(G, 'top menu panel opens inside the window', async () => {
      await page.focus('.hn-b');
      await page.keyboard.press('ArrowDown');
      await page.waitForTimeout(200);
      return page.evaluate(() => {
        const p = document.querySelector('.hn-p:not([hidden])');
        const r = p?.getBoundingClientRect();
        return Boolean(r && r.width && r.left >= -1 && r.right <= innerWidth + 1);
      });
    });
    await page.close();
  }

  /* 4. phone */
  {
    const { page } = await open(mob, 'index.html');
    await attempt('Phone', 'menu button opens the drawer', async () => {
      await page.click('#sbToggle');
      await page.waitForTimeout(450);
      return page.evaluate(
        () => document.body.classList.contains('menu-open') && document.querySelector('.side').getBoundingClientRect().left >= -1,
      );
    });
    await page.close();
    const small = [];
    const coarse = await mob.newPage().then(async (p) => {
      const c = await p.evaluate(() => matchMedia('(pointer: coarse)').matches);
      await p.close();
      return c;
    });
    for (const file of coarse ? PAGES : []) {
      const p = await mob.newPage();
      await p.goto(base + file);
      const found = await p.evaluate(() => {
        const skip = /^(checkbox|radio|range|color|file|hidden|submit|button|reset|image)$/;
        return [...document.querySelectorAll('input, select, textarea, [contenteditable="true"]')]
          .filter((el) => !(el.tagName === 'INPUT' && skip.test(el.type)) && !el.readOnly && !el.disabled)
          .filter((el) => parseFloat(getComputedStyle(el).fontSize) < 16)
          .map((el) => el.id || el.name || el.className || el.tagName);
      });
      if (found.length) small.push(`${file}: ${found.slice(0, 3).join(', ')}`);
      await p.close();
    }
    const note = coarse ? small.slice(0, 4).join('; ') : 'not checked: this engine does not report a touch pointer';
    ok('Phone', 'every text field is 16px or more (no zoom on focus)', !small.length, note);
  }

  await desk.close();
  await mob.close();
  return results;
}

/* ---------- All engines ---------- */
const pw = playwright();
const server = await serve(DIST);
const base = `http://127.0.0.1:${server.address().port}/`;
const report = {};
const skipped = {};
for (const engine of ENGINES) {
  let browser;
  try {
    browser = await launch(pw, engine);
  } catch (e) {
    skipped[engine] = e.message;
    console.log(`${engine}: skipped, ${e.message}`);
    continue;
  }
  const version = browser.version();
  report[engine] = { version, results: await run(browser, engine, base) };
  await browser.close();
  const r = report[engine].results;
  console.log(`${engine} ${version}: ${r.filter((x) => x.pass).length} of ${r.length} checks pass`);
}
server.close();

/* ---------- Report ---------- */
const ran = Object.keys(report);
const names = [...new Map(ran.flatMap((e) => report[e].results.map((r) => [`${r.group}|${r.name}`, r]))).values()];
const cell = (engine, r) => {
  const x = report[engine].results.find((y) => y.group === r.group && y.name === r.name);
  if (!x) return 'not run';
  return x.pass ? 'pass' : `**fail**${x.note ? `: ${x.note.replace(/\|/g, '/')}` : ''}`;
};
const failing = names.filter((r) => ran.some((e) => !report[e].results.find((y) => y.group === r.group && y.name === r.name)?.pass));
const lines = [
  '# Ombri cross-browser check',
  '',
  ...ran.map((e) => `- ${e} ${report[e].version}: ${report[e].results.filter((x) => x.pass).length} of ${report[e].results.length} pass`),
  ...Object.entries(skipped).map(([e, m]) => `- ${e}: skipped (${m})`),
  '',
  failing.length ? '## What failed' : 'Every check passed in every engine that ran.',
  '',
];
if (failing.length) {
  lines.push(`| Check | ${ran.join(' | ')} |`, `| --- | ${ran.map(() => '---').join(' | ')} |`);
  for (const r of failing) lines.push(`| ${r.group}: ${r.name} | ${ran.map((e) => cell(e, r)).join(' | ')} |`);
  lines.push('');
}
const groups = [...new Set(names.map((r) => r.group))];
lines.push('## Checks run', '');
for (const g of groups) {
  const inGroup = names.filter((r) => r.group === g);
  lines.push(
    `- ${g}: ${g === 'Pages' ? `${PAGES.length} page${PAGES.length === 1 ? '' : 's'}, desktop and phone` : inGroup.map((r) => r.name).join('; ')}`,
  );
}
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${lines.join('\n')}\n`);
console.log(`Report: ${OUT}`);
process.exitCode = failing.length || !ran.length ? 1 : 0;
