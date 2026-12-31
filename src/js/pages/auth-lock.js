/* Lock screen: the clock above the card follows the device's time and language. */
const time = document.querySelector('[data-clock="time"]');
const date = document.querySelector('[data-clock="date"]');
const lang = document.documentElement.lang || undefined;
const fmtTime = new Intl.DateTimeFormat(lang, { hour: '2-digit', minute: '2-digit' });
const fmtDate = new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long' });

function tick() {
  const now = new Date();
  time.textContent = fmtTime.format(now);
  date.textContent = fmtDate.format(now);
  setTimeout(tick, 60000 - (now.getSeconds() * 1000 + now.getMilliseconds()) + 20); // on the next minute
}
tick();
