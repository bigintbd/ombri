/**
 * Alerts and toasts page (UI > Components > Alerts and toasts). Bootstrap closes alerts and toasts
 * from data-bs-dismiss; this file wires the action buttons, the page toast demos and the corner toasts.
 */
const { dom, toast } = window.Ombri;
const { Alert, Toast } = window.bootstrap;
const { $, $$, html, render } = dom;

/* ---------- Action buttons inside an alert: close it and say what happened ---------- */
$$('[data-dismiss-toast]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const box = btn.closest('.alert');
    toast(btn.dataset.dismissToast);
    if (box) Alert.getOrCreateInstance(box).close();
  });
});

/* ---------- Ombri's page toast, plain and with Undo ---------- */
$('[data-page-toast]').addEventListener('click', (e) => toast(e.currentTarget.dataset.pageToast));
$('[data-page-toast-undo]').addEventListener('click', () => {
  toast('Draft deleted', { undo: () => toast('Draft restored') });
});

/* ---------- A Bootstrap toast in the chosen corner ---------- */
const NAMES = {
  'top-start': 'top start',
  'top-center': 'top centre',
  'top-end': 'top end',
  'bottom-start': 'bottom start',
  'bottom-center': 'bottom centre',
  'bottom-end': 'bottom end',
};
$$('[data-corner]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const where = btn.dataset.corner;
    const box = $(`[data-corner-box="${where}"]`);
    const el = document.createElement('div');
    el.className = 'toast';
    el.setAttribute('role', 'status');
    el.setAttribute('aria-live', 'polite');
    render(
      el,
      html`<div class="toast-body alert-i">
        <div>Shown at the ${NAMES[where]}.</div>
        <button type="button" class="btn-close" data-bs-dismiss="toast" aria-label="Close"></button>
      </div>`,
    );
    box.appendChild(el);
    el.addEventListener('hidden.bs.toast', () => el.remove());
    Toast.getOrCreateInstance(el, { delay: 3000 }).show();
  });
});
