/*!
 * Ombri admin template, shared script (built to js/ombri.min.js).
 * Every page loads it after the page markup; page scripts (js/pages/*.min.js) load after it
 * and use the API below. ombri-settings.js runs earlier, in <head>, so settings apply before paint.
 *
 * window.Ombri:
 *   settings   the settings API (from ombri-settings.js)
 *   customizer { open, close, element }
 *   command    { open, close, register(items) }   (null on the blank layout, which has no sidebar)
 *   toast(message, { undo, ms })
 *   i18n       { t, use, add, apply, lang, languages }   the interface language (core/i18n.js)
 *   charts     { area, bars, ring, wave, countUp, tabs, smooth, figure }   (the hero and first-row charts)
 *   viz, stats, table       charts, stat cards and data tables come from the data add-on, js/ombri-data.min.js
 *                           (src/js/ombri-data.js), which the build adds only to the pages that use them
 *   dateRange(host, opts)   date-range picker with presets and a two-month calendar
 *   states     { loading, empty }
 *   data       { rng, series, pick, days, label }   seeded sample-data helpers
 *   dom        { $, $$, html, svg, raw, render, icon, fmt, initials, tone, esc, reducedMotion, layoutMoving, onResize }
 *   shapes     { apply, path, data }
 *   faces      { face(seed), apply(scope) }   illustrated people for avatars (.av with initials; .av-initials keeps letters)
 *   scenes     { scene(name), apply(scope) }  scene drawings for error, empty and coming-soon moments ([data-scene])
 *   initTips(scope)         switch on Bootstrap tooltips and popovers inside scope
 *   lightbox(el)            open the picture viewer on an item (components/lightbox.js)
 *   tour(name)              start a guided tour (components/tour.js)
 *   crop(el)                the cropper on an element: { area, toBlob, setImage } (components/cropper.js)
 *   autosave(form, opts)    keep a form's draft in the browser: { save, clear, restore, discard, draft }
 *                           (components/autosave.js)
 *   enhance(scope)          switch on the field helpers (fields, tags, searchable selects, tips, players, sliders) in markup a page adds
 *                           later; call it once for each new piece, never on markup that was there at load
 *
 * Data attributes that work on every page: see components/forms.js (validation, password, one-time code,
 * send again), fields.js (character count, range read-out, stepper, two-handle range, drop area), tags.js,
 * combo.js (searchable select), wizard.js (step-by-step form), actions.js (go back, reload, copy), sortable.js
 * (drag into order), tree.js (tree view), cards.js (card actions), context.js (right-click menus), repeater.js
 * (repeating groups of fields), signature.js (signature field), lightbox.js (picture viewer), tabs.js (tabs
 * that close and open), tour.js (guided tour), cropper.js (image cropper), autosave.js (form drafts), player.js
 * (video player), slider.js (a row of cards that scrolls, with arrows and dots) and imgload.js (a shimmer
 * until a picture arrives).
 *
 * window.bootstrap is Bootstrap's own API: Collapse, Dropdown, Tooltip and Popover from here, and Modal, Offcanvas,
 * Tab, Toast, Alert, Button, Carousel and ScrollSpy from js/ombri-bs.min.js on the pages that use them.
 */
import { bootstrap, initTips, SHARED_PARTS } from './components/bootstrap.js';
import * as dom from './core/dom.js';
import * as charts from './core/charts.js';
import * as data from './core/data.js';
import * as states from './components/states.js';
import { dateRange } from './components/daterange.js';
import { initPickers, picker } from './components/datepicker.js';
import { initColorPickers, colorPicker } from './components/colorpicker.js';
import { initSuggest } from './components/suggest.js';
import { initSelectLists } from './components/selectlist.js';
import { applyShapes, shapePath, shapeData } from './core/shapes.js';
import { face, initFaces } from './core/faces.js';
import { scene, initScenes } from './core/scenes.js';
import { createToast } from './core/toast.js';
import * as i18n from './core/i18n.js';
import { initBidi } from './core/bidi.js';
import { initScrollHints } from './core/scrollhint.js';
import { initCustomizer } from './components/customizer.js';
import { initCommand } from './components/command.js';
import { initForms } from './components/forms.js';
import { initActions } from './components/actions.js';
import { initSortable } from './components/sortable.js';
import { initArrange } from './components/arrange.js';
import { initTrees } from './components/tree.js';
import { initCards } from './components/cards.js';
import { initContextMenus } from './components/context.js';
import { initRepeaters } from './components/repeater.js';
import { initSignatures } from './components/signature.js';
import { initLightbox, openLightbox } from './components/lightbox.js';
import { initPlayers } from './components/player.js';
import { initSliders } from './components/slider.js';
import { initImgLoad } from './components/imgload.js';
import { initClosableTabs } from './components/tabs.js';
import { initTour, startTour } from './components/tour.js';
import { initCroppers, crop } from './components/cropper.js';
import { initAutosave, autosave } from './components/autosave.js';
import { initFields } from './components/fields.js';
import { initTags } from './components/tags.js';
import { initCombos } from './components/combo.js';
import { initWizards } from './components/wizard.js';
import { initInputs } from './components/inputs.js';
import { initTransfers } from './components/transfer.js';
import { initEditors } from './components/editor.js';
import { initSidebar } from './layout/sidebar.js';
import { initTopnav } from './layout/topnav.js';
import { initTopbar } from './layout/topbar.js';
import { initShell } from './layout/shell.js';

const Ombri = window.Ombri || {};
window.Ombri = Ombri;
window.bootstrap = Object.assign(window.bootstrap || {}, bootstrap);
// for js/ombri-bs.min.js only: Bootstrap's internals it shares with this bundle
Ombri.bootstrapParts = SHARED_PARTS;
const settings = Ombri.settings;

const toast = createToast(document.body, 'toast-o');
const customizer = initCustomizer({ settings });
// the command palette lists the sidebar's pages, so pages on the blank layout (sign-in, errors) go without it
const command = document.querySelector('.side') ? initCommand({ settings, customizer }) : null;

Object.assign(Ombri, {
  customizer,
  command,
  toast,
  i18n: {
    t: i18n.t,
    num: i18n.num,
    add: i18n.add,
    apply: i18n.apply,
    lang: i18n.lang,
    languages: i18n.languages,
    use: (code) => i18n.use(code, settings),
  },
  charts,
  dateRange,
  picker,
  colorPicker,
  states,
  data,
  dom,
  shapes: { apply: applyShapes, path: shapePath, data: shapeData },
  faces: { face, apply: initFaces },
  scenes: { scene, apply: initScenes },
  initTips,
  lightbox: openLightbox,
  tour: startTour,
  crop,
  autosave,
  enhance: (scope) => {
    initFields({ toast, scope });
    initTags({ toast, scope });
    initCombos({ scope });
    initTips(scope);
    i18n.apply(scope);
    initTrees(scope);
    initCroppers(scope);
    applyShapes(scope);
    initPlayers(scope);
    initSliders(scope);
  },
});

// the saved language first, so the sidebar and every helper below draw in it once its words are in
i18n.initI18n({ settings });
initSidebar({ settings, toast });
initTopnav();
initTopbar({ settings });
initShell({ settings, toast });
initFields({ toast });
initTags({ toast });
initCombos();
initInputs({ toast });
initPickers();
initColorPickers();
initSuggest();
initSelectLists();
initTransfers({ toast });
initEditors({ toast });
initWizards({ toast });
initForms({ toast });
initActions({ toast });
initSortable();
initArrange({ toast });
initTrees();
initCards({ toast });
initContextMenus();
initRepeaters({ toast });
initSignatures();
initLightbox();
initPlayers();
initSliders();
initImgLoad();
initClosableTabs({ toast });
initTour();
initCroppers();
// last, so a restored draft reaches every field helper above
initAutosave();
initTips();
initFaces();
initScenes();
// last, so it sees the page as the helpers above left it
initBidi({ settings });
initScrollHints();
