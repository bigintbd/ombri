/**
 * The task side sheet shared by the Project and Tasks pages: one task's title, status, person, priority,
 * due date, checklist and comments, changed in place. Every change goes straight onto the task (the shared
 * TASKS list in apps/work.js) and calls onChange(task, what) so the page can redraw; delete calls
 * onDelete(task). The sheet is built here, once, and added to the page's end.
 *
 *   const panel = taskPanel({ onChange, onDelete });   panel.open(task, opener)
 *
 * Icons used here: i-x i-trash-2 i-plus i-message-square i-list-checks i-folder-kanban i-send
 */
import { ME, person, face } from './team.js';
import { STATUS, PRI, project, dueText, isLate } from './work.js';

const { dom, toast } = window.Ombri;
const { $, html, render, icon } = dom;
const { Offcanvas } = window.bootstrap;

const iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;

export function taskPanel({ onChange = () => {}, onDelete = () => {} } = {}) {
  const el = html`<aside class="offcanvas offcanvas-end tp" id="taskPanel" tabindex="-1" aria-labelledby="tpH">
    <div class="offcanvas-header">
      <h2 class="offcanvas-title" id="tpH">Task</h2>
      <button type="button" class="btn btn-light btn-icon btn-sm ms-auto" id="tpDel" aria-label="Delete task" data-tip="Delete task">
        ${icon('trash-2')}
      </button>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body">
      <p class="tp-proj" id="tpProj"></p>
      <label class="visually-hidden" for="tpTitle">Title</label>
      <textarea class="form-control tp-title" id="tpTitle" rows="1" data-autosize maxlength="120"></textarea>
      <div class="tp-grid">
        <label for="tpStatus">Status</label
        ><select class="form-select form-select-sm" id="tpStatus">
          ${STATUS.map(([id, n]) => html`<option value="${id}">${n}</option>`)}
        </select>
        <label for="tpWho">Person</label
        ><select class="form-select form-select-sm" id="tpWho"></select>
        <label for="tpPri">Priority</label
        ><select class="form-select form-select-sm" id="tpPri">
          ${PRI.map(([id, n]) => html`<option value="${id}">${n}</option>`)}
        </select>
        <label for="tpDue">Due</label><input type="date" class="form-control form-control-sm" id="tpDue" /> <span>Time</span
        ><span class="tp-time" id="tpTime"></span>
      </div>
      <h3 class="tp-h">${icon('list-checks')}Checklist <small id="tpSubN"></small></h3>
      <ul class="tp-subs" id="tpSubs"></ul>
      <form class="tp-add" id="tpSubForm">
        <label class="visually-hidden" for="tpSubNew">New checklist item</label>
        <input type="text" class="form-control form-control-sm" id="tpSubNew" placeholder="Add an item" maxlength="80" autocomplete="off" />
        <button type="submit" class="btn btn-light btn-icon btn-sm" aria-label="Add item">${icon('plus')}</button>
      </form>
      <h3 class="tp-h">${icon('message-square')}Comments</h3>
      <ol class="tp-comments" id="tpComments"></ol>
      <form class="tp-add" id="tpComForm">
        <label class="visually-hidden" for="tpComNew">Write a comment</label>
        <textarea
          class="form-control form-control-sm"
          id="tpComNew"
          rows="1"
          data-autosize
          placeholder="Write a comment"
          maxlength="400"
        ></textarea>
        <button type="submit" class="btn btn-accent btn-icon btn-sm" aria-label="Post comment">${icon('send')}</button>
      </form>
    </div>
  </aside>`.firstElementChild;
  document.body.append(el);
  window.Ombri.enhance(el);
  const sheet = Offcanvas.getOrCreateInstance(el);
  let t = null;
  const notes = new Map(); // task id -> the comments written here

  const field = (id) => $(`#${id}`, el);
  const commit = (what) => {
    onChange(t, what);
    paintTime();
  };
  function paintTime() {
    field('tpTime').textContent = `${t.logged} of ${t.est} h logged · ${dueText(t)}`;
    field('tpTime').classList.toggle('is-late', isLate(t));
  }
  function paintSubs() {
    const done = t.subs.filter((s) => s.done).length;
    field('tpSubN').textContent = t.subs.length ? `${done} of ${t.subs.length}` : '';
    render(
      field('tpSubs'),
      html`${t.subs.map(
        (s, k) =>
          html`<li>
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="tpSub${k}" data-sub="${k}" ${s.done ? 'checked' : ''} /><label
                class="form-check-label"
                for="tpSub${k}"
                >${s.t}</label
              >
            </div>
            <button type="button" class="btn btn-light btn-icon btn-sm" data-sub-x="${k}" aria-label="Remove ${s.t}">${icon('x')}</button>
          </li>`,
      )}`,
    );
  }
  function paintComments() {
    const list = notes.get(t.id) || [];
    const sample = t.comments
      ? [{ by: project(t.project).lead, text: 'Can we keep this to the date? The next step waits on it.', at: 'Yesterday' }]
      : [];
    const all = [...sample, ...list];
    render(
      field('tpComments'),
      all.length
        ? html`${all.map(
            (c) =>
              html`<li>
                ${face(person(c.by), 'av-xs')}
                <div>
                  <b>${person(c.by).name}</b><small>${c.at}</small>
                  <p>${c.text}</p>
                </div>
              </li>`,
          )}`
        : html`<li class="tp-none">No comments yet</li>`,
    );
  }

  function open(task, opener) {
    t = task;
    const p = project(t.project);
    render(field('tpProj'), html`${icon('folder-kanban')}<a href="project.html?id=${p.id}">${p.name}</a><span>${t.id}</span>`);
    field('tpTitle').value = t.title;
    field('tpTitle').dispatchEvent(new Event('input'));
    field('tpStatus').value = t.status;
    render(
      field('tpWho'),
      html`${(p.team.includes(t.who) ? p.team : [...p.team, t.who]).map((id) => html`<option value="${id}">${person(id).name}</option>`)}`,
    );
    field('tpWho').value = t.who;
    field('tpPri').value = t.pri;
    field('tpDue').value = iso(t.due);
    paintTime();
    paintSubs();
    paintComments();
    if (opener) el.addEventListener('hidden.bs.offcanvas', () => opener.isConnected && opener.focus(), { once: true });
    sheet.show();
  }

  field('tpTitle').addEventListener('change', (e) => {
    const v = e.target.value.trim();
    if (!v) {
      e.target.value = t.title;
      return;
    }
    t.title = v;
    commit('title');
  });
  field('tpStatus').addEventListener('change', (e) => {
    t.status = e.target.value;
    if (t.status === 'done') t.subs.forEach((s) => (s.done = true));
    paintSubs();
    commit('status');
  });
  field('tpWho').addEventListener('change', (e) => {
    t.who = e.target.value;
    commit('who');
  });
  field('tpPri').addEventListener('change', (e) => {
    t.pri = e.target.value;
    commit('pri');
  });
  field('tpDue').addEventListener('change', (e) => {
    if (!e.target.value) {
      e.target.value = iso(t.due);
      return;
    }
    const [y, m, d] = e.target.value.split('-').map(Number);
    t.due = new Date(y, m - 1, d);
    commit('due');
  });
  field('tpSubs').addEventListener('change', (e) => {
    const k = e.target.dataset.sub;
    if (k === undefined) return;
    t.subs[k].done = e.target.checked;
    paintSubs();
    field(`tpSub${k}`).focus();
    commit('subs');
  });
  field('tpSubs').addEventListener('click', (e) => {
    const b = e.target.closest('[data-sub-x]');
    if (!b) return;
    const k = Number(b.dataset.subX);
    const [gone] = t.subs.splice(k, 1);
    paintSubs();
    field('tpSubNew').focus();
    commit('subs');
    toast(`Removed “${gone.t}”`, {
      undo: () => {
        t.subs.splice(k, 0, gone);
        paintSubs();
        commit('subs');
      },
    });
  });
  field('tpSubForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = field('tpSubNew').value.trim();
    if (!v) return;
    t.subs.push({ t: v, done: false });
    field('tpSubNew').value = '';
    paintSubs();
    commit('subs');
  });
  field('tpComForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const v = field('tpComNew').value.trim();
    if (!v) return;
    notes.set(t.id, [...(notes.get(t.id) || []), { by: ME.id, text: v, at: 'Just now' }]);
    field('tpComNew').value = '';
    field('tpComNew').dispatchEvent(new Event('input'));
    paintComments();
    t.comments += 1;
    commit('comments');
  });
  field('tpDel').addEventListener('click', () => {
    const gone = t;
    sheet.hide();
    onDelete(gone);
  });

  return { open, el };
}
