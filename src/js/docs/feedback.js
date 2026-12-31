/**
 * Docs, Alerts and progress page: the page toast, the loading shimmer and an empty state drawn from a script.
 */
const { toast, states, dom } = window.Ombri;
const { $ } = dom;

// #region toast
$('#dxToast').addEventListener('click', () => toast('Product saved'));
$('#dxToastUndo').addEventListener('click', () => {
  toast('Draft deleted', { undo: () => toast('Draft restored') });
});
// #endregion toast

// #region loading
$('#dxLoad').addEventListener('click', async () => {
  await states.loading($('#dxLoadCard'), 1200);
  toast('Up to date');
});
// #endregion loading

// #region empty
states.empty($('#dxEmpty'), {
  scene: 'search',
  title: 'Nothing matches',
  text: 'Try another word, or clear the filters.',
  action: { label: 'Clear filters', run: () => toast('Filters cleared') },
});
// #endregion empty
