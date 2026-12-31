(() => {
  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  var words = (s) => fold(s).replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(Boolean);

  // src/js/pages/faq.js
  var { dom, toast } = window.Ombri;
  var { Collapse } = window.bootstrap;
  var { $: $2, $$: $$2 } = dom;
  var input = $2("#fqQ");
  var count = $2("#fqCount");
  var none = $2(".fq-none");
  var sections = $$2("[data-sec]");
  var items = $$2("[data-q]");
  var cats = $$2(".fq-cat");
  var total = items.length;
  var cat = "all";
  function apply() {
    const q = words(input.value);
    let shown = 0;
    items.forEach((it) => {
      const sec = it.closest("[data-sec]").dataset.sec;
      const text = words(it.textContent).join(" ");
      const hit = (cat === "all" || sec === cat) && q.every((w) => text.includes(w));
      it.hidden = !hit;
      if (hit) shown += 1;
      const panel = it.querySelector(".accordion-collapse");
      if (q.length && hit) Collapse.getOrCreateInstance(panel, { toggle: false }).show();
    });
    sections.forEach((s) => {
      s.hidden = !s.querySelector("[data-q]:not([hidden])");
    });
    none.hidden = shown > 0;
    const topic = cat === "all" ? "" : ` in ${$2(`.fq-cat[data-cat="${cat}"] b`).textContent}`;
    count.textContent = q.length || cat !== "all" ? `${shown} of ${total} answers${topic}` : `${total} answers in 6 topics`;
  }
  var timer = 0;
  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(apply, 120);
  });
  $2("#fqForm").addEventListener("submit", (e) => {
    e.preventDefault();
    apply();
    const first = $2("[data-q]:not([hidden]) .accordion-button");
    if (first) first.focus();
  });
  $$2("[data-fill]").forEach((btn) => {
    btn.addEventListener("click", () => {
      input.value = btn.dataset.fill;
      apply();
      input.focus();
    });
  });
  cats.forEach((btn) => {
    btn.addEventListener("click", () => {
      cat = btn.dataset.cat;
      cats.forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
      apply();
    });
  });
  $2("[data-clear]").addEventListener("click", () => {
    input.value = "";
    cat = "all";
    cats.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.cat === "all")));
    apply();
    input.focus();
  });
  document.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-helpful]");
    if (!btn) return;
    const box = btn.closest(".fq-help");
    const yes = btn.dataset.helpful === "yes";
    box.replaceChildren(
      Object.assign(document.createElement("span"), {
        className: "fq-thanks",
        textContent: yes ? "Thanks, glad it helped." : "Thanks. We\u2019ll make this answer clearer."
      })
    );
    box.setAttribute("tabindex", "-1");
    box.focus();
    if (!yes) toast("Tell us what was missing in the chat, if you like");
  });
})();
