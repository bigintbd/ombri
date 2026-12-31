(() => {
  // src/js/apps/shop.js
  var { data: D, dom } = window.Ombri;
  var { html, tone, initials, raw } = dom;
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
  var RAW = [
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
  var PRODUCTS = RAW.map(([name, cat, price, compare, stock, sku, rating, status, tags], i) => {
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
  var param = (name) => new URLSearchParams(window.location.search).get(name);
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
  function ago(d) {
    const days = Math.floor((TODAY - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    if (days <= 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    if (days < 60) return Math.round(days / 7) === 1 ? "1 week ago" : `${Math.round(days / 7)} weeks ago`;
    return `${Math.round(days / 30)} months ago`;
  }
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var avatar = (c, size = "") => html`<span class="av ${size} ${tone(c.i)}" data-shape="${["clover", "flower", "cookie"][c.i % 3]}" aria-hidden="true"
    >${initials(c.name)}</span
  >`;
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

  // src/js/pages/customers.js
  var deleted = CUSTOMERS.find((x) => x.id === param("deleted"));
  var deletedAt = deleted ? CUSTOMERS.indexOf(deleted) : -1;
  if (deleted) {
    CUSTOMERS.splice(deletedAt, 1);
    history.replaceState(null, "", "customers.html");
  }
  var { dom: dom2, table, toast, stats, viz: V, shapes, initTips } = window.Ombri;
  var { $: $2, $$: $$2, html: html2, render, icon, fmt } = dom2;
  var { Modal } = window.bootstrap;
  var SEGS = ["New", "Returning", "Loyal", "At risk", "Prospect"];
  var SEG_TONE = { New: "note", Returning: "accent", Loyal: "positive", "At risk": "caution", Prospect: "neutral" };
  var segTag = (s) => html2`<span class="badge rounded-pill badge-soft-${SEG_TONE[s]}">${s}</span>`;
  var state = {
    seg: "All",
    q: "",
    country: "",
    sort: "spent",
    sub: false,
    shown: 12,
    view: localStorage.getItem("ombri.customers.view") || "table"
  };
  var list = [];
  var mailTo = [];
  var buyers = CUSTOMERS.filter((c) => c.orders);
  stats($2("#cuStats"), [
    {
      label: "Customers",
      value: fmt(CUSTOMERS.length),
      change: "+6",
      icon: "users",
      spark: [18, 19, 21, 22, 23, 25, 26, 27, 29, 30],
      note: `${buyers.length} have ordered`
    },
    {
      label: "New this month",
      value: String(CUSTOMERS.filter((c) => c.segment === "New").length),
      change: "+2",
      icon: "user-plus",
      spark: [2, 3, 2, 4, 3, 5, 4, 3, 5, 6],
      sparkType: "bar",
      note: "Placed their first order"
    },
    {
      label: "Came back to buy again",
      value: `${Math.round(buyers.filter((c) => c.orders > 1).length / Math.max(1, buyers.length) * 100)}%`,
      change: "+3 pts",
      icon: "repeat",
      spark: [41, 43, 42, 45, 47, 46, 49, 50, 52, 53],
      note: "Of everyone who has ordered"
    },
    {
      label: "Average spend per customer",
      value: money(buyers.reduce((s, c) => s + c.spent, 0) / Math.max(1, buyers.length), 0),
      change: "+8.2%",
      icon: "circle-dollar-sign",
      spark: [210, 220, 216, 230, 238, 241, 250, 256, 262, 270],
      note: "Since they first bought"
    }
  ]);
  var COUNTRIES = [...new Set(CUSTOMERS.map((c) => c.country))].sort();
  COUNTRIES.forEach((c) => $2("#cuCountry").append(new Option(c, c)));
  var SORTS = {
    spent: (a, b) => b.spent - a.spent,
    orders: (a, b) => b.orders - a.orders,
    last: (a, b) => (b.last || 0) - (a.last || 0),
    since: (a, b) => b.since - a.since,
    name: (a, b) => a.name.localeCompare(b.name)
  };
  function base(c) {
    const q = fold(state.q.trim());
    if (q && !fold([c.name, c.email, c.city, c.country, ...c.tags].join(" ")).includes(q)) return false;
    if (state.country && c.country !== state.country) return false;
    if (state.sub && !c.subscribed) return false;
    return true;
  }
  var grid = table($2("#cuTable"), {
    label: "Customers",
    rows: [],
    pageSizes: [10, 20, 30],
    select: true,
    columnsMenu: true,
    density: true,
    columns: [
      {
        key: "name",
        label: "Customer",
        sort: true,
        toggle: false,
        cell: (c) => html2`<span class="dt-who"
          >${avatar(c, "av-sm")}<span><a class="cu-link" href="customer.html?id=${c.id}">${c.name}</a><small>${c.email}</small></span></span
        >`
      },
      {
        key: "city",
        label: "Location",
        sort: true,
        hide: "md",
        cell: (c) => html2`<span class="cu-loc"><b>${c.city}</b><small>${c.country}</small></span>`
      },
      { key: "orders", label: "Orders", sort: true, align: "end", cell: (c) => html2`<span class="num">${c.orders}</span>` },
      { key: "spent", label: "Spent", sort: true, align: "end", cell: (c) => html2`<span class="num">${money(c.spent)}</span>` },
      {
        key: "last",
        label: "Last order",
        sort: true,
        hide: "sm",
        sortValue: (c) => c.last ? c.last.getTime() : 0,
        cell: (c) => c.last ? html2`<span class="cu-loc"><b>${when(c.last)}</b><small>${ago(c.last)}</small></span>` : html2`<span class="text-body-secondary">Never</span>`
      },
      {
        key: "subscribed",
        label: "Emails",
        sort: true,
        hide: "md",
        cell: (c) => c.subscribed ? html2`<span class="cu-sub-on">${icon("mail-check")}Subscribed</span>` : html2`<span class="cu-sub-off">${icon("mail-x")}Not subscribed</span>`
      },
      { key: "segment", label: "Segment", sort: true, cell: (c) => segTag(c.segment) },
      {
        key: "tags",
        label: "Tags",
        hidden: true,
        cell: (c) => html2`${c.tags.map((t) => html2`<span class="badge badge-soft-neutral me-1">${t}</span>`)}`
      }
    ],
    bulk: [
      { id: "mail", label: "Email", icon: "mail" },
      { id: "vip", label: "Tag as VIP", icon: "tag" },
      { id: "delete", label: "Delete", icon: "trash-2", danger: true }
    ],
    onBulk: (id, rows) => {
      if (id === "mail") openMail(rows);
      else if (id === "vip") {
        const added = rows.filter((c) => !c.tags.includes("VIP"));
        added.forEach((c) => c.tags.push("VIP"));
        paint();
        toast(`${plural(added.length, "customer")} tagged as VIP`, {
          undo: () => {
            added.forEach((c) => c.tags.splice(c.tags.indexOf("VIP"), 1));
            paint();
          }
        });
      } else {
        const before = CUSTOMERS.slice();
        const gone = new Set(rows);
        CUSTOMERS.splice(0, CUSTOMERS.length, ...CUSTOMERS.filter((c) => !gone.has(c)));
        paint();
        toast(`${plural(rows.length, "customer")} deleted. Their orders stay.`, {
          undo: () => {
            CUSTOMERS.splice(0, CUSTOMERS.length, ...before);
            paint();
          }
        });
      }
    },
    actions: () => [
      { id: "view", label: "View", icon: "eye" },
      { id: "order", label: "Create an order", icon: "shopping-cart" },
      { id: "mail", label: "Email", icon: "mail" },
      { id: "edit", label: "Edit", icon: "pencil" }
    ],
    onAction: (id, c) => {
      if (id === "view") window.location.href = `customer.html?id=${c.id}`;
      else if (id === "order") window.location.href = `order-edit.html?c=${c.id}`;
      else if (id === "edit") window.location.href = `customer-edit.html?id=${c.id}`;
      else openMail([c]);
    },
    empty: { title: "No customers match", text: "Try another name, segment or country." }
  });
  var card = (c) => html2`<li class="cu-card">
    <div class="cu-card-h">
      ${avatar(c, "av-lg")}
      <span class="mini-t"><a href="customer.html?id=${c.id}">${c.name}</a><small>${icon("map-pin")}${c.city}, ${c.country}</small></span>
      ${segTag(c.segment)}
    </div>
    <dl class="cu-card-figs">
      <div>
        <dt>Orders</dt>
        <dd>${c.orders}</dd>
      </div>
      <div>
        <dt>Spent</dt>
        <dd>${money(c.spent, 0)}</dd>
      </div>
      <div>
        <dt>Last order</dt>
        <dd>${c.last ? ago(c.last) : "Never"}</dd>
      </div>
    </dl>
    <div class="cu-card-tags">
      ${c.tags.length ? c.tags.map((t) => html2`<span class="badge badge-soft-neutral">${t}</span>`) : html2`<small>No tags</small>`}
    </div>
    <div class="cu-card-f">
      <button type="button" class="btn btn-light btn-sm" data-mail="${c.id}">${icon("mail")}Email</button>
      <a class="btn btn-light btn-sm" href="order-edit.html?c=${c.id}">${icon("shopping-cart")}Order</a>
      <a class="btn btn-outline-neutral btn-sm" href="customer.html?id=${c.id}">View</a>
    </div>
  </li>`;
  function paint(keep = true) {
    if (!keep) state.shown = 12;
    const pool = CUSTOMERS.filter(base);
    list = pool.filter((c) => state.seg === "All" || (state.seg === "Subscribed" ? c.subscribed : c.segment === state.seg)).sort(SORTS[state.sort]);
    render(
      $2("#cuChips"),
      html2`${["All", ...SEGS].map(
        (s) => html2`<button type="button" class="app-chip" data-seg="${s}" aria-pressed="${state.seg === s}">
          ${s}<small>${s === "All" ? pool.length : pool.filter((c) => c.segment === s).length}</small>
        </button>`
      )}`
    );
    $2("#cuCount").textContent = list.length === CUSTOMERS.length ? plural(list.length, "customer") : `${list.length} of ${plural(CUSTOMERS.length, "customer")}`;
    grid.setRows(list);
    $2("#cuTable").hidden = state.view !== "table";
    $2("#cuCards").hidden = state.view !== "cards";
    $2("#cuNone").hidden = state.view !== "cards" || list.length > 0;
    if (state.view === "cards") {
      render($2("#cuCards"), html2`${list.slice(0, state.shown).map(card)}`);
      shapes.apply($2("#cuCards"));
    }
    $2("#cuMore").hidden = state.view !== "cards" || !list.length;
    $2("#cuMoreBtn").hidden = list.length <= state.shown;
    $2("#cuShown").textContent = `Showing ${Math.min(state.shown, list.length)} of ${list.length}`;
    $$2(".view-sw [data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
  }
  function openMail(rows) {
    mailTo = rows;
    const subs = rows.filter((c) => c.subscribed).length;
    $2("#cuMailTo").textContent = rows.length === 1 ? `To ${rows[0].name} (${rows[0].email})${rows[0].subscribed ? "" : ", who isn\u2019t subscribed"}` : `To ${plural(rows.length, "customer")}, ${subs} of them subscribed`;
    Modal.getOrCreateInstance($2("#cuMail")).show();
  }
  $2("#cuMailForm").addEventListener("ombri:valid", () => {
    const n = $2("#cuMailSkip").checked ? mailTo.filter((c) => c.subscribed).length : mailTo.length;
    Modal.getOrCreateInstance($2("#cuMail")).hide();
    toast(n ? `Email sent to ${plural(n, "customer")}` : "Nobody to send to: none of them are subscribed");
  });
  $2("#cuMoreBtn").addEventListener("click", () => {
    const first = state.shown;
    state.shown += 12;
    paint();
    $$2("#cuCards > li")[first]?.querySelector("a")?.focus();
  });
  var typing;
  $2("#cuQ").addEventListener("input", (e) => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      state.q = e.target.value;
      paint(false);
    }, 120);
  });
  $2("#cuTools").addEventListener("change", (e) => {
    if (e.target.id === "cuCountry") state.country = e.target.value;
    else if (e.target.id === "cuSort") state.sort = e.target.value;
    else if (e.target.id === "cuSubOnly") state.sub = e.target.checked;
    else return;
    paint(false);
  });
  $2("#cuChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-seg]");
    if (!b) return;
    state.seg = b.dataset.seg;
    paint(false);
    $2(`#cuChips [data-seg="${state.seg}"]`).focus();
  });
  $2(".view-sw").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (!b) return;
    state.view = b.dataset.view;
    localStorage.setItem("ombri.customers.view", state.view);
    paint();
  });
  $2("#cuCards").addEventListener("click", (e) => {
    const m = e.target.closest("[data-mail]");
    if (m) openMail([CUSTOMERS.find((c) => c.id === m.dataset.mail)]);
  });
  $2("#cuExport").addEventListener("click", () => {
    download(
      "northwind-customers.csv",
      csv(list, [
        ["Name", (c) => c.name],
        ["Email", (c) => c.email],
        ["City", (c) => c.city],
        ["Country", (c) => c.country],
        ["Orders", (c) => c.orders],
        ["Spent", (c) => c.spent.toFixed(2)],
        ["Segment", (c) => c.segment],
        ["Subscribed", (c) => c.subscribed ? "yes" : "no"],
        ["Tags", (c) => c.tags.join("; ")]
      ])
    );
    toast(`${plural(list.length, "customer")} saved as northwind-customers.csv`);
  });
  V.donut($2("#cuSeg"), {
    label: "Customers by segment",
    legend: $2("#cuSegL"),
    center: { value: String(CUSTOMERS.length), label: "customers" },
    items: SEGS.map((s, i) => ({ name: s, value: CUSTOMERS.filter((c) => c.segment === s).length, color: `--ch-${i + 1}` })).filter(
      (x) => x.value
    )
  });
  var by = {};
  CUSTOMERS.forEach((c) => by[c.cc] = (by[c.cc] || 0) + 1);
  V.worldmap($2("#cuMap"), {
    label: "Customers by country",
    unit: "customers",
    color: "--ch-2",
    items: Object.entries(by).map(([code, value]) => ({ code, value }))
  });
  render(
    $2("#cuTop"),
    html2`${CUSTOMERS.slice().sort((a, b) => b.spent - a.spent).slice(0, 6).map(
      (c, i) => html2`<li>
          <span class="cu-rank">${i + 1}</span>
          <span class="mini-t"
            ><a href="customer.html?id=${c.id}">${c.name}</a
            ><small>${plural(c.orders, "order")} · since ${when(c.since, true)}</small></span
          >
          <b class="mini-e">${money(c.spent, 0)}</b>
        </li>`
    )}`
  );
  paint();
  initTips($2(".view-sw"));
  if (deleted)
    toast(`${deleted.name} deleted`, {
      undo: () => {
        CUSTOMERS.splice(deletedAt, 0, deleted);
        paint();
      }
    });
})();
