/**
 * Docs, Tables page: data tables built with Ombri.table, each a short, complete example.
 * The rows are made up here, so every example stands alone.
 */
const { table, toast, dom } = window.Ombri;
const { $ } = dom;

// #region rows
const people = ['Mia Reyes', 'Leo Kim', 'Sara Patel', 'Jordan Lee', 'Noor Haddad', 'Tom Okafor', 'Ana Lima', 'Priya Nair'];
const states = ['Paid', 'Pending', 'Refunded'];
const orders = Array.from({ length: 24 }, (_, i) => ({
  id: `NW-${1040 + i}`,
  customer: people[i % people.length],
  status: states[(i * 7) % 3],
  total: Math.round(((i * 37) % 290) + 24.5),
}));
const money = (v) => `$${v.toFixed(2)}`;
// #endregion rows

// #region basic
table($('#dxBasic'), {
  label: 'Orders',
  columns: [
    { key: 'id', label: 'Order', sort: true },
    { key: 'customer', label: 'Customer', sort: true },
    { key: 'status', label: 'Status', sort: true },
    { key: 'total', label: 'Total', sort: true, align: 'end', cell: (r) => money(r.total) },
  ],
  rows: orders,
  pageSize: 5,
  search: { placeholder: 'Search orders', keys: ['id', 'customer'] },
  filter: { key: 'status', label: 'Status', options: ['All', ...states] },
  select: true,
  actions: () => [
    { id: 'open', label: 'Open', icon: 'eye' },
    { id: 'refund', label: 'Refund', icon: 'rotate-ccw', danger: true },
  ],
  onAction: (id, row) => toast(`${id === 'open' ? 'Opening' : 'Refund for'} ${row.id}`),
});
// Icons used here: i-eye i-rotate-ccw
// #endregion basic

// #region edit
table($('#dxEdit'), {
  label: 'Orders you can edit',
  columns: [
    { key: 'id', label: 'Order' },
    { key: 'customer', label: 'Customer', edit: 'text', validate: (v) => (v.trim() ? '' : 'Enter a name') },
    { key: 'status', label: 'Status', edit: 'select', options: states, total: 'count' },
    {
      key: 'total',
      label: 'Total',
      align: 'end',
      edit: 'number',
      cell: (r) => money(r.total),
      total: 'sum',
      totalFormat: money,
    },
  ],
  rows: orders.slice(0, 6).map((r) => ({ ...r })),
  pageSize: 6,
  onEdit: (row, key, value) => toast(`${row.id}: ${key} is now ${value}`),
});
// #endregion edit

// #region arrange
table($('#dxArrange'), {
  label: 'Packing order',
  columns: [
    { key: 'id', label: 'Order' },
    { key: 'customer', label: 'Customer' },
    { key: 'status', label: 'Status' },
    { key: 'total', label: 'Total', align: 'end', cell: (r) => money(r.total) },
  ],
  rows: orders.slice(0, 6),
  pageSize: 6,
  resizable: true,
  reorder: true,
  rowDrag: true,
  onRowMove: (rows) => toast(`${rows[0].id} is now first`),
});
// #endregion arrange

// #region infinite
const allRows = Array.from({ length: 120 }, (_, i) => ({ ...orders[i % orders.length], id: `NW-${2000 + i}` }));
table($('#dxInfinite'), {
  label: 'Every order',
  columns: [
    { key: 'id', label: 'Order' },
    { key: 'customer', label: 'Customer' },
    { key: 'total', label: 'Total', align: 'end', cell: (r) => money(r.total) },
  ],
  rows: allRows.slice(0, 20), // the first batch; the rest come as the box scrolls
  infinite: {
    batch: 20,
    total: allRows.length,
    // a server call in a real app; here the rows come from the list above
    fetch: (from, count) => Promise.resolve(allRows.slice(from, from + count)),
  },
});
// #endregion infinite

// #region tree
table($('#dxTree'), {
  label: 'Budget',
  tree: { open: ['mkt'] },
  rows: [
    {
      id: 'mkt',
      name: 'Marketing',
      budget: 60000,
      children: [
        { id: 'ads', name: 'Search ads', budget: 42000 },
        { id: 'shoot', name: 'Photo shoots', budget: 18000 },
      ],
    },
    {
      id: 'ops',
      name: 'Operations',
      budget: 97000,
      children: [
        { id: 'ship', name: 'Carriers', budget: 88000 },
        { id: 'ret', name: 'Returns', budget: 9000 },
      ],
    },
  ],
  columns: [
    { key: 'name', label: 'Team or line', sort: true },
    { key: 'budget', label: 'Budget', sort: true, align: 'end', cell: (r) => `$${r.budget.toLocaleString('en-US')}` },
  ],
});
// #endregion tree

// #region virtual
const many = Array.from({ length: 20000 }, (_, i) => ({ id: i + 1, sku: `SKU-${String(i + 1).padStart(5, '0')}`, stock: (i * 37) % 500 }));
table($('#dxVirtual'), {
  label: 'Stock by SKU',
  rows: many,
  virtual: true,
  search: { placeholder: 'Search 20,000 SKUs', keys: ['sku'] },
  columns: [
    { key: 'sku', label: 'SKU', sort: true },
    { key: 'stock', label: 'In stock', sort: true, align: 'end' },
  ],
});
// #endregion virtual

// #region cells
table($('#dxCells'), {
  label: 'Orders, as a grid',
  rows: orders.slice(0, 8),
  cells: true,
  columns: [
    { key: 'id', label: 'Order', sort: true },
    { key: 'customer', label: 'Customer', sort: true },
    { key: 'status', label: 'Status', sort: true },
    // copied as a plain number, shown as money
    { key: 'total', label: 'Total', sort: true, align: 'end', cell: (o) => money(o.total), copy: (o) => o.total.toFixed(2) },
  ],
});
$('#dxCells').addEventListener('ombri:copy', (e) => toast(`Copied ${e.detail.cells} cells`));
// #endregion cells

// #region server
// stands in for your server: filter, sort, then send one page and the count
const everyone = Array.from({ length: 480 }, (_, i) => ({ id: i + 1, name: `Customer ${i + 1}`, orders: (i * 13) % 40 }));
function fetchCustomers({ page, size, sort, q, signal }) {
  return new Promise((resolve, reject) => {
    const wait = setTimeout(() => {
      let list = everyone.filter((c) => !q || c.name.toLowerCase().includes(q.toLowerCase()));
      const s = sort[0];
      if (s) list = [...list].sort((a, b) => (a[s.key] > b[s.key] ? 1 : a[s.key] < b[s.key] ? -1 : 0) * (s.dir === 'asc' ? 1 : -1));
      resolve({ rows: list.slice((page - 1) * size, page * size), total: list.length });
    }, 350);
    signal.addEventListener('abort', () => {
      clearTimeout(wait);
      reject(new DOMException('Replaced', 'AbortError'));
    });
  });
}
table($('#dxServer'), {
  label: 'Customers on the server',
  server: fetchCustomers, // in a real page: ({ page, size, sort, q, signal }) => fetch(url, { signal }).then((r) => r.json())
  pageSizes: [8, 16],
  search: { placeholder: 'Search 480 customers' },
  columns: [
    { key: 'name', label: 'Customer', sort: true },
    { key: 'orders', label: 'Orders', sort: true, align: 'end' },
  ],
});
// #endregion server

// #region views
table($('#dxViews'), {
  label: 'Orders with views',
  rows: orders,
  pageSize: 6,
  search: { placeholder: 'Search orders', keys: ['id', 'customer'] },
  filter: { key: 'status', label: 'Status', options: ['Any status', ...states] },
  columnsMenu: true,
  views: {
    key: 'docs-orders',
    presets: [
      { name: 'Refunds, largest first', state: { filter: 'Refunded', sorts: [{ key: 'total', dir: 'desc' }] } },
      { name: 'Waiting to pay', state: { filter: 'Pending', hidden: ['status'] } },
    ],
  },
  columns: [
    { key: 'id', label: 'Order', sort: true, toggle: false },
    { key: 'customer', label: 'Customer', sort: true },
    { key: 'status', label: 'Status', sort: true },
    { key: 'total', label: 'Total', sort: true, align: 'end', cell: (o) => money(o.total) },
  ],
});
// #endregion views
