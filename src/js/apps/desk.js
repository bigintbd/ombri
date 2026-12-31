/**
 * Northwind's support desk: the questions its shoppers send, shared by the Tickets and Ticket pages. Each
 * ticket comes from a real customer in apps/shop.js and, where it is about an order, points at that order;
 * the support team comes from apps/team.js.
 *
 *   TICKETS     [{ id, no, subject, customer, order, channel, status, pri, who, group, created, updated,
 *                  due, tags, csat, thread: [{ kind: 'customer' | 'reply' | 'note' | 'event', by, at, text }] }]
 *   AGENTS      the people who answer tickets         GROUPS   the queues a ticket can sit in
 *   REPLIES     saved replies: [{ id, name, text }]   ANSWERS  help answers to send a customer
 *   ticket(no), slaLeft(t), statusTag(s), priTag(p), channelIcon(c)
 */
import { CUSTOMERS, ORDERS, ordersOf, TODAY } from './shop.js';
import { TEAM } from './team.js';

const { dom } = window.Ombri;
const { html, icon } = dom;

const at = (days, h = 10, m = 0) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + days, h, m);
// the desk's clock stands at 11:30 on the sample "today"
export const NOW = at(0, 11, 30);

// the support team, then the owner (TEAM[0]), who answers a few tickets too
export const AGENTS = [...TEAM.filter((p) => p.role === 'support' || p.id === 'u2'), TEAM[0]];
export const GROUPS = ['Orders', 'Returns', 'Billing', 'Products'];
/** Ticket statuses as [id, name], in the order the board and filters show them */
export const STATUSES = [
  ['open', 'Open'],
  ['pending', 'Waiting on customer'],
  ['hold', 'On hold'],
  ['solved', 'Solved'],
];
/** A ticket status’s name by its id */
export const STATUS_NAME = Object.fromEntries(STATUSES);
/** Ticket priorities as [id, name], most pressing first */
export const PRIS = [
  ['urgent', 'Urgent'],
  ['high', 'High'],
  ['normal', 'Normal'],
  ['low', 'Low'],
];
/** A ticket priority’s name by its id */
export const PRI_NAME = Object.fromEntries(PRIS);
/** How a ticket came in: id → [icon name, label] */
export const CHANNELS = {
  email: ['mail', 'Email'],
  chat: ['message-circle', 'Chat'],
  phone: ['phone', 'Phone'],
  form: ['file-text', 'Web form'],
};
// first replies are due within these hours, by priority
const SLA = { urgent: 1, high: 4, normal: 8, low: 24 };

// [subject, group, channel, status, pri, agent index or -1, hours ago created, tags, opening message]
const RAW = [
  [
    'Parcel says delivered but it isn’t here',
    'Orders',
    'email',
    'open',
    'urgent',
    -1,
    0.6,
    ['Missing parcel'],
    'The tracking says my order was delivered this morning but nothing has arrived and my neighbours don’t have it. Can you help?',
  ],
  [
    'Wrong colour sent',
    'Returns',
    'chat',
    'open',
    'high',
    0,
    2,
    ['Wrong item'],
    'I ordered the linen tote in Moss but got Sand. I need it for a gift on Saturday.',
  ],
  [
    'Can I change my delivery address?',
    'Orders',
    'email',
    'open',
    'normal',
    5,
    3.5,
    ['Address change'],
    'I’ve just moved. Could the order go to my new flat instead? It hasn’t shipped yet.',
  ],
  [
    'Charged twice',
    'Billing',
    'email',
    'open',
    'urgent',
    2,
    1.2,
    ['Double charge'],
    'My card shows two payments for the same order. Please refund one of them.',
  ],
  [
    'When will the wool throw be back?',
    'Products',
    'form',
    'pending',
    'low',
    0,
    26,
    ['Back in stock'],
    'The grey wool throw has been sold out for weeks. Is it coming back before Christmas?',
  ],
  [
    'Refund not received',
    'Billing',
    'email',
    'hold',
    'high',
    3,
    52,
    ['Refund'],
    'I returned my lamp two weeks ago and still haven’t had the money back.',
  ],
  [
    'Discount code doesn’t work',
    'Billing',
    'chat',
    'open',
    'normal',
    -1,
    5,
    ['Discount code'],
    'WINTER10 says it isn’t valid, but the email said it lasts until Sunday.',
  ],
  [
    'Broken mug in the box',
    'Returns',
    'email',
    'open',
    'high',
    1,
    7,
    ['Damaged'],
    'One of the four mugs arrived in pieces. I’ve attached a photo.',
  ],
  ['Gift note missing', 'Orders', 'form', 'solved', 'low', 2, 30, ['Gift'], 'The order went to my mum without the gift note I wrote.'],
  [
    'Do the candles have a scent?',
    'Products',
    'chat',
    'solved',
    'low',
    0,
    48,
    ['Product question'],
    'Are the beeswax pillar candles scented? My partner has allergies.',
  ],
  [
    'Return label won’t print',
    'Returns',
    'email',
    'pending',
    'normal',
    3,
    20,
    ['Return label'],
    'The link in your email gives me a blank page.',
  ],
  [
    'Order stuck on packed',
    'Orders',
    'phone',
    'open',
    'normal',
    2,
    9,
    ['Late delivery'],
    'Called to ask why the order has said packed for three days.',
  ],
  [
    'Invoice with our company name',
    'Billing',
    'email',
    'pending',
    'low',
    1,
    70,
    ['Invoice'],
    'Could I have an invoice with our company name and VAT number on it?',
  ],
  ['Cushion cover size', 'Products', 'form', 'solved', 'low', 3, 96, ['Product question'], 'Will the 45 cm cover fit a 50 cm insert?'],
  [
    'Cancel my order please',
    'Orders',
    'email',
    'open',
    'high',
    -1,
    1.8,
    ['Cancel'],
    'I ordered by mistake. Please cancel before it ships.',
  ],
  [
    'Exchange for a larger size',
    'Returns',
    'chat',
    'hold',
    'normal',
    5,
    40,
    ['Exchange'],
    'The apron is too small. Can I swap it for a large?',
  ],
  [
    'Payment declined three times',
    'Billing',
    'phone',
    'solved',
    'normal',
    2,
    120,
    ['Payment'],
    'My card keeps being declined at checkout.',
  ],
  ['Lamp flickers', 'Products', 'email', 'open', 'high', 5, 11, ['Faulty'], 'The arc desk lamp flickers when it’s dimmed.'],
  ['Where is my order?', 'Orders', 'chat', 'solved', 'normal', 1, 60, ['Late delivery'], 'It’s been a week and nothing has come.'],
  [
    'Wrong price at checkout',
    'Billing',
    'form',
    'open',
    'normal',
    -1,
    4,
    ['Pricing'],
    'The planter showed £18 on the page but £22 in the basket.',
  ],
  [
    'Courier left parcel in the rain',
    'Orders',
    'email',
    'pending',
    'normal',
    0,
    28,
    ['Damaged'],
    'The box was soaked and the throw inside is wet.',
  ],
  [
    'Can I collect from the Leeds store?',
    'Orders',
    'chat',
    'solved',
    'low',
    2,
    80,
    ['Pickup'],
    'Is it possible to collect my order instead of delivery?',
  ],
];
// the team's first answer on each ticket, in the order of RAW
const REPLY = [
  'Thanks for letting us know. I’ve opened a claim with the courier and will update you by tomorrow.',
  'Sorry about that. I’ve sent the Moss tote by express today so it arrives before Saturday, and you can keep the other one.',
  'No problem: I’ve changed the address before it shipped. You’ll get a new tracking email.',
  'You’re right, the second payment was a hold that drops off in a few days. I’ve released it now.',
  'It’s due back on January 9. I’ve added you to the list, so we’ll email you the moment it’s in.',
  'I’m sorry for the wait. Your return reached us on Dec 12; I’ve asked the finance team to check the refund today.',
  'WINTER10 needs a basket of £40 or more. Yours is £36, so add one more item and it will work.',
  'I’m sorry it broke. A new mug is on its way, and there is no need to send the old one back.',
  'Sorry the note didn’t make it. I’ve emailed your mum the message with a 10% code from us.',
  'They’re unscented: pure beeswax with a cotton wick, so they should be fine for your partner.',
  'Here’s a new label as a PDF. If it still won’t open, you can show this email at any post office.',
  'The courier missed the pickup on Monday. It went out this morning and should reach you tomorrow.',
  'Of course. Reply with your company name and VAT number and I’ll send a new invoice today.',
  'The 45 cm cover is snug on a 50 cm insert, which most people like for a fuller cushion.',
  'Done: I cancelled it before it was packed, and the refund is on its way to your card.',
  'Happy to swap it. I’ve sent a return label; the large goes out as soon as the small is scanned.',
  'Your bank stopped the payment as unusual. Once you confirm it with them, it will go through.',
  'Sorry about the flicker. Could you tell me which bulb you’re using? Some LED bulbs don’t dim well.',
  'It was held at the depot by the snow. It’s out for delivery today.',
  'The basket was right: the £18 price ended on Sunday and the page hadn’t updated. I’ve refunded the £4.',
  'I’m sorry it got wet. A new throw is on its way, and I’ve told the courier.',
  'Yes. Choose Collect in store at checkout and we’ll text you when it’s ready at the Leeds shop.',
];

const BAG = CUSTOMERS.filter((c) => c.orders);
// ratings left on solved tickets, in the order the tickets were solved
const CSAT = [5, 4, 5, 5, 2, 5];
let rated = 0;
export const TICKETS = RAW.map(([subject, group, channel, status, pri, ag, hours, tags, text], n) => {
  const customer = BAG[(n * 7) % BAG.length];
  const orders = ordersOf(customer);
  const order =
    group === 'Orders' || group === 'Returns' || /charged|refund/i.test(subject) ? orders[n % orders.length] || ORDERS[n] : null;
  const created = new Date(NOW - hours * 3600000);
  const who = ag < 0 ? null : AGENTS[ag % AGENTS.length].id;
  const thread = [{ kind: 'customer', by: customer.id, at: created, text }];
  if (who) thread.push({ kind: 'event', by: who, at: new Date(+created + 600000), text: 'assigned' });
  if (status !== 'open' || n % 3 === 0) {
    thread.push({ kind: 'reply', by: who || AGENTS[0].id, at: new Date(+created + Math.min(hours, 3) * 1800000), text: REPLY[n] });
  }
  if (status === 'hold')
    thread.push({
      kind: 'note',
      by: who,
      at: new Date(+created + 5400000),
      text: 'Waiting for the courier’s claim team before we refund.',
    });
  if (status === 'solved')
    thread.push({ kind: 'customer', by: customer.id, at: new Date(+created + 7200000), text: 'That’s sorted, thank you!' });
  const replied = thread.some((m) => m.kind === 'reply');
  return {
    id: String(5120 - n),
    no: `#${5120 - n}`,
    subject,
    customer,
    order,
    channel,
    status,
    pri,
    who,
    group,
    created,
    updated: thread[thread.length - 1].at,
    // the first reply is due within the priority's hours; once replied, the clock stops
    due: replied ? null : new Date(+created + SLA[pri] * 3600000),
    tags,
    csat: status === 'solved' ? CSAT[rated++ % CSAT.length] : null,
    thread,
    i: n,
  };
});
export const ticket = (no) => TICKETS.find((t) => t.id === String(no).replace('#', ''));

export const REPLIES = [
  {
    id: 'thanks',
    name: 'Thanks, looking into it',
    text: 'Thanks for getting in touch. I’m looking into this now and will come back to you today.',
  },
  { id: 'track', name: 'Tracking link', text: 'Here is your tracking link. Couriers usually update it by 8 pm on the day of delivery.' },
  {
    id: 'return',
    name: 'How to return',
    text: 'You can start a return from your account: choose the order, then Return items. We email you a label to print.',
  },
  { id: 'refund', name: 'Refund timing', text: 'Refunds reach your card within 5 to 10 working days of us receiving the item.' },
  {
    id: 'sorry',
    name: 'Sorry, sending a new one',
    text: 'I’m sorry it arrived like this. I’ve sent a replacement today by express, and there is no need to send the old one back.',
  },
  {
    id: 'close',
    name: 'Anything else?',
    text: 'Is there anything else I can help with? If not, I’ll close this ticket, and you can reply any time to open it again.',
  },
];
export const ANSWERS = [
  {
    id: 'a1',
    title: 'How long does delivery take?',
    group: 'Orders',
    text: 'Standard delivery takes 2 to 4 working days in the UK, and express arrives the next working day.',
  },
  {
    id: 'a2',
    title: 'Changing an address after ordering',
    group: 'Orders',
    text: 'We can change the address until the order is packed. After that, the courier can redirect it.',
  },
  {
    id: 'a3',
    title: 'Returning an item',
    group: 'Returns',
    text: 'You have 30 days to return anything unused. Start a return from your account to get a free label.',
  },
  {
    id: 'a4',
    title: 'Damaged or wrong items',
    group: 'Returns',
    text: 'Send us a photo within 7 days and we’ll replace it or refund you, whichever you prefer.',
  },
  {
    id: 'a5',
    title: 'When will I get my refund?',
    group: 'Billing',
    text: 'Refunds go back to the card you paid with, within 5 to 10 working days of the return arriving.',
  },
  {
    id: 'a6',
    title: 'Discount codes',
    group: 'Billing',
    text: 'One code per order. Codes don’t apply to gift cards or items already on sale.',
  },
  { id: 'a7', title: 'Product care', group: 'Products', text: 'Wash linen at 40 °C and dry flat. Wool throws are dry clean only.' },
];

/* ---------- Clocks ---------- */
/** Minutes until the first reply is due (negative once overdue), or null when it has been answered */
export const slaLeft = (t) => (t.due && t.status !== 'solved' ? Math.round((t.due - NOW) / 60000) : null);
/** Time left to the first reply, or time over it, in words ("1 h 20 min left", "15 min over"); '' once answered */
export function slaText(t) {
  const m = slaLeft(t);
  if (m === null) return '';
  const abs = Math.abs(m);
  const span = abs >= 60 ? `${Math.floor(abs / 60)} h ${abs % 60 ? `${abs % 60} min` : ''}`.trim() : `${abs} min`;
  return m < 0 ? `${span} over` : `${span} left`;
}
/** How long ago a moment was, from the desk’s clock: "5 min ago", "3 h ago", "Yesterday", "4 days ago" */
export function since(d) {
  const m = Math.round((NOW - d) / 60000);
  if (m < 60) return `${Math.max(1, m)} min ago`;
  const h = Math.round(m / 60);
  if (h < 24) return `${h} h ago`;
  const days = Math.round(h / 24);
  return days === 1 ? 'Yesterday' : `${days} days ago`;
}

/* ---------- Small read-outs ---------- */
const STATUS_TONE = { open: 'accent', pending: 'caution', hold: 'neutral', solved: 'positive' };
export const statusTag = (s) => html`<span class="badge badge-dot rounded-pill badge-soft-${STATUS_TONE[s]}">${STATUS_NAME[s]}</span>`;
export const priTag = (p) => html`<span class="pri pri-${p}">${icon('flag')}${PRI_NAME[p]}</span>`;
/** The first-reply clock as a small tag, amber within the hour and red once over; '' once answered */
export const slaTag = (t) => {
  const m = slaLeft(t);
  if (m === null) return '';
  return html`<span class="sla ${m < 0 ? 'is-over' : m < 60 ? 'is-soon' : ''}">${icon('timer')}${slaText(t)}</span>`;
};
export const channelIcon = (c) =>
  html`<span class="tk-ch" title="${CHANNELS[c][1]}">${icon(CHANNELS[c][0])}<span class="visually-hidden">${CHANNELS[c][1]}</span></span>`;
