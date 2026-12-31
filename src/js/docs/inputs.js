/**
 * Docs, Advanced inputs page: the date-range picker, and the signature pad's state line.
 */
const { dateRange, dom, toast } = window.Ombri;
const { $ } = dom;

// #region range
const today = new Date();
const weekAgo = new Date(today);
weekAgo.setDate(today.getDate() - 6);
dateRange($('#dxRange'), {
  from: weekAgo,
  to: today,
  today,
  onChange: ({ label }) => toast(`Report period: ${label}`),
});
// #endregion range

// #region signature
const state = $('#sigState');
$('[data-signature]').addEventListener('ombri:signature', (e) => {
  const { empty, typed } = e.detail;
  state.textContent = empty ? 'Not signed yet' : typed ? 'Signed by typing' : 'Signed';
  state.classList.toggle('text-positive', !empty);
});
// #endregion signature
