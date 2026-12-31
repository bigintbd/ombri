/**
 * Profile page (Pages > Profile). Bootstrap runs the tabs and menus; this file wires Follow buttons,
 * the activity filter and the "See all" button that opens the Activity tab.
 */
import { drawing } from '../apps/art.js';

const { dom, toast } = window.Ombri;
const { Tab } = window.bootstrap;
const { $, $$, html, raw } = dom;

/* ---------- Cover: Northwind's shelf, a row of the store's own products drawn in their colours ---------- */
// [product, colour, x, size]; drawn on a 1200 by 148 stage that keeps its bottom edge as the shelf
const SHELF = [
  ['Rattan pendant', 'sw-sand', 70, 120],
  ['Ash bookshelf', 'sw-clay', 170, 150],
  ['Terracotta planter', 'sw-clay', 300, 110],
  ['Wool throw', 'sw-rose', 400, 96],
  ['Stoneware mug set', 'sw-moss', 500, 80],
  ['Brass floor lamp', 'sw-ink', 600, 150],
  ['Cedar candle', 'sw-sand', 720, 76],
  ['Oak side table', 'sw-moss', 800, 120],
  ['Glass carafe', 'sw-rose', 920, 90],
  ['Arc desk lamp', 'sw-ink', 1010, 116],
  ['Herb seed kit', 'sw-moss', 1110, 92],
];
const cover = $('.prof-cover');
if (cover) {
  const items = SHELF.map(([name, sw, x, size]) =>
    drawing({ name }).replace('<svg class="pic"', `<svg class="pic ${sw}" x="${x}" y="${150 - size}" width="${size}" height="${size}"`),
  );
  cover.append(
    html`<svg class="prof-shelf" viewBox="0 0 1200 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      ${raw(items.join(''))}
    </svg>`,
  );
}

/* ---------- Follow and unfollow: a toggle button that says pressed ---------- */
const count = $('[data-follow-count]');
$$('[data-follow]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const on = btn.getAttribute('aria-pressed') !== 'true';
    const name = btn.dataset.followName;
    btn.setAttribute('aria-pressed', String(on));
    btn.querySelector('span').textContent = on ? 'Following' : 'Follow';
    btn.classList.toggle('btn-accent', !on);
    btn.classList.toggle('btn-soft-accent', on);
    if (btn.closest('.prof-acts') && count) {
      const n = Number(count.textContent.replace(/,/g, '')) + (on ? 1 : -1);
      count.textContent = n.toLocaleString('en-GB');
    }
    toast(on ? `You follow ${name}` : `You no longer follow ${name}`);
  });
});

/* ---------- Activity: show one kind at a time ---------- */
const items = $$('.prof-act > li');
const none = $('.prof-none');
const filters = $$('[data-act-filter]');
filters.forEach((btn) => {
  btn.addEventListener('click', () => {
    const kind = btn.dataset.actFilter;
    filters.forEach((b) => {
      b.classList.toggle('active', b === btn);
      b.setAttribute('aria-pressed', String(b === btn));
    });
    let shown = 0;
    items.forEach((li) => {
      li.hidden = kind !== 'all' && li.dataset.kind !== kind;
      if (!li.hidden) shown += 1;
    });
    none.hidden = shown > 0;
  });
});

/* ---------- "See all" opens the Activity tab and moves focus to it ---------- */
$$('[data-tab-go]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const tab = $(btn.dataset.tabGo);
    Tab.getOrCreateInstance(tab).show();
    tab.focus();
    tab.scrollIntoView({ block: 'nearest' });
  });
});

/* ---------- profile.html#activity (or #projects, #team, #connections) opens that tab ---------- */
const TAB_OF = { overview: '#prT1', activity: '#prT2', projects: '#prT3', team: '#prT4', connections: '#prT5' };
const askTab = TAB_OF[window.location.hash.slice(1)];
if (askTab) window.bootstrap.Tab.getOrCreateInstance(document.querySelector(askTab)).show();
