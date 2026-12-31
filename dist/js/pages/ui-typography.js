(() => {
  // src/js/pages/ui-typography.js
  var { dom } = window.Ombri;
  var { $ } = dom;
  var sample = $("#tyTry");
  var css = $("#tyCss");
  var axes = [
    ["#tyWght", "--ty-wght", ""],
    ["#tyWdth", "--ty-wdth", ""],
    ["#tySize", "--ty-size", "px"]
  ];
  function apply() {
    const v = axes.map(([sel, prop, unit]) => {
      const value = $(sel).value;
      sample.style.setProperty(prop, value + unit);
      return value;
    });
    css.textContent = `font-weight: ${v[0]}; font-variation-settings: "wdth" ${v[1]}; font-size: ${v[2]}px;`;
  }
  if (sample && css) {
    axes.forEach(([sel]) => $(sel).addEventListener("input", apply));
    apply();
  }
})();
