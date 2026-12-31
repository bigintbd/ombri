/**
 * A small text editor: [data-editor] holds a .ed-bar toolbar of [data-cmd] buttons, an editable
 * .ed-area (role="textbox") and an optional .ed-count. Buttons: bold, italic, underline, strikeThrough,
 * insertUnorderedList, insertOrderedList, h3, blockquote, p, link, removeFormat, undo, redo.
 * The toolbar is one tab stop (arrow keys move along it); toggles show aria-pressed; Ctrl/Cmd+B, I, U
 * work in the text. The HTML goes into the hidden input named by data-name.
 *
 * It uses the browser's editing commands (document.execCommand), which every current browser supports.
 */
import { $, $$ } from '../core/dom.js';

const TOGGLES = ['bold', 'italic', 'underline', 'strikeThrough', 'insertUnorderedList', 'insertOrderedList'];
const BLOCKS = { h3: 'H3', blockquote: 'BLOCKQUOTE', p: 'P' };
const SAFE_URL = /^(https?:|mailto:|\/|#)/i;

// the tags the toolbar can make; anything else is dropped when markup is put back (a restored draft)
const KEEP = new Set(['P', 'DIV', 'BR', 'B', 'STRONG', 'I', 'EM', 'U', 'S', 'STRIKE', 'H3', 'BLOCKQUOTE', 'UL', 'OL', 'LI', 'A']);

/**
 * Put markup back into an editor (a saved draft, say), keeping only what the toolbar makes: those tags,
 * and on links only an http, https, mailto or local href. The markup is parsed into a document that never
 * runs or loads anything, then copied over node by node.
 */
export function setEditorContent(box, markup) {
  const area = $('.ed-area', box);
  if (!area) return;
  const src = new DOMParser().parseFromString(`<body>${String(markup)}</body>`, 'text/html').body;
  const copy = (from, to) =>
    from.childNodes.forEach((n) => {
      if (n.nodeType === 3) to.append(n.textContent);
      else if (n.nodeType === 1 && KEEP.has(n.nodeName)) {
        const el = document.createElement(n.nodeName.toLowerCase());
        const href = n.getAttribute('href');
        if (n.nodeName === 'A' && href && SAFE_URL.test(href)) el.setAttribute('href', href);
        copy(n, el);
        to.append(el);
      } else if (n.nodeType === 1) copy(n, to); // an unknown wrapper: keep its text
    });
  const out = document.createDocumentFragment();
  copy(src, out);
  area.replaceChildren(out);
  area.dispatchEvent(new Event('input', { bubbles: true }));
}

/** Switches on every [data-editor] inside scope */
export function initEditors({ toast, scope = document } = {}) {
  $$('[data-editor]', scope).forEach((box) => {
    const bar = $('.ed-bar', box);
    const area = $('.ed-area', box);
    const count = $('.ed-count', box);
    const hidden = $('input[type="hidden"]', box);
    const linkRow = $('.ed-link', box);
    const linkIn = linkRow && $('input', linkRow);
    if (!bar || !area) return;
    const buttons = $$('[data-cmd]', bar);
    let saved = null;

    const inside = () => {
      const sel = getSelection();
      return sel.rangeCount && area.contains(sel.anchorNode);
    };
    const block = () => {
      let n = getSelection().anchorNode;
      while (n && n !== area) {
        if (n.nodeType === 1 && Object.values(BLOCKS).includes(n.nodeName)) return n.nodeName;
        n = n.parentNode;
      }
      return 'P';
    };
    const refresh = () => {
      if (inside()) {
        const b = block();
        buttons.forEach((btn) => {
          const c = btn.dataset.cmd;
          if (TOGGLES.includes(c)) btn.setAttribute('aria-pressed', String(document.queryCommandState(c)));
          else if (BLOCKS[c] && c !== 'p') btn.setAttribute('aria-pressed', String(b === BLOCKS[c]));
        });
      }
      const words = area.textContent.trim().split(/\s+/).filter(Boolean).length;
      if (count) count.textContent = `${words} ${words === 1 ? 'word' : 'words'}`;
      if (hidden) hidden.value = area.innerHTML;
      area.classList.toggle('is-empty', !area.textContent.trim());
    };
    const run = (c) => {
      area.focus();
      if (saved) {
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(saved);
        saved = null;
      }
      if (BLOCKS[c]) document.execCommand('formatBlock', false, block() === BLOCKS[c] && c !== 'p' ? 'P' : BLOCKS[c]);
      else document.execCommand(c, false);
      refresh();
    };

    document.execCommand('defaultParagraphSeparator', false, 'p');
    buttons.forEach((btn, i) => {
      btn.tabIndex = i === 0 ? 0 : -1;
      btn.addEventListener('mousedown', (e) => e.preventDefault());
      btn.addEventListener('click', () => {
        const c = btn.dataset.cmd;
        if (c === 'link') {
          if (!linkRow) return;
          const sel = getSelection();
          saved = inside() && sel.rangeCount ? sel.getRangeAt(0).cloneRange() : null;
          linkRow.hidden = false;
          linkIn.value = 'https://';
          linkIn.focus();
          linkIn.select();
          return;
        }
        run(c);
      });
    });
    bar.addEventListener('keydown', (e) => {
      const i = buttons.indexOf(document.activeElement);
      if (i < 0) return;
      const next = { ArrowRight: 1, ArrowLeft: -1, Home: -i, End: buttons.length - 1 - i }[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const dir = getComputedStyle(bar).direction === 'rtl' && /Arrow/.test(e.key) ? -next : next;
      const j = (i + dir + buttons.length) % buttons.length;
      buttons[i].tabIndex = -1;
      buttons[j].tabIndex = 0;
      buttons[j].focus();
    });

    const applyLink = () => {
      const url = linkIn.value.trim();
      linkRow.hidden = true;
      area.focus();
      if (saved) {
        const sel = getSelection();
        sel.removeAllRanges();
        sel.addRange(saved);
      }
      if (!SAFE_URL.test(url)) {
        toast?.('Links need to start with https://, http://, mailto: or /');
        saved = null;
        return;
      }
      if (getSelection().isCollapsed) document.execCommand('insertText', false, url);
      document.execCommand('createLink', false, url);
      saved = null;
      refresh();
    };
    $('.ed-link-ok', box)?.addEventListener('click', applyLink);
    $('.ed-link-cancel', box)?.addEventListener('click', () => {
      linkRow.hidden = true;
      saved = null;
      area.focus();
    });
    linkRow?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
        applyLink();
      } else if (e.key === 'Escape') {
        e.preventDefault();
        linkRow.hidden = true;
        area.focus();
      }
    });

    area.addEventListener('input', refresh);
    area.addEventListener('keyup', refresh);
    area.addEventListener('mouseup', refresh);
    area.addEventListener('paste', (e) => {
      e.preventDefault();
      document.execCommand('insertText', false, e.clipboardData.getData('text/plain'));
    });
    area.addEventListener('keydown', (e) => {
      if (!(e.ctrlKey || e.metaKey) || e.altKey) return;
      const c = { b: 'bold', i: 'italic', u: 'underline' }[e.key.toLowerCase()];
      if (!c) return;
      e.preventDefault();
      run(c);
    });
    document.addEventListener('selectionchange', () => {
      if (inside()) refresh();
    });
    refresh();
  });
}
