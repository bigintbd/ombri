// Strict Content Security Policy: every page and docs page runs under a CSP with no 'unsafe-inline' and no
// 'unsafe-eval' for scripts or styles, and nothing on it is blocked. The policy is the one SECURITY.md suggests
// for a site built from Ombri; the eight email templates are left out, as email clients need inline styles.
const fs = require('node:fs');
const path = require('node:path');
const { launch, BASE } = require('./lib.cjs');

const POLICY = [
  "default-src 'self'",
  "script-src 'self'",
  "style-src 'self'",
  "img-src 'self' data: blob:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join('; ');

let pass = 0,
  fail = 0;
const ok = (c, m) => {
  if (c) pass++;
  else {
    fail++;
    console.log('FAIL', m);
  }
};

(async () => {
  const dist = path.join(__dirname, '..', '..', 'dist');
  const pages = [
    ...fs.readdirSync(dist).filter((f) => f.endsWith('.html')),
    ...fs
      .readdirSync(path.join(dist, 'docs'))
      .filter((f) => f.endsWith('.html'))
      .map((f) => `docs/${f}`),
  ];
  const b = await launch();
  const ctx = await b.newContext({ viewport: { width: 1280, height: 900 } });
  // the policy rides on every page the server sends, as a real site would send it
  await ctx.route('**/*', async (route) => {
    const res = await route.fetch();
    const headers = { ...res.headers() };
    if ((headers['content-type'] || '').includes('text/html')) headers['content-security-policy'] = POLICY;
    await route.fulfill({ response: res, headers });
  });
  await ctx.addInitScript(() => {
    window.__csp = [];
    document.addEventListener('securitypolicyviolation', (e) =>
      window.__csp.push(`${e.violatedDirective} ${e.blockedURI || ''} ${e.sourceFile || ''}:${e.lineNumber || ''}`),
    );
  });
  for (const pg of pages) {
    const p = await ctx.newPage();
    const errs = [];
    p.on('console', (m) => m.type() === 'error' && /Content Security Policy/i.test(m.text()) && errs.push(m.text().slice(0, 200)));
    p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(BASE + pg);
    await p.waitForTimeout(350);
    // open the customizer and a date picker where there is one: both draw at run time
    await p.evaluate(() => {
      window.Ombri?.customizer?.open?.();
      const d = document.querySelector('input[type="date"]');
      if (d) window.Ombri?.picker?.open(d);
    });
    await p.waitForTimeout(150);
    const seen = await p.evaluate(() => window.__csp);
    ok(seen.length === 0 && errs.length === 0, `${pg}: nothing blocked (${[...seen, ...errs].slice(0, 3).join(' | ')})`);
    await p.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  await b.close();
})();
