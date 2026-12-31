/**
 * Ombri release: everything a published version needs except the parts only the owner can do.
 *
 *   node tools/release.mjs            build, check the package, write releases/ombri-<version>.zip (the built
 *                                     template with the readme and its screenshots),
 *                                     releases/ombri-<version>-site.zip (the demo site alone, for a web server),
 *                                     releases/ombri-<version>-docs.zip (the documentation site alone) and
 *                                     releases/ombri-<version>-source.zip (the repository as it goes on GitHub)
 *   node tools/release.mjs --no-build use dist/ as it is
 *
 * What it checks before writing the zip:
 *   - package.json has the fields npm and the CDNs read (name, version, licence, files, exports, style)
 *   - every file "exports", "style", "sass" and "jsdelivr" point at exists after the build
 *   - every page's stylesheets and scripts exist in dist/ (a page that links a missing file fails the release)
 *   - the version in package.json, the footer and the top of CHANGELOG.md agree
 *
 * What it does not do, because it needs the owner's accounts and choices: create the GitHub repository,
 * run `npm publish`, point a domain at the demo, or name the licence holder. It lists whichever of those
 * package.json and LICENSE still leave open, so the release can't go out half-filled.
 */
import { readFileSync, writeFileSync, readdirSync, statSync, existsSync, mkdirSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { execFileSync } from 'node:child_process';
import { zip } from './lib/zip.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = join(ROOT, 'dist');
const pkg = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const problems = [];
const open = [];

if (!process.argv.includes('--no-build')) execFileSync(process.execPath, [join(ROOT, 'tools', 'build.mjs')], { stdio: 'inherit' });

/* ---------- package.json ---------- */
for (const field of ['name', 'version', 'license', 'files', 'exports', 'style', 'description'])
  if (!pkg[field]) problems.push(`package.json has no "${field}"`);
if (pkg.license !== 'MIT') problems.push(`package.json licence is "${pkg.license}", not MIT`);

const pointed = new Set();
const walkExports = (v) => {
  if (typeof v === 'string') pointed.add(v);
  else if (v && typeof v === 'object') Object.values(v).forEach(walkExports);
};
walkExports(pkg.exports);
for (const f of ['style', 'sass', 'jsdelivr', 'unpkg', 'main']) if (pkg[f]) pointed.add(pkg[f]);
for (const p of pointed) {
  if (p.includes('*')) {
    const dir = join(ROOT, p.slice(0, p.indexOf('*')));
    if (!existsSync(dir)) problems.push(`package.json points at ${p}, but ${relative(ROOT, dir)} does not exist`);
  } else if (!existsSync(join(ROOT, p))) problems.push(`package.json points at ${p}, which the build did not write`);
}

/* ---------- the owner's choices ---------- */
if (pkg.private) open.push('package.json still says "private": true (set it to false once the npm name is chosen)');
if (!pkg.repository) open.push('package.json has no "repository" (the GitHub repository is not created yet)');
if (!pkg.homepage) open.push('package.json has no "homepage" (the demo and docs domain is not chosen yet)');
if (!pkg.author) open.push('package.json has no "author" (the licence holder is not named yet)');
if (/The Ombri authors/.test(readFileSync(join(ROOT, 'LICENSE'), 'utf8')))
  open.push('LICENSE names "The Ombri authors" (replace it with the licence holder, or keep it on purpose)');

/* ---------- every page's own files exist ---------- */
const files = [];
const walk = (dir) =>
  readdirSync(dir).forEach((n) => {
    const p = join(dir, n);
    if (statSync(p).isDirectory()) walk(p);
    else files.push(p);
  });
walk(DIST);
const pages = files.filter((f) => f.endsWith('.html'));
for (const page of pages) {
  // code samples in the docs show markup as text, so their file names are examples, not links
  const html = readFileSync(page, 'utf8').replace(/<pre[\s\S]*?<\/pre>/g, '');
  for (const [, ref] of html.matchAll(/(?:href|src)="([^"#?]+\.(?:css|js|woff2|svg|png|jpg|webp))"/g)) {
    if (/^(https?:)?\/\//.test(ref)) continue;
    if (!existsSync(join(dirname(page), ref))) problems.push(`${relative(DIST, page)} links ${ref}, which is not in dist/`);
  }
}

/* ---------- one version everywhere ---------- */
const footer = readFileSync(join(ROOT, 'src', 'html', 'layout.html'), 'utf8').match(/class="ver">v([\d.]+)/);
const logTop = readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8').match(/^## ([\d.]+)/m);
const short = pkg.version.split('.').slice(0, 2).join('.');
if (!footer || footer[1] !== short) problems.push(`the footer says v${footer?.[1]}, package.json says ${pkg.version}`);
if (!logTop || logTop[1] !== pkg.version)
  problems.push(`CHANGELOG.md starts at ${logTop?.[1] ?? 'no version'}, package.json says ${pkg.version}`);

if (problems.length) {
  console.error('Release stopped:\n' + problems.map((p) => '  - ' + p).join('\n'));
  process.exit(1);
}

/* ---------- the zip: dist/ plus the readme with its screenshots, changelog and licence ---------- */
const top = `ombri-${pkg.version}`;
const entries = [
  ...files.map((f) => ({ name: `${top}/dist/${relative(DIST, f).split('\\').join('/')}`, data: readFileSync(f) })),
  ...['README.md', 'CHANGELOG.md', 'LICENSE'].map((n) => ({ name: `${top}/${n}`, data: readFileSync(join(ROOT, n)) })),
  // the readme's pictures, at the same path the readme links them by
  ...readdirSync(join(ROOT, '.github', 'screenshots')).map((n) => ({
    name: `${top}/.github/screenshots/${n}`,
    data: readFileSync(join(ROOT, '.github', 'screenshots', n)),
  })),
];
mkdirSync(join(ROOT, 'releases'), { recursive: true });
const out = join(ROOT, 'releases', `${top}.zip`);
writeFileSync(out, zip(entries));
const kb = (statSync(out).size / 1024).toFixed(0);
console.log(`releases/${top}.zip: ${entries.length} files, ${kb} KB`);

// the demo site alone, files at the top, to unzip into a web server folder (links are relative, so any sub-folder works)
const site = files.map((f) => ({ name: relative(DIST, f).split('\\').join('/'), data: readFileSync(f) }));
const siteOut = join(ROOT, 'releases', `${top}-site.zip`);
writeFileSync(siteOut, zip(site));
console.log(
  `releases/${top}-site.zip: ${site.length} files, ${(statSync(siteOut).size / 1024).toFixed(0)} KB (unzip into the demo folder)`,
);

// the source as it goes on GitHub: everything but what .gitignore leaves out, in a folder named ombri
/* ---------- the documentation site: the docs pages at the root, links to the template's pages go to the demo ---------- */
// dist/docs/ reads the shared styles, scripts and fonts from one folder up and opens the template's pages from
// there too. On its own site the docs sit at the root next to those files, so "../css/…" becomes "css/…", and a
// link to one of the template's pages ("../orders.html") goes to that page on the live demo instead.
const demo = pkg.homepage || '';
const isPage = (ref) => /^[^/]+\.html(#.*)?$/.test(ref);
const docsSite = [];
for (const f of files) {
  const rel = relative(DIST, f).split('\\').join('/');
  if (rel.startsWith('docs/')) {
    let data = readFileSync(f);
    if (rel.endsWith('.html'))
      data = Buffer.from(
        data
          .toString('utf8')
          .replace(/(href|src)="\.\.\/([^"]*)"/g, (_, attr, ref) => `${attr}="${isPage(ref) && demo ? new URL(ref, demo).href : ref}"`),
      );
    docsSite.push({ name: rel.slice('docs/'.length), data });
  } else if (!(rel.endsWith('.html') && !rel.includes('/'))) docsSite.push({ name: rel, data: readFileSync(f) });
}
const docsOut = join(ROOT, 'releases', `${top}-docs.zip`);
writeFileSync(docsOut, zip(docsSite));
console.log(
  `releases/${top}-docs.zip: ${docsSite.length} files, ${(statSync(docsOut).size / 1024).toFixed(0)} KB (unzip into the documentation folder${pkg.documentation ? `, ${pkg.documentation}` : ''})`,
);

const IGNORE = readFileSync(join(ROOT, '.gitignore'), 'utf8')
  .split('\n')
  .map((l) => l.trim().replace(/\/$/, ''))
  .filter((l) => l && !l.startsWith('#'));
const source = [];
const gather = (dir) =>
  readdirSync(dir).forEach((n) => {
    const p = join(dir, n);
    const rel = relative(ROOT, p).split('\\').join('/');
    if (IGNORE.includes(rel)) return;
    if (statSync(p).isDirectory()) gather(p);
    else source.push({ name: `ombri/${rel}`, data: readFileSync(p) });
  });
gather(ROOT);
const srcOut = join(ROOT, 'releases', `${top}-source.zip`);
writeFileSync(srcOut, zip(source));
console.log(
  `releases/${top}-source.zip: ${source.length} files, ${(statSync(srcOut).size / 1024).toFixed(0)} KB (the repository, to push to GitHub)`,
);
console.log(`CDN once published: https://cdn.jsdelivr.net/npm/${pkg.name}@${pkg.version}/${pkg.style}`);
if (open.length) console.log('\nStill to do before publishing (owner):\n' + open.map((p) => '  - ' + p).join('\n'));
