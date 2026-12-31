/**
 * File manager: the team's shared drive. Folders nest to any depth and show as a tree in the side panel and as
 * a path over the list. Files and folders show as a grid of pictures or as a list with owner, date and size,
 * sorted either way, filtered by kind and searched across the whole drive.
 *
 * Selection works the way a desktop file manager does: a click picks one, Control or Command adds one, Shift
 * picks a run; on touch screens the round check on each item adds it. The keyboard has the same moves (arrows,
 * Space, Shift with an arrow, Control and A), plus Enter to open, F2 to rename, Delete to move to the trash and
 * Backspace to go up. Items drag onto a folder, a tree folder or a part of the path to move; files dragged in
 * from the computer upload into the folder on show, with a progress list. Pictures picked or dropped show as
 * themselves. The trash keeps what was deleted until it is restored or emptied, and every move, rename and
 * delete can be undone from its message. A details panel shows the item, who can open it and its history.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-folder i-folder-open i-file-text i-file-spreadsheet i-image i-film i-music i-file-archive
 * i-file-code i-presentation i-file i-hard-drive i-clock i-star i-users i-trash-2 i-chevron-right i-house
 * i-check i-link i-download i-pencil i-folder-input i-rotate-ccw i-upload i-x i-circle-check i-circle-alert i-files
 */
import { TODAY, PRODUCTS, when, ago, plural, art, download } from '../apps/shop.js';
import { TEAM, ME, person, face } from '../apps/team.js';
import { fold } from '../apps/ui.js';

const { dom, toast, states } = window.Ombri;
const { $, $$, html, raw, render, icon, fmt } = dom;
const { Modal, Offcanvas } = window.bootstrap;

/* ---------- Kinds ---------- */
const KINDS = {
  folder: { name: 'Folder', icon: 'folder', group: '' },
  pdf: { name: 'PDF document', icon: 'file-text', group: 'docs', ext: 'pdf' },
  doc: { name: 'Document', icon: 'file-text', group: 'docs', ext: 'docx' },
  sheet: { name: 'Spreadsheet', icon: 'file-spreadsheet', group: 'docs', ext: 'xlsx' },
  slides: { name: 'Presentation', icon: 'presentation', group: 'docs', ext: 'pptx' },
  image: { name: 'Picture', icon: 'image', group: 'media', ext: 'jpg' },
  video: { name: 'Video', icon: 'film', group: 'media', ext: 'mp4' },
  audio: { name: 'Sound', icon: 'music', group: 'media', ext: 'mp3' },
  zip: { name: 'Archive', icon: 'file-archive', group: 'other', ext: 'zip' },
  code: { name: 'Code', icon: 'file-code', group: 'other', ext: 'json' },
  file: { name: 'File', icon: 'file', group: 'other', ext: '' },
};
// the kind filter chips, and the storage bar's parts
const GROUPS = [
  ['docs', 'Documents', 1],
  ['media', 'Pictures and video', 2],
  ['other', 'Other', 3],
];
const EXT_KIND = {
  pdf: 'pdf',
  doc: 'doc',
  docx: 'doc',
  txt: 'doc',
  md: 'doc',
  rtf: 'doc',
  odt: 'doc',
  xls: 'sheet',
  xlsx: 'sheet',
  csv: 'sheet',
  ods: 'sheet',
  ppt: 'slides',
  pptx: 'slides',
  key: 'slides',
  jpg: 'image',
  jpeg: 'image',
  png: 'image',
  gif: 'image',
  webp: 'image',
  svg: 'image',
  avif: 'image',
  heic: 'image',
  mp4: 'video',
  mov: 'video',
  webm: 'video',
  mp3: 'audio',
  wav: 'audio',
  m4a: 'audio',
  zip: 'zip',
  rar: 'zip',
  '7z': 'zip',
  gz: 'zip',
  json: 'code',
  js: 'code',
  css: 'code',
  html: 'code',
  xml: 'code',
};
const kindOf = (name) => EXT_KIND[(name.split('.').pop() || '').toLowerCase()] || 'file';
const QUOTA = 50 * 1024 ** 3;

/* ---------- Data ---------- */
const MB = 1024 ** 2;
let seq = 0;
const items = [];
const day = (n, h = 10) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - n, h, (n * 17) % 60);
const owner = (n) => TEAM[n % TEAM.length].id;

function add(parent, name, o = {}) {
  const kind = o.kind || (o.folder ? 'folder' : kindOf(name));
  const it = {
    id: `f${++seq}`,
    name,
    kind,
    parent,
    size: kind === 'folder' ? 0 : Math.round(o.size ?? (0.2 + ((seq * 37) % 90) / 10) * MB),
    mod: o.mod || day((seq * 7) % 60, 9 + (seq % 8)),
    made: null,
    owner: o.owner || owner(seq % 5),
    starred: !!o.star,
    shared: o.shared || [],
    trashed: 0,
    p: o.p ?? null,
    url: null,
    log: [],
  };
  it.made = o.made || new Date(it.mod.getTime() - ((seq * 5) % 40) * 86400000);
  items.push(it);
  return it.id;
}
const folder = (parent, name, o = {}) => add(parent, name, { ...o, folder: true });

const ROOT = 'root';
{
  const photos = folder(ROOT, 'Product photos', { star: true, shared: ['u2', 'u4', 'u7'], mod: day(1, 15) });
  PRODUCTS.slice(0, 18).forEach((p, i) =>
    add(photos, `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}.jpg`, {
      kind: 'image',
      p: p.id,
      size: (1.8 + ((i * 13) % 30) / 10) * MB,
      mod: day(i * 2 + 1, 11),
      owner: i % 3 ? 'u4' : ME.id,
    }),
  );
  const shoot = folder(photos, 'Spring shoot raw', { mod: day(9) });
  PRODUCTS.slice(18, 26).forEach((p, i) =>
    add(shoot, `IMG_${4031 + i}.jpg`, { kind: 'image', p: p.id, size: (8 + i) * MB, mod: day(9 + i, 14), owner: 'u4' }),
  );

  const inv = folder(ROOT, 'Invoices 2026', { shared: ['u3'], mod: day(0, 9) });
  ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November'].forEach((m, i) =>
    add(inv, `Supplier invoices ${m}.pdf`, { size: (0.6 + (i % 4) * 0.35) * MB, mod: day(330 - i * 30), owner: 'u3' }),
  );
  add(inv, 'Supplier invoices December.pdf', { size: 0.9 * MB, mod: day(0, 9), owner: 'u3', star: true });
  add(inv, 'VAT return Q3.xlsx', { size: 0.3 * MB, mod: day(52), owner: 'u3' });

  const mkt = folder(ROOT, 'Marketing', { shared: ['u7', 'u12'], mod: day(2) });
  const brand = folder(mkt, 'Brand kit', { star: true, mod: day(40) });
  add(brand, 'Northwind logo pack.zip', { size: 24 * MB, mod: day(40), owner: 'u7' });
  add(brand, 'Brand guidelines.pdf', { size: 6.4 * MB, mod: day(44), owner: 'u7' });
  add(brand, 'Colours and type.pdf', { size: 2.1 * MB, mod: day(44), owner: 'u7' });
  add(brand, 'theme-tokens.json', { size: 0.02 * MB, mod: day(30), owner: ME.id });
  const sale = folder(mkt, 'January sale', { mod: day(2) });
  add(sale, 'Sale email draft.docx', { size: 0.4 * MB, mod: day(2, 16), owner: 'u12', star: true });
  add(sale, 'Sale banner.png', { kind: 'image', p: PRODUCTS[3].id, size: 3.2 * MB, mod: day(3), owner: 'u7' });
  add(sale, 'Sale plan.pptx', { size: 12 * MB, mod: day(5), owner: ME.id });
  add(sale, 'Behind the scenes.mp4', { size: 340 * MB, mod: day(6), owner: 'u12' });
  add(sale, 'Radio spot.mp3', { size: 4.8 * MB, mod: day(8), owner: 'u12' });
  add(mkt, 'Campaign results 2026.xlsx', { size: 1.1 * MB, mod: day(12), owner: 'u12' });
  add(mkt, 'Influencer list.xlsx', { size: 0.2 * MB, mod: day(20), owner: 'u12', shared: [ME.id] });

  const contracts = folder(ROOT, 'Supplier contracts', { mod: day(25) });
  ['Hearth & Loom', 'Copper Lane', 'Fernwood Ceramics', 'Tidewater Linen', 'Oak & Ash'].forEach((s, i) =>
    add(contracts, `${s} agreement.pdf`, { size: (0.8 + i * 0.2) * MB, mod: day(25 + i * 18), owner: ME.id }),
  );

  const ware = folder(ROOT, 'Warehouse', { shared: ['u5', 'u9'], mod: day(1) });
  add(ware, 'Stock count December.xlsx', { size: 0.8 * MB, mod: day(1, 18), owner: 'u5' });
  add(ware, 'Packing checklist.docx', { size: 0.1 * MB, mod: day(15), owner: 'u5' });
  add(ware, 'Shelf map.pdf', { size: 1.4 * MB, mod: day(60), owner: 'u9' });
  add(ware, 'Fire drill.mp4', { size: 210 * MB, mod: day(90), owner: 'u9' });

  const rep = folder(ROOT, 'Reports', { mod: day(3) });
  add(rep, 'Sales by month.xlsx', { size: 0.6 * MB, mod: day(3), owner: ME.id, star: true });
  add(rep, 'Customer survey.pdf', { size: 3.3 * MB, mod: day(27), owner: 'u2' });
  add(rep, 'Board pack November.pptx', { size: 18 * MB, mod: day(24), owner: ME.id });
  folder(rep, 'Archive', { mod: day(200) });

  add(ROOT, 'Team rota.xlsx', { size: 0.1 * MB, mod: day(0, 8), owner: 'u2', shared: [ME.id] });
  add(ROOT, 'Store opening hours.docx', { size: 0.05 * MB, mod: day(70), owner: ME.id });
  add(ROOT, 'Website backup.zip', { size: 1.9 * 1024 * MB, mod: day(14), owner: ME.id });

  const old = add(ROOT, 'Old price list.xlsx', { size: 0.2 * MB, mod: day(120), owner: ME.id });
  const draft = add(ROOT, 'Draft returns policy.docx', { size: 0.1 * MB, mod: day(40), owner: ME.id });
  [old, draft].forEach((id, i) => Object.assign(byId(id), { trashed: TODAY.getTime() - (i + 2) * 86400000 }));

  // a short history on every item, so the details panel has something to say
  items.forEach((it, i) => {
    it.log = [
      ['made', it.owner, it.made],
      ...(it.mod - it.made > 86400000 ? [['changed', owner(i + 2), it.mod]] : []),
      ...(it.shared.length ? [['shared', it.owner, new Date(it.made.getTime() + 86400000)]] : []),
    ];
  });
}
function byId(id) {
  return items.find((x) => x.id === id);
}

/* ---------- Helpers ---------- */
const live = () => items.filter((x) => !x.trashed);
const kids = (id) => live().filter((x) => x.parent === id);
const isFolder = (it) => it.kind === 'folder';
const pathOf = (id) => {
  const out = [];
  for (let it = byId(id); it; it = byId(it.parent)) out.unshift(it);
  return out;
};
const inside = (id, anc) => pathOf(id).some((x) => x.id === anc);
const deep = (id) => {
  const out = [];
  const walk = (pid) =>
    items
      .filter((x) => x.parent === pid)
      .forEach((x) => {
        out.push(x);
        if (isFolder(x)) walk(x.id);
      });
  walk(id);
  return out;
};
const sizeOf = (it) =>
  isFolder(it)
    ? deep(it.id)
        .filter((x) => !x.trashed)
        .reduce((s, x) => s + x.size, 0)
    : it.size;
const bytes = (n) => {
  if (n < 1024) return `${n} B`;
  const u = ['KB', 'MB', 'GB', 'TB'];
  let v = n / 1024;
  let i = 0;
  while (v >= 1024 && i < u.length - 1) {
    v /= 1024;
    i++;
  }
  return `${fmt(v, v < 10 ? 1 : 0)} ${u[i]}`;
};
const where = (it) => (it.parent === ROOT ? 'My files' : byId(it.parent)?.name || 'My files');
const nameTaken = (parent, name, except) =>
  live().some((x) => x.parent === parent && x.id !== except && x.name.toLowerCase() === name.toLowerCase());
function freeName(parent, name) {
  if (!nameTaken(parent, name)) return name;
  const dot = name.lastIndexOf('.');
  const [stem, ext] = dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ''];
  for (let n = 2; ; n++) if (!nameTaken(parent, `${stem} (${n})${ext}`)) return `${stem} (${n})${ext}`;
}
const log = (it, what) => it.log.push([what, ME.id, new Date()]);

/* ---------- State ---------- */
const st = {
  place: 'files', // files | recent | starred | shared | trash
  dir: ROOT,
  q: '',
  kind: '',
  sort: 'name',
  desc: false,
  view: matchMedia('(max-width: 575.98px)').matches ? 'list' : 'grid',
  sel: new Set(),
  anchor: null,
  focus: null,
  info: false,
  open: new Set([ROOT]), // folders open in the tree
};
const PLACES = [
  ['files', 'My files', 'hard-drive'],
  ['recent', 'Recent', 'clock'],
  ['starred', 'Starred', 'star'],
  ['shared', 'Shared with me', 'users'],
  ['trash', 'Trash', 'trash-2'],
];

/* ---------- Elements ---------- */
const fm = $('#fm');
const list = $('#fItems');
const body = $('#fBody');
const nav = $('#fNav');
const info = $('#fInfo');
const ctx = $('#fCtx');
const nameModal = new Modal('#fName');
const moveModal = new Modal('#fMove');
const prevModal = new Modal('#fPrev');
const emptyModal = new Modal('#fEmptyAsk');

/* ---------- What is on show ---------- */
function shown() {
  let pool;
  const q = fold(st.q.trim());
  if (st.place === 'trash') pool = items.filter((x) => x.trashed && !(x.parent && byId(x.parent)?.trashed));
  else if (q)
    pool = live().filter(
      (x) =>
        fold(x.name).includes(q) &&
        !pathOf(x.id)
          .slice(0, -1)
          .some((a) => a.trashed),
    );
  else if (st.place === 'recent')
    pool = live()
      .filter((x) => !isFolder(x))
      .sort((a, b) => b.mod - a.mod)
      .slice(0, 20);
  else if (st.place === 'starred') pool = live().filter((x) => x.starred);
  else if (st.place === 'shared') pool = live().filter((x) => x.owner !== ME.id && x.shared.includes(ME.id));
  else pool = kids(st.dir);
  if (st.kind) pool = pool.filter((x) => isFolder(x) || KINDS[x.kind].group === st.kind);
  if (st.place === 'recent' && !q) return pool;
  const by = {
    name: (a, b) => a.name.localeCompare(b.name, undefined, { numeric: true, sensitivity: 'base' }),
    mod: (a, b) => a.mod - b.mod,
    size: (a, b) => sizeOf(a) - sizeOf(b),
    kind: (a, b) => KINDS[a.kind].name.localeCompare(KINDS[b.kind].name) || a.name.localeCompare(b.name),
  }[st.sort];
  const dir = st.desc ? -1 : 1;
  return pool.sort((a, b) => (isFolder(b) - isFolder(a)) * 1 || by(a, b) * dir);
}
let view = [];

/* ---------- Pictures ---------- */
function thumb(it, big = false) {
  if (it.url) return html`<span class="fm-pic is-img"><img src="${it.url}" alt="" loading="lazy" decoding="async" /></span>`;
  if (it.p !== null && it.kind === 'image') {
    const p = PRODUCTS.find((x) => x.id === it.p);
    if (p) return html`<span class="fm-pic is-img">${art(p, big ? 'art-xl' : '')}</span>`;
  }
  const k = KINDS[it.kind];
  return html`<span class="fm-pic k-${it.kind}"
    >${icon(isFolder(it) ? 'folder' : k.icon, big ? '' : 'sm')}${k.ext ? html`<b>${it.name.split('.').pop().slice(0, 4)}</b>` : ''}</span
  >`;
}

/* ---------- Drawing ---------- */
function drawPlaces() {
  const n = {
    files: live().length,
    recent: 0,
    starred: live().filter((x) => x.starred).length,
    shared: live().filter((x) => x.owner !== ME.id && x.shared.includes(ME.id)).length,
    trash: items.filter((x) => x.trashed).length,
  };
  render(
    $('#fPlaces'),
    html`${PLACES.map(
      ([k, label, ic]) =>
        html`<li>
          <button
            type="button"
            class="fm-place${st.place === k && !st.q ? ' on' : ''}"
            data-place="${k}"
            ${st.place === k && !st.q ? raw(' aria-current="true"') : ''}
            data-drop="${k === 'files' ? ROOT : ''}"
          >
            ${icon(ic)}<span>${label}</span>${n[k] && k !== 'files' ? html`<small>${n[k]}</small>` : ''}
          </button>
        </li>`,
    )}`,
  );
}

function drawTree() {
  const branch = (pid, depth) =>
    kids(pid)
      .filter(isFolder)
      .sort((a, b) => a.name.localeCompare(b.name))
      .map((f) => {
        const sub = kids(f.id).some(isFolder);
        const open = st.open.has(f.id);
        const cur = st.place === 'files' && !st.q && st.dir === f.id;
        return html`<li
          role="treeitem"
          aria-level="${depth}"
          aria-selected="${cur}"
          ${sub ? raw(` aria-expanded="${open}"`) : ''}
          data-tree="${f.id}"
          tabindex="-1"
        >
          <span class="fm-tn${cur ? ' on' : ''}" data-drop="${f.id}"
            >${
              sub ? html`<i class="fm-tw" aria-hidden="true">${icon('chevron-right')}</i>` : html`<i class="fm-tw"></i>`
            }${icon(open && sub ? 'folder-open' : 'folder')}<span>${f.name}</span></span
          >
          ${
            sub && open
              ? html`<ul role="group">
                  ${branch(f.id, depth + 1)}
                </ul>`
              : ''
          }
        </li>`;
      });
  const rootCur = st.place === 'files' && !st.q && st.dir === ROOT;
  render(
    $('#fTree'),
    html`<li role="treeitem" aria-level="1" aria-expanded="true" aria-selected="${rootCur}" data-tree="${ROOT}" tabindex="-1">
      <span class="fm-tn${rootCur ? ' on' : ''}" data-drop="${ROOT}"
        ><i class="fm-tw" aria-hidden="true">${icon('chevron-right')}</i>${icon('house')}<span>My files</span></span
      >
      <ul role="group">
        ${branch(ROOT, 2)}
      </ul>
    </li>`,
  );
  // one tree item takes Tab: the current folder, else the first
  const t = $('[aria-selected="true"]', $('#fTree')) || $('[role="treeitem"]', $('#fTree'));
  t.tabIndex = 0;
}

function drawStore() {
  const used = live().reduce((s, x) => s + x.size, 0) + items.filter((x) => x.trashed).reduce((s, x) => s + x.size, 0);
  const per = GROUPS.map(([g, label, c]) => [
    label,
    c,
    items.filter((x) => !isFolder(x) && KINDS[x.kind].group === g).reduce((s, x) => s + x.size, 0),
  ]);
  const pc = (v) => `${Math.max(0.6, (v / QUOTA) * 100).toFixed(2)}%`;
  render(
    $('#fStore'),
    html`<div class="fm-store-h">
        <small>Storage</small><small><b>${bytes(used)}</b> of ${bytes(QUOTA)}</small>
      </div>
      <div
        class="fm-meter"
        role="img"
        aria-label="${`${bytes(used)} of ${bytes(QUOTA)} used: ${per.map(([l, , v]) => `${l} ${bytes(v)}`).join(', ')}`}"
      >
        ${per.map(([, c, v]) => html`<i class="c-${c}" data-var-w="${pc(v)}"></i>`)}
      </div>
      <ul class="fm-legend">
        ${per.map(([l, c, v]) => html`<li><i class="c-${c}" aria-hidden="true"></i><span>${l}</span><b>${bytes(v)}</b></li>`)}
      </ul>`,
  );
}

function drawKinds() {
  const pool = st.place === 'files' && !st.q ? kids(st.dir) : view;
  render(
    $('#fKinds'),
    html`${[['', 'All'], ...GROUPS].map(
      ([k, label]) =>
        html`<button type="button" class="app-chip" data-kind="${k}" aria-pressed="${st.kind === k}">
          ${label}${k ? html`<small>${pool.filter((x) => KINDS[x.kind].group === k).length}</small>` : ''}
        </button>`,
    )}`,
  );
}

function drawPath() {
  const trail = st.q
    ? [['Search', null]]
    : st.place === 'files'
      ? pathOf(st.dir).map((f) => [f.name, f.id])
      : [[PLACES.find((p) => p[0] === st.place)[1], null]];
  const all = st.place === 'files' && !st.q ? [['My files', ROOT], ...trail] : trail;
  render(
    $('#fPath'),
    html`${all.map(([label, id], i) =>
      i === all.length - 1
        ? html`<li aria-current="page">${label}</li>`
        : html`<li><button type="button" class="fm-crumb" data-go="${id}" data-drop="${id}">${label}</button>${icon('chevron-right')}</li>`,
    )}`,
  );
  $('#fH').textContent = st.q ? `Results for “${st.q.trim()}”` : all[all.length - 1][0];
}

function row(it) {
  const sel = st.sel.has(it.id);
  const o = person(it.owner);
  const sub = isFolder(it) ? plural(kids(it.id).length, 'item') : bytes(it.size);
  const showWhere = st.q || (st.place !== 'files' && st.place !== 'trash');
  return html`<li
    class="fm-it${sel ? ' is-sel' : ''}${isFolder(it) ? ' is-dir' : ''}"
    role="option"
    id="fi-${it.id}"
    aria-selected="${sel}"
    tabindex="-1"
    data-id="${it.id}"
    data-context-item
    data-context-name="${it.name}"
    draggable="${st.place !== 'trash'}"
    ${isFolder(it) && st.place !== 'trash' ? raw(` data-drop="${it.id}"`) : ''}
  >
    <span class="fm-ck" data-check aria-hidden="true">${icon('check')}</span>
    ${thumb(it)}
    <span class="fm-nm"
      ><span class="fm-l"
        ><span class="fm-n">${it.name}</span>${
          it.starred ? html`<span class="fm-star">${icon('star')}<span class="visually-hidden">, starred</span></span>` : ''
        }</span
      ><small class="fm-sub">${showWhere ? `${where(it)} · ` : ''}${sub}</small>${
        st.place === 'trash' ? html`<small class="fm-sub">Deleted ${ago(new Date(it.trashed))} from ${where(it)}</small>` : ''
      }</span
    >
    <span class="fm-own">${face(o, 'av-xs')}<span>${o.id === ME.id ? 'You' : o.first}</span></span>
    <span class="fm-mod">${when(it.mod)}</span>
    <span class="fm-size">${isFolder(it) ? '—' : bytes(it.size)}</span>
  </li>`;
}

function draw(keepFocus = true) {
  view = shown();
  // a selection only holds things on show
  const ids = new Set(view.map((x) => x.id));
  st.sel.forEach((id) => ids.has(id) || st.sel.delete(id));
  if (st.focus && !ids.has(st.focus)) st.focus = null;
  const had = keepFocus && list.contains(document.activeElement);

  fm.dataset.look = st.view;
  $$('.view-sw [data-view]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.view === st.view));
  render(list, html`${view.map(row)}`);
  list.hidden = !view.length;
  $('#fCols').hidden = !view.length || st.view !== 'list';
  // one option takes Tab: the focused one, else the first
  const t = (st.focus && $(`#fi-${st.focus}`)) || list.firstElementChild;
  if (t) t.tabIndex = 0;
  if (had && t) t.focus({ preventScroll: true });

  const empty = $('#fEmpty');
  empty.hidden = !!view.length;
  if (!view.length) {
    const o =
      st.q || st.kind
        ? {
            scene: 'search',
            title: 'Nothing matches',
            text: 'Try other words, or show every kind.',
            action: { label: 'Clear search', run: clearSearch },
          }
        : st.place === 'trash'
          ? { icon: 'trash-2', title: 'The trash is empty', text: 'Deleted files wait here until you empty it.' }
          : st.place === 'starred'
            ? { icon: 'star', title: 'No starred files', text: 'Star a file or folder to keep it here.' }
            : st.place === 'shared'
              ? { icon: 'users', title: 'Nothing shared with you yet', text: 'Files a teammate shares with you show here.' }
              : {
                  scene: 'box',
                  title: 'This folder is empty',
                  text: 'Drop files here, or use Upload.',
                  action: { label: 'Upload files', run: pickFiles },
                };
    states.empty(empty, o);
  }

  const n = view.length;
  const size = view.reduce((s, x) => s + sizeOf(x), 0);
  $('#fCount').textContent = n ? `${plural(n, 'item')}${st.place !== 'recent' ? `, ${bytes(size)}` : ''}` : '';
  drawPath();
  drawPlaces();
  drawTree();
  drawKinds();
  drawStore();
  drawBulk();
  drawInfo();
  $('#fDropT').textContent = `Drop to upload to ${st.place === 'files' ? (st.dir === ROOT ? 'My files' : byId(st.dir).name) : 'My files'}`;
}

function drawBulk() {
  const n = st.sel.size;
  $('#fBulk').hidden = !n;
  if (!n) return;
  const picked = [...st.sel].map(byId);
  const trash = st.place === 'trash';
  $('#fPicked').textContent = `${n} selected · ${bytes(picked.reduce((s, x) => s + sizeOf(x), 0))}`;
  const allStar = picked.every((x) => x.starred);
  $('#fStarL').textContent = allStar ? 'Unstar' : 'Star';
  $('#fTrashL').textContent = trash ? 'Delete for good' : 'Delete';
  $$('#fBulkActs [data-do]').forEach((b) => {
    const k = b.dataset.do;
    b.hidden = trash ? !['restore', 'trash'].includes(k) : k === 'restore' || (k === 'rename' && n > 1);
  });
}

/* ---------- Details panel ---------- */
function drawInfo() {
  info.hidden = !st.info;
  $('#fInfoOn').setAttribute('aria-pressed', st.info);
  fm.classList.toggle('has-info', st.info);
  if (!st.info) return;
  const b = $('#fInfoB');
  const picked = [...st.sel].map(byId);
  if (picked.length > 1) {
    render(
      b,
      html`<div class="fm-info-pic is-many">${icon('files', '')}</div>
        <h3 class="fm-info-n">${plural(picked.length, 'item')}</h3>
        <dl class="fm-dl">
          <dt>Total size</dt>
          <dd>${bytes(picked.reduce((s, x) => s + sizeOf(x), 0))}</dd>
          <dt>Folders</dt>
          <dd>${picked.filter(isFolder).length}</dd>
          <dt>Files</dt>
          <dd>${picked.filter((x) => !isFolder(x)).length}</dd>
        </dl>`,
    );
    return;
  }
  const it = picked[0] || (st.place === 'files' && !st.q && st.dir !== ROOT ? byId(st.dir) : null);
  if (!it) {
    const pool = st.place === 'files' && !st.q ? deep(ROOT).filter((x) => !x.trashed) : view;
    render(
      b,
      html`<div class="fm-info-pic k-folder">${icon('hard-drive', '')}</div>
        <h3 class="fm-info-n">${$('#fH').textContent}</h3>
        <p class="fm-info-say">Pick a file or folder to see its details.</p>
        <dl class="fm-dl">
          <dt>Folders</dt>
          <dd>${pool.filter(isFolder).length}</dd>
          <dt>Files</dt>
          <dd>${pool.filter((x) => !isFolder(x)).length}</dd>
          <dt>Size</dt>
          <dd>${bytes(pool.reduce((s, x) => s + x.size, 0))}</dd>
        </dl>`,
    );
    return;
  }
  const o = person(it.owner);
  const people = [it.owner, ...it.shared.filter((x) => x !== it.owner)].map(person).filter(Boolean);
  const LOG = {
    made: 'made it',
    changed: 'changed it',
    shared: 'shared it',
    renamed: 'renamed it',
    moved: 'moved it',
    starred: 'starred it',
    uploaded: 'uploaded it',
    restored: 'restored it',
    copied: 'made it as a copy',
  };
  render(
    b,
    html`<div class="fm-info-pic">${thumb(it, true)}</div>
      <h3 class="fm-info-n">${it.name}</h3>
      <div class="fm-info-acts">
        ${isFolder(it) ? '' : html`<button type="button" class="btn btn-neutral btn-sm" data-do="download">${icon('download')}Download</button>`}
        <button type="button" class="btn btn-neutral btn-sm" data-do="link">${icon('link')}Copy link</button>
      </div>
      <dl class="fm-dl">
        <dt>Kind</dt>
        <dd>${KINDS[it.kind].name}</dd>
        <dt>Size</dt>
        <dd>${isFolder(it) ? `${bytes(sizeOf(it))}, ${plural(deep(it.id).filter((x) => !x.trashed).length, 'item')}` : bytes(it.size)}</dd>
        <dt>Where</dt>
        <dd>
          ${
            pathOf(it.parent)
              .map((x) => x.name)
              .join(' / ') || 'My files'
          }
        </dd>
        <dt>Owner</dt>
        <dd>${o.id === ME.id ? 'You' : o.name}</dd>
        <dt>Changed</dt>
        <dd>${when(it.mod, true)}</dd>
        <dt>Made</dt>
        <dd>${when(it.made, true)}</dd>
      </dl>
      <h4 class="side-h">Who can open it</h4>
      <ul class="fm-people">
        ${people.map(
          (p) =>
            html`<li>
              ${face(p, 'av-sm')}<span
                ><b>${p.id === ME.id ? `${p.name} (you)` : p.name}</b><small>${p.id === it.owner ? 'Owner' : 'Can edit'}</small></span
              >
            </li>`,
        )}
      </ul>
      <h4 class="side-h">History</h4>
      <ol class="fm-log">
        ${[...it.log]
          .reverse()
          .map(
            ([what, who, d]) =>
              html`<li><b>${who === ME.id ? 'You' : person(who).first}</b> ${LOG[what] || what}<small>${ago(d)}</small></li>`,
          )}
      </ol>`,
  );
}

/* ---------- Moving about ---------- */
function go(id) {
  st.place = 'files';
  st.dir = id;
  st.q = '';
  $('#fQ').value = '';
  st.sel.clear();
  st.focus = null;
  st.anchor = null;
  pathOf(id).forEach((f) => st.open.add(f.parent));
  draw(false);
  closeNav();
}
function place(k) {
  st.place = k;
  st.q = '';
  $('#fQ').value = '';
  st.kind = '';
  st.sel.clear();
  st.focus = null;
  if (k === 'files') st.dir = ROOT;
  draw(false);
  closeNav();
}
// also while the drawer is still sliding in ("showing"), so a quick tap on a place still closes it
function closeNav() {
  if (nav.matches('.show, .showing')) Offcanvas.getInstance(nav)?.hide();
}
function clearSearch() {
  st.q = '';
  st.kind = '';
  $('#fQ').value = '';
  draw(false);
}
function up() {
  if (st.place !== 'files' || st.q || st.dir === ROOT) return;
  const from = st.dir;
  go(byId(st.dir).parent);
  st.focus = from;
  st.sel = new Set([from]);
  draw(false);
  $(`#fi-${from}`)?.focus();
}

/* ---------- Opening ---------- */
function open(id) {
  const it = byId(id);
  if (!it) return;
  if (st.place === 'trash') {
    toast(`Restore ${it.name} to open it`);
    return;
  }
  if (isFolder(it)) {
    go(id);
    list.firstElementChild?.focus();
    return;
  }
  preview(id);
}
let prevAt = null;
function preview(id) {
  prevAt = id;
  const it = byId(id);
  const files = view.filter((x) => !isFolder(x));
  const at = files.findIndex((x) => x.id === id);
  $('#fPrevH').textContent = it.name;
  const o = person(it.owner);
  const kind = it.kind;
  let shot;
  if (kind === 'image') shot = html`<div class="fm-prev-img">${thumb(it, true)}</div>`;
  else if (kind === 'sheet')
    shot = html`<div class="fm-prev-doc is-sheet" aria-hidden="true">
      <table>
        ${Array.from(
          { length: 9 },
          (_, r) =>
            html`<tr>
              ${Array.from({ length: 5 }, (__, c) => (r === 0 ? html`<th>${'ABCDE'[c]}</th>` : html`<td>${c === 0 ? `Row ${r}` : fmt(((r * 37 + c * 91) % 900) + 100)}</td>`))}
            </tr>`,
        )}
      </table>
    </div>`;
  else if (['pdf', 'doc', 'slides'].includes(kind))
    shot = html`<div class="fm-prev-doc${kind === 'slides' ? ' is-slide' : ''}" aria-hidden="true">
      <b>${it.name.replace(/\.[^.]+$/, '')}</b>${Array.from(
        { length: kind === 'slides' ? 3 : 9 },
        (_, i) => html`<i class="w-var" data-var-w="${`${60 + ((i * 23) % 40)}%`}"></i>`,
      )}
    </div>`;
  else if (kind === 'video' || kind === 'audio')
    shot = html`<div class="fm-prev-media k-${kind}">
      ${icon(KINDS[kind].icon, '')}<span class="fm-prev-bar" aria-hidden="true"><i class="w-var" data-var-w="34%"></i></span
      ><small>0:42 / 2:05 · sample</small>
    </div>`;
  else
    shot = html`<div class="fm-prev-none">
      ${thumb(it, true)}
      <p>No preview for this kind of file. Download it to open it.</p>
    </div>`;
  render(
    $('#fPrevB'),
    html`${shot}
      <p class="fm-prev-meta">
        ${KINDS[kind].name} · ${bytes(it.size)} · ${o.id === ME.id ? 'You' : o.first} changed it
        ${ago(it.mod).toLowerCase()}${files.length > 1 ? ` · ${at + 1} of ${files.length}` : ''}
      </p>`,
  );
  $('#fPrevBack').disabled = at <= 0;
  $('#fPrevNext').disabled = at < 0 || at >= files.length - 1;
  prevModal.show();
}
$('#fPrevBack').addEventListener('click', () => step(-1));
$('#fPrevNext').addEventListener('click', () => step(1));
$('#fPrev').addEventListener('keydown', (e) => {
  if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
    const rtl = document.dir === 'rtl';
    step((e.key === 'ArrowRight') !== rtl ? 1 : -1);
  }
});
function step(d) {
  const files = view.filter((x) => !isFolder(x));
  const at = files.findIndex((x) => x.id === prevAt);
  const next = files[at + d];
  if (next) preview(next.id);
}
$('#fPrevSave').addEventListener('click', () => save([prevAt]));

/* ---------- Actions ---------- */
const targets = () => [...st.sel];
function save(ids) {
  const files = ids.map(byId).filter((x) => x && !isFolder(x));
  if (!files.length) {
    toast('Folders download as a zip in your app; the demo has no files behind them');
    return;
  }
  if (files.length === 1 && files[0].url) {
    const a = Object.assign(document.createElement('a'), { href: files[0].url, download: files[0].name });
    document.body.append(a);
    a.click();
    a.remove();
    return;
  }
  const text = files.map((f) => `${f.name}\t${bytes(f.size)}`).join('\n');
  download(
    files.length === 1 ? `${files[0].name}.txt` : 'northwind-files.txt',
    `Ombri sample download\n\nIn your app this gives the real ${files.length === 1 ? 'file' : 'files'}:\n\n${text}\n`,
    'text/plain;charset=utf-8',
  );
  toast(files.length === 1 ? `${files[0].name} downloaded as a sample` : `${plural(files.length, 'file')} downloaded as a sample list`);
}

function star(ids) {
  const its = ids.map(byId);
  const on = !its.every((x) => x.starred);
  its.forEach((x) => {
    x.starred = on;
    if (on) log(x, 'starred');
  });
  draw();
  toast(
    its.length === 1 ? `${its[0].name} ${on ? 'starred' : 'unstarred'}` : `${plural(its.length, 'item')} ${on ? 'starred' : 'unstarred'}`,
  );
}

function trash(ids) {
  const its = ids.map(byId).filter(Boolean);
  if (!its.length) return;
  if (st.place === 'trash') {
    askForget(its);
    return;
  }
  const at = Date.now();
  its.forEach((x) => {
    x.trashed = at;
  });
  st.sel.clear();
  draw();
  toast(its.length === 1 ? `${its[0].name} moved to the trash` : `${plural(its.length, 'item')} moved to the trash`, {
    undo: () => {
      its.forEach((x) => {
        x.trashed = 0;
      });
      st.sel = new Set(its.map((x) => x.id));
      draw();
    },
  });
}
function restore(ids) {
  const its = ids.map(byId);
  its.forEach((x) => {
    x.trashed = 0;
    // its old folder may be gone: then it comes back to My files
    if (!byId(x.parent) && x.parent !== ROOT) x.parent = ROOT;
    if (pathOf(x.parent).some((a) => a.trashed)) x.parent = ROOT;
    x.name = freeName(x.parent, x.name);
    log(x, 'restored');
  });
  st.sel.clear();
  draw();
  toast(its.length === 1 ? `${its[0].name} is back in ${where(its[0])}` : `${plural(its.length, 'item')} restored`);
}
let forget = [];
function askForget(its) {
  forget = its;
  $('#fEmptySay').textContent =
    its.length === 1
      ? `${its[0].name} will be gone for good. This can’t be undone.`
      : `${plural(its.length, 'item')} (${bytes(its.reduce((s, x) => s + sizeOf(x), 0))}) will be gone for good. This can’t be undone.`;
  emptyModal.show();
}
$('#fEmptyGo').addEventListener('click', () => {
  const gone = new Set(forget.flatMap((x) => [x.id, ...deep(x.id).map((d) => d.id)]));
  gone.forEach((id) => {
    const it = byId(id);
    if (it?.url) URL.revokeObjectURL(it.url);
  });
  for (let i = items.length - 1; i >= 0; i--) if (gone.has(items[i].id)) items.splice(i, 1);
  emptyModal.hide();
  st.sel.clear();
  draw();
  toast(`${plural(forget.length, 'item')} deleted for good`);
});

function copy(ids) {
  const made = ids
    .map(byId)
    .filter((x) => !isFolder(x))
    .map((x) => {
      const id = `f${++seq}`;
      const dot = x.name.lastIndexOf('.');
      const name = freeName(x.parent, dot > 0 ? `${x.name.slice(0, dot)} copy${x.name.slice(dot)}` : `${x.name} copy`);
      items.push({
        ...x,
        id,
        name,
        mod: new Date(),
        made: new Date(),
        owner: ME.id,
        starred: false,
        shared: [],
        log: [['copied', ME.id, new Date()]],
      });
      return id;
    });
  if (!made.length) {
    toast('Folders can’t be copied in the demo');
    return;
  }
  st.sel = new Set(made);
  st.focus = made[0];
  draw();
  toast(made.length === 1 ? `${byId(made[0]).name} made` : `${plural(made.length, 'copy', 'copies')} made`);
}

function link(ids) {
  const it = byId(ids[0]);
  const url = `https://drive.northwind.store/${isFolder(it) ? 'folder' : 'file'}/${it.id}`;
  navigator.clipboard?.writeText(url).then(
    () => toast(`Link to ${it.name} copied`),
    () => toast(`Link: ${url}`),
  );
  if (!navigator.clipboard) toast(`Link: ${url}`);
}

/* Move: by dialog, or by dropping on a folder */
function moveTo(ids, dest) {
  const its = ids.map(byId).filter((x) => x && x.id !== dest && x.parent !== dest && !(isFolder(x) && inside(dest, x.id)));
  if (!its.length) {
    toast(ids.some((id) => id === dest || inside(dest, id)) ? 'A folder can’t go inside itself' : 'Already there');
    return;
  }
  const from = its.map((x) => [x, x.parent, x.name]);
  its.forEach((x) => {
    x.name = freeName(dest, x.name);
    x.parent = dest;
    log(x, 'moved');
  });
  st.sel.clear();
  draw();
  const to = dest === ROOT ? 'My files' : byId(dest).name;
  toast(its.length === 1 ? `${its[0].name} moved to ${to}` : `${plural(its.length, 'item')} moved to ${to}`, {
    undo: () => {
      from.forEach(([x, p, n]) => Object.assign(x, { parent: p, name: n }));
      st.sel = new Set(its.map((x) => x.id));
      draw();
    },
  });
}
let moving = [];
function askMove(ids) {
  moving = ids;
  const its = ids.map(byId);
  $('#fMoveSay').textContent = its.length === 1 ? `Where should ${its[0].name} go?` : `Where should these ${its.length} items go?`;
  const blocked = (f) => ids.includes(f.id) || ids.some((id) => isFolder(byId(id)) && inside(f.id, id));
  const opts = [];
  const walk = (pid, depth) =>
    kids(pid)
      .filter(isFolder)
      .sort((a, b) => a.name.localeCompare(b.name))
      .forEach((f) => {
        opts.push([f, depth]);
        walk(f.id, depth + 1);
      });
  walk(ROOT, 1);
  const here = st.place === 'files' ? st.dir : ROOT;
  render(
    $('#fMoveL'),
    html`${[[{ id: ROOT, name: 'My files' }, 0], ...opts].map(
      ([f, depth]) =>
        html`<label class="fm-pick-i" data-var-d="${depth}"
          ><input
            class="form-check-input"
            type="radio"
            name="fDest"
            value="${f.id}"
            ${blocked(f) ? raw(' disabled') : ''}${f.id === here ? raw(' data-here') : ''}
          />${icon(f.id === ROOT ? 'house' : 'folder')}<span>${f.name}${f.id === here ? html` <small>(here now)</small>` : ''}</span></label
        >`,
    )}`,
  );
  const first = $$('#fMoveL input:not(:disabled):not([data-here])')[0];
  if (first) first.checked = true;
  moveModal.show();
}
$('#fMoveForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const v = $('#fMoveL input:checked')?.value;
  if (!v) return;
  moveModal.hide();
  moveTo(moving, v);
});

/* Name: new folder or rename */
let naming = null; // null for a new folder, else the item's id
function askName(id = null) {
  naming = id;
  const it = id && byId(id);
  $('#fNameH').textContent = it ? `Rename ${isFolder(it) ? 'folder' : 'file'}` : 'New folder';
  $('#fNameGo').textContent = it ? 'Rename' : 'Make the folder';
  const input = $('#fNameIn');
  input.value = it ? it.name : freeName(st.place === 'files' ? st.dir : ROOT, 'New folder');
  input.classList.remove('is-invalid');
  nameModal.show();
}
$('#fName').addEventListener('shown.bs.modal', () => {
  const input = $('#fNameIn');
  input.focus();
  const dot = input.value.lastIndexOf('.');
  // the name without its ending is picked, so typing keeps the kind
  input.setSelectionRange(0, naming && dot > 0 && !isFolder(byId(naming)) ? dot : input.value.length);
});
$('#fNameForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#fNameIn');
  const name = input.value.trim().replace(/\s+/g, ' ');
  const parent = naming ? byId(naming).parent : st.place === 'files' ? st.dir : ROOT;
  let err = '';
  if (!name) err = 'Give it a name.';
  else if (/[\\/:*?"<>|]/.test(name)) err = 'A name can’t have \\ / : * ? " < > or |.';
  else if (nameTaken(parent, name, naming)) err = `${where({ parent })} already has something called ${name}.`;
  $('#fNameErr').textContent = err;
  input.classList.toggle('is-invalid', !!err);
  if (err) {
    input.focus();
    return;
  }
  nameModal.hide();
  if (naming) {
    const it = byId(naming);
    const old = it.name;
    if (old === name) return;
    it.name = name;
    log(it, 'renamed');
    st.focus = it.id;
    draw();
    toast(`Renamed to ${name}`, {
      undo: () => {
        it.name = old;
        draw();
      },
    });
  } else {
    if (st.place !== 'files' || st.q) go(ROOT);
    const id = folder(parent, name, { owner: ME.id, mod: new Date(), made: new Date() });
    byId(id).log = [['made', ME.id, new Date()]];
    st.sel = new Set([id]);
    st.focus = id;
    draw();
    $(`#fi-${id}`)?.focus();
    toast(`${name} made`);
  }
});

function act(k, ids) {
  if (k === 'newfolder') return askName();
  if (!ids.length) return;
  if (k === 'open') return open(ids[0]);
  if (k === 'rename') return askName(ids[0]);
  if (k === 'star') return star(ids);
  if (k === 'move') return askMove(ids);
  if (k === 'copy') return copy(ids);
  if (k === 'link') return link(ids);
  if (k === 'download') return save(ids);
  if (k === 'trash') return trash(ids);
  if (k === 'restore') return restore(ids);
  return null;
}
$('#fBulkActs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-do]');
  if (b) act(b.dataset.do, targets());
});
$('#fInfoB').addEventListener('click', (e) => {
  const b = e.target.closest('[data-do]');
  if (!b) return;
  const ids = targets().length ? targets() : st.dir !== ROOT ? [st.dir] : [];
  act(b.dataset.do, ids);
});
$('#fNone').addEventListener('click', () => {
  st.sel.clear();
  draw();
});

/* ---------- Selection ---------- */
function pick(id, { add: plus = false, range = false } = {}) {
  if (range && st.anchor) {
    const a = view.findIndex((x) => x.id === st.anchor);
    const b = view.findIndex((x) => x.id === id);
    if (!plus) st.sel.clear();
    view.slice(Math.min(a, b), Math.max(a, b) + 1).forEach((x) => st.sel.add(x.id));
  } else if (plus) {
    if (st.sel.has(id)) st.sel.delete(id);
    else st.sel.add(id);
    st.anchor = id;
  } else {
    st.sel = new Set([id]);
    st.anchor = id;
  }
  paint(id);
}
// only the marks change, so the list keeps its place and focus
function paint(focusId = st.focus) {
  st.focus = focusId;
  $$('.fm-it', list).forEach((li) => {
    const on = st.sel.has(li.dataset.id);
    li.classList.toggle('is-sel', on);
    li.setAttribute('aria-selected', on);
    li.tabIndex = li.dataset.id === focusId ? 0 : -1;
  });
  drawBulk();
  drawInfo();
}
const coarse = matchMedia('(pointer: coarse)');
list.addEventListener('click', (e) => {
  const li = e.target.closest('.fm-it');
  if (!li) return;
  const id = li.dataset.id;
  if (e.target.closest('[data-check]')) {
    pick(id, { add: true });
    li.focus();
    return;
  }
  // on touch, a tap opens unless something is already picked, as phone file apps do
  if (coarse.matches && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
    if (st.sel.size) pick(id, { add: true });
    else open(id);
    return;
  }
  pick(id, { add: e.ctrlKey || e.metaKey, range: e.shiftKey });
  li.focus();
});
list.addEventListener('dblclick', (e) => {
  const li = e.target.closest('.fm-it');
  if (li && !coarse.matches) open(li.dataset.id);
});
body.addEventListener('click', (e) => {
  // a click on the empty part of the list clears the selection
  if (!e.target.closest('.fm-it, .empty, button') && st.sel.size) {
    st.sel.clear();
    draw();
  }
});

/* ---------- Keyboard ---------- */
function cols() {
  if (st.view === 'list' || view.length < 2) return 1;
  const first = list.firstElementChild.getBoundingClientRect().top;
  return (
    Math.max(
      1,
      [...list.children].findIndex((li) => li.getBoundingClientRect().top > first + 2),
    ) || view.length
  );
}
list.addEventListener('keydown', (e) => {
  const li = e.target.closest('.fm-it');
  if (!li) return;
  const i = view.findIndex((x) => x.id === li.dataset.id);
  const rtl = document.dir === 'rtl';
  const c = cols();
  const moves = {
    ArrowDown: c,
    ArrowUp: -c,
    ArrowRight: st.view === 'list' ? 0 : rtl ? -1 : 1,
    ArrowLeft: st.view === 'list' ? 0 : rtl ? 1 : -1,
    Home: -i,
    End: view.length - 1 - i,
  };
  if (e.key in moves && moves[e.key] !== 0) {
    e.preventDefault();
    const to = view[Math.max(0, Math.min(view.length - 1, i + moves[e.key]))];
    if (e.shiftKey) {
      if (!st.anchor) st.anchor = li.dataset.id;
      pick(to.id, { range: true });
    } else if (e.ctrlKey || e.metaKey) paint(to.id);
    else pick(to.id);
    $(`#fi-${to.id}`).focus();
    $(`#fi-${to.id}`).scrollIntoView({ block: 'nearest' });
    return;
  }
  const ids = st.sel.size ? targets() : [li.dataset.id];
  if (e.key === ' ') {
    e.preventDefault();
    pick(li.dataset.id, { add: true });
  } else if (e.key === 'Enter') {
    e.preventDefault();
    open(li.dataset.id);
  } else if (e.key === 'F2' && st.place !== 'trash') {
    e.preventDefault();
    askName(li.dataset.id);
  } else if (e.key === 'Delete') {
    e.preventDefault();
    trash(ids);
  } else if (e.key === 'Backspace' || (e.altKey && e.key === 'ArrowUp')) {
    e.preventDefault();
    up();
  } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'a') {
    e.preventDefault();
    st.sel = new Set(view.map((x) => x.id));
    paint(li.dataset.id);
  } else if (e.key === 'Escape' && st.sel.size) {
    st.sel.clear();
    paint(li.dataset.id);
  }
});
// "/" jumps to the search, outside fields
document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.ctrlKey || e.metaKey || e.altKey || e.target.closest('input, textarea, select, [contenteditable], dialog, .modal'))
    return;
  e.preventDefault();
  $('#fQ').focus();
});

/* ---------- The tree ---------- */
const tree = $('#fTree');
tree.addEventListener('click', (e) => {
  const li = e.target.closest('[data-tree]');
  if (!li) return;
  const id = li.dataset.tree;
  if (e.target.closest('.fm-tw') && li.hasAttribute('aria-expanded') && id !== ROOT) {
    if (st.open.has(id)) st.open.delete(id);
    else st.open.add(id);
    drawTree();
    $(`[data-tree="${id}"]`, tree).focus();
    return;
  }
  st.open.add(id);
  go(id);
});
tree.addEventListener('keydown', (e) => {
  const li = e.target.closest('[data-tree]');
  if (!li) return;
  const shownItems = $$('[role="treeitem"]', tree).filter((x) => x.offsetParent);
  const i = shownItems.indexOf(li);
  const id = li.dataset.tree;
  const rtl = document.dir === 'rtl';
  const out = rtl ? 'ArrowRight' : 'ArrowLeft';
  const inn = rtl ? 'ArrowLeft' : 'ArrowRight';
  const focus = (el) => {
    if (!el) return;
    shownItems.forEach((x) => {
      x.tabIndex = -1;
    });
    el.tabIndex = 0;
    el.focus();
  };
  if (e.key === 'ArrowDown') focus(shownItems[i + 1]);
  else if (e.key === 'ArrowUp') focus(shownItems[i - 1]);
  else if (e.key === 'Home') focus(shownItems[0]);
  else if (e.key === 'End') focus(shownItems[shownItems.length - 1]);
  else if (e.key === inn && li.getAttribute('aria-expanded') === 'false') {
    st.open.add(id);
    drawTree();
    focus($(`[data-tree="${id}"]`, tree));
  } else if (e.key === inn && li.getAttribute('aria-expanded') === 'true') focus($('[role="treeitem"]', li.lastElementChild));
  else if (e.key === out && li.getAttribute('aria-expanded') === 'true' && id !== ROOT) {
    st.open.delete(id);
    drawTree();
    focus($(`[data-tree="${id}"]`, tree));
  } else if (e.key === out) focus(li.parentElement.closest('[role="treeitem"]'));
  else if (e.key === 'Enter' || e.key === ' ') {
    st.open.add(id);
    go(id);
    $(`[data-tree="${id}"]`, tree)?.focus();
  } else return;
  e.preventDefault();
});

/* ---------- Places, path, tools ---------- */
$('#fPlaces').addEventListener('click', (e) => {
  const b = e.target.closest('[data-place]');
  if (b) place(b.dataset.place);
});
$('#fPath').addEventListener('click', (e) => {
  const b = e.target.closest('[data-go]');
  if (b) go(b.dataset.go);
});
let qTimer = 0;
$('#fQ').addEventListener('input', (e) => {
  clearTimeout(qTimer);
  qTimer = setTimeout(() => {
    st.q = e.target.value;
    st.sel.clear();
    draw();
  }, 150);
});
$('#fKinds').addEventListener('click', (e) => {
  const b = e.target.closest('[data-kind]');
  if (!b) return;
  st.kind = b.dataset.kind;
  draw();
});
$('#fSort').addEventListener('change', (e) => {
  st.sort = e.target.value;
  draw();
});
$('#fDir').addEventListener('click', (e) => {
  st.desc = !st.desc;
  e.currentTarget.setAttribute(
    'aria-label',
    st.desc ? 'Order: Z to A, largest or newest first' : 'Order: A to Z, smallest or oldest first',
  );
  e.currentTarget.classList.toggle('is-desc', st.desc);
  draw();
});
$('.fm-tools .view-sw').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (!b) return;
  st.view = b.dataset.view;
  draw();
});
$('#fInfoOn').addEventListener('click', () => {
  st.info = !st.info;
  drawInfo();
});
$('#fInfoX').addEventListener('click', () => {
  st.info = false;
  drawInfo();
  $('#fInfoOn').focus();
});
$('#fNewOn').addEventListener('click', () => askName());

/* ---------- Right-click menu ---------- */
body.addEventListener(
  'contextmenu',
  (e) => {
    const li = e.target.closest('.fm-it');
    // the menu acts on what was right-clicked, and on the rest of the selection if that was part of it
    if (li && !st.sel.has(li.dataset.id)) pick(li.dataset.id);
    const trashView = st.place === 'trash';
    $$('[data-ctx]', ctx).forEach((b) => {
      const k = b.dataset.ctx;
      const needs = k !== 'newfolder';
      b.disabled =
        (needs && !li) || (trashView && k !== 'trash') || (k === 'rename' && st.sel.size > 1) || (k === 'link' && st.sel.size > 1);
    });
  },
  true,
);
body.addEventListener('ombri:context', (e) => {
  const { action, item } = e.detail;
  const ids = item ? targets() : [];
  if (action === 'trash' && st.place === 'trash') return askForget(ids.map(byId));
  return act(action, ids);
});

/* ---------- Drag to move ---------- */
let dragging = [];
list.addEventListener('dragstart', (e) => {
  const li = e.target.closest('.fm-it');
  if (!li || st.place === 'trash') return;
  if (!st.sel.has(li.dataset.id)) pick(li.dataset.id);
  dragging = targets();
  e.dataTransfer.effectAllowed = 'move';
  e.dataTransfer.setData('text/plain', dragging.map((id) => byId(id).name).join('\n'));
  requestAnimationFrame(() => dragging.forEach((id) => $(`#fi-${id}`)?.classList.add('is-drag')));
});
list.addEventListener('dragend', () => {
  dragging = [];
  $$('.is-drag, .is-over').forEach((x) => x.classList.remove('is-drag', 'is-over'));
});
const dropTarget = (e) => e.target.closest('[data-drop]:not([data-drop=""])');
const outside = (e) => [...(e.dataTransfer?.types || [])].includes('Files');
let dragDepth = 0;
document.addEventListener('dragover', (e) => {
  const t = dropTarget(e);
  if (dragging.length && t && !dragging.includes(t.dataset.drop)) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
    $$('.is-over').forEach((x) => x !== t && x.classList.remove('is-over'));
    t.classList.add('is-over');
  } else if (outside(e) && (fm.contains(e.target) || t)) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'copy';
  }
});
document.addEventListener('dragleave', (e) => {
  const t = dropTarget(e);
  if (t && !t.contains(e.relatedTarget)) t.classList.remove('is-over');
});
fm.addEventListener('dragenter', (e) => {
  if (!outside(e) || dragging.length) return;
  dragDepth++;
  fm.classList.add('is-dropping');
});
fm.addEventListener('dragleave', (e) => {
  if (!outside(e) || dragging.length) return;
  dragDepth = Math.max(0, dragDepth - 1);
  if (!dragDepth) fm.classList.remove('is-dropping');
});
document.addEventListener('drop', (e) => {
  const t = dropTarget(e);
  fm.classList.remove('is-dropping');
  dragDepth = 0;
  $$('.is-over').forEach((x) => x.classList.remove('is-over'));
  if (dragging.length && t) {
    e.preventDefault();
    moveTo(dragging, t.dataset.drop);
    dragging = [];
    return;
  }
  if (outside(e) && (fm.contains(e.target) || t)) {
    e.preventDefault();
    upload([...e.dataTransfer.files], t && byId(t.dataset.drop) ? t.dataset.drop : null);
  }
});

/* ---------- Upload ---------- */
function pickFiles() {
  $('#fUp').click();
}
$('#fUpOn').addEventListener('click', pickFiles);
$('#fUp').addEventListener('change', (e) => {
  upload([...e.target.files]);
  e.target.value = '';
});
function upload(files, into = null) {
  if (!files.length) return;
  const dest = into || (st.place === 'files' && !st.q ? st.dir : ROOT);
  if (dest === ROOT && st.place !== 'files') go(ROOT);
  const ups = $('#fUps');
  const ul = $('#fUpsL');
  ups.hidden = false;
  const room = QUOTA - items.reduce((s, x) => s + x.size, 0);
  let left = files.length;
  $('#fUpsH').textContent = `Uploading ${plural(left, 'file')}`;
  files.forEach((f, n) => {
    const name = freeName(dest, f.name || 'Untitled');
    const li = html`<li class="fm-up">
      <span class="fm-up-n">${name}</span><small>${bytes(f.size)}</small
      ><span
        class="fm-up-bar"
        role="progressbar"
        aria-label="${`Uploading ${name}`}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
        ><i class="w-var"></i
      ></span>
    </li>`.firstElementChild;
    ul.prepend(li);
    const bar = $('.fm-up-bar', li);
    const done = (ok, say) => {
      left--;
      li.classList.add(ok ? 'is-ok' : 'is-bad');
      bar.replaceWith(html`<span class="fm-up-end">${icon(ok ? 'circle-check' : 'circle-alert')}<span>${say}</span></span>`);
      $('#fUpsH').textContent = left ? `Uploading ${plural(left, 'file')}` : 'Uploads finished';
    };
    if (f.size > room) {
      setTimeout(() => done(false, 'Not enough space'), 300);
      return;
    }
    // the demo has no server, so the progress is played out; the file itself is kept in the page
    let p = 0;
    const tick = setInterval(
      () => {
        p = Math.min(100, p + 8 + Math.random() * 22);
        bar.setAttribute('aria-valuenow', Math.round(p));
        bar.firstElementChild.style.setProperty('--w', `${p}%`);
        if (p < 100) return;
        clearInterval(tick);
        const kind = f.type.startsWith('image/') ? 'image' : kindOf(name);
        const id = add(dest, name, { kind, size: f.size, mod: new Date(), made: new Date(), owner: ME.id });
        const it = byId(id);
        it.log = [['uploaded', ME.id, new Date()]];
        if (kind === 'image' && f.size < 25 * MB) it.url = URL.createObjectURL(f);
        done(true, 'Done');
        draw();
        if (!left)
          toast(
            files.length === 1
              ? `${name} uploaded`
              : `${plural(files.length, 'file')} uploaded to ${dest === ROOT ? 'My files' : byId(dest).name}`,
          );
      },
      160 + n * 40,
    );
  });
}
$('#fUpsX').addEventListener('click', () => {
  $('#fUps').hidden = true;
  render($('#fUpsL'));
});

/* ---------- Start ---------- */
draw(false);
