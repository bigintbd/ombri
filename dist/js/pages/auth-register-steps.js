(() => {
  // src/js/pages/auth-register-steps.js
  var { $ } = window.Ombri.dom;
  var store = $("#suStore");
  var slug = $("#suSlug");
  var edited = false;
  var toSlug = (s) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 30);
  store.addEventListener("input", () => {
    if (!edited) slug.value = toSlug(store.value);
  });
  slug.addEventListener("input", () => {
    edited = slug.value !== "";
    slug.value = slug.value.toLowerCase();
  });
})();
