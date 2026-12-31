(() => {
  // src/js/pages/timeline.js
  var { dom } = window.Ombri;
  var { $, $$ } = dom;
  var feed = $("#tlFeed");
  var none = $("#tlNone");
  document.querySelector('input[name="tlWho"]').closest(".seg").addEventListener("change", (e) => {
    const who = e.target.value;
    let day = null;
    let dayShown = false;
    let any = false;
    const closeDay = () => {
      if (day) day.hidden = !dayShown;
    };
    $$(":scope > li", feed).forEach((li) => {
      if (li.classList.contains("tlf-day")) {
        closeDay();
        day = li;
        dayShown = false;
        return;
      }
      const show = who === "all" || li.dataset.who === who;
      li.hidden = !show;
      if (show) {
        dayShown = true;
        any = true;
      }
    });
    closeDay();
    none.hidden = any;
  });
})();
