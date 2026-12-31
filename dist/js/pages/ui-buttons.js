(() => {
  // src/js/pages/ui-buttons.js
  var { dom, toast } = window.Ombri;
  var { $ } = dom;
  var busy = $("[data-busy-demo]");
  busy.addEventListener("click", () => {
    if (busy.getAttribute("aria-busy") === "true") return;
    const spin = busy.querySelector(".spinner-border");
    busy.setAttribute("aria-busy", "true");
    spin.classList.remove("d-none");
    setTimeout(() => {
      busy.removeAttribute("aria-busy");
      spin.classList.add("d-none");
      toast("Saved");
    }, 1400);
  });
})();
