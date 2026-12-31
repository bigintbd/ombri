/**
 * Arrange: drag a dashboard's cards into an order of your own, kept in this browser. No library; the moving is
 * components/sortable.js, so it works by pointer, touch and keyboard.
 *
 *   [data-arrange="name"]                 a grid (a .row) whose children are the cards; name keys the saved order
 *   [data-arrange-toggle="#gridId"]       a button that turns arranging on and off (aria-pressed); its
 *                                         [data-arrange-label] child reads Arrange or Done
 *   [data-arrange-reset="#gridId"]        a button that puts the cards back in the page's own order; shown while
 *                                         arranging
 *
 * While arranging, each card gets a grip on its top edge (its up and down arrows move it one place) and the grid
 * gets .is-arranging. Each card is named by data-sort-name, else its first heading, else its aria-label, for the
 * grip's label and what a move reads out. The order is saved under "ombri.arrange.<name>" in localStorage and put
 * back when the page opens; a card added to the page later keeps its own place.
 */
import { $, $$, html, icon } from '../core/dom.js';
import { t } from '../core/i18n.js';

const keyOf = (grid) => `ombri.arrange.${grid.dataset.arrange || grid.id || 'page'}`;
const read = (key) => {
  try {
    return JSON.parse(localStorage.getItem(key) || 'null');
  } catch {
    return null; // storage off or old data: the page keeps its own order
  }
};
const write = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage off: the order lasts until the page reloads */
  }
};

function setUp(grid, { toast }) {
  const key = keyOf(grid);
  const first = [...grid.children];
  first.forEach((c, i) => {
    c.dataset.arrangeId = c.dataset.arrangeId || c.id || `w${i}`;
    if (!c.dataset.sortName)
      c.dataset.sortName = $('h2, h3', c)?.textContent.trim() || $('[aria-label]', c)?.getAttribute('aria-label') || `Card ${i + 1}`;
  });
  grid.dataset.sortLabel = grid.dataset.sortLabel || t('arrange.grid');

  // put back a saved order: saved cards first in their order, any others after them in the page's order
  const saved = read(key);
  if (Array.isArray(saved)) {
    const byId = new Map(first.map((c) => [c.dataset.arrangeId, c]));
    const placed = saved.map((id) => byId.get(id)).filter(Boolean);
    if (placed.length) [...placed, ...first.filter((c) => !placed.includes(c))].forEach((c) => grid.append(c));
  }

  const help = document.createElement('p');
  help.className = 'visually-hidden';
  help.id = `${grid.id || 'arr'}-help`;
  help.textContent = t('arrange.help');
  grid.before(help);

  const sel = grid.id ? `#${CSS.escape(grid.id)}` : null;
  const toggles = sel ? $$(`[data-arrange-toggle="${sel}"]`) : [];
  const resets = sel ? $$(`[data-arrange-reset="${sel}"]`) : [];
  const on = () => grid.classList.contains('is-arranging');

  const arrange = (yes) => {
    grid.classList.toggle('is-arranging', yes);
    toggles.forEach((b) => {
      b.setAttribute('aria-pressed', String(yes));
      const label = $('[data-arrange-label]', b);
      if (label) label.textContent = t(yes ? 'arrange.done' : 'arrange.arrange');
    });
    resets.forEach((b) => {
      b.hidden = !yes;
    });
    if (yes) {
      grid.dataset.sortable = '';
      [...grid.children].forEach((c) =>
        c.prepend(
          html`<button
            type="button"
            class="arr-grip"
            data-sort-grip
            aria-label="${t('arrange.move', { name: c.dataset.sortName })}"
            aria-describedby="${help.id}"
          >
            ${icon('grip-horizontal')}
          </button>`,
        ),
      );
      $('.arr-grip', grid)?.focus();
      toast?.(t('arrange.hint'));
    } else {
      delete grid.dataset.sortable;
      $$(':scope > * > .arr-grip', grid).forEach((g) => g.remove());
    }
  };

  toggles.forEach((b) => b.addEventListener('click', () => arrange(!on())));
  resets.forEach((b) =>
    b.addEventListener('click', () => {
      first.forEach((c) => grid.append(c));
      write(key, null);
      toast?.(t('arrange.restored'));
    }),
  );
  grid.addEventListener('ombri:sort', (e) => {
    if (e.target !== grid) return;
    write(
      key,
      [...grid.children].map((c) => c.dataset.arrangeId),
    );
  });
  // Escape ends arranging, as Done does
  grid.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && on() && e.target.closest('.arr-grip')) {
      arrange(false);
      toggles[0]?.focus();
    }
  });
}

/** Switches on Arrange for every [data-arrange] dashboard on the page and puts back each one’s saved order */
export function initArrange({ toast } = {}) {
  $$('[data-arrange]').forEach((grid) => setUp(grid, { toast }));
}
