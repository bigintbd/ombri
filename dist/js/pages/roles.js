(() => {
  // src/js/apps/team.js
  var { dom } = window.Ombri;
  var { html } = dom;
  var ROLES = [
    { id: "owner", name: "Owner", about: "Everything, including billing and deleting the store", tone: "danger" },
    { id: "admin", name: "Admin", about: "Everything except billing and the owner\u2019s account", tone: "primary" },
    { id: "manager", name: "Store manager", about: "Products, orders, customers and the team\u2019s rota", tone: "info" },
    { id: "support", name: "Support", about: "Orders, refunds up to $200 and customer messages", tone: "success" },
    { id: "warehouse", name: "Warehouse", about: "Picking, packing and stock counts", tone: "warning" },
    { id: "viewer", name: "Read only", about: "Can look at reports and orders, change nothing", tone: "secondary" }
  ];
  var AREAS = [
    ["products", "Products", "The catalogue, prices and collections"],
    ["orders", "Orders", "Viewing, fulfilling and editing orders"],
    ["refunds", "Refunds", "Giving money back"],
    ["customers", "Customers", "Contact details, notes and marketing consent"],
    ["inventory", "Inventory", "Stock counts and purchase orders"],
    ["reports", "Reports", "Sales, traffic and finance reports"],
    ["marketing", "Marketing", "Discount codes, emails and campaigns"],
    ["team", "Team", "Inviting people and changing roles"],
    ["settings", "Settings", "Store details, payments and postage"],
    ["billing", "Billing", "The Ombri plan and invoices"]
  ];
  var P = (s) => Object.fromEntries(AREAS.map(([id], i) => [id, ["none", "view", "edit", "full"][Number(s[i])]]));
  ROLES[0].perms = P("3333333333");
  ROLES[1].perms = P("3333333330");
  ROLES[2].perms = P("3323332110");
  ROLES[3].perms = P("1222010000");
  ROLES[4].perms = P("1100300000");
  ROLES[5].perms = P("1101111000");
  var RAW = [
    ["Alex Morgan", "owner", "Leadership", "Leeds, UK", "online"],
    ["Mia Reyes", "manager", "Store", "Leeds, UK", "online"],
    ["Leo Kim", "admin", "Buying", "Rotterdam, NL", "away"],
    ["Sara Patel", "manager", "Content", "Leeds, UK", "online"],
    ["Jordan Lee", "support", "Support", "Dublin, IE", "online"],
    ["Noor Haddad", "support", "Support", "Remote", "busy"],
    ["Tom Okafor", "warehouse", "Warehouse", "Leeds, UK", "online"],
    ["Priya Nair", "warehouse", "Warehouse", "Rotterdam, NL", "offline"],
    ["Ben Adeyemi", "viewer", "Finance", "Remote", "offline"],
    ["Ava Lindqvist", "support", "Support", "Oslo, NO", "away"],
    ["Kenji Sato", "admin", "Engineering", "Remote", "online"],
    ["Chlo\xE9 Martin", "manager", "Marketing", "Lyon, FR", "busy"],
    ["Omar Farouk", "viewer", "Finance", "Leeds, UK", "invited"],
    ["Isla Brennan", "support", "Support", "Dublin, IE", "suspended"]
  ];
  var LAST = [
    "Now",
    "Now",
    "12 min ago",
    "3 min ago",
    "Now",
    "1 hour ago",
    "Now",
    "Yesterday",
    "2 days ago",
    "25 min ago",
    "Now",
    "40 min ago",
    "Never",
    "3 weeks ago"
  ];
  var TEAM = RAW.map(([name, role, team, place, status], i) => {
    const first = name.split(" ")[0];
    return {
      id: `u${i + 1}`,
      name,
      first,
      email: `${first.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}@northwind.store`,
      role,
      team,
      place,
      status,
      last: LAST[i],
      joined: new Date(2021 + i % 5, i * 5 % 12, 3 + i),
      twoStep: i % 4 !== 3,
      i
    };
  });
  var ME = TEAM[0];
  var SHAPES = ["clover", "flower", "cookie"];
  var face = (p, size = "", dot = false) => {
    const av = html`<span class="av ${size} tone-${p.i % 5 + 1}" data-shape="${SHAPES[p.i % 3]}" aria-hidden="true"
    >${dom.initials(p.name)}</span
  >`;
    return dot ? html`<span class="av-wrap av-${p.status === "online" ? "on" : p.status === "busy" ? "busy" : p.status === "away" ? "away" : "off"}"
        >${av}</span
      >` : av;
  };

  // src/js/apps/shop.js
  var { data: D, dom: dom2 } = window.Ombri;
  var { html: html2, tone, initials, raw } = dom2;
  var r = D.rng(4417);
  var TODAY = new Date(2026, 11, 20);
  var VENDORS = ["Northwind Studio", "Fjord & Co", "Kiln House", "Loom Works", "Oakline"];
  var COLOURS = [
    ["Sand", "tone-3", "sw-sand"],
    ["Moss", "tone-2", "sw-moss"],
    ["Clay", "tone-5", "sw-clay"],
    ["Ink", "tone-1", "sw-ink"],
    ["Rose", "tone-4", "sw-rose"]
  ];
  var RAW2 = [
    ["Linen tote", "Apparel", 34, 0, 8, "NW-1042", 4.8, "Active", ["Bestseller", "Eco"]],
    ["Stoneware mug set", "Kitchen", 48, 56, 112, "NW-2210", 4.7, "Active", ["Gift idea"]],
    ["Wool throw", "Home", 89.5, 0, 41, "NW-1170", 4.9, "Active", ["Bestseller", "Handmade"]],
    ["Arc desk lamp", "Lighting", 129, 149, 17, "NW-3301", 4.6, "Active", ["New in"]],
    ["Oak side table", "Furniture", 249, 0, 9, "NW-4120", 4.5, "Active", ["Handmade"]],
    ["Field notebook", "Books", 16, 0, 640, "NW-5011", 4.8, "Active", ["Bestseller"]],
    ["Pour-over kettle", "Kitchen", 62, 0, 58, "NW-2244", 4.4, "Active", []],
    ["Cotton robe", "Apparel", 78, 92, 33, "NW-1088", 4.6, "Active", ["Sale"]],
    ["Rattan pendant", "Lighting", 168, 0, 0, "NW-3319", 4.3, "Active", ["Handmade"]],
    ["Cedar candle", "Home", 28, 0, 204, "NW-1203", 4.7, "Active", ["Gift idea", "Eco"]],
    ["Walnut tray", "Home", 44, 0, 76, "NW-1219", 4.6, "Active", []],
    ["Bench cushion", "Furniture", 58, 0, 12, "NW-4133", 4.2, "Draft", ["New in"]],
    ["Chef knife", "Kitchen", 96, 0, 23, "NW-2290", 4.9, "Active", ["Bestseller"]],
    ["Recipe journal", "Books", 22, 0, 155, "NW-5030", 4.5, "Active", ["Gift idea"]],
    ["Terracotta planter", "Garden", 38, 0, 64, "NW-6012", 4.6, "Active", ["Eco"]],
    ["Herb seed kit", "Garden", 19, 24, 0, "NW-6031", 4.1, "Active", ["Sale", "Eco"]],
    ["Waffle bath towel", "Bath", 32, 0, 88, "NW-7004", 4.7, "Active", ["Bestseller"]],
    ["Olive soap trio", "Bath", 18, 0, 6, "NW-7019", 4.8, "Active", ["Handmade", "Eco"]],
    ["Linen bed sheet", "Home", 139, 165, 27, "NW-1250", 4.5, "Active", ["Sale"]],
    ["Glass carafe", "Kitchen", 28, 0, 71, "NW-2301", 4.3, "Draft", []],
    ["Wool beanie", "Apparel", 26, 0, 3, "NW-1110", 4.4, "Active", ["New in"]],
    ["Brass floor lamp", "Lighting", 289, 0, 5, "NW-3340", 4.7, "Active", ["Limited"]],
    ["Ash bookshelf", "Furniture", 399, 449, 4, "NW-4155", 4.6, "Archived", ["Sale"]],
    ["Garden kneeler", "Garden", 24, 0, 39, "NW-6050", 4, "Archived", []]
  ];
  var PRODUCTS = RAW2.map(([name, cat, price, compare, stock, sku, rating, status, tags], i) => {
    const cost = Math.round(price * (0.38 + r() * 0.18) * 100) / 100;
    const colours = COLOURS.slice(i % 3, i % 3 + 2 + i % 2);
    const sizes = cat === "Apparel" ? ["S", "M", "L", "XL"] : cat === "Bath" || cat === "Home" ? ["Standard", "Large"] : ["One size"];
    const variants = [];
    colours.forEach(
      ([colour, t, sw], ci) => sizes.forEach(
        (size, si) => variants.push({
          id: `${sku}-${ci}${si}`,
          colour,
          tone: t,
          sw,
          size,
          price: price + (si > 1 ? 4 : 0),
          stock: Math.max(0, Math.round(stock / (colours.length * sizes.length) * (0.4 + r() * 1.2))),
          sku: `${sku}-${colour.slice(0, 2).toUpperCase()}${size === "One size" ? "" : `-${size.slice(0, 2).toUpperCase()}`}`
        })
      )
    );
    if (stock === 0) variants.forEach((v) => v.stock = 0);
    return {
      id: sku,
      sku,
      name,
      cat,
      price,
      compare,
      cost,
      stock,
      rating,
      reviews: 12 + Math.floor(r() * 240),
      status,
      tags,
      vendor: VENDORS[i % VENDORS.length],
      barcode: `50${String(1e9 + Math.floor(r() * 8999999999))}`,
      weight: Math.round((0.2 + r() * (cat === "Furniture" ? 14 : 2.4)) * 10) / 10,
      created: new Date(2026, Math.floor(r() * 11), 1 + Math.floor(r() * 27)),
      colours,
      sizes,
      variants,
      views: 600 + Math.floor(r() * 9e3),
      i
    };
  });
  var NAMES = [
    "Elena Brooks",
    "Marcus Hale",
    "Anika Shah",
    "Clara Jensen",
    "Samuel Osei",
    "Marta Silva",
    "Jonas Weber",
    "Luc\xEDa Ortega",
    "Ruth Gallagher",
    "Tobias Kerr",
    "In\xE8s Moreau",
    "Karim Aziz",
    "Luca Bianchi",
    "Mateo Rossi",
    "Hana Novak",
    "Ravi Mehta",
    "Zoe Carter",
    "Elias Berg",
    "Amara Diallo",
    "Finn Murphy",
    "Yuki Tanaka",
    "Grace Liu",
    "Hugo Lef\xE8vre",
    "Nadia Rahman",
    "Oscar Lindgren",
    "Freya Olsen",
    "Daniel Cohen",
    "Layla Hassan",
    "Ivan Petrov",
    "Ruby Walsh"
  ];
  var PLACES = [
    ["Leeds", "United Kingdom", "GB"],
    ["Rotterdam", "Netherlands", "NL"],
    ["Newark", "United States", "US"],
    ["Sydney", "Australia", "AU"],
    ["Dublin", "Ireland", "IE"],
    ["Toronto", "Canada", "CA"],
    ["Lyon", "France", "FR"],
    ["Osaka", "Japan", "JP"],
    ["Berlin", "Germany", "DE"],
    ["Oslo", "Norway", "NO"]
  ];
  var STREETS = ["Mill Lane", "Harbour Road", "Elm Street", "King\u2019s Walk", "Canal Side", "Station Road", "Park Row", "Quay Street"];
  var CTAGS = ["VIP", "Wholesale", "Newsletter", "Gift buyer", "Repeat", "Local pickup"];
  var CUSTOMERS = NAMES.map((name, i) => {
    const [city, country, cc] = PLACES[i % PLACES.length];
    const first = name.split(" ")[0];
    return {
      id: `C${1201 + i}`,
      name,
      first,
      email: `${first.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}.${name.split(" ")[1].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}@example.com`,
      phone: `+44 7700 9${String(1e4 + Math.floor(r() * 89999))}`,
      city,
      country,
      cc,
      street: `${12 + Math.floor(r() * 180)} ${STREETS[i % STREETS.length]}`,
      postcode: `${String.fromCharCode(65 + i % 20)}${1 + i % 9} ${2 + i % 7}${String.fromCharCode(66 + i % 18)}${String.fromCharCode(68 + i % 16)}`,
      since: new Date(2023 + (i % 4 === 0 ? 0 : i % 3), Math.floor(r() * 12), 1 + Math.floor(r() * 27)),
      subscribed: r() > 0.35,
      sms: r() > 0.7,
      tags: CTAGS.filter(() => r() > 0.78).slice(0, 2),
      note: i % 4 === 0 ? "Prefers deliveries after 10 am. Leaves parcels with the neighbour at number 14." : "",
      i,
      orders: 0,
      spent: 0,
      last: null
    };
  });
  var CHANNELS = ["Online store", "Online store", "Online store", "Marketplace", "In person"];
  var SHIP = [
    ["Standard", 4.95],
    ["Standard", 4.95],
    ["Express", 9.95],
    ["Collect in store", 0]
  ];
  var CARRIERS = ["Royal Mail", "DPD", "UPS", "DHL"];
  var DAYS = D.days(75, TODAY);
  var WEIGHT = CUSTOMERS.map((c, i) => i < 4 ? 7 : i < 10 ? 3 : i < 26 ? 1 : 0);
  var BAG = WEIGHT.flatMap((w, i) => Array(w).fill(i));
  var ORDERS = Array.from({ length: 96 }, (_, n) => {
    const day = DAYS[Math.min(DAYS.length - 1, Math.floor(Math.pow(r(), 0.55) * DAYS.length))];
    const date = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 8 + Math.floor(r() * 13), Math.floor(r() * 60));
    const who = CUSTOMERS[BAG[Math.floor(r() * BAG.length)]];
    const live = PRODUCTS.filter((p) => p.status !== "Draft");
    const lines = [];
    const count = 1 + Math.floor(r() * r() * 4);
    for (let k = 0; k < count; k++) {
      const p = D.pick(live, r);
      if (lines.some((l) => l.p === p)) continue;
      const v = D.pick(p.variants, r);
      lines.push({ p, v, qty: 1 + Math.floor(r() * r() * 3), price: v.price });
    }
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const discount = r() > 0.8 ? Math.round(subtotal * 0.1 * 100) / 100 : 0;
    const [method, rate] = D.pick(SHIP, r);
    const shipping = subtotal > 120 && method === "Standard" ? 0 : rate;
    const tax = Math.round((subtotal - discount) * (20 / 120) * 100) / 100;
    const total = Math.round((subtotal - discount + shipping) * 100) / 100;
    const age = (TODAY - date) / 864e5;
    const roll = r();
    let pay = "Paid";
    let ship = age < 1.5 ? "Unfulfilled" : age < 3 ? "Packed" : age < 7 ? "Shipped" : "Delivered";
    if (roll > 0.94) {
      pay = "Refunded";
      ship = age < 6 ? "Cancelled" : "Returned";
    } else if (roll > 0.89) pay = "Partly refunded";
    else if (roll < 0.1 && age < 5) {
      pay = "Pending";
      ship = "Unfulfilled";
    }
    if (method === "Collect in store" && ship === "Shipped") ship = "Ready for pickup";
    const card = pay === "Pending" ? "Bank transfer" : D.pick(["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"], r);
    return {
      id: String(4931 - n),
      no: `#${4931 - n}`,
      date,
      who,
      lines,
      items: lines.reduce((s, l) => s + l.qty, 0),
      subtotal,
      discount,
      code: discount ? "WINTER10" : "",
      shipping,
      method,
      tax,
      total,
      pay,
      ship,
      refunded: pay === "Refunded" ? total : pay === "Partly refunded" ? Math.round(lines[0].price * 100) / 100 : 0,
      channel: D.pick(CHANNELS, r),
      carrier: D.pick(CARRIERS, r),
      tracking: `${D.pick(["RM", "JD", "1Z", "JJ"], r)}${String(Math.floor(r() * 1e9)).padStart(9, "0")}GB`,
      risk: r() > 0.9 ? "Medium" : r() > 0.97 ? "High" : "Low",
      card,
      last4: String(1e3 + Math.floor(r() * 8999)),
      note: r() > 0.82 ? "Please gift wrap and leave out the receipt." : ""
    };
  }).sort((a, b) => b.date - a.date);
  ORDERS.forEach((o, n) => {
    o.id = String(4931 - n);
    o.no = `#${o.id}`;
    o.i = n;
    const c = o.who;
    c.orders += 1;
    c.spent += o.total - o.refunded;
    if (!c.last || o.date > c.last) c.last = o.date;
  });
  CUSTOMERS.forEach((c) => {
    const days = c.last ? (TODAY - c.last) / 864e5 : Infinity;
    c.segment = !c.orders ? "Prospect" : days > 28 ? "At risk" : c.orders >= 6 ? "Loyal" : c.orders >= 2 ? "Returning" : "New";
    c.aov = c.orders ? c.spent / c.orders : 0;
  });
  PRODUCTS.forEach((p) => {
    p.sold = ORDERS.reduce((s, o) => s + o.lines.filter((l) => l.p === p).reduce((a, l) => a + l.qty, 0), 0) * 9 + p.i % 7 * 11;
    p.revenue = p.sold * p.price;
  });
  var plural = (n, one, many = `${one}s`) => `${dom2.fmt(n)} ${n === 1 ? one : many}`;

  // src/js/pages/roles.js
  var { dom: dom3, toast, shapes, states, initTips } = window.Ombri;
  var { $, $$, html: html3, render, icon } = dom3;
  var { Modal } = window.bootstrap;
  var LEVELS = [
    ["none", "No access"],
    ["view", "View"],
    ["edit", "Edit"],
    ["full", "Full"]
  ];
  var LEVEL_NAME = Object.fromEntries(LEVELS);
  var ACTION_NAME = { view: "View", create: "Create", edit: "Edit", delete: "Delete", export: "Export", approve: "Approve" };
  var LEVEL_ACTS = { none: [], view: ["view"], edit: ["view", "create", "edit"], full: Object.keys(ACTION_NAME) };
  var ACT_LEVEL = { view: 1, create: 2, edit: 2, delete: 3, export: 3, approve: 3 };
  var PAGES = {
    products: [
      ["catalogue", "Catalogue", ["view", "create", "edit", "delete", "export"]],
      ["prices", "Prices and discounts", ["view", "edit"]],
      ["collections", "Collections", ["view", "create", "edit", "delete"]],
      ["reviews", "Reviews", ["view", "edit", "delete"]]
    ],
    orders: [
      ["list", "Orders", ["view", "create", "edit", "delete", "export"]],
      ["fulfilment", "Fulfilment", ["view", "edit"]],
      ["drafts", "Draft orders", ["view", "create", "edit", "delete"]]
    ],
    refunds: [
      ["refunds", "Refunds", ["view", "create", "approve"]],
      ["credit", "Store credit", ["view", "create"]]
    ],
    customers: [
      ["people", "Customer records", ["view", "create", "edit", "delete", "export"]],
      ["notes", "Notes", ["view", "create", "delete"]],
      ["consent", "Marketing consent", ["view", "edit"]]
    ],
    inventory: [
      ["stock", "Stock counts", ["view", "edit", "export"]],
      ["po", "Purchase orders", ["view", "create", "edit", "approve", "delete"]],
      ["suppliers", "Suppliers", ["view", "create", "edit", "delete"]]
    ],
    reports: [
      ["sales", "Sales", ["view", "export"]],
      ["traffic", "Traffic", ["view", "export"]],
      ["finance", "Finance", ["view", "export"]]
    ],
    marketing: [
      ["codes", "Discount codes", ["view", "create", "edit", "delete"]],
      ["emails", "Emails", ["view", "create", "edit", "approve"]],
      ["campaigns", "Campaigns", ["view", "create", "edit", "delete"]]
    ],
    team: [
      ["members", "People", ["view", "create", "edit", "delete"]],
      ["roles", "Roles", ["view", "create", "edit", "delete"]]
    ],
    settings: [
      ["store", "Store details", ["view", "edit"]],
      ["payments", "Payments", ["view", "edit"]],
      ["postage", "Postage", ["view", "edit"]],
      ["alerts", "Notifications", ["view", "edit"]]
    ],
    billing: [
      ["plan", "Plan", ["view", "edit"]],
      ["invoices", "Invoices", ["view", "export"]],
      ["method", "Payment method", ["view", "edit"]]
    ]
  };
  var ALL_ACTS = AREAS.flatMap(([a]) => PAGES[a].flatMap(([p, , acts]) => acts.map((x) => `${a}.${p}.${x}`)));
  var actsFor = (area, level) => PAGES[area].flatMap(([p, , acts]) => acts.filter((x) => LEVEL_ACTS[level].includes(x)).map((x) => `${area}.${p}.${x}`));
  ROLES.forEach((r2) => r2.acts = new Set(AREAS.flatMap(([a]) => actsFor(a, r2.perms[a]))));
  var tweak = (id, off) => off.forEach((k) => ROLES.find((r2) => r2.id === id).acts.delete(k));
  tweak("manager", ["products.reviews.delete", "customers.people.export"]);
  tweak("support", ["orders.drafts.create", "orders.drafts.edit"]);
  tweak("warehouse", ["inventory.suppliers.delete", "inventory.po.approve"]);
  function levelOf(r2, area) {
    let top = 0;
    r2.acts.forEach((k) => {
      if (k.startsWith(`${area}.`)) top = Math.max(top, ACT_LEVEL[k.split(".")[2]]);
    });
    return LEVELS[top][0];
  }
  var plain = (r2, area) => {
    const want = actsFor(area, r2.perms[area]);
    const have = [...r2.acts].filter((k) => k.startsWith(`${area}.`));
    return want.length === have.length && want.every((k) => r2.acts.has(k));
  };
  var snap = () => JSON.stringify(ROLES.map((r2) => ({ perms: r2.perms, acts: [...r2.acts].sort() })));
  var restore = (json) => JSON.parse(json).forEach((s, i) => {
    if (!ROLES[i]) return;
    ROLES[i].perms = { ...s.perms };
    ROLES[i].acts = new Set(s.acts);
  });
  var saved = snap();
  var reach = (r2) => AREAS.filter(([a]) => r2.perms[a] !== "none").length;
  function cards() {
    render(
      $("#roCards"),
      html3`${ROLES.map((r2) => {
        const who = TEAM.filter((p) => p.role === r2.id);
        return html3`<li class="card ro-card ro-${r2.tone}" id="role-${r2.id}">
        <div class="ro-card-h">
          <b>${r2.name}</b>${r2.id === "owner" ? html3`<span class="badge badge-soft-neutral">${icon("lock")}Fixed</span>` : ""}
        </div>
        <p>${r2.about}</p>
        <div class="ro-reach" aria-hidden="true">${AREAS.map(([a]) => html3`<i data-level="${r2.perms[a]}"></i>`)}</div>
        <small class="ro-reach-t">Reaches ${reach(r2)} of ${AREAS.length} areas</small>
        <div class="ro-card-f">
          <span class="ro-stack">${who.slice(0, 4).map((p) => face(p, "av-xs"))}</span>
          <small>${plural(who.length, "person", "people")}</small>
          <span class="ms-auto d-flex gap-1">
            <button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-edit="${r2.id}"
              aria-label="Change what ${r2.name} can do"
              ${r2.id === "owner" ? dom3.raw("disabled") : ""}
            >
              ${icon("sliders-horizontal")}
            </button>
            <button type="button" class="btn btn-light btn-icon btn-sm" data-copy-role="${r2.id}" aria-label="Duplicate ${r2.name}">
              ${icon("copy")}
            </button>
            ${r2.custom ? html3`<button type="button" class="btn btn-light btn-icon btn-sm" data-del-role="${r2.id}" aria-label="Delete ${r2.name}">${icon("trash-2")}</button>` : ""}
          </span>
        </div>
      </li>`;
      })}`
    );
    shapes.apply($("#roCards"));
  }
  function grid() {
    const onlyDiff = $("#roShow").value === "diff";
    render(
      $("#roHead"),
      html3`<th scope="col">Area</th>
      ${ROLES.map((r2) => html3`<th scope="col" class="ro-col" data-role="${r2.id}">${r2.name}</th>`)}`
    );
    render(
      $("#roBody"),
      html3`${AREAS.filter(([a]) => !onlyDiff || new Set(ROLES.filter((r2) => r2.id !== "owner").map((r2) => r2.perms[a])).size > 1).map(
        ([a, name, about]) => html3`<tr>
          <th scope="row">
            <span class="ro-area"><b>${name}</b><small>${about}</small></span>
          </th>
          ${ROLES.map(
          (r2) => r2.id === "owner" ? html3`<td data-level="full" data-role="${r2.id}"><span class="ro-lock">${icon("lock")}Full</span></td>` : html3`<td data-level="${r2.perms[a]}" data-role="${r2.id}">
                  <span class="ro-cell">
                    <select class="form-select form-select-sm ro-sel" data-r="${r2.id}" data-a="${a}" aria-label="${r2.name}: ${name}">
                      ${LEVELS.map(([v, t]) => html3`<option value="${v}" ${v === r2.perms[a] ? dom3.raw("selected") : ""}>${t}</option>`)}
                    </select>
                    ${plain(r2, a) ? "" : html3`<button
                            type="button"
                            class="ro-dot"
                            data-tree="${r2.id}"
                            data-area="${a}"
                            data-tip="Set page by page: open in the tree"
                          >
                            <span class="visually-hidden">${r2.name}, ${name}: set page by page. Open in the tree</span>
                          </button>`}
                  </span>
                </td>`
        )}
        </tr>`
      )}`
    );
    initTips($("#roBody"));
  }
  var open = /* @__PURE__ */ new Set(["products"]);
  var treeRole = () => ROLES.find((r2) => r2.id === $("#roTreeRole").value) || ROLES[1];
  var keysIn = (prefix, r2) => ALL_ACTS.filter((k) => k.startsWith(prefix) && (!r2 || r2.acts.has(k)));
  var stateOf = (r2, prefix) => {
    const all = keysIn(prefix).length;
    const on = keysIn(prefix, r2).length;
    return { on, all, state: on === 0 ? "off" : on === all ? "on" : "mixed" };
  };
  function tree() {
    const r2 = treeRole();
    const fixed = r2.id === "owner";
    const q = $("#roFind").value.trim().toLowerCase();
    const hit = (...words) => !q || words.some((w) => w.toLowerCase().includes(q));
    const modules = AREAS.map(([a, name, about]) => {
      const pages = PAGES[a].filter(([, pname, acts]) => hit(name, about, pname, ...acts.map((x) => ACTION_NAME[x])));
      return { a, name, pages };
    }).filter((m) => m.pages.length);
    render(
      $("#roTree"),
      html3`${modules.map(({ a, name, pages }) => {
        const m = stateOf(r2, `${a}.`);
        const shown = Boolean(q) || open.has(a);
        return html3`<li class="ro-mod${shown ? " is-open" : ""}" data-area="${a}">
        <div class="ro-row ro-mod-row">
          <button
            type="button"
            class="ro-twist"
            aria-expanded="${shown}"
            aria-controls="rt-${a}-pages"
            aria-label="${shown ? "Hide" : "Show"} the pages in ${name}"
          >
            ${icon("chevron-down")}
          </button>
          <span class="form-check ro-check">
            <input
              class="form-check-input"
              type="checkbox"
              id="rt-${a}"
              data-scope="${a}."
              aria-describedby="rt-${a}-n"
              ${m.state === "on" ? dom3.raw("checked") : ""}
              ${fixed ? dom3.raw("disabled") : ""}
            />
            <label class="form-check-label" for="rt-${a}">${name}</label>
          </span>
          <span class="ro-n tn" id="rt-${a}-n">${m.on} of ${m.all}</span>
          <span class="ro-lv" data-level="${r2.perms[a]}">${LEVEL_NAME[r2.perms[a]]}</span>
        </div>
        <ul class="ro-pages" id="rt-${a}-pages" ${shown ? "" : dom3.raw("hidden")}>
          ${pages.map(([p, pname, acts]) => {
          const s = stateOf(r2, `${a}.${p}.`);
          return html3`<li class="ro-page">
              <span class="form-check ro-check">
                <input
                  class="form-check-input"
                  type="checkbox"
                  id="rt-${a}-${p}"
                  data-scope="${a}.${p}."
                  ${s.state === "on" ? dom3.raw("checked") : ""}
                  ${fixed ? dom3.raw("disabled") : ""}
                />
                <label class="form-check-label" for="rt-${a}-${p}">${pname}</label>
              </span>
              <span class="ro-acts" role="group" aria-label="${pname}: actions">
                ${acts.map(
            (x) => html3`<label class="ro-act"
                      ><input
                        class="form-check-input"
                        type="checkbox"
                        data-key="${a}.${p}.${x}"
                        ${r2.acts.has(`${a}.${p}.${x}`) ? dom3.raw("checked") : ""}
                        ${fixed ? dom3.raw("disabled") : ""}
                      />${ACTION_NAME[x]}</label
                    >`
          )}
              </span>
            </li>`;
        })}
        </ul>
      </li>`;
      })}`
    );
    $$("#roTree [data-scope]").forEach((box) => {
      box.indeterminate = stateOf(r2, box.dataset.scope).state === "mixed";
    });
    const empty = $("#roTreeEmpty");
    empty.hidden = modules.length > 0;
    if (!modules.length)
      states.empty(empty, {
        scene: "search",
        title: "No permission matches",
        text: `Nothing in the tree has \u201C${$("#roFind").value.trim()}\u201D in its name. Try another word.`
      });
    const total = stateOf(r2, "");
    $("#roTreeNote").textContent = fixed ? `The owner always has all ${total.all} permissions, so these ticks can\u2019t change.` : `${r2.name} has ${total.on} of ${total.all} permissions. Create, edit, delete, export and approve need View, so ticking one ticks View too.`;
  }
  function setActs(r2, keys, on) {
    keys.forEach((k) => on ? r2.acts.add(k) : r2.acts.delete(k));
    AREAS.forEach(
      ([a]) => PAGES[a].forEach(([p, , acts]) => {
        const more = acts.some((x) => x !== "view" && r2.acts.has(`${a}.${p}.${x}`));
        if (on && more) r2.acts.add(`${a}.${p}.view`);
        if (!on && !r2.acts.has(`${a}.${p}.view`)) acts.forEach((x) => r2.acts.delete(`${a}.${p}.${x}`));
      })
    );
    AREAS.forEach(([a]) => r2.perms[a] = levelOf(r2, a));
  }
  function changes() {
    const before = JSON.parse(saved);
    let n = 0;
    ROLES.forEach((r2, i) => {
      if (!before[i]) {
        n += 1;
        return;
      }
      const was = new Set(before[i].acts);
      ALL_ACTS.forEach((k) => {
        if (was.has(k) !== r2.acts.has(k)) n += 1;
      });
    });
    $("#roBar").hidden = n === 0;
    $("#roBar").classList.toggle("is-dirty", n > 0);
    $("#roBarNote").textContent = `${plural(n, "change")} not saved yet`;
  }
  function refresh() {
    cards();
    grid();
    tree();
    changes();
  }
  function show(view, roleId) {
    $$("#roViews .nav-link").forEach((b) => {
      const on = b.dataset.view === view;
      b.classList.toggle("active", on);
      b.setAttribute("aria-pressed", String(on));
    });
    $("#roGridPane").hidden = view !== "grid";
    $("#roTreePane").hidden = view !== "tree";
    $(".ro-grid-only").hidden = view !== "grid";
    $("#roIntro").textContent = view === "grid" ? "Change a level and save. The owner always has full access." : "Pick a role, then tick what it can do on each page. Save when you\u2019re done.";
    if (roleId) $("#roTreeRole").value = roleId;
    if (view === "tree") tree();
  }
  $("#roViews").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (b) show(b.dataset.view);
  });
  $("#roBody").addEventListener("change", (e) => {
    const s = e.target.closest(".ro-sel");
    if (!s) return;
    const r2 = ROLES.find((x) => x.id === s.dataset.r);
    const a = s.dataset.a;
    r2.perms[a] = s.value;
    keysIn(`${a}.`).forEach((k) => r2.acts.delete(k));
    actsFor(a, s.value).forEach((k) => r2.acts.add(k));
    s.closest("td").dataset.level = s.value;
    $(`.ro-dot[data-tree="${r2.id}"][data-area="${a}"]`)?.remove();
    changes();
    cards();
  });
  $("#roBody").addEventListener("click", (e) => {
    const dot = e.target.closest(".ro-dot");
    if (!dot) return;
    open.add(dot.dataset.area);
    show("tree", dot.dataset.tree);
    $(`#rt-${dot.dataset.area}`)?.focus();
  });
  $("#roShow").addEventListener("change", grid);
  $("#roTree").addEventListener("change", (e) => {
    const box = e.target;
    const r2 = treeRole();
    if (box.dataset.key) setActs(r2, [box.dataset.key], box.checked);
    else if (box.dataset.scope) setActs(r2, keysIn(box.dataset.scope), box.checked);
    else return;
    const key = box.dataset.key;
    const id = box.id;
    grid();
    tree();
    cards();
    changes();
    (key ? $(`#roTree [data-key="${key}"]`) : $(`#${id}`))?.focus();
  });
  function twist(mod, wantOpen) {
    if (wantOpen === mod.classList.contains("is-open")) return;
    const a = mod.dataset.area;
    if (wantOpen) open.add(a);
    else open.delete(a);
    mod.classList.toggle("is-open", wantOpen);
    const btn = $(".ro-twist", mod);
    btn.setAttribute("aria-expanded", String(wantOpen));
    btn.setAttribute("aria-label", `${wantOpen ? "Hide" : "Show"} the pages in ${$(".form-check-label", mod).textContent}`);
    $(".ro-pages", mod).hidden = !wantOpen;
  }
  $("#roTree").addEventListener("click", (e) => {
    const btn = e.target.closest(".ro-twist");
    if (!btn) return;
    const mod = btn.closest(".ro-mod");
    twist(mod, !mod.classList.contains("is-open"));
  });
  $("#roTree").addEventListener("keydown", (e) => {
    const btn = e.target.closest(".ro-twist");
    if (!btn) return;
    const rtl = document.documentElement.dir === "rtl";
    const inward = rtl ? "ArrowLeft" : "ArrowRight";
    const outward = rtl ? "ArrowRight" : "ArrowLeft";
    if (e.key !== inward && e.key !== outward) return;
    e.preventDefault();
    twist(btn.closest(".ro-mod"), e.key === inward);
  });
  $("#roExpand").addEventListener("click", () => {
    AREAS.forEach(([a]) => open.add(a));
    tree();
  });
  $("#roCollapse").addEventListener("click", () => {
    open.clear();
    tree();
  });
  $("#roTreeRole").addEventListener("change", tree);
  var findT = 0;
  $("#roFind").addEventListener("input", () => {
    clearTimeout(findT);
    findT = setTimeout(tree, 120);
  });
  $("#roDiscard").addEventListener("click", () => {
    restore(saved);
    refresh();
    toast("Changes discarded");
  });
  $("#roSave").addEventListener("click", () => {
    saved = snap();
    changes();
    toast("Permissions saved. They apply the next time each person loads a page.");
  });
  $("#roCards").addEventListener("click", (e) => {
    const ed = e.target.closest("[data-edit]");
    const cp = e.target.closest("[data-copy-role]");
    const del = e.target.closest("[data-del-role]");
    if (ed) {
      if (!$("#roTreePane").hidden) {
        show("tree", ed.dataset.edit);
        $("#roTreeRole").focus();
        return;
      }
      const first = $(`.ro-sel[data-r="${ed.dataset.edit}"]`);
      $$(".ro-col, #roBody td").forEach((c) => c.classList.toggle("is-hi", c.dataset.role === ed.dataset.edit));
      first.scrollIntoView({ block: "center", inline: "center", behavior: "smooth" });
      first.focus({ preventScroll: true });
    } else if (cp) {
      addRole(`${ROLES.find((r2) => r2.id === cp.dataset.copyRole).name} copy`, "", cp.dataset.copyRole);
    } else if (del) {
      const i = ROLES.findIndex((r3) => r3.id === del.dataset.delRole);
      const [r2] = ROLES.splice(i, 1);
      saved = snap();
      roleOptions();
      refresh();
      toast(`${r2.name} deleted`, {
        undo: () => {
          ROLES.splice(i, 0, r2);
          saved = snap();
          roleOptions();
          refresh();
        }
      });
    }
  });
  function addRole(name, about, from) {
    const base = ROLES.find((r3) => r3.id === from);
    const r2 = {
      id: `custom${Date.now()}`,
      name,
      about: about || `Starts from ${base.name}`,
      tone: "secondary",
      perms: { ...base.perms },
      acts: new Set(base.acts),
      custom: true
    };
    if (from === "owner") {
      keysIn("billing.").forEach((k) => r2.acts.delete(k));
      r2.perms.billing = "none";
    }
    ROLES.push(r2);
    saved = snap();
    roleOptions();
    refresh();
    toast(`${name} added`);
    $(`#role-${r2.id}`).scrollIntoView({ block: "nearest", behavior: "smooth" });
  }
  function roleOptions() {
    const keep = $("#roTreeRole").value || "admin";
    $("#roTreeRole").replaceChildren(...ROLES.map((r2) => new Option(r2.name, r2.id)));
    $("#roTreeRole").value = ROLES.some((r2) => r2.id === keep) ? keep : "admin";
    const from = $("#roFrom").value || "viewer";
    $("#roFrom").replaceChildren(...ROLES.map((r2) => new Option(r2.name, r2.id)));
    $("#roFrom").value = ROLES.some((r2) => r2.id === from) ? from : "viewer";
  }
  roleOptions();
  $("#roNewForm").addEventListener("ombri:valid", () => {
    addRole($("#roName").value.trim(), $("#roAbout").value.trim(), $("#roFrom").value);
    Modal.getOrCreateInstance($("#roNew")).hide();
    $("#roNewForm").reset();
    $("#roFrom").value = "viewer";
  });
  cards();
  grid();
  tree();
  var hash = window.location.hash.slice(1);
  if (hash === "tree") show("tree");
  else if (hash.startsWith("role-") && ROLES.some((r2) => r2.id === hash.slice(5)))
    $$(".ro-col, #roBody td").forEach((c) => c.classList.toggle("is-hi", c.dataset.role === hash.slice(5)));
})();
