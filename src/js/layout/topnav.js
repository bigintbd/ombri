/**
 * Top navigation: the "horizontal" layout's menu bar, built from the sidebar's own markup so the menu is
 * written once (menu.json). Each sidebar group becomes a button that opens a panel of its pages; a parent's
 * children are listed under its name in the panel. The bar shows on large screens when the layout setting is
 * horizontal; on smaller screens the sidebar drawer stays the menu.
 *
 * Keyboard: the buttons are disclosure buttons. Left and right move along the bar, Down opens a panel and
 * moves into it, up and down move inside it, Home and End go to the ends, Escape closes it and puts focus
 * back on its button. One panel is open at a time; a click elsewhere closes it.
 *
 * Icons used here: i-chevron-down
 */
import { $, $$, html, icon } from '../core/dom.js';

/** Builds the horizontal layout’s menu bar from the sidebar */
export function initTopnav() {
  const nav = $('.side .nav-scroll');
  const top = $('.main > .top');
  if (!nav || !top) return;

  // read the sidebar: a group label followed by its list
  const groups = [];
  $$(':scope > .grp', nav).forEach((label) => {
    const list = label.nextElementSibling;
    if (list?.matches('ul.nl')) groups.push({ label: label.textContent.trim(), list });
  });
  if (!groups.length) return;

  const leaf = (a) => {
    const link = html`<a class="hn-l" href="${a.getAttribute('href')}">${[...a.cloneNode(true).childNodes]}</a>`.firstElementChild;
    if (a.hasAttribute('aria-current')) link.setAttribute('aria-current', 'page');
    if (a.hasAttribute('data-soon')) link.setAttribute('data-soon', '');
    // the sidebar's classes for the current item and its caret don't belong in the panel
    $$('.car', link).forEach((c) => c.remove());
    return link;
  };

  const panelItems = (list) =>
    $$(':scope > .ni', list).map((li) => {
      const btn = $(':scope > button', li);
      if (!btn) return html`<li>${leaf($(':scope > a', li))}</li>`;
      const name = btn.cloneNode(true);
      $$('.car', name).forEach((c) => c.remove());
      return html`<li class="hn-sec">
        <span class="hn-h">${[...name.childNodes]}</span>
        <ul>
          ${$$(':scope > .sub > ul > .ni', li).map((kid) => {
            const sub = $(':scope > button', kid);
            if (!sub) return html`<li>${leaf($(':scope > a', kid))}</li>`;
            // a child with children of its own (a sign-in page in two designs) is one row: its name, then
            // a short link for each version
            return html`<li class="hn-pair">
              <span class="hn-pn">${$('.lbl', sub).textContent.trim()}</span>
              ${$$(':scope > .sub a', kid).map((a) => {
                const l = leaf(a);
                l.classList.add('hn-alt');
                return l;
              })}
            </li>`;
          })}
        </ul>
      </li>`;
    });

  const bar = html`<nav class="hnav" aria-label="Main menu">
    <ul class="hn-bar">
      ${groups.map(
        (g, i) =>
          html`<li class="hn-i${g.list.querySelector('[aria-current="page"]') ? ' is-cur' : ''}">
            <button type="button" class="hn-b" aria-expanded="false" aria-controls="hnP${i}">${g.label}${icon('chevron-down')}</button>
            <div class="hn-p${g.list.querySelectorAll('a').length > 10 ? ' is-wide' : ''}" id="hnP${i}" hidden>
              <ul class="hn-list">
                ${panelItems(g.list)}
              </ul>
            </div>
          </li>`,
      )}
    </ul>
  </nav>`.firstElementChild;
  top.append(bar);

  const buttons = $$('.hn-b', bar);
  const panelOf = (b) => document.getElementById(b.getAttribute('aria-controls'));
  const linksOf = (b) => $$('a', panelOf(b));
  let openBtn = null;

  function close(focus = false) {
    if (!openBtn) return;
    const b = openBtn;
    openBtn = null;
    b.setAttribute('aria-expanded', 'false');
    panelOf(b).hidden = true;
    if (focus) b.focus();
  }

  function open(b) {
    if (openBtn === b) return;
    close();
    openBtn = b;
    b.setAttribute('aria-expanded', 'true');
    const p = panelOf(b);
    p.hidden = false;
    // keep a panel inside the window: it starts under its button and moves back when it would run past the edge
    p.style.removeProperty('--hn-shift');
    const r = p.getBoundingClientRect();
    const rtl = document.documentElement.dir === 'rtl';
    const over = rtl ? 8 - r.left : r.right - (innerWidth - 8);
    if (over > 0) p.style.setProperty('--hn-shift', `${Math.ceil(over)}px`);
  }

  bar.addEventListener('click', (e) => {
    const b = e.target.closest('.hn-b');
    if (b) {
      if (openBtn === b) close();
      else open(b);
      return;
    }
    if (e.target.closest('.hn-l')) close();
  });

  bar.addEventListener('keydown', (e) => {
    const b = e.target.closest('.hn-b');
    const rtl = document.documentElement.dir === 'rtl';
    const next = rtl ? 'ArrowLeft' : 'ArrowRight';
    const prev = rtl ? 'ArrowRight' : 'ArrowLeft';
    if (b) {
      const i = buttons.indexOf(b);
      let to = null;
      if (e.key === next) to = buttons[(i + 1) % buttons.length];
      else if (e.key === prev) to = buttons[(i - 1 + buttons.length) % buttons.length];
      else if (e.key === 'Home') to = buttons[0];
      else if (e.key === 'End') to = buttons[buttons.length - 1];
      else if (e.key === 'ArrowDown') {
        e.preventDefault();
        open(b);
        linksOf(b)[0]?.focus();
        return;
      }
      if (to) {
        e.preventDefault();
        const was = openBtn;
        to.focus();
        if (was) open(to);
      }
      return;
    }
    if (!openBtn) return;
    const links = linksOf(openBtn);
    const i = links.indexOf(document.activeElement);
    let to = null;
    if (e.key === 'ArrowDown') to = links[Math.min(i + 1, links.length - 1)];
    else if (e.key === 'ArrowUp') to = i <= 0 ? openBtn : links[i - 1];
    else if (e.key === 'Home') to = links[0];
    else if (e.key === 'End') to = links[links.length - 1];
    if (to) {
      e.preventDefault();
      to.focus();
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && openBtn && bar.contains(document.activeElement)) close(true);
  });
  document.addEventListener('pointerdown', (e) => {
    if (openBtn && !bar.contains(e.target)) close();
  });
  bar.addEventListener('focusout', (e) => {
    if (openBtn && !bar.contains(e.relatedTarget)) close();
  });
  // a layout change or a smaller window hides the bar: close what is open
  document.addEventListener('ombri:settings', () => close());
  matchMedia('(min-width: 992px)').addEventListener('change', () => close());
}
