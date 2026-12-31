/**
 * Top bar: the theme button, the language menu, the notifications and messages panels (sample data), and the
 * dark mode item in the account menu. Its own words come from core/i18n.js and follow the language.
 * Icons used here: i-credit-card i-package i-sparkles i-file-text i-truck i-bell-off i-inbox i-receipt
 * i-square-pen i-check-check i-settings-2 i-arrow-right i-sun i-moon i-languages i-check i-user i-settings
 * i-sliders-horizontal i-circle-help i-log-out (the account menu, in layout.html)
 */
import Dropdown from 'bootstrap/js/dist/dropdown';
import { $, $$, html, render, icon, initials, tone, reducedMotion } from '../core/dom.js';
import { applyShapes } from '../core/shapes.js';
import { t, languages, lang, use } from '../core/i18n.js';

const NOTES = [
  {
    icon: 'credit-card',
    shape: 'cookie',
    tone: 0,
    t: 'Priya paid order #AR-3928',
    m: '$248.00 · 2 min ago',
    unread: true,
    href: 'orders.html',
  },
  {
    icon: 'package',
    shape: 'flower',
    tone: 1,
    t: 'Linen tote is running low',
    m: '8 left in stock · 18 min ago',
    unread: true,
    href: 'products.html',
  },
  {
    icon: 'sparkles',
    shape: 'clover',
    tone: 2,
    t: 'Diego left a 5-star review',
    m: 'Wool throw · 1 hour ago',
    unread: true,
    href: 'product.html?id=NW-1170',
  },
  { icon: 'file-text', shape: 'soft', tone: 3, t: 'Your weekly report is ready', m: 'Yesterday', unread: false, href: 'analytics.html' },
  { icon: 'truck', shape: 'flower', tone: 4, t: 'Hana’s order #AR-3926 was packed', m: 'Yesterday', unread: false, href: 'orders.html' },
];
const MSGS = [
  { who: 'Priya Raman', shape: 'cookie', tone: 0, t: 'Thanks! Could the tote ship with the throw?', m: '4 min', unread: true },
  { who: 'Tom Becker', shape: 'soft', tone: 3, t: 'The desk lamp arrived, works perfectly.', m: '1 h', unread: true },
  { who: 'Hana Sato', shape: 'clover', tone: 2, t: 'Is the mug set dishwasher safe?', m: 'Yesterday', unread: false },
];

const empty = (name, title, text) =>
  html`<div class="pop-empty">
    <span class="pop-empty-i" data-shape="cookie">${icon(name, '')}</span><b>${title}</b><span>${text}</span>
  </div>`;
const skeleton = () =>
  html`<div class="skel" aria-hidden="true">
    <i></i><span><i></i><i></i></span>
  </div>`;

/** Starts the top bar’s menus and panels */
export function initTopbar({ settings: S }) {
  const root = document.documentElement;
  const dark = () => root.dataset.bsTheme === 'dark';

  /* ---------- Theme: the header button and every [data-theme-toggle] flip between Dark and the chosen light scheme ---------- */
  const themeBtn = $('#themeBtn');
  const syncTheme = () => {
    const say = dark() ? t('top.lightMode') : t('top.darkMode');
    $$('#themeBtn, [data-theme-toggle]').forEach((b) => {
      b.querySelector('use').setAttribute('href', dark() ? '#i-sun' : '#i-moon');
      const label = b.querySelector('[data-theme-label]') || b.querySelector('span');
      if (label) label.textContent = say; // menu items carry their own label
      if (b.dataset.tip) {
        b.dataset.tip = say; // icon buttons say what they do next
        b.setAttribute('aria-label', dark() ? t('top.toLight') : t('top.toDark'));
      }
    });
  };
  themeBtn?.addEventListener('click', () => S.toggleScheme());
  document.addEventListener('click', (e) => {
    if (e.target.closest('[data-theme-toggle]')) S.toggleScheme();
  });
  S.subscribe(syncTheme);
  syncTheme();
  document.addEventListener('ombri:lang', syncTheme);

  /* ---------- Language: a menu of the languages Ombri has words for, laid out like the notifications ---------- */
  // each row: the language's code on a tile, its own name, and its name in the language in use
  const langMenu = $('#langMenu');
  const LANG_SHAPES = ['cookie', 'flower', 'clover', 'soft'];
  const drawLangs = () => {
    if (!langMenu) return;
    let named = (code) => code;
    try {
      const dn = new Intl.DisplayNames([lang()], { type: 'language' });
      named = (code) => dn.of(code) || code;
    } catch {
      // a browser without Intl.DisplayNames shows the code
    }
    const current = languages().find((l) => l.code === lang());
    render(
      langMenu,
      html`<div class="pop-h" role="none">
          <p class="pop-title">${t('top.language')}</p>
          <span class="pop-c" lang="${current?.code}">${current?.name}</span>
        </div>
        <div class="pop-list" role="none">
          ${languages().map((l, i) => {
            const on = l.code === lang();
            return html`<button
              type="button"
              class="dropdown-item pop-i"
              role="menuitemradio"
              aria-checked="${String(on)}"
              data-lang="${l.code}"
            >
              <span class="fi ${tone(i)}" data-shape="${LANG_SHAPES[i % LANG_SHAPES.length]}" aria-hidden="true"
                ><span class="pop-code">${l.code}</span></span
              ><span class="txt"><b lang="${l.code}">${l.name}</b><small>${named(l.code)}${on ? ` · ${t('top.inUse')}` : ''}</small></span
              ><span class="pop-tick">${on ? icon('check') : ''}</span>
            </button>`;
          })}
        </div>
        <div class="pop-f" role="none">
          <a class="dropdown-item pop-more" role="menuitem" href="settings.html#account"
            >${icon('settings-2')}<span>${t('top.langSettings')}</span></a
          >
        </div>`,
    );
    applyShapes(langMenu);
  };
  langMenu?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-lang]');
    if (b) use(b.dataset.lang, S);
  });
  drawLangs();
  document.addEventListener('ombri:lang', drawLangs);

  // pages on the blank layout (sign-in, errors) have no top bar, and the docs' top bar has no notifications or
  // messages: only the theme buttons above apply there
  if (!$('#noteBtn')) return;

  /* ---------- Notifications and messages ---------- */
  const noteBtn = $('#noteBtn');
  const msgBtn = $('#msgBtn');
  const noteList = $('#noteList');
  const msgList = $('#msgList');
  let noteFilter = 'all';
  let noteSeen = false;

  // the bell's name carries the unread count, so the script keeps it, not data-i18n-attr
  function labelBell(unread) {
    noteBtn.querySelector('.pip').textContent = unread ? String(unread) : '';
    noteBtn.setAttribute('aria-label', unread ? t('top.notificationsUnread', { n: unread }) : t('top.notifications'));
  }

  function drawNotes() {
    const unread = NOTES.filter((n) => n.unread).length;
    labelBell(unread);
    $('#noteCount').textContent = unread ? t('top.newCount', { n: unread }) : '';
    $('#noteAll').hidden = !unread;
    const rows = NOTES.map((n, i) => [n, i]).filter(([n]) => noteFilter === 'all' || n.unread);
    render(
      noteList,
      rows.length
        ? html`${rows.map(
            ([n, i]) =>
              html`<a class="dropdown-item pop-i${n.unread ? ' unread' : ''}" href="${n.href}" data-n="${i}"
                ><span class="fi ${tone(n.tone)}" data-shape="${n.shape}">${icon(n.icon)}</span
                ><span class="txt"><b>${n.t}</b><small>${n.m}</small></span
                ><span class="ud">${n.unread ? html`<span class="visually-hidden">${t('top.unread')}</span>` : ''}</span></a
              >`,
          )}`
        : empty('bell-off', t('top.caughtUp'), t('top.caughtUpText')),
    );
    applyShapes(noteList);
  }
  function drawMsgs() {
    const unread = MSGS.filter((m) => m.unread).length;
    msgBtn.querySelector('.dot').hidden = !unread;
    msgBtn.setAttribute('aria-label', unread ? t('top.messagesUnread', { n: unread }) : t('top.messages'));
    $('#msgCount').textContent = unread ? t('top.unreadCount', { n: unread }) : '';
    render(
      msgList,
      MSGS.length
        ? html`${MSGS.map(
            (m, i) =>
              html`<a class="dropdown-item pop-i${m.unread ? ' unread' : ''}" href="email.html" data-m="${i}"
                ><span class="av ${tone(m.tone)}" data-shape="${m.shape}">${initials(m.who)}</span
                ><span class="txt"><b>${m.who}</b><em>${m.t}</em></span
                ><small class="tm">${m.m}</small><span class="ud"></span
              ></a>`,
          )}`
        : empty('inbox', t('top.noMessages'), t('top.noMessagesText')),
    );
    applyShapes(msgList);
  }
  const hideMenu = (btn) => Dropdown.getOrCreateInstance(btn).hide();
  noteBtn.addEventListener('shown.bs.dropdown', () => {
    if (noteSeen) {
      applyShapes(noteList);
      return;
    }
    noteSeen = true;
    if (reducedMotion()) {
      drawNotes();
      return;
    }
    render(noteList, skeleton(), skeleton(), skeleton());
    setTimeout(drawNotes, 450); // the first open shows the loading state a real request would have
  });
  msgBtn.addEventListener('shown.bs.dropdown', () => applyShapes(msgList));
  $('#noteAll').addEventListener('click', () => {
    NOTES.forEach((n) => {
      n.unread = false;
    });
    drawNotes();
    $('.pop-seg [aria-pressed="true"]').focus(); // the button goes away, so focus stays in the panel
  });
  $$('.pop-seg button').forEach((b) =>
    b.addEventListener('click', () => {
      noteFilter = b.dataset.f;
      $$('.pop-seg button').forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
      drawNotes();
    }),
  );
  noteList.addEventListener('click', (e) => {
    const a = e.target.closest('[data-n]');
    if (!a) return;
    NOTES[a.dataset.n].unread = false;
    drawNotes();
    hideMenu(noteBtn);
  });
  msgList.addEventListener('click', (e) => {
    const a = e.target.closest('[data-m]');
    if (!a) return;
    MSGS[a.dataset.m].unread = false;
    drawMsgs();
    hideMenu(msgBtn);
  });
  drawNotes();
  drawMsgs();
  render(noteList); // the first draw waits for the first open (loading state)
  document.addEventListener('ombri:lang', () => {
    if (noteSeen) drawNotes();
    else labelBell(NOTES.filter((n) => n.unread).length);
    drawMsgs();
  });

  // shapes inside menus can only be measured once the menu is open
  document.addEventListener('shown.bs.dropdown', (e) => applyShapes(e.target.closest('.dropdown, .dropup') || document));
}
