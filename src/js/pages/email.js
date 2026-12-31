/**
 * Email: the shared store inbox. Folders and labels (with unread counts), a message list with search, filter
 * chips, sorting, paging and bulk actions with Undo, a reading pane with the whole conversation and its files,
 * quick replies and a reply box, a compose window (minimise, full size, Cc, templates, files, send later) and
 * keyboard shortcuts. Three panes on wide screens, two on tablets (folders slide in), one on phones.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-inbox i-star i-flag i-send i-file-pen-line i-calendar-clock i-archive i-shield-alert
 * i-trash-2 i-tag i-paperclip i-reply i-file-text i-image i-file-spreadsheet i-download i-chevron-down
 * i-check i-reply-all i-forward
 */
import { CUSTOMERS, TODAY, time, when, plural } from '../apps/shop.js';
import { TEAM, ME, face } from '../apps/team.js';
import { openFile, saveFile } from '../apps/files.js';
import { fold } from '../apps/ui.js';

const { dom, toast, shapes, initTips } = window.Ombri;
const { $, $$, html, render, icon, esc } = dom;
const { Offcanvas, Modal } = window.bootstrap;

/* ---------- People ---------- */
const OUT = (name, email, i) => ({ name, first: name.split(' ')[0], email, i });
const C = (n) => OUT(CUSTOMERS[n].name, CUSTOMERS[n].email, CUSTOMERS[n].i);
const T = (n) => TEAM[n];
const SUP = {
  linen: OUT('Ingrid Holm', 'ingrid@linenandloom.example', 7),
  fjord: OUT('Erik Dahl', 'erik@fjordwood.example', 3),
  post: OUT('Swiftpost Business', 'business@swiftpost.example', 2),
  pay: OUT('Northwind Payments', 'payouts@payments.example', 1),
  harbour: OUT('Daniel Price', 'accounts@harbourinteriors.example', 4),
  fjeld: OUT('Sigrid Aas', 'purchasing@fjeldhotels.example', 0),
  atelier: OUT('Mateo Ricci', 'mateo@atelier-rousseau.example', 6),
  spam1: OUT('Prize Desk', 'winner@prize-desk.example', 9),
  spam2: OUT('Growth Hackers', 'hello@growth-fast.example', 8),
};

/* ---------- Labels ---------- */
const LABELS = [
  { id: 'orders', name: 'Orders', c: 1 },
  { id: 'suppliers', name: 'Suppliers', c: 2 },
  { id: 'team', name: 'Team', c: 3 },
  { id: 'finance', name: 'Finance', c: 4 },
  { id: 'marketing', name: 'Marketing', c: 5 },
];

/* ---------- Messages ---------- */
const at = (daysAgo, h, m = 0) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - daysAgo, h, m);
const pdf = (name, size) => ({ name, size, kind: 'pdf' });
const pic = (name, size) => ({ name, size, kind: 'image' });
const sheet = (name, size) => ({ name, size, kind: 'sheet' });
let seq = 0;
const mail = (folder, from, subject, date, lines, o = {}) => ({
  id: `m${++seq}`,
  folder,
  from,
  to: o.to || [ME],
  subject,
  date,
  unread: !!o.unread,
  starred: !!o.star,
  important: !!o.important,
  labels: o.labels || [],
  files: o.files || [],
  earlier: o.earlier || [],
  body: lines.map((l) => l.replace('{f}', from.first)),
  when: o.when,
});
const MAIL = [
  mail(
    'inbox',
    C(3),
    'Where is my order #4928?',
    at(0, 9, 42),
    [
      'Hello,',
      'I ordered the linen throw and two cedar candles on Tuesday and the tracking page still says the parcel is being prepared. It is a present for Saturday, so I am getting a little nervous.',
      'Could you tell me when it will be sent?',
      'Many thanks,\n{f}',
    ],
    {
      unread: true,
      important: true,
      labels: ['orders'],
    },
  ),
  mail(
    'inbox',
    SUP.linen,
    'Quote for 400 waffle bath towels',
    at(0, 8, 15),
    [
      'Hi Alex,',
      'As promised, the quote for 400 waffle bath towels in sand and moss is attached. The price holds until 15 January, and we can ship from our mill in eight working days.',
      'If you confirm before Christmas we can add the embroidered loop at no extra cost.',
      'Best wishes,\nIngrid',
    ],
    {
      unread: true,
      star: true,
      labels: ['suppliers'],
      files: [pdf('Quote-Q-2291-Northwind.pdf', '184 KB'), pic('Waffle-towel-colours.jpg', '1.2 MB')],
    },
  ),
  mail(
    'inbox',
    T(1),
    'Rota for the Christmas week',
    at(0, 7, 58),
    [
      'Hi all,',
      'Here is the rota for 22 to 31 December. The warehouse closes at 14:00 on the 24th and opens again on the 27th. Support is covered every day except Christmas Day.',
      'Please tell me by Monday if anything does not work for you.',
      'Mia',
    ],
    {
      unread: true,
      labels: ['team'],
      files: [sheet('Rota-Christmas-2026.xlsx', '42 KB')],
      earlier: [{ from: T(4), date: at(1, 16, 20), body: ['Can I swap my 28 December shift with Noor? She said yes already.', 'Jordan'] }],
    },
  ),
  mail(
    'inbox',
    C(8),
    'Broken candle jar in my parcel',
    at(0, 7, 12),
    [
      'Hi,',
      'My order arrived this morning but one of the cedar candles is broken, the glass jar cracked in two. Photo attached. The box looked fine from the outside.',
      'Could you send a new one? I do not need the broken one back, I hope.',
      'Thanks,\n{f}',
    ],
    {
      unread: true,
      important: true,
      labels: ['orders'],
      files: [pic('IMG_2041.jpg', '2.4 MB')],
    },
  ),
  mail(
    'inbox',
    T(8),
    'November VAT return ready to check',
    at(1, 17, 5),
    [
      'Hi Alex,',
      'The VAT return for November is ready. Sales are up 14% on last year, so we owe a little more than in October. The figures and the working are in the spreadsheet.',
      'It is due to be filed by 7 January. Could you look before the 30th?',
      'Ben',
    ],
    {
      labels: ['finance'],
      files: [sheet('VAT-return-November-2026.xlsx', '88 KB'), pdf('VAT-summary.pdf', '64 KB')],
    },
  ),
  mail(
    'inbox',
    SUP.harbour,
    'Re: INV-2026-0179',
    at(1, 15, 30),
    [
      'Hi,',
      'Our accounts system lost the PDF of invoice INV-2026-0179. Could you send it again? We will pay it this week.',
      'Kind regards,\nDaniel Price\nHarbour Interiors',
    ],
    {
      labels: ['finance'],
      earlier: [
        {
          from: ME,
          date: at(6, 10, 0),
          body: [
            'Hello Daniel,',
            'A gentle note that INV-2026-0179 was due on 14 December. You can pay by bank transfer using the reference on the invoice.',
            'Thank you,\nAlex',
          ],
        },
      ],
    },
  ),
  mail(
    'inbox',
    SUP.post,
    'Collection booked for Monday 21 December',
    at(1, 12, 4),
    [
      'Your collection is booked.',
      'Date: Monday 21 December, between 15:00 and 18:00\nParcels: 64\nPallets: 2',
      'Please have the parcels labelled and ready at the loading bay.',
    ],
    { labels: ['orders'] },
  ),
  mail(
    'inbox',
    T(11),
    'January sale emails, draft for review',
    at(1, 10, 45),
    [
      'Hi Alex,',
      'Draft of the three January sale emails is attached: the early access note for loyal customers on the 2nd, the launch on the 4th and the last call on the 11th.',
      'I kept discounts at 20% on home and 30% on apparel. Happy to change.',
      'Chloé',
    ],
    {
      star: true,
      labels: ['marketing'],
      files: [pdf('January-sale-emails.pdf', '1.8 MB')],
    },
  ),
  mail(
    'inbox',
    T(3),
    'New product photos are in the shared folder',
    at(2, 16, 10),
    [
      'The spring collection photos are done, 48 pictures in all, already cut to the shop sizes. I also redid the ash bookshelf ones because the old ones looked too yellow.',
      'Sara',
    ],
    {
      labels: ['team'],
      files: [pic('spring-cover.jpg', '3.1 MB')],
    },
  ),
  mail(
    'inbox',
    C(12),
    'Gift wrapping for a corporate order of 60',
    at(2, 11, 22),
    [
      'Hello,',
      'We would like to order 60 cedar candles as client presents, each wrapped with a small card. Is that something you can do, and how long would it take?',
      'Best,\n{f}',
    ],
    {
      unread: true,
      labels: ['orders'],
    },
  ),
  mail(
    'inbox',
    SUP.fjord,
    'Ash bookshelf restock delayed by a week',
    at(3, 14, 2),
    [
      'Hi Alex,',
      'I am sorry, the kiln for the ash boards broke down and the 24 bookshelves will leave us on 6 January instead of 30 December.',
      'We will take 5% off the order for the wait.',
      'Erik',
    ],
    {
      important: true,
      labels: ['suppliers'],
    },
  ),
  mail(
    'inbox',
    T(10),
    'Checkout speed report',
    at(3, 9, 30),
    [
      'Checkout now loads in 1.4 seconds on phones, down from 2.3. Card payments fail less often too (0.8% instead of 1.9%). Full report attached.',
      'Kenji',
    ],
    {
      labels: ['team'],
      files: [pdf('Checkout-speed-December.pdf', '520 KB')],
    },
  ),
  mail(
    'inbox',
    C(5),
    'Thank you for the lovely throw',
    at(4, 20, 14),
    [
      'Just wanted to say the wool throw is even nicer than in the pictures. My mum loved it. I will be back for the cushions!',
      'Kind regards,\n{f}',
    ],
    { labels: ['orders'] },
  ),
  mail(
    'inbox',
    SUP.fjeld,
    'Trade account for our three hotels',
    at(4, 13, 0),
    [
      'Hello,',
      'Fjeld Hotel Group would like to open a trade account for our hotels in Bergen, Ålesund and Tromsø. We buy about 300 bath sets and 150 throws each year.',
      'What payment terms can you offer?',
      'Sigrid Aas\nPurchasing',
    ],
    {
      star: true,
      labels: ['finance'],
    },
  ),
  mail(
    'inbox',
    T(5),
    'Refunds waiting for your OK (3)',
    at(5, 15, 40),
    [
      'Three refunds are over my $200 limit and need your OK: #4890 ($240), #4871 ($312) and #4866 ($205). All three are returned and checked.',
      'Noor',
    ],
    { labels: ['orders'] },
  ),
  mail(
    'inbox',
    SUP.pay,
    'Your payout of $8,412.60 is on its way',
    at(5, 6, 0),
    [
      'Your payout for 12 to 18 December is on its way to the account ending 0000.',
      'Sales: $9,102.40\nRefunds: −$412.80\nFees: −$277.00\nPayout: $8,412.60',
    ],
    { labels: ['finance'] },
  ),
  mail(
    'inbox',
    T(2),
    'Trade fair in Frankfurt, travel plan',
    at(6, 11, 11),
    [
      'Hi Alex,',
      'Travel plan for the home fair attached. I booked the train to save money and the hotel is a 10 minute walk from the halls. I have meetings with six makers so far.',
      'Leo',
    ],
    {
      labels: ['team'],
      files: [pdf('Frankfurt-trip.pdf', '230 KB')],
    },
  ),
  mail(
    'inbox',
    C(17),
    'Can I change my delivery address?',
    at(7, 18, 30),
    ['Hi, I moved last week and just noticed my order still has my old address. Can you change it before it ships?', 'Thanks,\n{f}'],
    { labels: ['orders'] },
  ),
  mail(
    'inbox',
    SUP.atelier,
    'Samples arrived, thank you',
    at(8, 10, 5),
    ['The samples arrived safely. The stoneware mugs are perfect for our café; we will place the order in January.', 'Mateo'],
    { labels: ['suppliers'] },
  ),
  mail(
    'inbox',
    T(4),
    'Weekend support handover',
    at(9, 17, 45),
    ['Handover for the weekend: 12 open tickets, two waiting on the carrier. The template for broken items is updated.', 'Jordan'],
    { labels: ['team'] },
  ),
  mail(
    'inbox',
    C(21),
    'Do you ship to Canada?',
    at(11, 8, 50),
    ['Hello, do you ship to Canada and how much would postage be for a small lamp?', 'Thank you'],
    {},
  ),
  mail(
    'inbox',
    T(6),
    'Stock count on Thursday',
    at(12, 14, 0),
    ['Reminder that we count stock on Thursday from 07:00. The shop stays open but orders will ship a day later.', 'Tom'],
    { labels: ['team'] },
  ),
  mail(
    'sent',
    ME,
    'Re: Where is my order #4890?',
    at(1, 9, 5),
    ['Hello,', 'Your refund of $240 is on its way and should reach your card in 3 to 5 working days.', 'Best wishes,\nAlex'],
    { to: [C(9)] },
  ),
  mail(
    'sent',
    ME,
    'Order for 120 stoneware mugs',
    at(2, 12, 30),
    [
      'Hi Mateo,',
      'Please go ahead with 120 mugs in moss and sand, as quoted. Delivery to Leeds in the week of 11 January would be ideal.',
      'Thanks,\nAlex',
    ],
    { to: [SUP.atelier] },
  ),
  mail(
    'sent',
    ME,
    'Re: Christmas opening hours',
    at(4, 16, 0),
    ['Hi team, I put the opening hours on the website and in the order confirmation emails.', 'Alex'],
    { to: [T(1), T(4)] },
  ),
  mail(
    'sent',
    ME,
    'Gentle reminder: INV-2026-0179',
    at(6, 10, 0),
    ['Hello Daniel,', 'A gentle note that INV-2026-0179 was due on 14 December.', 'Thank you,\nAlex'],
    { to: [SUP.harbour] },
  ),
  mail(
    'drafts',
    ME,
    'Trade terms for Fjeld Hotel Group',
    at(0, 10, 20),
    ['Hello Sigrid,', 'Thank you for thinking of us. For a group your size we can offer 30 days to pay and'],
    { to: [SUP.fjeld] },
  ),
  mail('drafts', ME, 'Year in numbers', at(2, 21, 0), ['Hi all, what a year. A few numbers before we break for Christmas:'], {
    to: [T(1), T(2), T(3)],
  }),
  mail('scheduled', ME, 'Happy new year from Northwind', at(-12, 9, 0), ['Hello everyone, thank you for a wonderful year.'], {
    to: [T(1), T(2), T(3), T(4)],
    when: at(-12, 9, 0),
  }),
  mail('scheduled', ME, 'Reminder: stock count on Thursday', at(-3, 8, 0), ['Morning all, a reminder that we count stock tomorrow.'], {
    to: [T(6), T(7)],
    when: at(-3, 8, 0),
  }),
  mail('archive', SUP.post, 'Your December rates', at(15, 9, 0), ['Your business rates for December are attached.'], {
    files: [pdf('Rates-December.pdf', '96 KB')],
  }),
  mail('archive', T(1), 'Window display ideas', at(18, 11, 30), ['Three ideas for the January window, with sketches.'], {
    labels: ['team'],
  }),
  mail('spam', SUP.spam1, 'You have won a free cruise!!!', at(0, 3, 12), ['Click now to claim your prize before midnight.'], {
    unread: true,
  }),
  mail(
    'spam',
    SUP.spam2,
    'Grow your store traffic 900% this week',
    at(2, 4, 40),
    ['Our secret method sends thousands of visitors to any shop.'],
    {},
  ),
  mail('trash', C(14), 'Unsubscribe me please', at(5, 12, 0), ['Please take me off the newsletter.'], {}),
  mail('trash', SUP.post, 'Survey: how did we do?', at(9, 9, 0), ['Tell us about your last collection.'], {}),
];

const FOLDERS = [
  ['inbox', 'Inbox', 'inbox'],
  ['starred', 'Starred', 'star'],
  ['important', 'Important', 'flag'],
  ['sent', 'Sent', 'send'],
  ['drafts', 'Drafts', 'file-pen-line'],
  ['scheduled', 'Scheduled', 'calendar-clock'],
  ['archive', 'Archive', 'archive'],
  ['spam', 'Spam', 'shield-alert'],
  ['trash', 'Bin', 'trash-2'],
];
const CHIPS = [
  ['all', 'All', () => true],
  ['unread', 'Unread', (m) => m.unread],
  ['starred', 'Starred', (m) => m.starred],
  ['files', 'With files', (m) => m.files.length > 0],
];
const SMART = {
  orders: ['Thanks, I’ll look into it now.', 'I’ve sent a replacement today.', 'Could you send your order number?'],
  suppliers: ['Thanks, that works for us.', 'Could you do a better price for 500?', 'Please hold the stock for us.'],
  team: ['Looks good, thank you!', 'Let’s talk about it on Monday.', 'Fine by me.'],
  finance: ['Thanks, I’ll look today.', 'Approved.', 'Could you send the details?'],
  marketing: ['Love it, go ahead.', 'Can we try 25% on home?', 'Let’s review it together.'],
  none: ['Thank you!', 'I’ll get back to you soon.', 'Sounds good.'],
};
const TEMPLATES = [
  [
    'Order is on its way',
    'Your order is on its way',
    '<p>Hello,</p><p>Good news: your order left our warehouse today and should reach you in 2 to 3 working days. You will get a tracking link from the carrier.</p><p>Best wishes,<br>Alex</p>',
  ],
  [
    'Sorry it arrived broken',
    'A replacement for your order',
    '<p>Hello,</p><p>I’m so sorry it arrived broken. A replacement goes out today, and there is no need to send the broken one back.</p><p>Best wishes,<br>Alex</p>',
  ],
  [
    'Payment reminder',
    'A gentle payment reminder',
    '<p>Hello,</p><p>A gentle note that your invoice is now due. You can pay by bank transfer using the reference on the invoice.</p><p>Thank you,<br>Alex</p>',
  ],
];

/* ---------- State ---------- */
const state = { folder: 'inbox', label: '', chip: 'all', q: '', sort: 'new', page: 0, open: null, cursor: 0, picked: new Set() };
const PER = 12;
const mailEl = $('#mail');
const nav = Offcanvas.getOrCreateInstance($('#mNav'));
const narrow = () => window.matchMedia('(width < 768px)').matches;
const today = (d) => d.toDateString() === TODAY.toDateString();
const stamp = (d) => (today(d) ? time(d) : when(d));
const full = (d) => `${d.toLocaleDateString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })}, ${time(d)}`;
const lab = (id) => LABELS.find((l) => l.id === id);
const labTag = (id) => html`<span class="mail-lab lab-${lab(id).c}">${lab(id).name}</span>`;
const who = (p) => (p === ME ? 'Me' : p.name);
const fileIcon = { pdf: 'file-text', image: 'image', sheet: 'file-spreadsheet' };
const pick = (m) => (m.from === ME ? m.to[0] : m.from);
const faceOf = (p, size = 'av-sm') =>
  TEAM.includes(p)
    ? face(p, size)
    : html`<span class="av ${size} tone-${(p.i % 5) + 1}" data-shape="${['clover', 'flower', 'cookie'][p.i % 3]}" aria-hidden="true"
        >${dom.initials(p.name)}</span
      >`;

function inFolder(m, f = state.folder) {
  if (state.label) return m.labels.includes(state.label) && !['trash', 'spam'].includes(m.folder);
  if (f === 'starred') return m.starred && !['trash', 'spam'].includes(m.folder);
  if (f === 'important') return m.important && !['trash', 'spam'].includes(m.folder);
  return m.folder === f;
}
function list() {
  const q = fold(state.q.trim());
  const pool = MAIL.filter(
    (m) =>
      inFolder(m) &&
      (!q || fold(`${m.subject} ${who(m.from)} ${m.from.email} ${m.to.map((t) => t.name).join(' ')} ${m.body.join(' ')}`).includes(q)),
  );
  const shown = pool.filter(CHIPS.find(([k]) => k === state.chip)[2]);
  shown.sort((a, b) =>
    state.sort === 'old' ? a.date - b.date : state.sort === 'unread' ? b.unread - a.unread || b.date - a.date : b.date - a.date,
  );
  return { pool, shown };
}

/* ---------- Folders and labels ---------- */
function drawNav() {
  const unread = (f) => MAIL.filter((m) => inFolder(m, f) && m.unread).length;
  const saved = state.label;
  state.label = '';
  render(
    $('#mFolders'),
    html`${FOLDERS.map(([id, name, ic]) => {
      const n = id === 'drafts' || id === 'scheduled' ? MAIL.filter((m) => m.folder === id).length : unread(id);
      return html`<li>
        <button type="button" class="mail-f" data-folder="${id}" aria-current="${!saved && state.folder === id ? 'true' : 'false'}">
          ${icon(ic)}<span>${name}</span>${n ? html`<small>${n}</small>` : ''}
        </button>
      </li>`;
    })}`,
  );
  state.label = saved;
  render(
    $('#mLabels'),
    html`${LABELS.map((l) => {
      const n = MAIL.filter((m) => m.labels.includes(l.id) && m.unread && !['trash', 'spam'].includes(m.folder)).length;
      return html`<li>
        <button type="button" class="mail-f" data-label="${l.id}" aria-current="${state.label === l.id ? 'true' : 'false'}">
          <i class="mail-dot lab-${l.c}" aria-hidden="true"></i><span>${l.name}</span>${n ? html`<small>${n}</small>` : ''}
        </button>
      </li>`;
    })}`,
  );
  const labelMenu = (attr) =>
    html`<span class="dropdown-header">Label as</span
      >${LABELS.map((l) => html`<button type="button" class="dropdown-item" ${dom.raw(attr)}="${l.id}"><i class="mail-dot lab-${l.c}" aria-hidden="true"></i>${l.name}</button>`)}`;
  render($('#mBulkLabels'), labelMenu('data-bulk-label'));
  render($('#mOneLabels'), labelMenu('data-one-label'));
}
function go(folder, label = '') {
  state.folder = folder;
  state.label = label;
  state.page = 0;
  state.chip = 'all';
  state.picked.clear();
  state.cursor = 0;
  nav.hide();
  paint();
  closeMail();
}
$('#mNav').addEventListener('click', (e) => {
  const f = e.target.closest('[data-folder]');
  const l = e.target.closest('[data-label]');
  if (f) go(f.dataset.folder);
  else if (l) go('inbox', l.dataset.label);
});

/* ---------- The list ---------- */
function paint() {
  const { pool, shown } = list();
  const pages = Math.max(1, Math.ceil(shown.length / PER));
  state.page = Math.min(state.page, pages - 1);
  const rows = shown.slice(state.page * PER, state.page * PER + PER);
  const title = state.label ? lab(state.label).name : FOLDERS.find(([id]) => id === state.folder)[1];
  $('#mListH').textContent = title;
  const unread = pool.filter((m) => m.unread).length;
  $('#mListN').textContent = `${plural(pool.length, 'message')}${unread ? `, ${unread} unread` : ''}`;
  render(
    $('#mChips'),
    html`${CHIPS.map(([k, label, test]) => html`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">${label}<small>${pool.filter(test).length}</small></button>`)}`,
  );
  render(
    $('#mRows'),
    rows.length
      ? html`${rows.map((m, i) => {
          const p = pick(m);
          const extra = m.earlier.length ? html`<b class="mail-n">${m.earlier.length + 1}</b>` : '';
          return html`<li
            class="mail-row ${m.unread ? 'is-unread' : ''} ${state.open === m ? 'is-open' : ''} ${state.picked.has(m.id) ? 'is-picked' : ''} ${state.cursor === i ? 'is-cursor' : ''}"
            data-id="${m.id}"
          >
            <span class="form-check m-0"
              ><input
                class="form-check-input"
                type="checkbox"
                id="mc-${m.id}"
                data-pick="${m.id}"
                ${state.picked.has(m.id) ? dom.raw('checked') : ''}
              /><label class="visually-hidden" for="mc-${m.id}">Select: ${m.subject}</label></span
            >
            <button type="button" class="mail-star" data-star="${m.id}" aria-pressed="${m.starred}">
              ${icon('star')}<span class="visually-hidden">Star: ${m.subject}</span>
            </button>
            ${faceOf(p)}
            <button type="button" class="mail-open-b" data-open="${m.id}">
              <span class="mail-who"
                >${m.folder === 'sent' || m.folder === 'drafts' || m.folder === 'scheduled' ? `To ${m.to.map(who).join(', ')}` : who(m.from)}${extra}</span
              >
              <time class="mail-t" datetime="${m.date.toISOString()}"
                >${m.folder === 'scheduled' ? `${when(m.when)}, ${time(m.when)}` : stamp(m.date)}</time
              >
              <span class="mail-s"
                >${m.folder === 'drafts' ? html`<em>Draft</em> ` : ''}${m.important ? html`<span class="mail-imp">${icon('flag')}<span class="visually-hidden">Important.</span></span>` : ''}${m.subject}</span
              >
              <span class="mail-p">${m.body.join(' ').replace(/\n/g, ' ')}</span>
              ${m.labels.length || m.files.length ? html`<span class="mail-meta">${m.labels.map(labTag)}${m.files.length ? html`<span class="mail-clip">${icon('paperclip')}${m.files.length}<span class="visually-hidden"> files</span></span>` : ''}</span>` : ''}
              ${m.unread ? html`<span class="visually-hidden">Unread.</span>` : ''}
            </button>
          </li>`;
        })}`
      : html`<li class="empty mail-empty">
          <span class="empty-pic" data-scene="${state.q ? 'search' : 'box'}"></span>
          <h3>${state.q ? 'Nothing matches' : `${title} is empty`}</h3>
          <p>
            ${state.q ? 'Try other words, or another folder.' : state.chip !== 'all' ? 'Try showing all messages.' : 'Nothing here right now.'}
          </p>
        </li>`,
  );
  shapes.apply($('#mRows'));
  const from = shown.length ? state.page * PER + 1 : 0;
  $('#mRange').textContent = `${from}–${Math.min(shown.length, (state.page + 1) * PER)} of ${shown.length}`;
  $('#mPrev').disabled = state.page === 0;
  $('#mNext').disabled = state.page >= pages - 1;
  const ids = rows.map((m) => m.id);
  const n = ids.filter((id) => state.picked.has(id)).length;
  $('#mAll').checked = n > 0 && n === ids.length;
  $('#mAll').indeterminate = n > 0 && n < ids.length;
  $('#mPicked').textContent = state.picked.size ? `${state.picked.size} selected` : '';
  $('#mBulk').classList.toggle('has-picked', state.picked.size > 0);
  $$('#mBulkActs button').forEach((b) => (b.disabled = !state.picked.size));
  const spam = $('[data-bulk="spam"]');
  spam.setAttribute('aria-label', state.folder === 'spam' ? 'Not spam' : 'Report selected as spam');
  drawNav();
  return rows;
}
const rowsNow = () => {
  const { shown } = list();
  return shown.slice(state.page * PER, state.page * PER + PER);
};

$('#mRows').addEventListener('click', (e) => {
  const star = e.target.closest('[data-star]');
  const open = e.target.closest('[data-open]');
  if (star) {
    const m = MAIL.find((x) => x.id === star.dataset.star);
    m.starred = !m.starred;
    paint();
    if (state.open === m) drawOpen();
    $(`[data-star="${m.id}"]`)?.focus();
  } else if (open) openMail(MAIL.find((x) => x.id === open.dataset.open));
});
$('#mRows').addEventListener('change', (e) => {
  const id = e.target.dataset.pick;
  if (!id) return;
  if (e.target.checked) state.picked.add(id);
  else state.picked.delete(id);
  paint();
  $(`[data-pick="${id}"]`)?.focus();
});
$('#mAll').addEventListener('change', (e) => {
  rowsNow().forEach((m) => (e.target.checked ? state.picked.add(m.id) : state.picked.delete(m.id)));
  paint();
});
$('#mChips').addEventListener('click', (e) => {
  const b = e.target.closest('[data-chip]');
  if (!b) return;
  state.chip = b.dataset.chip;
  state.page = 0;
  paint();
  $(`#mChips [data-chip="${state.chip}"]`).focus();
});
let typing;
$('#mQ').addEventListener('input', (e) => {
  clearTimeout(typing);
  typing = setTimeout(() => {
    state.q = e.target.value;
    state.page = 0;
    paint();
  }, 120);
});
$('#mSort').addEventListener('change', (e) => {
  state.sort = e.target.value;
  paint();
});
$('#mPrev').addEventListener('click', () => {
  state.page -= 1;
  paint();
});
$('#mNext').addEventListener('click', () => {
  state.page += 1;
  paint();
});
$('#mRefresh').addEventListener('click', (e) => {
  const b = e.currentTarget;
  b.classList.add('is-spin');
  setTimeout(() => {
    b.classList.remove('is-spin');
    toast('No new mail since 09:42');
  }, 700);
});

/* ---------- Moving mail, with Undo ---------- */
const NAMES = { archive: 'Archived', trash: 'Moved to the bin', spam: 'Marked as spam', inbox: 'Moved to the inbox' };
function move(ms, to) {
  if (!ms.length) return;
  const before = ms.map((m) => m.folder);
  const forever = to === 'trash' && ms.every((m) => m.folder === 'trash');
  if (forever) {
    ms.forEach((m) => MAIL.splice(MAIL.indexOf(m), 1));
  } else ms.forEach((m) => (m.folder = to));
  if (ms.includes(state.open)) stepAfterMove();
  ms.forEach((m) => state.picked.delete(m.id));
  paint();
  const what = ms.length === 1 ? 'Conversation' : plural(ms.length, 'conversation');
  if (forever) toast(`${what} deleted for good`);
  else
    toast(`${what} ${NAMES[to].toLowerCase()}`, {
      undo: () => {
        ms.forEach((m, i) => (m.folder = before[i]));
        paint();
      },
    });
}
function stepAfterMove() {
  const rows = rowsNow();
  const i = rows.indexOf(state.open);
  const next = rows[i + 1] || rows[i - 1];
  if (next && !narrow()) openMail(next, false);
  else closeMail();
}
function mark(ms, unread) {
  ms.forEach((m) => (m.unread = unread));
  paint();
  toast(`${ms.length === 1 ? 'Conversation' : plural(ms.length, 'conversation')} marked as ${unread ? 'unread' : 'read'}`);
}
function label(ms, id) {
  const add = !ms.every((m) => m.labels.includes(id));
  ms.forEach((m) => {
    m.labels = add ? [...new Set([...m.labels, id])] : m.labels.filter((x) => x !== id);
  });
  paint();
  if (ms.includes(state.open)) drawOpen();
  toast(`${add ? 'Label added' : 'Label taken off'}: ${lab(id).name}`);
}
const pickedMail = () => MAIL.filter((m) => state.picked.has(m.id));
$('#mBulk').addEventListener('click', (e) => {
  const b = e.target.closest('[data-bulk]');
  const l = e.target.closest('[data-bulk-label]');
  if (l) return label(pickedMail(), l.dataset.bulkLabel);
  if (!b) return;
  const ms = pickedMail();
  const a = b.dataset.bulk;
  if (a === 'read' || a === 'unread') mark(ms, a === 'unread');
  else if (a === 'spam') move(ms, state.folder === 'spam' ? 'inbox' : 'spam');
  else move(ms, a);
});

/* ---------- Reading ---------- */
function openMail(m, focus = true, read = true) {
  if (m.folder === 'drafts') return compose({ draft: m });
  state.open = m;
  if (read) m.unread = false;
  state.cursor = Math.max(0, rowsNow().indexOf(m));
  mailEl.dataset.view = 'main';
  history.replaceState(null, '', `#${m.id}`);
  paint();
  drawOpen();
  if (focus) $('#mSubj').focus();
}
function closeMail() {
  state.open = null;
  mailEl.dataset.view = 'list';
  $('#mOpen').hidden = true;
  $('#mReadBar').hidden = true;
  $('#mNone').hidden = false;
  if (window.location.hash) history.replaceState(null, '', window.location.pathname + window.location.search);
}
function drawOpen() {
  const m = state.open;
  if (!m) return;
  $('#mNone').hidden = true;
  $('#mOpen').hidden = false;
  $('#mReadBar').hidden = false;
  $('#mSubj').textContent = m.subject;
  $('#mSubj').tabIndex = -1;
  $('#mOneStar').setAttribute('aria-pressed', String(m.starred));
  render(
    $('#mOneTags'),
    html`${m.labels.map(labTag)}${m.important ? html`<span class="mail-lab lab-4">${icon('flag')}Important</span>` : ''}`,
  );
  const msgs = [...m.earlier, { from: m.from, to: m.to, date: m.date, body: m.body, files: m.files }];
  render(
    $('#mThread'),
    html`${msgs.map((x, i) => {
      const last = i === msgs.length - 1;
      return html`<li class="mail-msg ${last ? 'is-open' : ''}">
        <button type="button" class="mail-mh" aria-expanded="${last}" aria-controls="mm-${m.id}-${i}">
          ${faceOf(x.from, '')}
          <span class="mail-mw"><b>${who(x.from)}</b><small>${x.from.email}</small></span>
          <span class="mail-ms">${x.body.join(' ').slice(0, 90)}</span>
          <time datetime="${x.date.toISOString()}">${full(x.date)}</time>
        </button>
        <div class="mail-mb" id="mm-${m.id}-${i}" ${last ? '' : dom.raw('hidden')}>
          <p class="mail-mto">
            To
            ${(x.to || [ME]).map((t) => (t === ME ? 'me' : t.name)).join(', ')}${m.folder === 'scheduled' ? html`, sends ${full(m.when)}` : ''}
          </p>
          ${x.body.map((p) => html`<p>${dom.raw(esc(p).replace(/\n/g, '<br>'))}</p>`)}
          ${
            x.files && x.files.length
              ? html`<ul class="mail-files">
                  ${x.files.map(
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
        </div>
      </li>`;
    })}`,
  );
  shapes.apply($('#mThread'));
  const smart = SMART[m.labels[0] || 'none'];
  render($('#mSmart'), html`${smart.map((t) => html`<button type="button" class="app-chip" data-smart="${t}">${t}</button>`)}`);
  $('#mReply').hidden = ['sent', 'scheduled', 'spam', 'trash'].includes(m.folder);
  rto();
  const rows = rowsNow();
  const i = rows.indexOf(m);
  $('#mPos').textContent = i >= 0 ? `${i + 1 + state.page * PER} of ${list().shown.length}` : '';
  $('[data-step="-1"]').disabled = i <= 0;
  $('[data-step="1"]').disabled = i < 0 || i >= rows.length - 1;
  $('[data-one="spam"]').lastChild.textContent = m.folder === 'spam' ? 'Not spam' : 'Report spam';
}
function rto() {
  const m = state.open;
  if (!m) return;
  const all = $('#mMode').value === 'all';
  const to = all ? [m.from, ...m.to.filter((t) => t !== ME)] : [m.from];
  $('#mRto').textContent = `to ${to.map((t) => t.name).join(', ')}`;
}
$('#mMode').addEventListener('change', rto);
$('#mThread').addEventListener('click', (e) => {
  const h = e.target.closest('.mail-mh');
  const g = e.target.closest('[data-get]');
  const see = e.target.closest('[data-see]');
  const m = state.open;
  const fileOf = (name) => [...m.earlier, m].flatMap((x) => x.files || []).find((f) => f.name === name);
  if (g) return saveFile(fileOf(g.dataset.get));
  if (see) return openFile($('#mFileBox'), fileOf(see.dataset.see), `in “${m.subject}”`);
  if (!h) return;
  const open = h.getAttribute('aria-expanded') === 'true';
  h.setAttribute('aria-expanded', String(!open));
  h.nextElementSibling.hidden = open;
  h.parentElement.classList.toggle('is-open', !open);
});
$('#mOneStar').addEventListener('click', () => {
  state.open.starred = !state.open.starred;
  paint();
  drawOpen();
});
$('#mBack').addEventListener('click', () => {
  const id = state.open?.id;
  closeMail();
  paint();
  $(`[data-open="${id}"]`)?.focus();
});
$('#mRead').addEventListener('click', (e) => {
  const b = e.target.closest('[data-one]');
  const l = e.target.closest('[data-one-label]');
  const s = e.target.closest('[data-step]');
  const m = state.open;
  if (!m) return;
  if (l) return label([m], l.dataset.oneLabel);
  if (s) {
    const rows = rowsNow();
    const next = rows[rows.indexOf(m) + Number(s.dataset.step)];
    if (next) openMail(next, false);
    return;
  }
  if (!b) return;
  const a = b.dataset.one;
  if (a === 'archive' || a === 'trash') move([m], a);
  else if (a === 'spam') move([m], m.folder === 'spam' ? 'inbox' : 'spam');
  else if (a === 'unread') {
    m.unread = true;
    closeMail();
    paint();
    toast('Marked as unread');
  } else if (a === 'forward') compose({ forward: m });
  else if (a === 'print') window.print();
  else if (a === 'task') toast(`“${m.subject}” added to the To do column on the board`);
});

/* ---------- Replying ---------- */
const replyText = $('#mReplyText');
const setEditor = (area, value) => {
  render(area, html`${dom.raw(value)}`);
  area.dispatchEvent(new Event('input', { bubbles: true }));
};
$('#mSmart').addEventListener('click', (e) => {
  const b = e.target.closest('[data-smart]');
  if (!b) return;
  setEditor(replyText, `<p>${esc(b.dataset.smart)}</p><p>${esc(ME.first)}</p>`);
  replyText.focus();
});
$('#mReply').addEventListener('submit', (e) => {
  e.preventDefault();
  const m = state.open;
  const text = replyText.innerText.trim();
  if (!text) {
    toast('Write a reply first');
    replyText.focus();
    return;
  }
  const note = {
    from: ME,
    to: $('#mMode').value === 'all' ? [m.from, ...m.to.filter((t) => t !== ME)] : [m.from],
    date: new Date(TODAY.getTime() + 15.1 * 36e5),
    body: text.split(/\n{2,}/),
    files: [],
  };
  m.earlier.push({ from: m.from, to: m.to, date: m.date, body: m.body, files: m.files });
  Object.assign(m, { from: note.from, to: note.to, date: note.date, body: note.body, files: [] });
  const sent = { ...note };
  setEditor(replyText, '');
  drawOpen();
  paint();
  toast(`Reply sent to ${note.to.map((t) => t.first).join(', ')}`, {
    undo: () => {
      const back = m.earlier.pop();
      Object.assign(m, back);
      setEditor(replyText, sent.body.map((p) => `<p>${esc(p)}</p>`).join(''));
      drawOpen();
      paint();
    },
  });
});

/* ---------- Compose ---------- */
const box = $('#mCompose');
const cText = $('#mcText');
let draft = null;
let files = [];
render(
  $('#mcPeople'),
  html`${[...TEAM.filter((p) => p.status !== 'suspended'), ...Object.values(SUP).slice(0, 7)].map((p) => html`<option value="${p.email}">${p.name}</option>`)}`,
);
render(
  $('#mcTemplates'),
  html`<span class="dropdown-header">Start from</span
    >${TEMPLATES.map(([name], i) => html`<button type="button" class="dropdown-item" data-tpl="${i}">${name}</button>`)}`,
);
const tagsTo = () => $('#mcToV').value.split(',').filter(Boolean);
function setTagsBox(input, values) {
  const holder = input.closest('[data-tags]');
  $$('.tag-x', holder)
    .reverse()
    .forEach((x) => x.click());
  values.forEach((v) => {
    input.value = v;
    input.dispatchEvent(new KeyboardEvent('keydown', { key: 'Enter', bubbles: true }));
  });
}
function drawFiles() {
  render(
    $('#mcFiles'),
    html`${files.map(
      (f, i) =>
        html`<li>
          <span class="mail-fi ${f.kind}" aria-hidden="true">${icon(fileIcon[f.kind])}</span
          ><span class="mail-fn"><b>${f.name}</b><small>${f.size}</small></span
          ><button type="button" class="btn btn-light btn-icon btn-sm" data-unfile="${i}" aria-label="Remove ${f.name}">
            ${icon('x')}
          </button>
        </li>`,
    )}`,
  );
}
function compose({ draft: d = null, forward = null, to = [] } = {}) {
  draft = d;
  files = d ? d.files.slice() : forward ? forward.files.slice() : [];
  box.hidden = false;
  box.classList.remove('is-min');
  $('#mcMin').setAttribute('aria-pressed', 'false');
  $('#mcH').textContent = d ? 'Draft' : forward ? 'Forward' : 'New message';
  setTagsBox($('#mcTo'), d ? d.to.map((t) => t.email) : to);
  setTagsBox($('#mcCc'), []);
  $('#mcCcRow').hidden = true;
  $('#mcCcOn').setAttribute('aria-expanded', 'false');
  $('#mcSubj').value = d ? d.subject : forward ? `Fwd: ${forward.subject}` : '';
  setEditor(
    cText,
    d
      ? d.body.map((p) => `<p>${esc(p)}</p>`).join('')
      : !forward && SET.sigOn && SET.sig.trim()
        ? `<p><br></p><p class="mail-sig">--<br>${esc(SET.sig.trim()).replace(/\n/g, '<br>')}</p>`
        : forward
          ? `<p><br></p><blockquote><p>From ${esc(forward.from.name)}, ${esc(full(forward.date))}</p>${forward.body.map((p) => `<p>${esc(p)}</p>`).join('')}</blockquote>`
          : '',
  );
  drawFiles();
  $('#mcToErr').hidden = true;
  (d || forward ? (tagsTo().length ? cText : $('#mcTo')) : $('#mcTo')).focus();
}
function closeCompose(keep = true) {
  const text = cText.innerText.trim();
  const has = tagsTo().length || $('#mcSubj').value.trim() || text;
  box.hidden = true;
  if (!keep || !has) {
    if (draft && !keep) MAIL.splice(MAIL.indexOf(draft), 1);
    paint();
    return;
  }
  const body = text ? text.split(/\n{2,}/) : [''];
  const to = tagsTo().map((e) => [...TEAM, ...Object.values(SUP)].find((p) => p.email === e) || OUT(e, e, 3));
  if (draft)
    Object.assign(draft, { to, subject: $('#mcSubj').value || '(no subject)', body, files, date: new Date(TODAY.getTime() + 15 * 36e5) });
  else MAIL.push(mail('drafts', ME, $('#mcSubj').value || '(no subject)', new Date(TODAY.getTime() + 15 * 36e5), body, { to, files }));
  paint();
  toast('Saved in Drafts');
}
function send(later = '') {
  const to = tagsTo();
  if (!to.length) {
    $('#mcToErr').hidden = false;
    $('#mcTo').focus();
    return;
  }
  const people = to.map((e) => [...TEAM, ...Object.values(SUP)].find((p) => p.email === e) || OUT(e, e, 3));
  const body = cText.innerText.trim().split(/\n{2,}/);
  const slots = { 'tomorrow-8': at(-1, 8), 'tomorrow-13': at(-1, 13), 'monday-9': at(-1, 9) };
  const m = mail(
    later ? 'scheduled' : 'sent',
    ME,
    $('#mcSubj').value || '(no subject)',
    later ? slots[later] : new Date(TODAY.getTime() + 15.2 * 36e5),
    body,
    { to: people, files, when: later ? slots[later] : undefined },
  );
  if (draft) MAIL.splice(MAIL.indexOf(draft), 1);
  MAIL.push(m);
  box.hidden = true;
  paint();
  const what = later
    ? `Scheduled for ${$(`[data-later="${later}"]`).textContent.toLowerCase()}`
    : `Sent to ${people.map((p) => p.first).join(', ')}`;
  toast(what, {
    ms: SET.undo * 1000,
    undo: () => {
      MAIL.splice(MAIL.indexOf(m), 1);
      if (draft) MAIL.push(draft);
      paint();
      box.hidden = false;
    },
  });
}
$$('[data-compose]').forEach((b) => b.addEventListener('click', () => compose()));
$('#mcForm').addEventListener('submit', (e) => {
  e.preventDefault();
  send();
});
$('#mcForm').addEventListener('click', (e) => {
  const later = e.target.closest('[data-later]');
  const tpl = e.target.closest('[data-tpl]');
  const un = e.target.closest('[data-unfile]');
  if (later) send(later.dataset.later);
  else if (tpl) {
    const [, subj, body] = TEMPLATES[Number(tpl.dataset.tpl)];
    if (!$('#mcSubj').value) $('#mcSubj').value = subj;
    setEditor(cText, body);
    cText.focus();
  } else if (un) {
    files.splice(Number(un.dataset.unfile), 1);
    drawFiles();
  }
});
$('#mcFile').addEventListener('change', (e) => {
  [...e.target.files].forEach((f) => {
    const kind = f.type.startsWith('image') ? 'image' : /sheet|excel|csv/.test(f.type) ? 'sheet' : 'pdf';
    files.push({
      name: f.name,
      size: f.size > 1e6 ? `${(f.size / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1e3))} KB`,
      kind,
    });
  });
  e.target.value = '';
  drawFiles();
});
$('#mcToV').addEventListener('change', () => {
  if (tagsTo().length) $('#mcToErr').hidden = true;
});
$('#mcCcOn').addEventListener('click', (e) => {
  $('#mcCcRow').hidden = false;
  e.currentTarget.setAttribute('aria-expanded', 'true');
  $('#mcCc').focus();
});
$('#mcMin').addEventListener('click', (e) => {
  const on = box.classList.toggle('is-min');
  e.currentTarget.setAttribute('aria-pressed', String(on));
  e.currentTarget.setAttribute('aria-label', on ? 'Show the message again' : 'Minimise');
});
$('#mcBig').addEventListener('click', (e) => {
  const on = box.classList.toggle('is-big');
  box.classList.remove('is-min');
  e.currentTarget.setAttribute('aria-pressed', String(on));
});
$('#mcClose').addEventListener('click', () => closeCompose(true));
$('#mcDiscard').addEventListener('click', () => {
  closeCompose(false);
  toast('Message discarded');
});
box.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    e.stopPropagation();
    closeCompose(true);
  }
});

/* ---------- New label ---------- */
$('#mLabelForm').addEventListener('ombri:valid', () => {
  const name = $('#mLabelName').value.trim();
  const id = fold(name).replace(/[^a-z0-9]+/g, '-');
  if (!lab(id)) LABELS.push({ id, name, c: Number($('[name="lc"]:checked').value) });
  Modal.getOrCreateInstance($('#mLabelNew')).hide();
  $('#mLabelName').value = '';
  paint();
  toast(`Label “${name}” added`);
});

/* ---------- Keyboard ---------- */
document.addEventListener('keydown', (e) => {
  if (e.target.closest('input, textarea, select, [contenteditable="true"]')) {
    if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
      if (e.target.closest('#mCompose')) send();
      else if (e.target.closest('#mReply')) $('#mReply').requestSubmit();
    }
    return;
  }
  if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('.modal.show, .offcanvas.show')) return;
  const rows = rowsNow();
  const k = e.key;
  if (k === 'j' || k === 'k') {
    e.preventDefault();
    const base = state.open ? rows.indexOf(state.open) : state.cursor;
    const next = Math.max(0, Math.min(rows.length - 1, base + (k === 'j' ? 1 : -1)));
    if (state.open) openMail(rows[next], false);
    else {
      state.cursor = next;
      paint();
      $(`[data-open="${rows[next].id}"]`)?.focus();
    }
  } else if (k === 'Enter' && !state.open && rows[state.cursor] && !e.target.closest('button')) openMail(rows[state.cursor]);
  else if (k === 'c') {
    e.preventDefault();
    compose();
  } else if (k === '/') {
    e.preventDefault();
    $('#mQ').focus();
  } else if (k === 'Escape' && state.open) $('#mBack').click();
  else if (state.open) {
    if (k === 'r') {
      e.preventDefault();
      replyText.focus();
    } else if (k === 'f') compose({ forward: state.open });
    else if (k === 's') $('#mOneStar').click();
    else if (k === 'e') move([state.open], 'archive');
    else if (k === '#') move([state.open], 'trash');
    else if (k === 'u') $('[data-one="unread"]').click();
  }
});

/* ---------- Mail settings: signature, away reply, sending (kept in this browser) ---------- */
const SET_KEY = 'ombri.mail.settings';
const SET_DEFAULT = {
  sig: 'Alex Morgan\nNorthwind Home · orders@northwind.store',
  sigOn: true,
  away: false,
  from: '2026-12-24',
  to: '2027-01-02',
  awayMsg: 'Thanks for your message. The shop team is away for the holidays and back on January 3. Orders still ship every weekday.',
  awayTeam: true,
  undo: 10,
  addr: 'orders@northwind.store',
  replyAll: false,
};
let SET = { ...SET_DEFAULT };
try {
  SET = { ...SET_DEFAULT, ...JSON.parse(localStorage.getItem(SET_KEY) || '{}') };
} catch {
  /* settings stay at the defaults */
}
const shortDay = (iso) => new Date(`${iso}T12:00`).toLocaleDateString('en-GB', { day: 'numeric', month: 'short' });
function awayFields() {
  $$('#msAwayBox input, #msAwayBox textarea').forEach((x) => (x.disabled = !$('#msAwayOn').checked));
}
function fillSettings(from = SET) {
  $('#msSig').value = from.sig;
  $('#msSigOn').checked = from.sigOn;
  $('#msAwayOn').checked = from.away;
  $('#msFrom').value = from.from;
  $('#msTo').value = from.to;
  $('#msAwayMsg').value = from.awayMsg;
  $('#msAwayTeam').checked = from.awayTeam;
  $('#msUndo').value = String(from.undo);
  $('#msFromAddr').value = from.addr;
  $('#msReplyAll').checked = from.replyAll;
  $('#msTo').classList.remove('is-invalid');
  awayFields();
  $('#msSig').dispatchEvent(new Event('input', { bubbles: true }));
}
function applySettings() {
  $('#mAway').hidden = !SET.away;
  render($('#mAwayT'), `Away reply is on from ${shortDay(SET.from)} to ${shortDay(SET.to)}`);
  $('#mMode').value = SET.replyAll ? 'all' : 'reply';
  rto();
}
function saveSettings() {
  try {
    localStorage.setItem(SET_KEY, JSON.stringify(SET));
  } catch {
    /* kept for this visit only */
  }
  applySettings();
}
$('#mSet').addEventListener('show.bs.modal', () => fillSettings());
$('#msAwayOn').addEventListener('change', awayFields);
$('#msReset').addEventListener('click', () => fillSettings(SET_DEFAULT));
$('#mSetForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const bad = $('#msAwayOn').checked && $('#msTo').value && $('#msFrom').value && $('#msTo').value < $('#msFrom').value;
  $('#msTo').classList.toggle('is-invalid', Boolean(bad));
  $('#msTo').setAttribute('aria-invalid', String(Boolean(bad)));
  if (bad) {
    $('#msTo').focus();
    return;
  }
  const before = { ...SET };
  SET = {
    sig: $('#msSig').value,
    sigOn: $('#msSigOn').checked,
    away: $('#msAwayOn').checked,
    from: $('#msFrom').value || SET.from,
    to: $('#msTo').value || SET.to,
    awayMsg: $('#msAwayMsg').value,
    awayTeam: $('#msAwayTeam').checked,
    undo: Number($('#msUndo').value),
    addr: $('#msFromAddr').value,
    replyAll: $('#msReplyAll').checked,
  };
  saveSettings();
  Modal.getOrCreateInstance($('#mSet')).hide();
  toast('Mail settings saved', {
    undo: () => {
      SET = before;
      saveSettings();
    },
  });
});
$('#mAwayOff').addEventListener('click', () => {
  SET.away = false;
  saveSettings();
  toast('Away reply turned off', {
    undo: () => {
      SET.away = true;
      saveSettings();
    },
  });
});

/* ---------- Start ---------- */
applySettings();
paint();
initTips($('#mail'));
// email.html?to=someone@example.com opens a new message to them (links from other pages)
const writeTo = new URLSearchParams(window.location.search).get('to');
if (writeTo) compose({ to: [writeTo] });
const first = MAIL.find((m) => m.id === window.location.hash.slice(1));
if (first) openMail(first, false);
else if (!narrow()) openMail(rowsNow()[0], false, false);
