/**
 * Help centre (Pages > FAQ). Bootstrap runs the accordions; this file filters the answers by topic and
 * by search (opening the matches), fills the search from the popular words, and takes the
 * "Was this helpful?" answers.
 */
import { words } from '../apps/ui.js';
const { dom, toast } = window.Ombri;
const { Collapse } = window.bootstrap;
const { $, $$ } = dom;

const input = $('#fqQ');
const count = $('#fqCount');
const none = $('.fq-none');
const sections = $$('[data-sec]');
const items = $$('[data-q]');
const cats = $$('.fq-cat');
const total = items.length;
let cat = 'all';

function apply() {
  const q = words(input.value);
  let shown = 0;
  items.forEach((it) => {
    const sec = it.closest('[data-sec]').dataset.sec;
    const text = words(it.textContent).join(' ');
    const hit = (cat === 'all' || sec === cat) && q.every((w) => text.includes(w));
    it.hidden = !hit;
    if (hit) shown += 1;
    // with a search, open what matches so the answer shows; without one, leave the person's choice
    const panel = it.querySelector('.accordion-collapse');
    if (q.length && hit) Collapse.getOrCreateInstance(panel, { toggle: false }).show();
  });
  sections.forEach((s) => {
    s.hidden = !s.querySelector('[data-q]:not([hidden])');
  });
  none.hidden = shown > 0;
  const topic = cat === 'all' ? '' : ` in ${$(`.fq-cat[data-cat="${cat}"] b`).textContent}`;
  count.textContent = q.length || cat !== 'all' ? `${shown} of ${total} answers${topic}` : `${total} answers in 6 topics`;
}

let timer = 0;
input.addEventListener('input', () => {
  clearTimeout(timer);
  timer = setTimeout(apply, 120);
});
$('#fqForm').addEventListener('submit', (e) => {
  e.preventDefault();
  apply();
  const first = $('[data-q]:not([hidden]) .accordion-button');
  if (first) first.focus();
});

$$('[data-fill]').forEach((btn) => {
  btn.addEventListener('click', () => {
    input.value = btn.dataset.fill;
    apply();
    input.focus();
  });
});

cats.forEach((btn) => {
  btn.addEventListener('click', () => {
    cat = btn.dataset.cat;
    cats.forEach((b) => b.setAttribute('aria-pressed', String(b === btn)));
    apply();
  });
});

$('[data-clear]').addEventListener('click', () => {
  input.value = '';
  cat = 'all';
  cats.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.cat === 'all')));
  apply();
  input.focus();
});

/* ---------- Was this helpful? ---------- */
document.addEventListener('click', (e) => {
  const btn = e.target.closest('[data-helpful]');
  if (!btn) return;
  const box = btn.closest('.fq-help');
  const yes = btn.dataset.helpful === 'yes';
  box.replaceChildren(
    Object.assign(document.createElement('span'), {
      className: 'fq-thanks',
      textContent: yes ? 'Thanks, glad it helped.' : 'Thanks. We’ll make this answer clearer.',
    }),
  );
  box.setAttribute('tabindex', '-1');
  box.focus();
  if (!yes) toast('Tell us what was missing in the chat, if you like');
});
