/**
 * A small CSS inliner for the email templates (src/emails): many mail apps drop <style>, so each rule is
 * copied onto the tags it matches as a style attribute.
 *
 *   inlineCss(html, css, postcss) -> { html, media }
 *     html    the page with styles inlined (a tag's own style attribute is kept, after the copied rules)
 *     media   the @media rules as text, for a <style> in the head (the apps that read it get the phone layout
 *             and dark mode)
 *
 * Selectors may be a tag, one or more classes, or a tag with classes (td, .card, a.btn.ghost) and nothing else;
 * anything more is an error, so a template never relies on a rule that silently doesn't reach it. A more
 * specific selector wins over a less specific one; between equals, the later rule wins.
 */
const COMPOUND = /^([a-z][a-z0-9]*)?((?:\.[a-z0-9_-]+)*)$/i;
const SKIP = new Set(['html', 'head', 'meta', 'title', 'style', 'link', 'script']);

export function inlineCss(html, css, postcss) {
  const root = postcss.parse(css);
  const rules = [];
  const media = [];
  let order = 0;
  root.each((node) => {
    if (node.type === 'atrule') {
      media.push(node.toString());
      return;
    }
    if (node.type !== 'rule') return;
    const decls = [];
    node.each((d) => d.type === 'decl' && decls.push(`${d.prop}: ${d.value}${d.important ? ' !important' : ''}`));
    for (const sel of node.selectors) {
      const m = sel.trim().match(COMPOUND);
      if (!m || (!m[1] && !m[2])) throw new Error(`emails: the selector "${sel}" can't be inlined (use a tag, classes, or both)`);
      const classes = m[2] ? m[2].slice(1).split('.') : [];
      rules.push({ tag: m[1]?.toLowerCase() || null, classes, weight: classes.length * 10 + (m[1] ? 1 : 0), order: order++, decls });
    }
  });
  const out = html.replace(/<([a-z][a-z0-9]*)(\s[^<>]*?)?(\/?)>/gi, (whole, tag0, attrs0 = '', slash) => {
    const tag = tag0.toLowerCase();
    if (SKIP.has(tag)) return whole;
    let attrs = attrs0;
    const cls = (attrs.match(/\sclass="([^"]*)"/)?.[1] ?? '').split(/\s+/).filter(Boolean);
    const hits = rules
      .filter((r) => (!r.tag || r.tag === tag) && r.classes.every((c) => cls.includes(c)))
      .sort((a, b) => a.weight - b.weight || a.order - b.order);
    if (!hits.length) return whole;
    const own = attrs.match(/\sstyle="([^"]*)"/)?.[1] ?? '';
    const style = [...hits.flatMap((r) => r.decls), ...(own ? [own] : [])].join('; ').replace(/"/g, "'");
    attrs = own ? attrs.replace(/\sstyle="[^"]*"/, ` style="${style}"`) : `${attrs} style="${style}"`;
    return `<${tag0}${attrs}${slash}>`;
  });
  return { html: out, media: media.join('\n') };
}
