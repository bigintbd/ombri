/**
 * Sample-data helpers, exposed as Ombri.data. Seeded, so the demo shows the same numbers on every load.
 *
 *   rng(seed)                     random function returning 0-1
 *   series(n, { seed, base, trend, noise, season, period, min, round })   a realistic series of n values
 *   pick(list, r)                 one item of a list
 *   days(n, end)                  the last n dates up to end, oldest first
 *   label(date, style)            'Dec 20', 'Mon', 'Dec'
 */
export function rng(seed = 1) {
  let a = seed >>> 0 || 1;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function series(n, o = {}) {
  const r = rng(o.seed || 7);
  const base = o.base ?? 100;
  const out = [];
  for (let i = 0; i < n; i++) {
    const season = o.season ? Math.sin((i / (o.period || 7)) * Math.PI * 2) * o.season : 0;
    const v = base + (o.trend || 0) * i + season + (r() - 0.5) * 2 * (o.noise ?? base * 0.08);
    const clamped = Math.max(o.min ?? 0, v);
    out.push(o.round === false ? +clamped.toFixed(2) : Math.round(clamped));
  }
  return out;
}

export const pick = (list, r) => list[Math.floor(r() * list.length) % list.length];

export function days(n, end = new Date(2026, 11, 20)) {
  return Array.from({ length: n }, (_, i) => new Date(end.getFullYear(), end.getMonth(), end.getDate() - (n - 1 - i)));
}

const M = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const D = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
export function label(d, style = 'day') {
  if (style === 'month') return M[d.getMonth()];
  if (style === 'weekday') return D[d.getDay()];
  return `${M[d.getMonth()]} ${d.getDate()}`;
}
