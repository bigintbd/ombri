/**
 * Ombri page checks: clicks through the built pages the way a person would and checks what happens, one check
 * file per area in tools/checks/ (the sidebar, tables, forms, the apps, the docs, accessibility, contrast...).
 *
 *   node tools/checks.mjs                   every check, in Chromium, against dist/ (run `npm run build` first)
 *   --only=sidebar,tables                   only the checks named (file names in tools/checks/, without .cjs)
 *   --skip=contrast,a11y                    every check but these
 *   --browser=firefox|webkit                run them in another engine (`npx playwright install firefox webkit`)
 *   --dist=<folder>                         pages to check (default dist/)
 *   --out=<file>                            report (default reports/checks-<browser>.md)
 *
 * Each check runs in its own process with OMBRI_BASE pointing at a local server for dist/, prints "FAIL ..."
 * lines and ends with "N pass, M fail". OMBRI_PAGES=all makes the accessibility and contrast checks cover
 * every page instead of one of each kind. Exit code 1 when any check fails.
 *
 * Needs Playwright, found in ./node_modules or OMBRI_NODE_MODULES; OMBRI_CHROMIUM and OMBRI_CHROMIUM_ARGS as in
 * tools/responsive.mjs. The accessibility check needs axe-core (a dev dependency).
 */
import { readdirSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { spawn } from 'node:child_process';
import { ROOT, BROWSERS, arg, serve } from './lib/harness.mjs';

const DIST = arg('dist', join(ROOT, 'dist'));
const BROWSER = arg('browser', 'chromium');
const OUT = arg('out', join(ROOT, 'reports', `checks-${BROWSER}.md`));
const ONLY = arg('only', '').split(',').filter(Boolean);
const SKIP = arg('skip', '').split(',').filter(Boolean);
const DIR = join(ROOT, 'tools', 'checks');

if (!BROWSERS.includes(BROWSER)) {
  console.error(`Unknown browser "${BROWSER}": use ${BROWSERS.join(', ')}`);
  process.exit(2);
}

const checks = readdirSync(DIR)
  .filter((f) => f.endsWith('.cjs') && f !== 'lib.cjs')
  .map((f) => f.slice(0, -4))
  .filter((n) => (!ONLY.length || ONLY.includes(n)) && !SKIP.includes(n))
  .sort();

/** Runs one check file; resolves to its counts, its FAIL lines and how long it took */
function run(name, base) {
  return new Promise((resolve) => {
    const started = Date.now();
    const child = spawn(process.execPath, [join(DIR, `${name}.cjs`)], {
      env: { ...process.env, OMBRI_BASE: base, OMBRI_BROWSER: BROWSER },
    });
    let out = '';
    child.stdout.on('data', (d) => (out += d));
    child.stderr.on('data', (d) => (out += d));
    child.on('close', (code) => {
      const m = [...out.matchAll(/(\d+) pass, (\d+) fail/g)].pop();
      const pass = m ? Number(m[1]) : 0;
      const fail = m ? Number(m[2]) : 0;
      const fails = out.split('\n').filter((l) => /^FAIL\b/.test(l));
      // a check that stopped before its summary line failed, whatever it printed
      if (!m) fails.push(`FAIL stopped before it finished (exit ${code}): ${out.trim().split('\n').slice(-3).join(' / ')}`);
      resolve({ name, pass, fail: m ? fail : fail + 1, fails, seconds: Math.round((Date.now() - started) / 1000) });
    });
  });
}

const server = await serve(DIST);
const base = `http://127.0.0.1:${server.address().port}/`;
const results = [];
for (const name of checks) {
  const r = await run(name, base);
  results.push(r);
  console.log(`${r.fail ? 'FAIL' : 'ok  '} ${name.padEnd(16)} ${r.pass} pass, ${r.fail} fail  (${r.seconds}s)`);
  r.fails.slice(0, 20).forEach((l) => console.log(`     ${l}`));
}
server.close();

const failed = results.filter((r) => r.fail);
const total = results.reduce((s, r) => s + r.pass, 0);
const lines = [
  `# Ombri page checks in ${BROWSER}`,
  '',
  `${checks.length} checks, ${total} passing steps, ${failed.length} checks with failures.`,
  '',
  '| Check | Pass | Fail | Seconds |',
  '| --- | ---: | ---: | ---: |',
  ...results.map((r) => `| ${r.name} | ${r.pass} | ${r.fail} | ${r.seconds} |`),
  '',
  ...failed.flatMap((r) => [`## ${r.name}`, '', ...r.fails.map((l) => `- ${l.replace(/^FAIL\s*/, '')}`), '']),
];
mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, `${lines.join('\n')}\n`);
console.log(`\n${checks.length} checks in ${BROWSER}, ${failed.length} with failures. Report: ${OUT}`);
process.exit(failed.length ? 1 : 0);
