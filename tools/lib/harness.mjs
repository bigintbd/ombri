/**
 * What the page-checking tools share: command-line options, Playwright, a small static server for dist/,
 * and one way to start Chromium, Firefox or WebKit (Safari's engine).
 *
 * Playwright is found in ./node_modules or in OMBRI_NODE_MODULES. OMBRI_CHROMIUM points at a Chromium binary
 * to use instead of Playwright's own, and OMBRI_CHROMIUM_ARGS adds launch flags for it. Firefox and WebKit
 * come from `npx playwright install firefox webkit`.
 */
import { createRequire } from 'node:module';
import { createServer } from 'node:http';
import { readFileSync, existsSync, statSync } from 'node:fs';
import { join, dirname, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const BROWSERS = ['chromium', 'firefox', 'webkit'];

const NM = process.env.OMBRI_NODE_MODULES || join(ROOT, 'node_modules');
export const require = createRequire(join(NM, 'noop.js'));

/** The value of --name=value on the command line, or def. */
export const arg = (name, def) => {
  const a = process.argv.find((x) => x.startsWith(`--${name}=`));
  return a ? a.slice(name.length + 3) : def;
};

/** True when --name is on the command line. */
export const flag = (name) => process.argv.includes(`--${name}`);

/** Playwright, or playwright-core where only that is installed. */
export function playwright() {
  try {
    return require('playwright');
  } catch {
    return require('playwright-core');
  }
}

const TYPES = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.json': 'application/json',
  '.woff2': 'font/woff2',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.webp': 'image/webp',
  '.txt': 'text/plain',
};

/** Serves a folder on a free local port; resolves to the http server. */
export function serve(dir) {
  const server = createServer((req, res) => {
    const path = normalize(decodeURIComponent(new URL(req.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
    let file = join(dir, path);
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    if (!file.startsWith(dir) || !existsSync(file)) {
      res.writeHead(404).end();
      return;
    }
    res.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream' });
    res.end(readFileSync(file));
  });
  return new Promise((resolve) => server.listen(0, '127.0.0.1', () => resolve(server)));
}

/** Starts one browser engine. Throws with a line saying how to install it when it is missing. */
export async function launch(pw, name) {
  if (!BROWSERS.includes(name)) throw new Error(`Unknown browser "${name}": use ${BROWSERS.join(', ')}`);
  const options = { headless: true };
  if (name === 'chromium' && process.env.OMBRI_CHROMIUM) {
    options.executablePath = process.env.OMBRI_CHROMIUM;
    options.args = (process.env.OMBRI_CHROMIUM_ARGS || '--no-sandbox').split(' ').filter(Boolean);
  }
  try {
    return await pw[name].launch(options);
  } catch (e) {
    const missing = /Executable doesn't exist|browserType\.launch: .*(not found|install)/i.test(e.message);
    if (missing) throw new Error(`${name} is not installed: run \`npx playwright install ${name}\``, { cause: e });
    throw e;
  }
}

/** Context options for a phone in this engine (Firefox has no mobile mode, only touch). */
export function phone(name, width = 390, height = 844) {
  return { viewport: { width, height }, hasTouch: true, isMobile: name !== 'firefox', deviceScaleFactor: name === 'firefox' ? 1 : 2 };
}
