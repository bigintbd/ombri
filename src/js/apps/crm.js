/**
 * Northwind's trade customers: the shops, hotels and studios it sells to wholesale. Shared by the Contacts,
 * Contact, Companies, Deals and Leads pages, so a deal moved on one page shows on the others. The people
 * who own each record come from apps/team.js.
 *
 *   COMPANIES   [{ id, name, domain, industry, size, city, country, owner, tier, since, health, i }]
 *   CONTACTS    [{ id, name, title, company, email, phone, owner, stage, last, score, tags, i }]
 *   DEALS       [{ id, name, company, contact, owner, stage, value, prob, close, next, created, i }]
 *   LEADS       [{ id, name, company, title, email, source, score, status, created, owner, i }]
 *   STAGES      the pipeline, in order, with each stage's usual chance of winning
 *   company(id), contact(id), deal(id), contactsOf(co), dealsOf(co or contact), activityOf(contact)
 */
import { TODAY } from './shop.js';

const { dom } = window.Ombri;
const { html, initials, tone } = dom;

const day = (n) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n);
const slug = (s) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '');

export const STAGES = [
  { id: 'lead', name: 'New', prob: 10 },
  { id: 'qualified', name: 'Qualified', prob: 25 },
  { id: 'proposal', name: 'Proposal', prob: 50 },
  { id: 'negotiation', name: 'Negotiation', prob: 75 },
  { id: 'won', name: 'Won', prob: 100 },
  { id: 'lost', name: 'Lost', prob: 0 },
];
/** The pipeline stages a deal is still open in (every stage but won and lost) */
export const OPEN_STAGES = STAGES.filter((s) => s.id !== 'won' && s.id !== 'lost');
export const stage = (id) => STAGES.find((s) => s.id === id);

// [name, industry, size, city, country, owner, tier, since (days ago), health]
const CO = [
  ['Harbour & Pine', 'Home stores', '11 to 50', 'Bristol', 'UK', 'u3', 'Gold', 900, 'Healthy'],
  ['Maison Lune', 'Boutique hotel', '51 to 200', 'Lyon', 'France', 'u12', 'Gold', 640, 'Healthy'],
  ['Nordhavn Living', 'Home stores', '201 to 500', 'Copenhagen', 'Denmark', 'u3', 'Platinum', 1200, 'Healthy'],
  ['Copper Kettle Café', 'Cafés', '1 to 10', 'York', 'UK', 'u2', 'Silver', 300, 'Watch'],
  ['Studio Verde', 'Interior design', '11 to 50', 'Milan', 'Italy', 'u12', 'Silver', 210, 'Healthy'],
  ['The Linen Room', 'Home stores', '1 to 10', 'Edinburgh', 'UK', 'u2', 'Bronze', 120, 'At risk'],
  ['Atlas Hotels', 'Hotel group', '501 to 1,000', 'Dublin', 'Ireland', 'u1', 'Platinum', 1500, 'Healthy'],
  ['Fern & Fable', 'Gift shops', '11 to 50', 'Manchester', 'UK', 'u3', 'Silver', 420, 'Watch'],
  ['Bloom Florists', 'Florists', '1 to 10', 'Leeds', 'UK', 'u2', 'Bronze', 60, 'Healthy'],
  ['Kaya Spa', 'Spas', '11 to 50', 'Amsterdam', 'Netherlands', 'u12', 'Gold', 500, 'At risk'],
  ['Westbrook Co-op', 'Co-operative', '201 to 500', 'Cardiff', 'UK', 'u1', 'Gold', 800, 'Healthy'],
  ['Oak Street Market', 'Markets', '51 to 200', 'Oslo', 'Norway', 'u3', 'Silver', 260, 'Watch'],
  ['Sora Ceramics', 'Makers', '1 to 10', 'Kyoto', 'Japan', 'u12', 'Bronze', 30, 'Healthy'],
  ['Little Haven B&B', 'Guest houses', '1 to 10', 'Galway', 'Ireland', 'u2', 'Bronze', 15, 'Healthy'],
];
export const COMPANIES = CO.map(([name, industry, size, city, country, owner, tier, since, health], i) => ({
  id: `co${i + 1}`,
  name,
  domain: `${slug(name)}.example.com`,
  industry,
  size,
  city,
  country,
  owner,
  tier,
  since: day(-since),
  health,
  i,
}));
export const company = (id) => COMPANIES.find((c) => c.id === id);

const PEOPLE = [
  ['Grace Holloway', 'Buyer', 0],
  ['Daniel Ashworth', 'Owner', 0],
  ['Camille Roux', 'Head of purchasing', 1],
  ['Hugo Bernard', 'General manager', 1],
  ['Freja Madsen', 'Category manager', 2],
  ['Mads Kjær', 'Head of buying', 2],
  ['Ida Nielsen', 'Store planner', 2],
  ['Hannah Briggs', 'Owner', 3],
  ['Luca Romano', 'Lead designer', 4],
  ['Giulia Ferri', 'Project manager', 4],
  ['Fiona MacLeod', 'Owner', 5],
  ['Siobhán Kelly', 'Procurement lead', 6],
  ['Conor Walsh', 'Housekeeping director', 6],
  ['Aoife Byrne', 'Finance', 6],
  ['Rory Patel', 'Owner', 7],
  ['Ellie Shaw', 'Buyer', 7],
  ['Zara Ahmed', 'Owner', 8],
  ['Pieter de Vries', 'Spa director', 9],
  ['Sanne Bakker', 'Operations', 9],
  ['Gareth Rhys', 'Head of non-food', 10],
  ['Megan Lloyd', 'Buyer', 10],
  ['Ingrid Berg', 'Market manager', 11],
  ['Yui Tanaka', 'Founder', 12],
  ['Niamh Doyle', 'Owner', 13],
  ['Owen Price', 'Assistant buyer', 10],
  ['Lars Holm', 'Visual merchandiser', 2],
];
const CSTAGE = [
  'Customer',
  'Customer',
  'Customer',
  'Prospect',
  'Customer',
  'Prospect',
  'Customer',
  'Lead',
  'Customer',
  'Prospect',
  'Churned',
  'Customer',
  'Prospect',
  'Customer',
  'Customer',
  'Lead',
  'Prospect',
  'Customer',
  'Lead',
  'Customer',
  'Customer',
  'Prospect',
  'Lead',
  'Lead',
  'Prospect',
  'Customer',
];
const TAGS = [['Key account'], ['Trade fair'], ['Key account', 'Hotels'], [], ['Newsletter'], ['Samples sent'], [], ['Referral']];
export const CONTACTS = PEOPLE.map(([name, title, co], i) => {
  const c = COMPANIES[co];
  const first = slug(name.split(' ')[0]);
  return {
    id: `ct${i + 1}`,
    name,
    title,
    company: c.id,
    email: `${first}@${c.domain}`,
    phone: `+44 7700 9${String(10000 + i * 371).slice(-5)}`,
    owner: c.owner,
    stage: CSTAGE[i],
    last: day(-((i * 5) % 34)),
    score: 35 + ((i * 29) % 63),
    tags: TAGS[i % TAGS.length],
    i,
  };
});
export const contact = (id) => CONTACTS.find((c) => c.id === id);
export const contactsOf = (co) => CONTACTS.filter((c) => c.company === co.id);

// [deal name, company index, contact index, stage, value, close offset, next step]
const DL = [
  ['Spring range for 4 stores', 0, 0, 'negotiation', 18400, 9, 'Send revised prices'],
  ['Room linens refresh', 1, 2, 'proposal', 32600, 21, 'Samples to the hotel'],
  ['Flagship store fit-out', 2, 4, 'qualified', 54000, 40, 'Visit the Copenhagen store'],
  ['Café tableware', 3, 7, 'lead', 2800, 30, 'First call'],
  ['Show flat styling', 4, 8, 'won', 9600, -6, 'Invoice sent'],
  ['Gift shop starter pack', 5, 10, 'lost', 1900, -12, 'Went with a cheaper supplier'],
  ['Atlas guest rooms, phase 2', 6, 11, 'negotiation', 86500, 14, 'Contract with their legal team'],
  ['Christmas gift range', 7, 14, 'proposal', 7400, 11, 'Agree the delivery date'],
  ['Shop window displays', 8, 16, 'qualified', 3200, 26, 'Send the lookbook'],
  ['Treatment room textiles', 9, 17, 'proposal', 14800, 18, 'Quote for 40 robes'],
  ['Co-op home aisle', 10, 19, 'negotiation', 41200, 7, 'Final margin call'],
  ['Market stall kits', 11, 21, 'lead', 5600, 45, 'Qualify the budget'],
  ['Studio collaboration', 12, 22, 'qualified', 6200, 33, 'Design a joint range'],
  ['Guest room bundles', 13, 23, 'lead', 2400, 38, 'Book a call'],
  ['Atlas spa linens', 6, 12, 'won', 22800, -20, 'Delivered'],
  ['Nordhavn kitchen line', 2, 5, 'proposal', 27500, 24, 'Pricing review'],
  ['Maison Lune restaurant', 1, 3, 'qualified', 11200, 29, 'Tasting-room visit'],
  ['Harbour & Pine lighting', 0, 1, 'won', 12300, -30, 'Paid'],
  ['Westbrook bathroom range', 10, 20, 'lead', 9800, 50, 'Send the catalogue'],
  ['Kaya retail shelf', 9, 18, 'lost', 4100, -9, 'Paused their retail plan'],
  ['Fern & Fable spring', 7, 15, 'qualified', 6900, 35, 'Range meeting'],
  ['Oak Street Easter', 11, 21, 'proposal', 4800, 16, 'Confirm stall count'],
  ['Nordhavn outdoor range', 2, 25, 'negotiation', 31800, 12, 'Delivery schedule'],
  ['Atlas lobby styling', 6, 13, 'qualified', 15600, 42, 'Mood board'],
];
export const DEALS = DL.map(([name, co, ct, st, value, close, next], i) => ({
  id: `d${i + 1}`,
  name,
  company: COMPANIES[co].id,
  contact: CONTACTS[ct].id,
  owner: COMPANIES[co].owner,
  stage: st,
  value,
  prob: stage(st).prob,
  close: day(close),
  next,
  created: day(-20 - ((i * 13) % 70)),
  i,
}));
export const deal = (id) => DEALS.find((d) => d.id === id);
export const dealsOf = (rec) => DEALS.filter((d) => (rec.id.startsWith('co') ? d.company === rec.id : d.contact === rec.id));

// [name, company, title, source, score, status, created offset]
const LD = [
  ['Ruth Adler', 'Adler Interiors', 'Founder', 'Website', 82, 'New', 0],
  ['Tomás Silva', 'Casa Silva', 'Buyer', 'Trade fair', 74, 'Contacted', -1],
  ['Emma Wright', 'Wright & Daughter', 'Owner', 'Referral', 91, 'Qualified', -2],
  ['Jakub Nowak', 'Nowak Hotels', 'Procurement', 'Outbound', 46, 'Contacted', -3],
  ['Lina Haddad', 'Lina Home', 'Owner', 'Instagram', 63, 'New', -3],
  ['Peter Grün', 'Grün Möbel', 'Head of buying', 'Trade fair', 58, 'New', -4],
  ['Sophie Laurent', 'Hôtel Laurent', 'General manager', 'Website', 88, 'Qualified', -5],
  ['Arjun Mehta', 'Mehta Gifts', 'Owner', 'Ads', 31, 'Unqualified', -6],
  ['Clara Jensen', 'Jensen Studio', 'Designer', 'Referral', 77, 'Contacted', -7],
  ['Ben Carter', 'Carter Cafés', 'Operations', 'Website', 52, 'New', -8],
  ['Marta Kowalska', 'Kowalska Spa', 'Owner', 'Instagram', 69, 'Contacted', -9],
  ['Felix Braun', 'Braun & Co', 'Buyer', 'Outbound', 24, 'Unqualified', -11],
  ['Hana Novak', 'Novak Living', 'Category lead', 'Trade fair', 81, 'Qualified', -12],
  ['Oliver Grant', 'Grant Guest Houses', 'Owner', 'Ads', 40, 'New', -13],
  ['Elena Rossi', 'Rossi Casa', 'Buyer', 'Website', 72, 'Contacted', -15],
  ['Sam Taylor', 'Taylor Market', 'Manager', 'Referral', 66, 'New', -16],
  ['Nadia Petrova', 'Petrova Design', 'Founder', 'Instagram', 55, 'Contacted', -18],
  ['Will Hughes', 'Hughes Hardware', 'Owner', 'Outbound', 19, 'Unqualified', -21],
];
const OWNERS = ['u2', 'u3', 'u12', 'u1'];
/** Where leads come from, in the order the filters and charts list them */
export const SOURCES = ['Website', 'Trade fair', 'Referral', 'Instagram', 'Ads', 'Outbound'];
export const LEADS = LD.map(([name, co, title, source, score, status, created], i) => ({
  id: `l${i + 1}`,
  name,
  company: co,
  title,
  email: `${slug(name.split(' ')[0])}@${slug(co)}.example.com`,
  source,
  score,
  status,
  created: day(created),
  owner: OWNERS[i % OWNERS.length],
  i,
}));

/* ---------- A contact's history: calls, emails, meetings and notes, newest first ---------- */
const KINDS = [
  ['email', 'mail', 'Emailed', 'Sent the spring price list'],
  ['call', 'phone', 'Call', 'Talked through delivery dates; happy with four weeks'],
  ['meeting', 'calendar-days', 'Meeting', 'Range review at their office'],
  ['note', 'sticky-note', 'Note', 'Prefers email to calls before 10 am'],
  ['deal', 'handshake', 'Deal moved', 'Moved to Proposal'],
];
export function activityOf(c) {
  return Array.from({ length: 7 }, (_, k) => {
    const [kind, ic, what, text] = KINDS[(c.i + k) % KINDS.length];
    return { kind, icon: ic, what, text, at: day(-(k * 4 + (c.i % 3))), by: c.owner };
  });
}

/* ---------- Small read-outs ---------- */
const STAGE_TONE = { Lead: 'neutral', Prospect: 'note', Customer: 'positive', Churned: 'critical' };
const HEALTH_TONE = { Healthy: 'positive', Watch: 'caution', 'At risk': 'critical' };
const LEAD_TONE = { New: 'accent', Contacted: 'note', Qualified: 'positive', Unqualified: 'neutral' };
const DEAL_TONE = { lead: 'neutral', qualified: 'note', proposal: 'accent', negotiation: 'caution', won: 'positive', lost: 'critical' };
const TIER_TONE = { Platinum: 'accent', Gold: 'caution', Silver: 'neutral', Bronze: 'note' };
const pill = (t, text) => html`<span class="badge badge-dot rounded-pill badge-soft-${t}">${text}</span>`;
/** A contact’s stage as a coloured pill */
export const contactTag = (s) => pill(STAGE_TONE[s], s);
/** A company’s health as a coloured pill */
export const healthTag = (s) => pill(HEALTH_TONE[s], s);
/** A lead’s status as a coloured pill */
export const leadTag = (s) => pill(LEAD_TONE[s], s);
/** A deal’s stage, by stage id, as a coloured pill with the stage’s name */
export const dealTag = (id) => pill(DEAL_TONE[id], stage(id).name);
/** A company’s tier as a soft badge */
export const tierTag = (t) => html`<span class="badge rounded-pill badge-soft-${TIER_TONE[t]}">${t}</span>`;

/** A company's mark: its initials on a rounded square in its tone */
export const logo = (co, size = '') =>
  html`<span class="av av-initials ${size} is-square ${tone(co.i + 2)}" aria-hidden="true">${initials(co.name)}</span>`;
/** A contact's picture: the initials of their first and last names on their tone (the shared script turns
 *  them into a drawn face) */
const twoInitials = (name) => {
  const w = name.split(' ');
  return `${w[0][0]}${w.length > 1 ? w[w.length - 1][0] : ''}`.toUpperCase();
};
/** A contact’s picture: their initials on their tone and shape (size: '', 'av-sm', 'av-lg' …) */
export const pic = (c, size = '') =>
  html`<span class="av ${size} ${tone(c.i)}" data-shape="${['flower', 'cookie', 'clover'][c.i % 3]}" aria-hidden="true"
    >${twoInitials(c.name)}</span
  >`;
/** A score from 0 to 100 as a short bar with the figure beside it */
export const scoreBar = (n) =>
  html`<span class="score ${n >= 70 ? 'is-hot' : n >= 45 ? 'is-warm' : 'is-cold'}" title="Score ${n} of 100"
    ><span class="score-b"><i data-var-w="${n}%"></i></span><b class="num">${n}</b></span
  >`;
/** Money in short form: $950, $4.2k, $38k, $1.25M */
export const k = (v) => (v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : v >= 1000 ? `$${(v / 1000).toFixed(v >= 1e4 ? 0 : 1)}k` : `$${v}`);
