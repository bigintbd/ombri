/**
 * Cards page (UI > Components > Cards). Card actions come from components/cards.js and dragging tiles from
 * components/sortable.js; this file puts the dashboard tiles back in their first order.
 */
const { dom, toast } = window.Ombri;
const { $ } = dom;

const tiles = $('#tiles');
const first = [...tiles.children];
$('#tileReset').addEventListener('click', () => {
  tiles.append(...first);
  toast('Layout reset');
});
tiles.addEventListener('ombri:sort', () => toast('Layout saved'));
