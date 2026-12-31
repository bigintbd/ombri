/**
 * Tabs that close and open, switched on by data attributes, on top of Bootstrap's tabs:
 *
 *   <div class="tabs-x" data-tabs-closable>
 *     <div class="tabs-x-bar">
 *       <ul class="nav nav-tabs" role="tablist">
 *         <li class="nav-item" role="presentation">
 *           <button class="nav-link active" type="button" role="tab" data-bs-toggle="tab" data-bs-target="#a"
 *             aria-controls="a" aria-selected="true" aria-keyshortcuts="Delete">Overview</button>
 *           <button type="button" class="tab-x" tabindex="-1" aria-hidden="true" aria-label="Close Overview">…x icon…</button>
 *         </li> …
 *       </ul>
 *       <button type="button" class="tab-add" data-tab-add aria-label="New tab">…plus icon…</button>
 *     </div>
 *     <div class="tab-content"> …the panes… </div>
 *     <template data-tab-template> …what a new tab's pane holds; {n} becomes its number… </template>
 *   </div>
 *
 * A tab's close button (for the pointer; a tab list holds only tabs, so it stays out of the keyboard's way and
 * out of screen readers), or Delete on a focused tab, closes it: its neighbour opens if it was open, and the
 * message offers Undo. The last tab can't be closed. The add button opens a new tab from the template, named
 * data-tab-name ("New tab {n}"). Tabs scroll sideways when they don't fit. Fires "ombri:tab-close" (detail
 * { name }) and "ombri:tab-add" (detail { tab, pane }) on the container.
 *
 * Icons used here: i-x
 */
import { $, $$, html, icon } from '../core/dom.js';

/** Switches on every [data-tabs-closable] set of tabs on the page */
export function initClosableTabs({ toast }) {
  const tabsOf = (box) => $$('[role="tab"]', box);
  const show = (tab) => {
    const T = window.bootstrap?.Tab;
    if (T) T.getOrCreateInstance(tab).show();
  };
  const refresh = (box) => {
    const many = tabsOf(box).length > 1;
    $$('.tab-x', box).forEach((b) => {
      b.hidden = !many;
    });
  };

  function close(tab) {
    const box = tab.closest('[data-tabs-closable]');
    const tabs = tabsOf(box);
    if (tabs.length < 2) return;
    const li = tab.closest('li');
    const pane = document.querySelector(tab.dataset.bsTarget);
    const at = tabs.indexOf(tab);
    const wasOn = tab.classList.contains('active');
    const next = tabs[at + 1] || tabs[at - 1];
    const name = tab.textContent.trim();
    const spot = {
      list: li.parentElement,
      before: li.nextElementSibling,
      paneParent: pane?.parentElement,
      paneBefore: pane?.nextElementSibling,
    };
    li.remove();
    pane?.remove();
    if (wasOn) show(next);
    next.focus();
    refresh(box);
    box.dispatchEvent(new CustomEvent('ombri:tab-close', { bubbles: true, detail: { name } }));
    toast(`${name} closed`, {
      undo: () => {
        spot.list.insertBefore(li, spot.before && spot.before.isConnected ? spot.before : null);
        if (pane) spot.paneParent.insertBefore(pane, spot.paneBefore && spot.paneBefore.isConnected ? spot.paneBefore : null);
        refresh(box);
        show(tab);
        tab.focus();
      },
    });
  }

  function add(box) {
    const tpl = $('template[data-tab-template]', box);
    const list = $('[role="tablist"]', box);
    box.tabCount = (box.tabCount || tabsOf(box).length) + 1;
    const n = box.tabCount;
    const id = `${box.id || 'tabs'}-new-${n}`;
    const name = (box.dataset.tabName || 'New tab {n}').replace('{n}', n);
    const li = html`<li class="nav-item" role="presentation">
      <button
        class="nav-link"
        type="button"
        role="tab"
        data-bs-toggle="tab"
        data-bs-target="#${id}"
        aria-controls="${id}"
        aria-selected="false"
        aria-keyshortcuts="Delete"
        tabindex="-1"
      >
        ${name}
      </button>
      <button type="button" class="tab-x" tabindex="-1" aria-hidden="true" aria-label="${`Close ${name}`}">${icon('x')}</button>
    </li>`.firstElementChild;
    list.append(li);
    const pane = document.createElement('div');
    pane.className = 'tab-pane fade';
    pane.id = id;
    pane.setAttribute('role', 'tabpanel');
    pane.setAttribute('tabindex', '0');
    pane.setAttribute('aria-labelledby', `${id}-tab`);
    $('[role="tab"]', li).id = `${id}-tab`;
    if (tpl) {
      const frag = tpl.content.cloneNode(true);
      // {n} in the template's text and attributes becomes the tab's number
      const walk = document.createTreeWalker(frag, NodeFilter.SHOW_TEXT);
      while (walk.nextNode()) walk.currentNode.textContent = walk.currentNode.textContent.replaceAll('{n}', n);
      $$('*', frag).forEach((el) =>
        [...el.attributes].forEach((a) => a.value.includes('{n}') && el.setAttribute(a.name, a.value.replaceAll('{n}', n))),
      );
      pane.append(frag);
    }
    $('.tab-content', box).append(pane);
    refresh(box);
    const tab = $('[role="tab"]', li);
    show(tab);
    tab.focus();
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    window.Ombri?.enhance?.(pane);
    box.dispatchEvent(new CustomEvent('ombri:tab-add', { bubbles: true, detail: { tab, pane } }));
  }

  document.addEventListener('click', (e) => {
    const x = e.target.closest('[data-tabs-closable] .tab-x');
    if (x) {
      close($('[role="tab"]', x.closest('li')));
      return;
    }
    const a = e.target.closest('[data-tabs-closable] [data-tab-add]');
    if (a) add(a.closest('[data-tabs-closable]'));
  });
  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Delete') return;
    const tab = e.target.closest('[data-tabs-closable] [role="tab"]');
    if (tab) {
      e.preventDefault();
      close(tab);
    }
  });
  $$('[data-tabs-closable]').forEach(refresh);
}
