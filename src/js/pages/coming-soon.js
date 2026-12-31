/*
 * Coming soon: counts down to a sample launch, data-countdown days after midnight today (so the sample never
 * runs out). A real page sets its own date in place of `target`.
 */
const root = document.querySelector('[data-countdown]');
const target = new Date();
target.setHours(0, 0, 0, 0);
target.setDate(target.getDate() + Number(root.dataset.countdown || 12));
const part = (k) => root.querySelector(`[data-cd="${k}"]`);
const els = { d: part('d'), h: part('h'), m: part('m'), s: part('s') };

function tick() {
  let left = Math.max(0, Math.floor((target - Date.now()) / 1000));
  const d = Math.floor(left / 86400);
  left -= d * 86400;
  const h = Math.floor(left / 3600);
  left -= h * 3600;
  const m = Math.floor(left / 60);
  const s = left - m * 60;
  els.d.textContent = String(d);
  els.h.textContent = String(h).padStart(2, '0');
  els.m.textContent = String(m).padStart(2, '0');
  els.s.textContent = String(s).padStart(2, '0');
  root.setAttribute('aria-label', `Launch in ${d} days, ${h} hours and ${m} minutes`);
}
tick();
setInterval(tick, 1000);
