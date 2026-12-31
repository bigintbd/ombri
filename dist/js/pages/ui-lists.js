(() => {
  // src/js/pages/ui-lists.js
  var { dom, toast } = window.Ombri;
  var { $, $$ } = dom;
  var lanes = [
    [$("#toPack"), $("#nToPack")],
    [$("#packed"), $("#nPacked")]
  ];
  var count = () => lanes.forEach(([list, badge]) => badge.textContent = String(list.children.length));
  lanes.forEach(
    ([list]) => list.addEventListener("ombri:sort", (e) => {
      count();
      if (e.detail.from !== e.detail.to && e.detail.to.id === "packed") toast(`${e.detail.item.dataset.sortName} packed`);
    })
  );
  var tree = $("#catTree");
  var picked = $("#treePicked");
  tree.addEventListener("ombri:tree", () => {
    const n = $$('[role="treeitem"]:not([aria-expanded])[aria-checked="true"]', tree).length;
    picked.textContent = `${n} picked`;
  });
})();
