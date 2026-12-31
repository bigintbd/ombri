/**
 * A live chart: an xy chart that takes a new reading at a steady beat and lets the oldest go, as on a
 * monitoring screen.
 *
 *   live(el, opts)   opts as for xy, plus:
 *     points: 60          how many readings show at once
 *     every: 1000         milliseconds between readings
 *     next(time) -> [values] | Promise<[values]>   one value per series for this beat; leave it out and call
 *                         push(values) yourself (from a WebSocket or server-sent events, say)
 *     time(date) -> text  the label under each reading (default the time, hh:mm:ss)
 *     format(value, series) -> text   how the latest figures read in the tool row
 *
 * A tool row goes in front of the chart's box: Pause (and Resume), a dot that says Live or Paused, and the
 * latest figure of each series. Readings stop while the page is in the background or the chart is out of sight,
 * and start again when it comes back, so nothing runs that nobody can see. Pausing is there because moving
 * content has to be stoppable (WCAG 2.2.2); while paused, the chart can be read and hovered at leisure, and
 * a screen reader is told the latest figures. The figures in the tool row aren't announced as they change,
 * which would talk over everything else.
 *
 * Returns { redraw, push(values, label), pause(), resume(), running() }. "ombri:live" is sent on the chart's
 * box with { running } when it pauses or resumes.
 *
 * Icons used here: i-pause i-play
 */
import { $, html, render, icon } from '../core/dom.js';
import { xy } from './cartesian.js';
import { remember } from './export.js';
import { full, tok } from './base.js';

let n0 = 0;
const hms = (d) => d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });

export function live(el, opts) {
  const id = `vl${++n0}`;
  const points = Math.max(4, opts.points || 60);
  const every = Math.max(200, opts.every || 1000);
  const time = opts.time || hms;
  const format = opts.format || ((v, s) => full(v, s.axis === 'right' ? opts.rightFormat || {} : opts));
  const view = {
    ...opts,
    labels: (opts.labels || []).slice(-points),
    series: opts.series.map((s) => ({ ...s, values: (s.values || []).slice(-points) })),
  };
  // what is saved as CSV is the minute on show
  remember(el, view);

  const bar = html`<div class="vlv-bar" role="group" aria-label="${`${opts.label || 'Live chart'}: controls`}">
    <button type="button" class="btn btn-light btn-sm vlv-toggle">${icon('pause')}Pause</button>
    <span class="vlv-state"><i aria-hidden="true"></i><span>Live</span></span>
    <dl class="vlv-now"></dl>
    <p class="visually-hidden vlv-say" aria-live="polite"></p>
  </div>`.firstElementChild;
  el.before(bar);
  el.id = el.id || id;
  bar.setAttribute('aria-controls', el.id);
  el.classList.add('vlv-box');
  const redraw = xy(el, view);

  let wanted = true; // the person's choice: Pause or Resume
  let seen = true; // on screen, and the page in front
  let timer = 0;
  let busy = false;
  const running = () => wanted && seen;

  function readout() {
    const shown = view.series.filter((s) => s.values.length);
    render(
      $('.vlv-now', bar),
      html`${shown.map(
        (s) =>
          html`<div class="vlv-fig" data-var-c="${tok(s.color)}">
            <dt><i aria-hidden="true"></i>${s.name}</dt>
            <dd class="tn">${format(s.values[s.values.length - 1], s)}</dd>
          </div>`,
      )}`,
    );
  }
  function push(values, label) {
    view.labels.push(label ?? time(new Date()));
    view.series.forEach((s, i) => s.values.push(Number(values[i]) || 0));
    if (view.labels.length > points) {
      view.labels.splice(0, view.labels.length - points);
      view.series.forEach((s) => s.values.splice(0, s.values.length - points));
    }
    redraw();
    readout();
  }
  async function beat() {
    if (!running() || busy || !opts.next) return;
    busy = true;
    try {
      const now = new Date();
      push(await opts.next(now), time(now));
    } finally {
      busy = false;
    }
  }
  function schedule() {
    clearInterval(timer);
    timer = 0;
    if (running() && opts.next) timer = setInterval(beat, every);
    const on = running();
    el.classList.toggle('is-paused', !on);
    bar.classList.toggle('is-paused', !on);
    render($('.vlv-state span', bar), on ? 'Live' : wanted ? 'Paused while out of sight' : 'Paused');
  }
  function setWanted(on) {
    wanted = on;
    const btn = $('.vlv-toggle', bar);
    // the button's words say what it does next (Pause or Resume), so it carries no pressed state
    render(btn, on ? html`${icon('pause')}Pause` : html`${icon('play')}Resume`);
    schedule();
    // paused by hand: say where things stand, once
    render(
      $('.vlv-say', bar),
      on
        ? 'Live again'
        : `Paused. Latest: ${view.series
            .filter((s) => s.values.length)
            .map((s) => `${s.name} ${format(s.values[s.values.length - 1], s)}`)
            .join(', ')}`,
    );
    el.dispatchEvent(new CustomEvent('ombri:live', { bubbles: true, detail: { running: running() } }));
  }
  $('.vlv-toggle', bar).addEventListener('click', () => setWanted(!wanted));

  // nothing ticks while nobody can see it
  const look = () => {
    const before = seen;
    seen = !document.hidden && inView;
    if (before !== seen) schedule();
  };
  let inView = true;
  if ('IntersectionObserver' in window)
    new IntersectionObserver((e) => {
      inView = e.some((x) => x.isIntersecting);
      look();
    }).observe(el);
  document.addEventListener('visibilitychange', look);

  readout();
  schedule();
  return {
    redraw,
    push,
    pause: () => setWanted(false),
    resume: () => setWanted(true),
    running,
  };
}
