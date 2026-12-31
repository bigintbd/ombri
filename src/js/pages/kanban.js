/**
 * Kanban: three boards of cards in columns. Cards carry labels, people, a priority, a due date, a checklist
 * and comments. Drag and drop moves cards between and within columns; Alt with an arrow key does the same
 * from the keyboard. Columns can be renamed, given a limit, sorted, collapsed, cleared and added. Filters by
 * text, person, label and due date; a list view; a card editor. Changes can be undone.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-message-square i-paperclip i-list-checks i-calendar i-ellipsis i-chevrons-left
 * i-chevrons-right i-plus i-pencil i-arrow-down-wide-narrow i-archive i-flag i-x i-trash-2 i-gauge
 */
import { TODAY, plural } from '../apps/shop.js';
import { TEAM, ME, person, face } from '../apps/team.js';
import { fold } from '../apps/ui.js';

const { dom, toast, shapes } = window.Ombri;
const { $, $$, html, render, icon } = dom;
const { Modal } = window.bootstrap;

/* ---------- Data ---------- */
const LABELS = [
  { id: 'email', name: 'Email', c: 1 },
  { id: 'site', name: 'Website', c: 2 },
  { id: 'photo', name: 'Photos', c: 3 },
  { id: 'stock', name: 'Stock', c: 4 },
  { id: 'social', name: 'Social', c: 5 },
];
const PRI = { low: 'Low', mid: 'Normal', high: 'High', urgent: 'Urgent' };
const day = (n) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n);
let seq = 0;
const card = (title, o = {}) => ({
  id: `k${++seq}`,
  title,
  desc: o.desc || '',
  labels: o.labels || [],
  who: o.who || [],
  pri: o.pri || 'mid',
  due: o.due ?? null,
  check: (o.check || []).map(([t, done]) => ({ t, done })),
  comments: (o.comments || []).map(([by, text, ago]) => ({ by, text, ago })),
  files: o.files || 0,
});
const BOARDS = {
  sale: {
    name: 'January sale',
    about: 'Everything that has to happen before the sale starts on 4 January',
    goal: ['Sale starts', new Date(2027, 0, 4)],
    cols: [
      {
        id: 'backlog',
        name: 'Ideas',
        cards: [
          card('Bundle deal: throw and two cushions', { labels: ['site'], who: ['u4'], pri: 'low' }),
          card('Gift card bonus for orders over $150', {
            labels: ['email', 'site'],
            pri: 'low',
            comments: [['u12', 'Finance said yes in principle.', '2 days ago']],
          }),
          card('TikTok behind the scenes at the warehouse', { labels: ['social'], who: ['u12', 'u7'], pri: 'low' }),
        ],
      },
      {
        id: 'todo',
        name: 'To do',
        cards: [
          card('Pick the 40 products in the sale', {
            labels: ['stock', 'site'],
            who: ['u2', 'u3'],
            pri: 'high',
            due: day(2),
            check: [
              ['Home', true],
              ['Kitchen', true],
              ['Apparel', false],
              ['Lighting', false],
            ],
            comments: [['u3', 'Leave out the new spring cushions please.', 'Yesterday']],
          }),
          card('Banner for the home page', { labels: ['site', 'photo'], who: ['u4'], due: day(5), files: 2 }),
          card('Order 250 large boxes for Rotterdam', {
            labels: ['stock'],
            who: ['u8'],
            pri: 'urgent',
            due: day(-1),
            desc: 'Rotterdam ran out of large boxes. Leeds is sending 250 on Monday; order more from the supplier for January.',
          }),
          card('Last call email on the 11th', { labels: ['email'], who: ['u12'], due: day(16) }),
        ],
      },
      {
        id: 'doing',
        name: 'In progress',
        limit: 3,
        cards: [
          card('Write the three sale emails', {
            labels: ['email'],
            who: ['u12', 'u1'],
            pri: 'high',
            due: day(2),
            check: [
              ['Early access', true],
              ['Launch', true],
              ['Last call', false],
            ],
            comments: [
              ['u1', 'Love the last call one.', '3 hours ago'],
              ['u12', 'Thanks! Scheduling on Wednesday.', '1 hour ago'],
            ],
            files: 1,
          }),
          card('Photograph the sale products on white', {
            labels: ['photo'],
            who: ['u4'],
            due: day(3),
            check: [
              ['Home', true],
              ['Kitchen', false],
              ['Apparel', false],
            ],
            files: 18,
          }),
          card('Sale price rules in the shop', {
            labels: ['site'],
            who: ['u11'],
            pri: 'high',
            due: day(9),
            desc: '20% off home, 30% off apparel. Exclude gift cards and the spring collection.',
          }),
        ],
      },
      {
        id: 'review',
        name: 'Review',
        cards: [
          card('Instagram posts for the first week', {
            labels: ['social', 'photo'],
            who: ['u12'],
            due: day(4),
            comments: [['u2', 'Can we use the moss throw in the first one?', '20 minutes ago']],
            files: 7,
          }),
        ],
      },
      {
        id: 'done',
        name: 'Done',
        cards: [
          card('Sale dates agreed', { labels: [], who: ['u1', 'u2'], check: [['Dates', true]] }),
          card('Discount codes created', {
            labels: ['site'],
            who: ['u11'],
            check: [
              ['SALE20', true],
              ['SALE30', true],
            ],
          }),
          card('Stock count before the sale', { labels: ['stock'], who: ['u7', 'u8'] }),
        ],
      },
    ],
  },
  spring: {
    name: 'Spring collection',
    about: 'New pieces for March: samples, photos and the launch',
    goal: ['Launch', new Date(2027, 2, 1)],
    cols: [
      {
        id: 'todo',
        name: 'To do',
        cards: [
          card('Choose the colours for linen', { labels: ['stock'], who: ['u3'], due: day(20) }),
          card('Brief the photographer', { labels: ['photo'], who: ['u4'], due: day(25) }),
        ],
      },
      {
        id: 'doing',
        name: 'In progress',
        limit: 4,
        cards: [
          card('Samples from Atelier Rousseau', {
            labels: ['stock'],
            who: ['u3'],
            due: day(10),
            check: [
              ['Mugs', true],
              ['Bowls', false],
            ],
          }),
        ],
      },
      { id: 'done', name: 'Done', cards: [card('Mood board', { labels: ['photo'], who: ['u4', 'u12'] })] },
    ],
  },
  ops: {
    name: 'Warehouse',
    about: 'Jobs in the Leeds and Rotterdam warehouses this week',
    cols: [
      {
        id: 'todo',
        name: 'To do',
        cards: [
          card('Fix the heating in bay 3', { labels: [], who: ['u7'], pri: 'urgent', due: day(1) }),
          card('Second layer of paper around candle jars', { labels: ['stock'], who: ['u7'], due: day(0) }),
        ],
      },
      {
        id: 'doing',
        name: 'Doing',
        limit: 2,
        cards: [
          card('Pack the Monday collection', {
            labels: ['stock'],
            who: ['u7', 'u8'],
            due: day(1),
            check: [
              ['Labels printed', true],
              ['Pallets wrapped', false],
            ],
          }),
        ],
      },
      { id: 'done', name: 'Done', cards: [] },
    ],
  },
};

/* ---------- State ---------- */
const state = { board: 'sale', q: '', who: new Set(), label: '', due: '', view: 'board', collapsed: new Set() };
const B = () => BOARDS[state.board];
const lab = (id) => LABELS.find((l) => l.id === id);
const live = (t) => {
  $('#bLive').textContent = '';
  setTimeout(() => ($('#bLive').textContent = t), 30);
};
const dueText = (d) => {
  const n = Math.round((d - TODAY) / 864e5);
  return n === 0
    ? 'Today'
    : n === 1
      ? 'Tomorrow'
      : n === -1
        ? 'Yesterday'
        : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};
const dueTone = (c, col) => {
  if (!c.due || col.id === 'done') return '';
  const n = Math.round((c.due - TODAY) / 864e5);
  return n < 0 ? 'is-late' : n <= 2 ? 'is-soon' : '';
};
function shown(c) {
  const q = fold(state.q.trim());
  if (q && !fold(`${c.title} ${c.desc} ${c.labels.map((l) => lab(l).name).join(' ')}`).includes(q)) return false;
  if (state.who.size && !c.who.some((w) => state.who.has(w))) return false;
  if (state.label && !c.labels.includes(state.label)) return false;
  if (state.due === 'late' && !(c.due && c.due < TODAY)) return false;
  if (state.due === 'week' && !(c.due && c.due >= TODAY && c.due - TODAY <= 7 * 864e5)) return false;
  if (state.due === 'none' && c.due) return false;
  return true;
}
const filtering = () => state.q || state.who.size || state.label || state.due;

/* ---------- Drawing ---------- */
function cardHtml(c, col) {
  const done = c.check.filter((x) => x.done).length;
  return html`<li class="kb-card ${c.pri === 'urgent' ? 'is-urgent' : ''}" data-card="${c.id}" draggable="true">
    <button type="button" class="kb-open" data-open="${c.id}" aria-describedby="bHelp">
      <span class="visually-hidden">Open ${c.title}</span>
    </button>
    ${c.labels.length ? html`<span class="kb-labs">${c.labels.map((l) => html`<span class="mail-lab lab-${lab(l).c}">${lab(l).name}</span>`)}</span>` : ''}
    <b class="kb-t">${c.title}</b>
    ${c.desc ? html`<p class="kb-d" dir="auto">${c.desc}</p>` : ''}
    ${c.check.length ? html`<span class="kb-prog ${done === c.check.length ? 'is-done' : ''}"><i class="w-var" data-var-w="${Math.round((done / c.check.length) * 100)}%"></i></span>` : ''}
    <span class="kb-f">
      ${c.pri === 'high' || c.pri === 'urgent' ? html`<span class="kb-pri ${c.pri}">${icon('flag')}${PRI[c.pri]}</span>` : ''}
      ${c.due ? html`<span class="kb-due ${dueTone(c, col)}">${icon('calendar')}${dueText(c.due)}</span>` : ''}
      ${c.check.length ? html`<span class="kb-n">${icon('list-checks')}${done}/${c.check.length}</span>` : ''}
      ${c.comments.length ? html`<span class="kb-n">${icon('message-square')}${c.comments.length}</span>` : ''}
      ${c.files ? html`<span class="kb-n">${icon('paperclip')}${c.files}</span>` : ''}
      <span class="avs">${c.who.slice(0, 3).map((id) => face(person(id), 'av-xs'))}</span>
    </span>
  </li>`;
}
function board() {
  const b = B();
  return html`${b.cols.map((col) => {
      const list = col.cards.filter(shown);
      const over = col.limit && col.cards.length > col.limit;
      const folded = state.collapsed.has(col.id);
      return html`<section
        class="kb-col ${folded ? 'is-folded' : ''} ${over ? 'is-over-limit' : ''}"
        data-col="${col.id}"
        aria-labelledby="kh-${col.id}"
      >
        <header class="kb-ch">
          <h3 id="kh-${col.id}">${col.name}</h3>
          <span class="kb-count ${over ? 'is-over' : ''}" title="${col.limit ? `Limit ${col.limit}` : ''}"
            >${filtering() ? `${list.length} of ${col.cards.length}` : col.cards.length}${col.limit ? html` / ${col.limit}` : ''}</span
          >
          <span class="dropdown">
            <button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              aria-label="${col.name} column actions"
            >
              ${icon('ellipsis')}
            </button>
            <span class="dropdown-menu dropdown-menu-end">
              <button type="button" class="dropdown-item" data-colact="rename">${icon('pencil')}Rename</button>
              <button type="button" class="dropdown-item" data-colact="limit">
                ${icon('gauge')}${col.limit ? 'Change the limit' : 'Set a limit'}
              </button>
              <button type="button" class="dropdown-item" data-colact="sort">${icon('arrow-down-wide-narrow')}Sort by due date</button>
              <button type="button" class="dropdown-item" data-colact="fold">
                ${icon(folded ? 'chevrons-right' : 'chevrons-left')}${folded ? 'Expand' : 'Collapse'}
              </button>
              ${col.cards.length ? html`<button type="button" class="dropdown-item" data-colact="clear">${icon('archive')}Archive every card</button>` : ''}
              ${b.cols.length > 1 ? html`<button type="button" class="dropdown-item pop-danger" data-colact="delete">${icon('trash-2')}Delete column</button>` : ''}
            </span>
          </span>
        </header>
        ${over ? html`<p class="kb-warn">${plural(col.cards.length - col.limit, 'card')} over the limit of ${col.limit}</p>` : ''}
        <ol class="kb-cards" data-drop="${col.id}" aria-label="${col.name} cards">
          ${list.map((c) => cardHtml(c, col))}${!list.length ? html`<li class="kb-empty">${filtering() ? 'No cards match' : 'Drop cards here'}</li>` : ''}
        </ol>
        <form class="kb-add" data-addform="${col.id}" hidden>
          <label class="visually-hidden" for="ka-${col.id}">New card in ${col.name}</label>
          <textarea class="form-control form-control-sm" id="ka-${col.id}" rows="2" placeholder="What needs doing?"></textarea>
          <span
            ><button type="submit" class="btn btn-accent btn-sm">Add card</button
            ><button type="button" class="btn btn-light btn-sm" data-addcancel>Cancel</button></span
          >
        </form>
        <button type="button" class="kb-addb" data-add-card="${col.id}">${icon('plus')}Add a card</button>
      </section>`;
    })}<button type="button" class="kb-newcol" id="bNewCol">${icon('plus')}Add a column</button>`;
}
function list() {
  const rows = B().cols.flatMap((col) => col.cards.filter(shown).map((c) => ({ c, col })));
  return html`<div class="card kb-list">
    <div class="table-responsive">
      <table class="table tr">
        <caption class="visually-hidden">
          Cards on ${B().name}
        </caption>
        <thead>
          <tr>
            <th scope="col">Card</th>
            <th scope="col">Column</th>
            <th scope="col">Labels</th>
            <th scope="col">People</th>
            <th scope="col">Due</th>
            <th scope="col">Priority</th>
            <th scope="col">Checklist</th>
          </tr>
        </thead>
        <tbody>
          ${
            rows.length
              ? rows.map(({ c, col }) => {
                  const done = c.check.filter((x) => x.done).length;
                  return html`<tr>
                    <td><button type="button" class="kb-lt" data-open="${c.id}">${c.title}</button></td>
                    <td>${col.name}</td>
                    <td>${c.labels.map((l) => html`<span class="mail-lab lab-${lab(l).c}">${lab(l).name}</span> `)}</td>
                    <td><span class="avs">${c.who.map((id) => face(person(id), 'av-xs'))}</span></td>
                    <td>
                      ${c.due ? html`<span class="kb-due ${dueTone(c, col)}">${dueText(c.due)}</span>` : html`<span class="text-body-secondary">None</span>`}
                    </td>
                    <td>${PRI[c.pri]}</td>
                    <td>${c.check.length ? `${done} of ${c.check.length}` : ''}</td>
                  </tr>`;
                })
              : html`<tr>
                  <td colspan="7" class="text-center text-body-secondary py-4">No cards match</td>
                </tr>`
          }
        </tbody>
      </table>
    </div>
  </div>`;
}
function summary() {
  const all = B().cols.flatMap((c) => c.cards.map((x) => ({ x, col: c })));
  const done = B().cols.find((c) => c.id === 'done')?.cards.length || 0;
  const late = all.filter(({ x, col }) => dueTone(x, col) === 'is-late').length;
  const soon = all.filter(({ x, col }) => dueTone(x, col) === 'is-soon').length;
  const pct = all.length ? Math.round((done / all.length) * 100) : 0;
  render(
    $('#bSum'),
    html`<div class="kb-sum-i"><small>Cards</small><b>${all.length}</b></div>
      <div class="kb-sum-i">
        <small>Done</small><b>${pct}%</b
        ><span
          class="meter sm"
          data-var-p="${pct}%"
          data-var-c="var(--good)"
          role="progressbar"
          aria-label="Done"
          aria-valuenow="${pct}"
          aria-valuemin="0"
          aria-valuemax="100"
          ><i></i
        ></span>
      </div>
      <div class="kb-sum-i ${late ? 'is-bad' : ''}"><small>Late</small><b>${late}</b></div>
      <div class="kb-sum-i"><small>Due in 2 days</small><b>${soon}</b></div>
      ${
        B().goal
          ? html`<div class="kb-sum-i"><small>${B().goal[0]}</small><b>${dueText(B().goal[1])}</b></div>`
          : html`<div class="kb-sum-i"><small>Columns</small><b>${B().cols.length}</b></div>`
      }`,
  );
}
function draw() {
  $('#bTitle').textContent = B().name;
  $('#bAbout').textContent = B().about || 'A board for your team';
  document.title = `${B().name} · Kanban · Ombri`;
  $('#bDelOn').disabled = Object.keys(BOARDS).length < 2;
  render($('#board'), state.view === 'board' ? board() : list());
  $('#board').dataset.view = state.view;
  $('#bHelp').hidden = state.view !== 'board';
  shapes.apply($('#board'));
  summary();
  const used = new Set(B().cols.flatMap((c) => c.cards.flatMap((x) => x.who)));
  render(
    $('#bPeople'),
    html`${TEAM.filter((p) => used.has(p.id)).map(
      (p) =>
        html`<button type="button" class="kb-pp" data-who="${p.id}" aria-pressed="${state.who.has(p.id)}" title="${p.name}">
          <span class="visually-hidden">${p.name}</span>${face(p, 'av-sm')}
        </button>`,
    )}`,
  );
  shapes.apply($('#bPeople'));
  $('#bClear').hidden = !filtering();
}

/* ---------- Filters ---------- */
render(
  $('#bLabel'),
  html`<option value="">Any label</option>
    ${LABELS.map((l) => html`<option value="${l.id}">${l.name}</option>`)}`,
);
$('#bQ').addEventListener('input', (e) => {
  state.q = e.target.value;
  draw();
});
$('#bLabel').addEventListener('change', (e) => {
  state.label = e.target.value;
  draw();
});
$('#bDue').addEventListener('change', (e) => {
  state.due = e.target.value;
  draw();
});
$('#bPeople').addEventListener('click', (e) => {
  const b = e.target.closest('[data-who]');
  if (!b) return;
  const id = b.dataset.who;
  if (state.who.has(id)) state.who.delete(id);
  else state.who.add(id);
  draw();
  $(`#bPeople [data-who="${id}"]`).focus();
});
$('#bClear').addEventListener('click', () => {
  state.q = '';
  state.label = '';
  state.due = '';
  state.who.clear();
  $('#bQ').value = '';
  $('#bLabel').value = '';
  $('#bDue').value = '';
  draw();
  $('#bQ').focus();
});
$('#bViews').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (!b) return;
  state.view = b.dataset.view;
  $$('#bViews [data-view]').forEach((x) => {
    x.classList.toggle('active', x === b);
    x.setAttribute('aria-pressed', String(x === b));
  });
  draw();
});
function pickBoard(id) {
  state.board = id;
  state.collapsed.clear();
  $('#bBoard').value = id;
  draw();
}
$('#bBoard').addEventListener('change', (e) => pickBoard(e.target.value));

/* ---------- Boards: new, rename, copy, delete ---------- */
const TEMPLATES = {
  blank: ['To do', 'Doing', 'Done'],
  sprint: ['Backlog', 'To do', 'In progress', 'Review', 'Done'],
  content: ['Ideas', 'Writing', 'Editing', 'Scheduled', 'Published'],
  hiring: ['Applied', 'Phone call', 'Interview', 'Offer', 'Hired'],
};
const slug = (t) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '') || 'board';
function boardOptions() {
  render($('#bBoard'), html`${Object.entries(BOARDS).map(([id, b]) => html`<option value="${id}">${b.name}</option>`)}`);
  $('#bBoard').value = state.board;
}
let boardMode = 'new';
function askBoardForm(mode) {
  boardMode = mode;
  const f = $('#bbForm');
  f.reset();
  $('#bbName').classList.remove('is-invalid');
  $('#bbKinds').hidden = mode !== 'new';
  render($('#bbH'), mode === 'new' ? 'New board' : mode === 'copy' ? 'Copy board' : 'Rename board');
  render($('#bbGo'), mode === 'new' ? 'Make the board' : mode === 'copy' ? 'Make the copy' : 'Save');
  if (mode !== 'new') {
    $('#bbName').value = mode === 'copy' ? `${B().name} (copy)` : B().name;
    $('#bbAbout').value = B().about || '';
  }
  Modal.getOrCreateInstance($('#bBoardBox')).show();
}
$('#bNewOn').addEventListener('click', () => askBoardForm('new'));
$('#bEditOn').addEventListener('click', () => askBoardForm('edit'));
$('#bCopyOn').addEventListener('click', () => askBoardForm('copy'));
$('#bBoardBox').addEventListener('shown.bs.modal', () => $('#bbName').select());
$('#bbForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = $('#bbName').value.trim();
  $('#bbName').classList.toggle('is-invalid', !name);
  $('#bbName').setAttribute('aria-invalid', String(!name));
  if (!name) {
    $('#bbName').focus();
    return;
  }
  const about = $('#bbAbout').value.trim();
  Modal.getOrCreateInstance($('#bBoardBox')).hide();
  if (boardMode === 'edit') {
    const before = [B().name, B().about];
    Object.assign(B(), { name, about });
    boardOptions();
    draw();
    toast(`Board renamed to ${name}`, {
      undo: () => {
        [B().name, B().about] = before;
        boardOptions();
        draw();
      },
    });
    return;
  }
  let id = slug(name);
  while (BOARDS[id]) id += '-2';
  if (boardMode === 'copy') {
    BOARDS[id] = {
      name,
      about,
      goal: B().goal,
      cols: B().cols.map((c) => ({ ...c, cards: c.cards.map((x) => ({ ...x, id: `k${++seq}`, check: x.check.map((k) => ({ ...k })) })) })),
    };
  } else {
    const kind = new FormData($('#bbForm')).get('tpl');
    BOARDS[id] = {
      name,
      about,
      cols: TEMPLATES[kind].map((n, i, all) => ({ id: i === 0 ? 'todo' : i === all.length - 1 ? 'done' : slug(n), name: n, cards: [] })),
    };
  }
  boardOptions();
  pickBoard(id);
  toast(boardMode === 'copy' ? `${name} made from a copy` : `${name} is ready. Add the first card.`);
});
$('#bDelOn').addEventListener('click', () => {
  const n = B().cols.reduce((a, c) => a + c.cards.length, 0);
  render($('#bDelSay'), `${B().name} and its ${n === 1 ? 'card' : `${n} cards`} go. You can undo this for a few seconds after.`);
  Modal.getOrCreateInstance($('#bDel')).show();
});
$('#bDelGo').addEventListener('click', () => {
  const id = state.board;
  const gone = BOARDS[id];
  const order = Object.keys(BOARDS);
  delete BOARDS[id];
  Modal.getOrCreateInstance($('#bDel')).hide();
  boardOptions();
  pickBoard(Object.keys(BOARDS)[0]);
  toast(`${gone.name} deleted`, {
    undo: () => {
      const rest = { ...BOARDS };
      order.forEach((k) => delete BOARDS[k]);
      order.forEach((k) => (BOARDS[k] = k === id ? gone : rest[k]));
      Object.keys(rest).forEach((k) => (BOARDS[k] ??= rest[k]));
      boardOptions();
      pickBoard(id);
    },
  });
});

/* ---------- Finding and moving cards ---------- */
const where = (id) => {
  for (const col of B().cols) {
    const i = col.cards.findIndex((c) => c.id === id);
    if (i >= 0) return { col, i, c: col.cards[i] };
  }
  return null;
};
function moveCard(id, toCol, toIndex, say = true) {
  const from = where(id);
  const col = B().cols.find((c) => c.id === toCol);
  const before = { col: from.col.id, i: from.i };
  from.col.cards.splice(from.i, 1);
  col.cards.splice(Math.max(0, Math.min(toIndex, col.cards.length)), 0, from.c);
  draw();
  if (say) {
    const msg =
      from.col === col
        ? `${from.c.title}: now ${toIndex + 1} of ${col.cards.length} in ${col.name}`
        : `${from.c.title} moved to ${col.name}`;
    live(msg);
    if (from.col !== col)
      toast(msg, {
        undo: () => {
          moveCard(id, before.col, before.i, false);
        },
      });
    if (col.limit && col.cards.length > col.limit) toast(`${col.name} is over its limit of ${col.limit}`);
  }
}
let dragging = null;
const boardEl = $('#board');
boardEl.addEventListener('dragstart', (e) => {
  const li = e.target.closest('[data-card]');
  if (!li) return;
  dragging = li.dataset.card;
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', dragging);
  requestAnimationFrame(() => li.classList.add('is-drag'));
});
boardEl.addEventListener('dragend', () => {
  dragging = null;
  $$('.is-drag, .is-target', boardEl).forEach((x) => x.classList.remove('is-drag', 'is-target'));
  $('.kb-ghost', boardEl)?.remove();
});
const ghost = document.createElement('li');
ghost.className = 'kb-ghost';
ghost.setAttribute('aria-hidden', 'true');
boardEl.addEventListener('dragover', (e) => {
  const listEl = e.target.closest('[data-drop]');
  if (!listEl || !dragging) return;
  e.preventDefault();
  $$('.is-target', boardEl).forEach((x) => x !== listEl && x.classList.remove('is-target'));
  listEl.classList.add('is-target');
  const after = [...listEl.querySelectorAll('[data-card]:not(.is-drag)')].find(
    (li) => e.clientY < li.getBoundingClientRect().top + li.offsetHeight / 2,
  );
  if (after) listEl.insertBefore(ghost, after);
  else listEl.append(ghost);
});
boardEl.addEventListener('drop', (e) => {
  const listEl = e.target.closest('[data-drop]');
  if (!listEl || !dragging) return;
  e.preventDefault();
  const items = [...listEl.children].filter((x) => x.matches('[data-card]:not(.is-drag)') || x === ghost);
  let index = items.indexOf(ghost);
  const col = B().cols.find((c) => c.id === listEl.dataset.drop);
  // the index counts shown cards; map it to the column's full list
  const shownCards = col.cards.filter((c) => shown(c) && c.id !== dragging);
  const anchor = shownCards[index];
  index = anchor ? col.cards.filter((c) => c.id !== dragging).indexOf(anchor) : col.cards.filter((c) => c.id !== dragging).length;
  moveCard(dragging, col.id, index);
});
boardEl.addEventListener('keydown', (e) => {
  const li = e.target.closest('[data-card]');
  if (!li || !e.altKey || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(e.key)) return;
  e.preventDefault();
  const id = li.dataset.card;
  const { col, i } = where(id);
  const cols = B().cols;
  const ci = cols.indexOf(col);
  if (e.key === 'ArrowLeft' && ci > 0) moveCard(id, cols[ci - 1].id, cols[ci - 1].cards.length);
  else if (e.key === 'ArrowRight' && ci < cols.length - 1) moveCard(id, cols[ci + 1].id, cols[ci + 1].cards.length);
  else if (e.key === 'ArrowUp' && i > 0) moveCard(id, col.id, i - 1);
  else if (e.key === 'ArrowDown' && i < col.cards.length - 1) moveCard(id, col.id, i + 1);
  else return;
  $(`[data-open="${id}"]`, boardEl)?.focus();
});

/* ---------- Columns and adding cards ---------- */
document.addEventListener('click', (e) => {
  const add = e.target.closest('[data-add-card]');
  if (!add) return;
  let colId = add.dataset.addCard;
  if (!B().cols.some((c) => c.id === colId)) colId = B().cols[0].id;
  if (state.view !== 'board') $('#bViews [data-view="board"]').click();
  state.collapsed.delete(colId);
  if (state.collapsed.size) draw();
  const f = $(`[data-addform="${colId}"]`, boardEl);
  f.hidden = false;
  $(`[data-add-card="${colId}"]`, boardEl).hidden = true;
  $('textarea', f).focus();
});
boardEl.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-addform]');
  if (!f) return;
  e.preventDefault();
  const title = $('textarea', f).value.trim();
  if (!title) return $('textarea', f).focus();
  const col = B().cols.find((c) => c.id === f.dataset.addform);
  col.cards.push(card(title, { who: [ME.id] }));
  draw();
  live(`${title} added to ${col.name}`);
  const again = $(`[data-addform="${col.id}"]`, boardEl);
  again.hidden = false;
  $(`[data-add-card="${col.id}"]`, boardEl).hidden = true;
  $('textarea', again).focus();
});
boardEl.addEventListener('keydown', (e) => {
  const ta = e.target.closest('[data-addform] textarea');
  if (!ta) return;
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    ta.form.requestSubmit();
  } else if (e.key === 'Escape') ta.form.querySelector('[data-addcancel]').click();
});
boardEl.addEventListener('click', (e) => {
  const cancel = e.target.closest('[data-addcancel]');
  if (cancel) {
    const f = cancel.closest('[data-addform]');
    f.hidden = true;
    $(`[data-add-card="${f.dataset.addform}"]`, boardEl).hidden = false;
    $(`[data-add-card="${f.dataset.addform}"]`, boardEl).focus();
    return;
  }
  if (e.target.closest('#bNewCol')) {
    const name = 'New column';
    const id = `c${Date.now().toString(36)}`;
    B().cols.push({ id, name, cards: [] });
    draw();
    renameCol(id);
    return;
  }
  const open = e.target.closest('[data-open]');
  if (open) return edit(open.dataset.open);
  const act = e.target.closest('[data-colact]');
  if (!act) return;
  const colEl = act.closest('[data-col]');
  const col = B().cols.find((c) => c.id === colEl.dataset.col);
  const a = act.dataset.colact;
  if (a === 'rename') renameCol(col.id);
  else if (a === 'limit') {
    const head = $('.kb-ch', colEl);
    render(
      head,
      html`<form class="kb-limit" data-limit="${col.id}">
        <label for="kl-${col.id}">Most cards in ${col.name}</label
        ><input
          class="form-control form-control-sm"
          type="number"
          min="0"
          max="50"
          id="kl-${col.id}"
          value="${col.limit || ''}"
          placeholder="No limit"
        /><button type="submit" class="btn btn-accent btn-sm">Set</button>
      </form>`,
    );
    $('input', head).focus();
  } else if (a === 'sort') {
    const before = col.cards.slice();
    col.cards.sort((x, y) => (x.due || Infinity) - (y.due || Infinity));
    draw();
    toast(`${col.name} sorted by due date`, {
      undo: () => {
        col.cards = before;
        draw();
      },
    });
  } else if (a === 'fold') {
    if (state.collapsed.has(col.id)) state.collapsed.delete(col.id);
    else state.collapsed.add(col.id);
    draw();
  } else if (a === 'clear') {
    const before = col.cards.slice();
    col.cards = [];
    draw();
    toast(`${plural(before.length, 'card')} archived from ${col.name}`, {
      undo: () => {
        col.cards = before;
        draw();
      },
    });
  } else if (a === 'delete') {
    const i = B().cols.indexOf(col);
    const target = B().cols[i === 0 ? 1 : i - 1];
    B().cols.splice(i, 1);
    target.cards.push(...col.cards);
    draw();
    toast(`${col.name} deleted${col.cards.length ? `, its cards moved to ${target.name}` : ''}`, {
      undo: () => {
        target.cards.splice(target.cards.length - col.cards.length, col.cards.length);
        B().cols.splice(i, 0, col);
        draw();
      },
    });
  }
});
function renameCol(id) {
  const col = B().cols.find((c) => c.id === id);
  const h = $(`[data-col="${id}"] h3`, boardEl);
  render(
    h,
    html`<label class="visually-hidden" for="kr-${id}">Column name</label
      ><input class="form-control form-control-sm kb-rename" id="kr-${id}" value="${col.name}" maxlength="30" />`,
  );
  const input = $('input', h);
  input.focus();
  input.select();
  const done = (save) => {
    if (save && input.value.trim()) col.name = input.value.trim();
    draw();
    $(`[data-col="${id}"] .kb-ch .dropdown button`, boardEl)?.focus();
  };
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') done(true);
    else if (e.key === 'Escape') done(false);
  });
  input.addEventListener('blur', () => done(true), { once: true });
}
boardEl.addEventListener('submit', (e) => {
  const f = e.target.closest('[data-limit]');
  if (!f) return;
  e.preventDefault();
  const col = B().cols.find((c) => c.id === f.dataset.limit);
  const n = Number($('input', f).value);
  col.limit = n > 0 ? n : undefined;
  draw();
  toast(col.limit ? `${col.name} limited to ${col.limit} cards` : `${col.name} has no limit now`);
});

/* ---------- The card editor ---------- */
const modal = Modal.getOrCreateInstance($('#bCard'));
let open = null;
let draft = null;
function edit(id) {
  open = where(id);
  draft = JSON.parse(JSON.stringify({ ...open.c, due: open.c.due ? open.c.due.getTime() : null }));
  $('#bcTitle').value = draft.title;
  $('#bcDesc').value = draft.desc;
  $('#bcDesc').dispatchEvent(new Event('input'));
  render($('#bcCol'), html`${B().cols.map((c) => html`<option value="${c.id}">${c.name}</option>`)}`);
  $('#bcCol').value = open.col.id;
  $('#bcPri').value = draft.pri;
  $('#bcDue').value = draft.due ? new Date(draft.due).toLocaleDateString('sv-SE') : '';
  render(
    $('#bcWho'),
    html`${TEAM.filter((p) => !['invited', 'suspended'].includes(p.status)).map(
      (p) =>
        html`<input
            type="checkbox"
            class="btn-check"
            id="bw-${p.id}"
            value="${p.id}"
            ${draft.who.includes(p.id) ? dom.raw('checked') : ''}
          /><label class="kb-chip" for="bw-${p.id}" title="${p.name}">${face(p, 'av-xs')}<span>${p.first}</span></label>`,
    )}`,
  );
  render(
    $('#bcLabels'),
    html`${LABELS.map(
      (l) =>
        html`<input
            type="checkbox"
            class="btn-check"
            id="bl-${l.id}"
            value="${l.id}"
            ${draft.labels.includes(l.id) ? dom.raw('checked') : ''}
          /><label class="kb-chip lab-${l.c}" for="bl-${l.id}"><i class="mail-dot" aria-hidden="true"></i><span>${l.name}</span></label>`,
    )}`,
  );
  shapes.apply($('#bcWho'));
  drawCheck();
  drawComments();
  $('#bcForm').classList.remove('was-validated');
  modal.show();
}
function drawCheck() {
  const done = draft.check.filter((x) => x.done).length;
  const pct = draft.check.length ? Math.round((done / draft.check.length) * 100) : 0;
  $('#bcCheckN').textContent = draft.check.length ? `${done} of ${draft.check.length}` : 'No items yet';
  $('#bcBar').setAttribute('aria-valuenow', String(pct));
  $('#bcBar .progress-bar').style.setProperty('--w', `${pct}%`);
  render(
    $('#bcCheck'),
    html`${draft.check.map(
      (x, i) =>
        html`<li>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="bci-${i}" data-ci="${i}" ${x.done ? dom.raw('checked') : ''} /><label
              class="form-check-label"
              for="bci-${i}"
              >${x.t}</label
            >
          </div>
          <button type="button" class="btn btn-light btn-icon btn-sm" data-cdel="${i}" aria-label="Remove ${x.t}">${icon('x')}</button>
        </li>`,
    )}`,
  );
}
function drawComments() {
  render(
    $('#bcComments'),
    draft.comments.length
      ? html`${draft.comments.map((c) => {
          const p = person(c.by);
          return html`<li>
            ${face(p, 'av-sm')}
            <div>
              <p><b>${p === ME ? 'You' : p.name}</b><small>${c.ago}</small></p>
              <p>${c.text}</p>
            </div>
          </li>`;
        })}`
      : html`<li class="kb-none">No comments yet</li>`,
  );
  shapes.apply($('#bcComments'));
}
$('#bcCheck').addEventListener('change', (e) => {
  const i = e.target.dataset.ci;
  if (i === undefined) return;
  draft.check[Number(i)].done = e.target.checked;
  drawCheck();
  $(`#bci-${i}`).focus();
});
$('#bcCheck').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cdel]');
  if (!b) return;
  draft.check.splice(Number(b.dataset.cdel), 1);
  drawCheck();
  $('#bcItem').focus();
});
const addItem = () => {
  const t = $('#bcItem').value.trim();
  if (!t) return;
  draft.check.push({ t, done: false });
  $('#bcItem').value = '';
  drawCheck();
  $('#bcItem').focus();
};
$('#bcItemAdd').addEventListener('click', addItem);
$('#bcItem').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    addItem();
  }
});
$('#bcCommentAdd').addEventListener('click', () => {
  const t = $('#bcComment').value.trim();
  if (!t) return $('#bcComment').focus();
  draft.comments.push({ by: ME.id, text: t, ago: 'Just now' });
  $('#bcComment').value = '';
  $('#bcComment').dispatchEvent(new Event('input'));
  drawComments();
});
$('#bcForm').addEventListener('submit', (e) => {
  e.preventDefault();
  if (!$('#bcTitle').value.trim()) {
    $('#bcForm').classList.add('was-validated');
    $('#bcTitle').focus();
    return;
  }
  const c = open.c;
  const before = JSON.parse(JSON.stringify({ ...c, due: c.due ? c.due.getTime() : null }));
  Object.assign(c, {
    title: $('#bcTitle').value.trim(),
    desc: $('#bcDesc').value.trim(),
    pri: $('#bcPri').value,
    due: $('#bcDue').value ? new Date(`${$('#bcDue').value}T00:00`) : null,
    who: $$('#bcWho input:checked').map((x) => x.value),
    labels: $$('#bcLabels input:checked').map((x) => x.value),
    check: draft.check,
    comments: draft.comments,
  });
  modal.hide();
  if ($('#bcCol').value !== open.col.id)
    moveCard(c.id, $('#bcCol').value, B().cols.find((x) => x.id === $('#bcCol').value).cards.length, false);
  draw();
  toast(`Saved: ${c.title}`, {
    undo: () => {
      Object.assign(c, { ...before, due: before.due ? new Date(before.due) : null });
      draw();
    },
  });
});
$('#bcDelete').addEventListener('click', () => {
  const { col, i, c } = open;
  col.cards.splice(i, 1);
  modal.hide();
  draw();
  toast(`Deleted: ${c.title}`, {
    undo: () => {
      col.cards.splice(i, 0, c);
      draw();
    },
  });
});
$('#bCard').addEventListener('shown.bs.modal', () => {
  shapes.apply($('#bCard'));
  $('#bcTitle').focus();
});

// kanban.html?board=ops opens that board
const askBoard = new URLSearchParams(window.location.search).get('board');
if (askBoard && BOARDS[askBoard]) {
  state.board = askBoard;
  $('#bBoard').value = askBoard;
}
draw();
