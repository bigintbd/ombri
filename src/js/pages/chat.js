/**
 * Chat: direct messages and channels with the Northwind team. Unread counts and presence in the list, messages
 * grouped by day and sender, replies, reactions, pinning, editing and deleting (with Undo), files and pictures,
 * an emoji picker, search inside a conversation, a details panel, a typing indicator and an answer from
 * whoever is online. Two panes on wide screens (details slide in below 1400px), one on phones.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-hash i-bell-off i-pin i-pin-off i-reply i-pencil i-trash-2 i-copy i-check i-check-check
 * i-smile-plus i-ellipsis i-file-text i-file-spreadsheet i-download i-x i-users i-mail i-map-pin
 * i-clock i-log-out i-corner-up-left
 */
import { TODAY, time, plural } from '../apps/shop.js';
import { TEAM, ME, person, face, role, STATUS_LABEL } from '../apps/team.js';
import { openFile, saveFile } from '../apps/files.js';
import { drawing } from '../apps/art.js';
import { fold } from '../apps/ui.js';

const { dom, toast, shapes, initTips } = window.Ombri;
const { $, html, render, icon, esc } = dom;
const { Offcanvas, Modal } = window.bootstrap;

/* ---------- Data ---------- */
const at = (daysAgo, h, m = 0) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - daysAgo, h, m);
const NOW = at(0, 15, 4);
let seq = 0;
const msg = (by, date, text, o = {}) => ({
  id: `x${++seq}`,
  by: person(by),
  at: date,
  text,
  reacts: o.reacts || {},
  reply: o.reply || null,
  files: o.files || [],
  pic: o.pic || null,
  edited: false,
  gone: false,
});
const R = (emoji, ...who) => ({ [emoji]: who });

const CONVS = [
  {
    id: 'mia',
    kind: 'dm',
    who: person('u2'),
    unread: 2,
    msgs: [
      msg('u2', at(1, 9, 2), 'Morning! Did you see the courier changed the collection to 15:00 on Monday?'),
      msg('u1', at(1, 9, 14), 'Just saw it. That works, the warehouse finishes packing at 14:00 anyway.'),
      msg('u2', at(1, 9, 15), 'Perfect. I’ll tell Tom.', { reacts: R('👍', 'u1') }),
      msg('u1', at(1, 16, 40), 'Can you look at the Christmas rota before it goes out? I put Jordan on the 28th but he asked to swap.'),
      msg('u2', at(1, 16, 52), 'Swapped him with Noor, she was happy to. Rota is in your inbox.'),
      msg('u2', at(0, 8, 31), 'The new linen throw photos came out really well', {
        pic: { tone: 'sw-sand', label: 'Linen throw on the sofa', of: 'Wool throw' },
      }),
      msg('u2', at(0, 8, 32), 'Shall I put them live today or wait for the January sale?'),
    ],
  },
  {
    id: 'warehouse',
    kind: 'ch',
    name: 'warehouse',
    about: 'Picking, packing, stock counts and the loading bay',
    members: ['u1', 'u2', 'u7', 'u8', 'u3'],
    unread: 5,
    pin: null,
    msgs: [
      msg('u7', at(2, 7, 5), 'Stock count is on Thursday from 07:00. Bring warm clothes, the heating in bay 3 is still broken 🥶'),
      msg('u8', at(2, 7, 20), 'Rotterdam will count on Friday instead, we have a delivery on Thursday.', { reacts: R('👍', 'u7', 'u1') }),
      msg('u7', at(1, 13, 10), 'Packing list for Monday’s collection', {
        files: [{ name: 'Collection-21-Dec.xlsx', size: '38 KB', kind: 'sheet' }],
      }),
      msg('u3', at(1, 13, 25), 'The ash bookshelves are a week late, Fjordwood says the 6th now.'),
      msg('u7', at(0, 9, 48), '64 parcels and 2 pallets ready for Monday 📦', { reacts: R('🎉', 'u2', 'u1', 'u3') }),
      msg('u8', at(0, 10, 2), 'We are out of the large boxes in Rotterdam, can Leeds send 200?'),
      msg('u7', at(0, 10, 9), 'Sending 250 on Monday’s van.'),
      msg('u2', at(0, 11, 30), 'One cedar candle arrived broken again. Can we add a second layer of paper around the jars?'),
      msg('u7', at(0, 11, 41), 'Yes, starting today. I’ll put a note on the packing table.', { reply: 'prev', reacts: R('❤️', 'u2') }),
    ],
  },
  {
    id: 'jordan',
    kind: 'dm',
    who: person('u5'),
    unread: 0,
    msgs: [
      msg('u5', at(3, 17, 2), 'Weekend handover is in the support inbox. Nothing urgent.'),
      msg('u1', at(3, 17, 10), 'Thanks Jordan, have a good weekend!'),
      msg('u5', at(0, 12, 5), 'A customer asked if we can wrap 60 candles for a corporate order. Can we?'),
      msg('u1', at(0, 12, 20), 'Yes, give it a week. I’ll answer the email.', { reacts: R('🙏', 'u5') }),
    ],
  },
  {
    id: 'support',
    kind: 'ch',
    name: 'support',
    about: 'Customer questions, refunds and the help centre',
    members: ['u1', 'u5', 'u6', 'u10', 'u14'],
    unread: 0,
    muted: false,
    msgs: [
      msg('u6', at(1, 10, 0), 'Three refunds over $200 are waiting for Alex.'),
      msg('u10', at(1, 10, 6), 'The returns template now says 30 days, not 14. Updated in the help centre too.', {
        reacts: R('👍', 'u6', 'u5'),
      }),
      msg('u5', at(0, 9, 12), 'Busy morning: 31 chats, average answer in 2 minutes 💪', { reacts: R('🔥', 'u1', 'u6') }),
    ],
  },
  {
    id: 'chloe',
    kind: 'dm',
    who: person('u12'),
    unread: 1,
    msgs: [
      msg('u12', at(1, 10, 40), 'Sent you the January sale emails. The last call one is my favourite.', {
        files: [{ name: 'January-sale-emails.pdf', size: '1.8 MB', kind: 'pdf' }],
      }),
      msg('u12', at(0, 14, 50), 'Could you look today? The early access one needs to be scheduled by Wednesday.'),
    ],
  },
  {
    id: 'marketing',
    kind: 'ch',
    name: 'marketing',
    about: 'Campaigns, the newsletter and social posts',
    members: ['u1', 'u12', 'u4', 'u2'],
    unread: 0,
    msgs: [
      msg('u4', at(2, 15, 0), 'Spring photos are done, 48 in all. Folder link is in the email.', {
        pic: { tone: 'sw-moss', label: 'Spring cover', of: 'Terracotta planter' },
      }),
      msg('u12', at(2, 15, 20), 'They look amazing 😍'),
    ],
  },
  {
    id: 'kenji',
    kind: 'dm',
    who: person('u11'),
    unread: 0,
    msgs: [
      msg('u11', at(3, 9, 30), 'Checkout is 0.9 seconds faster on phones now.'),
      msg('u1', at(3, 9, 35), 'Brilliant work, thank you!', { reacts: R('🙌', 'u11') }),
    ],
  },
  {
    id: 'general',
    kind: 'ch',
    name: 'general',
    about: 'Everyone at Northwind',
    members: TEAM.filter((p) => !['invited', 'suspended'].includes(p.status)).map((p) => p.id),
    unread: 0,
    muted: true,
    msgs: [
      msg('u2', at(4, 12, 0), 'Christmas lunch is on the 23rd at 13:00, the place by the canal 🎄', {
        reacts: R('🎉', 'u1', 'u3', 'u4', 'u5', 'u7'),
      }),
      msg('u3', at(4, 12, 10), 'I’ll be back from Frankfurt that morning, save me a seat.'),
    ],
  },
  {
    id: 'leo',
    kind: 'dm',
    who: person('u3'),
    unread: 0,
    msgs: [msg('u3', at(6, 11, 15), 'Travel plan for the fair is in your inbox.'), msg('u1', at(6, 11, 30), 'Got it, looks good.')],
  },
  {
    id: 'ben',
    kind: 'dm',
    who: person('u9'),
    unread: 0,
    msgs: [
      msg('u9', at(1, 17, 5), 'November VAT return is ready for you to check.', {
        files: [{ name: 'VAT-return-November-2026.xlsx', size: '88 KB', kind: 'sheet' }],
      }),
    ],
  },
];
CONVS.forEach((c) =>
  c.msgs.forEach((m, i) => {
    if (m.reply === 'prev') m.reply = c.msgs[i - 1].id;
  }),
);
CONVS.find((c) => c.id === 'warehouse').pin = CONVS.find((c) => c.id === 'warehouse').msgs[0].id;
const ANSWERS = {
  u2: ['Great, thanks!', 'On it.', 'Let’s go live today then 🙌', 'Sounds good to me.'],
  u5: ['Thanks!', 'Will do.', 'Perfect, I’ll tell the customer.'],
  u11: ['👍', 'Happy to help.', 'I’ll look after lunch.'],
  u7: ['Noted.', 'Done ✅'],
};
const EMOJI = [
  ['👍', 'thumbs up'],
  ['❤️', 'heart'],
  ['😂', 'laughing'],
  ['🎉', 'party'],
  ['🙌', 'raised hands'],
  ['🙏', 'thank you'],
  ['🔥', 'fire'],
  ['👀', 'eyes'],
  ['✅', 'done'],
  ['😍', 'love it'],
  ['😊', 'smile'],
  ['🤔', 'thinking'],
  ['😅', 'phew'],
  ['😬', 'awkward'],
  ['🥶', 'cold'],
  ['💪', 'strong'],
  ['📦', 'parcel'],
  ['🚚', 'van'],
  ['🎄', 'tree'],
  ['☕', 'coffee'],
  ['🕯️', 'candle'],
  ['🛋️', 'sofa'],
  ['💡', 'idea'],
  ['⚠️', 'warning'],
];
const QUICK = ['👍', '❤️', '😂', '🎉'];

/* ---------- State ---------- */
const state = { open: null, chip: 'all', q: '', quote: null, editing: null, uploads: [], find: [], findAt: -1, me: 'on' };
const chatEl = $('#chat');
const info = Offcanvas.getOrCreateInstance($('#cInfo'));
const narrow = () => window.matchMedia('(width < 768px)').matches;
const title = (c) => (c.kind === 'dm' ? c.who.name : `#${c.name}`);
const last = (c) => [...c.msgs].reverse().find((m) => !m.gone);
const dayName = (d) => {
  const diff = Math.round(
    (new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5,
  );
  if (diff === 0) return 'Today';
  if (diff === 1) return 'Yesterday';
  return d.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });
};
const short = (d) => {
  const n = dayName(d);
  return n === 'Today' ? time(d) : n === 'Yesterday' ? 'Yesterday' : d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
};
const chIcon = (c, size = 'av-sm') => html`<span class="av ${size} ch-hash" aria-hidden="true">${icon('hash', 'sm')}</span>`;
const fileIcon = { pdf: 'file-text', image: 'image', sheet: 'file-spreadsheet' };
const preview = (m) => (m.text || (m.pic ? 'Sent a picture' : m.files.length ? `Sent ${m.files[0].name}` : '')).replace(/\n/g, ' ');

/* ---------- Conversation list ---------- */
const CHIPS = [
  ['all', 'All', () => true],
  ['unread', 'Unread', (c) => c.unread > 0],
  ['dm', 'People', (c) => c.kind === 'dm'],
  ['ch', 'Channels', (c) => c.kind === 'ch'],
];
function drawList() {
  const q = fold(state.q.trim());
  const pool = CONVS.filter((c) => !q || fold(`${title(c)} ${c.kind === 'dm' ? c.who.team : c.about}`).includes(q));
  const shown = pool.filter(CHIPS.find(([k]) => k === state.chip)[2]).sort((a, b) => last(b).at - last(a).at);
  const total = CONVS.filter((c) => !c.muted).reduce((s, c) => s + c.unread, 0);
  $('#cUnread').textContent = total ? `${total} unread` : 'All caught up';
  render(
    $('#cChips'),
    html`${CHIPS.map(([k, label, test]) => html`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">${label}<small>${pool.filter(test).length}</small></button>`)}`,
  );
  const item = (c) => {
    const m = last(c);
    const mine = m.by === ME;
    return html`<li>
      <button
        type="button"
        class="ch-conv ${c.unread ? 'is-unread' : ''}"
        data-conv="${c.id}"
        aria-current="${state.open === c ? 'true' : 'false'}"
      >
        ${c.kind === 'dm' ? face(c.who, '', true) : chIcon(c, '')}
        <span class="ch-ct"
          ><b
            >${title(c)}${c.muted ? html`<span class="ch-muted">${icon('bell-off')}<span class="visually-hidden">, muted</span></span>` : ''}</b
          ><time datetime="${m.at.toISOString()}">${short(m.at)}</time></span
        >
        <span class="ch-cp">${mine ? 'You: ' : c.kind === 'ch' ? `${m.by.first}: ` : ''}${preview(m)}</span>
        ${c.unread ? html`<span class="ch-badge ${c.muted ? 'is-muted' : ''}">${c.unread}<span class="visually-hidden"> unread</span></span>` : ''}
      </button>
    </li>`;
  };
  const dms = shown.filter((c) => c.kind === 'dm');
  const chs = shown.filter((c) => c.kind === 'ch');
  render(
    $('#cConvs'),
    shown.length
      ? html`${
          chs.length
            ? html`<h3 class="ch-sec">Channels</h3>
                <ul class="ch-convs">
                  ${chs.map(item)}
                </ul>`
            : ''
        }${
          dms.length
            ? html`<h3 class="ch-sec">Direct messages</h3>
                <ul class="ch-convs">
                  ${dms.map(item)}
                </ul>`
            : ''
        }`
      : html`<div class="empty ch-none">
          <span class="empty-pic" data-scene="search"></span><b>No one by that name</b>
          <p>Start a new chat to talk to someone new.</p>
        </div>`,
  );
  shapes.apply($('#cConvs'));
}
$('#cConvs').addEventListener('click', (e) => {
  const b = e.target.closest('[data-conv]');
  if (b) openConv(CONVS.find((c) => c.id === b.dataset.conv));
});
$('#cChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-chip]');
  if (!b) return;
  state.chip = b.dataset.chip;
  drawList();
  $(`#cChips [data-chip="${state.chip}"]`).focus();
});
$('#cQ').addEventListener('input', (e) => {
  state.q = e.target.value;
  drawList();
});

/* ---------- One conversation ---------- */
function openConv(c, focus = true) {
  const firstNew = c.unread ? c.msgs[c.msgs.length - c.unread].id : null;
  state.open = c;
  state.quote = null;
  state.editing = null;
  closeFind();
  c.unread = 0;
  chatEl.dataset.view = 'main';
  history.replaceState(null, '', `#${c.id}`);
  drawList();
  drawHead();
  drawMsgs(firstNew);
  drawInfo();
  drawQuote();
  if (focus) $(narrow() ? '#cTitle' : '#cText').focus();
}
function drawHead() {
  const c = state.open;
  render($('#cFace'), c.kind === 'dm' ? face(c.who, '', true) : chIcon(c, ''));
  shapes.apply($('#cFace'));
  $('#cTitle').textContent = title(c);
  $('#cSub').textContent =
    c.kind === 'dm'
      ? `${STATUS_LABEL[c.who.status]}${c.who.status === 'online' ? '' : `, last seen ${c.who.last.toLowerCase()}`} · ${role(c.who.role).name}`
      : `${plural(c.members.length, 'member')} · ${c.about}`;
  $('#cText').placeholder = `Message ${title(c)}`;
  $('#cCall').hidden = c.kind === 'ch';
  const pin = c.pin && c.msgs.find((m) => m.id === c.pin && !m.gone);
  $('#cPin').hidden = !pin;
  if (pin) render($('#cPin'), html`${icon('pin')}<span><b>Pinned by ${pin.by === ME ? 'you' : pin.by.first}</b> ${preview(pin)}</span>`);
}
function drawMsgs(firstNew = null) {
  const c = state.open;
  const out = [];
  let day = '';
  let prev = null;
  const terms = state.find.length ? fold($('#cFind').value.trim()) : '';
  c.msgs.forEach((m) => {
    const d = dayName(m.at);
    if (d !== day) {
      out.push(html`<li class="ch-day"><span>${d}</span></li>`);
      day = d;
      prev = null;
    }
    if (m.id === firstNew) out.push(html`<li class="ch-new"><span>New messages</span></li>`);
    const mine = m.by === ME;
    const joined = prev && prev.by === m.by && m.at - prev.at < 6 * 6e4 && m.id !== firstNew;
    prev = m;
    const quote = m.reply && c.msgs.find((x) => x.id === m.reply);
    const text = m.gone ? '' : esc(m.text).replace(/\n/g, '<br>');
    const marked =
      terms && text ? text.replace(new RegExp(`(${terms.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})`, 'gi'), '<mark>$1</mark>') : text;
    out.push(
      html`<li
        class="ch-msg ${mine ? 'is-me' : ''} ${joined ? 'is-joined' : ''} ${m.gone ? 'is-gone' : ''} ${state.find.includes(m.id) && state.find[state.findAt] === m.id ? 'is-hit' : ''}"
        id="msg-${m.id}"
        data-msg="${m.id}"
      >
        ${joined || mine ? html`<span class="ch-gap" aria-hidden="true"></span>` : face(m.by, 'av-sm')}
        <div class="ch-b">
          ${joined ? '' : html`<p class="ch-by"><b>${mine ? 'You' : m.by.name}</b><time datetime="${m.at.toISOString()}">${time(m.at)}</time></p>`}
          ${quote && !m.gone ? html`<button type="button" class="ch-q" data-jump="${quote.id}"><b>${quote.by === ME ? 'You' : quote.by.first}</b><span>${quote.gone ? 'Message deleted' : preview(quote)}</span></button>` : ''}
          ${m.gone ? html`<p class="ch-t ch-del">${icon('trash-2')}Message deleted</p>` : ''}
          ${m.text && !m.gone ? html`<p class="ch-t">${dom.raw(marked)}${m.edited ? html`<small class="ch-ed">(edited)</small>` : ''}</p>` : ''}
          ${
            m.pic && !m.gone
              ? html`<figure class="ch-pic art ${m.pic.tone}">
                  <span class="art-b"></span>${dom.raw(drawing({ name: m.pic.of }))}
                  <figcaption>${m.pic.label}</figcaption>
                </figure>`
              : ''
          }
          ${
            m.files.length && !m.gone
              ? html`<ul class="mail-files ch-files">
                  ${m.files.map(
                    (f) =>
                      html`<li>
                        <span class="mail-fi ${f.kind}" aria-hidden="true">${icon(fileIcon[f.kind])}</span
                        ><button type="button" class="mail-fn" data-see="${f.name}"><b>${f.name}</b><small>${f.size}</small></button
                        ><button type="button" class="btn btn-light btn-icon btn-sm" data-get="${f.name}" aria-label="Download ${f.name}">
                          ${icon('download')}
                        </button>
                      </li>`,
                  )}
                </ul>`
              : ''
          }
          ${
            Object.keys(m.reacts).length && !m.gone
              ? html`<div class="ch-reacts">
                  ${Object.entries(m.reacts).map(
                    ([e, who]) =>
                      html`<button
                        type="button"
                        class="ch-react"
                        data-react="${e}"
                        aria-pressed="${who.includes(ME.id)}"
                        title="${who.map((id) => (id === ME.id ? 'You' : person(id).first)).join(', ')}"
                      >
                        <span aria-hidden="true">${e}</span><b>${who.length}</b
                        ><span class="visually-hidden"
                          >: ${who.length} ${EMOJI.find(([x]) => x === e)?.[1] || 'reactions'}. Add or remove yours.</span
                        >
                      </button>`,
                  )}
                </div>`
              : ''
          }
          ${mine && c.kind === 'dm' && !m.gone && m === last(c) ? html`<small class="ch-seen">${icon(m.at < NOW ? 'check-check' : 'check')}${m.at < NOW ? 'Seen' : 'Sent'}</small>` : ''}
        </div>
        ${
          m.gone
            ? ''
            : html`<div class="ch-acts" role="toolbar" aria-label="Message actions">
                ${QUICK.map((e) => html`<button type="button" data-react="${e}" aria-label="React with ${EMOJI.find(([x]) => x === e)[1]}"><span aria-hidden="true">${e}</span></button>`)}
                <button type="button" data-act="reply" aria-label="Reply">${icon('reply')}</button>
                <span class="dropdown">
                  <button type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="More actions">
                    ${icon('ellipsis')}
                  </button>
                  <span class="dropdown-menu dropdown-menu-end">
                    <button type="button" class="dropdown-item" data-act="copy">${icon('copy')}Copy text</button>
                    <button type="button" class="dropdown-item" data-act="pin">
                      ${icon(c.pin === m.id ? 'pin-off' : 'pin')}${c.pin === m.id ? 'Unpin' : 'Pin to the top'}
                    </button>
                    ${mine ? html`<button type="button" class="dropdown-item" data-act="edit">${icon('pencil')}Edit</button><button type="button" class="dropdown-item pop-danger" data-act="delete">${icon('trash-2')}Delete</button>` : ''}
                  </span>
                </span>
              </div>`
        }
      </li>`,
    );
  });
  render($('#cMsgs'), html`${out}`);
  shapes.apply($('#cMsgs'));
  const box = $('#cMsgs');
  const target = firstNew ? $('.ch-new', box) : null;
  box.scrollTop = target ? target.offsetTop - 24 : box.scrollHeight;
}
function drawInfo() {
  const c = state.open;
  const files = c.msgs.filter((m) => !m.gone).flatMap((m) => m.files.map((f) => ({ ...f, by: m.by, at: m.at })));
  const pics = c.msgs.filter((m) => m.pic && !m.gone);
  const head =
    c.kind === 'dm'
      ? html`<div class="ch-who">
          ${face(c.who, 'av-xl', true)}<b>${c.who.name}</b><small>${role(c.who.role).name} · ${c.who.team}</small>
          <ul class="contact-list">
            <li>${icon('mail')}<a href="mailto:${c.who.email}">${c.who.email}</a></li>
            <li>${icon('map-pin')}<span>${c.who.place}</span></li>
            <li>
              ${icon('clock')}<span>${STATUS_LABEL[c.who.status]}${c.who.status === 'online' ? '' : `, ${c.who.last.toLowerCase()}`}</span>
            </li>
          </ul>
        </div>`
      : html`<div class="ch-who">${chIcon(c, 'av-xl')}<b>#${c.name}</b><small>${c.about}</small></div>
          <h3 class="side-h">Members <small>${c.members.length}</small></h3>
          <ul class="ppl-list">
            ${c.members.slice(0, 6).map((id) => {
              const p = person(id);
              return html`<li>
                ${face(p, 'av-sm', true)}<span class="mini-t"
                  ><b>${p === ME ? `${p.name} (you)` : p.name}</b><small>${role(p.role).name}</small></span
                >
              </li>`;
            })}
          </ul>
          ${c.members.length > 6 ? html`<p class="ch-more">and ${plural(c.members.length - 6, 'more person', 'more people')}</p>` : ''}`;
  render(
    $('#cInfoB'),
    html`${head}
      <div class="sw-rows">
        <div class="sw-row">
          <label for="cMute"><b>Mute</b><small>No sound or badge for new messages</small></label>
          <div class="form-check form-switch">
            <input class="form-check-input" type="checkbox" role="switch" id="cMute" ${c.muted ? dom.raw('checked') : ''} />
          </div>
        </div>
      </div>
      <h3 class="side-h">Pictures <small>${pics.length}</small></h3>
      ${pics.length ? html`<div class="ch-pics">${pics.map((m) => html`<button type="button" class="art ${m.pic.tone}" data-jump="${m.id}" aria-label="Show ${m.pic.label}"><span class="art-b"></span>${dom.raw(drawing({ name: m.pic.of }))}</button>`)}</div>` : html`<p class="ch-more">No pictures yet</p>`}
      <h3 class="side-h">Files <small>${files.length}</small></h3>
      ${
        files.length
          ? html`<ul class="mail-files ch-files">
              ${files.map(
                (f) =>
                  html`<li>
                    <span class="mail-fi ${f.kind}" aria-hidden="true">${icon(fileIcon[f.kind])}</span
                    ><span class="mail-fn"><b>${f.name}</b><small>${f.size} · ${f.by === ME ? 'you' : f.by.first}</small></span>
                  </li>`,
              )}
            </ul>`
          : html`<p class="ch-more">No files yet</p>`
      }
      ${c.kind === 'ch' ? html`<button type="button" class="btn btn-outline-critical btn-sm w-100 mt-4" id="cLeave">${icon('log-out')}Leave #${c.name}</button>` : ''}`,
  );
  shapes.apply($('#cInfoB'));
}
$('#cInfoB').addEventListener('change', (e) => {
  if (e.target.id !== 'cMute') return;
  state.open.muted = e.target.checked;
  drawList();
  toast(e.target.checked ? `${title(state.open)} muted` : `${title(state.open)} unmuted`);
});
$('#cInfoB').addEventListener('click', (e) => {
  const j = e.target.closest('[data-jump]');
  if (j) {
    info.hide();
    jump(j.dataset.jump);
  }
  if (e.target.closest('#cLeave')) {
    const c = state.open;
    const i = CONVS.indexOf(c);
    CONVS.splice(i, 1);
    info.hide();
    openConv(CONVS[0], false);
    toast(`You left #${c.name}`, {
      undo: () => {
        CONVS.splice(i, 0, c);
        openConv(c, false);
      },
    });
  }
});
function jump(id) {
  const el = $(`#msg-${id}`);
  if (!el) return;
  el.scrollIntoView({ block: 'center', behavior: dom.reducedMotion?.() ? 'auto' : 'smooth' });
  el.classList.add('is-flash');
  setTimeout(() => el.classList.remove('is-flash'), 1400);
}

/* ---------- Acting on a message ---------- */
const byId = (id) => state.open.msgs.find((m) => m.id === id);
function react(m, e) {
  const who = m.reacts[e] || [];
  m.reacts[e] = who.includes(ME.id) ? who.filter((x) => x !== ME.id) : [...who, ME.id];
  if (!m.reacts[e].length) delete m.reacts[e];
  keep(() => drawMsgs());
}
function keep(fn) {
  const box = $('#cMsgs');
  const top = box.scrollTop;
  fn();
  box.scrollTop = top;
}
$('#cMsgs').addEventListener('click', (e) => {
  const li = e.target.closest('[data-msg]');
  if (!li) return;
  const m = byId(li.dataset.msg);
  const r = e.target.closest('[data-react]');
  const a = e.target.closest('[data-act]');
  const j = e.target.closest('[data-jump]');
  const g = e.target.closest('[data-get]');
  const see = e.target.closest('[data-see]');
  if (g) return saveFile(m.files.find((f) => f.name === g.dataset.get));
  if (see)
    return openFile(
      $('#cFileBox'),
      m.files.find((f) => f.name === see.dataset.see),
      `from ${m.by.first} at ${time(m.at)}`,
    );
  if (j) return jump(j.dataset.jump);
  if (r) return react(m, r.dataset.react);
  if (!a) return;
  const c = state.open;
  if (a.dataset.act === 'reply') {
    state.quote = m;
    state.editing = null;
    drawQuote();
    $('#cText').focus();
  } else if (a.dataset.act === 'copy') {
    navigator.clipboard?.writeText(m.text).catch(() => {});
    toast('Text copied');
  } else if (a.dataset.act === 'pin') {
    c.pin = c.pin === m.id ? null : m.id;
    drawHead();
    keep(() => drawMsgs());
    toast(c.pin ? 'Pinned to the top' : 'Unpinned');
  } else if (a.dataset.act === 'edit') startEdit(m);
  else if (a.dataset.act === 'delete') {
    m.gone = true;
    keep(() => drawMsgs());
    drawList();
    drawHead();
    toast('Message deleted', {
      undo: () => {
        m.gone = false;
        keep(() => drawMsgs());
        drawList();
        drawHead();
      },
    });
  }
});
$('#cPin').addEventListener('click', () => jump(state.open.pin));

/* ---------- Writing ---------- */
const text = $('#cText');
function drawQuote() {
  const q = state.quote || state.editing;
  $('#cQuote').hidden = !q;
  if (q)
    render(
      $('#cQuoteT'),
      html`${icon(state.editing ? 'pencil' : 'corner-up-left')}<b
          >${state.editing ? 'Editing your message' : `Replying to ${q.by === ME ? 'yourself' : q.by.first}`}</b
        ><span>${preview(q)}</span>`,
    );
}
function startEdit(m) {
  state.editing = m;
  state.quote = null;
  text.value = m.text;
  text.dispatchEvent(new Event('input', { bubbles: true }));
  drawQuote();
  text.focus();
}
$('#cQuoteX').addEventListener('click', () => {
  if (state.editing) {
    text.value = '';
    text.dispatchEvent(new Event('input', { bubbles: true }));
  }
  state.quote = null;
  state.editing = null;
  drawQuote();
  text.focus();
});
function drawUploads() {
  render(
    $('#cUp'),
    html`${state.uploads.map(
      (f, i) =>
        html`<li>
          <span class="mail-fi ${f.kind}" aria-hidden="true">${icon(fileIcon[f.kind])}</span
          ><span class="mail-fn"><b>${f.name}</b><small>${f.size}</small></span
          ><button type="button" class="btn btn-light btn-icon btn-sm" data-unup="${i}" aria-label="Remove ${f.name}">${icon('x')}</button>
        </li>`,
    )}`,
  );
}
$('#cFile').addEventListener('change', (e) => {
  [...e.target.files].forEach((f) => {
    const kind = f.type.startsWith('image') ? 'image' : /sheet|excel|csv/.test(f.type) ? 'sheet' : 'pdf';
    state.uploads.push({
      name: f.name,
      size: f.size > 1e6 ? `${(f.size / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1e3))} KB`,
      kind,
    });
  });
  e.target.value = '';
  drawUploads();
});
$('#cUp').addEventListener('click', (e) => {
  const b = e.target.closest('[data-unup]');
  if (!b) return;
  state.uploads.splice(Number(b.dataset.unup), 1);
  drawUploads();
  text.focus();
});
render(
  $('#cEmoji'),
  html`${EMOJI.map(([e, name]) => html`<button type="button" data-emoji="${e}" aria-label="${name}"><span aria-hidden="true">${e}</span></button>`)}`,
);
$('#cEmoji').addEventListener('click', (e) => {
  const b = e.target.closest('[data-emoji]');
  if (!b) return;
  const s = text.selectionStart ?? text.value.length;
  text.value = text.value.slice(0, s) + b.dataset.emoji + text.value.slice(text.selectionEnd ?? s);
  text.dispatchEvent(new Event('input', { bubbles: true }));
  text.focus();
  text.setSelectionRange(s + b.dataset.emoji.length, s + b.dataset.emoji.length);
});
let clock = 0;
const nextTime = () => new Date(NOW.getTime() + ++clock * 6e4);
function send() {
  const c = state.open;
  const value = text.value.trim();
  if (state.editing) {
    if (!value) return;
    state.editing.text = value;
    state.editing.edited = true;
    state.editing = null;
  } else {
    if (!value && !state.uploads.length) return;
    c.msgs.push({ ...msg('u1', nextTime(), value, { files: state.uploads.slice() }), reply: state.quote?.id || null });
    state.quote = null;
    state.uploads = [];
    answer(c);
  }
  text.value = '';
  text.dispatchEvent(new Event('input', { bubbles: true }));
  drawQuote();
  drawUploads();
  drawMsgs();
  drawList();
  drawInfo();
}
let typing;
function answer(c) {
  if (c.kind !== 'dm' || c.who.status !== 'online' || !ANSWERS[c.who.id]) return;
  clearTimeout(typing);
  typing = setTimeout(() => {
    if (state.open !== c) return;
    render($('#cTyping'), html`<span class="ch-dots" aria-hidden="true"><i></i><i></i><i></i></span>${c.who.first} is typing…`);
    typing = setTimeout(() => {
      $('#cTyping').textContent = '';
      const list = ANSWERS[c.who.id];
      c.msgs.push(msg(c.who.id, nextTime(), list[c.msgs.length % list.length]));
      if (state.open === c) drawMsgs();
      else c.unread += 1;
      drawList();
    }, 1600);
  }, 700);
}
$('#cForm').addEventListener('submit', (e) => {
  e.preventDefault();
  send();
});
text.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    send();
  } else if (e.key === 'ArrowUp' && !text.value) {
    const mine = [...state.open.msgs].reverse().find((m) => m.by === ME && !m.gone && m.text);
    if (mine) {
      e.preventDefault();
      startEdit(mine);
    }
  } else if (e.key === 'Escape' && (state.quote || state.editing)) $('#cQuoteX').click();
});

/* ---------- Search inside a conversation ---------- */
function closeFind() {
  $('#cFindBar').hidden = true;
  $('#cFindOn').setAttribute('aria-expanded', 'false');
  $('#cFind').value = '';
  state.find = [];
  state.findAt = -1;
  $('#cFindN').textContent = '';
}
$('#cFindOn').addEventListener('click', () => {
  const on = $('#cFindBar').hidden;
  if (!on) {
    closeFind();
    keep(() => drawMsgs());
    return;
  }
  $('#cFindBar').hidden = false;
  $('#cFindOn').setAttribute('aria-expanded', 'true');
  $('#cFind').focus();
});
$('#cFindOff').addEventListener('click', () => {
  closeFind();
  keep(() => drawMsgs());
  $('#cFindOn').focus();
});
function findGo(step) {
  if (!state.find.length) return;
  state.findAt = (state.findAt + step + state.find.length) % state.find.length;
  $('#cFindN').textContent = `${state.findAt + 1} of ${state.find.length}`;
  keep(() => drawMsgs());
  jump(state.find[state.findAt]);
}
$('#cFind').addEventListener('input', (e) => {
  const q = fold(e.target.value.trim());
  state.find = q ? state.open.msgs.filter((m) => !m.gone && fold(m.text).includes(q)).map((m) => m.id) : [];
  state.findAt = state.find.length - 1;
  $('#cFindN').textContent = q ? (state.find.length ? `${state.find.length} of ${state.find.length}` : 'No matches') : '';
  keep(() => drawMsgs());
  if (state.find.length) jump(state.find[state.findAt]);
});
$('#cFind').addEventListener('keydown', (e) => {
  if (e.key === 'Enter') {
    e.preventDefault();
    findGo(e.shiftKey ? 1 : -1);
  } else if (e.key === 'Escape') $('#cFindOff').click();
});
$('#cFindPrev').addEventListener('click', () => findGo(-1));
$('#cFindNext').addEventListener('click', () => findGo(1));

/* ---------- Head buttons, status and new chats ---------- */
$('#cBack').addEventListener('click', () => {
  const id = state.open.id;
  chatEl.dataset.view = 'list';
  $(`[data-conv="${id}"]`)?.focus();
});
/* ---------- Calls: ringing, then a live call with a timer, or no answer ---------- */
const call = { kind: 'voice', conv: null, live: false, secs: 0, ring: 0, tick: 0 };
const callBox = $('#cCallBox');
const mmss = (n) => `${String(Math.floor(n / 60)).padStart(2, '0')}:${String(n % 60).padStart(2, '0')}`;
const spoken = (n) => (n < 60 ? `${n} s` : `${Math.floor(n / 60)} min ${n % 60} s`);
function setPressed(b, on, onLabel, offLabel, onIcon, offIcon) {
  b.setAttribute('aria-pressed', String(on));
  render($('span', b), on ? onLabel : offLabel);
  $('use', b).setAttribute('href', `#i-${on ? onIcon : offIcon}`);
}
function startCall(kind) {
  const c = state.open;
  if (!c) return;
  clearTimeout(call.ring);
  clearInterval(call.tick);
  Object.assign(call, { kind, conv: c, live: false, secs: 0 });
  const people = c.kind === 'dm' ? [c.who] : c.members.map(person).filter((p) => p && p !== ME);
  callBox.dataset.kind = kind;
  callBox.classList.remove('is-live', 'is-missed');
  render(
    $('#ccWho'),
    c.kind === 'dm'
      ? html`<span class="ch-call-ring">${face(c.who, 'av-xxl')}</span>`
      : html`<span class="avs avs-lg">${people.slice(0, 4).map((p) => face(p, 'av-lg'))}</span
          >${people.length > 4 ? html`<small>and ${people.length - 4} more</small>` : ''}`,
  );
  render($('#ccGrid'), html`${people.slice(0, 6).map((p) => html`<div class="ch-tile">${face(p, 'av-xl')}<span>${p.first}</span></div>`)}`);
  $('#ccGrid').hidden = true;
  $('#ccSelf').hidden = true;
  render($('#ccName'), `${kind === 'video' ? 'Video call' : 'Call'} with ${title(c)}`);
  render($('#ccState'), c.kind === 'dm' ? `Calling ${c.who.first}…` : `Calling ${plural(people.length, 'person', 'people')}…`);
  $('#ccCam').hidden = kind !== 'video';
  $('#ccShare').hidden = kind !== 'video';
  $('#ccHand').hidden = c.kind === 'dm';
  setPressed($('#ccMute'), false, 'Unmute', 'Mute', 'mic-off', 'mic');
  setPressed($('#ccCam'), true, 'Camera', 'Camera off', 'video', 'video-off');
  setPressed($('#ccShare'), false, 'Stop sharing', 'Share screen', 'monitor-up', 'monitor');
  setPressed($('#ccHand'), false, 'Lower hand', 'Raise hand', 'hand', 'hand');
  $('#ccMiss').hidden = true;
  $('.ch-call-ctl').hidden = false;
  Modal.getOrCreateInstance(callBox).show();
  const answers = c.kind === 'ch' || ['online', 'away'].includes(c.who.status);
  call.ring = setTimeout(answers ? connect : missed, answers ? 2400 : 5200);
}
function connect() {
  call.live = true;
  callBox.classList.add('is-live');
  if (call.kind === 'video') {
    $('#ccGrid').hidden = false;
    $('#ccSelf').hidden = false;
  }
  render($('#ccState'), mmss(0));
  call.tick = setInterval(() => {
    call.secs += 1;
    render($('#ccState'), mmss(call.secs));
  }, 1000);
}
function missed() {
  callBox.classList.add('is-missed');
  render(
    $('#ccState'),
    `${call.conv.who.first} didn’t answer. ${STATUS_LABEL[call.conv.who.status]}, last seen ${call.conv.who.last.toLowerCase()}.`,
  );
  $('.ch-call-ctl').hidden = true;
  $('#ccMiss').hidden = false;
  $('#ccRetry').focus();
  call.conv.msgs.push(msg('u1', nextTime(), `Missed ${call.kind} call`));
  if (state.open === call.conv) drawMsgs();
  drawList();
}
function endCall(say = true) {
  clearTimeout(call.ring);
  clearInterval(call.tick);
  Modal.getOrCreateInstance(callBox).hide();
  if (call.live) {
    call.conv.msgs.push(msg('u1', nextTime(), `${call.kind === 'video' ? 'Video call' : 'Call'} · ${spoken(call.secs)}`));
    if (state.open === call.conv) drawMsgs();
    drawList();
    if (say) toast(`Call ended after ${spoken(call.secs)}`);
  } else if (say && !callBox.classList.contains('is-missed')) toast('Call cancelled');
  call.live = false;
}
$('#cCall').addEventListener('click', () => startCall('voice'));
$('#cVideo').addEventListener('click', () => startCall('video'));
$('#ccEnd').addEventListener('click', () => endCall());
$('#ccRetry').addEventListener('click', () => startCall(call.kind));
$('#ccWrite').addEventListener('click', () => {
  endCall(false);
  $('#cText').focus();
});
$('#ccMute').addEventListener('click', (e) => {
  const b = e.currentTarget;
  setPressed(b, b.getAttribute('aria-pressed') !== 'true', 'Unmute', 'Mute', 'mic-off', 'mic');
});
$('#ccCam').addEventListener('click', (e) => {
  const b = e.currentTarget;
  const on = b.getAttribute('aria-pressed') !== 'true';
  setPressed(b, on, 'Camera', 'Camera off', 'video', 'video-off');
  $('#ccSelf').classList.toggle('is-off', !on);
});
$('#ccShare').addEventListener('click', (e) => {
  const b = e.currentTarget;
  const on = b.getAttribute('aria-pressed') !== 'true';
  setPressed(b, on, 'Stop sharing', 'Share screen', 'monitor-up', 'monitor');
  callBox.classList.toggle('is-sharing', on);
});
$('#ccHand').addEventListener('click', (e) => {
  const b = e.currentTarget;
  const on = b.getAttribute('aria-pressed') !== 'true';
  setPressed(b, on, 'Lower hand', 'Raise hand', 'hand', 'hand');
  if (on) toast('Everyone on the call can see your hand is up');
});
callBox.addEventListener('shown.bs.modal', () => {
  shapes.apply(callBox);
  $('#ccEnd').focus();
});
const ME_TEXT = { on: 'Online', away: 'Away', busy: 'Do not disturb', off: 'Offline' };
$('#cMeMenu').addEventListener('click', (e) => {
  const b = e.target.closest('[data-me]');
  if (!b) return;
  state.me = b.dataset.me;
  $('#cMeBtn .ch-me-dot').className = `ch-me-dot ${state.me}`;
  $('#cMeTxt').textContent = ME_TEXT[state.me];
  toast(state.me === 'busy' ? 'Notifications paused until you switch back' : `You now show as ${ME_TEXT[state.me].toLowerCase()}`);
});
render(
  $('#cNewWho'),
  html`${TEAM.filter((p) => p !== ME && !['invited', 'suspended'].includes(p.status)).map((p) => html`<option value="${p.id}">${p.name} · ${role(p.role).name}</option>`)}`,
);
$('#cNewForm').addEventListener('change', (e) => {
  if (e.target.name !== 'kind') return;
  const ch = e.target.value === 'ch';
  $('#cNewDm').hidden = ch;
  $('#cNewCh').hidden = !ch;
  $('#cNewName').required = ch;
  $('#cNewName').pattern = ch ? '[a-z0-9\\-]+' : '';
});
$('#cNewForm').addEventListener('ombri:valid', () => {
  Modal.getOrCreateInstance($('#cNew')).hide();
  let c;
  if ($('#cKindCh').checked) {
    const name = $('#cNewName').value.trim().toLowerCase();
    c = CONVS.find((x) => x.kind === 'ch' && x.name === name);
    if (!c) {
      c = {
        id: `ch-${name}`,
        kind: 'ch',
        name,
        about: $('#cNewAbout').value.trim() || 'A new channel',
        members: ['u1'],
        unread: 0,
        msgs: [msg('u1', nextTime(), `Created #${name}`)],
      };
      CONVS.unshift(c);
    }
  } else {
    const p = person($('#cNewWho').value);
    c = CONVS.find((x) => x.kind === 'dm' && x.who === p);
    if (!c) {
      c = { id: p.id, kind: 'dm', who: p, unread: 0, msgs: [msg('u1', nextTime(), `Hi ${p.first} 👋`)] };
      CONVS.unshift(c);
    }
  }
  openConv(c);
});

/* ---------- Start ---------- */
drawList();
initTips($('#chat'));
const start = CONVS.find((c) => c.id === window.location.hash.slice(1));
if (start) openConv(start, false);
else if (!narrow()) openConv(CONVS[0], false);
