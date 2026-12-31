(() => {
  // src/js/pages/ui-cards.js
  var { dom, toast } = window.Ombri;
  var { $ } = dom;
  var tiles = $("#tiles");
  var first = [...tiles.children];
  $("#tileReset").addEventListener("click", () => {
    tiles.append(...first);
    toast("Layout reset");
  });
  tiles.addEventListener("ombri:sort", () => toast("Layout saved"));
})();
