/**
 * Customizer panel: a native modal dialog that writes every setting through Ombri.settings,
 * so the panel, the page and other tabs stay in step.
 * Opens from any element with [data-customizer-open]; also Ombri.customizer.open() and .close().
 * Every word in it comes from src/i18n (keys cz.*): a group's name is cz.<setting>, a choice cz.<setting>.<value>
 * and the note under it cz.<setting>.hint, so the panel follows the interface language.
 * Icons used here: i-sliders-horizontal i-rotate-ccw i-x i-check i-download i-upload i-copy i-pipette i-pin
 * i-file-json i-code i-sun i-moon i-monitor i-sparkles i-layers i-type i-rows-3
 */
import { $, $$, html, raw, render, icon, reducedMotion } from '../core/dom.js';
import { applyShapes } from '../core/shapes.js';
import { createToast } from '../core/toast.js';
import { t } from '../core/i18n.js';

const SEEDS = [
  ['Jade', 165, 'cookie'],
  ['Ocean', 240, 'flower'],
  ['Iris', 290, 'clover'],
  ['Rose', 355, 'soft'],
  ['Coral', 35, 'cookie'],
  ['Saffron', 80, 'flower'],
];

/* Small pictures inside the option cards: a scheme class sets the sidebar, page and card colours. */
const pv = (scheme, mode = 'full') =>
  html`<span class="pv pv-${mode} pv-c-${scheme}" aria-hidden="true"
    ><i class="pv-s"><b></b><b></b><b></b></i><i class="pv-m"><b></b><b></b><b></b></i
  ></span>`;
const pvScheme = (k) => (k === 'system' ? html`<span class="pv pv-split" aria-hidden="true">${pv('slate')}${pv('dark')}</span>` : pv(k));

/* ---------- What the panel controls ---------- */
const TABS = [
  {
    id: 'colour',
    groups: [
      {
        key: 'scheme',
        kind: 'cards',
        opts: [['slate'], ['white'], ['warm'], ['crimson'], ['dark'], ['system']],
        hint: true,
        pv: pvScheme,
      },
      {
        key: 'light',
        kind: 'seg',
        opts: [['slate'], ['white'], ['warm'], ['crimson']],
        hint: true,
      },
      {
        key: 'shade',
        kind: 'cards',
        cls: 'cz-shades',
        opts: [['ink'], ['navy'], ['deep'], ['charcoal'], ['graphite'], ['black'], ['tinted']],
        hint: true,
        pv: (k) => html`<span class="pvs pvs-${k}" aria-hidden="true"><i class="pvs-f"></i><i class="pvs-a"></i><i></i><i></i></span>`,
      },
      { key: 'seed', kind: 'seed', hint: true },
    ],
  },
  {
    id: 'layout',
    groups: [
      {
        key: 'layout',
        kind: 'cards',
        opts: [['vertical'], ['horizontal'], ['detached']],
        hint: true,
        pv: (k) => pv('slate', { vertical: 'full', horizontal: 'hnav', detached: 'detached' }[k]),
      },
      {
        key: 'sidebar',
        kind: 'cards',
        opts: [['full'], ['rail'], ['hover']],
        hint: true,
        pv: (k) => pv('slate', k),
      },
      {
        key: 'nav',
        kind: 'seg',
        opts: [
          ['solid', 'layers'],
          ['glass', 'sparkles'],
        ],
        hint: true,
      },
      {
        key: 'width',
        kind: 'seg',
        opts: [['fluid'], ['boxed']],
      },
      {
        key: 'header',
        kind: 'seg',
        opts: [['static'], ['sticky']],
      },
      {
        key: 'dir',
        kind: 'seg',
        opts: [['ltr'], ['rtl']],
        hint: true,
      },
    ],
  },
  {
    id: 'shape',
    groups: [
      {
        key: 'density',
        kind: 'seg',
        opts: [['compact'], ['default'], ['comfortable']],
      },
      {
        key: 'text',
        kind: 'seg',
        opts: [
          ['small', '', raw('<span class="gl gl-s">Aa</span>')],
          ['default', '', raw('<span class="gl">Aa</span>')],
          ['large', '', raw('<span class="gl gl-l">Aa</span>')],
        ],
      },
      {
        key: 'radius',
        kind: 'seg',
        opts: [
          ['sharp', '', raw('<span class="cn cn-s"></span>')],
          ['default', '', raw('<span class="cn"></span>')],
          ['round', '', raw('<span class="cn cn-l"></span>')],
        ],
      },
      {
        key: 'cards',
        kind: 'seg',
        opts: [['flat'], ['outlined'], ['raised']],
      },
      {
        key: 'figures',
        kind: 'seg',
        opts: [
          ['mono', '', raw('<span class="fg fg-m">1,284</span>')],
          ['sans', '', raw('<span class="fg">1,284</span>')],
        ],
      },
    ],
  },
  {
    id: 'more',
    groups: [
      {
        key: 'motion',
        kind: 'seg',
        opts: [['system'], ['full'], ['reduced']],
        hint: true,
      },
      { kind: 'data' },
      { kind: 'api' },
    ],
  },
];
/* The words for a group, a choice and its note, each tagged so a new language rewrites them in place. */
const say = (key) => html`<span data-i18n="${key}">${t(key)}</span>`;

/* ---------- Markup ---------- */
const radio = (g, v, body) =>
  html`<button type="button" role="radio" data-k="${g.key}" data-v="${v}" aria-checked="false" tabindex="-1">${body}</button>`;
// a page can fix a setting for itself (the layout demo pages): say so beside that setting's choices
const FIXED = window.Ombri.settings.fixed || {};
const fixedNote = (g) => {
  const v = g.key ? FIXED[g.key] : undefined;
  if (v === undefined) return '';
  const name = g.opts?.some((o) => o[0] === v) ? t(`cz.${g.key}.${v}`) : v;
  return html`<p class="cz-hint cz-fixed">${icon('pin')}${t('cz.fixedNote', { name })}</p>`;
};
const hint = (g) =>
  html`${fixedNote(g)}${g.hint ? html`<p class="cz-hint" data-i18n="cz.${g.key}.hint">${t(`cz.${g.key}.hint`)}</p>` : ''}`;
function group(g) {
  const id = `cz-l-${g.key || g.kind}`;
  if (g.kind === 'seg') {
    return html`<div class="cz-g">
      <div class="cz-l" id="${id}">${say(`cz.${g.key}`)}</div>
      <div class="cz-seg cz-n-${g.opts.length}" role="radiogroup" aria-labelledby="${id}">
        ${g.opts.map(([v, ico, glyph]) => radio(g, v, html`${ico ? icon(ico) : ''}${glyph || ''}${say(`cz.${g.key}.${v}`)}`))}
      </div>
      ${hint(g)}
    </div>`;
  }
  if (g.kind === 'cards') {
    return html`<div class="cz-g">
      <div class="cz-l" id="${id}">${say(`cz.${g.key}`)}</div>
      <div class="cz-cards cz-n-${g.opts.length}${g.cls ? ` ${g.cls}` : ''}" role="radiogroup" aria-labelledby="${id}">
        ${g.opts.map(([v]) => radio(g, v, html`${g.pv(v)}${say(`cz.${g.key}.${v}`)}`))}
      </div>
      ${hint(g)}
    </div>`;
  }
  if (g.kind === 'seed') {
    return html`<div class="cz-g">
      <div class="cz-l"><span id="${id}" data-i18n="cz.seed">${t('cz.seed')}</span><small id="czSeedName"></small></div>
      <div class="cz-seeds" role="radiogroup" aria-labelledby="${id}">
        ${SEEDS.map(
          ([n, h, sh]) =>
            html`<button
              type="button"
              role="radio"
              class="cz-sw"
              data-k="seed"
              data-v="${h}"
              aria-checked="false"
              tabindex="-1"
              aria-label="${t(`seed.${n.toLowerCase()}`)}"
              title="${t(`seed.${n.toLowerCase()}`)}"
              data-i18n-attr="aria-label:seed.${n.toLowerCase()};title:seed.${n.toLowerCase()}"
            >
              <span data-shape="${sh}" data-var-sw="${h}"></span>
            </button>`,
        )}
      </div>
      <div class="cz-custom">
        <label class="cz-hue"
          ><span class="visually-hidden" data-i18n="cz.hue">${t('cz.hue')}</span><input type="range" id="czHue" min="0" max="359" step="1"
        /></label>
        <label class="cz-pick" title="${t('cz.pick')}" data-i18n-attr="title:cz.pick"
          >${icon('pipette')}<span class="visually-hidden" data-i18n="cz.pick">${t('cz.pick')}</span><input type="color" id="czPick"
        /></label>
      </div>
      ${hint(g)}
    </div>`;
  }
  if (g.kind === 'data') {
    return html`<div class="cz-g">
      <div class="cz-l">${say('cz.yours')}</div>
      <p class="cz-hint cz-hint-top" id="czStore"></p>
      <div class="cz-acts">
        <button type="button" class="cz-btn" data-act="export">${icon('download')}${say('cz.export')}</button>
        <button type="button" class="cz-btn" data-act="import">${icon('upload')}${say('cz.import')}</button>
        <button type="button" class="cz-btn" data-act="copy">${icon('copy')}${say('cz.copy')}</button>
        <button type="button" class="cz-btn cz-danger" data-act="reset">${icon('rotate-ccw')}${say('cz.resetAll')}</button>
      </div>
      <input type="file" id="czFile" accept="application/json,.json" hidden />
      <details class="cz-paste">
        <summary>${icon('file-json')}${say('cz.paste')}</summary>
        <label class="visually-hidden" for="czJson" data-i18n="cz.json">${t('cz.json')}</label>
        <textarea id="czJson" rows="5" spellcheck="false" placeholder='{ "settings": { "density": "compact" } }'></textarea>
        <button type="button" class="cz-btn" data-act="paste" data-i18n="cz.applyPaste">${t('cz.applyPaste')}</button>
      </details>
    </div>`;
  }
  return html`<div class="cz-g">
    <div class="cz-l">${icon('code')}${say('cz.dev')}</div>
    <p class="cz-hint cz-hint-top">${say('cz.devText')} <code>ombri:settings</code></p>
    <pre class="cz-code" tabindex="0"><code>Ombri.settings.set('density', 'compact');
Ombri.settings.set({ scheme: 'dark', seed: 240 });
Ombri.settings.subscribe((s, changed) =&gt; { … });</code></pre>
  </div>`;
}

/* ---------- Colour maths: OKLCH hue <-> sRGB hex for the colour picker ---------- */
const toLin = (v) => {
  const c = v / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
};
const toGam = (v) => {
  const x = v <= 0.0031308 ? 12.92 * v : 1.055 * v ** (1 / 2.4) - 0.055;
  return Math.round(Math.min(1, Math.max(0, x)) * 255);
};
function hexToHue(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = toLin((n >> 16) & 255);
  const g = toLin((n >> 8) & 255);
  const b = toLin(n & 255);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  const A = 1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s;
  const B = 0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s;
  return { hue: Math.round(((Math.atan2(B, A) * 180) / Math.PI + 360) % 360), grey: Math.hypot(A, B) < 0.02 };
}
function hueToHex(h, L = 0.62, C = 0.15) {
  const a = C * Math.cos((h * Math.PI) / 180);
  const b = C * Math.sin((h * Math.PI) / 180);
  const l = (L + 0.3963377774 * a + 0.2158037573 * b) ** 3;
  const m = (L - 0.1055613458 * a - 0.0638541728 * b) ** 3;
  const s = (L - 0.0894841775 * a - 1.291485548 * b) ** 3;
  const rgb = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];
  return `#${rgb.map((v) => toGam(v).toString(16).padStart(2, '0')).join('')}`;
}
const seedName = (h) => {
  const s = SEEDS.find((x) => x[1] === h);
  return `${s ? t(`seed.${s[0].toLowerCase()}`) : t('cz.custom')} · ${h}°`;
};

/** Builds the customizer panel; returns { open, close } */
export function initCustomizer({ settings: S }) {
  const root = document.documentElement;
  const dlg = document.createElement('dialog');
  dlg.className = 'cz';
  dlg.id = 'cust';
  dlg.setAttribute('aria-labelledby', 'czTitle');
  render(
    dlg,
    html`<div class="cz-in">
      <span class="cz-grab" aria-hidden="true"></span>
      <header class="cz-h">
        <span class="cz-mark" data-shape="flower" aria-hidden="true">${icon('sliders-horizontal')}</span>
        <div class="cz-t">
          <h2 id="czTitle" data-i18n="cz.title">${t('cz.title')}</h2>
          <p class="cz-save" id="czSave"></p>
        </div>
        <button
          type="button"
          class="cz-ib"
          data-act="reset"
          aria-label="${t('cz.resetLabel')}"
          title="${t('cz.resetLabel')}"
          data-i18n-attr="aria-label:cz.resetLabel;title:cz.resetLabel"
        >
          ${icon('rotate-ccw')}
        </button>
        <button type="button" class="cz-ib" data-act="close" aria-label="${t('cz.close')}" data-i18n-attr="aria-label:cz.close">
          ${icon('x')}
        </button>
      </header>
      <div class="cz-tabs" role="tablist" aria-label="${t('cz.sections')}" data-i18n-attr="aria-label:cz.sections">
        <span class="cz-ind" aria-hidden="true"></span>${TABS.map(
          (tab, i) =>
            html`<button
              type="button"
              role="tab"
              id="cz-tab-${tab.id}"
              aria-controls="cz-p-${tab.id}"
              aria-selected="${String(i === 0)}"
              tabindex="${i === 0 ? 0 : -1}"
              data-i18n="cz.tab.${tab.id}"
            >
              ${t(`cz.tab.${tab.id}`)}
            </button>`,
        )}
      </div>
      <div class="cz-body">
        ${TABS.map(
          (tab, i) =>
            html`<div
              class="cz-p"
              role="tabpanel"
              id="cz-p-${tab.id}"
              aria-labelledby="cz-tab-${tab.id}"
              tabindex="0"
              ${raw(i ? 'hidden' : '')}
            >
              ${tab.groups.map(group)}
            </div>`,
        )}
      </div>
    </div>`,
  );
  document.body.appendChild(dlg);

  const hue = $('#czHue', dlg);
  const pick = $('#czPick', dlg);
  const saveEl = $('#czSave', dlg);
  const tabs = $$('[role="tab"]', dlg);
  const ind = $('.cz-ind', dlg);
  const toast = createToast($('.cz-in', dlg), 'cz-toast');

  /* ---------- Show the current settings ---------- */
  function sync() {
    const s = S.get();
    $$('[role="radiogroup"]', dlg).forEach((grp) => {
      const btns = $$('[role="radio"]', grp);
      let on = null;
      btns.forEach((b) => {
        const yes = String(s[b.dataset.k]) === b.dataset.v;
        b.setAttribute('aria-checked', String(yes));
        if (yes) on = b;
      });
      btns.forEach((b) => {
        b.tabIndex = (on ? b === on : b === btns[0]) ? 0 : -1;
      });
    });
    if (document.activeElement !== hue) hue.value = s.seed;
    hue.setAttribute('aria-valuetext', seedName(s.seed));
    if (document.activeElement !== pick) pick.value = hueToHex(s.seed);
    $('#czSeedName', dlg).textContent = seedName(s.seed);
    $('#czStore', dlg).textContent = t(S.persistent ? 'cz.store' : 'cz.noStore');
  }
  const idle = () => {
    render(saveEl, html`<span>${t(S.persistent ? 'cz.idle' : 'cz.idleTab')}</span>`);
  };
  let savedT = 0;
  function saved(changed) {
    if (!changed || !changed.length || changed[0] === 'system') return;
    clearTimeout(savedT);
    const what = t(`cz.${changed[0]}`);
    const vars = { what: what === `cz.${changed[0]}` ? changed[0] : what, n: changed.length - 1 };
    const line = t(S.persistent ? 'cz.saved' : 'cz.applied', vars) + (vars.n ? t('cz.andMore', vars) : '');
    render(saveEl, html`${icon('check')}<span>${line}</span>`);
    saveEl.classList.add('on');
    savedT = setTimeout(() => {
      saveEl.classList.remove('on');
      idle();
    }, 2400);
  }

  /* ---------- Tabs: click, arrow keys, Home and End ---------- */
  const moveInd = () => {
    const t = tabs.find((x) => x.getAttribute('aria-selected') === 'true');
    if (t && t.offsetWidth) {
      ind.style.left = `${t.offsetLeft}px`;
      ind.style.width = `${t.offsetWidth}px`;
    }
  };
  function selectTab(t, focus) {
    tabs.forEach((x) => {
      const on = x === t;
      x.setAttribute('aria-selected', String(on));
      x.tabIndex = on ? 0 : -1;
      $(`#${x.getAttribute('aria-controls')}`, dlg).hidden = !on;
    });
    moveInd();
    // a tab row that scrolls (long labels in a narrow panel) brings the chosen tab into view
    t.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: reducedMotion() ? 'auto' : 'smooth' });
    if (focus) t.focus({ focusVisible: focus !== 'pointer' });
    $('.cz-body', dlg).scrollTop = 0;
    try {
      sessionStorage.setItem('ombri.cz.tab', t.id);
    } catch {
      /* storage blocked: the panel opens on its first tab */
    }
    applyShapes(dlg);
  }
  const rtl = () => root.dir === 'rtl';
  const step = (e) => {
    const back = rtl() ? 'ArrowRight' : 'ArrowLeft';
    const fwd = rtl() ? 'ArrowLeft' : 'ArrowRight';
    if (e.key === back || e.key === 'ArrowUp') return -1;
    if (e.key === fwd || e.key === 'ArrowDown') return 1;
    if (e.key === 'Home') return -Infinity;
    if (e.key === 'End') return Infinity;
    return 0;
  };
  const pickIndex = (d, i, n) => (d === -Infinity ? 0 : d === Infinity ? n - 1 : (i + d + n) % n);
  $('.cz-tabs', dlg).addEventListener('click', (e) => {
    const t = e.target.closest('[role="tab"]');
    if (t) selectTab(t);
  });
  $('.cz-tabs', dlg).addEventListener('keydown', (e) => {
    const d = step(e);
    if (!d) return;
    e.preventDefault();
    selectTab(tabs[pickIndex(d, tabs.indexOf(document.activeElement), tabs.length)], true);
  });

  /* ---------- Radio groups: click, or arrows move and choose (ARIA radio pattern) ---------- */
  const typed = (k, v) => (S.schema[k] && !S.schema[k].values ? Number(v) : v);
  let opener = null;
  function load(text) {
    const prev = S.get();
    try {
      const { applied, ignored } = S.import(text);
      toast(ignored.length ? t('cz.appliedSkipped', { n: applied, skipped: ignored.length }) : t('cz.appliedN', { n: applied }), {
        undo: () => restore(prev),
      });
    } catch (e) {
      toast(e instanceof SyntaxError ? t('cz.badJson') : `${e.message} ${t('cz.nothingChanged')}`);
    }
  }
  function restore(prev) {
    S.set(prev);
    toast(t('cz.restored'));
  }
  function close() {
    if (!dlg.open || dlg.classList.contains('closing')) return;
    const done = () => {
      dlg.classList.remove('closing');
      dlg.close();
    };
    if (root.dataset.motion === 'reduced') done();
    else {
      dlg.classList.add('closing');
      setTimeout(done, 170);
    }
  }
  async function act(name) {
    if (name === 'close') return close();
    if (name === 'reset') {
      const prev = S.get();
      if (!S.reset().length) return toast(t('cz.atDefaults'));
      return toast(t('cz.resetDone'), { undo: () => restore(prev) });
    }
    if (name === 'export') {
      const url = URL.createObjectURL(new Blob([S.export()], { type: 'application/json' }));
      const a = Object.assign(document.createElement('a'), { href: url, download: 'ombri-settings.json' });
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      return toast(t('cz.exported'));
    }
    if (name === 'copy') {
      try {
        await navigator.clipboard.writeText(S.export());
        toast(t('cz.copied'));
      } catch {
        const box = $('#czJson', dlg);
        box.value = S.export();
        $('.cz-paste', dlg).open = true;
        box.select();
        toast(t('cz.copyBlocked'));
      }
      return undefined;
    }
    if (name === 'import') return $('#czFile', dlg).click();
    if (name === 'paste') return load($('#czJson', dlg).value);
    return undefined;
  }
  dlg.addEventListener('click', (e) => {
    const r = e.target.closest('[role="radio"]');
    if (r) {
      S.set(r.dataset.k, typed(r.dataset.k, r.dataset.v));
      return;
    }
    const a = e.target.closest('[data-act]');
    if (a) act(a.dataset.act);
  });
  dlg.addEventListener('keydown', (e) => {
    const r = e.target.closest('[role="radio"]');
    if (!r) return;
    const d = step(e);
    if (!d) return;
    e.preventDefault();
    const all = $$('[role="radio"]', r.closest('[role="radiogroup"]'));
    const next = all[pickIndex(d, all.indexOf(r), all.length)];
    S.set(next.dataset.k, typed(next.dataset.k, next.dataset.v));
    next.focus();
  });
  hue.addEventListener('input', () => S.set('seed', Number(hue.value)));
  pick.addEventListener('input', () => {
    const { hue: h, grey } = hexToHue(pick.value);
    S.set('seed', h);
    if (grey) toast(t('cz.grey'));
  });
  $('#czFile', dlg).addEventListener('change', (e) => {
    const f = e.target.files[0];
    e.target.value = '';
    if (!f) return;
    if (f.size > 64 * 1024) {
      toast(t('cz.tooLarge'));
      return;
    }
    f.text().then(load);
  });

  /* ---------- Open and close (native modal dialog: focus trap, Escape, top layer) ---------- */
  function open(from, pointer) {
    if (dlg.open) return;
    opener = from || document.activeElement;
    sync();
    idle();
    dlg.classList.remove('closing');
    dlg.showModal();
    let t = tabs[0];
    try {
      t = tabs.find((x) => x.id === sessionStorage.getItem('ombri.cz.tab')) || t;
    } catch {
      /* storage blocked: first tab */
    }
    selectTab(t, pointer ? 'pointer' : true);
    $$('[data-customizer-open]').forEach((b) => b.setAttribute('aria-expanded', 'true'));
  }
  dlg.addEventListener('close', () => {
    $$('[data-customizer-open]').forEach((b) => b.setAttribute('aria-expanded', 'false'));
    if (opener && opener.isConnected) opener.focus();
  });
  dlg.addEventListener('cancel', (e) => {
    e.preventDefault();
    close();
  });
  dlg.addEventListener('mousedown', (e) => {
    if (e.target === dlg) close(); // the backdrop
  });
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-customizer-open]');
    if (b) open(b, e.detail > 0);
  });

  /* ---------- Stay in step with the page, other tabs and the OS ---------- */
  S.subscribe((s, changed, source) => {
    sync();
    if (source === 'storage') toast(t('cz.otherTab'));
    else saved(changed);
    if (changed.includes('dir') || changed.includes('text') || changed.includes('density')) requestAnimationFrame(moveInd);
  });
  addEventListener('resize', () => {
    if (dlg.open) moveInd();
  });
  // a new language: the tagged words change by themselves; the lines written here, and the tab marker's width, follow
  document.addEventListener('ombri:lang', () => {
    sync();
    if (!saveEl.classList.contains('on')) idle();
    if (dlg.open) requestAnimationFrame(moveInd);
  });

  return { open, close, element: dlg };
}
