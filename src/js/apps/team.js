/**
 * The Northwind team, shared by the Users, Roles, Chat, Email, Calendar and Kanban pages, so the same people
 * show up everywhere with the same role, picture colour and status.
 *
 *   TEAM            people: { id, name, first, email, role, team, place, status, last, joined, i, twoStep }
 *   ROLES           [{ id, name, about, tone, perms: { area: 'none' | 'view' | 'edit' | 'full' } }]
 *   AREAS           the parts of the store a role can reach: [[id, name, about]]
 *   person(id), face(person, size)   one person, and their picture (initials on a tone)
 */
const { dom } = window.Ombri;
const { html } = dom;

export const ROLES = [
  { id: 'owner', name: 'Owner', about: 'Everything, including billing and deleting the store', tone: 'danger' },
  { id: 'admin', name: 'Admin', about: 'Everything except billing and the owner’s account', tone: 'primary' },
  { id: 'manager', name: 'Store manager', about: 'Products, orders, customers and the team’s rota', tone: 'info' },
  { id: 'support', name: 'Support', about: 'Orders, refunds up to $200 and customer messages', tone: 'success' },
  { id: 'warehouse', name: 'Warehouse', about: 'Picking, packing and stock counts', tone: 'warning' },
  { id: 'viewer', name: 'Read only', about: 'Can look at reports and orders, change nothing', tone: 'secondary' },
];
export const AREAS = [
  ['products', 'Products', 'The catalogue, prices and collections'],
  ['orders', 'Orders', 'Viewing, fulfilling and editing orders'],
  ['refunds', 'Refunds', 'Giving money back'],
  ['customers', 'Customers', 'Contact details, notes and marketing consent'],
  ['inventory', 'Inventory', 'Stock counts and purchase orders'],
  ['reports', 'Reports', 'Sales, traffic and finance reports'],
  ['marketing', 'Marketing', 'Discount codes, emails and campaigns'],
  ['team', 'Team', 'Inviting people and changing roles'],
  ['settings', 'Settings', 'Store details, payments and postage'],
  ['billing', 'Billing', 'The Ombri plan and invoices'],
];
const P = (s) => Object.fromEntries(AREAS.map(([id], i) => [id, ['none', 'view', 'edit', 'full'][Number(s[i])]]));
ROLES[0].perms = P('3333333333');
ROLES[1].perms = P('3333333330');
ROLES[2].perms = P('3323332110');
ROLES[3].perms = P('1222010000');
ROLES[4].perms = P('1100300000');
ROLES[5].perms = P('1101111000');

const RAW = [
  ['Alex Morgan', 'owner', 'Leadership', 'Leeds, UK', 'online'],
  ['Mia Reyes', 'manager', 'Store', 'Leeds, UK', 'online'],
  ['Leo Kim', 'admin', 'Buying', 'Rotterdam, NL', 'away'],
  ['Sara Patel', 'manager', 'Content', 'Leeds, UK', 'online'],
  ['Jordan Lee', 'support', 'Support', 'Dublin, IE', 'online'],
  ['Noor Haddad', 'support', 'Support', 'Remote', 'busy'],
  ['Tom Okafor', 'warehouse', 'Warehouse', 'Leeds, UK', 'online'],
  ['Priya Nair', 'warehouse', 'Warehouse', 'Rotterdam, NL', 'offline'],
  ['Ben Adeyemi', 'viewer', 'Finance', 'Remote', 'offline'],
  ['Ava Lindqvist', 'support', 'Support', 'Oslo, NO', 'away'],
  ['Kenji Sato', 'admin', 'Engineering', 'Remote', 'online'],
  ['Chloé Martin', 'manager', 'Marketing', 'Lyon, FR', 'busy'],
  ['Omar Farouk', 'viewer', 'Finance', 'Leeds, UK', 'invited'],
  ['Isla Brennan', 'support', 'Support', 'Dublin, IE', 'suspended'],
];
const LAST = [
  'Now',
  'Now',
  '12 min ago',
  '3 min ago',
  'Now',
  '1 hour ago',
  'Now',
  'Yesterday',
  '2 days ago',
  '25 min ago',
  'Now',
  '40 min ago',
  'Never',
  '3 weeks ago',
];
export const TEAM = RAW.map(([name, role, team, place, status], i) => {
  const first = name.split(' ')[0];
  return {
    id: `u${i + 1}`,
    name,
    first,
    email: `${first
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .toLowerCase()}@northwind.store`,
    role,
    team,
    place,
    status,
    last: LAST[i],
    joined: new Date(2021 + (i % 5), (i * 5) % 12, 3 + i),
    twoStep: i % 4 !== 3,
    i,
  };
});
export const person = (id) => TEAM.find((p) => p.id === id);
export const role = (id) => ROLES.find((r) => r.id === id);
/** The signed-in person in the sample data (the shop’s owner) */
export const ME = TEAM[0];

const SHAPES = ['clover', 'flower', 'cookie'];
/** A person's picture: initials on their tone; with dot, a presence dot */
export const face = (p, size = '', dot = false) => {
  const av = html`<span class="av ${size} tone-${(p.i % 5) + 1}" data-shape="${SHAPES[p.i % 3]}" aria-hidden="true"
    >${dom.initials(p.name)}</span
  >`;
  return dot
    ? html`<span class="av-wrap av-${p.status === 'online' ? 'on' : p.status === 'busy' ? 'busy' : p.status === 'away' ? 'away' : 'off'}"
        >${av}</span
      >`
    : av;
};
/** A presence status’s label by its id */
export const STATUS_LABEL = {
  online: 'Online',
  away: 'Away',
  busy: 'Busy',
  offline: 'Offline',
  invited: 'Invited',
  suspended: 'Suspended',
};
