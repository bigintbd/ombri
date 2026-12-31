/**
 * Images and video: the second loading sample. Its picture is added after a short wait, so the shimmer that
 * .img-load shows while a picture is on its way can be seen; the button empties the box and loads it again.
 */
const { dom } = window.Ombri;
const { $ } = dom;

const box = $('#mdSlow');
let timer = 0;

function load() {
  clearTimeout(timer);
  box.classList.remove('is-loaded');
  box.replaceChildren();
  timer = setTimeout(() => {
    const img = new Image(1200, 800);
    img.className = 'object-fit-cover';
    img.alt = 'Green hills, loaded on demand';
    img.src = `img/scene-forest.webp?v=${Date.now()}`;
    box.append(img);
  }, 1600);
}

if (box) {
  $('#mdLoad').addEventListener('click', load);
  load();
}
