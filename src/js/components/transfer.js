/**
 * Transfer list: [data-transfer] holds two .xfer-pane lists of checkboxes and .xfer-ctl buttons
 * ([data-xfer="add|add-all|remove|remove-all"]). Ticked items move across; a search field in each pane
 * filters it; counts show in .xfer-n; the chosen values go into the hidden input named by data-name.
 */
import { $, $$ } from '../core/dom.js';

/** Switches on every [data-transfer] inside scope */
export function initTransfers({ toast, scope = document } = {}) {
  $$('[data-transfer]', scope).forEach((box) => {
    const [from, to] = $$('.xfer-pane', box);
    if (!from || !to) return;
    const hidden = $('input[type="hidden"]', box);
    const live = $('.xfer-live', box);
    const lists = { from: $('.xfer-list', from), to: $('.xfer-list', to) };

    const items = (pane) => $$('.xfer-item', pane);
    const shown = (pane) => items(pane).filter((li) => !li.hidden);
    const sync = () => {
      for (const pane of [from, to]) {
        const all = items(pane);
        const n = $('.xfer-n', pane);
        if (n) n.textContent = `${all.filter((li) => $('input', li).checked).length} of ${all.length} ticked`;
        $('.xfer-empty', pane)?.toggleAttribute('hidden', shown(pane).length > 0);
      }
      const pick = (dir) => items(dir === 'add' ? from : to).some((li) => !li.hidden && $('input', li).checked);
      const any = (pane) => shown(pane).length > 0;
      $$('[data-xfer]', box).forEach((b) => {
        const a = b.dataset.xfer;
        b.disabled = a === 'add' ? !pick('add') : a === 'remove' ? !pick('remove') : a === 'add-all' ? !any(from) : !any(to);
      });
      if (hidden)
        hidden.value = items(to)
          .map((li) => li.dataset.value)
          .join(',');
    };
    const move = (src, dst, all) => {
      const list = dst === to ? lists.to : lists.from;
      const moving = shown(src).filter((li) => all || $('input', li).checked);
      moving.forEach((li) => {
        $('input', li).checked = false;
        list.append(li);
      });
      [...list.children].sort((a, b) => Number(a.dataset.order) - Number(b.dataset.order)).forEach((li) => list.append(li));
      const msg = `${moving.length} ${moving.length === 1 ? 'item' : 'items'} moved to ${$('.xfer-h b', dst).textContent}`;
      if (live) live.textContent = msg;
      if (moving.length) toast?.(msg);
      filter(dst);
      sync();
    };
    const filter = (pane) => {
      const q = ($('input[type="search"]', pane)?.value || '').trim().toLowerCase();
      items(pane).forEach((li) => {
        li.hidden = q !== '' && !li.textContent.toLowerCase().includes(q);
      });
    };

    items(box).forEach((li, i) => {
      li.dataset.order = String(i);
    });
    box.addEventListener('change', sync);
    [from, to].forEach((pane) =>
      $('input[type="search"]', pane)?.addEventListener('input', () => {
        filter(pane);
        sync();
      }),
    );
    box.addEventListener('dblclick', (e) => {
      const li = e.target.closest('.xfer-item');
      if (!li) return;
      $('input', li).checked = true;
      li.closest('.xfer-pane') === from ? move(from, to) : move(to, from);
    });
    $$('[data-xfer]', box).forEach((b) =>
      b.addEventListener('click', () => {
        const a = b.dataset.xfer;
        if (a === 'add') move(from, to);
        else if (a === 'add-all') move(from, to, true);
        else if (a === 'remove') move(to, from);
        else move(to, from, true);
      }),
    );
    sync();
  });
}
