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
  var TEAM = RAW.map(([name, role2, team, place, status], i) => {
    const first = name.split(" ")[0];
    return {
      id: `u${i + 1}`,
      name,
      first,
      email: `${first.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}@northwind.store`,
      role: role2,
      team,
      place,
      status,
      last: LAST[i],
      joined: new Date(2021 + i % 5, i * 5 % 12, 3 + i),
      twoStep: i % 4 !== 3,
      i
    };
  });
  var role = (id) => ROLES.find((r2) => r2.id === id);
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
  var STATUS_LABEL = {
    online: "Online",
    away: "Away",
    busy: "Busy",
    offline: "Offline",
    invited: "Invited",
    suspended: "Suspended"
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
    const card2 = pay === "Pending" ? "Bank transfer" : D.pick(["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"], r);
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
      card: card2,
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
  var cell = (v) => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
  var csv = (rows, cols) => [cols.map(([h]) => cell(h)), ...rows.map((r2) => cols.map(([, f]) => cell(f(r2))))].map((l) => l.join(",")).join("\r\n");
  function download(name, text, type = "text/csv;charset=utf-8") {
    const url = URL.createObjectURL(new Blob([type.startsWith("text/csv") ? `\uFEFF${text}` : text], { type }));
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/users.js
  var { dom: dom3, table, toast, stats, viz: V, shapes, initTips } = window.Ombri;
  var { $: $2, $$: $$2, html: html3, render, icon } = dom3;
  var { Modal } = window.bootstrap;
  var SEATS = 15;
  var ST_TONE = { online: "positive", away: "caution", busy: "critical", offline: "neutral", invited: "note", suspended: "critical" };
  var state = { chip: "all", q: "", role: "", team: "", view: localStorage.getItem("ombri.users.view") || "table" };
  var log = [
    ["09:12", "Alex Morgan changed Leo Kim to Admin", "shield"],
    ["08:40", "Kenji Sato turned on two-step sign-in", "shield-check"],
    ["Fri", "Alex Morgan invited Omar Farouk as Read only", "mail-plus"],
    ["Dec 16", "Mia Reyes suspended Isla Brennan", "ban"],
    ["Dec 12", "Sara Patel reset her password", "key-round"]
  ];
  var seatsUsed = () => TEAM.filter((p) => p.status !== "suspended").length;
  ROLES.forEach((r2) => $2("#usRole").append(new Option(r2.name, r2.id)));
  [...new Set(TEAM.map((p) => p.team))].sort().forEach((t) => $2("#usTeam").append(new Option(t, t)));
  render(
    $2("#usInvRoles"),
    html3`${ROLES.filter((r2) => r2.id !== "owner").map(
      (r2, i) => html3`<div class="tile">
        <input
          class="form-check-input"
          type="radio"
          name="invRole"
          id="usIr${i}"
          value="${r2.id}"
          ${r2.id === "support" ? dom3.raw("checked") : ""}
        /><label for="usIr${i}"
          ><span class="tile-t"><b>${r2.name}</b><small>${r2.about}</small></span></label
        >
      </div>`
    )}`
  );
  function drawStats() {
    stats($2("#usStats"), [
      {
        label: "Team members",
        value: String(TEAM.filter((p) => p.status !== "invited").length),
        change: "+2",
        icon: "users",
        spark: [8, 8, 9, 10, 10, 11, 11, 12, 12, 13],
        note: `${seatsUsed()} of ${SEATS} seats used`
      },
      {
        label: "Online now",
        value: String(TEAM.filter((p) => p.status === "online").length),
        change: "+1",
        icon: "circle-dot",
        spark: [3, 5, 4, 6, 5, 7, 6, 5, 6, 6],
        sparkType: "bar",
        note: "Across 4 places"
      },
      {
        label: "Invitations waiting",
        value: String(TEAM.filter((p) => p.status === "invited").length),
        change: "0",
        trend: "flat",
        icon: "mail-plus",
        spark: [1, 2, 1, 1, 2, 1, 1, 1, 1, 1],
        note: "Expire after 7 days"
      },
      {
        label: "Without two-step sign-in",
        value: String(TEAM.filter((p) => !p.twoStep && p.status !== "invited").length),
        change: "\u22121",
        trend: "down",
        good: true,
        icon: "shield-alert",
        spark: [6, 6, 5, 5, 4, 4, 4, 3, 3, 3],
        note: "Ask them to turn it on"
      }
    ]);
  }
  var statusTag = (p) => html3`<span class="badge badge-dot rounded-pill badge-soft-${ST_TONE[p.status]}">${STATUS_LABEL[p.status]}</span>`;
  var grid = table($2("#usTable"), {
    label: "Team",
    rows: [],
    pageSizes: [10, 20],
    select: true,
    columnsMenu: true,
    columns: [
      {
        key: "name",
        label: "Person",
        sort: true,
        toggle: false,
        cell: (p) => html3`<span class="dt-who"
          >${face(p, "av-sm", true)}<span
            ><b
              ><a class="us-link" href="${p === ME ? "profile.html" : `user.html?id=${p.id}`}">${p.name}</a>${p === ME ? html3` <span class="us-you">You</span>` : ""}</b
            ><small>${p.email}</small></span
          ></span
        >`
      },
      {
        key: "role",
        label: "Role",
        sort: true,
        sortValue: (p) => ROLES.indexOf(role(p.role)),
        edit: "select",
        options: ROLES.filter((r2) => r2.id !== "owner").map((r2) => r2.name),
        cell: (p) => role(p.role).name
      },
      { key: "team", label: "Team", sort: true, hide: "md" },
      { key: "place", label: "Works from", sort: true, hidden: true },
      {
        key: "twoStep",
        label: "Two-step",
        sort: true,
        hide: "md",
        cell: (p) => p.twoStep ? html3`<span class="us-2fa on">${icon("shield-check")}On</span>` : html3`<span class="us-2fa">${icon("shield-alert")}Off</span>`
      },
      { key: "last", label: "Last active", sort: true, hide: "sm" },
      { key: "status", label: "Status", sort: true, cell: statusTag }
    ],
    onEdit: (p, key, value, before) => {
      if (p === ME) {
        toast("The owner\u2019s role can\u2019t change. Hand over ownership in Settings first.");
        return;
      }
      const was = p.role;
      const r2 = ROLES.find((x) => x.name === value);
      p.role = r2.id;
      log.unshift(["Now", `Alex Morgan changed ${p.name} to ${r2.name}`, "shield"]);
      paint();
      toast(`${p.name} is now ${r2.name}`, {
        undo: () => {
          p.role = was;
          log.shift();
          paint();
        }
      });
      void before;
    },
    bulk: [
      { id: "suspend", label: "Suspend", icon: "ban" },
      { id: "restore", label: "Restore", icon: "rotate-ccw" },
      { id: "remind", label: "Ask to turn on two-step", icon: "shield-check" }
    ],
    onBulk: (id, rows) => {
      rows = rows.filter((p) => p !== ME);
      if (id === "remind") {
        const off = rows.filter((p) => !p.twoStep);
        toast(off.length ? `Reminder sent to ${plural(off.length, "person", "people")}` : "They all use two-step sign-in already");
        return;
      }
      setStatus(rows, id === "suspend" ? "suspended" : "offline");
    },
    actions: (p) => p === ME ? [{ id: "profile", label: "Your profile", icon: "user-round" }] : [
      { id: "profile", label: "Details and access", icon: "user-round" },
      { id: "reset", label: "Send a password reset", icon: "key-round" },
      p.status === "suspended" ? { id: "restore", label: "Restore access", icon: "rotate-ccw" } : { id: "suspend", label: "Suspend", icon: "ban" },
      { id: "remove", label: "Remove from the team", icon: "user-minus", danger: true }
    ],
    onAction: (id, p) => act(id, p)
  });
  function act(id, p) {
    if (id === "profile") {
      if (p === ME) window.location.href = "profile.html";
      else openPerson(p);
    } else if (id === "reset") toast(`Password reset link sent to ${p.email}`);
    else if (id === "suspend") setStatus([p], "suspended");
    else if (id === "restore") setStatus([p], "offline");
    else if (id === "remove") askRemove(p);
  }
  function setStatus(rows, to) {
    if (!rows.length) return;
    const was = rows.map((p) => p.status);
    rows.forEach((p) => p.status = to);
    log.unshift([
      "Now",
      `Alex Morgan ${to === "suspended" ? "suspended" : "restored"} ${rows.map((p) => p.first).join(", ")}`,
      to === "suspended" ? "ban" : "rotate-ccw"
    ]);
    paint();
    toast(`${rows.length === 1 ? rows[0].name : plural(rows.length, "person", "people")} ${to === "suspended" ? "suspended" : "restored"}`, {
      undo: () => {
        rows.forEach((p, i) => p.status = was[i]);
        log.shift();
        paint();
      }
    });
  }
  var leaving = null;
  function askRemove(p) {
    leaving = p;
    $2("#usRemoveH").textContent = `Remove ${p.name} from the team?`;
    $2("#usHandTo").replaceChildren(
      ...TEAM.filter((x) => x !== p && x.status !== "invited" && x.status !== "suspended").map((x) => new Option(x.name, x.id))
    );
    Modal.getOrCreateInstance($2("#usRemove")).show();
  }
  $2("#usRemoveGo").addEventListener("click", () => {
    const p = leaving;
    const i = TEAM.indexOf(p);
    TEAM.splice(i, 1);
    log.unshift(["Now", `Alex Morgan removed ${p.name}`, "user-minus"]);
    Modal.getOrCreateInstance($2("#usRemove")).hide();
    paint();
    toast(`${p.name} removed. Their tasks went to ${$2("#usHandTo").selectedOptions[0].text}.`, {
      undo: () => {
        TEAM.splice(i, 0, p);
        log.shift();
        paint();
      }
    });
  });
  var card = (p) => html3`<li class="us-card">
    ${face(p, "av-xl", true)}
    <b>${p.name}</b>
    <small>${role(p.role).name} · ${p.team}</small>
    ${statusTag(p)}
    <dl class="us-card-kv">
      <div>
        <dt>Works from</dt>
        <dd>${p.place}</dd>
      </div>
      <div>
        <dt>Last active</dt>
        <dd>${p.last}</dd>
      </div>
    </dl>
    <div class="us-card-f">
      <button type="button" class="btn btn-light btn-sm" data-person="${p.id}">${icon("user-round")}<span>Details</span></button>
      <a class="btn btn-light btn-sm" href="email.html?to=${encodeURIComponent(p.email)}">${icon("mail-plus")}<span>Email</span></a>
    </div>
  </li>`;
  var DEVICES = [
    ["laptop", "Chrome on a Mac", "Leeds, UK"],
    ["smartphone", "Safari on an iPhone", "Leeds, UK"],
    ["monitor", "Edge on Windows", "Rotterdam, NL"]
  ];
  var devs = /* @__PURE__ */ new Map();
  var current = null;
  function devicesOf(p) {
    if (!devs.has(p.id)) {
      const n = ["invited", "suspended"].includes(p.status) ? 0 : 1 + p.i % 3;
      devs.set(
        p.id,
        DEVICES.slice(0, n).map(([ic, what, where], i) => ({ ic, what, where: i ? where : p.place, when: i ? `${i + 1} days ago` : p.last }))
      );
    }
    return devs.get(p.id);
  }
  function drawPerson() {
    const p = current;
    render($2("#upFace"), face(p, "av-lg", true));
    render($2("#upName"), p.name);
    render($2("#upSub"), `${role(p.role).name} \xB7 ${STATUS_LABEL[p.status]}${p.status === "online" ? "" : `, ${p.last.toLowerCase()}`}`);
    $2("#upMail").href = `email.html?to=${encodeURIComponent(p.email)}`;
    $2("#upChat").href = `chat.html#${p.first.toLowerCase()}`;
    $2("#upPage").href = p === ME ? "profile.html" : `user.html?id=${p.id}`;
    render($2("#upRole"), html3`${ROLES.map((r2) => html3`<option value="${r2.id}">${r2.name}</option>`)}`);
    $2("#upRole").value = p.role;
    $2("#upRole").disabled = p === ME;
    render($2("#upRoleNote"), p === ME ? "The owner\u2019s role changes only by handing over ownership in Settings." : role(p.role).about || "");
    const teams = [...new Set(TEAM.map((x) => x.team))].sort();
    render($2("#upTeam"), html3`${teams.map((t) => html3`<option>${t}</option>`)}`);
    $2("#upTeam").value = p.team;
    $2("#upPlace").value = p.place;
    render(
      $2("#upSafe"),
      html3`<li>
        <span class="us-safe-i ${p.twoStep ? "is-on" : "is-off"}">${icon(p.twoStep ? "shield-check" : "shield-alert")}</span>
        <span
          ><b>${p.twoStep ? "Two-step sign-in is on" : "Password only"}</b
          ><small>${p.twoStep ? "Codes from an authenticator app" : "Anyone with the password can sign in"}</small></span
        >
        ${p.twoStep || p === ME ? "" : html3`<button type="button" class="btn btn-light btn-sm" data-up="remind">Ask to turn on</button>`}
      </li>
      <li>
        <span class="us-safe-i">${icon("key-round")}</span>
        <span><b>Password</b><small>Changed ${p.i % 2 ? "3 months ago" : "last month"}</small></span>
        ${p === ME ? "" : html3`<button type="button" class="btn btn-light btn-sm" data-up="reset">Send a reset link</button>`}
      </li>`
    );
    const list = devicesOf(p);
    render(
      $2("#upDevs"),
      list.length ? html3`${list.map(
        (d, i) => html3`<li>
              <span class="us-safe-i">${icon(d.ic)}</span>
              <span><b>${d.what}</b><small>${d.where} · ${d.when}</small></span>
              <button type="button" class="btn btn-light btn-sm" data-up="out" data-i="${i}">Sign out</button>
            </li>`
      )}` : html3`<li class="us-devs-none">Not signed in anywhere.</li>`
    );
    const mine = log.filter(([, what]) => what.includes(p.name) || what.includes(p.first)).slice(0, 5);
    render(
      $2("#upLog"),
      mine.length ? html3`${mine.map(
        ([t, what, ic]) => html3`<li>
              <span class="tl-t">${t}</span><span class="tl-d" aria-hidden="true"></span><span><b>${icon(ic)} ${what}</b></span>
            </li>`
      )}` : html3`<li>
          <span class="tl-t">${p.last}</span><span class="tl-d" aria-hidden="true"></span><span><b>Last active</b></span>
        </li>`
    );
    render(
      $2("#upDanger"),
      p === ME ? "" : html3`${p.status === "suspended" ? html3`<button type="button" class="btn btn-neutral btn-sm" data-up="restore">${icon("rotate-ccw")}Restore access</button>` : html3`<button type="button" class="btn btn-neutral btn-sm" data-up="suspend">${icon("ban")}Suspend</button>`}
          <button type="button" class="btn btn-outline-critical btn-sm" data-up="remove">
            ${icon("user-minus")}Remove from the team
          </button>`
    );
    shapes.apply($2("#usPerson"));
  }
  function openPerson(p) {
    current = p;
    drawPerson();
    window.bootstrap.Offcanvas.getOrCreateInstance($2("#usPerson")).show();
  }
  $2("#usPerson").addEventListener("shown.bs.offcanvas", () => shapes.apply($2("#usPerson")));
  $2("#upForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const p = current;
    const before = { role: p.role, team: p.team, place: p.place };
    const next = { role: p === ME ? p.role : $2("#upRole").value, team: $2("#upTeam").value, place: $2("#upPlace").value.trim() || p.place };
    if (next.role === before.role && next.team === before.team && next.place === before.place) {
      toast("Nothing to save");
      return;
    }
    Object.assign(p, next);
    if (next.role !== before.role) log.unshift(["Now", `Alex Morgan changed ${p.name} to ${role(next.role).name}`, "shield"]);
    paint();
    drawPerson();
    toast(`${p.name} saved`, {
      undo: () => {
        Object.assign(p, before);
        if (next.role !== before.role) log.shift();
        paint();
        drawPerson();
      }
    });
  });
  $2("#usPerson").addEventListener("click", (e) => {
    const b = e.target.closest("[data-up]");
    if (!b) return;
    const p = current;
    const what = b.dataset.up;
    if (what === "remind") toast(`Reminder sent to ${p.email}`);
    else if (what === "reset") toast(`Password reset link sent to ${p.email}`);
    else if (what === "out") {
      const list = devicesOf(p);
      const i = Number(b.dataset.i);
      const [gone] = list.splice(i, 1);
      drawPerson();
      toast(`${p.first} signed out of ${gone.what}`, {
        undo: () => {
          list.splice(i, 0, gone);
          drawPerson();
        }
      });
    } else if (what === "suspend" || what === "restore") {
      setStatus([p], what === "suspend" ? "suspended" : "offline");
      drawPerson();
    } else if (what === "remove") {
      window.bootstrap.Offcanvas.getOrCreateInstance($2("#usPerson")).hide();
      askRemove(p);
    }
  });
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-person]");
    if (b) openPerson(TEAM.find((x) => x.id === b.dataset.person));
  });
  function side() {
    const used = seatsUsed();
    render(
      $2("#usSeat"),
      html3`<div class="prog-row mt-3">
      <span>Seats used</span><span class="tn">${used} of ${SEATS}</span>
      <div
        class="progress progress-sm"
        role="progressbar"
        aria-label="Seats used"
        aria-valuenow="${used}"
        aria-valuemin="0"
        aria-valuemax="${SEATS}"
      >
        <div class="progress-bar w-var ${used / SEATS > 0.85 ? "bg-caution" : ""}" data-var-w="${Math.round(used / SEATS * 100)}%"></div>
      </div>
    </div>`
    );
    render(
      $2("#usRoles"),
      html3`${ROLES.map((r2) => {
        const who = TEAM.filter((p) => p.role === r2.id);
        return html3`<li>
        <span class="us-stack">${who.slice(0, 3).map((p) => face(p, "av-xs"))}</span>
        <span class="mini-t"><b>${r2.name}</b><small>${plural(who.length, "person", "people")}</small></span>
        <a class="btn btn-light btn-icon btn-sm" href="roles.html#role-${r2.id}" aria-label="See what ${r2.name} can do"
          >${icon("chevron-right")}</a
        >
      </li>`;
      })}`
    );
    const active = TEAM.filter((p) => p.status !== "invited");
    const on = active.filter((p) => p.twoStep).length;
    V.donut($2("#usSafe"), {
      label: "Two-step sign-in across the team",
      legend: $2("#usSafeL"),
      center: { value: `${Math.round(on / active.length * 100)}%`, label: "protected" },
      items: [
        { name: "Two-step on", value: on, color: "--good" },
        { name: "Password only", value: active.length - on, color: "--warn" }
      ]
    });
    render(
      $2("#usLog"),
      html3`${log.slice(0, 6).map(
        ([t, what, ic], i) => html3`<li class="${i === 0 ? "now" : ""}">
          <span class="tl-t">${t}</span><span class="tl-d" aria-hidden="true"></span><span><b>${icon(ic)} ${what}</b></span>
        </li>`
      )}`
    );
    shapes.apply($2("#usRoles"));
  }
  var CHIPS = [
    ["all", "Everyone", () => true],
    ["active", "Active", (p) => !["invited", "suspended"].includes(p.status)],
    ["online", "Online now", (p) => p.status === "online"],
    ["invited", "Invited", (p) => p.status === "invited"],
    ["suspended", "Suspended", (p) => p.status === "suspended"],
    ["nofa", "No two-step", (p) => !p.twoStep && p.status !== "invited"]
  ];
  function paint() {
    const q = fold(state.q.trim());
    const pool = TEAM.filter(
      (p) => (!q || fold(`${p.name} ${p.email}`).includes(q)) && (!state.role || p.role === state.role) && (!state.team || p.team === state.team)
    );
    const list = pool.filter(CHIPS.find(([k]) => k === state.chip)[2]);
    render(
      $2("#usChips"),
      html3`${CHIPS.map(([k, label, test]) => html3`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">${label}<small>${pool.filter(test).length}</small></button>`)}`
    );
    $2("#usCount").textContent = plural(list.length, "person", "people");
    grid.setRows(list);
    $2("#usTable").hidden = state.view !== "table";
    $2("#usCards").hidden = state.view !== "cards";
    if (state.view === "cards") {
      render($2("#usCards"), html3`${list.map(card)}`);
      shapes.apply($2("#usCards"));
    }
    $$2(".view-sw [data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    drawStats();
    side();
  }
  var typing;
  $2("#usQ").addEventListener("input", (e) => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      state.q = e.target.value;
      paint();
    }, 120);
  });
  $2("#usTools").addEventListener("change", (e) => {
    if (e.target.id === "usRole") state.role = e.target.value;
    else if (e.target.id === "usTeam") state.team = e.target.value;
    else return;
    paint();
  });
  $2("#usChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]");
    if (!b) return;
    state.chip = b.dataset.chip;
    paint();
    $2(`#usChips [data-chip="${state.chip}"]`).focus();
  });
  $2(".view-sw").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (!b) return;
    state.view = b.dataset.view;
    localStorage.setItem("ombri.users.view", state.view);
    paint();
  });
  var emails = () => ($2("#usInviteForm").elements.namedItem("emails").value || "").split(",").filter(Boolean);
  function seatSay() {
    const n = emails().length;
    const left = SEATS - seatsUsed();
    $2("#usInvSeats").textContent = n > left ? `Only ${left} seats left: add seats first` : `${left - n} seats left after this`;
  }
  $2("#usInviteForm").addEventListener("change", seatSay);
  $2("#usInvite").addEventListener("show.bs.modal", seatSay);
  $2("#usInviteForm").addEventListener("ombri:valid", () => {
    const list = emails();
    const bad = list.filter((m) => !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(m));
    if (bad.length) {
      toast(`${bad[0]} doesn\u2019t look like an email address`);
      $2("#usInvIn").focus();
      return;
    }
    const r2 = role($2('input[name="invRole"]:checked').value);
    list.forEach((m, k) => {
      const name = m.split("@")[0].replace(/[._-]+/g, " ").replace(/\b\w/g, (x) => x.toUpperCase());
      TEAM.push({
        id: `n${Date.now()}${k}`,
        name,
        first: name.split(" ")[0],
        email: m,
        role: r2.id,
        team: "New",
        place: "Not set",
        status: "invited",
        last: "Never",
        joined: /* @__PURE__ */ new Date(),
        twoStep: false,
        i: TEAM.length + k
      });
    });
    log.unshift(["Now", `Alex Morgan invited ${plural(list.length, "person", "people")} as ${r2.name}`, "mail-plus"]);
    Modal.getOrCreateInstance($2("#usInvite")).hide();
    $2("#usInviteForm").reset();
    state.chip = "invited";
    paint();
    toast(`${plural(list.length, "invitation")} sent as ${r2.name}. Nothing leaves this sample page.`);
  });
  $2("#usLogCsv").addEventListener("click", () => {
    download(
      "northwind-audit-log.csv",
      csv(log, [
        ["When", (l) => l[0]],
        ["What", (l) => l[1]]
      ])
    );
    toast("Audit log saved as northwind-audit-log.csv");
  });
  paint();
  initTips($2(".view-sw"));
})();
