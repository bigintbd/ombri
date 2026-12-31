/**
 * Dialogs and overlays page (UI > Components > Overlays). The right-click menu comes from
 * components/context.js; this file says what each pick would do to the file it was opened on. The picture
 * viewer's set is drawn here from the shop's products; the viewer itself is components/lightbox.js.
 */
import { PRODUCTS, art } from '../apps/shop.js';

const { dom, toast } = window.Ombri;
const { $, html, render } = dom;

/* ---------- Picture viewer: the spring collection, each picture a button that opens it large ---------- */
render(
  $('#ovGallery'),
  html`${PRODUCTS.slice(0, 8).map(
    (p) =>
      html`<li>
        <button
          type="button"
          class="lbx-pic"
          data-lightbox="spring"
          data-caption="${`${p.name}, ${p.cat}`}"
          aria-label="${`Open ${p.name} large`}"
        >
          ${art(p)}
        </button>
      </li>`,
  )}`,
);

const SAY = {
  open: (n) => `Opening ${n}`,
  rename: (n) => `Rename ${n}: a sample action`,
  copy: (n) => `${n} duplicated`,
  download: (n) => `Downloading ${n}`,
};

const files = $('[data-context-menu="fileMenu"]');
files.addEventListener('ombri:context', (e) => {
  const { action, item } = e.detail;
  const name = item ? item.dataset.contextName : 'the file';
  if (action === 'trash') {
    const li = item.parentElement;
    const at = li.nextElementSibling;
    li.remove();
    toast(`${name} moved to the trash`, {
      undo: () => {
        files.insertBefore(li, at);
        item.focus();
      },
    });
    return;
  }
  toast(SAY[action](name));
});
