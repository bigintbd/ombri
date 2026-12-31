/**
 * Signature field, switched on by markup: draw a signature with a mouse, pen or finger, or type it instead.
 *
 *   <div class="sig" data-signature data-signature-name="sig">
 *     <canvas class="sig-pad" aria-label="…" role="img"></canvas>
 *     … buttons with data-sig="undo", data-sig="clear", data-sig="type" (switches to typing) …
 *     <input type="hidden" name="…">   holds the signature as a PNG data URL, or "typed:" and the name
 *   </div>
 *
 * Strokes follow the pen's pressure where the device reports it, are drawn in the ink colour of the scheme
 * and are kept as points, so the pad is drawn again sharp after a resize or a scheme change. Undo takes off the
 * last stroke. Typing is the way for keyboard and screen reader users: a text field whose name is shown in a
 * handwriting style. A change fires "ombri:signature" with detail { empty, typed }.
 */
import { $, $$ } from '../core/dom.js';

/** Switches on every [data-signature] on the page */
export function initSignatures() {
  $$('[data-signature]').forEach((box) => {
    const pad = $('.sig-pad', box);
    const out = $('input[type="hidden"]', box);
    const typed = $('.sig-typed', box);
    const typeField = $('.sig-type input', box);
    const ctx = pad.getContext('2d');
    const strokes = [];
    let current = null;

    const ink = () => getComputedStyle(box).getPropertyValue('--sig-ink').trim() || getComputedStyle(box).color;
    const fit = () => {
      const r = pad.getBoundingClientRect();
      const dpr = devicePixelRatio || 1;
      pad.width = Math.round(r.width * dpr);
      pad.height = Math.round(r.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      paint();
    };
    // points are kept as shares of the pad's size, so a resize keeps the signature's shape
    function paint() {
      const r = pad.getBoundingClientRect();
      ctx.clearRect(0, 0, r.width, r.height);
      ctx.strokeStyle = ink();
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      strokes.forEach((s) => {
        for (let k = 1; k < s.length; k++) {
          const a = s[k - 1];
          const b = s[k];
          ctx.lineWidth = 1.2 + 2.6 * b.p;
          ctx.beginPath();
          ctx.moveTo(a.x * r.width, a.y * r.height);
          ctx.lineTo(b.x * r.width, b.y * r.height);
          ctx.stroke();
        }
      });
    }
    const changed = () => {
      const empty = !strokes.length && !(typeField && typeField.value.trim() && box.classList.contains('is-typing'));
      box.classList.toggle('is-empty', empty);
      if (box.classList.contains('is-typing')) out.value = typeField.value.trim() ? `typed:${typeField.value.trim()}` : '';
      else out.value = strokes.length ? pad.toDataURL('image/png') : '';
      box.dispatchEvent(
        new CustomEvent('ombri:signature', { bubbles: true, detail: { empty, typed: box.classList.contains('is-typing') } }),
      );
    };
    const at = (e) => {
      const r = pad.getBoundingClientRect();
      return {
        x: (e.clientX - r.left) / r.width,
        y: (e.clientY - r.top) / r.height,
        p: e.pressure && e.pointerType === 'pen' ? e.pressure : 0.5,
      };
    };

    pad.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      e.preventDefault();
      pad.setPointerCapture(e.pointerId);
      current = [at(e)];
      strokes.push(current);
    });
    pad.addEventListener('pointermove', (e) => {
      if (!current) return;
      // the browser may group several points into one event: use them all for a smooth line
      const points = e.getCoalescedEvents ? e.getCoalescedEvents() : [e];
      points.forEach((pt) => current.push(at(pt)));
      paint();
    });
    const end = () => {
      if (!current) return;
      if (current.length === 1) current.push({ ...current[0], x: current[0].x + 0.002 });
      current = null;
      paint();
      changed();
    };
    pad.addEventListener('pointerup', end);
    pad.addEventListener('pointercancel', end);

    box.addEventListener('click', (e) => {
      const b = e.target.closest('[data-sig]');
      if (!b) return;
      if (b.dataset.sig === 'undo') strokes.pop();
      else if (b.dataset.sig === 'clear') {
        strokes.length = 0;
        if (typeField) typeField.value = '';
        if (typed) typed.textContent = '';
      } else if (b.dataset.sig === 'type') {
        const on = !box.classList.contains('is-typing');
        box.classList.toggle('is-typing', on);
        b.setAttribute('aria-pressed', String(on));
        if (on) typeField?.focus();
        else pad.focus();
      }
      paint();
      changed();
    });
    typeField?.addEventListener('input', () => {
      typed.textContent = typeField.value;
      changed();
    });

    if ('ResizeObserver' in window) new ResizeObserver(fit).observe(pad);
    else fit();
    // a scheme change brings a new ink colour
    new MutationObserver(paint).observe(document.documentElement, { attributes: true, attributeFilter: ['data-scheme', 'data-bs-theme'] });
    changed();
  });
}
