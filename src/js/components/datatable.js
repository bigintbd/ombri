/**
 * Data table, exposed as Ombri.table(host, opts): a native table with a search box, an optional filter,
 * sortable columns, row selection, a menu of row actions, paging, a sticky header and an empty state.
 *
 * opts: {
 *   label,                     the table's name (caption for screen readers)
 *   columns: [{ key, label, sort, align: 'end', cell(row) -> Node | text, sortValue(row), hide: 'sm' | 'md' }],
 *   rows, rowKey: 'id', pageSize: 6,
 *   search: { placeholder, keys: ['name'] },
 *   filter: { key, label, options: ['All', …] },
 *   select: true,
 *   actions(row) -> [{ id, label, icon, danger }],  onAction(id, row),
 *   empty: { title, text },
 *   pageSizes: [10, 25, 50],          a "Rows per page" choice in the footer (pageSize is the first choice)
 *   columnsMenu: true,                a Columns menu that shows and hides columns; a column with
 *                                     toggle: false always shows, one with hidden: true starts hidden
 *   csv: 'orders.csv',                an Export button that downloads the rows in view (search, filter and
 *                                     sort applied) as CSV; a column's csv(row) gives its text, else row[key]
 *   export: 'orders' | true | { file, title, formats: ['csv', 'xlsx', 'pdf', 'print'] }
 *                                     an Export menu with the same rows as CSV, an Excel workbook, a PDF or a
 *                                     print view (components/datatable-export.js); it takes the place of csv
 *   bulk: [{ id, label, icon, danger }], onBulk(id, rows)   buttons that act on the selected rows (the
 *                                     selection clears once the action runs)
 *   expand(row) -> Node,              a button on each row that opens a detail row under it
 *   density: true,                    Compact / Default / Roomy buttons that change the row height
 *   columnFilters: true,              a row of filters under the header: a column's filter is 'text' (contains)
 *                                     or 'select' (exact; options from column.options or the values in the rows)
 *   column.edit: 'text' | 'number' | 'select', column.options, column.validate(value) -> message | '',
 *   onEdit(row, key, value)           the cell opens a field when its value is pressed; Enter or leaving the
 *                                     field saves, Escape cancels
 *   groupBy: key, groupLabel(value), groupOrder: [values]
 *                                     rows under a heading row for each value, which folds the group away
 *
 *   resizable: true,                  a handle on each heading's edge: drag it, or focus it and press the left
 *                                     and right arrows, to change the column's width; double-click fits the
 *                                     column to its content
 *   reorder: true,                    drag a heading onto another to move the column; with a heading's button or
 *                                     handle focused, Alt with the left or right arrow moves it too
 *   rowDrag: true, onRowMove(rows)    a grip on each row: drag it, or focus it and press the up and down arrows,
 *                                     to move the row; onRowMove gets every row in its new order. Moving is off
 *                                     while a search, filter, sort or group is on, since the order then isn't
 *                                     the table's own
 *   infinite: true | { batch: 20, total, fetch(from, count) -> Promise<rows>, delay: 450 }
 *                                     rows come in a batch at a time as the box scrolls near its end, in place of
 *                                     pages; with fetch, each batch is asked for (from a server, say) until there
 *                                     are total rows. A "Load more" button does the same from the keyboard
 *   tree: true | { children: 'children', open: [rowKeys] }
 *                                     rows hold rows under them (row.children); the first column shows a button that
 *                                     opens and closes each branch (the right and left arrows do too), indented by
 *                                     depth. Sorting sorts each level; a search or filter keeps the rows that match
 *                                     and the branches that lead to them, opened. Not with groupBy, rowDrag or
 *                                     infinite
 *   virtual: true | { overscan: 8 }   only the rows in sight (and a few either side) are in the page, so tens of
 *                                     thousands of rows scroll smoothly in a box, in place of pages. Each row is
 *                                     the same height. Not with groupBy, expand, rowDrag or infinite
 *   pin: 1,                           the first so many columns (after the grip, details and select columns) stay
 *                                     put while the table scrolls sideways, and so does the actions column
 *   multiSort: true,                  Shift with a heading's click adds it as a further sort (1, 2, 3 by the label)
 *   column.total: 'sum' | 'avg' | 'count' | (rows) -> text, column.totalFormat(value) -> text
 *                                     a totals row under the table, worked out from every row in view
 *   server({ page, size, sort, q, filter, filters, signal }) -> Promise<{ rows, total }>
 *                                     each page, sort, search and filter is asked of this function (a server,
 *                                     usually), so only one page of rows is ever in the browser; the last page
 *                                     stays, dimmed, while the next loads, and a failed request offers Try again.
 *                                     Give column filters their options (column.options), since one page can't
 *                                     list them. Not with tree, virtual, infinite, groupBy or rowDrag; see
 *                                     datatable-server.js
 *   views: { key, presets: [{ name, state }] }
 *                                     a View menu that keeps the search, filters, sorts, columns, widths, row
 *                                     height and rows per page under a name, in the browser; see datatable-views.js
 *   cells: true,                      the table is a grid: the arrow keys move between cells, Shift picks a block,
 *                                     Control or Command with C copies it as tab-separated text (a column's
 *                                     copy(row) gives its text, else csv(row), else row[key]); see datatable-cells.js
 * }
 * Returns { setRows(rows), refresh(), reload(), picked(), csv(), edit(rowKey, columnKey), openAll(open),
 * state(), setState(state) } (reload asks a server table for its page again; state and setState read and set
 * what a saved view holds).
 *
 * Icons used here: i-search i-chevron-down i-chevrons-up-down i-ellipsis i-search-x i-chevron-left i-chevron-right
 * i-columns-3 i-download i-rows-2 i-rows-3 i-rows-4 i-pencil i-grip-vertical i-refresh-cw
 * i-file-text i-file-spreadsheet i-file-type i-printer
 */
import { $, $$, html, raw, render, icon, spinner, reducedMotion, onResize } from '../core/dom.js';
import { t, num } from '../core/i18n.js';
import { applyShapes } from '../core/shapes.js';
import { cellGrid } from './datatable-cells.js';
import { serverSource } from './datatable-server.js';
import { savedViews } from './datatable-views.js';
import { exportTable, FORMATS } from './datatable-export.js';

const EXP_ICON = { csv: 'file-text', xlsx: 'file-spreadsheet', pdf: 'file-type', print: 'printer' };

let tables = 0;
const MIN_W = 56;
const MAX_W = 640;

/** Draws a data table into host from opts (see the header above); returns its controller */
export function dataTable(host, opts) {
  const n = ++tables;
  const cols = opts.columns;
  const inf = opts.infinite ? { batch: 20, delay: 450, ...(opts.infinite === true ? {} : opts.infinite) } : null;
  const tree =
    opts.tree && !opts.groupBy && !opts.rowDrag && !inf ? { children: 'children', ...(opts.tree === true ? {} : opts.tree) } : null;
  const virt =
    opts.virtual && !inf && !opts.groupBy && !opts.expand && !opts.rowDrag
      ? { overscan: 8, ...(opts.virtual === true ? {} : opts.virtual) }
      : null;
  // export: 'orders' (a file name), true (the table's label) or { file, title, formats }
  const exp = opts.export
    ? {
        file: typeof opts.export === 'string' ? opts.export : opts.export.file || opts.label,
        title: opts.export.title || opts.label,
        formats: (opts.export.formats || FORMATS).filter((f) => FORMATS.includes(f)),
      }
    : null;
  const srv = opts.server && !tree && !virt && !inf && !opts.groupBy && !opts.rowDrag ? serverSource(opts.server, () => draw()) : null;
  const seen = new Map(); // a server table's rows by key, from every page loaded, so picks outlive the page
  const state = {
    q: '',
    filter: opts.filter ? opts.filter.options[0] : '',
    sorts: [], // [{ i, dir }], the first one leads
    page: 1,
    picked: new Set(),
    open: new Set(),
    closed: new Set(),
    cf: {},
    editing: null,
    density: 'default',
    off: new Set(cols.map((c, i) => (c.hidden ? i : -1)).filter((i) => i >= 0)),
    order: cols.map((c, i) => i), // the columns in the order they show
    w: {}, // widths in px, once a column has been resized
    loaded: inf ? inf.batch : 0,
    rowH: 0, // a row's height, measured once rows are drawn
    tOpen: new Set(tree?.open || []), // branches open in a tree
    tMeta: new Map(), // per row key in a tree: { level, n (rows under it on show), open }
    vFrom: -1,
    loading: false,
  };
  let rows = opts.rows;
  let size = opts.pageSize || (opts.pageSizes && opts.pageSizes[0]) || 6;
  const key = (r) => String(r[opts.rowKey || 'id']);
  const hideCls = (c) => [c.hide ? `dt-hide-${c.hide}` : '', state.off.has(cols.indexOf(c)) ? 'dt-off' : ''].join(' ').trim();
  const lead = (opts.expand ? 1 : 0) + (opts.rowDrag ? 1 : 0);
  const ordered = () => state.order.map((i) => [cols[i], i]);
  const hasTotals = cols.some((c) => c.total);
  const name = (r) => r[cols[0].key];

  render(
    host,
    html`<div class="dt${opts.pin ? ' dt-pinned' : ''}">
      <div class="dt-bar">
        ${
          opts.search
            ? html`<label class="dt-search"
                >${icon('search')}<span class="visually-hidden dt-search-l">${t('dt.searchIn', { label: opts.label })}</span
                ><input type="search" placeholder="${opts.search.placeholder || t('dt.search')}" autocomplete="off"
              /></label>`
            : ''
        }
        ${
          opts.filter
            ? html`<label class="dt-filter"
                ><span class="visually-hidden">${opts.filter.label}</span
                ><select>
                  ${opts.filter.options.map((o) => html`<option>${o}</option>`)}</select
                >${icon('chevron-down')}</label
              >`
            : ''
        }
        <span class="dt-picked" aria-live="polite"></span>
        ${
          opts.server
            ? html`<p class="dt-srverr" role="alert" hidden>
                <span></span><button type="button" class="btn btn-link btn-sm dt-retry" data-i18n="dt.retry">${t('dt.retry')}</button>
              </p>`
            : ''
        }
        <div class="dt-acts">
          ${
            opts.density
              ? html`<div class="dt-dens" role="group" aria-label="${t('dt.rowHeight')}" data-i18n-attr="aria-label:dt.rowHeight">
                  ${[
                    ['compact', 'rows-4'],
                    ['default', 'rows-3'],
                    ['roomy', 'rows-2'],
                  ].map(
                    ([v, ic]) =>
                      html`<button
                        type="button"
                        data-dens="${v}"
                        aria-pressed="${String(v === 'default')}"
                        aria-label="${t(`dt.dens.${v}Rows`)}"
                        title="${t(`dt.dens.${v}`)}"
                        data-i18n-attr="aria-label:dt.dens.${v}Rows;title:dt.dens.${v}"
                      >
                        ${icon(ic)}
                      </button>`,
                  )}
                </div>`
              : ''
          }
          ${
            opts.columnsMenu
              ? html`<div class="dropdown dt-cols">
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-neutral"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                    aria-expanded="false"
                  >
                    ${icon('columns-3')}<span data-i18n="dt.columns">${t('dt.columns')}</span>
                  </button>
                  <div class="dropdown-menu dropdown-menu-end pop dt-colmenu">
                    ${cols.map((c, i) =>
                      c.toggle === false
                        ? ''
                        : html`<label class="dropdown-item dt-colopt"
                            ><input
                              type="checkbox"
                              class="form-check-input"
                              data-col="${i}"
                              ${raw(state.off.has(i) ? '' : 'checked')}
                            />${c.label}</label
                          >`,
                    )}
                  </div>
                </div>`
              : ''
          }
          ${opts.csv && !exp ? html`<button type="button" class="btn btn-sm btn-outline-neutral dt-csv">${icon('download')}<span data-i18n="dt.export">${t('dt.export')}</span></button>` : ''}
          ${
            exp
              ? html`<div class="dropdown dt-exp">
                  <button type="button" class="btn btn-sm btn-outline-neutral" data-bs-toggle="dropdown" aria-expanded="false">
                    ${icon('download')}<span data-i18n="dt.export">${t('dt.export')}</span>
                  </button>
                  <div class="dropdown-menu dropdown-menu-end pop dt-expmenu">
                    <p class="dt-vhead" data-i18n="dt.exportAs">${t('dt.exportAs')}</p>
                    ${exp.formats.map(
                      (f) =>
                        html`<button type="button" class="dropdown-item" data-exp="${f}">
                          ${icon(EXP_ICON[f])}<span data-i18n="dt.fmt.${f}">${t(`dt.fmt.${f}`)}</span>
                        </button>`,
                    )}
                  </div>
                </div>`
              : ''
          }
        </div>
      </div>
      <div class="dt-scroll${inf ? ' dt-inf' : ''}${virt ? ' dt-virt' : ''}">
        <table class="table dt-t">
          <caption class="visually-hidden">
            ${opts.label}
          </caption>
          <thead></thead>
          <tbody class="v-list"></tbody>
          ${hasTotals ? html`<tfoot class="dt-totals"></tfoot>` : ''}
        </table>
        ${
          inf
            ? html`<div class="dt-loadmore">
                <button type="button" class="btn btn-sm btn-soft-neutral dt-more-btn">${t('dt.loadMore', { n: inf.batch })}</button>
                <p class="dt-more-wait" hidden></p>
              </div>`
            : ''
        }
      </div>
      <div class="dt-foot">
        <span class="dt-count tn"></span>
        ${
          opts.pageSizes && !inf && !virt
            ? html`<label class="dt-size"
                ><span data-i18n="dt.rowsPerPage">${t('dt.rowsPerPage')}</span
                ><select class="form-select form-select-sm">
                  ${opts.pageSizes.map((p) => html`<option ${raw(p === size ? 'selected' : '')}>${p}</option>`)}
                </select></label
              >`
            : ''
        }
        ${inf || virt ? '' : html`<nav class="dt-pager" aria-label="${t('dt.pages', { label: opts.label })}"></nav>`}
      </div>
      <p class="visually-hidden dt-say" aria-live="polite"></p>
      ${opts.rowDrag ? html`<p class="visually-hidden" id="dt${n}-grip" data-i18n="dt.gripHelp">${t('dt.gripHelp')}</p>` : ''}
      ${
        opts.resizable || opts.reorder
          ? html`<p class="visually-hidden" id="dt${n}-col">
              ${opts.resizable ? t('dt.resizeHelp') : ''}${opts.resizable && opts.reorder ? ' ' : ''}${opts.reorder ? t('dt.reorderHelp') : ''}
            </p>`
          : ''
      }
    </div>`,
  );

  const head = $('thead', host);
  const body = $('tbody', host);
  const foot = $('tfoot', host);
  const table = $('.dt-t', host);
  const scroller = $('.dt-scroll', host);
  const say = (text) => render($('.dt-say', host), text);
  let all = null;
  let grid = null; // cell keys (opts.cells), set up once the table is drawn
  let views = null; // saved views (opts.views)

  /* ---------- The header, drawn again when columns move, change width or show and hide ---------- */
  function drawHead() {
    const fixed = Object.keys(state.w).length > 0;
    table.classList.toggle('dt-fixed', fixed);
    if (fixed) table.style.setProperty('--dt-tw', `${tableWidth()}px`);
    render(
      head,
      html`<tr>
          ${opts.rowDrag ? html`<th class="dt-drag" scope="col"><span class="visually-hidden">${t('dt.move')}</span></th>` : ''}
          ${opts.expand ? html`<th class="dt-x" scope="col"><span class="visually-hidden">${t('dt.details')}</span></th>` : ''}
          ${
            opts.select
              ? html`<th class="dt-ck" scope="col">
                  <input type="checkbox" class="form-check-input dt-all" aria-label="${t('dt.selectPage')}" />
                </th>`
              : ''
          }
          ${ordered().map(
            ([c, i]) =>
              html`<th
                scope="col"
                class="${[c.align === 'end' ? 'end' : '', hideCls(c), opts.reorder ? 'dt-movable' : ''].join(' ').trim()}"
                data-col="${i}"
                ${raw(c.sort ? 'aria-sort="none"' : '')}
                ${raw(opts.reorder ? 'draggable="true"' : '')}
                ${raw(state.w[i] ? `data-var-dt-w="${state.w[i]}px"` : '')}
              >
                ${
                  c.sort
                    ? html`<button
                        type="button"
                        class="dt-sort"
                        data-i="${i}"
                        ${raw(opts.reorder && !opts.resizable ? `aria-describedby="dt${n}-col"` : '')}
                      >
                        ${c.label}${icon('chevrons-up-down')}<span class="dt-rank tn" hidden></span>
                      </button>`
                    : html`<span class="dt-thl">${c.label}</span>`
                }
                ${
                  opts.resizable
                    ? html`<span
                        class="dt-rz"
                        role="separator"
                        tabindex="0"
                        aria-orientation="vertical"
                        aria-label="${t('dt.colWidth', { label: c.label })}"
                        aria-describedby="dt${n}-col"
                        aria-valuemin="${MIN_W}"
                        aria-valuemax="${MAX_W}"
                        aria-valuenow="${Math.round(state.w[i] || 0)}"
                        data-rz="${i}"
                      ></span>`
                    : ''
                }
              </th>`,
          )}
          ${opts.actions ? html`<th class="dt-act" scope="col"><span class="visually-hidden">${t('dt.actions')}</span></th>` : ''}
        </tr>
        ${
          opts.columnFilters
            ? html`<tr class="dt-cf">
                ${opts.rowDrag ? html`<td class="dt-drag"></td>` : ''} ${opts.expand ? html`<td class="dt-x"></td>` : ''}
                ${opts.select ? html`<td class="dt-ck"></td>` : ''}
                ${ordered().map(
                  ([c, i]) =>
                    html`<td class="${hideCls(c)}" data-col="${i}">
                      ${
                        c.filter === 'select'
                          ? html`<select
                              class="form-select form-select-sm"
                              data-cf="${i}"
                              aria-label="${t('dt.filterCol', { label: c.label })}"
                            >
                              <option value="">${t('dt.all')}</option>
                              ${(c.options || [...new Set(rows.map((r) => r[c.key]))].sort()).map(
                                (o) => html`<option ${raw(String(state.cf[i] ?? '') === String(o) ? 'selected' : '')}>${o}</option>`,
                              )}
                            </select>`
                          : c.filter === 'text'
                            ? html`<input
                                type="search"
                                class="form-control form-control-sm"
                                data-cf="${i}"
                                placeholder="Filter"
                                aria-label="${t('dt.filterCol', { label: c.label })}"
                                autocomplete="off"
                                value="${state.cf[i] || ''}"
                              />`
                            : ''
                      }
                    </td>`,
                )}
                ${opts.actions ? html`<td class="dt-act"></td>` : ''}
              </tr>`
            : ''
        }`,
    );
    all = $('.dt-all', host);
    grid?.sync();
  }

  /* ---------- The rows in view: filters, search, sorts and groups ---------- */
  const matches = (r, q) =>
    (!opts.filter || state.filter === opts.filter.options[0] || String(r[opts.filter.key]) === state.filter) &&
    (!q || (opts.search.keys || cols.map((c) => c.key)).some((k) => String(r[k]).toLowerCase().includes(q))) &&
    Object.entries(state.cf).every(([i, v]) => {
      if (!v) return true;
      const c = cols[i];
      const cell = String(r[c.key] ?? '');
      return c.filter === 'select' ? cell === v : cell.toLowerCase().includes(v.toLowerCase());
    });
  const sortList = (list) => {
    if (!state.sorts.length) return list;
    const by = state.sorts.map(({ i, dir }) => [cols[i].sortValue || ((r) => r[cols[i].key]), dir]);
    return [...list].sort((a, b) => {
      for (const [val, dir] of by) {
        const x = val(a);
        const y = val(b);
        const d = typeof x === 'number' && typeof y === 'number' ? x - y : String(x).localeCompare(String(y));
        if (d) return d * dir;
      }
      return 0;
    });
  };
  // a tree, flattened to the rows on show: each level sorted on its own, closed branches left out
  const flatTree = (q) => {
    const filtering = Boolean(q) || (opts.filter && state.filter !== opts.filter.options[0]) || Object.values(state.cf).some(Boolean);
    const kidsOf = (r) => r[tree.children] || [];
    const has = (r) => matches(r, q) || kidsOf(r).some(has);
    const out = [];
    state.tMeta = new Map();
    const walk = (list, level) =>
      sortList(filtering ? list.filter(has) : list).forEach((r) => {
        const kids = filtering ? kidsOf(r).filter(has) : kidsOf(r);
        const open = kids.length > 0 && (filtering || state.tOpen.has(key(r)));
        state.tMeta.set(key(r), { level, n: kids.length, open });
        out.push(r);
        if (open) walk(kids, level + 1);
      });
    walk(rows, 1);
    return out;
  };
  const flatAll = (list) => list.flatMap((r) => [r, ...flatAll(r[tree.children] || [])]);
  const allRows = () => (tree ? flatAll(rows) : srv ? [...seen.values()] : rows);
  const rowOf = (k) => allRows().find((x) => key(x) === k);
  // what a server table asks for: the page, the sorts by column key, the search and the filters
  const query = () => ({
    page: state.page,
    size,
    sort: state.sorts.map(({ i, dir }) => ({ key: cols[i].key, dir: dir > 0 ? 'asc' : 'desc' })),
    q: state.q.trim(),
    filter: opts.filter && state.filter !== opts.filter.options[0] ? state.filter : '',
    filters: Object.fromEntries(
      Object.entries(state.cf)
        .filter(([, v]) => v)
        .map(([i, v]) => [cols[i].key, v]),
    ),
  });
  let answer = null; // a server table's latest answer, read by view() during a draw
  const view = () => {
    if (srv) return answer ? answer.rows : [];
    const q = state.q.trim().toLowerCase();
    if (tree) return flatTree(q);
    let list = sortList(rows.filter((r) => matches(r, q)));
    if (opts.groupBy) {
      const seen = [...new Set(list.map((r) => String(r[opts.groupBy])))];
      const order = opts.groupOrder
        ? [...opts.groupOrder.filter((g) => seen.includes(g)), ...seen.filter((g) => !opts.groupOrder.includes(g))]
        : seen;
      list = order.flatMap((g) => list.filter((r) => String(r[opts.groupBy]) === g));
    }
    return list;
  };
  // rows move only when the table shows its own order
  const canMove = () =>
    !state.q.trim() &&
    !state.sorts.length &&
    !opts.groupBy &&
    (!opts.filter || state.filter === opts.filter.options[0]) &&
    !Object.values(state.cf).some(Boolean);

  const shownText = (r, c) => (c.cell ? c.cell(r) : r[c.key]);
  // a cell's value as plain text, for copying and export: column.copy(row), else column.csv(row), else row[key]
  const plain = (r, c) => String((c.copy ? c.copy(r) : c.csv ? c.csv(r) : r[c.key]) ?? '');
  function cellOf(r, c, i, k) {
    if (!c.edit || !opts.onEdit) return shownText(r, c);
    const editing = state.editing && state.editing.k === k && state.editing.i === i;
    if (!editing)
      // the name starts with what the cell shows, then says what pressing does (no aria-label, so they match)
      return html`<button type="button" class="dt-editbtn" data-ed="${i}">
        <span>${shownText(r, c)}</span
        ><span class="visually-hidden">${t('dt.editCell', { label: c.label, name: name(r) })}</span>${icon('pencil')}
      </button>`;
    const err = state.editing.err || '';
    return html`<span class="dt-editbox">
      ${
        c.edit === 'select'
          ? html`<select class="form-select form-select-sm dt-editin" aria-label="${c.label} for ${name(r)}">
              ${c.options.map((o) => html`<option ${raw(String(o) === String(state.editing.v) ? 'selected' : '')}>${o}</option>`)}
            </select>`
          : html`<input
              class="form-control form-control-sm dt-editin${err ? ' is-invalid' : ''}"
              type="${c.edit === 'number' ? 'number' : 'text'}"
              value="${state.editing.v}"
              aria-label="${c.label} for ${name(r)}"
              ${raw(err ? `aria-invalid="true" aria-describedby="dt${n}-err"` : '')}
            />`
      }
      ${err ? html`<span class="dt-editerr" id="dt${n}-err">${err}</span>` : ''}
    </span>`;
  }

  const totalOf = (c, list) => {
    if (typeof c.total === 'function') return c.total(list);
    const nums = list.map((r) => Number(c.sortValue ? c.sortValue(r) : r[c.key])).filter((v) => !Number.isNaN(v));
    const v =
      c.total === 'count'
        ? list.length
        : c.total === 'avg'
          ? nums.reduce((s, x) => s + x, 0) / (nums.length || 1)
          : nums.reduce((s, x) => s + x, 0);
    return c.totalFormat ? c.totalFormat(v) : String(v);
  };

  // a tree row's first cell: its depth, and a button that opens and closes the rows under it
  function branch(r, k, content) {
    const m = state.tMeta.get(k) || { level: 1, n: 0, open: false };
    const under = (r[tree.children] || []).length;
    return html`<span class="dt-tree" data-var-l="${m.level - 1}"
      >${
        under
          ? html`<button
              type="button"
              class="dt-tbtn"
              data-tk="${k}"
              aria-expanded="${String(m.open)}"
              aria-label="${t(m.open ? 'dt.treeHide' : 'dt.treeShow', { n: under, name: name(r) })}"
            >
              ${icon('chevron-right')}
            </button>`
          : html`<span class="dt-tsp" aria-hidden="true"></span>`
      }<span class="dt-tc">${content}</span></span
    >`;
  }

  function draw() {
    if (srv) {
      answer = srv.want(query());
      answer.rows.forEach((r) => seen.set(key(r), r));
      table.setAttribute('aria-busy', String(answer.status === 'loading'));
      host.classList.toggle('dt-loading', answer.status === 'loading');
    }
    const list = view();
    let shown;
    let from = 0;
    let after = 0;
    if (srv) {
      // the server sends one page; once it has answered, a page past the end moves back to the last one
      const pages = Math.max(1, Math.ceil(answer.total / size));
      if (answer.status === 'done' && state.page > pages) {
        state.page = pages;
        draw();
        return;
      }
      from = (state.page - 1) * size;
      shown = list;
    } else if (inf) {
      shown = list.slice(0, state.loaded);
    } else if (virt) {
      // the rows in sight and a few either side; the rest are two tall empty rows that keep the scroll length
      const h = state.rowH || 44;
      const sight = Math.ceil((scroller.clientHeight || 480) / h);
      from = Math.max(0, Math.min(Math.floor(scroller.scrollTop / h) - virt.overscan, list.length - sight - virt.overscan));
      from = Math.max(0, from);
      shown = list.slice(from, from + sight + virt.overscan * 2);
      after = list.length - from - shown.length;
      state.vFrom = from;
      table.setAttribute('aria-rowcount', String(list.length + 1));
    } else {
      const pages = Math.max(1, Math.ceil(list.length / size));
      state.page = Math.min(state.page, pages);
      from = (state.page - 1) * size;
      shown = list.slice(from, from + size);
    }
    const span = cols.length - state.off.size + lead + (opts.select ? 1 : 0) + (opts.actions ? 1 : 0);
    const movable = opts.rowDrag && canMove();
    host.classList.toggle('dt-nomove', Boolean(opts.rowDrag) && !movable);

    let lastGroup = null;
    const groupRow = (r) => {
      if (!opts.groupBy) return '';
      const g = String(r[opts.groupBy]);
      if (g === lastGroup) return '';
      lastGroup = g;
      const closed = state.closed.has(g);
      const count = list.filter((x) => String(x[opts.groupBy]) === g).length;
      return html`<tr class="dt-group">
        <th colspan="${span}" scope="colgroup">
          <button type="button" class="dt-gbtn" data-g="${g}" aria-expanded="${String(!closed)}">
            ${icon('chevron-down')}<b>${opts.groupLabel ? opts.groupLabel(g) : g}</b
            ><span class="dt-gn">${t('dt.rows', { n: num(count) })}</span>
          </button>
        </th>
      </tr>`;
    };

    const gap = (rowsOut, end) =>
      virt && rowsOut > 0
        ? html`<tr class="dt-gap" aria-hidden="true" data-gap="${end}">
            <td colspan="${span}" data-var-h="${`${rowsOut * (state.rowH || 44)}px`}"></td>
          </tr>`
        : '';
    render(
      body,
      shown.length
        ? html`${gap(from, 'top')}${shown.map((r, at) => {
            const groupHead = groupRow(r);
            if (opts.groupBy && state.closed.has(String(r[opts.groupBy]))) return groupHead;
            const k = key(r);
            const on = state.picked.has(k);
            const open = state.open.has(k);
            return html`${groupHead}
              <tr
                class="${[on ? 'on' : '', open ? 'open' : ''].join(' ').trim()}"
                data-k="${k}"
                ${raw(virt ? `aria-rowindex="${from + at + 2}"` : '')}
              >
                ${
                  opts.rowDrag
                    ? html`<td class="dt-drag">
                        <button
                          type="button"
                          class="dt-grip"
                          aria-label="${t('dt.moveRow', { name: name(r) })}"
                          aria-describedby="dt${n}-grip"
                          ${raw(movable ? '' : 'disabled')}
                        >
                          ${icon('grip-vertical')}
                        </button>
                      </td>`
                    : ''
                }
                ${
                  opts.expand
                    ? html`<td class="dt-x">
                        <button
                          type="button"
                          class="dt-xbtn"
                          aria-expanded="${String(open)}"
                          aria-controls="dt${n}-d-${k}"
                          aria-label="${t('dt.detailsFor', { name: name(r) })}"
                        >
                          ${icon('chevron-right')}
                        </button>
                      </td>`
                    : ''
                }
                ${
                  opts.select
                    ? html`<td class="dt-ck">
                        <input
                          type="checkbox"
                          class="form-check-input dt-one"
                          aria-label="${t('dt.selectRow', { name: name(r) })}"
                          ${raw(on ? 'checked' : '')}
                        />
                      </td>`
                    : ''
                }
                ${ordered().map(
                  ([c, i], at2) =>
                    html`<td
                      class="${[c.align === 'end' ? 'end' : '', c.edit ? 'dt-ed' : '', hideCls(c)].join(' ').trim()}"
                      data-col="${i}"
                    >
                      ${tree && at2 === 0 ? branch(r, k, cellOf(r, c, i, k)) : cellOf(r, c, i, k)}
                    </td>`,
                )}
                ${
                  opts.actions
                    ? html`<td class="dt-act">
                        <div class="dropdown">
                          <button
                            type="button"
                            class="dt-more"
                            data-bs-toggle="dropdown"
                            data-bs-popper-config='{"strategy":"fixed"}'
                            aria-expanded="false"
                            aria-label="${t('dt.actionsFor', { name: name(r) })}"
                          >
                            ${icon('ellipsis')}
                          </button>
                          <div class="dropdown-menu dropdown-menu-end pop dt-menu">
                            ${opts
                              .actions(r)
                              .map(
                                (a) =>
                                  html`<button type="button" class="dropdown-item${a.danger ? ' danger' : ''}" data-act="${a.id}">
                                    ${icon(a.icon)}${a.label}
                                  </button>`,
                              )}
                          </div>
                        </div>
                      </td>`
                    : ''
                }
              </tr>
              ${
                opts.expand
                  ? html`<tr class="dt-detail" id="dt${n}-d-${k}" ${raw(open ? '' : 'hidden')}>
                      <td colspan="${span}">${open ? opts.expand(r) : ''}</td>
                    </tr>`
                  : ''
              }`;
          })}${gap(after, 'end')}`
        : srv && answer.status !== 'done'
          ? html`<tr class="dt-empty dt-wait">
              <td colspan="${span}">
                ${
                  answer.status === 'error'
                    ? html`<div class="empty" role="alert">
                        <span class="empty-pic" data-scene="plug"></span><b>${t('dt.loadFailed')}</b>
                        <p>${answer.error}</p>
                        <button type="button" class="btn btn-neutral btn-sm dt-retry">${icon('refresh-cw')}${t('dt.retry')}</button>
                      </div>`
                    : html`<div class="dt-waiting">${spinner()}${t('dt.loadingRows')}</div>`
                }
              </td>
            </tr>`
          : html`<tr class="dt-empty">
              <td colspan="${span}">
                <div class="empty">
                  <span class="empty-pic" data-scene="search"></span><b>${(opts.empty && opts.empty.title) || t('dt.emptyTitle')}</b>
                  <p>${(opts.empty && opts.empty.text) || t('dt.emptyText')}</p>
                  <button type="button" class="btn btn-neutral btn-sm dt-reset">${t('dt.clearAll')}</button>
                </div>
              </td>
            </tr>`,
    );

    // totals, worked out from every row in view
    if (foot) {
      const firstShown = ordered().find(([c, i]) => !state.off.has(i));
      render(
        foot,
        html`<tr>
          ${opts.rowDrag ? html`<td class="dt-drag"></td>` : ''} ${opts.expand ? html`<td class="dt-x"></td>` : ''}
          ${opts.select ? html`<td class="dt-ck"></td>` : ''}
          ${ordered().map(([c, i]) =>
            c.total
              ? html`<td class="${[c.align === 'end' ? 'end' : '', 'tn', hideCls(c)].join(' ').trim()}" data-col="${i}">
                  ${totalOf(c, list)}
                </td>`
              : firstShown && firstShown[1] === i
                ? html`<th scope="row" class="${hideCls(c)}" data-col="${i}">${t('dt.total', { n: num(list.length) })}</th>`
                : html`<td class="${hideCls(c)}" data-col="${i}"></td>`,
          )}
          ${opts.actions ? html`<td class="dt-act"></td>` : ''}
        </tr>`,
      );
    }

    // count, pager or "load more", and the select-all box
    if (inf) {
      const total = inf.fetch && inf.total ? Math.max(inf.total, list.length) : list.length;
      render($('.dt-count', host), list.length ? t('dt.ofShown', { a: num(shown.length), b: num(total) }) : t('dt.noResults'));
      const more = moreLeft(list);
      const box = $('.dt-loadmore', host);
      box.hidden = !more;
      // while a batch loads, a spinner and "Loading 25 more…" stand where the button was
      const btn = $('.dt-more-btn', host);
      const wait = $('.dt-more-wait', host);
      btn.hidden = state.loading;
      wait.hidden = !state.loading;
      render(wait, state.loading ? html`${spinner()}<span>${t('dt.loadingMore', { n: num(inf.batch) })}</span>` : '');
    } else if (virt) {
      const top = Math.min(list.length, Math.floor(scroller.scrollTop / (state.rowH || 44)) + 1);
      render($('.dt-count', host), list.length ? t('dt.fromRow', { n: num(list.length), top: num(top) }) : t('dt.noResults'));
    } else {
      const total = srv ? answer.total : list.length;
      const pages = Math.max(1, Math.ceil(total / size));
      render(
        $('.dt-count', host),
        srv && answer.status === 'error' && !shown.length
          ? ''
          : total
            ? t('dt.range', { a: num(from + 1), b: num(from + shown.length), total: num(total) })
            : srv && answer.status === 'loading'
              ? t('dt.loading')
              : t('dt.noResults'),
      );
      const nums = [];
      for (let p = 1; p <= pages; p++) {
        if (p === 1 || p === pages || Math.abs(p - state.page) <= 1) nums.push(p);
        else if (nums[nums.length - 1] !== '…') nums.push('…');
      }
      render(
        $('.dt-pager', host),
        html`<ul class="pagination">
          <li class="page-item${state.page === 1 ? ' disabled' : ''}">
            <button
              type="button"
              class="page-link"
              data-p="${state.page - 1}"
              aria-label="${t('dt.prev')}"
              ${raw(state.page === 1 ? 'disabled' : '')}
            >
              ${icon('chevron-left')}
            </button>
          </li>
          ${nums.map((p) =>
            p === '…'
              ? html`<li class="page-item disabled" aria-hidden="true"><span class="page-link">…</span></li>`
              : html`<li class="page-item${p === state.page ? ' active' : ''}">
                  <button
                    type="button"
                    class="page-link"
                    data-p="${p}"
                    aria-label="${t('dt.page', { n: p })}"
                    ${raw(p === state.page ? 'aria-current="page"' : '')}
                  >
                    ${p}
                  </button>
                </li>`,
          )}
          <li class="page-item${state.page === pages ? ' disabled' : ''}">
            <button
              type="button"
              class="page-link"
              data-p="${state.page + 1}"
              aria-label="${t('dt.next')}"
              ${raw(state.page === pages ? 'disabled' : '')}
            >
              ${icon('chevron-right')}
            </button>
          </li>
        </ul>`,
      );
    }
    if (all) {
      const keys = (virt ? list : shown).map(key);
      const count = keys.filter((k) => state.picked.has(k)).length;
      all.checked = keys.length > 0 && count === keys.length;
      all.indeterminate = count > 0 && count < keys.length;
    }
    if (srv) {
      const note = $('.dt-srverr', host);
      note.hidden = !(answer.status === 'error' && shown.length);
      if (!note.hidden) render($('span', note), answer.error);
    }
    const picked = $('.dt-picked', host);
    render(
      picked,
      state.picked.size
        ? html`<span class="tn">${t('dt.selected', { n: num(state.picked.size) })}</span>${(opts.bulk || []).map(
              (b) =>
                html`<button
                  type="button"
                  class="btn btn-sm ${b.danger ? 'btn-soft-critical' : 'btn-soft-accent'} dt-bulk"
                  data-bulk="${b.id}"
                >
                  ${b.icon ? icon(b.icon) : ''}${b.label}
                </button>`,
            )}<button type="button" class="dt-clear">${t('dt.clear')}</button>`
        : '',
    );
    if (!shown.length) applyShapes(body);
    const lead0 = state.sorts[0];
    $$('th[aria-sort]', head).forEach((th) => {
      const i = +th.dataset.col;
      th.setAttribute('aria-sort', lead0 && lead0.i === i ? (lead0.dir > 0 ? 'ascending' : 'descending') : 'none');
      const at = state.sorts.findIndex((s) => s.i === i);
      th.classList.toggle('dt-sorted', at >= 0);
      th.classList.toggle('dt-desc', at >= 0 && state.sorts[at].dir < 0);
      const rank = $('.dt-rank', th);
      rank.hidden = !(state.sorts.length > 1 && at >= 0);
      rank.textContent = at >= 0 ? String(at + 1) : '';
    });
    if (opts.pin) pinCells();
    grid?.sync();
    views?.sync();
  }

  /* ---------- Pinned columns: measured after each draw, since widths follow the content ---------- */
  function pinCells() {
    const gutters = lead + (opts.select ? 1 : 0);
    const visible = (tr) => [...tr.cells].filter((c) => !c.classList.contains('dt-off') && c.offsetParent !== null);
    const headCells = visible($('tr', head));
    const count = Math.min(headCells.length, gutters + opts.pin);
    const offsets = [];
    let x = 0;
    for (let k = 0; k < count; k++) {
      offsets.push(x);
      x += headCells[k].getBoundingClientRect().width;
    }
    $$('tr', table).forEach((tr) => {
      if (tr.classList.contains('dt-detail') || tr.classList.contains('dt-group') || tr.classList.contains('dt-empty')) return;
      const cells = visible(tr);
      cells.forEach((cell, k) => {
        const pinned = k < count;
        cell.classList.toggle('dt-pin', pinned);
        cell.classList.toggle('dt-pin-last', pinned && k === count - 1);
        if (pinned) cell.style.setProperty('--pin-x', `${offsets[k]}px`);
        cell.classList.toggle('dt-pin-end', Boolean(opts.actions) && k === cells.length - 1 && cell.classList.contains('dt-act'));
      });
    });
  }
  if (opts.pin && 'ResizeObserver' in window) onResize(table, pinCells);
  if (opts.pin)
    scroller.addEventListener('scroll', () => host.classList.toggle('dt-scrolled', scroller.scrollLeft !== 0), { passive: true });

  /* ---------- Infinite loading ---------- */
  function moreLeft(list = view()) {
    if (inf.fetch && inf.total && rows.length < inf.total) return true;
    return state.loaded < list.length;
  }
  async function loadMore() {
    if (state.loading || !moreLeft()) return;
    state.loading = true;
    draw();
    say(t('dt.sayLoadingMore'));
    if (inf.fetch && inf.total && rows.length < inf.total) {
      const next = await inf.fetch(rows.length, Math.min(inf.batch, inf.total - rows.length));
      rows = rows.concat(next);
    } else if (!reducedMotion()) await new Promise((done) => setTimeout(done, inf.delay));
    state.loaded += inf.batch;
    state.loading = false;
    draw();
    const list = view();
    say(t(moreLeft(list) ? 'dt.sayShown' : 'dt.sayAllShown', { n: num(Math.min(state.loaded, list.length)) }));
  }
  if (inf) {
    $('.dt-more-btn', host).addEventListener('click', () => {
      // keep the keyboard where it was: on the first new row's first focusable part, else the button
      const before = $$('tr[data-k]', body).length;
      loadMore().then(() => {
        const first = $$('tr[data-k]', body)[before];
        ($('button, input, select, a', first || host) || $('.dt-more-btn', host))?.focus();
      });
    });
    if ('IntersectionObserver' in window)
      new IntersectionObserver((seen) => seen.some((s) => s.isIntersecting) && loadMore(), {
        root: scroller,
        rootMargin: '0px 0px 120px 0px',
      }).observe($('.dt-loadmore', host));
  }

  /* ---------- Column width ---------- */
  const visibleCols = () => state.order.filter((i) => !state.off.has(i));
  function tableWidth() {
    const gutters = $$('tr:first-child > th', head).filter((th) => !th.dataset.col);
    const g = gutters.length ? gutters.reduce((s, th) => s + th.getBoundingClientRect().width, 0) : 0;
    return Math.round(g + visibleCols().reduce((s, i) => s + (state.w[i] || 120), 0));
  }
  // the first resize fixes every column at the width it has now, so only the one being dragged changes
  function freezeWidths() {
    if (Object.keys(state.w).length) return;
    $$('tr:first-child > th[data-col]', head).forEach((th) => {
      const w = Math.round(th.getBoundingClientRect().width);
      if (!w) return;
      state.w[th.dataset.col] = w;
      th.style.setProperty('--dt-w', `${w}px`);
    });
    table.style.setProperty('--dt-tw', `${tableWidth()}px`);
    table.classList.add('dt-fixed');
  }
  function setWidth(i, w) {
    state.w[i] = Math.max(MIN_W, Math.min(MAX_W, Math.round(w)));
    const th = $(`tr:first-child > th[data-col="${i}"]`, head);
    th.style.setProperty('--dt-w', `${state.w[i]}px`);
    $('.dt-rz', th)?.setAttribute('aria-valuenow', String(state.w[i]));
    views?.sync();
    table.style.setProperty('--dt-tw', `${tableWidth()}px`);
    if (opts.pin) pinCells();
  }
  const fitWidth = (i) => {
    const cells = $$(`[data-col="${i}"]`, table);
    return Math.max(...cells.map((c) => c.scrollWidth)) + 4;
  };
  const rtl = () => getComputedStyle(host).direction === 'rtl';

  head.addEventListener('pointerdown', (e) => {
    const rz = e.target.closest('.dt-rz');
    if (!rz) return;
    e.preventDefault();
    freezeWidths();
    const i = rz.dataset.rz;
    const x0 = e.clientX;
    const w0 = state.w[i];
    state.resizing = true;
    host.classList.add('dt-resizing');
    rz.setPointerCapture(e.pointerId);
    const move = (ev) => setWidth(i, w0 + (ev.clientX - x0) * (rtl() ? -1 : 1));
    const up = () => {
      rz.removeEventListener('pointermove', move);
      state.resizing = false;
      host.classList.remove('dt-resizing');
      say(t('dt.sayWidth', { label: cols[i].label, n: num(state.w[i]) }));
    };
    rz.addEventListener('pointermove', move);
    rz.addEventListener('pointerup', up, { once: true });
    rz.addEventListener('pointercancel', up, { once: true });
  });
  head.addEventListener('dblclick', (e) => {
    const rz = e.target.closest('.dt-rz');
    if (!rz) return;
    freezeWidths();
    setWidth(rz.dataset.rz, fitWidth(rz.dataset.rz));
    say(t('dt.sayFit', { label: cols[rz.dataset.rz].label }));
  });

  /* ---------- Column order ---------- */
  function moveColumn(i, to) {
    const from = state.order.indexOf(Number(i));
    const at = Math.max(0, Math.min(state.order.length - 1, to));
    if (from === at) return;
    state.order.splice(from, 1);
    state.order.splice(at, 0, Number(i));
    drawHead();
    draw();
    const pos = visibleCols().indexOf(Number(i)) + 1;
    say(t('dt.sayColMoved', { label: cols[i].label, pos, n: visibleCols().length }));
  }
  head.addEventListener('keydown', (e) => {
    const rz = e.target.closest('.dt-rz');
    const sortBtn = e.target.closest('.dt-sort');
    const i = rz ? rz.dataset.rz : sortBtn?.dataset.i;
    if (i === undefined || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
    // a move goes the way the arrow points on screen; a resize widens toward the column's far edge
    const step = (e.key === 'ArrowRight') !== rtl() ? 1 : -1;
    const grow = (e.key === 'ArrowRight' ? 1 : -1) * (rtl() ? -1 : 1);
    if (e.altKey && opts.reorder) {
      e.preventDefault();
      // move past hidden columns, so one press always moves the column a visible place
      const vis = visibleCols();
      const target = vis[vis.indexOf(Number(i)) + step];
      if (target === undefined) return;
      moveColumn(i, state.order.indexOf(target));
      $(`tr:first-child > th[data-col="${i}"] ${rz ? '.dt-rz' : '.dt-sort'}`, head)?.focus();
    } else if (rz && !e.altKey) {
      e.preventDefault();
      freezeWidths();
      setWidth(i, state.w[i] + grow * (e.shiftKey ? 48 : 16));
      say(t('dt.sayPixels', { n: num(state.w[i]) }));
    }
  });
  if (opts.reorder) {
    let dragCol = null;
    const clearMarks = () => $$('.dt-drop-l, .dt-drop-r', head).forEach((th) => th.classList.remove('dt-drop-l', 'dt-drop-r'));
    head.addEventListener('dragstart', (e) => {
      const th = e.target.closest('th[data-col]');
      if (!th || state.resizing) {
        e.preventDefault();
        return;
      }
      dragCol = th.dataset.col;
      e.dataTransfer.effectAllowed = 'move';
      e.dataTransfer.setData('text/plain', cols[dragCol].label);
      th.classList.add('dt-dragging');
    });
    head.addEventListener('dragover', (e) => {
      const th = e.target.closest('th[data-col]');
      if (dragCol === null || !th) return;
      e.preventDefault();
      clearMarks();
      if (th.dataset.col === dragCol) return;
      const r = th.getBoundingClientRect();
      const after = e.clientX > r.left + r.width / 2 !== rtl();
      th.classList.add(after ? 'dt-drop-r' : 'dt-drop-l');
    });
    head.addEventListener('drop', (e) => {
      const th = e.target.closest('th[data-col]');
      if (dragCol === null || !th) return;
      e.preventDefault();
      const after = th.classList.contains('dt-drop-r');
      const fromAt = state.order.indexOf(Number(dragCol));
      let to = state.order.indexOf(Number(th.dataset.col)) + (after ? 1 : 0);
      if (fromAt < to) to -= 1;
      const col = dragCol;
      dragCol = null;
      moveColumn(col, to);
    });
    head.addEventListener('dragend', () => {
      dragCol = null;
      clearMarks();
      $$('.dt-dragging', head).forEach((th) => th.classList.remove('dt-dragging'));
    });
  }

  /* ---------- Row order ---------- */
  function moveRow(k, by) {
    const at = rows.findIndex((r) => key(r) === k);
    const to = Math.max(0, Math.min(rows.length - 1, at + by));
    if (at === to || at < 0) return false;
    const [r] = rows.splice(at, 1);
    rows.splice(to, 0, r);
    // keep the row on the page or in the loaded part
    if (inf) state.loaded = Math.max(state.loaded, to + 1);
    else state.page = Math.floor(to / size) + 1;
    // the page hears first, so anything it shows from the order (a place number) is right when the rows draw
    opts.onRowMove?.(rows);
    draw();
    say(t('dt.sayRowMoved', { name: name(r), pos: to + 1, n: rows.length }));
    return true;
  }
  if (opts.rowDrag) {
    body.addEventListener('keydown', (e) => {
      const grip = e.target.closest('.dt-grip');
      if (!grip || !['ArrowUp', 'ArrowDown'].includes(e.key)) return;
      e.preventDefault();
      const k = grip.closest('tr').dataset.k;
      if (moveRow(k, e.key === 'ArrowUp' ? -1 : 1)) $(`tr[data-k="${CSS.escape(k)}"] .dt-grip`, body)?.focus();
    });
    body.addEventListener('pointerdown', (e) => {
      const grip = e.target.closest('.dt-grip');
      if (!grip || grip.disabled || e.button !== 0) return;
      e.preventDefault();
      const tr = grip.closest('tr');
      const k = tr.dataset.k;
      tr.classList.add('dt-lifted');
      host.classList.add('dt-rowdrag');
      grip.setPointerCapture(e.pointerId);
      let target = null;
      let after = false;
      const mark = () =>
        $$('tr[data-k]', body).forEach((x) => {
          x.classList.toggle('dt-drop-t', x === target && !after);
          x.classList.toggle('dt-drop-b', x === target && after);
        });
      const move = (ev) => {
        const over = document.elementFromPoint(ev.clientX, ev.clientY)?.closest('tbody tr[data-k]');
        target = over && body.contains(over) && over !== tr ? over : null;
        if (target) {
          const r = target.getBoundingClientRect();
          after = ev.clientY > r.top + r.height / 2;
        }
        mark();
        // scroll the box when the pointer nears its edge
        const box = scroller.getBoundingClientRect();
        if (ev.clientY < box.top + 32) scroller.scrollTop -= 12;
        else if (ev.clientY > box.bottom - 32) scroller.scrollTop += 12;
      };
      const up = () => {
        grip.removeEventListener('pointermove', move);
        tr.classList.remove('dt-lifted');
        host.classList.remove('dt-rowdrag');
        const t = target;
        target = null;
        mark();
        if (!t) return;
        const from = rows.findIndex((r) => key(r) === k);
        let to = rows.findIndex((r) => key(r) === t.dataset.k) + (after ? 1 : 0);
        if (from < to) to -= 1;
        moveRow(k, to - from);
        $(`tr[data-k="${CSS.escape(k)}"] .dt-grip`, body)?.focus();
      };
      grip.addEventListener('pointermove', move);
      grip.addEventListener('pointerup', up, { once: true });
      grip.addEventListener('pointercancel', up, { once: true });
    });
  }

  /* ---------- Search, filters, density ---------- */
  const restart = () => {
    state.page = 1;
    if (inf) state.loaded = inf.batch;
    if (virt) scroller.scrollTop = 0;
  };
  let searchTimer = 0;
  $('.dt-search input', host)?.addEventListener('input', (e) => {
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      state.q = e.target.value;
      restart();
      draw();
    }, 120);
  });
  $('.dt-filter select', host)?.addEventListener('change', (e) => {
    state.filter = e.target.value;
    restart();
    draw();
  });
  const csvText = () => {
    const shownCols = ordered().filter(([, i]) => !state.off.has(i));
    const cell = (v) => {
      const s = String(v ?? '');
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    return [shownCols.map(([c]) => cell(c.label)), ...view().map((r) => shownCols.map(([c]) => cell(c.csv ? c.csv(r) : r[c.key])))]
      .map((line) => line.join(','))
      .join('\r\n');
  };
  head.addEventListener('input', (e) => {
    const f = e.target.closest('input[data-cf]');
    if (!f) return;
    state.cf[f.dataset.cf] = f.value;
    restart();
    draw();
  });
  head.addEventListener('change', (e) => {
    const f = e.target.closest('select[data-cf]');
    if (!f) return;
    state.cf[f.dataset.cf] = f.value;
    restart();
    draw();
  });
  $$('[data-dens]', host).forEach((b) =>
    b.addEventListener('click', () => {
      state.density = b.dataset.dens;
      table.classList.toggle('dt-compact', state.density === 'compact');
      table.classList.toggle('dt-roomy', state.density === 'roomy');
      if (virt) requestAnimationFrame(measure);
      $$('[data-dens]', host).forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      if (opts.pin) pinCells();
      views?.sync();
    }),
  );

  /* ---------- Editing a cell ---------- */
  const startEdit = (k, i) => {
    const r = rowOf(k);
    if (!r) return;
    state.editing = { k, i, v: r[cols[i].key], err: '' };
    draw();
    const input = $('.dt-editin', body);
    input?.focus();
    input?.select?.();
  };
  const endEdit = (save) => {
    const ed = state.editing;
    if (!ed) return;
    const c = cols[ed.i];
    const r = rowOf(ed.k);
    const input = $('.dt-editin', body);
    if (save && input) {
      const raw0 = input.value.trim();
      const v = c.edit === 'number' ? Number(raw0) : raw0;
      const err =
        (c.edit === 'number' && (raw0 === '' || Number.isNaN(v)) ? t('dt.enterNumber') : '') || (c.validate ? c.validate(v, r) : '');
      if (err) {
        state.editing = { ...ed, v: raw0, err };
        draw();
        $('.dt-editin', body)?.focus();
        return;
      }
      if (v !== r[c.key]) {
        const before = r[c.key];
        r[c.key] = v;
        opts.onEdit(r, c.key, v, before);
      }
    }
    state.editing = null;
    draw();
    $(`tr[data-k="${CSS.escape(ed.k)}"] [data-ed="${ed.i}"]`, body)?.focus();
  };
  body.addEventListener('keydown', (e) => {
    if (!e.target.classList.contains('dt-editin')) return;
    if (e.key === 'Enter') {
      e.preventDefault();
      endEdit(true);
    } else if (e.key === 'Escape') {
      e.preventDefault();
      endEdit(false);
    }
  });
  body.addEventListener('focusout', (e) => {
    if (!e.target.classList.contains('dt-editin')) return;
    setTimeout(() => {
      if (state.editing && !document.activeElement?.classList.contains('dt-editin')) endEdit(true);
    });
  });

  $('.dt-size select', host)?.addEventListener('change', (e) => {
    size = Number(e.target.value);
    state.page = 1;
    draw();
  });
  $('.dt-colmenu', host)?.addEventListener('change', (e) => {
    const i = Number(e.target.dataset.col);
    if (e.target.checked) state.off.delete(i);
    else state.off.add(i);
    drawHead();
    draw();
  });
  host.addEventListener('click', (e) => {
    const expBtn = e.target.closest('[data-exp]');
    if (expBtn && exp) {
      const shownCols = ordered().filter(([, i]) => !state.off.has(i));
      const format = expBtn.dataset.exp;
      const file = exportTable(format, {
        title: exp.title,
        file: exp.file,
        columns: shownCols.map(([c]) => ({ label: c.label, end: c.align === 'end' })),
        rows: view().map((r) => shownCols.map(([c]) => (c.csv ? c.csv(r) : r[c.key]))),
      });
      if (file) say(t('dt.sayExported', { file }));
      host.dispatchEvent(new CustomEvent('ombri:export', { bubbles: true, detail: { rows: view().length, file, format } }));
      return;
    }
    if (e.target.closest('.dt-csv')) {
      const url = URL.createObjectURL(new Blob([`\ufeff${csvText()}`], { type: 'text/csv;charset=utf-8' }));
      const a = document.createElement('a');
      a.href = url;
      a.download = opts.csv;
      document.body.append(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      host.dispatchEvent(new CustomEvent('ombri:export', { bubbles: true, detail: { rows: view().length, file: opts.csv } }));
      return;
    }
    const eb = e.target.closest('.dt-editbtn');
    if (eb) {
      startEdit(eb.closest('tr').dataset.k, +eb.dataset.ed);
      return;
    }
    const gb = e.target.closest('.dt-gbtn');
    if (gb) {
      const g = gb.dataset.g;
      if (state.closed.has(g)) state.closed.delete(g);
      else state.closed.add(g);
      draw();
      $(`.dt-gbtn[data-g="${CSS.escape(g)}"]`, host)?.focus();
      return;
    }
    const xb = e.target.closest('.dt-xbtn');
    if (xb) {
      const k = xb.closest('tr').dataset.k;
      if (state.open.has(k)) state.open.delete(k);
      else state.open.add(k);
      draw();
      $(`tr[data-k="${CSS.escape(k)}"] .dt-xbtn`, host)?.focus();
      return;
    }
    const bulk = e.target.closest('.dt-bulk');
    if (bulk && opts.onBulk) {
      const chosen = allRows().filter((r) => state.picked.has(key(r)));
      state.picked.clear(); // the action is done with these rows
      opts.onBulk(bulk.dataset.bulk, chosen);
      draw();
      return;
    }
    const tb = e.target.closest('.dt-tbtn');
    if (tb) {
      const k = tb.dataset.tk;
      if (state.tOpen.has(k)) state.tOpen.delete(k);
      else state.tOpen.add(k);
      draw();
      $(`.dt-tbtn[data-tk="${CSS.escape(k)}"]`, body)?.focus();
      return;
    }
    const sort = e.target.closest('.dt-sort');
    if (sort) {
      const i = +sort.dataset.i;
      const at = state.sorts.findIndex((s) => s.i === i);
      if (opts.multiSort && e.shiftKey) {
        if (at >= 0) state.sorts[at].dir *= -1;
        else state.sorts.push({ i, dir: 1 });
      } else {
        state.sorts = [{ i, dir: at === 0 ? -state.sorts[0].dir : 1 }];
      }
      if (srv) state.page = 1; // a server sorts every row, so the first page is the one to see
      draw();
      if (state.sorts.length > 1)
        say(
          t('dt.saySorted', {
            list: state.sorts.map((s) => t(s.dir > 0 ? 'dt.asc' : 'dt.desc', { label: cols[s.i].label })).join(t('dt.thenSep')),
          }),
        );
      return;
    }
    const pg = e.target.closest('.page-link[data-p]');
    if (pg && !pg.disabled) {
      state.page = +pg.dataset.p;
      draw();
      $('.dt-pager .active .page-link', host)?.focus();
      return;
    }
    if (srv && e.target.closest('.dt-retry')) {
      const fromBody = body.contains(e.target);
      srv.retry(query());
      draw();
      // the button that was pressed has gone with the message: keep the keyboard in the table's box
      if (fromBody) {
        scroller.tabIndex = -1;
        scroller.focus({ preventScroll: true });
      }
      return;
    }
    if (e.target.closest('.dt-clear')) {
      state.picked.clear();
      draw();
      return;
    }
    if (e.target.closest('.dt-reset')) {
      state.q = '';
      restart();
      const s = $('.dt-search input', host);
      if (s) s.value = '';
      const f = $('.dt-filter select', host);
      if (f) {
        f.selectedIndex = 0;
        state.filter = f.value;
      }
      state.cf = {};
      $$('[data-cf]', host).forEach((x) => {
        x.value = '';
      });
      draw();
      return;
    }
    const act = e.target.closest('[data-act]');
    if (act && opts.onAction) {
      const k = act.closest('tr').dataset.k;
      opts.onAction(act.dataset.act, rowOf(k));
    }
  });
  host.addEventListener('change', (e) => {
    if (e.target.classList.contains('dt-one')) {
      const k = e.target.closest('tr').dataset.k;
      if (e.target.checked) state.picked.add(k);
      else state.picked.delete(k);
      draw();
    } else if (e.target === all) {
      // a virtual table picks every row in view, not only the ones drawn
      const keys = virt ? view().map(key) : $$('tbody tr[data-k]', host).map((tr) => tr.dataset.k);
      keys.forEach((k) => (all.checked ? state.picked.add(k) : state.picked.delete(k)));
      draw();
    }
  });

  /* ---------- Virtual rows: measure a row, then draw again as the box scrolls ---------- */
  function measure() {
    const tr = $('tr[data-k]', body);
    const h = tr ? tr.getBoundingClientRect().height : 0;
    if (h && Math.abs(h - state.rowH) > 0.5) {
      state.rowH = h;
      draw();
    }
  }
  if (virt) {
    let frame = 0;
    scroller.addEventListener(
      'scroll',
      () => {
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const h = state.rowH || 44;
          const want = Math.max(0, Math.floor(scroller.scrollTop / h) - virt.overscan);
          // draw again only once the rows in sight move past the spare ones
          if (Math.abs(want - state.vFrom) >= virt.overscan / 2 || scroller.scrollTop < h) {
            const had =
              document.activeElement && body.contains(document.activeElement) ? document.activeElement.closest('tr')?.dataset.k : null;
            const onCell = grid?.owns(document.activeElement) && document.activeElement.matches('td, th');
            draw();
            if (onCell) grid.refocus();
            else if (had) $(`tr[data-k="${CSS.escape(had)}"] :is(button, input, a)`, body)?.focus({ preventScroll: true });
          } else {
            const n0 = view().length;
            const top = Math.min(n0, Math.floor(scroller.scrollTop / h) + 1);
            render($('.dt-count', host), t('dt.fromRow', { n: num(n0), top: num(top) }));
          }
        });
      },
      { passive: true },
    );
    onResize(scroller, () => draw());
  }

  if (tree)
    host.addEventListener('keydown', (e) => {
      const tb = e.target.closest('.dt-tbtn');
      if (!tb || !['ArrowRight', 'ArrowLeft'].includes(e.key)) return;
      const rtl = getComputedStyle(host).direction === 'rtl';
      const open = (e.key === 'ArrowRight') !== rtl;
      const k = tb.dataset.tk;
      if (open === state.tOpen.has(k)) return;
      e.preventDefault();
      if (open) state.tOpen.add(k);
      else state.tOpen.delete(k);
      draw();
      $(`.dt-tbtn[data-tk="${CSS.escape(k)}"]`, body)?.focus();
    });

  /* ---------- What a saved view holds, by column key, and setting it ---------- */
  const keyOf = (i) => cols[i].key;
  const indexOf = (k) => cols.findIndex((c) => c.key === k);
  function snapshot() {
    return {
      q: state.q.trim(),
      filter: state.filter,
      cf: Object.fromEntries(
        Object.entries(state.cf)
          .filter(([, v]) => v)
          .map(([i, v]) => [keyOf(i), v]),
      ),
      sorts: state.sorts.map(({ i, dir }) => ({ key: keyOf(i), dir: dir > 0 ? 'asc' : 'desc' })),
      hidden: [...state.off].sort((a, b) => a - b).map(keyOf),
      order: state.order.map(keyOf),
      widths: Object.fromEntries(Object.entries(state.w).map(([i, w]) => [keyOf(i), w])),
      density: state.density,
      size,
    };
  }
  function setState(v) {
    state.q = v.q || '';
    const search = $('.dt-search input', host);
    if (search) search.value = state.q;
    if (opts.filter) {
      state.filter = opts.filter.options.includes(v.filter) ? v.filter : opts.filter.options[0];
      $('.dt-filter select', host).value = state.filter;
    }
    state.cf = {};
    Object.entries(v.cf || {}).forEach(([k, val]) => {
      const i = indexOf(k);
      if (i >= 0) state.cf[i] = val;
    });
    state.sorts = (v.sorts || [])
      .map((x) => ({ i: indexOf(x.key), dir: x.dir === 'desc' ? -1 : 1 }))
      .filter((x) => x.i >= 0 && cols[x.i].sort);
    state.off = new Set((v.hidden || []).map(indexOf).filter((i) => i >= 0 && cols[i].toggle !== false));
    const order = (v.order || []).map(indexOf).filter((i) => i >= 0);
    state.order = [...new Set([...order, ...cols.map((c, i) => i)])];
    state.w = {};
    Object.entries(v.widths || {}).forEach(([k, w]) => {
      const i = indexOf(k);
      if (i >= 0) state.w[i] = w;
    });
    if (!Object.keys(state.w).length) table.style.removeProperty('--dt-tw');
    if (opts.density) {
      state.density = ['compact', 'default', 'roomy'].includes(v.density) ? v.density : 'default';
      table.classList.toggle('dt-compact', state.density === 'compact');
      table.classList.toggle('dt-roomy', state.density === 'roomy');
      $$('[data-dens]', host).forEach((x) => x.setAttribute('aria-pressed', String(x.dataset.dens === state.density)));
    }
    if (opts.pageSizes && opts.pageSizes.includes(Number(v.size))) {
      size = Number(v.size);
      const sel = $('.dt-size select', host);
      if (sel) sel.value = String(size);
    }
    $$('.dt-colmenu [data-col]', host).forEach((box) => {
      box.checked = !state.off.has(Number(box.dataset.col));
    });
    restart();
    drawHead();
    draw();
    if (virt) requestAnimationFrame(measure);
  }

  host.dataset.table = String(n);
  if (opts.cells) grid = cellGrid({ n, host, table, head, body, scroller, cols, state, virt, view, rowOf, key, plain, say, draw });
  drawHead();
  draw();
  if (virt) measure();
  if (opts.views) views = savedViews({ host, bar: $('.dt-bar', host), opts: opts.views, snapshot, apply: setState, say, id: n });

  // a new interface language: the fixed words carry data-i18n (written by the language code), the rest draws again
  const relabel = () => {
    if (!host.isConnected) {
      document.removeEventListener('ombri:lang', relabel);
      return;
    }
    const search = $('.dt-search', host);
    if (search) {
      render($('.dt-search-l', search), t('dt.searchIn', { label: opts.label }));
      if (!opts.search.placeholder) $('input', search).placeholder = t('dt.search');
    }
    $('.dt-pager', host)?.setAttribute('aria-label', t('dt.pages', { label: opts.label }));
    const help = $(`#dt${n}-col`, host);
    if (help)
      render(
        help,
        `${opts.resizable ? t('dt.resizeHelp') : ''}${opts.resizable && opts.reorder ? ' ' : ''}${opts.reorder ? t('dt.reorderHelp') : ''}`,
      );
    drawHead();
    draw();
  };
  document.addEventListener('ombri:lang', relabel);
  return {
    state: snapshot,
    setState,
    setRows(next) {
      rows = next;
      state.picked.clear();
      state.open.clear();
      state.page = 1;
      draw();
    },
    refresh: draw,
    reload() {
      if (!srv) return draw();
      srv.retry(query());
      return draw();
    },
    picked: () => allRows().filter((r) => state.picked.has(key(r))),
    openAll(open = true) {
      if (!tree) return;
      state.tOpen = new Set(
        open
          ? allRows()
              .filter((r) => (r[tree.children] || []).length)
              .map(key)
          : [],
      );
      draw();
    },
    csv: csvText,
    edit(k, colKey) {
      const i = cols.findIndex((c) => c.key === colKey);
      if (i < 0) return;
      // show the row first: its page, or enough loaded rows
      const at = view().findIndex((r) => key(r) === String(k));
      if (at >= 0) {
        if (inf) state.loaded = Math.max(state.loaded, at + 1);
        else state.page = Math.floor(at / size) + 1;
      }
      startEdit(String(k), i);
    },
  };
}
