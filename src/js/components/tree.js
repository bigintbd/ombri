/**
 * Tree view, switched on by markup: a list of lists that folds open and shut, with ticks that pass up and down.
 *
 *   <ul class="tree" role="tree" aria-label="…" data-tree>
 *     <li role="treeitem" aria-expanded="true"><span class="tree-row">…label…</span>
 *       <ul role="group"> <li role="treeitem"><span class="tree-row">…</span></li> … </ul>
 *     </li>
 *   </ul>
 *   data-tree="check"   every row has a tick box; ticking a folder ticks all inside it, and a folder with only
 *                       some ticked shows a dash (aria-checked="mixed")
 *
 * Keyboard as the ARIA tree pattern: up and down move between visible rows, right opens a folder or steps into
 * it, left shuts it or steps out to its parent, Home and End go to the first and last rows, Enter opens or shuts,
 * Space ticks. A click on a row's arrow opens or shuts it; a click on its tick box ticks it. One row at a time
 * takes Tab (roving tabindex). A change fires "ombri:tree" on the tree with detail { item, checked, expanded }.
 */
import { $, $$ } from '../core/dom.js';

/** Switches on every [data-tree] inside scope */
export function initTrees(scope = document) {
  $$('[data-tree]', scope).forEach((tree) => {
    if (tree.dataset.treeOn) return;
    tree.dataset.treeOn = '1';
    const check = tree.dataset.tree === 'check';
    const rowOf = (li) => $(':scope > .tree-row', li);
    const kids = (li) => $$(':scope > [role="group"] > [role="treeitem"]', li);
    const visible = () =>
      $$('[role="treeitem"]', tree).filter((li) => !li.parentElement.closest('[role="treeitem"][aria-expanded="false"]'));

    // an arrow on each folder and a tick box on each row, drawn here so the markup stays plain
    $$('[role="treeitem"]', tree).forEach((li) => {
      const row = rowOf(li);
      const folder = li.hasAttribute('aria-expanded');
      const arrow = document.createElement('span');
      arrow.className = folder ? 'tree-arrow' : 'tree-arrow tree-leaf';
      arrow.setAttribute('aria-hidden', 'true');
      row.prepend(arrow);
      if (check) {
        if (!li.hasAttribute('aria-checked')) li.setAttribute('aria-checked', 'false');
        const box = document.createElement('span');
        box.className = 'tree-box';
        box.setAttribute('aria-hidden', 'true');
        arrow.after(box);
      }
      li.tabIndex = -1;
    });
    const first = $('[role="treeitem"]', tree);
    if (first) first.tabIndex = 0;

    const focus = (li) => {
      $$('[role="treeitem"][tabindex="0"]', tree).forEach((x) => {
        x.tabIndex = -1;
      });
      li.tabIndex = 0;
      li.focus();
    };
    const toggle = (li, open = li.getAttribute('aria-expanded') !== 'true') => {
      if (!li.hasAttribute('aria-expanded')) return;
      li.setAttribute('aria-expanded', String(open));
      tree.dispatchEvent(new CustomEvent('ombri:tree', { bubbles: true, detail: { item: li, expanded: open } }));
    };
    // a tick passes down to everything inside, then each folder above works out its own state
    const tick = (li, on) => {
      [li, ...$$('[role="treeitem"]', li)].forEach((x) => x.setAttribute('aria-checked', String(on)));
      let up = li.parentElement.closest('[role="treeitem"]');
      while (up) {
        const states = kids(up).map((k) => k.getAttribute('aria-checked'));
        up.setAttribute(
          'aria-checked',
          states.every((s) => s === 'true') ? 'true' : states.every((s) => s === 'false') ? 'false' : 'mixed',
        );
        up = up.parentElement.closest('[role="treeitem"]');
      }
      tree.dispatchEvent(new CustomEvent('ombri:tree', { bubbles: true, detail: { item: li, checked: on } }));
    };

    tree.addEventListener('click', (e) => {
      const li = e.target.closest('[role="treeitem"]');
      if (!li || !tree.contains(li)) return;
      const row = rowOf(li);
      if (!row.contains(e.target)) return;
      focus(li);
      if (check && e.target.closest('.tree-box')) tick(li, li.getAttribute('aria-checked') !== 'true');
      else if (li.hasAttribute('aria-expanded')) toggle(li);
      else if (check) tick(li, li.getAttribute('aria-checked') !== 'true');
    });
    tree.addEventListener('keydown', (e) => {
      const li = e.target.closest('[role="treeitem"]');
      if (!li) return;
      const rows = visible();
      const at = rows.indexOf(li);
      const ltr = getComputedStyle(tree).direction !== 'rtl';
      const inward = ltr ? 'ArrowRight' : 'ArrowLeft';
      const outward = ltr ? 'ArrowLeft' : 'ArrowRight';
      const open = li.getAttribute('aria-expanded');
      let next = null;
      if (e.key === 'ArrowDown') next = rows[at + 1];
      else if (e.key === 'ArrowUp') next = rows[at - 1];
      else if (e.key === 'Home') next = rows[0];
      else if (e.key === 'End') next = rows[rows.length - 1];
      else if (e.key === inward) {
        if (open === 'false') toggle(li, true);
        else if (open === 'true') next = kids(li)[0];
      } else if (e.key === outward) {
        if (open === 'true') toggle(li, false);
        else next = li.parentElement.closest('[role="treeitem"]');
      } else if (e.key === 'Enter') toggle(li);
      else if (e.key === ' ' && check) tick(li, li.getAttribute('aria-checked') !== 'true');
      else return;
      e.preventDefault();
      if (next) focus(next);
    });
  });
}
