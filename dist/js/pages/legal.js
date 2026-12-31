(() => {
  // src/js/pages/legal.js
  var { dom, toast } = window.Ombri;
  var { $, $$ } = dom;
  var links = $$("#lgToc a");
  var targets = links.map((a) => document.getElementById(a.hash.slice(1))).filter(Boolean);
  var seen = /* @__PURE__ */ new Map();
  function mark() {
    const first = targets.find((t) => seen.get(t.id)) || targets[0];
    links.forEach((a) => a.hash === `#${first.id}` ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  }
  var io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => seen.set(e.target.id, e.isIntersecting));
      mark();
    },
    { rootMargin: "-80px 0px -60% 0px" }
  );
  targets.forEach((t) => io.observe(t));
  $("#lgPrint").addEventListener("click", () => window.print());
  var KEY = "ombri.demo.cookies";
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || "{}");
    $("#lgCkStats").checked = Boolean(saved.stats);
    $("#lgCkAds").checked = Boolean(saved.ads);
  } catch {
  }
  $("#lgCkSave").addEventListener("click", () => {
    const choice = { stats: $("#lgCkStats").checked, ads: $("#lgCkAds").checked };
    try {
      localStorage.setItem(KEY, JSON.stringify(choice));
    } catch {
    }
    const on = [choice.stats && "statistics", choice.ads && "marketing"].filter(Boolean);
    toast(on.length ? `Cookies saved: needed and ${on.join(" and ")}` : "Cookies saved: only the needed ones");
  });
})();
