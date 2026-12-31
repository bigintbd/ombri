/*!
 * Ombri settings core.
 * Load it in <head> as a plain blocking script, before the stylesheets:
 *   <script src="ombri-settings.js"></script>
 * It reads the saved settings, cleans them against the schema and writes them onto <html>
 * before the first paint, so a reload never flashes the default theme.
 *
 * Public API (window.Ombri.settings):
 *   get()               -> copy of every setting      get('seed') -> one value
 *   set('seed', 240)    -> change one setting         set({ density: 'compact', radius: 'round' })
 *   reset()             -> back to the defaults
 *   toggleScheme()      -> Dark <-> the chosen light scheme (the header moon button)
 *   resolved()          -> { scheme, motion } after "system" values are worked out
 *   export()            -> JSON text of the current settings
 *   import(text)        -> apply settings from JSON text; returns { applied, ignored }; throws on bad input
 *   subscribe(fn)       -> fn(settings, changedKeys, source) on every change; returns an unsubscribe function
 *   fixed               -> the settings this page keeps whatever is saved (from <html data-fixed='{"layout": …}'>,
 *                          for the layout demo pages); they are applied but never saved, and set() still saves the rest
 *   schema, defaults(), version, key
 * Every change also fires `ombri:settings` on document, with detail { settings, changed, source }.
 * source is 'api' (this tab), 'storage' (another tab), 'system' (OS light/dark or motion) or 'init'.
 */
(function (w, d) {
  'use strict';
  const KEY = 'ombri.settings';
  const VERSION = 1;
  const root = d.documentElement;

  // Each setting: allowed values (or a number range) and its default.
  const SCHEMA = {
    scheme: { values: ['slate', 'white', 'warm', 'crimson', 'dark', 'system'], def: 'slate' }, // colour scheme; system follows the OS
    light: { values: ['slate', 'white', 'warm', 'crimson'], def: 'slate' }, // light scheme used by system and by the moon button
    shade: {
      values: ['navy', 'deep', 'ink', 'charcoal', 'graphite', 'black', 'tinted'],
      def: 'ink',
    }, // Slate's dark sidebar
    seed: { min: 0, max: 359, def: 165 }, // seed hue (OKLCH degrees) that themes every accent
    layout: { values: ['vertical', 'horizontal', 'detached'], def: 'vertical' }, // sidebar, top navigation, or floating panels
    sidebar: { values: ['full', 'rail', 'hover'], def: 'full' }, // full, icon rail, or rail that opens on hover
    nav: { values: ['solid', 'glass'], def: 'solid' }, // navigation surface
    width: { values: ['fluid', 'boxed'], def: 'fluid' }, // content up to 1680px, or a 1280px column
    header: { values: ['static', 'sticky'], def: 'static' }, // top bar scrolls away or stays on top
    density: { values: ['compact', 'default', 'comfortable'], def: 'default' },
    text: { values: ['small', 'default', 'large'], def: 'default' },
    radius: { values: ['sharp', 'default', 'round'], def: 'default' },
    cards: { values: ['flat', 'outlined', 'raised'], def: 'flat' },
    figures: { values: ['mono', 'sans'], def: 'mono' }, // numbers in Geist Mono or in the text face
    motion: { values: ['system', 'full', 'reduced'], def: 'system' },
    dir: { values: ['ltr', 'rtl'], def: 'ltr' },
    lang: { values: ['en', 'es', 'fr', 'de', 'ar', 'bn'], def: 'en' }, // interface language (core/i18n.js); ar reads right to left
  };
  const KEYS = Object.keys(SCHEMA);

  // Older storage formats, keyed by the version they upgrade from.
  const MIGRATIONS = {};

  function defaults() {
    const o = {};
    KEYS.forEach(function (k) {
      o[k] = SCHEMA[k].def;
    });
    return o;
  }

  function clean(k, v) {
    const s = SCHEMA[k];
    if (!s) return undefined;
    if (s.values) return s.values.indexOf(v) >= 0 ? v : undefined;
    let n = typeof v === 'string' && /^\s*-?\d+(\.\d+)?\s*$/.test(v) ? Number(v) : v;
    if (typeof n !== 'number' || !isFinite(n)) return undefined;
    n = Math.round(n);
    return n < s.min || n > s.max ? ((n % 360) + 360) % 360 : n;
  }

  // Keep every valid value from `src` on top of `base`; drop the rest.
  function normalize(src, base) {
    const out = base ? copy(base) : defaults(),
      ignored = [];
    if (src && typeof src === 'object') {
      Object.keys(src).forEach(function (k) {
        const v = clean(k, src[k]);
        if (v === undefined) ignored.push(k);
        else out[k] = v;
      });
    }
    if (SCHEMA.light.values.indexOf(out.scheme) > -1) out.light = out.scheme; // the moon button returns to the scheme in use
    return { settings: out, ignored: ignored };
  }

  function copy(o) {
    const c = {};
    for (const k in o) c[k] = o[k];
    return c;
  }

  const store = (function () {
    try {
      const t = '__ombri';
      w.localStorage.setItem(t, t);
      w.localStorage.removeItem(t);
      return w.localStorage;
    } catch {
      return null;
    }
  })();

  // Settings from before the schema existed (concept pages), read once and then removed.
  function legacy() {
    if (!store) return null;
    const o = {};
    let found = false;
    const map = {
      'ombri-scheme': 'scheme',
      'ombri-scheme-light': 'light',
      'ombri-unified-seed': 'seed',
      'ombri-unified-nav': 'nav',
    };
    Object.keys(map).forEach(function (old) {
      const v = store.getItem(old);
      if (v !== null) {
        o[map[old]] = v;
        found = true;
      }
    });
    return found ? o : null;
  }
  function dropLegacy() {
    if (store)
      ['ombri-scheme', 'ombri-scheme-light', 'ombri-unified-seed', 'ombri-unified-nav'].forEach(function (k) {
        store.removeItem(k);
      });
  }

  function read() {
    if (!store) return defaults();
    const raw = store.getItem(KEY);
    if (raw === null) {
      const old = legacy();
      if (old) {
        const m = normalize(old).settings;
        write(m);
        dropLegacy();
        return m;
      }
      return defaults();
    }
    try {
      const data = JSON.parse(raw);
      let v = data && typeof data.version === 'number' ? data.version : 0;
      let s = data && data.settings;
      while (MIGRATIONS[v] && v < VERSION) {
        s = MIGRATIONS[v](s);
        v++;
      }
      return normalize(s).settings; // a newer or damaged file keeps whatever still validates
    } catch {
      return defaults();
    }
  }

  function write(s) {
    if (!store) return false;
    try {
      store.setItem(
        KEY,
        JSON.stringify({
          version: VERSION,
          settings: s,
          saved: new Date().toISOString(),
        }),
      );
      return true;
    } catch {
      return false;
    }
  }

  const mqDark = w.matchMedia ? w.matchMedia('(prefers-color-scheme: dark)') : null;
  const mqStill = w.matchMedia ? w.matchMedia('(prefers-reduced-motion: reduce)') : null;

  function resolve(s) {
    const scheme = s.scheme === 'system' ? (mqDark && mqDark.matches ? 'dark' : s.light) : s.scheme;
    const motion = s.motion === 'system' ? (mqStill && mqStill.matches ? 'reduced' : 'full') : s.motion;
    return { scheme: scheme, motion: motion };
  }

  // A page can fix some settings for itself (the layout demo pages do): applied on top, never saved.
  const FIXED = (function () {
    try {
      return normalize(JSON.parse(root.getAttribute('data-fixed') || '{}'), {}).settings;
    } catch {
      return {};
    }
  })();

  // Write an attribute only when its value changes: setting dir or lang, even to the value it already has,
  // restyles every element on the page (the :dir() and :lang() rules), which made each setting change slow
  function attr(name, value) {
    if (value === null) {
      if (root.hasAttribute(name)) root.removeAttribute(name);
    } else if (root.getAttribute(name) !== value) root.setAttribute(name, value);
  }

  function apply(saved) {
    const s = copy(saved);
    Object.keys(FIXED).forEach(function (k) {
      s[k] = FIXED[k];
    });
    const r = resolve(s);
    attr('data-scheme', r.scheme);
    attr('data-scheme-pref', s.scheme);
    // the light scheme the page returns to; dark mode keeps Crimson's accents when Crimson is that scheme
    attr('data-light', s.light);
    attr('data-shade', s.shade);
    attr('data-bs-theme', r.scheme === 'dark' ? 'dark' : 'light');
    if (root.style.getPropertyValue('--h') !== String(s.seed)) root.style.setProperty('--h', String(s.seed));
    attr('data-nav', s.nav === 'glass' ? 'glass' : null);
    attr('data-layout', s.layout);
    attr('data-sb', s.sidebar === 'rail' ? 'collapsed' : s.sidebar === 'hover' ? 'hover' : '');
    attr('data-width', s.width);
    attr('data-header', s.header);
    attr('data-density', s.density);
    attr('data-text', s.text);
    attr('data-radius', s.radius);
    attr('data-cards', s.cards);
    attr('data-figures', s.figures);
    attr('data-motion', r.motion);
    attr('dir', s.dir);
    // pages that hold one language only (the docs) keep their own lang attribute
    if (!root.hasAttribute('data-lang-fixed')) attr('lang', s.lang);
  }

  let state = read();
  const listeners = [];
  apply(state);
  // a saved language other than English: start fetching its words now (js/i18n/<code>.min.js, beside this
  // script), so they are usually in before the page draws its menus; core/i18n.js picks them up
  if (state.lang !== 'en' && !root.hasAttribute('data-lang-fixed') && d.currentScript && d.currentScript.src) {
    const words = d.createElement('script');
    words.src = new URL('i18n/' + state.lang + '.min.js', d.currentScript.src).href;
    words.setAttribute('data-ombri-lang', state.lang);
    words.onerror = function () {
      words.setAttribute('data-failed', '');
    };
    d.head.appendChild(words);
  }

  function diff(a, b) {
    return KEYS.filter(function (k) {
      return a[k] !== b[k];
    });
  }

  function emit(changed, source) {
    const snap = copy(state);
    listeners.slice().forEach(function (fn) {
      try {
        fn(snap, changed, source);
      } catch (e) {
        setTimeout(function () {
          throw e; // report a listener's error without stopping the others
        });
      }
    });
    try {
      d.dispatchEvent(
        new CustomEvent('ombri:settings', {
          detail: { settings: snap, changed: changed, source: source },
        }),
      );
    } catch {
      /* the event is a convenience; settings still applied */
    }
  }

  // Settings that change colours, sizes or shapes switch at once: while they apply, <html> carries
  // data-switching and CSS turns every transition off (base/_motion.scss), so thousands of elements
  // do not each start a colour fade. The sidebar and navigation keep their own animation.
  const ANIMATED = ['sidebar', 'nav'];
  let switchingFrame = 0;

  function instant() {
    root.setAttribute('data-switching', '');
    w.cancelAnimationFrame(switchingFrame);
    switchingFrame = w.requestAnimationFrame(function () {
      switchingFrame = w.requestAnimationFrame(function () {
        root.removeAttribute('data-switching');
      });
    });
  }

  function commit(next, source) {
    const changed = diff(state, next);
    if (!changed.length) return changed;
    state = next;
    if (
      changed.some(function (k) {
        return ANIMATED.indexOf(k) < 0;
      })
    )
      instant();
    apply(state);
    emit(changed, source);
    if (source !== 'storage') write(state);
    return changed;
  }

  const api = {
    version: VERSION,
    key: KEY,
    schema: SCHEMA,
    defaults: defaults,
    persistent: !!store,
    fixed: FIXED,
    get: function (k) {
      return k ? state[k] : copy(state);
    },
    set: function (k, v) {
      const patch = typeof k === 'object' && k ? copy(k) : {};
      if (typeof k === 'string') patch[k] = v;
      if (SCHEMA.light.values.indexOf(patch.scheme) > -1) patch.light = patch.scheme;
      return commit(normalize(patch, state).settings, 'api');
    },
    reset: function () {
      return commit(defaults(), 'api');
    },
    toggleScheme: function () {
      return api.set('scheme', resolve(state).scheme === 'dark' ? state.light : 'dark');
    },
    resolved: function () {
      return resolve(state);
    },
    export: function () {
      return JSON.stringify(
        {
          app: 'ombri',
          kind: 'settings',
          version: VERSION,
          settings: copy(state),
        },
        null,
        2,
      );
    },
    import: function (text) {
      const data = typeof text === 'string' ? JSON.parse(text) : text; // throws SyntaxError on broken JSON
      if (!data || typeof data !== 'object') throw new Error('This file has no settings in it.');
      const src = data.settings && typeof data.settings === 'object' ? data.settings : data;
      const known = Object.keys(src).filter(function (k) {
        return SCHEMA[k];
      });
      if (!known.length) throw new Error('This file has no Ombri settings in it.');
      const res = normalize(src, defaults());
      commit(res.settings, 'api');
      return {
        applied:
          known.length -
          res.ignored.filter(function (k) {
            return SCHEMA[k];
          }).length,
        ignored: res.ignored,
      };
    },
    subscribe: function (fn) {
      listeners.push(fn);
      return function () {
        const i = listeners.indexOf(fn);
        if (i >= 0) listeners.splice(i, 1);
      };
    },
  };

  // Another tab saved: take its settings.
  w.addEventListener('storage', function (e) {
    if (e.key !== KEY && e.key !== null) return;
    commit(read(), 'storage');
  });
  // The OS switched light/dark or motion: only matters while a setting follows the system.
  function sys() {
    apply(state);
    emit(['system'], 'system');
  }
  if (mqDark)
    mqDark.addEventListener
      ? mqDark.addEventListener('change', function () {
          if (state.scheme === 'system') sys();
        })
      : mqDark.addListener(function () {
          if (state.scheme === 'system') sys();
        });
  if (mqStill)
    mqStill.addEventListener
      ? mqStill.addEventListener('change', function () {
          if (state.motion === 'system') sys();
        })
      : mqStill.addListener(function () {
          if (state.motion === 'system') sys();
        });

  // The sidebar menu's scroll position, kept for the tab as each page goes (layout/sidebar.js), is put back as
  // soon as the menu has been read, while the page is still loading: the shared script runs at the end of the
  // page, and a browser may draw a first frame before it, with the menu at its top. layout/sidebar.js sets it
  // again and brings the page's own item into sight.
  let navKept = null;
  try {
    navKept = sessionStorage.getItem('ombri.navScroll');
  } catch {
    // storage turned off: the menu starts at the top
  }
  if (navKept !== null && w.MutationObserver) {
    const navWatch = new MutationObserver(function () {
      const nav = d.querySelector('.side .nav-scroll');
      if (!nav || !d.getElementById('main')) return; // the menu is whole once the page's main part begins
      navWatch.disconnect();
      nav.scrollTop = Number(navKept) || 0;
    });
    navWatch.observe(d.documentElement, { childList: true, subtree: true });
    d.addEventListener('DOMContentLoaded', function () {
      navWatch.disconnect();
    });
  }

  w.Ombri = w.Ombri || {};
  w.Ombri.settings = api;
})(window, document);
