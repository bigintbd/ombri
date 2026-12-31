(() => {
  // src/js/pages/ui-progress.js
  var { dom } = window.Ombri;
  var { $ } = dom;
  var btn = $("#pgSkel");
  var skel = $("#pgSkelBox");
  var real = $("#pgSkelReal");
  btn.addEventListener("click", () => {
    const showing = btn.getAttribute("aria-pressed") === "true";
    btn.setAttribute("aria-pressed", String(!showing));
    btn.textContent = showing ? "Show content" : "Show skeleton";
    skel.hidden = !showing;
    real.hidden = showing;
  });
})();
