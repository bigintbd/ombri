/**
 * Printing several papers at once (invoices, packing slips, receipts, a data table's print view): they are
 * written into a sheet holder that only shows on paper, each on its own page, and the page itself stays off
 * paper while they print (layout/_print.scss).
 *
 *   printSheets(papers)   papers: nodes or html fragments; opens the browser's print dialog
 */
import { html, render } from './dom.js';

export function printSheets(papers) {
  document.querySelector('.print-sheets')?.remove();
  const holder = document.createElement('div');
  holder.className = 'print-sheets';
  render(holder, html`${papers.map((p) => html`<div class="print-sheet">${p}</div>`)}`);
  document.body.append(holder);
  const root = document.documentElement;
  root.classList.add('is-printing');
  const done = () => {
    root.classList.remove('is-printing');
    holder.remove();
    window.removeEventListener('afterprint', done);
  };
  window.addEventListener('afterprint', done);
  window.print();
  // some browsers never send afterprint when the dialog is cancelled
  setTimeout(() => root.classList.contains('is-printing') && !window.matchMedia('print').matches && done(), 1500);
}
