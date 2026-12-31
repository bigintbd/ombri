/*!
 * Ombri docs site, shared script (built to js/docs.min.js). Loads after js/ombri.min.js on every docs page.
 * It marks, in the "On this page" list, the section being read. Copy buttons on the code blocks use
 * [data-copy] from js/ombri.min.js; the examples run on the template's own scripts.
 */
const { $, $$ } = window.Ombri.dom;

/* ---------- On this page: the section at the top of the window is the current one ---------- */
const links = $$('.doc-toc a');
const sections = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
if (sections.length && 'IntersectionObserver' in window) {
  const mark = (id) =>
    links.forEach((a) => (a.hash === `#${id}` ? a.setAttribute('aria-current', 'true') : a.removeAttribute('aria-current')));
  const seen = new Set();
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
      // the first heading in view, or the last one passed when none is in view
      const first = sections.find((s) => seen.has(s)) || sections.filter((s) => s.getBoundingClientRect().top < 0).pop();
      if (first) mark(first.id);
    },
    { rootMargin: '-64px 0px -55% 0px' },
  );
  sections.forEach((s) => io.observe(s));
}

/* ---------- A link to a section moves focus there too, so keyboard users carry on reading from it ---------- */
$('.doc-toc')?.addEventListener('click', (e) => {
  const a = e.target.closest('a');
  const target = a && document.getElementById(a.hash.slice(1));
  if (!target) return;
  target.setAttribute('tabindex', '-1');
  setTimeout(() => target.focus({ preventScroll: true }), 0);
});

/* ---------- A reference table wider than its box scrolls sideways; it then takes focus, so keys can scroll it ---------- */
const refs = $$('.doc-ref');
const fit = () =>
  refs.forEach((box) => {
    if (box.scrollWidth > box.clientWidth + 1) {
      box.setAttribute('tabindex', '0');
      box.setAttribute('role', 'region');
      box.setAttribute('aria-label', $('caption', box)?.textContent.trim() || 'Reference table');
    } else {
      ['tabindex', 'role', 'aria-label'].forEach((name) => box.removeAttribute(name));
    }
  });
if (refs.length) {
  fit();
  new ResizeObserver(fit).observe(document.documentElement);
}
