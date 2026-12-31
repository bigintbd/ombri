/**
 * Ombri responsive sweep: opens every built page at every device size a responsive layout has to handle,
 * in each colour scheme, and checks the layout and every interactive part.
 *
 *   node tools/responsive.mjs                 full sweep of dist/, report in reports/responsive/
 *   node tools/responsive.mjs --quick         a handful of sizes, for a fast check while working
 *   --dist=<folder>   pages to test (default dist/)     --out=<folder>   where the report goes
 *   --browser=chromium|firefox|webkit         (default chromium; the others need `npx playwright install <name>`)
 *   --no-shots        skip the screenshots and contact sheet
 *   --size=WxH        only the sizes given, comma-separated (for example --size=568x320,1280x800)
 *   --pages=a,b       only the pages given, comma-separated (for example --pages=auth-sign-in.html,error-404.html)
 *   --variants=a,b    only these settings, without the default runs: rtl (in Arabic), german, large text
 *   --schemes=a,b     only these colour schemes (slate, white, warm, crimson, dark), all five by default
 *
 * Needs Playwright (`npm i -D playwright && npx playwright install chromium`). Modules are found in ./node_modules
 * or in OMBRI_NODE_MODULES; OMBRI_CHROMIUM points at a Chromium binary to use instead of Playwright's own,
 * and OMBRI_CHROMIUM_ARGS adds launch flags for it.
 *
 * At every size, page and scheme it checks:
 *   - no sideways scroll, and no visible element sticking out past the screen edge
 *   - no text cut off without an ellipsis
 *   - every control can be clicked where it is drawn (nothing in the page sits on top of it)
 *   - on touch screens, controls are at least 24 by 24 px (WCAG 2.2 target size); smaller than 44 is counted
 *   - no text smaller than 11px
 *   - charts stay inside their cards
 *   - short figures (numbers, amounts, percentages) stay on one line
 * and opens: the sidebar (drawer on small screens, icon rail and flyouts on large ones, or each top menu panel), the command palette,
 * messages, notifications, the account menu and the customizer, checking each fits on screen. Pages on the blank
 * layout (sign-in, errors) have only the customizer to open.
 * Right to left (in Arabic), German, large text and 200% browser zoom are swept at a subset of sizes. Exit code 1 when anything fails.
 */
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, arg, playwright, serve, launch } from './lib/harness.mjs';

const QUICK = process.argv.includes('--quick');
const SHOTS = !process.argv.includes('--no-shots');
const DIST = arg('dist', join(ROOT, 'dist'));
const OUT = arg('out', join(ROOT, 'reports', 'responsive'));
const BROWSER = arg('browser', 'chromium');

const pw = playwright();

/* ---------- Sizes ---------- */
// [label, width, height, kind]; kind: phone (touch, mobile), tablet (touch), desktop
const SIZES = [
  ['Small phone', 320, 568, 'phone'],
  ['Android phone', 360, 740, 'phone'],
  ['iPhone SE', 375, 667, 'phone'],
  ['iPhone 14', 390, 844, 'phone'],
  ['Pixel 7', 412, 915, 'phone'],
  ['iPhone Pro Max', 430, 932, 'phone'],
  ['Small phone, landscape', 568, 320, 'phone'],
  ['iPhone SE, landscape', 667, 375, 'phone'],
  ['Android, landscape', 740, 360, 'phone'],
  ['iPhone 14, landscape', 844, 390, 'phone'],
  ['Pixel 7, landscape', 915, 412, 'phone'],
  ['Pro Max, landscape', 932, 430, 'phone'],
  ['Small tablet', 600, 960, 'tablet'],
  ['iPad mini', 768, 1024, 'tablet'],
  ['iPad Air', 820, 1180, 'tablet'],
  ['iPad Pro 11', 834, 1194, 'tablet'],
  ['iPad Pro 12.9', 1024, 1366, 'tablet'],
  ['Small tablet, landscape', 960, 600, 'tablet'],
  ['iPad mini, landscape', 1024, 768, 'tablet'],
  ['iPad Air, landscape', 1180, 820, 'tablet'],
  ['iPad Pro 11, landscape', 1194, 834, 'tablet'],
  ['iPad Pro 12.9, landscape', 1366, 1024, 'tablet'],
  ['Laptop', 1280, 800, 'desktop'],
  ['Laptop HD', 1366, 768, 'desktop'],
  ['Laptop 14"', 1440, 900, 'desktop'],
  ['Laptop 15"', 1536, 864, 'desktop'],
  ['Desktop', 1680, 1050, 'desktop'],
  ['Full HD', 1920, 1080, 'desktop'],
  ['QHD', 2560, 1440, 'desktop'],
  ['Ultrawide', 3440, 1440, 'desktop'],
];
// browser zoom: a 1280px window at 200% lays out as a 640px viewport at twice the pixel density
const ZOOM = [
  ['1280×800 at 200% zoom', 640, 400, 'desktop'],
  ['1440×900 at 200% zoom', 720, 450, 'desktop'],
  ['1920×1080 at 200% zoom', 960, 540, 'desktop'],
];
const QUICK_SIZES = ['Small phone', 'iPhone 14', 'iPhone 14, landscape', 'iPad mini', 'iPad mini, landscape', 'Laptop', 'Full HD'];
const VARIANT_SIZES = ['Small phone', 'iPhone 14', 'iPad mini', 'iPad mini, landscape', 'Laptop'];
// --schemes=slate,dark sweeps only those schemes (all five by default)
const ALL_SCHEMES = ['slate', 'white', 'warm', 'crimson', 'dark'];
const PICKED = arg('schemes', '')
  .split(',')
  .filter((x) => ALL_SCHEMES.includes(x));
const SCHEMES = PICKED.length ? PICKED : ALL_SCHEMES;

/* ---------- Checks that run inside the page ---------- */
// Returns a list of problems for the page as it is drawn now.
function pageChecks({ touch }) {
  const problems = [];
  const W = innerWidth;
  const name = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const cls = typeof el.className === 'string' && el.className.trim() ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}` : '';
    const label = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 30);
    return `${el.tagName.toLowerCase()}${id}${cls}${label ? ` "${label}"` : ''}`;
  };
  // the part of an element that is actually drawn: its box cut by every ancestor that clips
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    let { left, right, top, bottom } = r;
    for (let p = el; p && p !== document.documentElement; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.position === 'fixed') {
        // a fixed layer never scrolls the page: whatever lies past the screen edge is simply not drawn
        left = Math.max(left, 0);
        right = Math.min(right, innerWidth);
        top = Math.max(top, 0);
        bottom = Math.min(bottom, innerHeight);
        break;
      }
      if (p === el) continue;
      if (s.overflowX !== 'visible' || s.overflowY !== 'visible') {
        const c = p.getBoundingClientRect();
        if (s.overflowX !== 'visible') {
          left = Math.max(left, c.left);
          right = Math.min(right, c.right);
        }
        if (s.overflowY !== 'visible') {
          top = Math.max(top, c.top);
          bottom = Math.min(bottom, c.bottom);
        }
      }
    }
    return { left, right, top, bottom, width: right - left, height: bottom - top };
  };
  const shown = (el) => {
    if (el.closest('[hidden], dialog:not([open]), .visually-hidden, .svg-defs, [aria-hidden="true"] svg')) return false;
    const s = getComputedStyle(el);
    if (s.display === 'none' || s.visibility === 'hidden' || Number(s.opacity) === 0) return false;
    const r = el.getBoundingClientRect();
    if (r.width <= 1 || r.height <= 1) return false; // screen-reader-only text
    const v = visible(el);
    return v.width > 1 && v.height > 1;
  };
  // parts that are meant to sit off screen or at the edge until opened
  const parked = (el) => {
    if (el.closest('.cz-tab, .toast-o, .fly:not(.show), .dropdown-menu:not(.show)')) return true;
    const side = el.closest('.side');
    if (side && !document.body.classList.contains('menu-open') && innerWidth < 992) return true;
    return false;
  };

  // 1. sideways scroll
  const sw = document.scrollingElement.scrollWidth;
  if (sw > W + 1) problems.push({ check: 'sideways scroll', detail: `page is ${sw}px wide in a ${W}px window` });

  // 2. elements past the screen edge (reported at the outermost element only)
  const out = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (!shown(el) || parked(el)) continue;
    const v = visible(el);
    if (v.right <= W + 1 && v.left >= -1) continue;
    if (out.some((o) => o.contains(el))) continue;
    out.push(el);
  }
  out.slice(0, 8).forEach((el) => {
    const r = visible(el);
    problems.push({ check: 'past the screen edge', detail: `${name(el)} spans ${Math.round(r.left)} to ${Math.round(r.right)} of ${W}` });
  });

  // 3. text cut off without an ellipsis
  for (const el of document.body.querySelectorAll('*')) {
    if (!shown(el) || parked(el)) continue;
    const own = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (!own) continue;
    const s = getComputedStyle(el);
    if (s.overflowX === 'visible' || s.textOverflow === 'ellipsis') continue;
    if (el.scrollWidth > el.clientWidth + 1)
      problems.push({ check: 'text cut off', detail: `${name(el)}: ${el.scrollWidth}px of text in ${el.clientWidth}px` });
  }

  // 3b. content cut off sideways by a container that hides overflow (not one made to scroll)
  const cutBy = (el) => {
    for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
      const s = getComputedStyle(p);
      if (s.position === 'fixed') return null;
      if (s.overflowX === 'auto' || s.overflowX === 'scroll') return null;
      if (s.overflowX === 'hidden' || s.overflowX === 'clip') return s.textOverflow === 'ellipsis' ? null : p; // an ellipsis shows the cut on purpose
    }
    return null;
  };
  const cut = [];
  for (const el of document.body.querySelectorAll('*')) {
    if (!shown(el) || parked(el) || el.closest('[aria-hidden="true"]')) continue;
    const meaningful =
      [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim()) ||
      el.matches('a[href], button, input, select, textarea, img, svg, canvas');
    if (!meaningful) continue;
    const box = cutBy(el);
    if (!box) continue;
    const r = el.getBoundingClientRect();
    const b = box.getBoundingClientRect();
    if (r.right <= b.right + 1 && r.left >= b.left - 1) continue;
    if (cut.some((o) => o.contains(el))) continue;
    cut.push(el);
    if (cut.length <= 8)
      problems.push({
        check: 'cut off by its container',
        detail: `${name(el)} spans ${Math.round(r.left)} to ${Math.round(r.right)}, ${name(box)} shows ${Math.round(b.left)} to ${Math.round(b.right)}`,
      });
  }

  // 4. controls covered by something else in the page, 5. target size
  const header = document.querySelector('.top');
  const top = header && getComputedStyle(header).position === 'sticky' ? header.getBoundingClientRect().bottom : 0;
  let small = 0;
  const targets = [...document.querySelectorAll('a[href], button, input, select, textarea, [role="tab"], [tabindex="0"]')].filter(
    // a control that takes no pointer events (Bootstrap's .btn-check input) is pressed through its label
    (el) => shown(el) && !parked(el) && !el.closest('label') && getComputedStyle(el).pointerEvents !== 'none',
  );
  const boxes = targets.map((el) => el.getBoundingClientRect());
  const under = (r) => r.width < 24 || r.height < 24;
  const dist = (x, y, r) => Math.hypot(Math.max(r.left - x, 0, x - r.right), Math.max(r.top - y, 0, y - r.bottom));
  // WCAG 2.5.8: an undersized target passes when a 24px circle on its centre touches no other target or circle
  const spaced = (i) => {
    const r = boxes[i];
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    return boxes.every((o, j) => {
      if (j === i || targets[j].contains(targets[i]) || targets[i].contains(targets[j])) return true;
      // a sticky save bar is its own layer that slides over the fields; spacing counts within each layer
      if (!targets[i].closest('.form-bar, .app-bar') !== !targets[j].closest('.form-bar, .app-bar')) return true;
      if (under(o)) return Math.hypot(x - (o.left + o.width / 2), y - (o.top + o.height / 2)) >= 24;
      return dist(x, y, o) >= 12;
    });
  };
  for (const [i, el] of targets.entries()) {
    const r = boxes[i];
    if (touch && under(r) && !el.closest('p') && !spaced(i)) {
      problems.push({
        check: 'touch target under 24px',
        detail: `${name(el)} is ${Math.round(r.width)}×${Math.round(r.height)} and too close to another control`,
      });
    } else if (touch && (r.width < 44 || r.height < 44)) small++;
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    if (x < 0 || x > W || y < top + 2 || y > innerHeight - 2) continue;
    // a control scrolled out of its own scrolling pane (a message list, a board column) is hidden, not covered
    let clipped = false;
    for (let a = el.parentElement; a && a !== document.body; a = a.parentElement) {
      const o = getComputedStyle(a);
      if (/(auto|scroll|hidden)/.test(o.overflowY + o.overflowX)) {
        const pr = a.getBoundingClientRect();
        if (x < pr.left || x > pr.right || y < pr.top || y > pr.bottom) clipped = true;
        break;
      }
    }
    if (clipped) continue;
    const hit = document.elementFromPoint(x, y);
    if (!hit || el.contains(hit) || hit.contains(el)) continue;
    if (getComputedStyle(hit).position === 'fixed' || hit.closest('.cz-tab, .toast-o, .top, .scrim, .form-bar, .app-bar')) continue; // floating layers pass over content by design
    problems.push({ check: 'control covered', detail: `${name(el)} is under ${name(hit)}` });
  }

  // 6. tiny text
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const seen = new Set();
  while (walker.nextNode()) {
    const el = walker.currentNode.parentElement;
    if (!walker.currentNode.textContent.trim() || seen.has(el) || !shown(el) || parked(el) || el.closest('svg')) continue;
    seen.add(el);
    const fs = parseFloat(getComputedStyle(el).fontSize);
    // font-size 0 hides a label on purpose (the icon rail's group names), it is not small text
    if (fs > 0 && fs < 11) problems.push({ check: 'text under 11px', detail: `${name(el)} at ${fs}px` });
  }

  // 7. charts inside their cards
  for (const svg of document.querySelectorAll('.card svg:not(.ico):not(.ico-sm):not([aria-hidden="true"])')) {
    if (!shown(svg)) continue;
    const card = svg.closest('.card').getBoundingClientRect();
    const r = visible(svg);
    if (r.left < card.left - 1 || r.right > card.right + 1)
      problems.push({
        check: 'chart outside its card',
        detail: `${name(svg)} spans ${Math.round(r.left)} to ${Math.round(r.right)}, card ${Math.round(card.left)} to ${Math.round(card.right)}`,
      });
  }
  // 8. a short figure (a number, an amount, a percentage) never breaks over two lines
  const FIGURE = /^[-+−]?[$£€]?\s?[\d.,]+\s?(%|k|m|bn|pt|s)?$/i;
  for (const el of document.querySelectorAll('body *')) {
    if (el.children.length > 4 || el.closest('svg, script, style, .svg-defs') || !shown(el)) continue;
    const text = el.textContent.trim();
    if (text.length > 16 || !FIGURE.test(text.replace(/\s+/g, ''))) continue;
    if ([...el.children].some((c) => c.textContent.trim() === text)) continue; // the figure itself sits lower down
    const range = document.createRange();
    range.selectNodeContents(el);
    // count lines: a box that starts below the bottom of the line so far begins a new line (mixed sizes share a line)
    let lines = 0;
    let bottom = -Infinity;
    for (const r of [...range.getClientRects()].filter((x) => x.width > 0).sort((x, y) => x.top - y.top)) {
      if (r.top >= bottom - 1) lines += 1;
      bottom = r.top >= bottom - 1 ? r.bottom : Math.max(bottom, r.bottom);
    }
    if (lines > 1) problems.push({ check: 'figure broken over lines', detail: `${name(el)} "${text}"` });
  }
  return { problems, small };
}

// Checks that a panel is fully on screen and does not scroll sideways inside.
function panelChecks(selector) {
  const el = document.querySelector(selector);
  if (!el) return [{ check: 'panel missing', detail: selector }];
  const r = el.getBoundingClientRect();
  const p = [];
  if (r.width === 0 || r.height === 0) p.push({ check: 'panel did not open', detail: selector });
  if (r.left < -1 || r.right > innerWidth + 1 || r.top < -1 || r.bottom > innerHeight + 1)
    p.push({
      check: 'panel off screen',
      detail: `${selector} at ${Math.round(r.left)},${Math.round(r.top)} to ${Math.round(r.right)},${Math.round(r.bottom)} in ${innerWidth}×${innerHeight}`,
    });
  // the panel itself must not scroll sideways and nothing in it may be cut off; a box made to scroll (overflow auto) is fine
  for (const box of [el, ...el.querySelectorAll('*')]) {
    const s = getComputedStyle(box);
    const cuts = box === el ? s.overflowX !== 'visible' : ['hidden', 'clip'].includes(s.overflowX);
    if (cuts && s.textOverflow !== 'ellipsis' && box.scrollWidth > box.clientWidth + 1 && box.clientWidth > 1) {
      p.push({
        check: 'panel scrolls sideways',
        detail: `${selector}: ${box.tagName.toLowerCase()}.${String(box.className).split(' ')[0]} ${box.scrollWidth}px in ${box.clientWidth}px`,
      });
      break;
    }
  }
  if (document.scrollingElement.scrollWidth > innerWidth + 1) p.push({ check: 'sideways scroll with panel open', detail: selector });
  return p;
}

/* ---------- Interactions ---------- */
async function openEach(page, w) {
  const problems = [];
  const add = (list, where) => list.forEach((p) => problems.push({ ...p, where }));
  const settle = (ms = 250) => page.waitForTimeout(ms);
  const escape = async () => {
    await page.keyboard.press('Escape');
    await settle(200);
  };

  // pages on the blank layout (sign-in, errors) have no sidebar, top-bar menus or command palette
  const shell = await page.$('.side');
  if (!shell) {
    // nothing to open but the customizer, below
  } else if (w < 992) {
    // sidebar as a drawer
    await page.click('#sbToggle');
    await settle(450);
    add(await page.evaluate(panelChecks, '.side'), 'sidebar drawer');
    const parent = await page.$('.side .nl > .ni > button');
    if (parent) {
      await parent.click();
      await settle(400);
      add(await page.evaluate(panelChecks, '.side'), 'sidebar drawer, branch open');
      await parent.click();
      await settle(300);
    }
    await escape();
    const stillOpen = await page.evaluate(() => document.body.classList.contains('menu-open'));
    if (stillOpen) problems.push({ check: 'drawer did not close', detail: 'Escape left the drawer open', where: 'sidebar drawer' });
  } else if (await page.evaluate(() => document.documentElement.dataset.layout === 'horizontal')) {
    // top menu: each group's panel
    for (const btn of await page.$$('.hnav .hn-b')) {
      await btn.click();
      await settle(300);
      add(await page.evaluate(panelChecks, '.hn-p:not([hidden])'), `top menu, ${(await btn.textContent()).trim()}`);
      await escape();
    }
  } else if (await page.evaluate(() => document.documentElement.dataset.sb === 'hover')) {
    // a rail that opens on hover (a page that keeps it): pointing at it opens the whole sidebar over the page
    await page.hover('.side .nl > .ni > a');
    await settle(450);
    add(await page.evaluate(panelChecks, '.side'), 'sidebar opened on hover');
    // leave by the middle of the top bar: in a right-to-left page the rail is at the right edge
    await page.mouse.move(w / 2, 10);
    await settle(400);
  } else if (await page.evaluate(() => 'sidebar' in JSON.parse(document.documentElement.dataset.fixed || '{}'))) {
    // a page that keeps its own sidebar (the Sidebar layout page) ignores a saved change, so there is no rail to try
  } else {
    // icon rail and its flyout
    await page.evaluate(() => window.Ombri.settings.set('sidebar', 'rail'));
    await settle(500);
    const parent = await page.$('.side .nl > .ni > button');
    if (parent) {
      await parent.hover();
      await settle(400);
      add(await page.evaluate(panelChecks, '.fly.show'), 'rail flyout');
      await page.mouse.move(w / 2, 10);
      await settle(400);
    }
    await page.evaluate(() => window.Ombri.settings.set('sidebar', 'full'));
    await settle(450);
  }

  // the docs' top bar has no messages, notifications or account menu
  const docs = await page.$('.doc-body');
  for (const [btn, where] of shell && !docs
    ? [
        ['#msgBtn', 'messages'],
        ['#noteBtn', 'notifications'],
        ['.me-chip', 'account menu'],
      ]
    : []) {
    const b = await page.$(btn);
    if (!b || !(await b.isVisible())) {
      problems.push({ check: 'control not shown', detail: btn, where });
      continue;
    }
    await b.click();
    await settle(400);
    add(await page.evaluate(panelChecks, '.dropdown-menu.show'), where);
    await escape();
  }

  if (shell) {
    await page.evaluate(() => window.Ombri.command.open());
    await settle(350);
    add(await page.evaluate(panelChecks, 'dialog.cmd[open]'), 'command palette');
    await escape();
  }

  await page.evaluate(() => window.Ombri.customizer.open());
  await settle(450);
  add(await page.evaluate(panelChecks, 'dialog.cz[open]'), 'customizer');
  const tabs = await page.$$('dialog.cz [role="tab"]');
  for (const t of tabs.slice(1)) {
    await t.click();
    await settle(200);
    add(await page.evaluate(panelChecks, 'dialog.cz[open]'), `customizer, ${(await t.textContent()).trim()} tab`);
  }
  await page.evaluate(() => window.Ombri.customizer.close());
  await settle(350);

  // the tab (22 to 36px wide) sits at the middle of the end edge, and covers no card, tile, header control,
  // or (on blank-layout pages) form, message or bar control. Phones have no tab: Customize is in the
  // account menu, or a button in the top bar of blank-layout pages, and that must be there instead.
  if (await page.evaluate(() => getComputedStyle(document.querySelector('.cz-tab')).display === 'none')) {
    const other = await page.evaluate(() =>
      [...document.querySelectorAll('[data-customizer-open]:not(.cz-tab)')].some((b) => b.closest('.dropdown-menu') || b.offsetWidth),
    );
    if (!other)
      problems.push({ check: 'no way to open the customizer', detail: 'tab hidden and no other button', where: 'customizer tab' });
    return problems;
  }
  await page.mouse.move(w / 2, 10);
  await page.evaluate(() => document.activeElement && document.activeElement.blur());
  await settle(450);
  const tab = await page.evaluate(() => {
    const t = document.querySelector('.cz-tab').getBoundingClientRect();
    const rtl = document.documentElement.dir === 'rtl';
    const content =
      '.main .card, .main .kpi, .main .head-acts > *, .auth-box > *, .auth-top > *, .err > *, .blank-bar > *, .lock-main > *, .lock-bar > *';
    const covers = [...document.querySelectorAll(content)].some((e) => {
      const c = e.getBoundingClientRect();
      return c.width && c.right > t.left + 0.5 && c.left < t.right - 0.5 && c.bottom > t.top && c.top < t.bottom;
    });
    return { peek: Math.round(rtl ? t.right : innerWidth - t.left), mid: Math.round(t.top + t.height / 2), h: innerHeight, covers };
  });
  if (tab.peek < 22 || tab.peek > 36 || Math.abs(tab.mid - tab.h / 2) > 2 || tab.covers)
    problems.push({ check: 'customizer tab misplaced', detail: JSON.stringify(tab), where: 'customizer tab' });
  return problems;
}

/* ---------- Run ---------- */
const server = await serve(DIST);
const BASE = `http://127.0.0.1:${server.address().port}/`;
// Every built page, the E-commerce dashboard first
const ONLY_PAGES = arg('pages', '').split(',').filter(Boolean);
const PAGES = readdirSync(DIST)
  .filter((f) => f.endsWith('.html') && (!ONLY_PAGES.length || ONLY_PAGES.includes(f)))
  .sort((a, b) => (a === 'index.html' ? -1 : b === 'index.html' ? 1 : a.localeCompare(b)));
const browser = await launch(pw, BROWSER);
mkdirSync(join(OUT, 'shots'), { recursive: true });

const runs = [];
const ONLY = arg('size', '').split(',').filter(Boolean);
const pick = (list) => (ONLY.length ? list.filter((s) => ONLY.includes(`${s[1]}x${s[2]}`)) : list);
const sizes = pick(QUICK ? SIZES.filter((s) => QUICK_SIZES.includes(s[0])) : [...SIZES, ...ZOOM]);
const plan = [];
// --variants=rtl,german skips the default runs and sweeps only the settings named
const VARIANTS = arg('variants', '').split(',').filter(Boolean);
if (!VARIANTS.length) for (const size of sizes) plan.push({ size, variant: 'default', zoom: ZOOM.includes(size) });
if (!QUICK) {
  for (const size of pick(SIZES.filter((s) => VARIANT_SIZES.includes(s[0]))))
    for (const variant of ['rtl', 'german', 'large text']) if (!VARIANTS.length || VARIANTS.includes(variant)) plan.push({ size, variant });
}

const t0 = Date.now();
for (const { size, variant, zoom } of plan) {
  const [label, w, h, kind] = size;
  const touch = kind !== 'desktop';
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: zoom ? 2 : 1,
    isMobile: BROWSER !== 'firefox' && kind === 'phone',
    hasTouch: touch,
    reducedMotion: 'reduce',
  });
  const init = {
    scheme: 'slate',
    motion: 'reduced',
    // right to left is swept in Arabic, so translated words and the mirrored layout are checked together;
    // German has the longest words of the bundled languages, so it finds labels that no longer fit
    dir: variant === 'rtl' ? 'rtl' : 'ltr',
    lang: { rtl: 'ar', german: 'de' }[variant] || 'en',
    text: variant === 'large text' ? 'large' : 'default',
  };
  await ctx.addInitScript((s) => {
    try {
      localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: s }));
    } catch {
      /* storage off */
    }
  }, init);
  for (const file of PAGES) {
    const page = await ctx.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
    await page.goto(BASE + file);
    await page.waitForTimeout(500);
    for (const scheme of variant === 'default' ? SCHEMES : ['slate']) {
      await page.evaluate((s) => window.Ombri.settings.set('scheme', s), scheme);
      // the pointer rests in the bottom corner away from the sidebar, so a rail that opens on hover stays shut
      // (the sidebar is on the right in a right-to-left page)
      await page.mouse.move(variant === 'rtl' ? 2 : w - 2, h - 2);
      await page.waitForTimeout(150);
      const { problems, small } = await page.evaluate(pageChecks, { touch });
      const opened = await openEach(page, w);
      const all = [
        ...problems.map((p) => ({ ...p, where: 'page' })),
        ...opened,
        ...errors.map((e) => ({ check: 'script error', detail: e, where: 'page' })),
      ];
      let shot = '';
      if (SHOTS && scheme === 'slate') {
        shot = `shots/${file.replace('.html', '')}-${w}x${h}${variant === 'default' ? '' : `-${variant.replace(' ', '-')}`}.png`;
        await page.evaluate(() => scrollTo(0, 0));
        await page.screenshot({ path: join(OUT, shot), fullPage: true });
      }
      runs.push({ page: file, label, w, h, kind, variant, scheme, problems: all, small, shot });
    }
    await page.close();
  }
  await ctx.close();
  const done = runs.length;
  process.stdout.write(`\r${done} runs, ${Math.round((Date.now() - t0) / 1000)}s`);
}
await browser.close();
server.close();
process.stdout.write('\n');

/* ---------- Report ---------- */
const failed = runs.filter((r) => r.problems.length);
const byCheck = {};
for (const r of failed)
  for (const p of r.problems) {
    const key = `${p.check} | ${p.where} | ${p.detail.replace(/\d+(\.\d+)?/g, '#')}`;
    (byCheck[key] ||= { ...p, at: [] }).at.push(`${r.page} ${r.w}×${r.h}${r.variant === 'default' ? '' : ` ${r.variant}`} ${r.scheme}`);
  }
writeFileSync(join(OUT, 'report.json'), JSON.stringify({ browser: BROWSER, runs }, null, 2));
const md = [
  `# Ombri responsive sweep (${BROWSER})`,
  '',
  `${runs.length} runs: ${PAGES.length} pages × ${plan.length} size and setting combinations, schemes ${SCHEMES.join(', ')}. ${failed.length} runs with problems.`,
  '',
  ...Object.values(byCheck).map(
    (p) => `- **${p.check}** (${p.where}): ${p.detail}\n  - ${p.at.length} runs, e.g. ${p.at.slice(0, 4).join('; ')}`,
  ),
].join('\n');
writeFileSync(join(OUT, 'report.md'), md + '\n');
if (SHOTS) {
  const cell = (r) =>
    `<figure><a href="${r.shot}"><img src="${r.shot}" alt="${r.page} at ${r.w} by ${r.h}" loading="lazy"></a><figcaption>${r.label} ${r.w}×${r.h}${r.variant === 'default' ? '' : `, ${r.variant}`}${r.problems.length ? ` <b>${r.problems.length} problems</b>` : ''}</figcaption></figure>`;
  const sections = PAGES.map(
    (f) =>
      `<h2>${f}</h2><div class="grid">${runs
        .filter((r) => r.page === f && r.shot)
        .map(cell)
        .join('')}</div>`,
  );
  writeFileSync(
    join(OUT, 'index.html'),
    `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Ombri responsive sweep</title><link rel="stylesheet" href="sheet.css"></head><body><h1>Ombri responsive sweep</h1><p>${runs.length} runs, ${failed.length} with problems. Details in report.md.</p>${sections.join('')}</body></html>\n`,
  );
  writeFileSync(
    join(OUT, 'sheet.css'),
    'body{font:14px/1.4 system-ui,sans-serif;margin:24px;color:#0f172a}.grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(180px,1fr));gap:16px;align-items:start}figure{margin:0}img{width:100%;height:auto;max-height:360px;object-fit:cover;object-position:top;border:1px solid #dbe2ea;border-radius:8px}figcaption{font-size:12px;margin-top:4px}b{color:#b42318}\n',
  );
}
console.log(
  `${runs.length} runs, ${failed.length} with problems, ${Object.keys(byCheck).length} distinct. Report: ${join(OUT, 'report.md')}`,
);
process.exitCode = failed.length ? 1 : 0;
