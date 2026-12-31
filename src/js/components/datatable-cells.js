/**
 * Cell keys for a data table (the `cells: true` option of Ombri.table): the table becomes a grid you move
 * round from the keyboard, as in a spreadsheet, and copy from.
 *
 *   Tab                     into the table (one stop) and out again
 *   arrows                  the next cell; Home and End the row's ends; Control with Home or End the first or last cell
 *   Page Up, Page Down      ten rows up or down (a virtual table scrolls to them)
 *   Shift with any of those a block of cells from where it started; Control and A every cell in view
 *   Control or Command + C  copies the block (or the cell) as tab-separated text, which pastes into a spreadsheet
 *   Enter or F2             uses the cell: edits an editable cell, sorts by a heading, opens a menu or a detail
 *                           row, goes into a field; Escape comes back out to the cell
 *   Space                   ticks a row's checkbox; typing a letter on an editable cell starts editing with it
 * A click picks a cell, Shift with a click picks a block, and dragging across cells picks one too.
 *
 * Controls inside cells leave the Tab order (a grid is one stop), and the table is role="grid"
 * with aria-multiselectable, so a screen reader hears cells, their headings and what is picked.
 *
 * cellGrid(ctx) is called once by dataTable with what it needs to read the table, and returns { sync, owns,
 * refocus }: the table calls sync after every draw so the one cell in the Tab order and the picked block stay
 * right, and owns and refocus to keep focus on a cell while a virtual table draws new rows.
 */
import { t } from '../core/i18n.js';
const CONTROL = 'button, input, select, textarea, a[href], [tabindex]:not(td, th)';
const PAGE = 10;

export function cellGrid(ctx) {
  const { host, table, head, body, scroller } = ctx;
  table.setAttribute('role', 'grid');
  table.setAttribute('aria-multiselectable', 'true');
  table.classList.add('dt-cells');

  // the cell with focus (or the one Tab comes back to), and the corner a block was started from:
  // { r: row id, c: position among the row's shown cells }; a row id is h0/h1 (heading rows), k:<key>,
  // g:<group> or empty
  let at = null;
  let anchor = null;
  let wantFocus = false;
  let dragging = false;

  /* ---------- Rows and cells as they are drawn ---------- */
  const shown = (cell) => !cell.classList.contains('dt-off') && cell.offsetParent !== null;
  const navRows = () => [
    ...[...head.rows],
    ...[...body.rows].filter((tr) => tr.dataset.k !== undefined || tr.matches('.dt-group, .dt-empty')),
  ];
  const cellsOf = (tr) => [...tr.cells].filter(shown);
  const $all = (sel) => [...table.querySelectorAll(sel)];
  const idOf = (tr) => {
    if (tr.parentElement === head) return `h${tr.sectionRowIndex}`;
    if (tr.dataset.k !== undefined) return `k:${tr.dataset.k}`;
    const g = tr.querySelector('.dt-gbtn');
    return g ? `g:${g.dataset.g}` : 'empty';
  };
  const rowById = (id) => navRows().find((tr) => idOf(tr) === id);
  const cellAt = (pos) => {
    const tr = pos && rowById(pos.r);
    if (!tr) return null;
    const cells = cellsOf(tr);
    return cells[Math.min(pos.c, cells.length - 1)] || null;
  };
  const posOf = (cell) => {
    const tr = cell.parentElement;
    return { r: idOf(tr), c: cellsOf(tr).indexOf(cell) };
  };
  const gridCell = (el) => {
    const cell = el?.closest?.('td, th');
    return cell && table.contains(cell) && cell.closest('table') === table ? cell : null;
  };

  // a row's place in the whole view (data rows), so blocks and moves reach rows that are not drawn
  const keys = () => ctx.view().map(ctx.key);
  const rowIndex = (id) => (id.startsWith('k:') ? keys().indexOf(id.slice(2)) : -1);

  /* ---------- Keeping the Tab stop and the block right after each draw ---------- */
  function sync() {
    $all('td, th').forEach((cell) => {
      cell.tabIndex = -1;
      cell.classList.remove('dt-insel');
      cell.removeAttribute('aria-selected');
    });
    $all(CONTROL)
      .filter((el) => gridCell(el))
      .forEach((el) => {
        el.tabIndex = -1;
      });
    let cell = cellAt(at);
    if (!cell) {
      const first = navRows().find((tr) => tr.parentElement === body) || head.rows[0];
      cell = first && cellsOf(first)[0];
      at = cell ? posOf(cell) : null;
    }
    if (cell) cell.tabIndex = 0;
    paint();
    if (wantFocus && cell) {
      wantFocus = false;
      cell.focus({ preventScroll: Boolean(ctx.virt) });
    }
  }

  /* ---------- The picked block ---------- */
  // the block's rows: heading rows first, then data rows by their place in the view
  function blockRows() {
    if (!anchor || !at) return [];
    const order = (id) => (id.startsWith('h') ? -10 + Number(id.slice(1)) : rowIndex(id));
    const ids = [anchor.r, at.r];
    if (ids.some((id) => !id.startsWith('h') && !id.startsWith('k:'))) return [at.r];
    const [lo, hi] = ids.map(order).sort((a, b) => a - b);
    const out = [];
    for (let h = 0; h < head.rows.length; h++) if (-10 + h >= lo && -10 + h <= hi) out.push(`h${h}`);
    const all = keys();
    for (let i = Math.max(0, lo); i <= hi && i < all.length; i++) out.push(`k:${all[i]}`);
    return out;
  }
  const blockCols = () => {
    const a = anchor ? anchor.c : at.c;
    return [Math.min(a, at.c), Math.max(a, at.c)];
  };
  function paint() {
    if (!anchor || !at || (anchor.r === at.r && anchor.c === at.c)) return;
    const [c0, c1] = blockCols();
    const ids = new Set(blockRows());
    navRows().forEach((tr) => {
      if (!ids.has(idOf(tr))) return;
      cellsOf(tr).forEach((cell, c) => {
        if (c < c0 || c > c1) return;
        cell.classList.add('dt-insel');
        cell.setAttribute('aria-selected', 'true');
      });
    });
  }

  /* ---------- Moving ---------- */
  function go(pos, extend) {
    if (!extend) anchor = null;
    else if (!anchor) anchor = { ...at };
    at = pos;
    let cell = cellAt(at);
    if (!cell && ctx.virt && pos.r.startsWith('k:')) {
      showRow(rowIndex(pos.r));
      cell = cellAt(at);
    }
    if (!cell) return;
    at = posOf(cell);
    sync();
    cell.focus({ preventScroll: Boolean(ctx.virt) });
    if (ctx.virt) cell.scrollIntoView({ block: 'nearest', inline: 'nearest' });
  }
  // a virtual table draws a row only once it is scrolled to
  function showRow(i) {
    if (i < 0) return;
    const h = ctx.state.rowH || 44;
    const headH = head.getBoundingClientRect().height;
    const top = i * h;
    if (top < scroller.scrollTop) scroller.scrollTop = top;
    else if (top + h > scroller.scrollTop + scroller.clientHeight - headH) scroller.scrollTop = top + h - scroller.clientHeight + headH;
    ctx.draw();
  }
  // the row id so many rows down (or up) from this one, within what can be reached
  function rowStep(id, by) {
    const rows = navRows().map(idOf);
    if (ctx.virt && (id.startsWith('k:') || by > 0)) {
      const all = keys();
      const headIds = rows.filter((x) => x.startsWith('h'));
      if (id.startsWith('h')) {
        const hAt = headIds.indexOf(id) + by;
        if (hAt < headIds.length) return headIds[Math.max(0, hAt)];
        return all.length ? `k:${all[Math.min(all.length - 1, hAt - headIds.length)]}` : id;
      }
      const i = all.indexOf(id.slice(2)) + by;
      if (i < 0) return headIds[Math.max(0, headIds.length + i)] || headIds[0];
      return all.length ? `k:${all[Math.min(all.length - 1, i)]}` : id;
    }
    const i = rows.indexOf(id);
    return rows[Math.max(0, Math.min(rows.length - 1, i + by))];
  }
  const lastCol = (id) => {
    const tr = rowById(id);
    return tr ? cellsOf(tr).length - 1 : 0;
  };
  const rtl = () => getComputedStyle(host).direction === 'rtl';

  /* ---------- Using a cell ---------- */
  function use(cell, e) {
    const edit = cell.querySelector('.dt-editbtn');
    if (edit) {
      wantFocus = false;
      edit.click();
      return;
    }
    const controls = [...cell.querySelectorAll(CONTROL)].filter((el) => !el.disabled && el.offsetParent !== null);
    if (!controls.length) return;
    const one = controls[0];
    // a lone button that does its work in place (sort, open a branch or a detail row): press it, stay on the cell
    if (controls.length === 1 && one.matches('button:not([data-bs-toggle])') && e.key === 'Enter') {
      wantFocus = true;
      one.click();
      // the click may have drawn the rows again; come back to the cell either way
      if (!cell.contains(document.activeElement) || document.activeElement === one) cellAt(at)?.focus();
      wantFocus = false;
      return;
    }
    one.focus();
    if (one.matches('[data-bs-toggle="dropdown"]')) one.click();
  }

  /* ---------- Copying ---------- */
  const tsv = (v) => {
    const s = String(v ?? '');
    return /[\t\n\r"]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  function copyText() {
    const ids = anchor ? blockRows() : [at.r];
    const [c0, c1] = anchor ? blockCols() : [at.c, at.c];
    // the columns in the block, by the table's own column numbers (gutters like checkboxes have none)
    const sample = rowById(at.r) || head.rows[0];
    const colsIn = cellsOf(sample)
      .slice(c0, c1 + 1)
      .map((cell) => cell.dataset.col)
      .filter((x) => x !== undefined)
      .map(Number);
    if (!colsIn.length) return { text: '', count: 0 };
    const lines = ids.map((id) => {
      if (id.startsWith('h')) return colsIn.map((i) => tsv(id === 'h0' ? ctx.cols[i].label : '')).join('\t');
      const r = ctx.rowOf(id.slice(2));
      return colsIn.map((i) => tsv(r ? ctx.plain(r, ctx.cols[i]) : '')).join('\t');
    });
    return { text: lines.join('\r\n'), count: lines.length * colsIn.length };
  }
  host.addEventListener('copy', (e) => {
    if (!at || !gridCell(document.activeElement) || document.activeElement !== cellAt(at)) return;
    const { text, count } = copyText();
    if (!count) return;
    e.clipboardData.setData('text/plain', text);
    e.preventDefault();
    ctx.say(t('dt.copied', { n: count }));
    host.dispatchEvent(new CustomEvent('ombri:copy', { bubbles: true, detail: { cells: count, text } }));
  });

  /* ---------- Keys ---------- */
  table.addEventListener('keydown', (e) => {
    const cell = gridCell(e.target);
    if (!cell) return;
    // inside a cell's control, Escape comes back out to the cell (after the control has used it)
    if (e.target !== cell) {
      // an open menu uses Escape itself, to close and give focus back to its button
      const menuOpen = e.target.closest('.dropdown-menu') || e.target.getAttribute('aria-expanded') === 'true';
      if (e.key === 'Escape' && !e.defaultPrevented && !menuOpen) {
        e.preventDefault();
        at = posOf(cell);
        anchor = null;
        sync();
        cell.focus();
      }
      return;
    }
    const mod = e.ctrlKey || e.metaKey;
    const back = rtl() ? 'ArrowRight' : 'ArrowLeft';
    const fwd = rtl() ? 'ArrowLeft' : 'ArrowRight';
    let to = null;
    if (e.key === 'ArrowDown') to = { r: rowStep(at.r, 1), c: at.c };
    else if (e.key === 'ArrowUp') to = { r: rowStep(at.r, -1), c: at.c };
    else if (e.key === fwd) to = { r: at.r, c: Math.min(at.c + 1, lastCol(at.r)) };
    else if (e.key === back) to = { r: at.r, c: Math.max(at.c - 1, 0) };
    else if (e.key === 'PageDown') to = { r: rowStep(at.r, PAGE), c: at.c };
    else if (e.key === 'PageUp') to = { r: rowStep(at.r, -PAGE), c: at.c };
    else if (e.key === 'Home') to = mod ? { r: rowStep(at.r, -1e9), c: 0 } : { r: at.r, c: 0 };
    else if (e.key === 'End') {
      const r = mod ? rowStep(at.r, 1e9) : at.r;
      to = { r, c: mod ? 1e3 : lastCol(at.r) };
    }
    if (to) {
      e.preventDefault();
      go(to, e.shiftKey);
      return;
    }
    if (mod && e.key.toLowerCase() === 'a') {
      e.preventDefault();
      anchor = { r: 'h0', c: 0 };
      const all = keys();
      at = { r: all.length ? `k:${all[all.length - 1]}` : 'h0', c: lastCol('h0') };
      const last = cellAt(at);
      sync();
      (last || cellAt({ r: 'h0', c: 0 }))?.focus({ preventScroll: true });
      ctx.say(`${all.length + 1} rows picked`);
      return;
    }
    if (e.key === 'Escape' && anchor) {
      anchor = null;
      sync();
      return;
    }
    if (e.key === 'Enter' || e.key === 'F2') {
      e.preventDefault();
      use(cell, e);
      return;
    }
    if (e.key === ' ') {
      const box = cell.querySelector('input[type="checkbox"]');
      if (box) {
        e.preventDefault();
        wantFocus = true;
        box.click();
      }
      return;
    }
    // typing on an editable cell starts editing with what was typed
    if (e.key.length === 1 && !mod && !e.altKey && cell.querySelector('.dt-editbtn')) {
      e.preventDefault();
      cell.querySelector('.dt-editbtn').click();
      const input = body.querySelector('.dt-editin');
      if (input && input.tagName === 'INPUT') input.value = e.key;
    }
  });

  /* ---------- Focus and the pointer ---------- */
  // focus anywhere in a cell (a click on its button, the table's own code) makes it the cell Tab comes back to
  table.addEventListener('focusin', (e) => {
    const cell = gridCell(e.target);
    if (!cell) return;
    const pos = posOf(cell);
    if (at && pos.r === at.r && pos.c === at.c) return;
    at = pos;
    if (!dragging) anchor = null;
    sync();
  });
  table.addEventListener('pointerdown', (e) => {
    const cell = gridCell(e.target);
    if (!cell || e.button !== 0 || e.target.closest(CONTROL)) return;
    if (e.shiftKey && at) {
      e.preventDefault();
      if (!anchor) anchor = { ...at };
      at = posOf(cell);
      sync();
      cell.focus({ preventScroll: true });
      return;
    }
    dragging = true;
    anchor = posOf(cell);
    at = posOf(cell);
    host.classList.add('dt-picking');
    const move = (ev) => {
      const over = gridCell(document.elementFromPoint(ev.clientX, ev.clientY));
      if (!over) return;
      const pos = posOf(over);
      if (pos.r === at.r && pos.c === at.c) return;
      at = pos;
      sync();
    };
    const up = () => {
      dragging = false;
      host.classList.remove('dt-picking');
      document.removeEventListener('pointermove', move);
      if (anchor && at && anchor.r === at.r && anchor.c === at.c) anchor = null;
      sync();
      cellAt(at)?.focus({ preventScroll: true });
    };
    document.addEventListener('pointermove', move);
    document.addEventListener('pointerup', up, { once: true });
  });

  // a describing line, so the grid's keys are found without reading the docs
  const help = document.createElement('p');
  help.className = 'visually-hidden';
  help.id = `dt${ctx.n}-keys`;
  help.setAttribute('data-i18n', 'dt.cellsHelp');
  help.textContent = t('dt.cellsHelp');
  host.append(help);
  table.setAttribute('aria-describedby', help.id);

  return {
    sync,
    // for the table's own redraws (a virtual table scrolling): does a cell hold focus, and give it back
    owns: (el) => Boolean(gridCell(el)),
    refocus: () => cellAt(at)?.focus({ preventScroll: true }),
  };
}
