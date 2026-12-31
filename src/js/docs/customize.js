/**
 * Docs, Customize page: the buttons that try a setting on the page itself. Each [data-try] holds
 * "key:value" pairs, which go straight to Ombri.settings, as a page script of your own would send them.
 */
const { settings, dom } = window.Ombri;
const { $$ } = dom;

// #region try
document.addEventListener('click', (e) => {
  const b = e.target.closest('[data-try]');
  if (!b) return;
  const change = Object.fromEntries(
    b.dataset.try.split(' ').map((pair) => {
      const [k, v] = pair.split(':');
      return [k, k === 'seed' ? Number(v) : v];
    }),
  );
  settings.set(change);
});
// #endregion try

// each row of buttons shows which choice is on now
const mark = () =>
  $$('[data-try]').forEach((b) => {
    const on = b.dataset.try.split(' ').every((pair) => {
      const [k, v] = pair.split(':');
      return String(settings.get(k)) === v;
    });
    b.setAttribute('aria-pressed', String(on));
  });
settings.subscribe(mark);
mark();
