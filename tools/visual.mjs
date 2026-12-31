/**
 * Ombri visual check: takes a picture of every built page and compares it with the last approved picture,
 * so a change that only looks wrong (a figure split over two lines, a lost shadow, a colour that changed) is caught.
 *
 *   node tools/visual.mjs --update     take the pictures and keep them as the approved set (tests/visual/baseline/)
 *   node tools/visual.mjs              take them again and compare; pages that changed get a diff picture
 *   --dist=<folder>   pages to check (default dist/)       --out=<folder>   where pictures go (default tests/visual/)
 *   --pages=a,b       only the pages given                  --schemes=a,b    schemes (default slate,dark)
 *   --sizes=WxH,WxH   picture sizes (default 1440x900,390x844)
 *   --browser=chromium|firefox|webkit   engine to draw with (default chromium); Firefox and WebKit pictures are kept
 *                     apart, in tests/visual-firefox/ and tests/visual-webkit/, since each engine draws a little differently
 *   --tolerance=N     how far a pixel's colour may move before it counts as changed (0 to 255, default 24)
 *   --limit=N         share of changed pixels that fails a page, in percent (default 0.3)
 *
 * Pictures are of the first screen, with motion turned off and the sample clock fixed, so the same build gives
 * the same picture. The comparison runs in the browser on a canvas, so it needs nothing beyond Playwright.
 * Exit code 1 when any page changed past the limit; read the report, then run --update once the change is wanted.
 *
 * Needs Playwright, found in ./node_modules or OMBRI_NODE_MODULES; OMBRI_CHROMIUM and OMBRI_CHROMIUM_ARGS as in
 * tools/responsive.mjs.
 */
import { readFileSync, readdirSync, writeFileSync, mkdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { ROOT, arg, flag, playwright, serve, launch } from './lib/harness.mjs';

const UPDATE = flag('update');
const BROWSER = arg('browser', 'chromium');
const DIST = arg('dist', join(ROOT, 'dist'));
// each engine draws text and shadows a little differently, so each keeps its own approved set
const OUT = arg('out', join(ROOT, 'tests', BROWSER === 'chromium' ? 'visual' : `visual-${BROWSER}`));
const SCHEMES = arg('schemes', 'slate,dark').split(',');
const SIZES = arg('sizes', '1440x900,390x844')
  .split(',')
  .map((s) => s.split('x').map(Number));
const TOLERANCE = Number(arg('tolerance', 24));
const LIMIT = Number(arg('limit', 0.3));
const ONLY = arg('pages', '').split(',').filter(Boolean);

const pw = playwright();

// Runs in the page: compares two PNGs (data URLs) and returns the share of changed pixels and a diff picture.
async function compare({ a, b, tolerance }) {
  const load = (src) =>
    new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = reject;
      img.src = src;
    });
  const [ia, ib] = await Promise.all([load(a), load(b)]);
  if (ia.width !== ib.width || ia.height !== ib.height) return { share: 100, diff: '', note: 'size changed' };
  const w = ia.width;
  const h = ia.height;
  const pixels = (img) => {
    const c = new OffscreenCanvas(w, h);
    const x = c.getContext('2d');
    x.drawImage(img, 0, 0);
    return x.getImageData(0, 0, w, h);
  };
  const pa = pixels(ia);
  const pb = pixels(ib).data;
  const out = new ImageData(w, h);
  let changed = 0;
  for (let i = 0; i < pa.data.length; i += 4) {
    const d = Math.max(Math.abs(pa.data[i] - pb[i]), Math.abs(pa.data[i + 1] - pb[i + 1]), Math.abs(pa.data[i + 2] - pb[i + 2]));
    const grey = (pb[i] + pb[i + 1] + pb[i + 2]) / 3;
    if (d > tolerance) {
      changed += 1;
      out.data.set([230, 30, 60, 255], i);
    } else out.data.set([grey, grey, grey, 70], i);
  }
  const c = new OffscreenCanvas(w, h);
  c.getContext('2d').putImageData(out, 0, 0);
  const blob = await c.convertToBlob({ type: 'image/png' });
  const buf = new Uint8Array(await blob.arrayBuffer());
  let bin = '';
  for (let i = 0; i < buf.length; i += 0x8000) bin += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return { share: (changed / (w * h)) * 100, diff: btoa(bin) };
}

const pages = readdirSync(DIST)
  .filter((f) => f.endsWith('.html'))
  .filter((f) => !ONLY.length || ONLY.includes(f))
  .sort();
const base = join(OUT, 'baseline');
const now = join(OUT, 'current');
const diffs = join(OUT, 'diff');
for (const d of [base, now, diffs]) mkdirSync(d, { recursive: true });

const server = await serve(DIST);
const BASE = `http://127.0.0.1:${server.address().port}/`;
const browser = await launch(pw, BROWSER);
const results = [];

for (const [w, h] of SIZES) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, reducedMotion: 'reduce' });
  // a fixed clock, so clocks, greetings and countdowns draw the same every time
  await ctx.addInitScript(() => {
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
  });
  for (const file of pages) {
    const page = await ctx.newPage();
    await page.goto(BASE + file);
    await page.waitForTimeout(400);
    for (const scheme of SCHEMES) {
      await page.evaluate((s) => window.Ombri.settings.set({ scheme: s, motion: 'reduced' }), scheme);
      await page.waitForTimeout(250);
      await page.evaluate(() => scrollTo(0, 0));
      const name = `${file.replace('.html', '')}-${scheme}-${w}x${h}.png`;
      const shot = await page.screenshot({ path: join(UPDATE ? base : now, name), caret: 'hide' });
      if (UPDATE) continue;
      if (!existsSync(join(base, name))) {
        results.push({ name, share: null, note: 'no approved picture yet' });
        continue;
      }
      const url = (buf) => `data:image/png;base64,${buf.toString('base64')}`;
      const r = await page.evaluate(compare, { a: url(readFileSync(join(base, name))), b: url(shot), tolerance: TOLERANCE });
      if (r.share > LIMIT && r.diff) writeFileSync(join(diffs, name), Buffer.from(r.diff, 'base64'));
      results.push({ name, share: r.share, note: r.note || '' });
    }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
server.close();

if (UPDATE) {
  console.log(`Approved ${pages.length * SCHEMES.length * SIZES.length} pictures in ${base}`);
} else {
  const failed = results.filter((r) => r.share === null || r.share > LIMIT);
  const lines = [
    '# Ombri visual check',
    '',
    `${results.length} pictures compared with the approved set; ${failed.length} changed by more than ${LIMIT}% of their pixels.`,
    '',
    ...failed
      .sort((a, b) => (b.share ?? 101) - (a.share ?? 101))
      .map(
        (r) =>
          `- **${r.name}**: ${r.share === null ? r.note : `${r.share.toFixed(2)}% changed${r.note ? `, ${r.note}` : ''} (diff/${r.name})`}`,
      ),
  ];
  writeFileSync(join(OUT, 'report.md'), `${lines.join('\n')}\n`);
  console.log(lines.slice(2, 3).join(''));
  process.exitCode = failed.length ? 1 : 0;
}
