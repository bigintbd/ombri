/**
 * Ombri build: HTML pages, Sass, JavaScript bundles, the icon sprite, fonts and Bootstrap, full and slim.
 *
 *   node tools/build.mjs            -> dist/    (the template)
 *   --out=<folder>  write dist/ inside another folder; --clean empties it first
 *
 * Pages: src/html/layout.html + src/html/menu.json + src/html/pages/<page>.html. Each page starts with a JSON
 * front-matter comment: <!--page {"file": "crm.html", "title": "…", "current": "dash-crm", "crumbs": [[text, href]]} -->
 * ("about", if given, is the line that describes the page in the docs' Every page list; else its description)
 * and gets css/pages/<page>.min.css and js/pages/<page>.min.js when those sources exist.
 * "layout": "blank" uses src/html/layout-blank.html instead: no sidebar or top bar, for sign-in and error pages.
 * "fixed": {"layout": "horizontal"} keeps those settings on this page whatever is saved (the layout demo pages).
 * A page or layout can pull in a shared block with <!-- @include name {"key": "value"} -->: it is
 * src/html/partials/name.html, with each {{key}} replaced by its (escaped) value.
 * The sidebar is written into each page as plain HTML from menu.json: the page's own item is marked current
 * and its parent is open, so it is right before any script runs. Items without an href become placeholders.
 *
 * Each page also gets js/ombri-data.min.js when its script draws charts, stat cards or tables, and
 * js/ombri-bs.min.js when its markup or script uses Bootstrap's modals, offcanvas, tabs, toasts, dismissible
 * alerts, toggle buttons, carousels or scrollspy.
 *
 * Bootstrap's CSS comes twice: css/bootstrap.min.css is all of Bootstrap, and css/bootstrap-slim.min.css keeps
 * only the rules whose classes the pages and scripts use (the pages link the slim one). Link the full file
 * instead when you add Bootstrap markup the template doesn't use, or run the build again: the slim file is
 * made from whatever the pages hold.
 *
 * Docs: src/html/layout-docs.html + src/html/docs-menu.json + src/html/docs/<page>.html become dist/docs/. They
 * share the template's CSS and scripts and add css/docs.min.css and js/docs.min.js; a docs page also gets
 * css/docs/<page>.min.css and js/docs/<page>.min.js when src/scss/docs/<page>.scss or src/js/docs/<page>.js
 * exist. tools/docs.mjs turns each example into a live preview with its code beside it.
 *
 * Modules are found in ./node_modules, or in the folder named by OMBRI_NODE_MODULES.
 */
import { createRequire } from 'node:module';
import { readFileSync, writeFileSync, mkdirSync, readdirSync, existsSync, copyFileSync, rmSync } from 'node:fs';
import { inlineCss } from './lib/inline-css.mjs';
import { join, dirname, basename } from 'node:path';
import { fileURLToPath } from 'node:url';
import { docsBody, tocHtml, changelogHtml, galleryHtml } from './docs.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const NM = process.env.OMBRI_NODE_MODULES || join(ROOT, 'node_modules');
const require = createRequire(join(NM, 'noop.js'));
const sass = require('sass');
const esbuild = require('esbuild');
const postcss = require('postcss');
const autoprefixer = require('autoprefixer');
const selectorParser = require('postcss-selector-parser');
const SRC = join(ROOT, 'src');
const PKG = JSON.parse(readFileSync(join(ROOT, 'package.json'), 'utf8'));
const BROWSERS = PKG.browserslist;
// llms.txt links in full to the live demo and the documentation site when package.json names them, so an agent can
// fetch them from anywhere; the documentation site serves the docs pages at its root (see tools/release.mjs)
const site = (path) => (PKG.homepage ? new URL(path, PKG.homepage).href : path);
const docsSite = (page) => (PKG.documentation ? new URL(page, PKG.documentation).href : site(`docs/${page}`));
const CLEAN = process.argv.includes('--clean');
const outArg = process.argv.find((a) => a.startsWith('--out='));
const OUT = outArg ? outArg.slice(6) : ROOT;

const write = (file, text) => {
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, text);
};
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const ico = (name, cls = 'ico') => `<svg class="${cls}" aria-hidden="true"><use href="#i-${name}"/></svg>`;

/* ---------- Sidebar from menu.json ---------- */
// true when the current page sits anywhere under this item, so every parent above it starts open
const holds = (it, current) => (it.children || []).some((k) => k.id === current || holds(k, current));
function item(it, current, depth = 0, i18n = false) {
  const kids = it.children || [];
  // the template's sidebar is translatable: each label names its key, nav.<id> in src/i18n/<code>.json
  const tr = (key) => (i18n ? ` data-i18n="${key}"` : '');
  let extra = '';
  if (it.count) extra += `<span class="cnt">${it.count}</span>`;
  if (it.tag) extra += `<span class="new"${tr(`nav.tag.${it.tag.toLowerCase()}`)}>${esc(it.tag)}</span>`;
  const icon = it.icon && depth === 0 ? ico(it.icon) : '';
  // an item can name its own key ("i18n"), so the two designs of each sign-in page share "Cover" and "Centred"
  const label = `<span class="lbl"${tr(it.i18n || `nav.${it.id}`)}>${esc(it.label)}</span>`;
  if (kids.length) {
    const has = holds(it, current);
    return (
      `<li class="${has ? 'ni open has-cur' : 'ni'}"><button type="button" aria-expanded="${has}">${icon}${label}${extra}` +
      `<svg class="car" aria-hidden="true"><use href="#i-chevron-down"/></svg></button><div class="sub"><ul>${kids.map((k) => item(k, current, depth + 1, i18n)).join('')}</ul></div></li>`
    );
  }
  let attrs = '';
  if (it.id === current) attrs += depth === 0 ? ' class="on" aria-current="page"' : ' class="cur" aria-current="page"';
  const href = it.href || '#';
  if (!it.href) attrs += ' data-soon title="Coming in a later release"';
  return `<li class="ni"><a href="${href}"${attrs}>${icon}${label}${extra}</a></li>`;
}
const slug = (s) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const sidebar = (menu, current, i18n = false) =>
  [
    `    <nav class="nav-scroll" aria-label="Main"${i18n ? ' data-i18n-attr="aria-label:nav.label"' : ''}>`,
    ...menu.groups.flatMap((g) => [
      `      <div class="grp"${i18n ? ` data-i18n="nav.group.${slug(g.label)}"` : ''}>${esc(g.label)}</div>`,
      `      <ul class="nl">${g.items.map((i) => item(i, current, 0, i18n)).join('')}</ul>`,
    ]),
    '    </nav>',
  ].join('\n');
const crumbs = (trail) =>
  `<nav class="crumbs" aria-label="Breadcrumb"><ol>${trail
    .map(([t, h]) => (h ? `<li><a href="${esc(h)}">${esc(t)}</a></li>` : `<li><span aria-current="page">${esc(t)}</span></li>`))
    .join('')}</ol></nav>`;

/* ---------- Shared blocks: <!-- @include name {"key": "value"} --> ---------- */
function includes(text, from) {
  return text.replace(/<!-- @include ([a-z0-9-]+)(?: (\{.*?\}))? -->/g, (all, name, json) => {
    const file = join(SRC, 'html', 'partials', `${name}.html`);
    if (!existsSync(file)) throw new Error(`${from}: no partial named ${name}`);
    const vars = json ? JSON.parse(json) : {};
    const out = readFileSync(file, 'utf8')
      .trimEnd()
      .replace(/\{\{([a-z0-9-]+)\}\}/g, (m, k) => {
        if (!(k in vars)) throw new Error(`${from}: partial ${name} needs a value for ${k}`);
        return esc(vars[k]);
      });
    return includes(out, from); // a partial can pull in others
  });
}

/* ---------- A page's own scripts, after the add-ons it needs ---------- */
// a script with the local modules it pulls in, so a page that opens a modal through apps/files.js counts too
function scriptWithImports(file, seen = new Set()) {
  if (seen.has(file) || !existsSync(file)) return '';
  seen.add(file);
  const js = readFileSync(file, 'utf8');
  const local = [...js.matchAll(/from '(\.{1,2}\/[^']+)'/g)].map((m) => join(dirname(file), m[1]));
  return [js, ...local.map((f) => scriptWithImports(f, seen))].join('\n');
}

// Bootstrap's parts that live in js/ombri-bs.min.js, as they show in markup and in scripts
const BS_MARKUP =
  /data-bs-(?:toggle|dismiss)="(?:modal|offcanvas|tab|pill|list|button|alert|toast)"|data-bs-(?:ride|spy)=|class="(?:[^"]*\s)?(?:modal|offcanvas(?:-[a-z]+)?|carousel|toast)[\s"]/;
const BS_SCRIPT =
  /\b(?:Alert|Button|Carousel|Modal|Offcanvas|ScrollSpy|Tab|Toast)\b[^;]*=\s*window\.bootstrap\b|\bbootstrap\.(?:Alert|Button|Carousel|Modal|Offcanvas|ScrollSpy|Tab|Toast)\b/;
const bootstrapAddOn = (page, js) => BS_MARKUP.test(page) || BS_SCRIPT.test(js);

// dir is the scripts' folder (pages, or docs for the docs site); root is the way back to dist/ from the page
function pageScripts(name, page, { dir = 'pages', root = '' } = {}) {
  const file = join(SRC, 'js', dir, `${name}.js`);
  const own = existsSync(file);
  const js = own ? scriptWithImports(file) : '';
  const api = js.match(/const \{([^}]*)\} = window\.Ombri/)?.[1] || '';
  const data = /\b(viz|stats|table)\b/.test(api) || /Ombri\.(viz|stats|table)\b/.test(js);
  return [
    bootstrapAddOn(page, js) && `<script src="${root}js/ombri-bs.min.js"></script>`,
    data && `<script src="${root}js/ombri-data.min.js"></script>`,
    own && `<script src="${root}js/${dir}/${name}.min.js"></script>`,
  ]
    .filter(Boolean)
    .join('\n');
}

/* ---------- The Bootstrap add-on reuses the internals already in ombri.min.js ---------- */
// Bootstrap's scripts in bootstrap/js/dist ask for their shared parts by relative path; for the add-on those
// come from Ombri.bootstrapParts (components/bootstrap.js), so they are in the page once
const BS_DIST = join(NM, 'bootstrap', 'js', 'dist');
const SHARED = [
  'base-component.js',
  'dom/data.js',
  'dom/event-handler.js',
  'dom/manipulator.js',
  'dom/selector-engine.js',
  'util/config.js',
  'util/index.js',
];
const sharedBootstrap = {
  name: 'ombri-shared-bootstrap',
  setup(b) {
    b.onResolve({ filter: /^\.{1,2}\/.*\.js$/ }, (a) => {
      if (!a.importer.startsWith(BS_DIST)) return undefined;
      const key = join(dirname(a.importer), a.path)
        .slice(BS_DIST.length + 1)
        .split('\\')
        .join('/');
      return SHARED.includes(key) ? { path: key, namespace: 'bs-shared' } : undefined;
    });
    b.onLoad({ filter: /.*/, namespace: 'bs-shared' }, (a) => ({
      contents: `module.exports = window.Ombri.bootstrapParts[${JSON.stringify(a.path)}];`,
      loader: 'js',
    }));
  },
};

// the add-on bundles (ombri-data) use the language of the shared script, not a second copy with its own state
const sharedI18n = {
  name: 'ombri-shared-i18n',
  setup(b) {
    b.onResolve({ filter: /core\/i18n\.js$/ }, () => ({ path: 'i18n', namespace: 'ombri-i18n' }));
    b.onLoad({ filter: /.*/, namespace: 'ombri-i18n' }, () => ({
      contents: ['t', 'num', 'add', 'apply', 'lang', 'languages', 'use']
        .map((f) => `export const ${f} = (...a) => window.Ombri.i18n.${f}(...a);`)
        .join('\n'),
      loader: 'js',
    }));
  },
};

/* ---------- Slim Bootstrap: only the rules whose classes the pages and scripts use ---------- */
// classes that scripts build from a stem and a value, which no page spells out in full
const KEEP_STEMS = ['bs-tooltip-', 'bs-popover-', 'carousel-item-', 'tooltip', 'popover', 'modal-', 'offcanvas-'];
function slimBootstrap(cssText, used) {
  const keepClass = (c) => used.has(c) || KEEP_STEMS.some((stem) => c.startsWith(stem));
  const keepSelector = (sel) => {
    let ok = true;
    selectorParser((root) => {
      root.walkClasses((node) => {
        if (!keepClass(node.value)) ok = false;
      });
    }).processSync(sel);
    return ok;
  };
  const root = postcss.parse(cssText);
  root.walkRules((rule) => {
    if (rule.parent?.type === 'atrule' && /keyframes$/.test(rule.parent.name)) return;
    const kept = rule.selectors.filter(keepSelector);
    if (!kept.length) rule.remove();
    else if (kept.length !== rule.selectors.length) rule.selectors = kept;
  });
  // media and supports blocks left with nothing inside
  root.walkAtRules((at) => {
    if (at.nodes && !at.nodes.length) at.remove();
  });
  return root.toString();
}

// every class a page names, and every word a script holds (class names in scripts are plain strings)
function usedClasses(pages, scripts) {
  const used = new Set();
  for (const page of pages) for (const m of page.matchAll(/class="([^"]*)"/g)) for (const c of m[1].split(/\s+/)) if (c) used.add(c);
  for (const js of scripts) for (const m of js.matchAll(/[a-z][a-z0-9-]*[a-z0-9]/gi)) used.add(m[0]);
  return used;
}

/* ---------- Icon sprite: only the icons the pages and scripts use ---------- */
function sprite(sources) {
  const dir = join(NM, 'lucide-static', 'icons');
  const names = new Set();
  const missing = new Set();
  for (const text of sources) {
    for (const m of text.matchAll(/\bi-([a-z0-9-]+)/g)) if (existsSync(join(dir, `${m[1]}.svg`))) names.add(m[1]);
    // an explicit <use href="#i-…"> that Lucide doesn't have would draw nothing, so say so
    for (const m of text.matchAll(/href="#i-([a-z0-9-]+)"/g)) if (!existsSync(join(dir, `${m[1]}.svg`))) missing.add(m[1]);
  }
  if (missing.size) console.warn(`Warning: no Lucide icon named ${[...missing].join(', ')}`);
  const symbols = [...names].sort().map((n) => {
    const inner = readFileSync(join(dir, `${n}.svg`), 'utf8')
      .replace(/^[\s\S]*?<svg[^>]*>/, '')
      .replace(/<\/svg>\s*$/, '')
      .replace(/\s+/g, ' ')
      .trim();
    return `<symbol id="i-${n}" viewBox="0 0 24 24"><g class="ig" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${inner}</g></symbol>`;
  });
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" class="svg-defs" aria-hidden="true" focusable="false">${symbols.join('')}</svg>`;
  return {
    names: [...names].sort(),
    count: names.size,
    js: `/*! Ombri icons: Lucide (ISC licence), only the ${names.size} icons Ombri uses. Generated by tools/build.mjs. */\n(function (d) {\n  var s = new DOMParser().parseFromString(${JSON.stringify(markup)}, 'image/svg+xml').documentElement;\n  d.body.insertBefore(d.importNode(s, true), d.body.firstChild);\n})(document);\n`,
  };
}

/**
 * The module "ombri:icons" that the icons page imports: every icon in the sprite with a few search words
 * from Lucide's own tags, and how many icons Lucide has in all (aliases not counted) (any of them can be added by name).
 */
function iconModule(names) {
  const dir = join(NM, 'lucide-static');
  const tags = JSON.parse(readFileSync(join(dir, 'tags.json'), 'utf8'));
  const list = names.map((n) => [n, (tags[n] || []).slice(0, 8)]);
  const all = Object.keys(JSON.parse(readFileSync(join(dir, 'icon-nodes.json'), 'utf8'))).length;
  return `export const ICONS = ${JSON.stringify(list)};\nexport const LUCIDE = ${all};\n`;
}

/**
 * js/icons-library.min.js: every Lucide icon as a sprite (ids "lu-<name>") with a few search words each.
 * Only the Icons page loads it, and only when someone opens its "All of Lucide" tab.
 */
function iconLibrary() {
  const dir = join(NM, 'lucide-static');
  const nodes = JSON.parse(readFileSync(join(dir, 'icon-nodes.json'), 'utf8'));
  const tags = JSON.parse(readFileSync(join(dir, 'tags.json'), 'utf8'));
  const attr = (a) =>
    Object.entries(a)
      .map(([k, v]) => ` ${k}="${esc(v)}"`)
      .join('');
  const names = Object.keys(nodes).sort();
  const symbols = names.map(
    (n) =>
      `<symbol id="lu-${n}" viewBox="0 0 24 24"><g fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">${nodes[n].map(([t, a]) => `<${t}${attr(a)}/>`).join('')}</g></symbol>`,
  );
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" class="svg-defs" aria-hidden="true" focusable="false">${symbols.join('')}</svg>`;
  const words = Object.fromEntries(names.map((n) => [n, (tags[n] || []).slice(0, 5)]));
  return `/*! Lucide icons (ISC licence): all ${names.length}, for the Ombri Icons page. Generated by tools/build.mjs. */\nwindow.OmbriIconLibrary = { names: ${JSON.stringify(names)}, tags: ${JSON.stringify(words)}, sprite: ${JSON.stringify(markup)} };\n`;
}

/* ---------- llms.txt: the docs as a list a coding agent can read first ---------- */
function llmsTxt(docsMenu, docFiles) {
  const meta = {};
  for (const f of docFiles) {
    const m = readFileSync(join(SRC, 'html', 'docs', f), 'utf8').match(/^<!--page (\{.*?\}) -->/s);
    if (m) {
      const j = JSON.parse(m[1]);
      meta[j.file] = j;
    }
  }
  // the data attributes each component documents at the top of its source file
  const attrs = new Set();
  for (const f of readdirSync(join(SRC, 'js', 'components'))) {
    const head = readFileSync(join(SRC, 'js', 'components', f), 'utf8').match(/^\/\*\*[\s\S]*?\*\//);
    if (head) for (const [a] of head[0].matchAll(/data-[a-z][a-z0-9-]*/g)) if (!a.startsWith('data-bs-')) attrs.add(a);
  }
  const lines = [
    '# Ombri',
    '',
    '> Ombri is a free, MIT-licensed admin dashboard template on Bootstrap 5.3: HTML pages, Sass and plain scripts with no third-party plugins. Bootstrap markup works unchanged; Ombri restyles it and adds its own components (data table, charts, advanced inputs, tour, cropper, autosave), switched on by data attributes or through window.Ombri.',
    '',
    "Rules the code follows: no inline styles or scripts; shared code in shared files and one page's code in that page's own file; colours from CSS tokens; markup built with Ombri.dom.html, never innerHTML. Bootstrap colour variants also answer to role names: accent (primary), neutral (secondary), positive (success), note (info), caution (warning), critical (danger), ink (dark).",
    '',
  ];
  for (const g of docsMenu.groups) {
    lines.push(`## ${g.label}`, '');
    for (const it of g.items) {
      const d = meta[it.href];
      lines.push(`- [${it.label}](${docsSite(it.href)})${d?.description ? `: ${d.description}` : ''}`);
    }
    lines.push('');
  }
  lines.push(
    '## Reference',
    '',
    `- [JavaScript API types](${site('types/ombri.d.ts')}): window.Ombri, Ombri.table, Ombri.viz, Ombri.settings and the rest, as TypeScript declarations`,
    `- [Starter page](${site('starter.html')}): the empty page to copy for a new screen`,
    '',
    '## Data attributes',
    '',
    [...attrs].sort().join(' '),
    '',
  );
  return lines.join('\n');
}

/* ---------- Build one output folder ---------- */
/* ---------- Interface languages: src/i18n/<code>.json -> js/i18n/<code>.min.js, and a check of every key ---------- */
function languageFiles(out, pages, scripts) {
  const dir = join(SRC, 'i18n');
  const en = JSON.parse(readFileSync(join(dir, 'en.json'), 'utf8'));
  // keys written out in the markup and the scripts (keys built from a variable are checked when they are drawn)
  const used = new Set();
  for (const text of [...pages, ...scripts]) {
    for (const m of text.matchAll(/data-i18n="([\w.-]+)"/g)) used.add(m[1]);
    for (const m of text.matchAll(/data-i18n-attr="([^"$]+)"/g)) m[1].split(';').forEach((pair) => used.add(pair.split(':')[1].trim()));
    for (const m of text.matchAll(/\bt\('([\w.-]+)'/g)) used.add(m[1]);
  }
  const unknown = [...used].filter((k) => !(k in en));
  if (unknown.length) throw new Error(`src/i18n/en.json has no words for: ${unknown.join(', ')}`);
  const report = [];
  for (const f of readdirSync(dir).filter((x) => x.endsWith('.json') && x !== 'en.json')) {
    const code = basename(f, '.json');
    const words = JSON.parse(readFileSync(join(dir, f), 'utf8'));
    // a language may give its own one-form of a key ("{n} row") even where English needs none
    const extra = Object.keys(words).filter((k) => !(k in en) && !(k.endsWith('.one') && k.slice(0, -4) in en));
    if (extra.length) throw new Error(`src/i18n/${f}: keys English doesn't have: ${extra.join(', ')}`);
    const missing = Object.keys(en).filter((k) => !(k in words) && !k.endsWith('.one'));
    if (missing.length) report.push(`${code} lacks ${missing.length} (shown in English)`);
    // kept on window.OmbriWords, so the file can load before js/ombri.min.js (the settings script asks for it early)
    const c = JSON.stringify(code);
    write(
      join(out, 'js', 'i18n', `${code}.min.js`),
      `(window.OmbriWords=window.OmbriWords||{})[${c}]=${JSON.stringify(words)};` +
        `window.Ombri&&window.Ombri.i18n&&window.Ombri.i18n.add(${c},window.OmbriWords[${c}]);\n`,
    );
  }
  if (report.length) console.log(`languages: ${report.join('; ')}`);
}

/* ---------- Email templates: src/emails/<name>.html in the shared layout, styles inlined, to emails/ ---------- */
function emails(out) {
  const dir = join(SRC, 'emails');
  if (!existsSync(dir)) return 0;
  const layout = readFileSync(join(dir, '_layout.html'), 'utf8');
  const css = readFileSync(join(dir, 'email.css'), 'utf8');
  const files = readdirSync(dir).filter((f) => f.endsWith('.html') && !f.startsWith('_'));
  for (const f of files) {
    const text = readFileSync(join(dir, f), 'utf8');
    const m = text.match(/^<!--email (\{.*?\}) -->\n/s);
    if (!m) throw new Error(`emails/${f}: missing front matter`);
    const meta = JSON.parse(m[1]);
    const page = layout
      .replace('{{title}}', esc(meta.title))
      .replace('{{preheader}}', esc(meta.preheader || ''))
      .replace('{{content}}', text.slice(m[0].length).trimEnd());
    const done = inlineCss(page, css, postcss);
    write(join(out, 'emails', f), done.html.replace('<!-- @media -->', done.media ? `<style>\n${done.media}\n</style>` : ''));
  }
  return files.length;
}

async function build(out) {
  if (CLEAN) rmSync(out, { recursive: true, force: true }); // npm run clean; otherwise files are overwritten in place
  const layouts = {};
  const layoutOf = (name) =>
    (layouts[name] ??= readFileSync(join(SRC, 'html', name === 'app' ? 'layout.html' : `layout-${name}.html`), 'utf8'));
  const menu = JSON.parse(readFileSync(join(SRC, 'html', 'menu.json'), 'utf8'));

  // CSS: Bootstrap subset, the shared stylesheet, one file per page (expanded and minified)
  const css = (entry, file) => {
    for (const [style, name] of [
      ['expanded', `${file}.css`],
      ['compressed', `${file}.min.css`],
    ]) {
      const r = sass.compile(entry, {
        style,
        loadPaths: [NM],
        quietDeps: true,
        silenceDeprecations: ['import', 'global-builtin', 'color-functions', 'if-function'],
      });
      // vendor prefixes for the browsers in package.json's "browserslist" (Safari still needs -webkit- for some)
      const prefixed = postcss([autoprefixer({ overrideBrowserslist: BROWSERS })]).process(r.css, { from: undefined }).css;
      write(join(out, 'css', name), prefixed + '\n');
    }
  };
  css(join(SRC, 'scss', 'vendor', 'bootstrap.scss'), 'bootstrap');
  css(join(SRC, 'scss', 'ombri.scss'), 'ombri');
  css(join(SRC, 'scss', 'ombri-vendors.scss'), 'ombri-vendors');
  for (const f of readdirSync(join(SRC, 'scss', 'pages'))) css(join(SRC, 'scss', 'pages', f), `pages/${basename(f, '.scss')}`);
  css(join(SRC, 'scss', 'docs.scss'), 'docs');
  const docsScss = join(SRC, 'scss', 'docs');
  if (existsSync(docsScss))
    for (const f of readdirSync(docsScss).filter((x) => x.endsWith('.scss'))) css(join(docsScss, f), `docs/${basename(f, '.scss')}`);

  // JS: the shared bundle and one per page (IIFE, so pages also work opened from disk), plus the head script
  const bundle = async (entry, file, opts = {}) => {
    for (const minify of [false, true]) {
      await esbuild.build({
        entryPoints: [entry],
        outfile: join(out, 'js', `${file}${minify ? '.min' : ''}.js`),
        bundle: true,
        format: 'iife',
        target: ['es2020'],
        minify,
        legalComments: 'inline',
        nodePaths: [NM],
        logLevel: 'error',
        ...opts,
      });
    }
  };
  await bundle(join(SRC, 'js', 'ombri.js'), 'ombri');
  await bundle(join(SRC, 'js', 'ombri-data.js'), 'ombri-data', { plugins: [sharedI18n] });
  await bundle(join(SRC, 'js', 'ombri-bs.js'), 'ombri-bs', { plugins: [sharedBootstrap] });
  await bundle(join(SRC, 'js', 'ombri-settings.js'), 'ombri-settings', { bundle: false });
  await bundle(join(SRC, 'js', 'docs.js'), 'docs');

  // Pages
  const pages = readdirSync(join(SRC, 'html', 'pages')).filter((f) => f.endsWith('.html'));
  const htmlOut = [];
  const metas = []; // each page's front matter, for the docs' list of every page
  for (const f of pages) {
    const text = readFileSync(join(SRC, 'html', 'pages', f), 'utf8');
    const m = text.match(/^<!--page (\{.*?\}) -->\n/s);
    if (!m) throw new Error(`${f}: missing front matter`);
    const meta = JSON.parse(m[1]);
    metas.push(meta);
    const name = basename(f, '.html');
    let body = includes(text.slice(m[0].length), f);
    if (meta.crumbs) body = body.replace('<!-- @crumbs -->', crumbs(meta.crumbs));
    const page = includes(layoutOf(meta.layout || 'app'), f)
      .replace('<!-- @title -->', esc(meta.title))
      .replace('<!-- @description -->', esc(meta.description || ''))
      .replace('    <!-- @sidebar -->', sidebar(menu, meta.current, true))
      .replace('    <!-- @content -->', body.trimEnd())
      .replace(
        '<!-- @styles -->',
        existsSync(join(SRC, 'scss', 'pages', `${name}.scss`)) ? `<link rel="stylesheet" href="css/pages/${name}.min.css">` : '',
      )
      .replace(/<!-- @scripts -->/, (marker, at, all) => pageScripts(name, all))
      // "fixed": settings this page keeps whatever is saved (the layout demo pages); ombri-settings.js reads them
      .replace('<html lang="en"', (open) => (meta.fixed ? `${open} data-fixed="${esc(JSON.stringify(meta.fixed))}"` : open));
    if (/<!-- @/.test(page)) throw new Error(`${f}: a layout marker was not filled`);
    write(join(out, meta.file), page);
    htmlOut.push(page);
  }

  // Docs: the same steps, with the docs layout, the docs sidebar and the examples shown with their code
  const docsMenu = JSON.parse(readFileSync(join(SRC, 'html', 'docs-menu.json'), 'utf8'));
  const docsLayout = readFileSync(join(SRC, 'html', 'layout-docs.html'), 'utf8');
  const docs = readdirSync(join(SRC, 'html', 'docs')).filter((f) => f.endsWith('.html'));
  for (const f of docs) {
    const text = readFileSync(join(SRC, 'html', 'docs', f), 'utf8');
    const m = text.match(/^<!--page (\{.*?\}) -->\n/s);
    if (!m) throw new Error(`docs/${f}: missing front matter`);
    const meta = JSON.parse(m[1]);
    const name = basename(f, '.html');
    const raw = text
      .slice(m[0].length)
      .replace('<!-- @changelog -->', () => changelogHtml(readFileSync(join(ROOT, 'CHANGELOG.md'), 'utf8')))
      .replace('<!-- @gallery -->', () => galleryHtml(menu, metas));
    // examples and code first: a code block can show an include marker without the build acting on it
    const shown = docsBody(raw, `docs/${f}`, SRC);
    const body = includes(shown.body, `docs/${f}`);
    const { toc } = shown;
    // previous and next page, in the order of the docs sidebar
    const flat = docsMenu.groups.flatMap((g) => g.items);
    const at = flat.findIndex((i) => i.id === meta.current);
    const [prev, next] = [flat[at - 1], flat[at + 1]];
    const pager =
      `<nav class="doc-pager" aria-label="Previous and next page">` +
      (prev ? `<a href="${prev.href}"><small>Previous</small>${esc(prev.label)}</a>` : '') +
      (next ? `<a class="is-next" href="${next.href}"><small>Next</small>${esc(next.label)}</a>` : '') +
      `</nav>`;
    const page = includes(docsLayout, `docs/${f}`)
      .replace('<!-- @title -->', esc(meta.title))
      .replace('<!-- @description -->', esc(meta.description || ''))
      .replace('    <!-- @sidebar -->', sidebar(docsMenu, meta.current))
      .replace('<!-- @toc -->', () => tocHtml(toc))
      .replace('    <!-- @content -->', () => body.trimEnd() + '\n' + pager)
      .replace(
        '<!-- @styles -->',
        existsSync(join(SRC, 'scss', 'docs', `${name}.scss`)) ? `<link rel="stylesheet" href="../css/docs/${name}.min.css">` : '',
      )
      .replace(/<!-- @scripts -->/, (marker, at, all) => pageScripts(name, all, { dir: 'docs', root: '../' }));
    if (/<!-- @/.test(page)) throw new Error(`docs/${f}: a layout marker was not filled`);
    write(join(out, 'docs', meta.file), page);
    htmlOut.push(page);
  }

  // Icons, fonts, licences
  const jsSources = [];
  const walk = (dir) =>
    readdirSync(dir, { withFileTypes: true }).forEach((d) =>
      d.isDirectory() ? walk(join(dir, d.name)) : d.name.endsWith('.js') && jsSources.push(readFileSync(join(dir, d.name), 'utf8')),
    );
  walk(join(SRC, 'js'));
  const icons = sprite([...htmlOut, ...jsSources]);
  write(join(out, 'js', 'icons.min.js'), icons.js);
  write(join(out, 'js', 'icons-library.min.js'), iconLibrary());
  languageFiles(out, htmlOut, jsSources);

  // Page scripts come after the sprite, so the icons page can import the list of icons it holds
  const iconPlugin = {
    name: 'ombri-icons',
    setup(b) {
      b.onResolve({ filter: /^ombri:icons$/ }, () => ({ path: 'icons', namespace: 'ombri' }));
      b.onLoad({ filter: /.*/, namespace: 'ombri' }, () => ({ contents: iconModule(icons.names), loader: 'js' }));
    },
  };
  for (const f of readdirSync(join(SRC, 'js', 'pages')))
    await bundle(join(SRC, 'js', 'pages', f), `pages/${basename(f, '.js')}`, { plugins: [iconPlugin] });
  const docsJs = join(SRC, 'js', 'docs');
  if (existsSync(docsJs))
    for (const f of readdirSync(docsJs).filter((x) => x.endsWith('.js'))) await bundle(join(docsJs, f), `docs/${basename(f, '.js')}`);
  // Slim Bootstrap, from the pages just written and every script bundle
  const bundles = [];
  const collect = (dir) =>
    readdirSync(dir, { withFileTypes: true }).forEach((d) =>
      d.isDirectory() ? collect(join(dir, d.name)) : d.name.endsWith('.min.js') && bundles.push(readFileSync(join(dir, d.name), 'utf8')),
    );
  collect(join(out, 'js'));
  const used = usedClasses(htmlOut, bundles);
  for (const name of ['bootstrap.css', 'bootstrap.min.css']) {
    const slim = slimBootstrap(readFileSync(join(out, 'css', name), 'utf8'), used);
    write(join(out, 'css', name.replace('bootstrap', 'bootstrap-slim')), slim);
  }

  for (const f of readdirSync(join(SRC, 'fonts'))) {
    mkdirSync(join(out, 'fonts'), { recursive: true });
    copyFileSync(join(SRC, 'fonts', f), join(out, 'fonts', f));
  }
  // sample pictures and the sample video: drawn by Ombri (the cropper's SVG photo, and the hills from
  // tools/sample-media.py), so the template ships no photographs or footage from anyone else
  for (const dir of ['img', 'media'])
    if (existsSync(join(SRC, dir)))
      for (const f of readdirSync(join(SRC, dir))) {
        mkdirSync(join(out, dir), { recursive: true });
        copyFileSync(join(SRC, dir, f), join(out, dir, f));
      }
  copyFileSync(join(ROOT, 'LICENSE'), join(out, 'LICENSE'));
  // types for window.Ombri, and an index of the docs for coding agents (llms.txt, https://llmstxt.org)
  for (const f of readdirSync(join(SRC, 'types'))) {
    mkdirSync(join(out, 'types'), { recursive: true });
    copyFileSync(join(SRC, 'types', f), join(out, 'types', f));
  }
  write(join(out, 'llms.txt'), llmsTxt(docsMenu, docs));
  const mails = emails(out);
  console.log(`${basename(out)}: ${pages.length} pages, ${docs.length} docs pages, ${mails} emails, ${icons.count} icons`);
}

await build(join(OUT, 'dist'));
