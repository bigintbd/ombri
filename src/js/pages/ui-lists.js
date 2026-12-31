/**
 * Lists and accordions page (UI > Components > Lists). The drag, drop and tree behaviour comes from
 * components/sortable.js and components/tree.js; this file keeps the counts on the page in step with them.
 */
const { dom, toast } = window.Ombri;
const { $, $$ } = dom;

/* ---------- Drag between lists: the counts beside each heading, and a word when an order is packed ---------- */
const lanes = [
  [$('#toPack'), $('#nToPack')],
  [$('#packed'), $('#nPacked')],
];
const count = () => lanes.forEach(([list, badge]) => (badge.textContent = String(list.children.length)));
lanes.forEach(([list]) =>
  list.addEventListener('ombri:sort', (e) => {
    count();
    if (e.detail.from !== e.detail.to && e.detail.to.id === 'packed') toast(`${e.detail.item.dataset.sortName} packed`);
  }),
);

/* ---------- Tree with ticks: how many categories are picked (the ticked rows with nothing inside) ---------- */
const tree = $('#catTree');
const picked = $('#treePicked');
tree.addEventListener('ombri:tree', () => {
  const n = $$('[role="treeitem"]:not([aria-expanded])[aria-checked="true"]', tree).length;
  picked.textContent = `${n} picked`;
});
