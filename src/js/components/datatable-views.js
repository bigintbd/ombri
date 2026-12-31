/**
 * Saved views for a data table (the `views` option of Ombri.table): a View menu in the table's bar that keeps
 * how the table is set up under a name, so a set of searches, filters, sorts and columns comes back in one pick.
 *
 *   views: { key: 'orders', presets: [{ name: 'To ship', state: { filter: 'Paid', sorts: [{ key: 'date', dir: 'desc' }] } }] }
 *     key      where the views are kept in the browser (localStorage "ombri.views.<key>")
 *     presets  views that come with the page; they can't be renamed or deleted, but a changed one can be saved
 *              as a new view
 *
 * A view holds: the search (q), the filter, the column filters (cf, by column key), the sorts ({ key, dir }),
 * the hidden columns and their order (by key), the column widths, the row height (density) and rows per page
 * (size). Leave a part out of a preset and it keeps its usual setting. The menu marks the view in use; once the
 * table no longer matches it, the button says Edited and the menu offers to save the change or keep it as a new
 * view. The view in use is opened again on the next visit. "ombri:view" is sent when a view is picked or saved.
 *
 * savedViews(ctx) is called once by dataTable with { host, bar, opts, snapshot(), apply(state), say, id } and
 * returns { sync }, which the table calls after each draw so Edited stays true.
 *
 * Icons used here: i-bookmark i-chevron-down i-check i-save i-plus i-pencil i-trash-2 i-rotate-ccw
 */
import { t } from '../core/i18n.js';
import { $, html, render, icon } from '../core/dom.js';

export function savedViews(ctx) {
  const { host, bar, opts, say } = ctx;
  const store = `ombri.views.${opts.key}`;
  const base = ctx.snapshot(); // the table as the page sets it up: the Default view
  const presets = [
    { id: 'default', name: 'Default', state: {}, fixed: true },
    ...(opts.presets || []).map((p, i) => ({ id: `preset-${i}`, name: p.name, state: p.state, fixed: true })),
  ];
  let saved = [];
  let current = 'default';
  try {
    const kept = JSON.parse(localStorage.getItem(store) || 'null');
    if (kept) {
      saved = (kept.saved || []).filter((v) => v && v.name && v.state);
      current = kept.current || 'default';
    }
  } catch {
    // a broken or blocked store: start from the presets
  }
  const all = () => [...presets, ...saved];
  // the Default view's name follows the interface language; names people gave stay as they wrote them
  const vn = (v) => (v.id === 'default' ? t('dtv.default') : v.name);
  const byId = (id) => all().find((v) => v.id === id) || presets[0];
  const full = (v) => ({ ...base, ...v.state });
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const keep = () => {
    try {
      localStorage.setItem(store, JSON.stringify({ saved, current }));
    } catch {
      // private browsing or a full store: the views last until the page closes
    }
  };
  const menuId = `dt${ctx.id}-views`;

  /* ---------- The menu ---------- */
  const box = document.createElement('div');
  box.className = 'dropdown dt-views';
  bar.insertBefore(box, $('.dt-picked', bar));
  render(
    box,
    html`<button
        type="button"
        class="btn btn-sm btn-outline-neutral dt-vbtn"
        data-bs-toggle="dropdown"
        data-bs-auto-close="outside"
        aria-expanded="false"
        aria-controls="${menuId}"
      >
        ${icon('bookmark')}<span class="dt-vname"></span><span class="dt-vedit"></span>${icon('chevron-down')}
      </button>
      <div class="dropdown-menu pop dt-vmenu" id="${menuId}">
        <p class="dt-vhead" id="${menuId}-h" data-i18n="dtv.views">${t('dtv.views')}</p>
        <div class="dt-vlist" role="group" aria-labelledby="${menuId}-h"></div>
        <hr class="dropdown-divider" />
        <div class="dt-vacts"></div>
        <form class="dt-vform" hidden novalidate>
          <label class="form-label" for="${menuId}-n"></label>
          <div class="dt-vrow">
            <input class="form-control form-control-sm" id="${menuId}-n" maxlength="40" autocomplete="off" required />
            <button type="submit" class="btn btn-sm btn-accent" data-i18n="dtv.save">${t('dtv.save')}</button>
          </div>
          <p class="invalid-feedback" id="${menuId}-e"></p>
        </form>
      </div>`,
  );
  const btn = $('.dt-vbtn', box);
  const list = $('.dt-vlist', box);
  const acts = $('.dt-vacts', box);
  const form = $('.dt-vform', box);
  const input = $('input', form);
  const err = $('.invalid-feedback', form);
  let naming = null; // 'new' or 'rename' while the name form shows

  function sync() {
    const v = byId(current);
    const edited = !same(ctx.snapshot(), full(v));
    render($('.dt-vname', box), vn(v));
    render($('.dt-vedit', box), edited ? html`<span class="badge rounded-pill badge-soft-caution">${t('dtv.edited')}</span>` : '');
    btn.setAttribute('aria-label', t(edited ? 'dtv.btnEdited' : 'dtv.btn', { name: vn(v) }));
    render(
      list,
      html`${all().map(
        (x) =>
          html`<button type="button" class="dropdown-item dt-vpick" aria-pressed="${String(x.id === current)}" data-view="${x.id}">
            ${icon('check')}<span>${vn(x)}</span>${x.fixed && x.id !== 'default' ? html`<small>${t('dtv.preset')}</small>` : ''}
          </button>`,
      )}`,
    );
    render(
      acts,
      html`${
          edited && !v.fixed
            ? html`<button type="button" class="dropdown-item" data-vdo="update">
                ${icon('save')}${t('dtv.saveTo', { name: vn(v) })}
              </button>`
            : ''
        }
        <button type="button" class="dropdown-item" data-vdo="new">${icon('plus')}${t('dtv.saveNew')}</button>
        ${
          v.fixed
            ? ''
            : html`<button type="button" class="dropdown-item" data-vdo="rename">
                  ${icon('pencil')}${t('dtv.rename', { name: vn(v) })}</button
                ><button type="button" class="dropdown-item danger" data-vdo="delete">
                  ${icon('trash-2')}${t('dtv.delete', { name: vn(v) })}
                </button>`
        }
        ${edited ? html`<button type="button" class="dropdown-item" data-vdo="reset">${icon('rotate-ccw')}${t('dtv.undo')}</button>` : ''}`,
    );
  }

  function pick(id, quiet) {
    current = byId(id).id;
    ctx.apply(full(byId(current)));
    keep();
    sync();
    if (!quiet) {
      say(t('dtv.sayView', { name: vn(byId(current)) }));
      host.dispatchEvent(new CustomEvent('ombri:view', { bubbles: true, detail: { name: byId(current).name, saved: false } }));
    }
  }

  function ask(kind) {
    naming = kind;
    form.hidden = false;
    acts.hidden = true;
    render($('label', form), kind === 'new' ? t('dtv.nameNew') : t('dtv.newName', { name: vn(byId(current)) }));
    input.value = kind === 'rename' ? byId(current).name : '';
    input.classList.remove('is-invalid');
    input.removeAttribute('aria-invalid');
    input.removeAttribute('aria-describedby');
    input.focus();
  }
  function done() {
    naming = null;
    form.hidden = true;
    acts.hidden = false;
  }

  box.addEventListener('click', (e) => {
    const p = e.target.closest('.dt-vpick');
    if (p) {
      done();
      pick(p.dataset.view);
      window.bootstrap?.Dropdown.getInstance(btn)?.hide();
      btn.focus();
      return;
    }
    const d = e.target.closest('[data-vdo]');
    if (!d) return;
    const v = byId(current);
    if (d.dataset.vdo === 'update') {
      v.state = ctx.snapshot();
      keep();
      sync();
      say(t('dtv.saySaved', { name: vn(v) }));
      host.dispatchEvent(new CustomEvent('ombri:view', { bubbles: true, detail: { name: v.name, saved: true } }));
      $('.dt-vpick[aria-pressed="true"]', box)?.focus();
    } else if (d.dataset.vdo === 'reset') {
      pick(current, true);
      say(t('dtv.sayBack', { name: vn(v) }));
      $('.dt-vpick[aria-pressed="true"]', box)?.focus();
    } else if (d.dataset.vdo === 'delete') {
      saved = saved.filter((x) => x.id !== v.id);
      current = 'default';
      keep();
      sync();
      say(t('dtv.sayDeleted', { name: vn(v) }));
      $('.dt-vpick', box)?.focus();
    } else ask(d.dataset.vdo);
  });

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const name = input.value.trim().replace(/\s+/g, ' ');
    const clash = all().find((x) => x.name.toLowerCase() === name.toLowerCase() && !(naming === 'rename' && x.id === current));
    const problem = !name ? t('dtv.needName') : clash ? t('dtv.clash', { name: vn(clash) }) : '';
    if (problem) {
      render(err, problem);
      input.classList.add('is-invalid');
      input.setAttribute('aria-invalid', 'true');
      input.setAttribute('aria-describedby', err.id);
      input.focus();
      return;
    }
    if (naming === 'rename') byId(current).name = name;
    else {
      const id = `v${Date.now().toString(36)}`;
      saved.push({ id, name, state: ctx.snapshot() });
      current = id;
    }
    keep();
    done();
    sync();
    say(t('dtv.sayNew', { name }));
    host.dispatchEvent(new CustomEvent('ombri:view', { bubbles: true, detail: { name, saved: true } }));
    $('.dt-vpick[aria-pressed="true"]', box)?.focus();
  });
  // Escape closes the menu, name form and all, and the keyboard goes back to the View button
  box.addEventListener('hidden.bs.dropdown', done);

  // the view in use last time comes back
  if (current !== 'default' && all().some((v) => v.id === current)) pick(current, true);
  else current = 'default';
  sync();
  return { sync };
}
