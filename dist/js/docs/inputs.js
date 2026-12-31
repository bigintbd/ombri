(() => {
  // src/js/docs/inputs.js
  var { dateRange, dom, toast } = window.Ombri;
  var { $ } = dom;
  var today = /* @__PURE__ */ new Date();
  var weekAgo = new Date(today);
  weekAgo.setDate(today.getDate() - 6);
  dateRange($("#dxRange"), {
    from: weekAgo,
    to: today,
    today,
    onChange: ({ label }) => toast(`Report period: ${label}`)
  });
  var state = $("#sigState");
  $("[data-signature]").addEventListener("ombri:signature", (e) => {
    const { empty, typed } = e.detail;
    state.textContent = empty ? "Not signed yet" : typed ? "Signed by typing" : "Signed";
    state.classList.toggle("text-positive", !empty);
  });
})();
