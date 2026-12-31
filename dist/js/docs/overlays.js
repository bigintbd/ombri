(() => {
  // src/js/docs/overlays.js
  var { toast, dom } = window.Ombri;
  var { $ } = dom;
  var files = $("#dxFiles");
  files.addEventListener("ombri:context", (e) => {
    const { action, item } = e.detail;
    const name = item ? item.dataset.contextName : "the file";
    toast(`${action === "rename" ? "Rename" : "Download"} ${name}`);
  });
})();
