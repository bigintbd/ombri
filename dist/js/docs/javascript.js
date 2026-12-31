(() => {
  // src/js/docs/javascript.js
  var { dom, command, toast, enhance } = window.Ombri;
  var { $, html, render, icon, initials, tone } = dom;
  var team = ["Mia Reyes", "Leo Kim", "Sara Patel"];
  render(
    $("#dxPeople"),
    html`<ul class="list-group">
    ${team.map(
      (name, i) => html`<li class="list-group-item d-flex align-items-center gap-2">
          <span class="av ${tone(i)} is-round" aria-hidden="true">${initials(name)}</span>${name}
          <span class="ms-auto">${icon("check")}</span>
        </li>`
    )}
  </ul>`
  );
  $("#dxAddField").addEventListener("click", () => {
    const box = $("#dxFields");
    const n = box.children.length + 1;
    box.append(
      html`<div class="mb-3">
      <label class="form-label" for="dxNote${n}">Note ${n}</label>
      <textarea class="form-control" id="dxNote${n}" rows="2" data-count="80" aria-describedby="dxNote${n}N"></textarea>
      <span class="count" id="dxNote${n}N" aria-live="polite"></span>
    </div>`
    );
    enhance(box.lastElementChild);
  });
  command?.register([
    {
      id: "docs-new-product",
      group: "Actions",
      label: "New product",
      hint: "From the docs",
      icon: "plus",
      keywords: "add create item",
      run: () => toast("This would open the new product form")
    }
  ]);
  var log = $("#dxLog");
  var note = (text) => {
    log.prepend(html`<li>${text}</li>`);
    while (log.children.length > 5) log.lastElementChild.remove();
  };
  document.addEventListener("ombri:settings", (e) => note(`ombri:settings changed ${e.detail.changed.join(", ")}`));
  document.addEventListener("ombri:relayout", () => note("ombri:relayout"));
})();
