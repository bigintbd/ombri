(() => {
  // src/js/docs/feedback.js
  var { toast, states, dom } = window.Ombri;
  var { $ } = dom;
  $("#dxToast").addEventListener("click", () => toast("Product saved"));
  $("#dxToastUndo").addEventListener("click", () => {
    toast("Draft deleted", { undo: () => toast("Draft restored") });
  });
  $("#dxLoad").addEventListener("click", async () => {
    await states.loading($("#dxLoadCard"), 1200);
    toast("Up to date");
  });
  states.empty($("#dxEmpty"), {
    scene: "search",
    title: "Nothing matches",
    text: "Try another word, or clear the filters.",
    action: { label: "Clear filters", run: () => toast("Filters cleared") }
  });
})();
