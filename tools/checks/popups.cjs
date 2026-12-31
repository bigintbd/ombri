// Panels that hang from a control, judged the way a person uses them: every field's panel (date, time and colour
// pickers, suggestion lists, the searchable select, select lists) opens under its field, lined up with its start
// edge, eases in from there and not from a corner of the window, turns up over the field only when there is no room
// under it, and never opens to a side. The chosen item of a list that opens sits in its middle. The sidebar keeps
// its scroll position from page to page with no jump, the top bar's menus are as wide as their rows need, and a
// table that loads more rows shows a spinner while it does.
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
const log = (m) => process.env.OMBRI_VERBOSE && process.stderr.write(`${m}\n`);

const ONLY = (process.env.OMBRI_ONLY_PAGES || '').split(',').filter(Boolean);
const PAGES = fs
  .readdirSync(path.join(ROOT, 'dist'))
  .filter((f) => f.endsWith('.html') && !f.startsWith('email-') && (!ONLY.length || ONLY.includes(f)))
  .sort();

// the kinds of field with a panel of their own, and how each one opens
const KINDS = [
  { kind: 'date', sel: 'input[type="date"]:not([data-picker="native"])', panel: '.dp-pop' },
  { kind: 'time', sel: 'input[type="time"]:not([data-picker="native"])', panel: '.dp-pop' },
  { kind: 'datetime', sel: 'input[type="datetime-local"]:not([data-picker="native"])', panel: '.dp-pop' },
  { kind: 'month', sel: 'input[type="month"]:not([data-picker="native"])', panel: '.dp-pop' },
  { kind: 'week', sel: 'input[type="week"]:not([data-picker="native"])', panel: '.dp-pop' },
  { kind: 'colour', sel: 'input[type="color"]:not([data-picker="native"])', panel: '.cpk-pop' },
  { kind: 'suggest', sel: 'input[list]:not([data-picker="native"]), input[data-suggest-list]', panel: '.sg-pop', keys: true },
  { kind: 'combo', sel: '[data-combo] .combo-in', panel: '.combo.open .combo-list' },
];

(async () => {
  const b = await launch();
  const errs = [];
  // the browser's own notice when a page leaves mid view-transition is not the page's error
  const skipped = (text) => /^Transition was aborted/.test(text);
  const watch = (p, pg) => {
    p.on('pageerror', (e) => skipped(e.message) || errs.push(`${pg}: ${e.message}`));
    p.on('console', (m) => m.type() === 'error' && !skipped(m.text()) && errs.push(`${pg}: ${m.text()}`));
  };

  /* ---------- Every field's panel, on every page: under the field, from the field, never to a side ---------- */
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 } });
  const p = await ctx.newPage();
  // open a field's panel with the field placed at y (its top), then measure the panel through its entrance
  const measure = (k, i, y) =>
    p.evaluate(
      async ({ k, i, y }) => {
        const field = [...document.querySelectorAll(k.sel)].filter(
          (f) => f.offsetParent && !f.disabled && !f.closest('[hidden], .modal, .offcanvas, dialog'),
        )[i];
        if (!field) return null;
        const box = field.closest('[data-tags], .input-group') || field;
        const r0 = box.getBoundingClientRect();
        scrollBy({ top: r0.top - y, behavior: 'instant' });
        // a card slides in as it comes into view: wait till nothing around the field moves and it holds still
        let last = '';
        let still = 0;
        for (let n = 0; n < 120 && still < 4; n++) {
          await new Promise((d) => requestAnimationFrame(d));
          const q = box.getBoundingClientRect();
          const now = `${q.left},${q.top}`;
          const moving = document.getAnimations().some((a) => a.playState === 'running' && a.effect?.target?.contains?.(field));
          still = now === last && !moving ? still + 1 : 0;
          last = now;
        }
        const f = box.getBoundingClientRect();
        if (Math.abs(f.top - y) > 2) return { skip: 'cannot be scrolled there' };
        field.focus();
        if (k.keys) field.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
        else field.click();
        const frames = [];
        const t0 = performance.now();
        while (performance.now() - t0 < 320) {
          await new Promise((d) => requestAnimationFrame(d));
          // frames in which the panel can be seen at all
          const pop = document.querySelector(k.panel);
          if (pop && Number(getComputedStyle(pop).opacity) > 0.05) {
            const r = pop.getBoundingClientRect();
            if (r.width) frames.push([r.left, r.top, r.right, r.bottom]);
          }
        }
        const pop = document.querySelector(k.panel);
        const r = pop && pop.getBoundingClientRect();
        const rtl = getComputedStyle(field).direction === 'rtl';
        // the start edge of the field or of a box it sits in (a tag field, an input group)
        const starts = [field, field.parentElement, box].map((el) =>
          rtl ? el.getBoundingClientRect().right : el.getBoundingClientRect().left,
        );
        // a panel wider than the room at the start edge lines up with the end edge instead
        const ends = [field, field.parentElement, box].map((el) =>
          rtl ? el.getBoundingClientRect().left : el.getBoundingClientRect().right,
        );
        const out = r && {
          field: [f.left, f.top, f.right, f.bottom],
          pop: [r.left, r.top, r.right, r.bottom],
          frames,
          starts,
          ends,
          rtl,
          vw: innerWidth,
        };
        (document.activeElement || document.body).dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
        document.activeElement?.blur();
        document.body.click();
        await new Promise((d) => setTimeout(d, 60));
        return out || { skip: 'no panel' };
      },
      { k, i, y },
    );
  const judge = (m, where, name) => {
    const [fl, ft, fr, fb] = m.field;
    const [pl, pt, pr, pb] = m.pop;
    if (where === 'below')
      ok(
        pt >= fb - 1 && pt - fb <= 20,
        `${name}: opens under its field (field ends at ${Math.round(fb)}, panel starts at ${Math.round(pt)})`,
      );
    else
      ok(
        pb <= ft + 1 && ft - pb <= 20,
        `${name}: with no room under it, opens over its field (field starts at ${Math.round(ft)}, panel ends at ${Math.round(pb)})`,
      );
    // lined up with the start edge, unless the window's edge pushed it in
    const edge = m.rtl ? pr : pl;
    const pushed = m.rtl ? pl <= 13 : pr >= m.vw - 13;
    const endEdge = m.rtl ? pl : pr;
    ok(
      pushed || m.starts.some((s) => Math.abs(s - edge) <= 2) || m.ends.some((s) => Math.abs(s - endEdge) <= 2),
      `${name}: lined up with the field's ${m.rtl ? 'right' : 'left'} edge, or its other edge when there is no room (${Math.round(edge)} vs ${m.starts.map(Math.round)})`,
    );
    ok(pr > fl && pl < fr, `${name}: never beside its field`);
    // the entrance stays where the panel ends up: no flight in from a corner of the window
    const far = m.frames.filter((r) => Math.abs(r[0] - pl) > 6 || Math.abs(r[1] - pt) > 10);
    ok(
      !far.length,
      `${name}: eases in where it ends up (${far.length} of ${m.frames.length} frames away from it, first at ${far[0] && far[0].map(Math.round)}, ends at ${m.pop.map(Math.round)})`,
    );
  };
  let fields = 0;
  for (const pg of PAGES) {
    const kinds = await (async () => {
      await p.goto(BASE + pg);
      await p.waitForTimeout(250);
      return p.evaluate(
        (ks) =>
          ks.map(
            (k) =>
              [...document.querySelectorAll(k.sel)].filter(
                (f) => f.offsetParent && !f.disabled && !f.closest('[hidden], .modal, .offcanvas, dialog'),
              ).length,
          ),
        KINDS,
      );
    })();
    if (!kinds.some(Boolean)) continue;
    watch(p, pg);
    log(`fields ${pg}`);
    for (const [ki, k] of KINDS.entries()) {
      for (let i = 0; i < Math.min(2, kinds[ki]); i++) {
        const name = `${pg} ${k.kind} ${i + 1}`;
        const top = await measure(k, i, 140);
        if (top && !top.skip) {
          judge(top, 'below', name);
          fields++;
        } else if (top?.skip) log(`  ${name}: ${top.skip}`);
        const low = await measure(k, i, 900 - 140);
        if (low && !low.skip) {
          const room = 900 - low.field[3] - 18;
          const tall = low.pop[3] - low.pop[1];
          judge(low, tall > room ? 'above' : 'below', `${name} near the window's foot`);
        }
      }
    }
    p.removeAllListeners('pageerror');
    p.removeAllListeners('console');
  }
  ok(ONLY.length > 0 || fields >= 20, `field panels were measured (${fields})`);

  /* ---------- Select lists: under the field, the chosen option in the middle ---------- */
  const listCase = async (pg, fallback) => {
    const c = await b.newContext({ viewport: { width: 1440, height: fallback ? 900 : 1600 } });
    if (fallback)
      await c.addInitScript(() => {
        // a browser that can't style its own list, as Firefox and Safari: Ombri's list stands in for it
        const own = CSS.supports.bind(CSS);
        CSS.supports = (a, v) => (/base-select/.test(`${a} ${v}`) ? false : own(a, v));
      });
    const q = await c.newPage();
    watch(q, `${pg} select list${fallback ? ' (Ombri list)' : ''}`);
    await q.goto(BASE + pg);
    await q.waitForTimeout(300);
    const sel = await q.$('select.form-select:not([multiple])');
    await sel.evaluate((s) => {
      for (let n = 0; n < 30; n++) s.add(new Option(`Extra choice ${n + 1}`, `x${n}`));
      s.selectedIndex = 24;
      const r = s.getBoundingClientRect();
      scrollBy({ top: r.top - 160, behavior: 'instant' });
    });
    await sel.click();
    await q.waitForTimeout(350);
    const m = await sel.evaluate((s, fb) => {
      const f = s.getBoundingClientRect();
      if (fb) {
        const pop = document.querySelector('.sel-pop');
        if (!pop) return null;
        const r = pop.getBoundingClientRect();
        const o = pop.querySelector('[aria-selected="true"]').getBoundingClientRect();
        return {
          fb: f.bottom,
          top: r.top + pop.clientTop,
          h: pop.clientHeight,
          o: [o.top, o.bottom],
          focus: document.activeElement === pop,
        };
      }
      // Chrome's own list: its rows report where they are drawn
      const o = s.options[s.selectedIndex].getBoundingClientRect();
      const first = s.options[0].getBoundingClientRect();
      const last = s.options[s.options.length - 1].getBoundingClientRect();
      const top = f.bottom + 6;
      const h = Math.min(360, last.bottom - first.top + 12);
      return { fb: f.bottom, top, h, o: [o.top, o.bottom], open: s.matches(':open') };
    }, fallback);
    const name = `${pg} select list${fallback ? ' (Ombri list, for Firefox and Safari)' : ' (the browser’s own, styled)'}`;
    ok(m, `${name}: opens`);
    if (m) {
      ok(m.top >= m.fb - 1 && m.top - m.fb <= 16, `${name}: opens under the field`);
      const mid = m.top + m.h / 2;
      const oc = (m.o[0] + m.o[1]) / 2;
      ok(Math.abs(mid - oc) <= 24, `${name}: the chosen option sits in the middle of the list (${Math.round(oc)} vs ${Math.round(mid)})`);
    }
    if (fallback && m) {
      ok(m.focus, `${name}: the keys reach the list`);
      await q.keyboard.press('ArrowDown');
      await q.keyboard.press('Enter');
      await q.waitForTimeout(100);
      const after = await sel.evaluate((s) => ({
        v: s.selectedIndex,
        gone: !document.querySelector('.sel-pop'),
        back: document.activeElement === s,
      }));
      ok(
        after.v === 25 && after.gone && after.back,
        `${name}: Down then Enter picks the next option and goes back to the field (${JSON.stringify(after)})`,
      );
      // with no room under the field it opens over it
      // the window cut short just under the field
      const fb = await sel.evaluate((s) => s.getBoundingClientRect().bottom);
      await q.setViewportSize({ width: 1440, height: Math.max(600, Math.round(fb + 40)) });
      await sel.evaluate((s) => scrollBy({ top: s.getBoundingClientRect().bottom - (innerHeight - 40), behavior: 'instant' }));
      await q.waitForTimeout(100);
      await sel.click();
      await q.waitForTimeout(300);
      const up = await sel.evaluate((s) => {
        const pop = document.querySelector('.sel-pop');
        return pop && { ft: s.getBoundingClientRect().top, pb: pop.getBoundingClientRect().bottom };
      });
      ok(up && up.pb <= up.ft + 1, `${name}: with no room under the field, opens over it`);
      await q.keyboard.press('Escape');
      ok(
        await sel.evaluate((s) => !document.querySelector('.sel-pop') && document.activeElement === s),
        `${name}: Escape closes it and goes back to the field`,
      );
    }
    await c.close();
  };
  await listCase('customer-edit.html', false);
  await listCase('customer-edit.html', true);

  /* ---------- The searchable select: opened again, every choice shows, the picked one in the middle ---------- */
  {
    const q = await ctx.newPage();
    watch(q, 'forms-advanced searchable select');
    await q.goto(BASE + 'forms-advanced.html');
    await q.waitForTimeout(300);
    const input = await q.$('[data-combo] .combo-in >> visible=true');
    await input.evaluate((el) => scrollBy({ top: el.getBoundingClientRect().top - 160, behavior: 'instant' }));
    await input.click();
    const all = await q.$$eval('.combo.open [role="option"]:not([hidden])', (o) => o.length);
    const opts = await q.$$('.combo.open [role="option"]');
    await opts[Math.floor(opts.length / 2)].click();
    await input.click();
    await q.waitForTimeout(150);
    const m = await q.evaluate(() => {
      const list = document.querySelector('.combo.open .combo-list');
      const picked = list.querySelector('[aria-selected="true"]');
      const l = list.getBoundingClientRect();
      const o = picked.getBoundingClientRect();
      // a choice near either end can only go as far as the list scrolls
      const ends = list.scrollTop <= 0 || list.scrollTop >= list.scrollHeight - list.clientHeight - 1;
      return {
        shown: list.querySelectorAll('[role="option"]:not([hidden])').length,
        mid: l.top + list.clientTop + list.clientHeight / 2,
        oc: (o.top + o.bottom) / 2,
        scrolls: list.scrollHeight > list.clientHeight && !ends,
      };
    });
    ok(m.shown === all, `searchable select: opened again, it shows every choice (${m.shown} of ${all})`);
    ok(
      !m.scrolls || Math.abs(m.mid - m.oc) <= 26,
      `searchable select: the picked choice sits in the middle of the list (${Math.round(m.oc)} vs ${Math.round(m.mid)})`,
    );
    await q.close();
  }

  /* ---------- Time lists: the chosen time in the middle ---------- */
  {
    const q = await ctx.newPage();
    watch(q, 'forms-elements time list');
    await q.goto(BASE + 'forms-elements.html');
    await q.waitForTimeout(300);
    for (const [type, value] of [
      ['time', '15:30'],
      ['datetime-local', '2027-01-12T17:45'],
    ]) {
      const f = await q.$(`input[type="${type}"]`);
      await f.evaluate((el, v) => {
        el.value = v;
        scrollBy({ top: el.getBoundingClientRect().top - 140, behavior: 'instant' });
      }, value);
      await f.click();
      await q.waitForTimeout(300);
      const m = await q.evaluate(() => {
        const l = document.querySelector('.dp-pop .dp-times');
        const s = l.querySelector('.is-sel');
        const lr = l.getBoundingClientRect();
        const sr = s.getBoundingClientRect();
        return { mid: lr.top + l.clientHeight / 2, oc: (sr.top + sr.bottom) / 2 };
      });
      ok(
        Math.abs(m.mid - m.oc) <= 20,
        `${type} picker: the chosen time sits in the middle of its list (${Math.round(m.oc)} vs ${Math.round(m.mid)})`,
      );
      await q.keyboard.press('Escape');
      await q.waitForTimeout(100);
    }
    await q.close();
  }

  /* ---------- The sidebar keeps its scroll position from page to page ---------- */
  for (const [w, h] of [
    [1440, 900],
    [1440, 600],
  ]) {
    const c = await b.newContext({ viewport: { width: w, height: h } });
    const q = await c.newPage();
    watch(q, `sidebar scroll ${h}`);
    await q.goto(BASE + 'index.html');
    await q.waitForTimeout(300);
    // a link low in the menu, reached by scrolling the menu down to it
    const before = await q.evaluate(() => {
      const nav = document.querySelector('.side .nav-scroll');
      const links = [...nav.querySelectorAll('.nl > .ni > a:not([data-soon]):not([aria-current])')];
      const a = links[links.length - 2];
      a.scrollIntoView({ block: 'center' });
      a.dataset.pickMe = '';
      return { top: nav.scrollTop, max: nav.scrollHeight - nav.clientHeight, href: a.getAttribute('href') };
    });
    ok(before.top > 40, `${h}px tall: the menu scrolls down to a link low in it (${Math.round(before.top)})`);
    // the first frame the new page draws already shows the menu where it was left
    await q.addInitScript(() => {
      // every frame from the first one the menu is drawn in
      window.__navFrames = [];
      const look = () => {
        const nav = document.querySelector('.side .nav-scroll');
        if (nav && nav.scrollHeight > nav.clientHeight) window.__navFrames.push(nav.scrollTop);
        if (window.__navFrames.length < 20) requestAnimationFrame(look);
      };
      requestAnimationFrame(look);
    });
    await Promise.all([q.waitForNavigation(), q.click('[data-pick-me]')]);
    await q.waitForTimeout(400);
    const after = await q.evaluate(() => {
      const nav = document.querySelector('.side .nav-scroll');
      const cur = nav.querySelector('.ni > a[aria-current="page"]').getBoundingClientRect();
      const box = nav.getBoundingClientRect();
      return {
        top: nav.scrollTop,
        first: window.__navFrames[0] ?? null,
        page: location.pathname.split('/').pop(),
        seen: cur.top >= box.top - 1 && cur.bottom <= box.bottom + 1,
      };
    });
    ok(after.page === before.href, `${h}px tall: the link opens ${before.href}`);
    ok(
      Math.abs(after.top - before.top) <= 2,
      `${h}px tall: the menu is where it was left, not back at the top (${Math.round(after.top)} vs ${Math.round(before.top)})`,
    );
    ok(
      after.first !== null && Math.abs(after.first - after.top) <= 2,
      `${h}px tall: the menu is there from the first frame, with no jump (${after.first} then ${Math.round(after.top)})`,
    );
    ok(after.seen, `${h}px tall: the page's own item is in sight`);
    await c.close();
    // a page opened straight from its address, with no menu position kept: its own item is brought into sight
    const c2 = await b.newContext({ viewport: { width: w, height: h } });
    const q2 = await c2.newPage();
    await q2.goto(BASE + before.href);
    await q2.waitForTimeout(300);
    ok(
      await q2.evaluate(() => {
        const nav = document.querySelector('.side .nav-scroll');
        const cur = nav.querySelector('.ni > a[aria-current="page"]').getBoundingClientRect();
        const box = nav.getBoundingClientRect();
        return cur.top >= box.top - 1 && cur.bottom <= box.bottom + 1;
      }),
      `${h}px tall: ${before.href} opened from its address shows its own item in the menu`,
    );
    await c2.close();
  }

  /* ---------- The top bar's menus: each as wide as its rows need ---------- */
  {
    const q = await ctx.newPage();
    await q.goto(BASE + 'index.html');
    await q.waitForTimeout(300);
    const widths = {};
    for (const [btn, menu, lo, hi] of [
      ['#langBtn', '#langMenu', 240, 300],
      ['.me-chip', '.pop-me', 280, 330],
      ['#noteBtn', '#noteBtn + .dropdown-menu', 360, 380],
    ]) {
      await q.click(btn);
      await q.waitForTimeout(250);
      const m = await q.evaluate((sel) => {
        const el = document.querySelector(sel);
        const cut = [...el.querySelectorAll('.txt b, .txt small, .pop-title')]
          .filter((t) => t.scrollWidth > t.clientWidth + 1)
          .map((t) => t.textContent.trim());
        return { w: el.getBoundingClientRect().width, cut };
      }, menu);
      widths[btn] = m.w;
      ok(m.w >= lo && m.w <= hi, `${btn}: its menu is ${Math.round(m.w)}px wide, in ${lo}-${hi}`);
      ok(!m.cut.length, `${btn}: no row is cut short (${m.cut.join(', ')})`);
      await q.keyboard.press('Escape');
      await q.mouse.click(700, 880);
      await q.waitForTimeout(150);
    }
    await q.close();
  }

  /* ---------- More rows loading: a spinner beside the words ---------- */
  {
    const q = await ctx.newPage();
    watch(q, 'tables-data infinite');
    await q.goto(BASE + 'tables-data.html');
    await q.waitForTimeout(400);
    const card = await q.$('#h-infinite').then((h) => h.evaluateHandle((x) => x.closest('.card')));
    await card.evaluate((c) => c.scrollIntoView({ block: 'center' }));
    await q.waitForTimeout(300);
    await card.evaluate((c) => {
      const s = c.querySelector('.dt-scroll');
      s.scrollTop = s.scrollHeight;
    });
    const m = await card
      .waitForSelector('.dt-more-wait:not([hidden]) .spinner-border', { timeout: 3000 })
      .then((sp) =>
        sp.evaluate((el) => {
          const r = el.getBoundingClientRect();
          return { w: r.width, anim: getComputedStyle(el).animationName, text: el.parentElement.textContent.trim() };
        }),
      )
      .catch(() => null);
    ok(
      m && m.w >= 12 && m.anim !== 'none' && /25/.test(m.text),
      `infinite table: a turning spinner and "${m && m.text}" show while rows load`,
    );
    await q.close();
  }

  /* ---------- The table page's new name ---------- */
  {
    const q = await ctx.newPage();
    await q.goto(BASE + 'tables-data.html');
    await q.waitForTimeout(200);
    const m = await q.evaluate(() => ({
      h1: document.querySelector('h1').textContent.trim(),
      title: document.title,
      nav: document.querySelector('.side a[aria-current="page"] .lbl').textContent.trim(),
    }));
    ok(
      m.h1 === 'Advance Table' && /^Advance Table/.test(m.title) && m.nav === 'Advance Table',
      `tables-data: called Advance Table in its heading, title and menu (${JSON.stringify(m)})`,
    );
    await q.close();
  }

  ok(!errs.length, `no script errors (${errs.slice(0, 3).join(' | ')})`);
  await b.close();
  console.log(`${pass} pass, ${fail} fail`);
  process.exit(fail ? 1 : 0);
})();
