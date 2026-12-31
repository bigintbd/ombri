/**
 * Server paging for a data table (the `server` option of Ombri.table): each page, sort, search and filter is
 * asked of a function, which usually calls a server, so the browser only ever holds one page of rows.
 *
 *   server({ page, size, sort, q, filter, filters, signal }) -> Promise<{ rows, total }>
 *     page     the page wanted, from 1                 size     rows per page
 *     sort     [{ key, dir: 'asc' | 'desc' }], the first one leads (several with multiSort)
 *     q        what is in the search box, trimmed      filter   the filter's choice ('' for its first, "any")
 *     filters  { columnKey: value } from the column filters
 *     signal   an AbortSignal: a newer request cancels the one before, so a slow answer never replaces a newer one
 *   It returns this page's rows and how many rows match in all. A rejected promise shows the message with a
 *   Try again button.
 *
 * serverSource(fetchRows, redraw) keeps the newest request and its answer; the table calls want(query) each
 * time it draws and gets back what to show: { rows, total, status: 'loading' | 'done' | 'error', error }.
 * While a page loads the rows of the last one stay, dimmed, so the table doesn't jump.
 */
import { t } from '../core/i18n.js';

export function serverSource(fetchRows, redraw) {
  let asked = null; // the query of the newest request, as JSON
  let ctrl = null;
  let last = { rows: [], total: 0 };
  let status = 'loading';
  let error = '';

  function load(query, json) {
    ctrl?.abort();
    ctrl = new AbortController();
    const mine = ctrl;
    asked = json;
    status = 'loading';
    error = '';
    Promise.resolve()
      .then(() => fetchRows({ ...query, signal: mine.signal }))
      .then(
        (res) => {
          if (mine !== ctrl) return;
          last = { rows: res.rows || [], total: Number(res.total) || 0 };
          status = 'done';
          redraw();
        },
        (err) => {
          if (mine !== ctrl || err?.name === 'AbortError') return;
          status = 'error';
          error = err?.message || t('dt.serverError');
          redraw();
        },
      );
  }

  return {
    want(query) {
      const json = JSON.stringify(query);
      if (json !== asked) load(query, json);
      return { ...last, status, error };
    },
    // ask again for the same rows (after an error, or when the data changed on the server)
    retry(query) {
      load(query, JSON.stringify(query));
    },
  };
}
