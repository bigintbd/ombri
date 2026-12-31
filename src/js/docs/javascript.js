/**
 * Docs, JavaScript page: building markup with Ombri.dom, adding to the command palette, and the events log.
 */
const { dom, command, toast, enhance } = window.Ombri;
const { $, html, render, icon, initials, tone } = dom;

// #region dom
const team = ['Mia Reyes', 'Leo Kim', 'Sara Patel'];
render(
  $('#dxPeople'),
  html`<ul class="list-group">
    ${team.map(
      (name, i) =>
        html`<li class="list-group-item d-flex align-items-center gap-2">
          <span class="av ${tone(i)} is-round" aria-hidden="true">${initials(name)}</span>${name}
          <span class="ms-auto">${icon('check')}</span>
        </li>`,
    )}
  </ul>`,
);
// Icons used here: i-check
// #endregion dom

// #region enhance
$('#dxAddField').addEventListener('click', () => {
  const box = $('#dxFields');
  const n = box.children.length + 1;
  box.append(
    html`<div class="mb-3">
      <label class="form-label" for="dxNote${n}">Note ${n}</label>
      <textarea class="form-control" id="dxNote${n}" rows="2" data-count="80" aria-describedby="dxNote${n}N"></textarea>
      <span class="count" id="dxNote${n}N" aria-live="polite"></span>
    </div>`,
  );
  // switch on the helpers in the new piece only
  enhance(box.lastElementChild);
});
// #endregion enhance

// #region command
command?.register([
  {
    id: 'docs-new-product',
    group: 'Actions',
    label: 'New product',
    hint: 'From the docs',
    icon: 'plus',
    keywords: 'add create item',
    run: () => toast('This would open the new product form'),
  },
]);
// #endregion command

// #region events
const log = $('#dxLog');
const note = (text) => {
  log.prepend(html`<li>${text}</li>`);
  while (log.children.length > 5) log.lastElementChild.remove();
};
document.addEventListener('ombri:settings', (e) => note(`ombri:settings changed ${e.detail.changed.join(', ')}`));
document.addEventListener('ombri:relayout', () => note('ombri:relayout'));
// #endregion events
