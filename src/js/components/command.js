/**
 * Command palette: search pages, run actions, jump to records.
 * Opens from [data-command-open], Ctrl+K / Cmd+K, or "/" when you are not typing.
 * ARIA: a modal dialog holding a combobox input and a grouped listbox (aria-activedescendant).
 * API: Ombri.command.open(query?), .close(), .register(items) where an item is
 *   { id, group, label, hint?, icon?, swatch?, keywords?, run() }. Pages in the sidebar list themselves.
 * Icons used here: i-search i-corner-down-left i-arrow-up i-arrow-down i-file-text i-history i-search-x
 * i-plus i-moon i-sun i-sliders-horizontal i-panel-left i-palette i-layout-dashboard
 */
import { $, $$, html, render, icon } from '../core/dom.js';
import { applyShapes } from '../core/shapes.js';
import { t } from '../core/i18n.js';

const ORDER = ['Recent', 'Pages', 'Actions', 'Theme', 'Orders', 'Top pages', 'Deals', 'People', 'Search'];
// the built-in groups' names follow the interface language; a group a page registers shows as it is named
const GROUP_WORDS = { Recent: 'cmd.recent', Pages: 'cmd.pages', Actions: 'cmd.actions', Theme: 'cmd.theme', Search: 'cmd.search' };
const groupName = (g) => (GROUP_WORDS[g] ? t(GROUP_WORDS[g]) : g);
const RECENT_KEY = 'ombri.command.recent';
const SEEDS = [
  ['Jade', 165],
  ['Ocean', 240],
  ['Iris', 290],
  ['Rose', 355],
  ['Coral', 35],
  ['Saffron', 80],
];
const escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const val = (v) => (typeof v === 'function' ? v() : v);

/** Builds the command palette and wires its openers and keyboard shortcuts */
export function initCommand({ settings: S, customizer }) {
  const root = document.documentElement;
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent);
  const items = [];

  /* ---------- Built-in items ---------- */
  function pages() {
    // placeholders (data-soon) have no page yet, so they stay out
    return $$('.side .nav-scroll .ni > a:not([data-soon])').map((a) => {
      const trail = [];
      let li = a.closest('.ni');
      while (li) {
        const own = li.querySelector(':scope > a .lbl, :scope > button .lbl');
        if (own) trail.unshift(own.textContent.trim());
        li = li.parentElement.closest('.ni');
      }
      const ico =
        a.closest('.nl > .ni')?.querySelector(':scope > a use, :scope > button use')?.getAttribute('href')?.slice(3) || 'file-text';
      // a third-level page is a version of its parent ("Centred" under Sign in), so it reads "Sign in · Centred"
      const deep = trail.length > 2;
      return {
        id: `page:${trail.join('/')}`,
        group: 'Pages',
        label: deep ? trail.slice(-2).join(' · ') : trail[trail.length - 1],
        hint: trail.slice(0, deep ? -2 : -1).join(' › '),
        icon: ico,
        keywords: trail.join(' '),
        run: () => a.click(),
      };
    });
  }
  function builtins() {
    const list = [];
    const dark = () => S.resolved().scheme === 'dark';
    list.push({
      id: 'act:theme',
      group: 'Actions',
      label: () => (dark() ? t('cmd.toLight') : t('cmd.toDark')),
      icon: () => (dark() ? 'sun' : 'moon'),
      keywords: 'theme dark light mode scheme',
      run: () => S.toggleScheme(),
    });
    list.push({
      id: 'act:sidebar',
      group: 'Actions',
      label: () => (S.get('sidebar') === 'full' ? t('cmd.collapse') : t('cmd.expand')),
      icon: 'panel-left',
      keywords: 'sidebar rail collapse expand menu',
      run: () => S.set('sidebar', S.get('sidebar') === 'full' ? 'rail' : 'full'),
    });
    SEEDS.forEach(([n, h]) =>
      list.push({
        id: `seed:${h}`,
        group: 'Theme',
        label: () => t('cmd.seed', { name: t(`seed.${n.toLowerCase()}`) }),
        icon: 'palette',
        swatch: h,
        keywords: `colour color seed accent theme ${n}`,
        run: () => S.set('seed', h),
      }),
    );
    ['compact', 'default', 'comfortable'].forEach((v) =>
      list.push({
        id: `density:${v}`,
        group: 'Theme',
        label: () => t('cmd.density', { name: t(`density.${v}`) }),
        icon: 'layout-dashboard',
        keywords: 'density spacing compact roomy',
        run: () => S.set('density', v),
      }),
    );
    if (customizer)
      list.push({
        id: 'act:customize',
        group: 'Actions',
        label: () => t('cmd.customize'),
        icon: 'sliders-horizontal',
        keywords: 'settings customize theme layout',
        run: () => customizer.open(),
      });
    return list;
  }

  // the full search page, when this site has one (it is in the sidebar)
  const everywhere = $('.side .nav-scroll a[href$="search.html"]')?.getAttribute('href');

  /* ---------- Matching: prefix beats word start beats anywhere ---------- */
  function score(it, q) {
    if (!q) return 1;
    const label = val(it.label).toLowerCase();
    const hay = `${label} ${(it.hint || '').toLowerCase()} ${(it.keywords || '').toLowerCase()}`;
    let s = 0;
    for (const w of q.toLowerCase().split(/\s+/).filter(Boolean)) {
      const start = new RegExp(`\\b${escapeRe(w)}`);
      if (label.startsWith(w)) s += 30;
      else if (start.test(label)) s += 20;
      else if (w.length > 2 && label.includes(w)) s += 12;
      else if (start.test(hay) || (w.length > 2 && hay.includes(w))) s += 5;
      else return 0;
    }
    return s;
  }
  // the first query word, highlighted where it matches
  function mark(text, q) {
    const w = q && q.trim().split(/\s+/)[0];
    if (!w) return text;
    const lo = text.toLowerCase();
    const wl = w.toLowerCase();
    const ws = lo.search(new RegExp(`\\b${escapeRe(wl)}`));
    const i = ws >= 0 ? ws : wl.length > 2 ? lo.indexOf(wl) : -1;
    return i < 0 ? text : html`${text.slice(0, i)}<mark>${text.slice(i, i + w.length)}</mark>${text.slice(i + w.length)}`;
  }
  const recent = () => {
    try {
      return JSON.parse(localStorage.getItem(RECENT_KEY)) || [];
    } catch {
      return [];
    }
  };
  const remember = (id) => {
    try {
      localStorage.setItem(RECENT_KEY, JSON.stringify([id, ...recent().filter((x) => x !== id)].slice(0, 4)));
    } catch {
      /* storage blocked: recent items just are not kept */
    }
  };

  /* ---------- Markup ---------- */
  const dlg = document.createElement('dialog');
  dlg.className = 'cmd';
  dlg.setAttribute('aria-label', t('cmd.label'));
  dlg.setAttribute('data-i18n-attr', 'aria-label:cmd.label');
  render(
    dlg,
    html`<div class="cmd-in">
      <div class="cmd-q">
        ${icon('search')}
        <input
          id="cmdInput"
          type="text"
          role="combobox"
          aria-expanded="true"
          aria-controls="cmdList"
          aria-autocomplete="list"
          autocomplete="off"
          spellcheck="false"
          placeholder="${t('cmd.placeholder')}"
          data-i18n-attr="placeholder:cmd.placeholder"
        />
        <kbd>esc</kbd>
      </div>
      <div class="cmd-list" id="cmdList" role="listbox" aria-label="${t('cmd.results')}" data-i18n-attr="aria-label:cmd.results"></div>
      <div class="cmd-f" aria-hidden="true">
        <span><kbd>${icon('arrow-up')}</kbd><kbd>${icon('arrow-down')}</kbd> <span data-i18n="cmd.toMove">${t('cmd.toMove')}</span></span
        ><span><kbd>${icon('corner-down-left')}</kbd> <span data-i18n="cmd.toOpen">${t('cmd.toOpen')}</span></span
        ><span><kbd>${mac ? '⌘' : 'Ctrl'}</kbd><kbd>K</kbd> <span data-i18n="cmd.anywhere">${t('cmd.anywhere')}</span></span>
      </div>
      <p class="visually-hidden" id="cmdLive" role="status" aria-live="polite"></p>
    </div>`,
  );
  document.body.appendChild(dlg);
  const input = $('#cmdInput', dlg);
  const list = $('#cmdList', dlg);
  const live = $('#cmdLive', dlg);
  let shown = [];
  let active = 0;

  function setActive(i) {
    const opts = $$('[role="option"]', list);
    if (!opts.length) return;
    active = (i + opts.length) % opts.length;
    opts.forEach((o, k) => o.setAttribute('aria-selected', String(k === active)));
    input.setAttribute('aria-activedescendant', opts[active].id);
    opts[active].scrollIntoView({ block: 'nearest' });
  }
  const option = (it, i, q) =>
    html`<div class="cmd-o" role="option" id="cmd-o-${i}" data-i="${i}" aria-selected="false">
      ${
        it.swatch !== undefined
          ? html`<span class="cmd-sw" data-var-sw="${it.swatch}"></span>`
          : html`<span class="cmd-i">${icon(val(it.icon) || 'file-text')}</span>`
      }<span class="cmd-t">${mark(val(it.label), q)}</span>${it.hint ? html`<span class="cmd-h">${it.hint}</span>` : ''}<span
        class="cmd-go"
        aria-hidden="true"
        >${icon('corner-down-left')}</span
      >
    </div>`;

  function draw() {
    const q = input.value.trim();
    const all = [...builtins(), ...pages(), ...items];
    let rows;
    if (!q) {
      const rec = recent()
        .map((id) => all.find((x) => x.id === id))
        .filter(Boolean)
        .map((x) => ({ ...x, group: 'Recent' }));
      const ids = new Set(rec.map((x) => x.id));
      rows = [...rec, ...all.filter((x) => !ids.has(x.id) && (x.group === 'Pages' || x.group === 'Actions'))];
    } else {
      rows = all
        .map((x) => ({ x, s: score(x, q) }))
        .filter((r) => r.s)
        .sort((a, b) => b.s - a.s)
        .map((r) => r.x);
    }
    // groups appear in order of their best match, keeping the usual order on ties and for an empty query
    const best = {};
    rows.forEach((x) => {
      best[x.group] = Math.max(best[x.group] || 0, q ? score(x, q) : 0);
    });
    rows.sort((a, b) => best[b.group] - best[a.group] || ORDER.indexOf(a.group) - ORDER.indexOf(b.group));
    shown = rows.slice(0, 40);
    // the last row hands the words to the full search page, where every kind of record is searched
    if (q && everywhere)
      shown.push({
        id: 'act:search',
        group: 'Search',
        label: t('cmd.searchAll', { q }),
        icon: 'search',
        run: () => window.location.assign(`${everywhere}?q=${encodeURIComponent(q)}`),
      });
    if (!shown.length) {
      render(
        list,
        html`<div class="cmd-empty">
          <span class="cmd-empty-i" data-shape="flower">${icon('search-x')}</span><b>${t('cmd.noResultsFor', { q })}</b
          ><span>${t('cmd.noResultsTip')}</span>
        </div>`,
      );
      input.removeAttribute('aria-activedescendant');
      live.textContent = t('cmd.noResults');
      applyShapes(list);
      return;
    }
    const groups = [];
    shown.forEach((it, i) => {
      if (!groups.length || groups[groups.length - 1].name !== it.group) groups.push({ name: it.group, first: i, rows: [] });
      groups[groups.length - 1].rows.push(option(it, i, q));
    });
    render(
      list,
      html`${groups.map(
        (g) =>
          html`<div role="group" aria-labelledby="cmd-g-${g.first}">
            <div class="cmd-g" id="cmd-g-${g.first}">${groupName(g.name)}</div>
            ${g.rows}
          </div>`,
      )}`,
    );
    live.textContent = t('cmd.count', { n: shown.length });
    setActive(0);
  }

  /* ---------- Open and close ---------- */
  let opener = null;
  let pending = null;
  function open(q = '', from) {
    if (dlg.open) {
      input.focus();
      return;
    }
    opener = from || document.activeElement;
    dlg.classList.remove('closing');
    dlg.showModal();
    input.value = q;
    draw();
    input.focus();
    $$('[data-command-open]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
  }
  function close(keepFocus) {
    if (!dlg.open) return;
    if (keepFocus) opener = null;
    const done = () => {
      dlg.classList.remove('closing');
      dlg.close();
    };
    if (root.dataset.motion === 'reduced') done();
    else {
      dlg.classList.add('closing');
      setTimeout(done, 140);
    }
  }
  function run(i) {
    const it = shown[i];
    if (!it) return;
    remember(it.id);
    pending = it; // runs once the dialog has closed and handed focus back
    close(true);
  }

  input.addEventListener('input', draw);
  input.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive(active + 1);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive(active - 1);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      run(active);
    }
  });
  list.addEventListener('mousemove', (e) => {
    const o = e.target.closest('[role="option"]');
    if (o && Number(o.dataset.i) !== active) setActive(Number(o.dataset.i));
  });
  list.addEventListener('click', (e) => {
    const o = e.target.closest('[role="option"]');
    if (o) run(Number(o.dataset.i));
  });
  dlg.addEventListener('close', () => {
    $$('[data-command-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (pending) {
      const it = pending;
      pending = null;
      it.run();
    } else if (opener && opener.isConnected) opener.focus();
  });
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  dlg.addEventListener('mousedown', (e) => {
    if (e.target === dlg) close();
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-command-open]');
    if (b) open('', b);
  });
  document.addEventListener('keydown', (e) => {
    const t = e.target;
    const typing = t && (/^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName) || t.isContentEditable);
    if ((e.metaKey || e.ctrlKey) && !e.altKey && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (dlg.open) close();
      else open();
    } else if (e.key === '/' && !typing && !e.metaKey && !e.ctrlKey && !e.altKey && !document.querySelector('dialog[open]')) {
      e.preventDefault();
      open();
    }
  });
  $$('[data-command-open] .kbd-mod').forEach((k) => {
    k.textContent = mac ? '⌘' : 'Ctrl';
  });

  return {
    open,
    close,
    register: (arr) => {
      items.push(...arr);
      if (dlg.open) draw();
    },
  };
}
