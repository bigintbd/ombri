/**
 * Roles and permissions: role cards (people, reach, duplicate) and two views of what each role can do.
 *
 *   Grid   every area against every role, each cell a level from No access to Full.
 *   Tree   one role at a time: modules (the areas), the pages inside each, and the actions on each page
 *          (view, create, edit, delete, export, approve). A module's or a page's tick is ticked when everything
 *          under it is on, half-ticked when some of it is, and ticking it turns everything under it on or off.
 *          Create, edit, delete, export and approve need View, so ticking one ticks View, and clearing View
 *          clears the rest of that page.
 *
 * The two views share one set of permissions: an area's level in the grid comes from the actions ticked in the
 * tree (Full once anything can be deleted, exported or approved, Edit once anything can be created or edited,
 * View once anything can be seen), and choosing a level in the grid sets that area's actions to match. A cell
 * whose actions were set page by page carries a dot that opens it in the tree. Changes are counted in a save bar
 * (Discard or Save); new roles start from a copy of another. "Only areas where roles differ" hides grid rows that
 * are the same everywhere. Loads after js/ombri.min.js.
 *
 * Keyboard in the tree: the module buttons open and close their pages (the arrow key pointing along the reading
 * direction opens, the other closes); every tick is a native checkbox.
 *
 * Icons used here: i-chevron-down i-chevrons-down-up i-chevrons-up-down i-copy i-list-tree i-lock
 * i-sliders-horizontal i-table-2 i-trash-2
 */
import { TEAM, ROLES, AREAS, face } from '../apps/team.js';
import { plural } from '../apps/shop.js';

const { dom, toast, shapes, states, initTips } = window.Ombri;
const { $, $$, html, render, icon } = dom;
const { Modal } = window.bootstrap;

const LEVELS = [
  ['none', 'No access'],
  ['view', 'View'],
  ['edit', 'Edit'],
  ['full', 'Full'],
];
const LEVEL_NAME = Object.fromEntries(LEVELS);
const ACTION_NAME = { view: 'View', create: 'Create', edit: 'Edit', delete: 'Delete', export: 'Export', approve: 'Approve' };
// the actions each level allows, and the level each action needs
const LEVEL_ACTS = { none: [], view: ['view'], edit: ['view', 'create', 'edit'], full: Object.keys(ACTION_NAME) };
const ACT_LEVEL = { view: 1, create: 2, edit: 2, delete: 3, export: 3, approve: 3 };

// Modules are the grid's areas; each holds the pages people work in and the actions those pages offer
const PAGES = {
  products: [
    ['catalogue', 'Catalogue', ['view', 'create', 'edit', 'delete', 'export']],
    ['prices', 'Prices and discounts', ['view', 'edit']],
    ['collections', 'Collections', ['view', 'create', 'edit', 'delete']],
    ['reviews', 'Reviews', ['view', 'edit', 'delete']],
  ],
  orders: [
    ['list', 'Orders', ['view', 'create', 'edit', 'delete', 'export']],
    ['fulfilment', 'Fulfilment', ['view', 'edit']],
    ['drafts', 'Draft orders', ['view', 'create', 'edit', 'delete']],
  ],
  refunds: [
    ['refunds', 'Refunds', ['view', 'create', 'approve']],
    ['credit', 'Store credit', ['view', 'create']],
  ],
  customers: [
    ['people', 'Customer records', ['view', 'create', 'edit', 'delete', 'export']],
    ['notes', 'Notes', ['view', 'create', 'delete']],
    ['consent', 'Marketing consent', ['view', 'edit']],
  ],
  inventory: [
    ['stock', 'Stock counts', ['view', 'edit', 'export']],
    ['po', 'Purchase orders', ['view', 'create', 'edit', 'approve', 'delete']],
    ['suppliers', 'Suppliers', ['view', 'create', 'edit', 'delete']],
  ],
  reports: [
    ['sales', 'Sales', ['view', 'export']],
    ['traffic', 'Traffic', ['view', 'export']],
    ['finance', 'Finance', ['view', 'export']],
  ],
  marketing: [
    ['codes', 'Discount codes', ['view', 'create', 'edit', 'delete']],
    ['emails', 'Emails', ['view', 'create', 'edit', 'approve']],
    ['campaigns', 'Campaigns', ['view', 'create', 'edit', 'delete']],
  ],
  team: [
    ['members', 'People', ['view', 'create', 'edit', 'delete']],
    ['roles', 'Roles', ['view', 'create', 'edit', 'delete']],
  ],
  settings: [
    ['store', 'Store details', ['view', 'edit']],
    ['payments', 'Payments', ['view', 'edit']],
    ['postage', 'Postage', ['view', 'edit']],
    ['alerts', 'Notifications', ['view', 'edit']],
  ],
  billing: [
    ['plan', 'Plan', ['view', 'edit']],
    ['invoices', 'Invoices', ['view', 'export']],
    ['method', 'Payment method', ['view', 'edit']],
  ],
};
const ALL_ACTS = AREAS.flatMap(([a]) => PAGES[a].flatMap(([p, , acts]) => acts.map((x) => `${a}.${p}.${x}`)));

// each role's actions, as a set of "area.page.action"; a level sets every page in the area to that level's actions
const actsFor = (area, level) =>
  PAGES[area].flatMap(([p, , acts]) => acts.filter((x) => LEVEL_ACTS[level].includes(x)).map((x) => `${area}.${p}.${x}`));
ROLES.forEach((r) => (r.acts = new Set(AREAS.flatMap(([a]) => actsFor(a, r.perms[a])))));
// a few roles set some pages by hand, as a real store would: these keep their level but half-tick their module
const tweak = (id, off) => off.forEach((k) => ROLES.find((r) => r.id === id).acts.delete(k));
tweak('manager', ['products.reviews.delete', 'customers.people.export']);
tweak('support', ['orders.drafts.create', 'orders.drafts.edit']);
tweak('warehouse', ['inventory.suppliers.delete', 'inventory.po.approve']);

// an area's level, from the actions ticked in it
function levelOf(r, area) {
  let top = 0;
  r.acts.forEach((k) => {
    if (k.startsWith(`${area}.`)) top = Math.max(top, ACT_LEVEL[k.split('.')[2]]);
  });
  return LEVELS[top][0];
}
// true when an area's actions are exactly what its level gives, so the grid's level tells the whole story
const plain = (r, area) => {
  const want = actsFor(area, r.perms[area]);
  const have = [...r.acts].filter((k) => k.startsWith(`${area}.`));
  return want.length === have.length && want.every((k) => r.acts.has(k));
};

const snap = () => JSON.stringify(ROLES.map((r) => ({ perms: r.perms, acts: [...r.acts].sort() })));
const restore = (json) =>
  JSON.parse(json).forEach((s, i) => {
    if (!ROLES[i]) return;
    ROLES[i].perms = { ...s.perms };
    ROLES[i].acts = new Set(s.acts);
  });
let saved = snap();
const reach = (r) => AREAS.filter(([a]) => r.perms[a] !== 'none').length;

/* ---------- Cards ---------- */
function cards() {
  render(
    $('#roCards'),
    html`${ROLES.map((r) => {
      const who = TEAM.filter((p) => p.role === r.id);
      return html`<li class="card ro-card ro-${r.tone}" id="role-${r.id}">
        <div class="ro-card-h">
          <b>${r.name}</b>${r.id === 'owner' ? html`<span class="badge badge-soft-neutral">${icon('lock')}Fixed</span>` : ''}
        </div>
        <p>${r.about}</p>
        <div class="ro-reach" aria-hidden="true">${AREAS.map(([a]) => html`<i data-level="${r.perms[a]}"></i>`)}</div>
        <small class="ro-reach-t">Reaches ${reach(r)} of ${AREAS.length} areas</small>
        <div class="ro-card-f">
          <span class="ro-stack">${who.slice(0, 4).map((p) => face(p, 'av-xs'))}</span>
          <small>${plural(who.length, 'person', 'people')}</small>
          <span class="ms-auto d-flex gap-1">
            <button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-edit="${r.id}"
              aria-label="Change what ${r.name} can do"
              ${r.id === 'owner' ? dom.raw('disabled') : ''}
            >
              ${icon('sliders-horizontal')}
            </button>
            <button type="button" class="btn btn-light btn-icon btn-sm" data-copy-role="${r.id}" aria-label="Duplicate ${r.name}">
              ${icon('copy')}
            </button>
            ${r.custom ? html`<button type="button" class="btn btn-light btn-icon btn-sm" data-del-role="${r.id}" aria-label="Delete ${r.name}">${icon('trash-2')}</button>` : ''}
          </span>
        </div>
      </li>`;
    })}`,
  );
  shapes.apply($('#roCards'));
}

/* ---------- Grid ---------- */
function grid() {
  const onlyDiff = $('#roShow').value === 'diff';
  render(
    $('#roHead'),
    html`<th scope="col">Area</th>
      ${ROLES.map((r) => html`<th scope="col" class="ro-col" data-role="${r.id}">${r.name}</th>`)}`,
  );
  render(
    $('#roBody'),
    html`${AREAS.filter(([a]) => !onlyDiff || new Set(ROLES.filter((r) => r.id !== 'owner').map((r) => r.perms[a])).size > 1).map(
      ([a, name, about]) =>
        html`<tr>
          <th scope="row">
            <span class="ro-area"><b>${name}</b><small>${about}</small></span>
          </th>
          ${ROLES.map((r) =>
            r.id === 'owner'
              ? html`<td data-level="full" data-role="${r.id}"><span class="ro-lock">${icon('lock')}Full</span></td>`
              : html`<td data-level="${r.perms[a]}" data-role="${r.id}">
                  <span class="ro-cell">
                    <select class="form-select form-select-sm ro-sel" data-r="${r.id}" data-a="${a}" aria-label="${r.name}: ${name}">
                      ${LEVELS.map(([v, t]) => html`<option value="${v}" ${v === r.perms[a] ? dom.raw('selected') : ''}>${t}</option>`)}
                    </select>
                    ${
                      plain(r, a)
                        ? ''
                        : html`<button
                            type="button"
                            class="ro-dot"
                            data-tree="${r.id}"
                            data-area="${a}"
                            data-tip="Set page by page: open in the tree"
                          >
                            <span class="visually-hidden">${r.name}, ${name}: set page by page. Open in the tree</span>
                          </button>`
                    }
                  </span>
                </td>`,
          )}
        </tr>`,
    )}`,
  );
  initTips($('#roBody'));
}

/* ---------- Tree ---------- */
const open = new Set(['products']);
const treeRole = () => ROLES.find((r) => r.id === $('#roTreeRole').value) || ROLES[1];
const keysIn = (prefix, r) => ALL_ACTS.filter((k) => k.startsWith(prefix) && (!r || r.acts.has(k)));
// a tick's state for everything under it: on, off or mixed
const stateOf = (r, prefix) => {
  const all = keysIn(prefix).length;
  const on = keysIn(prefix, r).length;
  return { on, all, state: on === 0 ? 'off' : on === all ? 'on' : 'mixed' };
};

function tree() {
  const r = treeRole();
  const fixed = r.id === 'owner';
  const q = $('#roFind').value.trim().toLowerCase();
  const hit = (...words) => !q || words.some((w) => w.toLowerCase().includes(q));
  const modules = AREAS.map(([a, name, about]) => {
    const pages = PAGES[a].filter(([, pname, acts]) => hit(name, about, pname, ...acts.map((x) => ACTION_NAME[x])));
    return { a, name, pages };
  }).filter((m) => m.pages.length);

  render(
    $('#roTree'),
    html`${modules.map(({ a, name, pages }) => {
      const m = stateOf(r, `${a}.`);
      const shown = Boolean(q) || open.has(a);
      return html`<li class="ro-mod${shown ? ' is-open' : ''}" data-area="${a}">
        <div class="ro-row ro-mod-row">
          <button
            type="button"
            class="ro-twist"
            aria-expanded="${shown}"
            aria-controls="rt-${a}-pages"
            aria-label="${shown ? 'Hide' : 'Show'} the pages in ${name}"
          >
            ${icon('chevron-down')}
          </button>
          <span class="form-check ro-check">
            <input
              class="form-check-input"
              type="checkbox"
              id="rt-${a}"
              data-scope="${a}."
              aria-describedby="rt-${a}-n"
              ${m.state === 'on' ? dom.raw('checked') : ''}
              ${fixed ? dom.raw('disabled') : ''}
            />
            <label class="form-check-label" for="rt-${a}">${name}</label>
          </span>
          <span class="ro-n tn" id="rt-${a}-n">${m.on} of ${m.all}</span>
          <span class="ro-lv" data-level="${r.perms[a]}">${LEVEL_NAME[r.perms[a]]}</span>
        </div>
        <ul class="ro-pages" id="rt-${a}-pages" ${shown ? '' : dom.raw('hidden')}>
          ${pages.map(([p, pname, acts]) => {
            const s = stateOf(r, `${a}.${p}.`);
            return html`<li class="ro-page">
              <span class="form-check ro-check">
                <input
                  class="form-check-input"
                  type="checkbox"
                  id="rt-${a}-${p}"
                  data-scope="${a}.${p}."
                  ${s.state === 'on' ? dom.raw('checked') : ''}
                  ${fixed ? dom.raw('disabled') : ''}
                />
                <label class="form-check-label" for="rt-${a}-${p}">${pname}</label>
              </span>
              <span class="ro-acts" role="group" aria-label="${pname}: actions">
                ${acts.map(
                  (x) =>
                    html`<label class="ro-act"
                      ><input
                        class="form-check-input"
                        type="checkbox"
                        data-key="${a}.${p}.${x}"
                        ${r.acts.has(`${a}.${p}.${x}`) ? dom.raw('checked') : ''}
                        ${fixed ? dom.raw('disabled') : ''}
                      />${ACTION_NAME[x]}</label
                    >`,
                )}
              </span>
            </li>`;
          })}
        </ul>
      </li>`;
    })}`,
  );
  // a half-ticked box is a property, not an attribute, so it is set once the markup is in place
  $$('#roTree [data-scope]').forEach((box) => {
    box.indeterminate = stateOf(r, box.dataset.scope).state === 'mixed';
  });

  const empty = $('#roTreeEmpty');
  empty.hidden = modules.length > 0;
  if (!modules.length)
    states.empty(empty, {
      scene: 'search',
      title: 'No permission matches',
      text: `Nothing in the tree has “${$('#roFind').value.trim()}” in its name. Try another word.`,
    });
  const total = stateOf(r, '');
  $('#roTreeNote').textContent = fixed
    ? `The owner always has all ${total.all} permissions, so these ticks can’t change.`
    : `${r.name} has ${total.on} of ${total.all} permissions. Create, edit, delete, export and approve need View, so ticking one ticks View too.`;
}

/** Turns actions on or off for one role, keeping each page's View rule, then sets each area's level */
function setActs(r, keys, on) {
  keys.forEach((k) => (on ? r.acts.add(k) : r.acts.delete(k)));
  AREAS.forEach(([a]) =>
    PAGES[a].forEach(([p, , acts]) => {
      const more = acts.some((x) => x !== 'view' && r.acts.has(`${a}.${p}.${x}`));
      // a page with anything on keeps View; a page whose View was cleared keeps nothing
      if (on && more) r.acts.add(`${a}.${p}.view`);
      if (!on && !r.acts.has(`${a}.${p}.view`)) acts.forEach((x) => r.acts.delete(`${a}.${p}.${x}`));
    }),
  );
  AREAS.forEach(([a]) => (r.perms[a] = levelOf(r, a)));
}

function changes() {
  const before = JSON.parse(saved);
  let n = 0;
  ROLES.forEach((r, i) => {
    if (!before[i]) {
      n += 1;
      return;
    }
    const was = new Set(before[i].acts);
    ALL_ACTS.forEach((k) => {
      if (was.has(k) !== r.acts.has(k)) n += 1;
    });
  });
  $('#roBar').hidden = n === 0;
  $('#roBar').classList.toggle('is-dirty', n > 0);
  $('#roBarNote').textContent = `${plural(n, 'change')} not saved yet`;
}

function refresh() {
  cards();
  grid();
  tree();
  changes();
}

/* ---------- Switching views ---------- */
function show(view, roleId) {
  $$('#roViews .nav-link').forEach((b) => {
    const on = b.dataset.view === view;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', String(on));
  });
  $('#roGridPane').hidden = view !== 'grid';
  $('#roTreePane').hidden = view !== 'tree';
  $('.ro-grid-only').hidden = view !== 'grid';
  $('#roIntro').textContent =
    view === 'grid'
      ? 'Change a level and save. The owner always has full access.'
      : 'Pick a role, then tick what it can do on each page. Save when you’re done.';
  if (roleId) $('#roTreeRole').value = roleId;
  if (view === 'tree') tree();
}
$('#roViews').addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]');
  if (b) show(b.dataset.view);
});

/* ---------- Grid events ---------- */
$('#roBody').addEventListener('change', (e) => {
  const s = e.target.closest('.ro-sel');
  if (!s) return;
  const r = ROLES.find((x) => x.id === s.dataset.r);
  const a = s.dataset.a;
  r.perms[a] = s.value;
  keysIn(`${a}.`).forEach((k) => r.acts.delete(k));
  actsFor(a, s.value).forEach((k) => r.acts.add(k));
  s.closest('td').dataset.level = s.value;
  $(`.ro-dot[data-tree="${r.id}"][data-area="${a}"]`)?.remove();
  changes();
  cards();
});
$('#roBody').addEventListener('click', (e) => {
  const dot = e.target.closest('.ro-dot');
  if (!dot) return;
  open.add(dot.dataset.area);
  show('tree', dot.dataset.tree);
  $(`#rt-${dot.dataset.area}`)?.focus();
});
$('#roShow').addEventListener('change', grid);

/* ---------- Tree events ---------- */
$('#roTree').addEventListener('change', (e) => {
  const box = e.target;
  const r = treeRole();
  if (box.dataset.key) setActs(r, [box.dataset.key], box.checked);
  else if (box.dataset.scope) setActs(r, keysIn(box.dataset.scope), box.checked);
  else return;
  const key = box.dataset.key;
  const id = box.id;
  grid();
  tree();
  cards();
  changes();
  // the tree is drawn again, so focus goes back to the same tick
  (key ? $(`#roTree [data-key="${key}"]`) : $(`#${id}`))?.focus();
});
function twist(mod, wantOpen) {
  if (wantOpen === mod.classList.contains('is-open')) return;
  const a = mod.dataset.area;
  if (wantOpen) open.add(a);
  else open.delete(a);
  mod.classList.toggle('is-open', wantOpen);
  const btn = $('.ro-twist', mod);
  btn.setAttribute('aria-expanded', String(wantOpen));
  btn.setAttribute('aria-label', `${wantOpen ? 'Hide' : 'Show'} the pages in ${$('.form-check-label', mod).textContent}`);
  $('.ro-pages', mod).hidden = !wantOpen;
}
$('#roTree').addEventListener('click', (e) => {
  const btn = e.target.closest('.ro-twist');
  if (!btn) return;
  const mod = btn.closest('.ro-mod');
  twist(mod, !mod.classList.contains('is-open'));
});
$('#roTree').addEventListener('keydown', (e) => {
  const btn = e.target.closest('.ro-twist');
  if (!btn) return;
  const rtl = document.documentElement.dir === 'rtl';
  const inward = rtl ? 'ArrowLeft' : 'ArrowRight';
  const outward = rtl ? 'ArrowRight' : 'ArrowLeft';
  if (e.key !== inward && e.key !== outward) return;
  e.preventDefault();
  twist(btn.closest('.ro-mod'), e.key === inward);
});
$('#roExpand').addEventListener('click', () => {
  AREAS.forEach(([a]) => open.add(a));
  tree();
});
$('#roCollapse').addEventListener('click', () => {
  open.clear();
  tree();
});
$('#roTreeRole').addEventListener('change', tree);
let findT = 0;
$('#roFind').addEventListener('input', () => {
  clearTimeout(findT);
  findT = setTimeout(tree, 120);
});

/* ---------- Save bar ---------- */
$('#roDiscard').addEventListener('click', () => {
  restore(saved);
  refresh();
  toast('Changes discarded');
});
$('#roSave').addEventListener('click', () => {
  saved = snap();
  changes();
  toast('Permissions saved. They apply the next time each person loads a page.');
});

/* ---------- Cards: change, duplicate, delete ---------- */
$('#roCards').addEventListener('click', (e) => {
  const ed = e.target.closest('[data-edit]');
  const cp = e.target.closest('[data-copy-role]');
  const del = e.target.closest('[data-del-role]');
  if (ed) {
    if (!$('#roTreePane').hidden) {
      show('tree', ed.dataset.edit);
      $('#roTreeRole').focus();
      return;
    }
    const first = $(`.ro-sel[data-r="${ed.dataset.edit}"]`);
    $$('.ro-col, #roBody td').forEach((c) => c.classList.toggle('is-hi', c.dataset.role === ed.dataset.edit));
    first.scrollIntoView({ block: 'center', inline: 'center', behavior: 'smooth' });
    first.focus({ preventScroll: true });
  } else if (cp) {
    addRole(`${ROLES.find((r) => r.id === cp.dataset.copyRole).name} copy`, '', cp.dataset.copyRole);
  } else if (del) {
    const i = ROLES.findIndex((r) => r.id === del.dataset.delRole);
    const [r] = ROLES.splice(i, 1);
    saved = snap();
    roleOptions();
    refresh();
    toast(`${r.name} deleted`, {
      undo: () => {
        ROLES.splice(i, 0, r);
        saved = snap();
        roleOptions();
        refresh();
      },
    });
  }
});

function addRole(name, about, from) {
  const base = ROLES.find((r) => r.id === from);
  const r = {
    id: `custom${Date.now()}`,
    name,
    about: about || `Starts from ${base.name}`,
    tone: 'secondary',
    perms: { ...base.perms },
    acts: new Set(base.acts),
    custom: true,
  };
  if (from === 'owner') {
    keysIn('billing.').forEach((k) => r.acts.delete(k));
    r.perms.billing = 'none';
  }
  ROLES.push(r);
  saved = snap();
  roleOptions();
  refresh();
  toast(`${name} added`);
  $(`#role-${r.id}`).scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

// the tree's role list and the new-role form's "Start from" list follow the roles there are
function roleOptions() {
  const keep = $('#roTreeRole').value || 'admin';
  $('#roTreeRole').replaceChildren(...ROLES.map((r) => new Option(r.name, r.id)));
  $('#roTreeRole').value = ROLES.some((r) => r.id === keep) ? keep : 'admin';
  const from = $('#roFrom').value || 'viewer';
  $('#roFrom').replaceChildren(...ROLES.map((r) => new Option(r.name, r.id)));
  $('#roFrom').value = ROLES.some((r) => r.id === from) ? from : 'viewer';
}
roleOptions();
$('#roNewForm').addEventListener('ombri:valid', () => {
  addRole($('#roName').value.trim(), $('#roAbout').value.trim(), $('#roFrom').value);
  Modal.getOrCreateInstance($('#roNew')).hide();
  $('#roNewForm').reset();
  $('#roFrom').value = 'viewer';
});

cards();
grid();
tree();
// a link such as users.html → roles.html#role-support highlights that role; roles.html#tree opens the tree
const hash = window.location.hash.slice(1);
if (hash === 'tree') show('tree');
else if (hash.startsWith('role-') && ROLES.some((r) => r.id === hash.slice(5)))
  $$('.ro-col, #roBody td').forEach((c) => c.classList.toggle('is-hi', c.dataset.role === hash.slice(5)));
