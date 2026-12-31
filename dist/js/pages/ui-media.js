(() => {
  // src/js/pages/ui-media.js
  var { dom } = window.Ombri;
  var { $ } = dom;
  var box = $("#mdSlow");
  var timer = 0;
  function load() {
    clearTimeout(timer);
    box.classList.remove("is-loaded");
    box.replaceChildren();
    timer = setTimeout(() => {
      const img = new Image(1200, 800);
      img.className = "object-fit-cover";
      img.alt = "Green hills, loaded on demand";
      img.src = `img/scene-forest.webp?v=${Date.now()}`;
      box.append(img);
    }, 1600);
  }
  if (box) {
    $("#mdLoad").addEventListener("click", load);
    load();
  }
})();
