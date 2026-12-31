/**
 * Docs, Modals and menus page: what each pick in the right-click menu would do to the file it was opened on.
 */
const { toast, dom } = window.Ombri;
const { $ } = dom;

// #region context
const files = $('#dxFiles');
files.addEventListener('ombri:context', (e) => {
  const { action, item } = e.detail;
  const name = item ? item.dataset.contextName : 'the file';
  toast(`${action === 'rename' ? 'Rename' : 'Download'} ${name}`);
});
// #endregion context
