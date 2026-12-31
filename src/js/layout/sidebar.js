/**
 * Sidebar: one branch open at a time across the whole sidebar (every group), the same rule inside
 * each submenu, closed children never come back open, and heights animate from measured sizes.
 * The collapsed rail shows a leaf's name as a tooltip and a parent's children in a flyout. When the rail comes
 * or goes (the toggle, the setting, or the hover rail opening), open submenus fold and unfold with the column,
 * so the rows below them glide instead of jumping (the rest of the change is CSS, layout/_sidebar.scss).
 * The page's own item is marked in the HTML at build time; placeholders (data-soon) say so when clicked. The menu
 * keeps its scroll position from page to page.
 */
import { t } from '../core/i18n.js';
import { $, $$, html, render, reducedMotion } from '../core/dom.js';

const OPEN = { duration: 240, easing: 'cubic-bezier(.2, 0, 0, 1)' };
const SHUT = { duration: 200, easing: 'cubic-bezier(.4, 0, 1, 1)' };
// the same duration and curve as the sidebar's rows and words (--sb-t and --sb-ease in layout/_sidebar.scss),
// used for the slide below, and the hover rail's wait before it opens (--sb-wait)
const RAIL = { duration: 240, easing: 'cubic-bezier(.2, 0, 0, 1)' };
const RAIL_WAIT = 80;

/** Starts the sidebar: branches, the collapsed rail, its flyouts and the phone drawer */
export function initSidebar({ settings: S, toast }) {
  const root = document.documentElement;
  const nav = $('.nav-scroll');
  if (!nav) return;
  const desk = matchMedia('(min-width: 992px)');
  $$('.ni > a', nav).forEach((a, i) => {
    a.dataset.nid = String(i);
  });
  const subOf = (li) => li.querySelector(':scope > .sub');
  const btnOf = (li) => li.querySelector(':scope > button');
  const setOpen = (li, open) => {
    li.classList.toggle('open', open);
    btnOf(li).setAttribute('aria-expanded', String(open));
  };
  // close everything below li at once (it is hidden or about to be measured)
  const resetBelow = (li) =>
    $$('.ni.open, .ni.closing', li).forEach((n) => {
      const sb = subOf(n);
      if (sb) {
        sb.anim?.cancel();
        sb.fade?.cancel();
      }
      n.classList.remove('closing');
      setOpen(n, false);
    });

  function slide(li, open) {
    const sub = subOf(li);
    const ul = sub.firstElementChild;
    const from = sub.getBoundingClientRect().height; // current size, even mid-animation
    sub.rail?.cancel();
    sub.railFade?.cancel();
    sub.anim?.cancel();
    sub.fade?.cancel();
    if (open) {
      resetBelow(li);
      li.classList.remove('closing');
    }
    setOpen(li, open);
    if (!open) li.classList.add('closing');
    const to = sub.getBoundingClientRect().height; // natural size when open, 0 when shut
    if (reducedMotion() || !sub.offsetParent) {
      li.classList.remove('closing');
      if (!open) resetBelow(li);
      return;
    }
    const o = open ? OPEN : SHUT;
    sub.anim = sub.animate([{ height: `${from}px` }, { height: `${to}px` }], o);
    sub.fade = ul.animate(
      open
        ? [
            { opacity: 0, transform: 'translateY(-4px)' },
            { opacity: 1, transform: 'none' },
          ]
        : [{ opacity: 1 }, { opacity: 0 }],
      o,
    );
    sub.anim.onfinish = () => {
      if (!open) {
        li.classList.remove('closing');
        resetBelow(li);
      }
    };
  }
  function toggle(li) {
    const open = !li.classList.contains('open');
    if (open) {
      const top = li.parentElement.classList.contains('nl');
      // top level: every other open parent in any group; nested: siblings in the same submenu
      const others = top ? $$('.nl > .ni.open', li.closest('.nav-scroll, .fly')) : $$(':scope > .ni.open', li.parentElement);
      others.forEach((n) => {
        if (n !== li) slide(n, false);
      });
    }
    slide(li, open);
  }
  // current page: top-level links get .on, nested links .cur, and every parent above it .has-cur
  function setCurrent(a) {
    $$('.ni > a.on, .ni > a.cur', nav).forEach((x) => x.classList.remove('on', 'cur'));
    $$('.ni.has-cur', nav).forEach((x) => x.classList.remove('has-cur'));
    a.classList.add(a.closest('.sub') ? 'cur' : 'on');
    a.setAttribute('aria-current', 'page');
    $$('.ni > a[aria-current]', nav).forEach((x) => {
      if (x !== a) x.removeAttribute('aria-current');
    });
    let p = a.parentElement.parentElement.closest('.ni');
    while (p) {
      p.classList.add('has-cur');
      p = p.parentElement.closest('.ni');
    }
  }

  /* ---------- Collapsed rail: tooltip for a leaf, flyout for a parent ---------- */
  const fly = Object.assign(document.createElement('div'), { className: 'fly' });
  fly.setAttribute('role', 'group');
  document.body.appendChild(fly);
  let flyFor = null;
  let hideT = 0;
  const rail = () => desk.matches && root.dataset.sb === 'collapsed';
  function hideFly() {
    clearTimeout(hideT);
    fly.classList.remove('show');
    if (flyFor) flyFor.classList.remove('fly-on');
    flyFor = null;
  }
  function place(li, centred) {
    const r = li.getBoundingClientRect();
    const side = $('.side').getBoundingClientRect();
    fly.style.left = `${root.dir === 'rtl' ? side.left - fly.offsetWidth - 8 : side.right + 8}px`;
    fly.style.top = centred
      ? `${r.top + r.height / 2 - fly.offsetHeight / 2}px`
      : `${Math.max(8, Math.min(r.top - 4, innerHeight - fly.offsetHeight - 8))}px`;
  }
  function showFly(li, focus) {
    clearTimeout(hideT);
    if (flyFor === li && fly.classList.contains('show')) return;
    if (flyFor) flyFor.classList.remove('fly-on');
    flyFor = li;
    li.classList.add('fly-on');
    const sub = subOf(li);
    const label = li.querySelector(':scope > :is(a, button) .lbl').textContent;
    fly.classList.toggle('tip', !sub);
    if (!sub) {
      render(fly, html`<div class="fly-h">${label}</div>`);
      place(li, true);
      fly.classList.add('show');
      return;
    }
    // children start shut; a parent that holds the current page is marked (.has-cur), not opened
    const ul = sub.firstElementChild.cloneNode(true);
    $$('.ni', ul).forEach((n) => {
      n.classList.remove('open', 'closing');
      btnOf(n)?.setAttribute('aria-expanded', 'false');
    });
    $$('.sub', ul).forEach((sb) => sb.removeAttribute('style'));
    render(fly, html`<div class="fly-h">${label}</div>`, ul);
    place(li, false);
    fly.classList.add('show');
    if (focus) $('a, button', ul)?.focus();
  }
  const soonHide = () => {
    clearTimeout(hideT);
    hideT = setTimeout(hideFly, 180);
  };
  $$('.nl > .ni', nav).forEach((li) => {
    li.addEventListener('mouseenter', () => {
      if (rail()) showFly(li);
    });
    li.addEventListener('mouseleave', () => {
      if (!rail()) return;
      if (subOf(li)) soonHide();
      else hideFly();
    });
    if (!subOf(li)) {
      // keyboard users get the tooltip too
      li.addEventListener('focusin', () => {
        if (rail()) showFly(li);
      });
      li.addEventListener('focusout', () => {
        if (rail()) hideFly();
      });
    }
  });
  fly.addEventListener('mouseenter', () => clearTimeout(hideT));
  fly.addEventListener('mouseleave', soonHide);
  new MutationObserver(hideFly).observe(root, { attributes: true, attributeFilter: ['data-sb'] });
  desk.addEventListener('change', hideFly);

  document.addEventListener('click', (e) => {
    const inNav = (el) => el && (el.closest('.side') || el.closest('.fly'));
    const btn = e.target.closest('.ni > button');
    if (inNav(btn)) {
      const li = btn.parentElement;
      if (rail() && btn.closest('.side') && li.parentElement.classList.contains('nl')) {
        if (flyFor === li && fly.classList.contains('show')) hideFly();
        else showFly(li, e.detail === 0);
        return;
      }
      toggle(li);
      return;
    }
    const a = e.target.closest('.ni > a');
    if (inNav(a)) {
      hideFly();
      if (a.hasAttribute('data-soon')) {
        // no page yet: say so instead of going nowhere
        e.preventDefault();
        toast(t('nav.soon', { name: a.querySelector('.lbl').textContent.trim() }));
        return;
      }
      if (a.getAttribute('aria-current') === 'page') {
        e.preventDefault();
        if (!desk.matches) document.body.classList.remove('menu-open');
        return;
      }
      // the next page marks itself; this keeps the click responsive
      setCurrent(a.closest('.fly') ? $(`.ni > a[data-nid="${a.dataset.nid}"]`, nav) : a);
      return;
    }
    if (fly.classList.contains('show') && !e.target.closest('.fly')) hideFly();
  });
  addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && flyFor) {
      const b = btnOf(flyFor);
      hideFly();
      b.focus();
    }
    if (e.key === 'Escape') document.body.classList.remove('menu-open');
  });
  addEventListener('resize', hideFly);
  /* ---------- The rail coming and going: open submenus fold and unfold with the column ---------- */
  const side = nav.closest('.side');
  const hoverOpen = (next) => next || side.matches(':hover, :focus-within, .peek');
  const isRail = (open = false) => desk.matches && (root.dataset.sb === 'collapsed' || (root.dataset.sb === 'hover' && !hoverOpen(open)));
  let railNow = isRail();
  function fold(rail, wait = 0) {
    if (rail === railNow) return;
    railNow = rail;
    if (reducedMotion()) return;
    $$('.nl > .ni.open > .sub', nav).forEach((sub) => {
      // the CSS has already moved to the new height; start from the old one (or from wherever a fold is now)
      const running = sub.rail?.playState === 'running';
      const full = sub.scrollHeight;
      const from = running ? sub.getBoundingClientRect().height : rail ? full : 0;
      sub.rail?.cancel();
      sub.railFade?.cancel();
      const timing = { ...RAIL, delay: running || rail ? 0 : wait, fill: 'backwards' };
      sub.rail = sub.animate([{ height: `${from}px` }, { height: `${rail ? 0 : full}px` }], timing);
      // the children (and the mark on the current one) fade as they fold, so no highlight is left in the rail
      sub.railFade = sub.firstElementChild.animate([{ opacity: rail ? 1 : 0 }, { opacity: rail ? 0 : 1 }], {
        ...timing,
        duration: rail ? RAIL.duration / 2 : RAIL.duration,
      });
    });
  }
  /* ---------- The column changing size: one layout, then a slide ----------
     Animating the column's width would lay out the whole page on every frame, which stalls on a
     page full of charts or table rows. So the column takes its new size at once, the main area is
     drawn where it was and slides into place (transform only), and the sidebar grows or shrinks over
     it (its own margin, laid out on its own). Both share the rail's duration and curve, so their edges
     meet on every frame. An interrupted move starts from wherever the last one had got to. */
  const main = $('.main');
  const shift = parseFloat(getComputedStyle(root).getPropertyValue('--sb-shift')) || 184;
  const isNarrow = () => desk.matches && (root.dataset.sb === 'collapsed' || root.dataset.sb === 'hover');
  let narrowNow = isNarrow();
  const left = (a) => (a?.playState === 'running' ? a.offset * (1 - a.effect.getComputedTiming().progress) : 0);
  function moveColumn(narrow) {
    if (narrow === narrowNow) return;
    narrowNow = narrow;
    if (reducedMotion() || !main) {
      main?.slide?.cancel();
      side.slide?.cancel();
      return;
    }
    const dir = root.getAttribute('dir') === 'rtl' ? -1 : 1;
    const dx = (narrow ? shift : -shift) * dir + left(main.slide);
    const dm = (narrow ? -shift : shift) + left(side.slide);
    main.slide?.cancel();
    side.slide?.cancel();
    main.slide = main.animate([{ transform: `translateX(${dx}px)` }, { transform: 'none' }], RAIL);
    main.slide.offset = dx;
    side.slide = side.animate([{ marginInlineEnd: `${dm}px` }, { marginInlineEnd: '0px' }], RAIL);
    side.slide.offset = dm;
  }

  S.subscribe((s, changed) => {
    if (changed.includes('sidebar') || changed.includes('layout')) {
      moveColumn(isNarrow());
      fold(isRail());
    }
  });
  desk.addEventListener('change', () => {
    railNow = isRail();
    narrowNow = isNarrow();
  });
  // the hover rail: it opens under the pointer or with keyboard focus inside it, after a short wait
  side.addEventListener('pointerenter', () => fold(isRail(true), RAIL_WAIT));
  side.addEventListener('pointerleave', () => fold(isRail()));
  side.addEventListener('focusin', () => fold(isRail(true), RAIL_WAIT));
  side.addEventListener('focusout', (e) => {
    if (!side.contains(e.relatedTarget)) fold(desk.matches && root.dataset.sb === 'hover' ? !side.matches(':hover, .peek') : isRail());
  });

  $('#sbToggle').addEventListener('click', () => {
    if (desk.matches) S.set('sidebar', S.get('sidebar') === 'full' ? 'rail' : 'full');
    else document.body.classList.toggle('menu-open');
  });
  $('#scrim').addEventListener('click', () => document.body.classList.remove('menu-open'));

  /* ---------- Where the menu was scrolled: kept from page to page ---------- */
  // A page opened from low in the menu shows the menu where it was left, not back at the top. The position is
  // kept for this tab (sessionStorage) as each page goes, and put back here, before the page is first drawn.
  // If the page's own item is out of sight after that (it was opened from elsewhere), it is brought to the middle.
  const KEY = 'ombri.navScroll';
  addEventListener('pagehide', () => {
    try {
      sessionStorage.setItem(KEY, String(Math.round(nav.scrollTop)));
    } catch {
      // storage turned off: the menu starts at the top
    }
  });
  let kept = null;
  try {
    kept = sessionStorage.getItem(KEY);
  } catch {
    // as above
  }
  if (kept !== null) nav.scrollTop = Number(kept) || 0;
  const here = $('.ni > a[aria-current="page"]', nav);
  if (here) {
    const r = here.getBoundingClientRect();
    const box = nav.getBoundingClientRect();
    if (box.height && (r.top < box.top || r.bottom > box.bottom)) nav.scrollTop += r.top - box.top - (box.height - r.height) / 2;
  }
}
