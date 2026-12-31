(() => {
  // src/js/pages/auth-lock.js
  var time = document.querySelector('[data-clock="time"]');
  var date = document.querySelector('[data-clock="date"]');
  var lang = document.documentElement.lang || void 0;
  var fmtTime = new Intl.DateTimeFormat(lang, { hour: "2-digit", minute: "2-digit" });
  var fmtDate = new Intl.DateTimeFormat(lang, { weekday: "long", day: "numeric", month: "long" });
  function tick() {
    const now = /* @__PURE__ */ new Date();
    time.textContent = fmtTime.format(now);
    date.textContent = fmtDate.format(now);
    setTimeout(tick, 6e4 - (now.getSeconds() * 1e3 + now.getMilliseconds()) + 20);
  }
  tick();
})();
