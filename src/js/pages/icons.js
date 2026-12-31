/**
 * Icons page: the icons in Ombri's sprite, and every Lucide icon on demand (js/icons-library.min.js),
 * with search, categories, size, line weight, colour and tile, a detail panel with copy-ready code,
 * starred icons and recently copied ones (both kept in localStorage).
 */
import { ICONS, LUCIDE } from 'ombri:icons';

const { dom, charts: C, shapes, toast, initTips } = window.Ombri;
const { $, $$, html, render, fmt, raw } = dom;

const KEY = 'ombri.icons';
const store = {
  get(name, fallback) {
    try {
      return JSON.parse(localStorage.getItem(`${KEY}.${name}`)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(name, value) {
    try {
      localStorage.setItem(`${KEY}.${name}`, JSON.stringify(value));
    } catch {
      /* private mode: keep it for this visit only */
    }
  },
};

/* ---------- The two sets ---------- */
const OWN = ICONS.map(([name, tags]) => ({ name, tags }));
const IN = new Set(OWN.map((i) => i.name));
let LIB = null; // filled when the library loads
const SETS = { ombri: OWN, all: [] };
const prefix = (name) => (IN.has(name) && state.set === 'ombri' ? 'i' : LIB ? 'lu' : 'i');

/* ---------- Categories, from the words in each name ---------- */
const CATS = [
  ['people', 'People', /\b(user|users|contact|baby|person|handshake|accessibility|hand|smile|frown|meh|laugh|angry|annoyed|venetian)/],
  [
    'comms',
    'Messages',
    /\b(mail|message|messages|phone|send|inbox|at|megaphone|bell|reply|forward|voicemail|rss|radio|podcast|speech|quote|share)/,
  ],
  [
    'commerce',
    'Shop and money',
    /\b(shopping|store|credit|wallet|banknote|receipt|tag|tags|gift|dollar|euro|pound|coins|piggy|package|truck|warehouse|barcode|qr|badge|percent|ticket|landmark|bitcoin|handbag|shirt|gem)/,
  ],
  [
    'files',
    'Files',
    /\b(file|files|folder|folders|archive|clipboard|paperclip|book|books|notebook|sticky|scroll|library|newspaper|save|import|download|upload)/,
  ],
  [
    'charts',
    'Charts and data',
    /\b(chart|gauge|trending|activity|database|sigma|kanban|chart-no-axes|pie|presentation|server|hard|cpu|binary|braces|variable)/,
  ],
  [
    'text',
    'Text and layout',
    /\b(layout|panel|panels|columns|rows|grid|align|text|type|heading|bold|italic|underline|list|pilcrow|strikethrough|table|indent|wrap|space|square-split|between|letter|case|baseline|subscript|superscript|remove-formatting|whole|signature)/,
  ],
  [
    'media',
    'Media',
    /\b(image|images|camera|video|film|music|play|pause|mic|volume|headphones|tv|clapperboard|disc|cassette|radio|youtube|aperture|focus|scan|gallery|airplay|cast|shuffle|skip|rewind|fast|repeat|audio)/,
  ],
  [
    'devices',
    'Devices',
    /\b(monitor|laptop|smartphone|tablet|keyboard|mouse|printer|plug|battery|watch|router|usb|bluetooth|wifi|signal|cable|webcam|gamepad|joystick|tv|computer|memory|touchpad|power)/,
  ],
  ['security', 'Security', /\b(lock|shield|key|fingerprint|eye|scan|siren|bug|ban|vault|id|log)/],
  ['time', 'Time and dates', /\b(calendar|clock|timer|hourglass|history|alarm|watch|stopwatch|sunrise|sunset)/],
  [
    'nature',
    'Weather and nature',
    /\b(sun|moon|cloud|clouds|snowflake|flame|flower|sprout|leaf|tree|trees|droplet|droplets|wind|umbrella|zap|rainbow|thermometer|waves|mountain|bird|cat|dog|fish|rabbit|bug|squirrel|turtle|shell|feather|paw|bone|cherry|apple|carrot|citrus|grape|banana|egg|wheat|vegan|tornado|haze|earth|globe|planet|orbit)/,
  ],
  [
    'travel',
    'Places and travel',
    /\b(map|compass|plane|car|bus|train|ship|bike|house|home|building|buildings|hotel|flag|navigation|tent|caravan|fuel|parking|route|signpost|milestone|locate|anchor|sailboat|tram|truck|footprints|school|hospital|church|castle|store|factory|warehouse|landmark|ambulance|rocket)/,
  ],
  [
    'tools',
    'Tools and settings',
    /\b(settings|wrench|hammer|sliders|toggle|filter|search|zoom|pen|pencil|pipette|palette|brush|paintbrush|scissors|code|terminal|git|github|gitlab|webhook|construction|ruler|cog|drill|axe|shovel|pickaxe|bolt|nut|magnet|wand|eraser|highlighter|crop|crosshair|square-pen|blocks|puzzle|component|plug-zap|cable|workflow)/,
  ],
  [
    'arrows',
    'Arrows',
    /\b(arrow|arrows|chevron|chevrons|corner|move|undo|redo|refresh|rotate|repeat|iteration|redo-dot|forward|expand|shrink|maximize|minimize|fold|unfold|split|merge|replace|switch|between-horizontal|log-in|log-out|external)/,
  ],
  [
    'shapes',
    'Shapes and signs',
    /\b(circle|square|triangle|octagon|star|heart|hexagon|diamond|shapes|check|x|plus|minus|info|alert|help|asterisk|hash|equal|divide|slash|dot|cone|cylinder|pentagon|spade|club|ellipsis|badge)/,
  ],
];
const catOf = (name) => (CATS.find(([, , re]) => re.test(name.replace(/-/g, ' '))) || ['other'])[0];
const LABEL = Object.fromEntries([...CATS.map(([k, l]) => [k, l]), ['other', 'Other']]);

/* ---------- State ---------- */
const DEFAULT_STYLE = { size: '24', weight: '1.75', col: 'ink', tile: 'none', view: 'grid' };
const state = {
  set: 'ombri',
  q: '',
  cat: 'all',
  sel: 'house',
  fmt: 'html',
  limit: 240,
  ...DEFAULT_STYLE,
  ...store.get('style', {}),
};
const stars = new Set(store.get('stars', []));
let recent = store.get('recent', []);
const PAGE = 240;

const grid = $('#icGrid');
const bento = grid.closest('.bento');
const tagsOf = (name) =>
  state.set === 'all' && LIB ? LIB.tags[name] || [] : OWN.find((i) => i.name === name)?.tags || LIB?.tags[name] || [];

/* ---------- Search ---------- */
function score(item, q) {
  if (!q) return 1;
  const words = q.split(/\s+/).filter(Boolean);
  let total = 0;
  for (const w of words) {
    if (item.name === w) total += 10;
    else if (item.name.startsWith(w)) total += 6;
    else if (item.name.includes(w)) total += 4;
    else if (item.tags.some((t) => t === w)) total += 3;
    else if (item.tags.some((t) => t.includes(w))) total += 1;
    else return 0; // every word has to match something
  }
  return total;
}
function matches() {
  const q = state.q.trim().toLowerCase();
  return SETS[state.set]
    .map((it) => ({ it, s: score(it, q) }))
    .filter(({ it, s }) => s && (state.cat === 'all' || (state.cat === 'star' ? stars.has(it.name) : catOf(it.name) === state.cat)))
    .sort((a, b) => b.s - a.s || a.it.name.localeCompare(b.it.name))
    .map(({ it }) => it);
}
/** The name with the searched words marked */
function marked(name) {
  const words = state.q
    .trim()
    .toLowerCase()
    .split(/\s+/)
    .filter((w) => w && name.includes(w));
  if (!words.length) return name;
  const re = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|')})`, 'g');
  return html`${name.split(re).map((part, i) => (i % 2 ? html`<mark>${part}</mark>` : part))}`;
}

/* ---------- Drawing ---------- */
const glyph = (name, pre = prefix(name)) => html`<svg aria-hidden="true"><use href="#${pre}-${name}"></use></svg>`;

function drawCats() {
  const pool = SETS[state.set];
  const counts = {};
  pool.forEach((it) => (counts[catOf(it.name)] = (counts[catOf(it.name)] || 0) + 1));
  const chips = [
    ['all', 'All', pool.length],
    ['star', 'Starred', pool.filter((it) => stars.has(it.name)).length],
    ...[...CATS.map(([k]) => k), 'other'].filter((k) => counts[k]).map((k) => [k, LABEL[k], counts[k]]),
  ];
  render(
    $('#icCats'),
    html`${chips.map(
      ([k, label, n]) =>
        html`<button type="button" class="app-chip" data-cat="${k}" aria-pressed="${String(state.cat === k)}">
          ${label}<small>${fmt(n)}</small>
        </button>`,
    )}`,
  );
}

function drawGrid() {
  const list = matches();
  const shown = list.slice(0, state.limit);
  const total = SETS[state.set].length;
  render($('#icCount'), list.length === total ? `${fmt(total)} icons` : `${fmt(list.length)} of ${fmt(total)}`);
  if (!list.length) {
    render(
      grid,
      html`<div class="empty ic-empty">
        <span class="empty-pic" data-scene="search"></span>
        <b>No icon matches “${state.q || LABEL[state.cat] || 'Starred'}”</b>
        <p>
          ${
            state.set === 'ombri'
              ? `Try other words, or look in all ${fmt(LUCIDE)} Lucide icons.`
              : state.cat === 'star'
                ? 'Star an icon in its panel to keep it here.'
                : 'Try other words, or clear the category.'
          }
        </p>
        <div class="cp-row">
          ${state.set === 'ombri' ? html`<button type="button" class="btn btn-accent btn-sm" data-go-all>Search all of Lucide</button>` : ''}
          <button type="button" class="btn btn-neutral btn-sm" data-clear>Clear search</button>
        </div>
      </div>`,
    );
    shapes.apply(grid);
  } else {
    render(
      grid,
      html`${shown.map(
        (it) =>
          html`<button
            type="button"
            class="ic-t${stars.has(it.name) ? ' is-star' : ''}"
            data-name="${it.name}"
            aria-current="${String(state.sel === it.name)}"
            aria-label="${it.name}${stars.has(it.name) ? ', starred' : ''}"
          >
            <span class="ic-g" ${state.tile === 'shape' ? raw(' data-shape="cookie"') : ''}>${glyph(it.name)}</span>
            <span class="ic-n">${marked(it.name)}</span>
            <span class="ic-k">${it.tags.join(', ')}</span>
          </button>`,
      )}`,
    );
    if (state.tile === 'shape') shapes.apply(grid);
  }
  const more = list.length - shown.length;
  $('#icMoreWrap').hidden = more <= 0;
  if (more > 0) render($('#icMore'), `Show ${fmt(Math.min(more, PAGE))} more of ${fmt(more)}`);
}

function applyStyle() {
  grid.style.setProperty('--ic-size', `${state.size}px`);
  bento.style.setProperty('--ico-sw', state.weight);
  grid.dataset.col = state.col;
  grid.dataset.tile = state.tile;
  grid.dataset.view = state.view;
  $('#icPv').dataset.col = state.col;
  $$('.view-sw button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === state.view)));
  $(`#icSize input[value="${state.size}"]`).checked = true;
  $(`#icCol input[value="${state.col}"]`).checked = true;
  $(`#icTile input[value="${state.tile}"]`).checked = true;
  const w = $('#icW');
  w.value = state.weight;
  $('#icWOut').value = Number(state.weight).toFixed(2);
  store.set('style', { size: state.size, weight: state.weight, col: state.col, tile: state.tile, view: state.view });
}

/* ---------- Detail panel ---------- */
function svgText(name) {
  const sym =
    document.getElementById(`${prefix(name)}-${name}`) || document.getElementById(`i-${name}`) || document.getElementById(`lu-${name}`);
  const inner = sym ? sym.querySelector('g').innerHTML.replace(/\s*xmlns="[^"]*"/g, '') : '';
  return `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${state.weight}" stroke-linecap="round" stroke-linejoin="round">${inner}</svg>`;
}
function codeFor(name) {
  if (state.fmt === 'js')
    return `// in a page script, with Ombri's shared script loaded\nconst { icon } = window.Ombri.dom;\nicon('${name}');      // 16px, class "ico-sm"\nicon('${name}', ''); // 20px, class "ico"`;
  if (state.fmt === 'svg')
    return svgText(name)
      .replace(/></g, '>\n  <')
      .replace(/\n {2}<\/svg>/, '\n</svg>');
  return `<svg class="ico" aria-hidden="true"><use href="#i-${name}"/></svg>`;
}
function nearOf(name) {
  const head = name.split('-')[0];
  const mine = new Set(tagsOf(name));
  return SETS[state.set]
    .filter((it) => it.name !== name)
    .map((it) => ({ it, s: (it.name.split('-')[0] === head ? 3 : 0) + it.tags.filter((t) => mine.has(t)).length }))
    .filter((x) => x.s >= 2)
    .sort((a, b) => b.s - a.s)
    .slice(0, 12)
    .map((x) => x.it.name);
}
function drawDetail() {
  const name = state.sel;
  const pre = prefix(name);
  render($('#icPv'), glyph(name, pre));
  render($('#icName'), name);
  render(
    $('#icIn'),
    IN.has(name)
      ? 'In Ombri’s sprite, ready to use on any page.'
      : 'Not in the sprite yet. The build adds it the first time a page uses it.',
  );
  const star = $('#icStar');
  star.setAttribute('aria-pressed', String(stars.has(name)));
  star.setAttribute('aria-label', stars.has(name) ? 'Remove the star' : 'Star this icon');
  render(
    $('#icSizes'),
    html`${[16, 20, 24, 32, 48].map(
      (s) =>
        html`<figure>
          <svg width="${s}" height="${s}"><use href="#${pre}-${name}"></use></svg>
          <figcaption>${s}</figcaption>
        </figure>`,
    )}`,
  );
  const tags = tagsOf(name);
  render(
    $('#icTags'),
    tags.length
      ? html`${tags.map((t) => html`<button type="button" class="app-chip" data-tag="${t}">${t}</button>`)}`
      : html`<p>No search words for this one.</p>`,
  );
  render($('#icCode code'), codeFor(name));
  const near = nearOf(name);
  render(
    $('#icNear'),
    near.length
      ? html`${near.map((n) => html`<button type="button" data-name="${n}" aria-label="${n}" data-bs-toggle="tooltip" data-bs-title="${n}">${glyph(n)}</button>`)}`
      : html`<p class="ic-in">Nothing close in this set.</p>`,
  );
  initTips($('#icNear'));
}
function pick(name, open = false) {
  state.sel = name;
  $$('.ic-t', grid).forEach((t) => t.setAttribute('aria-current', String(t.dataset.name === name)));
  drawDetail();
  if (open && window.matchMedia('(width < 1200px)').matches) window.bootstrap.Offcanvas.getOrCreateInstance($('#icSide')).show();
}

/* ---------- Shelves ---------- */
function drawShelves() {
  const chip = (n) => html`<button type="button" data-name="${n}">${glyph(n, IN.has(n) ? 'i' : 'lu')}${n}</button>`;
  const known = (n) => IN.has(n) || LIB;
  const st = [...stars].filter(known);
  render($('#icStars'), st.length ? html`${st.map(chip)}` : html`<p>No starred icons yet. Use the star in an icon’s panel.</p>`);
  $('#icStarCopy').disabled = !stars.size;
  const rc = recent.filter(known);
  render($('#icRecent'), rc.length ? html`${rc.map(chip)}` : html`<p>Nothing copied yet.</p>`);
  $('#icRecentClear').disabled = !recent.length;
}

async function copy(text, say) {
  try {
    await navigator.clipboard.writeText(text);
    toast(say);
  } catch {
    toast('Copying was blocked by the browser. Select the code and copy it by hand.');
  }
}
function remember(name) {
  recent = [name, ...recent.filter((n) => n !== name)].slice(0, 12);
  store.set('recent', recent);
  drawShelves();
}

/* ---------- The full Lucide library, on demand ---------- */
let loading = null;
function loadLibrary() {
  if (LIB) return Promise.resolve();
  if (loading) return loading;
  render($('#icSetNote'), `Loading all ${fmt(LUCIDE)} Lucide icons…`);
  loading = new Promise((resolve, reject) => {
    const s = document.createElement('script');
    s.src = 'js/icons-library.min.js';
    s.onload = () => {
      const lib = window.OmbriIconLibrary;
      const sprite = new DOMParser().parseFromString(lib.sprite, 'image/svg+xml').documentElement;
      document.body.insertBefore(document.importNode(sprite, true), document.body.firstChild);
      LIB = lib;
      SETS.all = lib.names.map((name) => ({ name, tags: lib.tags[name] || [] }));
      render($('#icAllN'), fmt(SETS.all.length));
      resolve();
    };
    s.onerror = () => {
      loading = null;
      reject(new Error('library'));
    };
    document.body.append(s);
  });
  return loading;
}

/* ---------- Wiring ---------- */
function refresh(resetLimit = true) {
  if (resetLimit) state.limit = PAGE;
  drawCats();
  drawGrid();
}
function setNote() {
  render(
    $('#icSetNote'),
    state.set === 'ombri'
      ? `${fmt(OWN.length)} icons ship in js/icons.min.js. The build adds any other Lucide icon a page names.`
      : 'Every Lucide icon. Ones not in Ombri yet are added by the build when a page uses them.',
  );
}
render($('#icSetN'), fmt(OWN.length));
render($('#icAllN'), fmt(LUCIDE));

const moveInd = C.tabs($('#icSet'), async (r) => {
  if (r === 'all') {
    try {
      await loadLibrary();
    } catch {
      render($('#icSetNote'), 'The full library could not load. Check that js/icons-library.min.js is next to this page.');
      return;
    }
  }
  state.set = r;
  state.cat = 'all';
  setNote();
  refresh();
  drawShelves();
});
window.addEventListener('resize', moveInd);

let typing = 0;
$('#icQ').addEventListener('input', (e) => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    state.q = e.target.value;
    refresh();
  }, 120);
});

$('#icCats').addEventListener('click', (e) => {
  const b = e.target.closest('[data-cat]');
  if (!b) return;
  state.cat = b.dataset.cat;
  refresh();
});

grid.addEventListener('click', (e) => {
  const t = e.target.closest('.ic-t');
  if (t) return pick(t.dataset.name, true);
  if (e.target.closest('[data-clear]')) {
    $('#icQ').value = '';
    state.q = '';
    state.cat = 'all';
    refresh();
  }
  if (e.target.closest('[data-go-all]')) $('#icSet button[data-r="all"]').click();
});

// arrow keys move between tiles, row by row
grid.addEventListener('keydown', (e) => {
  const t = e.target.closest('.ic-t');
  if (!t || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home', 'End'].includes(e.key)) return;
  const tiles = $$('.ic-t', grid);
  const i = tiles.indexOf(t);
  const cols = state.view === 'list' ? 1 : Math.max(1, Math.round(grid.clientWidth / t.offsetWidth));
  const rtl = document.documentElement.dir === 'rtl';
  const step = { ArrowRight: rtl ? -1 : 1, ArrowLeft: rtl ? 1 : -1, ArrowDown: cols, ArrowUp: -cols }[e.key];
  const to = e.key === 'Home' ? 0 : e.key === 'End' ? tiles.length - 1 : Math.min(tiles.length - 1, Math.max(0, i + step));
  e.preventDefault();
  tiles[to].focus();
});

$('#icMore').addEventListener('click', () => {
  const first = state.limit;
  state.limit += PAGE;
  drawGrid();
  $$('.ic-t', grid)[first]?.focus();
});

$$('.view-sw button').forEach((b) =>
  b.addEventListener('click', () => {
    state.view = b.dataset.view;
    applyStyle();
  }),
);
$('#icSize').addEventListener('change', (e) => {
  state.size = e.target.value;
  applyStyle();
  if (state.tile === 'shape') shapes.apply(grid);
});
$('#icW').addEventListener('input', (e) => {
  state.weight = e.target.value;
  applyStyle();
});
$('#icW').addEventListener('change', () => drawDetail());
$('#icCol').addEventListener('change', (e) => {
  state.col = e.target.value;
  applyStyle();
});
$('#icTile').addEventListener('change', (e) => {
  state.tile = e.target.value;
  applyStyle();
  drawGrid();
});
$('#icReset').addEventListener('click', () => {
  Object.assign(state, DEFAULT_STYLE);
  applyStyle();
  drawGrid();
  toast('Icon style back to the defaults');
});

$('#icFmt').addEventListener('change', (e) => {
  state.fmt = e.target.value;
  render($('#icCode code'), codeFor(state.sel));
});
$('#icCopy').addEventListener('click', () => {
  copy(codeFor(state.sel), `Code for ${state.sel} copied`);
  remember(state.sel);
});
$('#icCopyName').addEventListener('click', () => copy(state.sel, `“${state.sel}” copied`));
$('#icSave').addEventListener('click', () => {
  const url = URL.createObjectURL(new Blob([`${svgText(state.sel)}\n`], { type: 'image/svg+xml' }));
  const a = Object.assign(document.createElement('a'), { href: url, download: `${state.sel}.svg` });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast(`${state.sel}.svg saved`);
});
$('#icStar').addEventListener('click', () => {
  const name = state.sel;
  const on = !stars.has(name);
  if (on) stars.add(name);
  else stars.delete(name);
  store.set('stars', [...stars]);
  drawDetail();
  drawCats();
  $$(`.ic-t[data-name="${name}"]`, grid).forEach((t) => t.classList.toggle('is-star', on));
  drawShelves();
  toast(on ? `${name} starred` : `Star taken off ${name}`, {
    undo: () => {
      if (on) stars.delete(name);
      else stars.add(name);
      store.set('stars', [...stars]);
      drawDetail();
      refresh(false);
      drawShelves();
    },
  });
});
$('#icTags').addEventListener('click', (e) => {
  const b = e.target.closest('[data-tag]');
  if (!b) return;
  $('#icQ').value = b.dataset.tag;
  state.q = b.dataset.tag;
  state.cat = 'all';
  refresh();
  $('#icQ').scrollIntoView({ block: 'center', behavior: 'smooth' });
});
$('#icNear').addEventListener('click', (e) => {
  const b = e.target.closest('[data-name]');
  if (b) pick(b.dataset.name);
});
['#icStars', '#icRecent'].forEach((sel) =>
  $(sel).addEventListener('click', (e) => {
    const b = e.target.closest('[data-name]');
    if (!b) return;
    pick(b.dataset.name, true);
    if (window.matchMedia('(width >= 1200px)').matches) $('#icSide').scrollIntoView({ block: 'nearest', behavior: 'smooth' });
  }),
);
$('#icStarCopy').addEventListener('click', () =>
  copy([...stars].join('\n'), `${stars.size === 1 ? '1 name' : `${stars.size} names`} copied`),
);
$('#icRecentClear').addEventListener('click', () => {
  const before = recent;
  recent = [];
  store.set('recent', recent);
  drawShelves();
  toast('Recently copied cleared', {
    undo: () => {
      recent = before;
      store.set('recent', recent);
      drawShelves();
    },
  });
});

// "/" jumps to the search box, as in the rest of Ombri's lists
document.addEventListener('keydown', (e) => {
  if (e.key !== '/' || e.target.closest('input, textarea, select, [contenteditable]')) return;
  e.preventDefault();
  $('#icQ').focus();
});

applyStyle();
setNote();
refresh();
drawDetail();
drawShelves();
