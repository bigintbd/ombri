/**
 * What the page checks in this folder share: Playwright, the browser to run in, and the address of the built
 * pages. tools/checks.mjs serves dist/ and runs each check with OMBRI_BASE set; a check can also be run on its
 * own against any server: OMBRI_BASE=http://localhost:8080/ node tools/checks/tables.cjs
 *
 *   OMBRI_BROWSER        chromium (default), firefox or webkit
 *   OMBRI_NODE_MODULES   where Playwright is installed, if not in ./node_modules
 *   OMBRI_CHROMIUM       a Chromium binary to use instead of Playwright's own, with OMBRI_CHROMIUM_ARGS
 *
 * Each check prints its failures as "FAIL ..." lines and ends with a line "N pass, M fail"; tools/checks.mjs
 * reads that line.
 */
const path = require('node:path');

const ROOT = path.join(__dirname, '..', '..');
const NM = process.env.OMBRI_NODE_MODULES || path.join(ROOT, 'node_modules');

function playwright() {
  for (const name of ['playwright', 'playwright-core']) {
    try {
      return require(require.resolve(name, { paths: [NM, ROOT] }));
    } catch {
      /* try the next */
    }
  }
  throw new Error('Playwright is not installed: run `npm install`, then `npx playwright install chromium`');
}

/** The built pages' address, ending in a slash */
const BASE = (process.env.OMBRI_BASE || process.env.BASE || 'http://localhost:8080/').replace(/\/?$/, '/');

/** The browser engine the checks run in */
const BROWSER = process.env.OMBRI_BROWSER || 'chromium';

/** Starts the browser engine (headless) */
async function launch() {
  const pw = playwright();
  const options = { headless: true };
  if (BROWSER === 'chromium' && process.env.OMBRI_CHROMIUM) {
    options.executablePath = process.env.OMBRI_CHROMIUM;
    options.args = (process.env.OMBRI_CHROMIUM_ARGS || '--no-sandbox').split(' ').filter(Boolean);
  }
  return pw[BROWSER].launch(options);
}

/** A module from the project's node_modules (axe-core, for one) */
function resolve(name) {
  return require.resolve(name, { paths: [NM, ROOT] });
}

module.exports = { ROOT, BASE, BROWSER, launch, resolve };
