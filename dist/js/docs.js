(() => {
  // src/js/docs.js
  /*!
   * Ombri docs site, shared script (built to js/docs.min.js). Loads after js/ombri.min.js on every docs page.
   * It marks, in the "On this page" list, the section being read. Copy buttons on the code blocks use
   * [data-copy] from js/ombri.min.js; the examples run on the template's own scripts.
   */
  var { $, $$ } = window.Ombri.dom;
  var links = $$(".doc-toc a");
  var sections = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  if (sections.length && "IntersectionObserver" in window) {
    const mark = (id) => links.forEach((a) => a.hash === `#${id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
    const seen = /* @__PURE__ */ new Set();
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => e.isIntersecting ? seen.add(e.target) : seen.delete(e.target));
        const first = sections.find((s) => seen.has(s)) || sections.filter((s) => s.getBoundingClientRect().top < 0).pop();
        if (first) mark(first.id);
      },
      { rootMargin: "-64px 0px -55% 0px" }
    );
    sections.forEach((s) => io.observe(s));
  }
  $(".doc-toc")?.addEventListener("click", (e) => {
    const a = e.target.closest("a");
    const target = a && document.getElementById(a.hash.slice(1));
    if (!target) return;
    target.setAttribute("tabindex", "-1");
    setTimeout(() => target.focus({ preventScroll: true }), 0);
  });
  var refs = $$(".doc-ref");
  var fit = () => refs.forEach((box) => {
    if (box.scrollWidth > box.clientWidth + 1) {
      box.setAttribute("tabindex", "0");
      box.setAttribute("role", "region");
      box.setAttribute("aria-label", $("caption", box)?.textContent.trim() || "Reference table");
    } else {
      ["tabindex", "role", "aria-label"].forEach((name) => box.removeAttribute(name));
    }
  });
  if (refs.length) {
    fit();
    new ResizeObserver(fit).observe(document.documentElement);
  }
})();
