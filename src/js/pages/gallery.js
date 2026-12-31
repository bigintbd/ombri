/**
 * Gallery (Pages > Gallery): the sample store's product drawings shown as a picture library. Albums at the
 * top pick a collection; the select, sort and layout switch change the grid; the heart keeps a favourite; a
 * picture opens in the shared viewer (data-lightbox, components/lightbox.js), which steps through the pictures
 * in view. Icons used here: i-heart i-maximize-2 i-images
 */
import { PRODUCTS, CATS, art, when } from '../apps/shop.js';

const { dom, toast } = window.Ombri;
const { $, html, render, icon } = dom;

// several pictures per product: each of its colours
const PICS = PRODUCTS.filter((p) => p.status !== 'Archived').flatMap((p) =>
  p.colours.map(([colour, , sw], k) => ({
    id: `${p.sku}-${k}`,
    p,
    colour,
    sw,
    name: `${p.name}, ${colour.toLowerCase()}`,
    cat: p.cat,
    date: new Date(p.created.getTime() + k * 86400000 * 3),
    fav: (p.i + k) % 5 === 0,
    size: (p.i + k) % 7 === 0 ? 'is-wide' : (p.i + k) % 5 === 2 ? 'is-tall' : '',
  })),
);

const grid = $('#glGridList');
const catSel = $('#glCat');
const sortSel = $('#glSort');
let cat = 'all';
let layout = 'grid';

render(
  catSel,
  html`<option value="all">Every collection</option>
    ${CATS.map((c) => html`<option value="${c}">${c}</option>`)}`,
);

function drawAlbums() {
  const albums = [['all', 'Every collection', PICS], ...CATS.map((c) => [c, c, PICS.filter((x) => x.cat === c)])].filter(
    ([, , list]) => list.length,
  );
  render(
    $('#glAlbums'),
    html`${albums.slice(0, 6).map(
      ([key, name, list]) =>
        html`<li>
          <button type="button" class="gl-alb${key === cat ? ' is-on' : ''}" data-cat="${key}" aria-pressed="${String(key === cat)}">
            <span class="gl-stack" aria-hidden="true">${list.slice(0, 3).map((x) => art(x.p, 'art-lg', x.sw))}</span>
            <span class="gl-alb-t"><b>${name}</b><small>${list.length} pictures</small></span>
          </button>
        </li>`,
    )}`,
  );
}

function draw() {
  let list = PICS.filter((x) => cat === 'all' || x.cat === cat);
  if (sortSel.value === 'name') list = list.slice().sort((a, b) => a.name.localeCompare(b.name));
  else if (sortSel.value === 'fav') list = list.slice().sort((a, b) => b.fav - a.fav || b.date - a.date);
  else list = list.slice().sort((a, b) => b.date - a.date);
  render($('#glH'), cat === 'all' ? 'All pictures' : cat);
  render($('#glSum'), `${list.length} pictures · ${list.filter((x) => x.fav).length} favourites`);
  $('#glNone').hidden = list.length > 0;
  grid.classList.toggle('is-mosaic', layout === 'mosaic');
  render(
    grid,
    html`${list.map(
      (x) =>
        html`<li class="gl-i ${layout === 'mosaic' ? x.size : ''}" data-id="${x.id}">
          <button type="button" class="gl-pic" data-lightbox="gallery" data-caption="${x.name} · ${x.p.sku}" aria-label="Open ${x.name}">
            ${art(x.p, 'art-xl', x.sw)}<span class="gl-zoom" aria-hidden="true">${icon('maximize-2')}</span>
          </button>
          <div class="gl-cap">
            <span class="gl-t"><b>${x.name}</b><small>${x.cat} · ${when(x.date, true)}</small></span>
            <button type="button" class="gl-fav" aria-pressed="${String(x.fav)}" aria-label="Favourite: ${x.name}">${icon('heart')}</button>
          </div>
        </li>`,
    )}`,
  );
}

$('#glAlbums').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  cat = b.dataset.cat;
  catSel.value = cat;
  drawAlbums();
  draw();
  $(`[data-cat="${CSS.escape(cat)}"]`)?.focus();
});
catSel.addEventListener('change', () => {
  cat = catSel.value;
  drawAlbums();
  draw();
});
sortSel.addEventListener('change', draw);
document
  .querySelector('input[name="glLayout"]')
  .closest('.seg')
  .addEventListener('change', (e) => {
    layout = e.target.value;
    draw();
  });
grid.addEventListener('click', (e) => {
  const b = e.target.closest('.gl-fav');
  if (!b) return;
  const x = PICS.find((y) => y.id === b.closest('.gl-i').dataset.id);
  x.fav = !x.fav;
  b.setAttribute('aria-pressed', String(x.fav));
  render(
    $('#glSum'),
    `${grid.children.length} pictures · ${PICS.filter((y) => (cat === 'all' || y.cat === cat) && y.fav).length} favourites`,
  );
  toast(x.fav ? `Added ${x.name} to favourites` : `Removed ${x.name} from favourites`);
});
drawAlbums();
draw();
