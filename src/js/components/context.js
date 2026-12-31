/**
 * Right-click menus, switched on by data attributes:
 *
 *   [data-context-menu="menuId"]   an area whose right-click (a long press on touch screens that give one, or
 *                                  Shift+F10 and the menu key on something focused inside it) opens the menu
 *                                  #menuId where it was asked for
 *   <div class="dropdown-menu ctx-menu" id="menuId" role="menu" aria-label="…">
 *     <button type="button" class="dropdown-item" role="menuitem" data-ctx="rename">…</button> …
 *   </div>
 *   [data-context-item]            inside the area: the thing the menu acts on (the nearest one to the click);
 *                                  its data-context-name, else its text, heads the menu
 *
 * Keyboard as a menu: up and down move between items, Home and End go to the ends, Escape and Tab close it and
 * put focus back. Picking an item fires "ombri:context" on the area with detail { action, item }.
 */
import { $, $$ } from '../core/dom.js';

/** Wires every [data-context-menu] area to its menu */
export function initContextMenus() {
  let open = null; // { menu, area, item, back }

  const close = (refocus = true) => {
    if (!open) return;
    open.menu.classList.remove('show');
    open.menu.hidden = true;
    if (refocus) open.back?.focus();
    open = null;
  };
  const items = (menu) => $$('[role="menuitem"]:not(:disabled)', menu);
  const show = (area, item, x, y, back) => {
    close(false);
    const menu = document.getElementById(area.dataset.contextMenu);
    if (!menu) return;
    // fixed to the window, so it goes to the end of the page: a moved or animated card would carry it off
    if (menu.parentElement !== document.body) document.body.append(menu);
    const head = $('.ctx-for', menu);
    if (head) head.textContent = item ? item.dataset.contextName || item.textContent.trim().replace(/\s+/g, ' ') : '';
    menu.hidden = false;
    menu.classList.add('show');
    // keep the whole menu on screen
    const w = menu.offsetWidth;
    const h = menu.offsetHeight;
    menu.style.setProperty('--mx', `${Math.max(8, Math.min(x, innerWidth - w - 8))}px`);
    menu.style.setProperty('--my', `${Math.max(8, Math.min(y, innerHeight - h - 8))}px`);
    open = { menu, area, item, back };
    items(menu)[0]?.focus();
  };

  document.addEventListener('contextmenu', (e) => {
    const area = e.target.closest('[data-context-menu]');
    if (!area) return;
    e.preventDefault();
    const item = e.target.closest('[data-context-item]');
    show(area, item, e.clientX, e.clientY, item || area);
  });
  // the open menu's keys run first and stop there: Bootstrap listens for dropdown keys on the document in the
  // capture phase and would open the first dropdown on the page, so this listens on the window, which comes before it
  window.addEventListener(
    'keydown',
    (e) => {
      if (!open) return;
      const list = items(open.menu);
      const at = list.indexOf(document.activeElement);
      let handled = true;
      if (e.key === 'Escape' || e.key === 'Tab') close();
      else if (e.key === 'ArrowDown' || e.key === 'ArrowUp')
        list[(at + (e.key === 'ArrowDown' ? 1 : -1) + list.length) % list.length]?.focus();
      else if (e.key === 'Home' || e.key === 'End') list[e.key === 'Home' ? 0 : list.length - 1]?.focus();
      else handled = false;
      if (handled) {
        e.preventDefault();
        e.stopPropagation();
      }
    },
    true,
  );
  document.addEventListener('keydown', (e) => {
    if (open) return;
    if (!(e.key === 'ContextMenu' || (e.shiftKey && e.key === 'F10'))) return;
    const area = e.target.closest?.('[data-context-menu]');
    if (!area) return;
    e.preventDefault();
    const item = e.target.closest('[data-context-item]');
    const r = (item || e.target).getBoundingClientRect();
    show(area, item, r.left + 12, r.bottom - 4, e.target);
  });
  document.addEventListener('click', (e) => {
    if (!open) return;
    const pick = e.target.closest('[role="menuitem"]');
    if (pick && open.menu.contains(pick)) {
      const { area, item } = open;
      close();
      area.dispatchEvent(new CustomEvent('ombri:context', { bubbles: true, detail: { action: pick.dataset.ctx, item } }));
    } else if (!open.menu.contains(e.target)) close(false);
  });
  addEventListener('scroll', () => close(false), { passive: true });
  addEventListener('resize', () => close(false));
}
