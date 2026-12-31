/**
 * Attachments shared by Email and Chat: a preview dialog for a file and a sample download.
 * Files are { name, size, kind: 'pdf' | 'image' | 'sheet' }. The sample download is a short text file, since
 * the demo has no real files behind its attachments.
 *
 *   FILE_ICON             icon name for each kind
 *   openFile(modal, f, from)   fill the preview dialog (.modal with a .modal-body and a [data-file-save] button) and show it
 *   saveFile(f)           download a small sample in place of the file
 */
const { dom, toast } = window.Ombri;
const { $, html, render, icon } = dom;

export const FILE_ICON = { pdf: 'file-text', image: 'image', sheet: 'file-spreadsheet' };
const KIND = { pdf: 'PDF document', image: 'Picture', sheet: 'Spreadsheet' };

export function saveFile(f) {
  const text = `Ombri sample attachment\n\n${f.name} (${f.size}) is part of the demo data. In your app this button downloads the real file.\n`;
  const url = URL.createObjectURL(new Blob([text], { type: 'text/plain;charset=utf-8' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${f.name}.txt` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`${f.name} saved as a sample`);
}

/** A drawing that stands in for the file's first page */
function face(f) {
  if (f.kind === 'image') return html`<div class="fp-img" aria-hidden="true"><i></i><i></i><i></i></div>`;
  if (f.kind === 'sheet')
    return html`<div class="fp-sheet" aria-hidden="true">
      ${Array.from({ length: 36 }, (_, i) => html`<i class="${i < 6 ? 'h' : ''}"></i>`)}
    </div>`;
  return html`<div class="fp-doc" aria-hidden="true"><b></b>${Array.from({ length: 9 }, () => html`<i></i>`)}</div>`;
}

export function openFile(modal, f, from = '') {
  render(
    $('.modal-body', modal),
    html`<div class="fp">
      <div class="fp-page">${face(f)}</div>
      <div class="fp-meta">
        <span class="mail-fi ${f.kind}" aria-hidden="true">${icon(FILE_ICON[f.kind])}</span>
        <span class="fp-t"><b>${f.name}</b><small>${KIND[f.kind] || 'File'} · ${f.size}${from ? ` · ${from}` : ''}</small></span>
      </div>
    </div>`,
  );
  render($('.modal-title', modal), f.name);
  $('[data-file-save]', modal).onclick = () => saveFile(f);
  window.bootstrap.Modal.getOrCreateInstance(modal).show();
}
