(() => {
  // src/js/pages/ui-alerts.js
  var { dom, toast } = window.Ombri;
  var { Alert, Toast } = window.bootstrap;
  var { $, $$, html, render } = dom;
  $$("[data-dismiss-toast]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const box = btn.closest(".alert");
      toast(btn.dataset.dismissToast);
      if (box) Alert.getOrCreateInstance(box).close();
    });
  });
  $("[data-page-toast]").addEventListener("click", (e) => toast(e.currentTarget.dataset.pageToast));
  $("[data-page-toast-undo]").addEventListener("click", () => {
    toast("Draft deleted", { undo: () => toast("Draft restored") });
  });
  var NAMES = {
    "top-start": "top start",
    "top-center": "top centre",
    "top-end": "top end",
    "bottom-start": "bottom start",
    "bottom-center": "bottom centre",
    "bottom-end": "bottom end"
  };
  $$("[data-corner]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const where = btn.dataset.corner;
      const box = $(`[data-corner-box="${where}"]`);
      const el = document.createElement("div");
      el.className = "toast";
      el.setAttribute("role", "status");
      el.setAttribute("aria-live", "polite");
      render(
        el,
        html`<div class="toast-body alert-i">
        <div>Shown at the ${NAMES[where]}.</div>
        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>`
      );
      box.appendChild(el);
      el.addEventListener("hidden.bs.toast", () => el.remove());
      Toast.getOrCreateInstance(el, { delay: 3e3 }).show();
    });
  });
})();
