/**
 * Welcome steps: a checklist with one step open at a time. Finishing or skipping a step opens the next one
 * left; the ring and the summary count what's done; the look buttons change the colour scheme through
 * Ombri.settings as they're pressed. Progress is kept for this tab (sessionStorage), so a reload keeps it.
 */
const { dom, toast, settings } = window.Ombri;
const { $, $$, html, render } = dom;

const KEY = 'ombri.onboarding';
const items = $$('.ob-i');
const total = items.length;
let saved = {};
try {
  saved = JSON.parse(sessionStorage.getItem(KEY)) || {};
} catch {
  saved = {};
}
items.forEach((li) => {
  if (saved[li.dataset.step]) li.classList.add(saved[li.dataset.step] === 'done' ? 'is-done' : 'is-skipped');
});

const keep = () => {
  const out = {};
  items.forEach((li) => {
    if (li.classList.contains('is-done')) out[li.dataset.step] = 'done';
    else if (li.classList.contains('is-skipped')) out[li.dataset.step] = 'skipped';
  });
  try {
    sessionStorage.setItem(KEY, JSON.stringify(out));
  } catch {
    /* storage blocked: progress lasts until the page closes */
  }
};

function open(li, focus) {
  items.forEach((x) => {
    const on = x === li;
    $('.ob-h', x).setAttribute('aria-expanded', String(on));
    $('.ob-p', x).hidden = !on;
  });
  if (focus && li) $('.ob-h', li).focus();
}

function sync() {
  const done = items.filter((x) => x.classList.contains('is-done')).length;
  const pct = Math.round((done / total) * 100);
  const ring = $('#obRing');
  ring.setAttribute('aria-valuenow', String(done));
  ring.style.setProperty('--p', String(pct));
  render($('#obPct'), `${pct}%`);
  const left = items.filter((x) => !x.classList.contains('is-done') && !x.classList.contains('is-skipped')).length;
  render(
    $('#obSum'),
    left
      ? `${done} of ${total} steps done. Each one takes about a minute, and you can skip any of them.`
      : done === total
        ? 'Every step is done.'
        : `${done} of ${total} steps done. Skipped steps stay here until you come back to them.`,
  );
  $('#obDone').hidden = left > 0;
}

function finish(li, how) {
  li.classList.remove('is-done', 'is-skipped');
  li.classList.add(how === 'done' ? 'is-done' : 'is-skipped');
  keep();
  sync();
  const next = items.find((x) => !x.classList.contains('is-done') && !x.classList.contains('is-skipped'));
  if (next) open(next, true);
  else {
    open(null);
    $('#obDoneH').focus();
  }
}

$('#obList').addEventListener('click', (e) => {
  const head = e.target.closest('.ob-h');
  const li = e.target.closest('.ob-i');
  if (head) {
    const isOpen = head.getAttribute('aria-expanded') === 'true';
    open(isOpen ? null : li);
    return;
  }
  if (e.target.closest('[data-skip]')) finish(li, 'skipped');
  else if (e.target.closest('[data-done]')) finish(li, 'done');
});

/* ---------- Pick a look: the page follows the pick at once ---------- */
const looks = $$('.ob-looks [data-scheme]');
const markLook = () => {
  const s = settings.get('scheme');
  looks.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.scheme === s)));
};
looks.forEach((b) => b.addEventListener('click', () => settings.set('scheme', b.dataset.scheme)));
settings.subscribe(markLook);
markLook();

/* ---------- First product: the shared form checks (data-validate) send ombri:valid once it passes ---------- */
$('[data-step="product"] form').addEventListener('ombri:valid', (e) => {
  toast(`Added ${$('#obName').value.trim()} (sample: nothing was saved)`);
  finish(e.target.closest('.ob-i'), 'done');
});

/* ---------- Invites: each address shows below, sent ---------- */
const mail = $('#obMail');
$('.ob-invite').addEventListener('submit', (e) => {
  e.preventDefault();
  const list = mail.value
    .split(/[,\s]+/)
    .map((x) => x.trim())
    .filter(Boolean);
  const ok = list.length && list.every((x) => /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(x));
  mail.classList.toggle('is-invalid', !ok);
  mail.setAttribute('aria-invalid', String(!ok));
  if (!ok) {
    mail.focus();
    return;
  }
  const role = $('#obRole').value;
  $('#obSent').append(
    ...list.map(
      (x) => html`<li><b>${x}</b><span class="badge rounded-pill badge-soft-accent">${role}</span><small>Invite sent</small></li>`,
    ),
  );
  mail.value = '';
  $('#obTeamDone').hidden = false;
  toast(list.length === 1 ? `Invite sent to ${list[0]}` : `${list.length} invites sent`);
});

sync();
open(items.find((x) => !x.classList.contains('is-done') && !x.classList.contains('is-skipped')) || null);
