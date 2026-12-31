(() => {
  // src/js/pages/ui-colours.js
  var { dom, settings } = window.Ombri;
  var { $, $$ } = dom;
  var canvas = document.createElement("canvas");
  canvas.width = canvas.height = 1;
  var ctx = canvas.getContext("2d", { willReadFrequently: true });
  function rgb(color) {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = "#000";
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const d = ctx.getImageData(0, 0, 1, 1).data;
    return [d[0], d[1], d[2]];
  }
  var hex = (c) => "#" + c.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase();
  function lum(c) {
    const [r, g, b] = c.map((v) => {
      const s = v / 255;
      return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  function ratio(a, b) {
    const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
    return (hi + 0.05) / (lo + 0.05);
  }
  var swatches = $$(".cl-sw");
  function read() {
    swatches.forEach((sw) => {
      const bg = rgb(getComputedStyle($(".cl-chip", sw)).backgroundColor);
      const value = hex(bg);
      $("[data-hex]", sw).textContent = value;
      if (sw.dataset.on) {
        const out = $("[data-ratio]", sw);
        const r = ratio(bg, rgb(getComputedStyle(out).color));
        const grade = r >= 7 ? "AAA" : r >= 4.5 ? "AA" : r >= 3 ? "AA large" : "";
        out.textContent = `${grade ? grade + " " : ""}${r.toFixed(1)}`;
      }
    });
  }
  var NAMES = { slate: "Slate", white: "White", warm: "Warm", crimson: "Crimson", dark: "Dark" };
  var seed = $("#clSeed");
  var seedOut = $("#clSeedOut");
  var radios = $$('[name="clScheme"]');
  function sync() {
    const scheme = settings.resolved().scheme;
    const hue = settings.get("seed");
    radios.forEach((r) => r.checked = r.value === scheme);
    if (document.activeElement !== seed) seed.value = hue;
    seedOut.textContent = `${hue}\xB0`;
    $("#clHueBig").textContent = `${hue}\xB0`;
    $("#clSchemeBig").textContent = NAMES[scheme] || scheme;
  }
  radios.forEach((r) => r.addEventListener("change", () => r.checked && settings.set("scheme", r.value)));
  var frame = 0;
  seed.addEventListener("input", () => {
    seedOut.textContent = `${seed.value}\xB0`;
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(() => settings.set("seed", Number(seed.value)));
  });
  var later = 0;
  document.addEventListener("ombri:settings", () => {
    sync();
    requestAnimationFrame(read);
    clearTimeout(later);
    later = setTimeout(read, 450);
  });
  sync();
  read();
})();
