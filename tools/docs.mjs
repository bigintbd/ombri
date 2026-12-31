/**
 * The docs site's build steps, used by tools/build.mjs for the pages in src/html/docs/.
 *
 * A docs page is written once and shows each example twice, live and as code, from the same markup:
 *
 *   <!-- @example {"title": "Buttons"} -->
 *   <button type="button" class="btn btn-accent">Save</button>
 *   <!-- /@example -->
 *
 * becomes a figure with the markup working in a preview box, then the same markup, indented as written,
 * highlighted and with a Copy button. "wide": true gives the preview the full width; "pad": false drops its
 * padding (for things that sit edge to edge, like a list group flush).
 *
 *   <!-- @code {"lang": "js", "from": "docs/tables.js", "region": "stock"} -->
 *   <!-- /@code -->
 *
 * shows code without running it: the text between the markers, or the region of a docs script marked with
 * "// #region stock" and "// #endregion stock", so the code on the page is the code that runs it.
 *
 * Each page's "On this page" list is built from its h2 headings that carry an id, and <!-- @changelog -->
 * turns CHANGELOG.md into the changelog page.
 */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

/* ---------- Indentation: code shows as if written at the left edge ---------- */
export function dedent(text) {
  const lines = text
    .replace(/\t/g, '  ')
    .replace(/^\n+|\s+$/g, '')
    .split('\n');
  const pad = Math.min(...lines.filter((l) => l.trim()).map((l) => l.match(/^ */)[0].length));
  return lines.map((l) => l.slice(pad)).join('\n');
}

/* ---------- Highlighting, done here so the pages need no script for it ---------- */
// spans: .tk-t tag, .tk-a attribute, .tk-s string, .tk-c comment, .tk-k keyword, .tk-n number, .tk-p property
function highlightHtml(code) {
  let out = '';
  const re = /<!--[\s\S]*?-->|<\/?[a-zA-Z][\w-]*(?:\s+[^\s=>/]+(?:\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+))?)*\s*\/?>/g;
  let at = 0;
  for (const m of code.matchAll(re)) {
    out += esc(code.slice(at, m.index));
    const tag = m[0];
    if (tag.startsWith('<!--')) out += `<span class="tk-c">${esc(tag)}</span>`;
    else {
      const name = tag.match(/^<\/?([a-zA-Z][\w-]*)/);
      const open = tag.startsWith('</') ? '&lt;/' : '&lt;';
      let rest = tag.slice(name[0].length);
      const close = rest.match(/\s*\/?>$/)[0];
      rest = rest.slice(0, rest.length - close.length);
      const attrs = rest.replace(/(\s+)([^\s=]+)(?:(\s*=\s*)("[^"]*"|'[^']*'|[^\s]+))?/g, (all, sp, a, eq, v) =>
        v === undefined
          ? `${sp}<span class="tk-a">${esc(a)}</span>`
          : `${sp}<span class="tk-a">${esc(a)}</span>${esc(eq)}<span class="tk-s">${esc(v)}</span>`,
      );
      out += `${open}<span class="tk-t">${esc(name[1])}</span>${attrs}${esc(close)}`;
    }
    at = m.index + tag.length;
  }
  return out + esc(code.slice(at));
}

const JS_WORDS =
  /^(?:const|let|var|function|return|if|else|for|of|in|new|import|from|export|default|async|await|true|false|null|undefined|this|class|extends|typeof|while|break|continue|switch|case)$/;
function highlightJs(code) {
  const re =
    /\/\/[^\n]*|\/\*[\s\S]*?\*\/|`(?:\\.|[^`\\])*`|'(?:\\.|[^'\\])*'|"(?:\\.|[^"\\])*"|\b\d+(?:\.\d+)?\b|[A-Za-z_$][\w$]*(?=\s*:)|[A-Za-z_$][\w$]*/g;
  let out = '';
  let at = 0;
  for (const m of code.matchAll(re)) {
    out += esc(code.slice(at, m.index));
    const t = m[0];
    const c = t[0];
    let cls = '';
    if (t.startsWith('//') || t.startsWith('/*')) cls = 'tk-c';
    else if (c === '`' || c === "'" || c === '"') cls = 'tk-s';
    else if (/\d/.test(c)) cls = 'tk-n';
    else if (JS_WORDS.test(t)) cls = 'tk-k';
    else if (code[m.index + t.length] === ':' || /^\s*:/.test(code.slice(m.index + t.length))) cls = 'tk-p';
    out += cls ? `<span class="${cls}">${esc(t)}</span>` : esc(t);
    at = m.index + t.length;
  }
  return out + esc(code.slice(at));
}

function highlightCss(code) {
  return esc(code)
    .replace(/(\/\*[\s\S]*?\*\/)/g, '<span class="tk-c">$1</span>')
    .replace(/(--[\w-]+)(?=\s*:)/g, '<span class="tk-p">$1</span>')
    .replace(/(&quot;[^&]*&quot;)/g, '<span class="tk-s">$1</span>');
}

const highlight = (code, lang) =>
  lang === 'html'
    ? highlightHtml(code)
    : lang === 'js'
      ? highlightJs(code)
      : lang === 'css' || lang === 'scss'
        ? highlightCss(code)
        : esc(code);

const LANG = { html: 'HTML', js: 'JavaScript', css: 'CSS', scss: 'Sass', json: 'JSON', sh: 'Terminal', text: 'Text' };

/* ---------- A code block with its language and a Copy button ---------- */
function codeBlock(code, lang, id) {
  return (
    `<div class="dx-code"><div class="dx-bar"><span class="dx-lang">${LANG[lang] || esc(lang)}</span>` +
    `<button type="button" class="dx-copy" data-copy="${id}" data-copy-say="Code copied"><svg class="ico-sm" aria-hidden="true"><use href="#i-copy"/></svg>Copy</button></div>` +
    `<pre class="code dx-pre" id="${id}" tabindex="0" role="group" aria-label="${LANG[lang] || esc(lang)} code"><code>${highlight(code, lang)}</code></pre></div>`
  );
}

/* ---------- A region of a docs script: // #region name … // #endregion name ---------- */
function region(srcDir, from, name, page) {
  const text = readFileSync(join(srcDir, 'js', from), 'utf8');
  const m = text.match(new RegExp(`// #region ${name}\\n([\\s\\S]*?)\\n\\s*// #endregion ${name}`));
  if (!m) throw new Error(`${page}: no region "${name}" in js/${from}`);
  return dedent(m[1]);
}

/**
 * Turn a docs page's markers into figures and code blocks; returns the new body and its h2 list for the
 * "On this page" column.
 */
export function docsBody(body, page, srcDir) {
  let n = 0;
  const slug = page.replace(/^.*\//, '').replace(/\.html$/, '');
  // code blocks first, so the markers they show (an example, an include) are escaped before anything reads them
  let out = body.replace(/<!-- @code (\{.*?\}) -->\n?([\s\S]*?)<!-- \/@code -->/g, (all, json, inner) => {
    const opts = JSON.parse(json);
    const code = opts.from ? region(srcDir, opts.from, opts.region, page) : dedent(inner);
    return `<div class="dx dx-only">${codeBlock(code, opts.lang || 'html', `dx-${slug}-${++n}`)}</div>`;
  });
  out = out.replace(/<!-- @example(?: (\{.*?\}))? -->\n([\s\S]*?)\n\s*<!-- \/@example -->/g, (all, json, inner) => {
    const opts = json ? JSON.parse(json) : {};
    const id = `dx-${slug}-${++n}`;
    // the checker's notes ("[html-validate-…]") are for the build, not for the code people copy
    const code = dedent(inner.replace(/^[ \t]*<!-- \[html-validate[^\]]*\][^>]*-->\n/gm, ''));
    const cls = ['dx', opts.wide ? 'dx-wide' : '', opts.pad === false ? 'dx-flush' : ''].filter(Boolean).join(' ');
    // a figcaption may only come first or last, and the caption sits between the preview and its code, so the
    // caption is a paragraph that names the figure
    const label = opts.title ? ` aria-labelledby="${id}-cap"` : ' aria-label="Example"';
    return (
      `<figure class="${cls}"${label}><div class="dx-live">\n${inner}\n</div>` +
      `${opts.title ? `<p class="dx-cap" id="${id}-cap">${esc(opts.title)}</p>` : ''}${codeBlock(code, opts.lang || 'html', id)}</figure>`
    );
  });
  // the page's own h2s, not the headings inside its examples
  const own = out.replace(/<figure class="dx[\s\S]*?<\/figure>/g, '');
  const toc = [...own.matchAll(/<h2 id="([^"]+)"[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => [m[1], m[2].replace(/<[^>]+>/g, '').trim()]);
  return { body: out, toc };
}

export const tocHtml = (toc) =>
  toc.length
    ? `<nav class="doc-toc" aria-labelledby="tocTitle"><h2 class="doc-toc-h" id="tocTitle">On this page</h2><ol>${toc
        .map(([id, t]) => `<li><a href="#${id}">${esc(t)}</a></li>`)
        .join('')}</ol></nav>`
    : '';

/* ---------- CHANGELOG.md as HTML: headings, lists, bold, code and links are all it uses ---------- */
export function changelogHtml(md) {
  const inline = (t) =>
    esc(t)
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<b>$1</b>')
      .replace(/\[([^\]]+)\]\((https?:[^)]+)\)/g, '<a href="$2">$1</a>');
  const ids = new Set();
  const idOf = (t) => {
    let id = t
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '');
    while (ids.has(id)) id += '-x';
    ids.add(id);
    return id;
  };
  const out = [];
  let list = false;
  for (const line of md.split('\n')) {
    if (/^- /.test(line)) {
      if (!list) out.push('<ul>');
      list = true;
      out.push(`<li>${inline(line.slice(2))}</li>`);
      continue;
    }
    if (list) out.push('</ul>');
    list = false;
    if (/^# /.test(line)) continue; // the page has its own title
    if (/^## /.test(line)) {
      const t = line.slice(3);
      out.push(`<h2 id="v-${idOf(t.split(' ')[0] === 'Unreleased:' ? 'unreleased' : t.split(' ')[0])}">${inline(t)}</h2>`);
    } else if (/^### /.test(line)) out.push(`<h3>${inline(line.slice(4))}</h3>`);
    else if (line.trim()) out.push(`<p>${inline(line)}</p>`);
  }
  if (list) out.push('</ul>');
  return out.join('\n');
}

/* ---------- Every page: the template's pages in the sidebar's groups, from menu.json and each page's front matter ---------- */
// metas: each page's front matter. A page's "about" says what it shows; else its description, without the
// "Ombri admin template:" opening. A page that is not in the menu (one order, one product) follows the menu item it
// belongs to (the same "current").
export function galleryHtml(menu, metas) {
  const byFile = new Map(metas.map((m) => [m.file, m]));
  const shown = new Set();
  const about = (m) => {
    const t = (m.about || m.description || '').replace(/^Ombri (admin )?template: /, '').replace(/\.$/, '');
    return esc(t.charAt(0).toUpperCase() + t.slice(1));
  };
  const nameOf = (m) => m.title.replace(/ · Ombri$/, '');
  const row = (label, m) => {
    shown.add(m.file);
    return `<tr><td><a href="../${esc(m.file)}">${esc(label)}</a></td><td>${about(m)}</td></tr>`;
  };
  // a menu item, then the pages under it that are not in the menu themselves
  const rows = (items) =>
    items
      .filter((it) => it.href && byFile.has(it.href))
      .map((it) => {
        const own = byFile.get(it.href);
        const under = metas.filter((m) => m.current && m.current === own.current && m.file !== it.href && !shown.has(m.file));
        return [row(it.label, own), ...under.map((m) => row(nameOf(m), m))].join('');
      })
      .join('');
  const table = (caption, body) =>
    body
      ? `<div class="doc-ref"><table><caption class="visually-hidden">${esc(caption)}</caption><thead><tr><th scope="col">Page</th><th scope="col">What it shows</th></tr></thead><tbody>${body}</tbody></table></div>`
      : '';
  const slug = (t) =>
    `p-${t
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')}`;
  const out = [];
  for (const g of menu.groups) {
    out.push(`<h2 id="${slug(g.label)}">${esc(g.label)}</h2>`);
    out.push(table(g.label, rows(g.items.filter((it) => !it.children))));
    for (const it of g.items.filter((x) => x.children)) {
      out.push(`<h3 id="${slug(`${g.label} ${it.label}`)}">${esc(it.label)}</h3>`);
      out.push(table(`${g.label}: ${it.label}`, rows(it.children)));
    }
  }
  const rest = metas.filter((m) => !shown.has(m.file));
  if (rest.length) {
    out.push(`<h2 id="p-other">Other pages</h2>`);
    out.push(table('Other pages', rest.map((m) => row(nameOf(m), m)).join('')));
  }
  return `<p>${shown.size} pages.</p>\n${out.join('\n')}`;
}
