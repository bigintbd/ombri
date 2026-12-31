/**
 * Ticket page: shows the ticket named by ?id= (the newest open one when there is none). The conversation
 * with the customer's messages, replies, internal notes and changes; a composer that writes a reply or an
 * internal note, with saved replies and a file, and sets the ticket's status as it sends; properties and
 * tags; the customer with their order, figures and other tickets; help answers to drop into the reply; and
 * the customer's rating once solved. Loads after js/ombri.min.js.
 *
 * Icons used here: i-reply i-lock i-send i-paperclip i-message-square-text i-circle-check i-rotate-ccw
 * i-mail i-phone i-map-pin i-package i-timer i-arrow-right-left i-x
 */
import { avatar, money, when, time, plural, param, payTag, shipTag, stars } from '../apps/shop.js';
import { ME, person, face } from '../apps/team.js';
import {
  NOW,
  TICKETS,
  AGENTS,
  GROUPS,
  STATUSES,
  STATUS_NAME,
  PRIS,
  PRI_NAME,
  CHANNELS,
  REPLIES,
  ANSWERS,
  ticket,
  slaLeft,
  since,
  statusTag,
  priTag,
  slaTag,
} from '../apps/desk.js';
import { crumb, setTags } from '../apps/ui.js';

const { dom, toast, shapes, initTips } = window.Ombri;
const { $, $$, html, render, icon } = dom;

const t = ticket(param('id')) || TICKETS.find((x) => x.status === 'open');
const c = t.customer;
const at = TICKETS.indexOf(t);

/* ---------- Header ---------- */
document.title = `${t.no} ${t.subject} · Ombri`;
crumb(t.no);
$('#tvSubj').textContent = t.subject;
$('#tvSub').textContent = `${t.no} · ${c.name} by ${CHANNELS[t.channel][1].toLowerCase()} · ${since(t.created)}`;
const newer = TICKETS[at - 1];
const older = TICKETS[at + 1];
$('#tvPrev').href = newer ? `ticket.html?id=${newer.id}` : 'tickets.html';
$('#tvNext').href = older ? `ticket.html?id=${older.id}` : 'tickets.html';
if (!newer) $('#tvPrev').setAttribute('aria-disabled', 'true');
if (!older) $('#tvNext').setAttribute('aria-disabled', 'true');

function drawHead() {
  const solved = t.status === 'solved';
  render($('#tvSolve'), html`${icon(solved ? 'rotate-ccw' : 'circle-check')}<span id="tvSolveT">${solved ? 'Open again' : 'Solve'}</span>`);
  render($('#tvBadges'), html`${priTag(t.pri)}${statusTag(t.status)}`);
  const left = slaLeft(t);
  render(
    $('#tvClock'),
    left === null ? html`First reply sent` : html`${slaTag(t)}<span class="visually-hidden"> for the first reply</span>`,
  );
}

/* ---------- Conversation ---------- */
const nameOf = (m) => (m.kind === 'customer' ? c.name : person(m.by).name);
function message(m) {
  if (m.kind === 'event') {
    return html`<li class="tv-event">
      ${icon(m.icon || 'arrow-right-left')}<span>${m.textFull || `${person(m.by).name} took this ticket`}</span
      ><small>${since(m.at)}</small>
    </li>`;
  }
  const who = m.kind === 'customer' ? avatar(c, 'av-sm') : face(person(m.by), 'av-sm');
  const tag = m.kind === 'note' ? html`<span class="tv-lock">${icon('lock')}Internal note</span>` : '';
  return html`<li class="tv-msg is-${m.kind}">
    ${who}
    <div class="tv-b">
      <div class="tv-h"><b>${nameOf(m)}</b>${tag}<time datetime="${m.at.toISOString()}">${when(m.at)}, ${time(m.at)}</time></div>
      <p>${m.text}</p>
      ${m.file ? html`<span class="tv-att">${icon('paperclip')}${m.file}</span>` : ''}
    </div>
  </li>`;
}
function drawThread() {
  render($('#tvThread'), html`${t.thread.map(message)}`);
  const n = t.thread.filter((m) => m.kind !== 'event').length;
  $('#tvConvN').textContent = plural(n, 'message');
  shapes.apply($('#tvThread'));
}

/* ---------- Composer ---------- */
const box = $('#tvText');
const mode = () => $('input[name="tvMode"]:checked').value;
function setMode() {
  const note = mode() === 'note';
  $('#tvForm').classList.toggle('is-note', note);
  box.placeholder = note ? 'Only the team sees this' : 'Write your reply';
  $('#tvTo').textContent = note ? 'Only your team sees internal notes' : `To ${c.name} (${c.email}) by email`;
  $('#tvSendT').textContent = note ? 'Add note' : 'Send';
  $('#tvAfter').hidden = note;
}
$$('input[name="tvMode"]').forEach((r) => r.addEventListener('change', setMode));
render(
  $('#tvSaved'),
  html`${REPLIES.map((r) => html`<li><button type="button" class="dropdown-item" data-saved="${r.id}">${r.name}</button></li>`)}`,
);
function insert(text) {
  const first = c.name.split(' ')[0];
  const now = box.value.trim();
  box.value = now ? `${now}\n\n${text}` : `Hi ${first},\n\n${text}`;
  box.dispatchEvent(new Event('input'));
  box.classList.remove('is-invalid');
  box.focus();
}
$('#tvSaved').addEventListener('click', (e) => {
  const b = e.target.closest('[data-saved]');
  if (b) insert(REPLIES.find((r) => r.id === b.dataset.saved).text);
});
let file = '';
$('#tvAttach').addEventListener('click', () => $('#tvFile').click());
$('#tvFile').addEventListener('change', (e) => {
  file = e.target.files[0]?.name || '';
  render(
    $('#tvFileName'),
    file
      ? html`${icon('paperclip')}<span>${file}</span
          ><button type="button" class="btn btn-light btn-icon btn-sm" id="tvNoFile" aria-label="Take off ${file}">${icon('x')}</button>`
      : '',
  );
});
$('#tvFileName').addEventListener('click', (e) => {
  if (!e.target.closest('#tvNoFile')) return;
  file = '';
  $('#tvFile').value = '';
  render($('#tvFileName'), '');
  $('#tvAttach').focus();
});
$('#tvForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const text = box.value.trim();
  box.classList.toggle('is-invalid', !text);
  if (!text) {
    box.focus();
    return;
  }
  const note = mode() === 'note';
  const was = { status: t.status, due: t.due, who: t.who, len: t.thread.length };
  t.thread.push({ kind: note ? 'note' : 'reply', by: ME.id, at: NOW, text, file });
  if (!note) {
    t.due = null;
    t.status = $('#tvAfter').value;
    if (!t.who) t.who = ME.id;
  }
  t.updated = NOW;
  box.value = '';
  box.dispatchEvent(new Event('input'));
  $('#tvFile').value = '';
  file = '';
  render($('#tvFileName'), '');
  drawAll();
  toast(note ? 'Note added' : `Reply sent to ${c.name}. The ticket is now ${STATUS_NAME[t.status].toLowerCase()}`, {
    undo: () => {
      t.thread.length = was.len;
      Object.assign(t, { status: was.status, due: was.due, who: was.who });
      drawAll();
    },
  });
});
box.addEventListener('input', () => box.value.trim() && box.classList.remove('is-invalid'));

/* ---------- Properties ---------- */
STATUSES.forEach(([id, name]) => $('#tvStatus').append(new Option(name, id)));
PRIS.forEach(([id, name]) => $('#tvPri').append(new Option(name, id)));
GROUPS.forEach((g) => $('#tvGroup').append(new Option(g, g)));
AGENTS.filter((a) => a.status !== 'suspended').forEach((a) => $('#tvAgent').append(new Option(a.name, a.id)));
function drawProps() {
  $('#tvStatus').value = t.status;
  $('#tvPri').value = t.pri;
  $('#tvGroup').value = t.group;
  $('#tvAgent').value = t.who || '';
}
function change(key, value, say) {
  const before = t[key];
  t[key] = value;
  t.thread.push({ kind: 'event', by: ME.id, at: NOW, textFull: `${ME.name} ${say}` });
  drawAll();
  toast(`${say[0].toUpperCase()}${say.slice(1)}`, {
    undo: () => {
      t[key] = before;
      t.thread.pop();
      drawAll();
    },
  });
}
$('#tvStatus').addEventListener('change', (e) =>
  change('status', e.target.value, `set the status to ${STATUS_NAME[e.target.value].toLowerCase()}`),
);
$('#tvPri').addEventListener('change', (e) =>
  change('pri', e.target.value, `set the priority to ${PRI_NAME[e.target.value].toLowerCase()}`),
);
$('#tvGroup').addEventListener('change', (e) => change('group', e.target.value, `moved this to ${e.target.value}`));
$('#tvAgent').addEventListener('change', (e) =>
  change('who', e.target.value || null, e.target.value ? `gave this to ${person(e.target.value).name}` : 'took the agent off'),
);
$('#tvSolve').addEventListener('click', () => {
  const solve = t.status !== 'solved';
  change('status', solve ? 'solved' : 'open', solve ? 'solved this ticket' : 'opened this ticket again');
  $('#tvSolve').focus();
});
setTags($('#tvTags'), t.tags);

/* ---------- Customer ---------- */
render(
  $('#tvCust'),
  html`${avatar(c, 'av-md')}<span
      ><a href="customer.html?id=${c.id}">${c.name}</a><small>Customer since ${when(c.since, true)}</small></span
    >`,
);
render(
  $('#tvCustContact'),
  html`<li>${icon('mail')}<a href="mailto:${c.email}">${c.email}</a></li>
    <li>${icon('phone')}<a href="tel:${c.phone.replace(/\s/g, '')}">${c.phone}</a></li>
    <li>${icon('map-pin')}<span>${c.city}, ${c.country}</span></li>`,
);
render(
  $('#tvCustFigs'),
  html`<div>
      <dt>Orders</dt>
      <dd>${c.orders}</dd>
    </div>
    <div>
      <dt>Spent</dt>
      <dd>${money(c.spent, 0)}</dd>
    </div>`,
);
render(
  $('#tvOrder'),
  t.order
    ? html`<a class="tv-order" href="order.html?id=${t.order.id}">
        <span class="tv-order-i" aria-hidden="true">${icon('package')}</span>
        <span
          ><b>Order ${t.order.no}</b><small>${when(t.order.date)} · ${plural(t.order.items, 'item')} · ${money(t.order.total)}</small></span
        >
        <span class="tv-order-s">${payTag(t.order.pay)}${shipTag(t.order.ship)}</span>
      </a>`
    : '',
);
const others = TICKETS.filter((x) => x.customer === c && x !== t);
render(
  $('#tvOther'),
  others.length
    ? html`${others.map((x) => html`<li><a href="ticket.html?id=${x.id}">${x.subject}</a><span>${statusTag(x.status)}</span></li>`)}`
    : html`<li class="tv-none">This is their only ticket</li>`,
);
shapes.apply($('#tvCust'));

/* ---------- Suggested answers ---------- */
const answers = [...ANSWERS.filter((a) => a.group === t.group), ...ANSWERS.filter((a) => a.group !== t.group)].slice(0, 3);
render(
  $('#tvAns'),
  html`${answers.map(
    (a) =>
      html`<li>
        <b>${a.title}</b>
        <p>${a.text}</p>
        <button type="button" class="btn btn-light btn-sm" data-answer="${a.id}" aria-label="Add to reply: ${a.title}">
          ${icon('reply')}Add to reply
        </button>
      </li>`,
  )}`,
);
$('#tvAns').addEventListener('click', (e) => {
  const b = e.target.closest('[data-answer]');
  if (!b) return;
  $('#tvM1').checked = true;
  setMode();
  insert(ANSWERS.find((a) => a.id === b.dataset.answer).text);
});

/* ---------- Rating ---------- */
function drawRating() {
  $('#tvRate')?.remove();
  if (!t.csat) return;
  const card = html`<article class="card tv-rate-card" id="tvRate" aria-labelledby="tvRateH">
    <div class="c-h">
      <div>
        <h2 id="tvRateH">Their rating</h2>
        <p>Sent after the ticket was solved</p>
      </div>
    </div>
    <div class="tv-rate">${stars(t.csat)}<b>${t.csat} of 5</b></div>
    <p class="tv-said">${t.csat >= 4 ? '“Quick and friendly, thank you.”' : '“It took too long to hear back.”'}</p>
  </article>`;
  $('.tv-side').append(card);
}

function drawAll() {
  drawHead();
  drawThread();
  drawProps();
  drawRating();
}
setMode();
drawAll();
initTips($('.head-acts'));
