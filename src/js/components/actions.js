/**
 * Small page actions, switched on by data attributes:
 *   [data-history-back]  goes back a page, or to the dashboard when there is nothing to go back to
 *   [data-reload]        reloads the page
 *   [data-copy="id"]     copies the text of element #id and says so (data-copy-say sets what it says, for long text)
 *   [data-copy-text="…"] copies that text and says so (for values a page script writes)
 */
export function initActions({ toast }) {
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-history-back], [data-reload], [data-copy], [data-copy-text]');
    if (!el) return;
    if (el.hasAttribute('data-history-back')) {
      if (history.length > 1 && document.referrer) history.back();
      else location.href = 'index.html';
    } else if (el.hasAttribute('data-reload')) {
      location.reload();
    } else {
      const text = el.hasAttribute('data-copy-text')
        ? el.dataset.copyText
        : document.getElementById(el.dataset.copy)?.textContent.trim() || '';
      const done = () => toast(el.dataset.copySay || `Copied ${text}`);
      if (navigator.clipboard?.writeText)
        navigator.clipboard.writeText(text).then(done, () => toast('Copy didn’t work here: select the text instead'));
      else toast('Copy didn’t work here: select the text instead');
    }
  });
}
