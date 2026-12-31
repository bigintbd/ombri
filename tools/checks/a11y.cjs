// Accessibility rules (axe-core) over the built pages in every colour scheme, on a desktop and a phone, plus the
// open customizer and command palette. A page in one scheme and size with any rule broken counts as one fail.
// Usage: node tools/checks.mjs --only=a11y        OMBRI_PAGES=a.html,b.html for other pages, or all
const fs = require('node:fs');
const path = require('node:path');
const { launch, BASE, ROOT, resolve } = require('./lib.cjs');

const AXE = fs.readFileSync(path.join(path.dirname(resolve('axe-core')), 'axe.min.js'), 'utf8');
const SCHEMES = ['slate', 'white', 'warm', 'crimson', 'dark'];
const SIZES = [
  [1440, 900],
  [390, 844],
];
// one page of each kind; OMBRI_PAGES=all runs every page
const SOME = [
  'index.html',
  'analytics.html',
  'crm.html',
  'dashboard-finance.html',
  'components.html',
  'forms-elements.html',
  'tables-data.html',
  'kanban.html',
  'settings.html',
  'onboarding.html',
  'auth-sign-in.html',
  'error-404.html',
  'landing.html',
  'checkout.html',
  'tickets.html',
  'maps.html',
  'auth-sign-in-card.html',
  'ui-colours.html',
  'ui-carousel.html',
  'cart.html',
  'user.html',
];
const ALL = fs.readdirSync(path.join(ROOT, 'dist')).filter((f) => f.endsWith('.html'));
const PAGES = process.env.OMBRI_PAGES === 'all' ? ALL : process.env.OMBRI_PAGES ? process.env.OMBRI_PAGES.split(',') : SOME;

async function rules(p) {
  await p.addScriptTag({ content: AXE });
  return p.evaluate(async () => {
    const r = await window.axe.run(document, { resultTypes: ['violations'] });
    return r.violations.map(
      (v) =>
        `${v.id} [${v.impact}] ${v.help}: ${v.nodes
          .map((n) => n.target.join(' '))
          .slice(0, 3)
          .join(', ')}`,
    );
  });
}

(async () => {
  const b = await launch();
  let pass = 0;
  let fail = 0;
  const check = async (p, label) => {
    const found = await rules(p);
    if (found.length) {
      fail++;
      found.forEach((f) => console.log('FAIL', label, f));
    } else pass++;
  };
  for (const page of PAGES)
    for (const scheme of SCHEMES)
      for (const [w, h] of SIZES) {
        const ctx = await b.newContext({ viewport: { width: w, height: h }, reducedMotion: 'reduce' });
        await ctx.addInitScript(
          (s) => localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: { scheme: s } })),
          scheme,
        );
        const p = await ctx.newPage();
        await p.goto(BASE + page);
        await p.waitForTimeout(700);
        const label = `${page} ${scheme} ${w}`;
        await check(p, label);
        if (w === 1440 && page === 'index.html') {
          await p.evaluate(() => window.Ombri.customizer.open());
          await p.waitForTimeout(600);
          await check(p, `${label} customizer open`);
          await p.keyboard.press('Escape');
          await p.waitForTimeout(400);
          await p.evaluate(() => window.Ombri.command.open());
          await p.waitForTimeout(400);
          await check(p, `${label} command palette open`);
        }
        await ctx.close();
      }
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
  process.exit(fail ? 1 : 0);
})();
