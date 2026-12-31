/**
 * Card actions, switched on by buttons inside a .card:
 *
 *   [data-card="collapse"]     folds the card's body away and back (aria-expanded on the button)
 *   [data-card="refresh"]      shows the card's loading shimmer, then says it is up to date
 *   [data-card="full"]         opens the card over the whole page and back; Escape closes it too
 *   [data-card="remove"]       takes the card off the page, with Undo in the toast
 *
 * The part that folds is the card's .card-fold (give the collapse button aria-controls with its id). A card says
 * what it is through aria-labelledby or its first heading, so the toasts can name it. Each action fires "ombri:card" on the
 * card with detail { action }.
 *
 * Icons used here: i-maximize-2 i-minimize-2
 */
import { $, $$, icon, render } from '../core/dom.js';
import { loading } from './states.js';

/** Wires the [data-card] buttons in every card: one listener on the document, so cards drawn later work too */
export function initCards({ toast }) {
  const titleOf = (card) => {
    const by = card.getAttribute('aria-labelledby');
    return ((by && document.getElementById(by)) || $('h2, h3', card))?.textContent.trim() || 'Card';
  };
  const fire = (card, action) => card.dispatchEvent(new CustomEvent('ombri:card', { bubbles: true, detail: { action } }));
  const bodyOf = (card) => $('.card-fold', card) || null;
  let full = null;

  const setFull = (card, on, btn) => {
    card.classList.toggle('card-full', on);
    document.documentElement.classList.toggle('has-full-card', on);
    btn?.setAttribute('aria-pressed', String(on));
    if (btn) {
      btn.setAttribute('aria-label', on ? 'Close full screen' : 'Full screen');
      render(btn, icon(on ? 'minimize-2' : 'maximize-2'));
    }
    full = on ? card : null;
    (btn || card).focus?.();
  };

  document.addEventListener('click', async (e) => {
    const btn = e.target.closest('.card [data-card]');
    if (!btn) return;
    const card = btn.closest('.card');
    const name = titleOf(card);
    const act = btn.dataset.card;
    if (act === 'collapse') {
      const open = btn.getAttribute('aria-expanded') !== 'false';
      btn.setAttribute('aria-expanded', String(!open));
      card.classList.toggle('card-folded', open);
      const body = bodyOf(card);
      if (body) body.hidden = open;
      fire(card, open ? 'collapse' : 'expand');
    } else if (act === 'refresh') {
      if (btn.getAttribute('aria-busy') === 'true') return;
      btn.setAttribute('aria-busy', 'true');
      await loading(card, 900);
      btn.removeAttribute('aria-busy');
      toast(`${name} is up to date`);
      fire(card, 'refresh');
    } else if (act === 'full') {
      setFull(card, !card.classList.contains('card-full'), btn);
      fire(card, card.classList.contains('card-full') ? 'full' : 'restore');
    } else if (act === 'remove') {
      const slot = card.parentElement.matches('[class*="col"]') ? card.parentElement : card;
      const next = slot.nextElementSibling || slot.previousElementSibling;
      slot.hidden = true;
      fire(card, 'remove');
      ($('button, a, [tabindex="0"]', next || document.body) || document.body).focus?.();
      toast(`${name} removed`, {
        undo: () => {
          slot.hidden = false;
          $('[data-card="remove"]', card)?.focus();
        },
      });
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && full) setFull(full, false, $('[data-card="full"]', full));
  });
  // cards with a fold body start open
  $$('.card [data-card="collapse"]').forEach((b) => b.setAttribute('aria-expanded', b.getAttribute('aria-expanded') || 'true'));
}
