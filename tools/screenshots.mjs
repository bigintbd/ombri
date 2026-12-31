/**
 * Ombri README screenshots: takes the pictures the README shows, from the built template, so they always match
 * what ships. Each picture is the first screen of a page in a given scheme (and language), with motion off and the
 * sample clock fixed, saved as WebP in .github/screenshots/. Two pictures are put together from several: the hero
 * (Slate and Dark split on a diagonal) and the phones (three phone screens side by side).
 *
 *   node tools/screenshots.mjs              take every picture
 *   --only=name,name    only the pictures named (the file names without .webp)
 *   --out=<folder>      where the pictures go (default .github/screenshots/)
 *   --quality=N         WebP quality from 0 to 1 (default 0.86)
 *
 * Needs Playwright, found in ./node_modules or OMBRI_NODE_MODULES; OMBRI_CHROMIUM and OMBRI_CHROMIUM_ARGS as in
 * tools/responsive.mjs. Run `npm run build` first.
 */
import { writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, arg, playwright, serve, launch } from './lib/harness.mjs';

const DIST = join(ROOT, 'dist');
const OUT = arg('out', join(ROOT, '.github', 'screenshots'));
const QUALITY = Number(arg('quality', 0.86));
const ONLY = arg('only', '').split(',').filter(Boolean);

// One entry per picture: the page, the settings it is taken in, the window size and anything to open first.
const DESKTOP = [1440, 900];
const SHOTS = [
  { name: 'dashboard-ecommerce', page: 'index.html', scheme: 'slate' },
  { name: 'dashboard-analytics', page: 'analytics.html', scheme: 'white' },
  { name: 'dashboard-crm', page: 'crm.html', scheme: 'warm' },
  { name: 'dashboard-projects', page: 'dashboard-projects.html', scheme: 'dark' },
  { name: 'dashboard-finance', page: 'dashboard-finance.html', scheme: 'crimson' },
  { name: 'app-products', page: 'products.html', scheme: 'slate' },
  { name: 'app-kanban', page: 'kanban.html', scheme: 'dark' },
  { name: 'app-email', page: 'email.html', scheme: 'white' },
  { name: 'app-calendar', page: 'calendar.html', scheme: 'slate' },
  { name: 'app-chat', page: 'chat.html', scheme: 'warm' },
  { name: 'app-file-manager', page: 'file-manager.html', scheme: 'dark' },
  { name: 'auth-sign-in', page: 'auth-sign-in.html', scheme: 'slate' },
  { name: 'auth-sign-in-card', page: 'auth-sign-in-card.html', scheme: 'dark' },
  { name: 'ui-charts', page: 'charts.html', scheme: 'slate' },
  { name: 'ui-tables', page: 'tables-data.html', scheme: 'white' },
  { name: 'ui-colours', page: 'ui-colours.html', scheme: 'dark' },
  { name: 'ui-widgets', page: 'widgets.html', scheme: 'crimson' },
  { name: 'customizer', page: 'index.html', scheme: 'slate', open: 'customizer' },
  { name: 'rtl-arabic', page: 'index.html', scheme: 'slate', lang: 'ar' },
  { name: 'docs', page: 'docs/index.html', scheme: 'slate' },
];
const HERO = { name: 'ombri-hero', page: 'index.html', schemes: ['slate', 'dark'] };
const PHONES = {
  name: 'phones',
  shots: [
    { page: 'index.html', scheme: 'slate' },
    { page: 'orders.html', scheme: 'dark' },
    { page: 'index.html', scheme: 'slate', lang: 'ar' },
  ],
};
const wanted = (name) => !ONLY.length || ONLY.includes(name);

// Runs in the page: turns PNG pictures into one WebP. 'hero' splits two pictures on a diagonal, 'row' puts
// pictures side by side with rounded corners on a clear background, and a single picture is only converted.
async function compose({ pictures, layout, quality }) {
  const load = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  const imgs = await Promise.all(pictures.map(load));
  let canvas;
  if (layout === 'hero') {
    const [a, b] = imgs;
    canvas = new OffscreenCanvas(a.width, a.height);
    const x = canvas.getContext('2d');
    x.drawImage(a, 0, 0);
    x.save();
    x.beginPath();
    x.moveTo(a.width * 0.62, 0);
    x.lineTo(a.width, 0);
    x.lineTo(a.width, a.height);
    x.lineTo(a.width * 0.38, a.height);
    x.closePath();
    x.clip();
    x.drawImage(b, 0, 0);
    x.restore();
  } else if (layout === 'row') {
    const gap = 48;
    const w = imgs.reduce((s, i) => s + i.width, 0) + gap * (imgs.length - 1);
    canvas = new OffscreenCanvas(w, Math.max(...imgs.map((i) => i.height)));
    const x = canvas.getContext('2d');
    let left = 0;
    for (const img of imgs) {
      x.save();
      x.beginPath();
      x.roundRect(left, 0, img.width, img.height, 56);
      x.clip();
      x.drawImage(img, left, 0);
      x.restore();
      left += img.width + gap;
    }
  } else {
    canvas = new OffscreenCanvas(imgs[0].width, imgs[0].height);
    canvas.getContext('2d').drawImage(imgs[0], 0, 0);
  }
  const blob = await canvas.convertToBlob({ type: 'image/webp', quality });
  const buf = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return btoa(bin);
}

if (!existsSync(join(DIST, 'index.html'))) {
  console.error('No dist/index.html: run `npm run build` first.');
  process.exit(1);
}
mkdirSync(OUT, { recursive: true });
const pw = playwright();
const server = await serve(DIST);
const BASE = `http://127.0.0.1:${server.address().port}/`;
const browser = await launch(pw, 'chromium');

// a fixed clock, so greetings and countdowns read the same every time the pictures are taken
const fixClock = () => {
  const fixed = new Date('2026-12-23T10:00:00').getTime();
  const RealDate = Date;
  class FixedDate extends RealDate {
    constructor(...a) {
      super(...(a.length ? a : [fixed]));
    }
    static now() {
      return fixed;
    }
  }
  window.Date = FixedDate;
};

/** Opens a page in the settings given and returns a PNG of its first screen. */
async function take({ page: file, scheme, lang, open }, [w, h], scale = 1) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: scale, reducedMotion: 'reduce' });
  await ctx.addInitScript(fixClock);
  // the settings go in before the first paint, as a saved choice would
  await ctx.addInitScript((s) => localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: s })), {
    scheme,
    motion: 'reduced',
    ...(lang === 'ar' ? { lang: 'ar', dir: 'rtl' } : {}),
  });
  const page = await ctx.newPage();
  await page.goto(BASE + file);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(700);
  if (open === 'customizer') {
    await page.evaluate(() => window.Ombri.customizer.open());
    await page.waitForTimeout(500);
  }
  const png = await page.screenshot({ caret: 'hide' });
  await ctx.close();
  return `data:image/png;base64,${png.toString('base64')}`;
}

/** Writes one WebP made from the PNGs given. */
async function save(name, pictures, layout) {
  const page = await browser.newPage();
  await page.goto(BASE + 'starter.html');
  const webp = await page.evaluate(compose, { pictures, layout, quality: QUALITY });
  await page.close();
  const file = join(OUT, `${name}.webp`);
  writeFileSync(file, Buffer.from(webp, 'base64'));
  console.log(`${name}.webp  ${(Buffer.byteLength(webp, 'base64') / 1024).toFixed(0)} KB`);
}

if (wanted(HERO.name)) {
  const pics = [];
  for (const scheme of HERO.schemes) pics.push(await take({ page: HERO.page, scheme }, DESKTOP, 2));
  await save(HERO.name, pics, 'hero');
}
for (const shot of SHOTS.filter((s) => wanted(s.name))) await save(shot.name, [await take(shot, DESKTOP)], 'single');
if (wanted(PHONES.name)) {
  const pics = [];
  for (const shot of PHONES.shots) pics.push(await take(shot, [390, 844], 2));
  await save(PHONES.name, pics, 'row');
}

await browser.close();
server.close();
