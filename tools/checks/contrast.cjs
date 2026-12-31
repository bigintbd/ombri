// Text contrast: every visible piece of text in the page content against what is behind it, in every colour
// scheme (Crimson's dark mode too) and for a few seed colours. Text needs 4.5:1, large or bold text 3:1.
// Each piece of text that falls short in some scheme counts as one fail, listed with its ratio per seed.
// Usage: node tools/checks.mjs --only=contrast     OMBRI_PAGES=a.html,b.html for other pages, or all
//        OMBRI_SEEDS=165,240 for other seed hues
const fs = require('node:fs');
const path = require('node:path');
const { launch, BASE, ROOT } = require('./lib.cjs');

const SCHEMES = ['slate', 'white', 'warm', 'crimson', 'dark', 'crimson-dark'];
const SEEDS = (process.env.OMBRI_SEEDS || '165,290,35').split(',').map(Number);
const SOME = [
  'index.html',
  'analytics.html',
  'crm.html',
  'dashboard-projects.html',
  'dashboard-finance.html',
  'components.html',
  'forms-elements.html',
  'tables-data.html',
  'kanban.html',
  'email.html',
  'settings.html',
  'onboarding.html',
  'widgets.html',
  'charts.html',
  'tickets.html',
  'maps.html',
];
const ALL = fs.readdirSync(path.join(ROOT, 'dist')).filter((f) => f.endsWith('.html'));
const PAGES = process.env.OMBRI_PAGES === 'all' ? ALL : process.env.OMBRI_PAGES ? process.env.OMBRI_PAGES.split(',') : SOME;

// Runs in the page: the text that falls short, as "where "text" ratio < need"
function measure() {
  const cv = document.createElement('canvas');
  cv.width = cv.height = 1;
  const cx = cv.getContext('2d', { willReadFrequently: true });
  const rgba = (v) => {
    cx.clearRect(0, 0, 1, 1);
    cx.fillStyle = '#000';
    cx.fillStyle = v;
    cx.fillRect(0, 0, 1, 1);
    const d = cx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2], d[3] / 255];
  };
  const over = (f, b) => [0, 1, 2].map((i) => f[i] * f[3] + b[i] * (1 - f[3])).concat(1);
  const lum = ([r, g, b]) => {
    const f = (x) => {
      x /= 255;
      return x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4;
    };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const ratio = (a, b) => {
    const A = lum(a);
    const B = lum(b);
    return (Math.max(A, B) + 0.05) / (Math.min(A, B) + 0.05);
  };
  // the colour behind an element: its own and its ancestors' backgrounds, stacked; null where a picture or a
  // gradient that is not the element's own colour sits behind it, since one colour can't stand for it
  const behind = (el) => {
    const stack = [];
    for (let e = el; e; e = e.parentElement) {
      const cs = getComputedStyle(e);
      const c = rgba(cs.backgroundColor);
      if (cs.backgroundImage !== 'none' && c[3] < 1 && !e.matches('.hero, .hero *')) return null;
      if (c[3] > 0) stack.push(c);
      if (c[3] >= 1) break;
    }
    let bg = rgba(getComputedStyle(document.body).backgroundColor);
    for (let i = stack.length - 1; i >= 0; i--) bg = over(stack[i], bg);
    return bg;
  };
  const opacity = (el) => {
    let o = 1;
    for (let e = el; e; e = e.parentElement) o *= +getComputedStyle(e).opacity;
    return o;
  };
  const skip =
    'svg, .tip, .toast-o, [hidden], .cmd, .pop, .dropdown-menu:not(.show), .visually-hidden, :disabled, .disabled, [aria-disabled="true"]';
  const out = [];
  let n = 0;
  const seen = new Set();
  const walker = document.createTreeWalker(document.querySelector('.main') || document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const t = walker.currentNode;
    if (!t.textContent.trim()) continue;
    const el = t.parentElement;
    if (seen.has(el) || el.closest(skip)) continue;
    seen.add(el);
    const cs = getComputedStyle(el);
    if (!el.getBoundingClientRect().width || cs.visibility === 'hidden' || cs.display === 'none') continue;
    const bg = behind(el);
    if (!bg) continue;
    const fg = rgba(cs.color);
    fg[3] *= opacity(el);
    const r = ratio(over(fg, bg), bg);
    const size = parseFloat(cs.fontSize);
    const big = size >= 24 || (+cs.fontWeight >= 700 && size >= 18.66);
    // struck-through finished tasks and decorative labels need 3:1, like large text
    const need = el.closest('.done, [aria-hidden="true"]') || big ? 3 : 4.5;
    n++;
    if (r < need) {
      const name = typeof el.className === 'string' && el.className ? `.${el.className.split(' ')[0]}` : el.tagName.toLowerCase();
      const card = el.closest('.card, .kpi, .head');
      out.push(
        `${name}${card ? ` in .${card.className.split(' ').slice(0, 2).join('.')}` : ''} "${t.textContent.trim().slice(0, 24)}" ${r.toFixed(2)} < ${need}`,
      );
    }
  }
  return { n, out };
}

(async () => {
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
  const p = await ctx.newPage();
  let texts = 0;
  const fails = {};
  for (const page of PAGES)
    for (const scheme of SCHEMES)
      for (const seed of SEEDS) {
        await p.goto(BASE + page);
        await p.evaluate(
          ([scheme, seed]) => {
            const S = window.Ombri.settings;
            if (scheme === 'crimson-dark') {
              S.set('scheme', 'crimson');
              S.set('scheme', 'dark');
            } else S.set('scheme', scheme);
            S.set({ seed, motion: 'reduced' });
          },
          [scheme, seed],
        );
        await p.waitForTimeout(250);
        const r = await p.evaluate(measure);
        texts += r.n;
        for (const f of r.out) {
          const key = `${page} ${scheme}: ${f.replace(/ \d+\.\d+ </, ' <')}`;
          (fails[key] ||= []).push(`${seed}:${f.match(/ (\d+\.\d+) </)[1]}`);
        }
      }
  const keys = Object.keys(fails);
  keys.forEach((k) => console.log('FAIL', k, fails[k].join(' ')));
  console.log(`${texts - keys.length} pass, ${keys.length} fail`);
  await b.close();
  process.exit(keys.length ? 1 : 0);
})();
