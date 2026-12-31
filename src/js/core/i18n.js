/**
 * Interface language, exposed as Ombri.i18n.
 *
 * Words live in src/i18n/<code>.json, one flat map of key to text per language. English is built into
 * js/ombri.min.js; the build writes every other language to js/i18n/<code>.min.js, which is loaded the
 * first time that language is chosen (from the same folder as ombri.min.js, so it works from disk too).
 *
 *   <span data-i18n="top.search">Search or jump to…</span>          the element's text
 *   <button data-i18n-attr="aria-label:top.menu;data-tip:top.menuTip">  attributes, as attr:key pairs
 *
 * The text in the markup is the English, so a page reads right before any script runs. Choosing a language
 * (Ombri.i18n.use('ar'), the language menu in the top bar, or Ombri.settings.set('lang', 'ar') from any tab)
 * loads its words, writes them into every [data-i18n] and [data-i18n-attr] element, sets the page's lang and,
 * when the language reads the other way, its direction; then it fires "ombri:lang" on document with
 * { lang, dir }, so scripts that drew text themselves can draw it again.
 *
 *   t(key, vars)    one string, with {name} filled in from vars; English when the language lacks the key,
 *                   and the key itself when English lacks it too. When vars.n is 1, "<key>.one" is used
 *                   if there is one ("{n} rows" and "{n} row")
 *   num(n)          a number with the language's separators
 *   add(code, words), apply(scope), lang(), languages(), use(code) -> Promise
 *
 * A key missing from English is a mistake: the build checks every data-i18n key in the pages against
 * en.json and stops on one it can't find.
 */
import EN from '../../i18n/en.json';

/** The interface languages: code, own name and writing direction */
export const LANGUAGES = [
  { code: 'en', name: 'English', dir: 'ltr' },
  { code: 'es', name: 'Español', dir: 'ltr' },
  { code: 'fr', name: 'Français', dir: 'ltr' },
  { code: 'de', name: 'Deutsch', dir: 'ltr' },
  { code: 'ar', name: 'العربية', dir: 'rtl' },
  { code: 'bn', name: 'বাংলা', dir: 'ltr' },
];

const dicts = { en: { ...EN } };
const loading = {};
// where ombri.min.js came from: the language files sit beside it, in js/i18n/
const BASE = (document.currentScript && document.currentScript.src) || '';
const root = document.documentElement;
let current = 'en';

export const lang = () => current;
export const languages = () => LANGUAGES.map((l) => ({ ...l }));

export function t(key, vars) {
  // a count of one may have its own wording, under the same key with ".one" on the end
  const one = vars && 'n' in vars && Number(vars.n) === 1 ? `${key}.one` : null;
  const words = dicts[current] || {};
  // the language's own words first (its one-form, then its plain form), then English's
  let s = (one && words[one]) ?? words[key] ?? (one && EN[one]) ?? EN[key] ?? key;
  if (vars) s = s.replace(/\{(\w+)\}/g, (m, k) => (k in vars ? String(vars[k]) : m));
  return s;
}

/** A number written the language's way (its separators), always with the digits 0 to 9 so figures line up. */
export const num = (n, opts) => Number(n).toLocaleString(`${current}-u-nu-latn`, opts);

export function add(code, words) {
  dicts[code] = { ...(dicts[code] || {}), ...words };
}

/** Write the current language into [data-i18n] text and [data-i18n-attr] attributes inside scope. */
export function apply(scope = document) {
  const els = [];
  if (scope.nodeType === 1 && (scope.hasAttribute('data-i18n') || scope.hasAttribute('data-i18n-attr'))) els.push(scope);
  els.push(...scope.querySelectorAll('[data-i18n], [data-i18n-attr]'));
  for (const el of els) {
    const key = el.getAttribute('data-i18n');
    if (key) el.textContent = t(key);
    const attrs = el.getAttribute('data-i18n-attr');
    if (attrs)
      for (const pair of attrs.split(';')) {
        const [name, k] = pair.split(':').map((x) => x.trim());
        if (name && k) el.setAttribute(name, t(k));
      }
  }
}

// the language files set window.OmbriWords[code] (and call add when this script is already running)
const early = (code) => window.OmbriWords && window.OmbriWords[code];

function load(code) {
  if (dicts[code] || code === 'en') return Promise.resolve();
  if (early(code)) {
    add(code, early(code));
    return Promise.resolve();
  }
  if (!loading[code])
    loading[code] = new Promise((resolve, reject) => {
      // the settings script may already have asked for this file at the top of the page
      const asked = document.querySelector(`script[data-ombri-lang="${code}"]:not([data-failed])`);
      const s = asked || document.createElement('script');
      s.addEventListener('load', () => {
        if (early(code)) add(code, early(code));
        resolve();
      });
      s.addEventListener('error', () => {
        delete loading[code];
        reject(new Error(`Ombri: no words for "${code}"`));
      });
      if (!asked) {
        s.src = new URL(`i18n/${code}.min.js`, BASE || location.href).href;
        s.setAttribute('data-ombri-lang', code);
        document.head.append(s);
      }
    });
  return loading[code];
}

async function show(code) {
  const known = LANGUAGES.find((l) => l.code === code) ? code : 'en';
  try {
    await load(known);
  } catch (err) {
    console.warn(err.message);
    return;
  }
  current = known;
  apply(document);
  document.dispatchEvent(new CustomEvent('ombri:lang', { detail: { lang: current, dir: root.dir === 'rtl' ? 'rtl' : 'ltr' } }));
}

/**
 * Choose a language: saves it, turns the page the language's way round, and shows its words.
 * The direction setting stays the user's to change afterwards.
 */
export function use(code, settings = window.Ombri && window.Ombri.settings) {
  const l = LANGUAGES.find((x) => x.code === code);
  if (!l) return Promise.reject(new Error(`Ombri: no language "${code}"`));
  if (settings) settings.set({ lang: l.code, dir: l.dir });
  return show(l.code);
}

/** Follow the saved language, now and whenever it changes (in this tab or another). */
export function initI18n({ settings }) {
  // pages that hold one language only (the docs, marked data-lang-fixed) stay as written
  if (!settings || root.hasAttribute('data-lang-fixed')) return;
  const start = settings.get('lang');
  if (start && start !== 'en') show(start);
  settings.subscribe((s, changed) => {
    if (changed.includes('lang') && s.lang !== current) show(s.lang);
  });
}
