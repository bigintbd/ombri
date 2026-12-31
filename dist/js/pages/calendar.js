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
  var time = (d) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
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

  // src/js/apps/team.js
  var { dom: dom2 } = window.Ombri;
  var { html: html2 } = dom2;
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
  var RAW2 = [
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
  var TEAM = RAW2.map(([name, role, team, place, status], i) => {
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
  var person = (id) => TEAM.find((p) => p.id === id);
  var ME = TEAM[0];
  var SHAPES = ["clover", "flower", "cookie"];
  var face = (p, size = "", dot = false) => {
    const av = html2`<span class="av ${size} tone-${p.i % 5 + 1}" data-shape="${SHAPES[p.i % 3]}" aria-hidden="true"
    >${dom2.initials(p.name)}</span
  >`;
    return dot ? html2`<span class="av-wrap av-${p.status === "online" ? "on" : p.status === "busy" ? "busy" : p.status === "away" ? "away" : "off"}"
        >${av}</span
      >` : av;
  };

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  function setTags(box, values) {
    const input = $(".tag-in", box);
    const press = (key) => input.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
    while ($(".tag-list li", box)) {
      input.value = "";
      press("Backspace");
    }
    values.forEach((v) => {
      input.value = v;
      press("Enter");
    });
    input.value = "";
  }
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/calendar.js
  var { dom: dom3, toast, shapes } = window.Ombri;
  var { $: $2, $$: $$2, html: html3, render, icon } = dom3;
  var { Modal } = window.bootstrap;
  var CALS = [
    { id: "team", name: "Team", c: 1 },
    { id: "deliveries", name: "Deliveries", c: 4 },
    { id: "marketing", name: "Marketing", c: 5 },
    { id: "leave", name: "Days off", c: 3 },
    { id: "holidays", name: "Bank holidays", c: 2 }
  ];
  var NOW = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate(), 15, 4);
  var D2 = (y, m, d, h = 0, min = 0) => new Date(y, m, d, h, min);
  var day0 = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  var addDays = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n, d.getHours(), d.getMinutes());
  var same = (a, b) => a.toDateString() === b.toDateString();
  var seq = 0;
  var ev = (title, cal2, start, end, o = {}) => ({
    id: `e${++seq}`,
    title,
    cal: cal2,
    start,
    end,
    all: !!o.all,
    where: o.where || "",
    who: o.who || [],
    note: o.note || "",
    repeat: o.repeat || "",
    remind: o.remind ?? "10"
  });
  var EVENTS = [
    ev("Team stand-up", "team", D2(2026, 11, 14, 9, 30), D2(2026, 11, 14, 9, 45), {
      where: "Video call",
      who: ["u1", "u2", "u3", "u4", "u5"],
      repeat: "week"
    }),
    ev("Team stand-up", "team", D2(2026, 11, 21, 9, 30), D2(2026, 11, 21, 9, 45), {
      where: "Video call",
      who: ["u1", "u2", "u3", "u4", "u5"],
      repeat: "week"
    }),
    ev("Team stand-up", "team", D2(2026, 11, 28, 9, 30), D2(2026, 11, 28, 9, 45), {
      where: "Video call",
      who: ["u1", "u2", "u3", "u4", "u5"],
      repeat: "week"
    }),
    ev("Courier collection: 64 parcels", "deliveries", D2(2026, 11, 21, 15, 0), D2(2026, 11, 21, 18, 0), {
      where: "Leeds loading bay",
      who: ["u7"],
      note: "Two pallets. Labels printed the day before."
    }),
    ev("Linen & Loom delivery", "deliveries", D2(2026, 11, 22, 8, 0), D2(2026, 11, 22, 10, 0), {
      where: "Leeds loading bay",
      who: ["u7", "u8"]
    }),
    ev("Check the November VAT return", "team", D2(2026, 11, 22, 11, 0), D2(2026, 11, 22, 12, 0), {
      who: ["u1", "u9"],
      note: "Due to be filed by 7 January."
    }),
    ev("January sale emails: final review", "marketing", D2(2026, 11, 22, 14, 0), D2(2026, 11, 22, 15, 0), {
      where: "Studio room",
      who: ["u1", "u12", "u4"]
    }),
    ev("Photo shoot: spring cushions", "marketing", D2(2026, 11, 22, 13, 30), D2(2026, 11, 22, 17, 0), { where: "Studio", who: ["u4"] }),
    ev("Christmas lunch", "team", D2(2026, 11, 23, 13, 0), D2(2026, 11, 23, 15, 30), {
      where: "The place by the canal",
      who: TEAM.slice(0, 12).map((p) => p.id)
    }),
    ev("Warehouse closes at 14:00", "deliveries", D2(2026, 11, 24), D2(2026, 11, 24), { all: true }),
    ev("Christmas Day", "holidays", D2(2026, 11, 25), D2(2026, 11, 25), { all: true }),
    ev("Boxing Day", "holidays", D2(2026, 11, 26), D2(2026, 11, 26), { all: true }),
    ev("Mia: days off", "leave", D2(2026, 11, 28), D2(2026, 11, 31), { all: true, who: ["u2"] }),
    ev("Stock count", "team", D2(2026, 11, 17, 7, 0), D2(2026, 11, 17, 12, 0), { where: "Leeds warehouse", who: ["u7", "u8", "u2"] }),
    ev("Interview: support role", "team", D2(2026, 11, 16, 10, 0), D2(2026, 11, 16, 11, 0), { where: "Meeting room 2", who: ["u1", "u5"] }),
    ev("Interview: support role", "team", D2(2026, 11, 16, 10, 30), D2(2026, 11, 16, 11, 30), { where: "Video call", who: ["u6"] }),
    ev("Fjordwood bookshelves arrive", "deliveries", D2(2027, 0, 6, 9, 0), D2(2027, 0, 6, 11, 0), { where: "Leeds loading bay", who: ["u7"] }),
    ev("January sale starts", "marketing", D2(2027, 0, 4), D2(2027, 0, 11), { all: true }),
    ev("Early access email goes out", "marketing", D2(2027, 0, 2, 8, 0), D2(2027, 0, 2, 8, 30), { who: ["u12"] }),
    ev("New Year\u2019s Day", "holidays", D2(2027, 0, 1), D2(2027, 0, 1), { all: true }),
    ev("Leo at the Frankfurt fair", "leave", D2(2027, 0, 15), D2(2027, 0, 19), { all: true, who: ["u3"] }),
    ev("Checkout speed review", "team", D2(2026, 11, 18, 16, 0), D2(2026, 11, 18, 16, 45), { who: ["u1", "u11"] }),
    ev("Newsletter: gift guide", "marketing", D2(2026, 11, 10, 8, 0), D2(2026, 11, 10, 8, 30), { who: ["u12"] }),
    ev("Swiftpost collection", "deliveries", D2(2026, 11, 14, 15, 0), D2(2026, 11, 14, 17, 0), { where: "Leeds loading bay" }),
    ev("Swiftpost collection", "deliveries", D2(2026, 11, 7, 15, 0), D2(2026, 11, 7, 17, 0), { where: "Leeds loading bay" }),
    ev("Budget for 2027", "team", D2(2026, 11, 3, 10, 0), D2(2026, 11, 3, 12, 0), { who: ["u1", "u9", "u2"] }),
    ev("Jordan: half day", "leave", D2(2026, 11, 11), D2(2026, 11, 11), { all: true, who: ["u5"] }),
    ev("Website freeze for Christmas", "team", D2(2026, 11, 20, 18, 0), D2(2026, 11, 20, 19, 0), { who: ["u11"] })
  ];
  var KEY = "ombri.calendar.view";
  var state = { view: "month", at: day0(TODAY), mini: new Date(TODAY.getFullYear(), TODAY.getMonth(), 1), hidden: /* @__PURE__ */ new Set(), q: "" };
  try {
    const saved = window.localStorage.getItem(KEY);
    if (["month", "week", "day", "agenda"].includes(saved)) state.view = saved;
  } catch {
  }
  var cal = (id) => CALS.find((c) => c.id === id);
  var pad = (n) => String(n).padStart(2, "0");
  var iso = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  var fromIso = (s, t = "00:00") => {
    const [y, m, d] = s.split("-").map(Number);
    const [h, min] = t.split(":").map(Number);
    return new Date(y, m - 1, d, h, min);
  };
  var long = (d) => d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  var monthName = (d) => d.toLocaleDateString("en-GB", { month: "long", year: "numeric" });
  var weekStart = (d) => addDays(day0(d), -((d.getDay() + 6) % 7));
  var visible = () => EVENTS.filter((e) => !state.hidden.has(e.cal) && (!state.q || fold(`${e.title} ${e.where} ${e.note}`).includes(fold(state.q))));
  var onDay = (list, d) => list.filter((e) => day0(e.start) <= day0(d) && day0(e.end) >= day0(d)).sort((a, b) => b.all - a.all || a.start - b.start);
  var span = (e) => e.all ? same(e.start, e.end) ? "All day" : `${e.start.getDate()} to ${e.end.toLocaleDateString("en-GB", { day: "numeric", month: "short" })}` : `${time(e.start)} to ${time(e.end)}`;
  var WD = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  function drawMini() {
    $2("#kMiniH").textContent = monthName(state.mini);
    const start = weekStart(state.mini);
    const list = visible();
    const rows = [];
    for (let w = 0; w < 6; w++) {
      rows.push(
        html3`<tr>
        ${Array.from({ length: 7 }, (_, i) => {
          const d = addDays(start, w * 7 + i);
          const busy = onDay(list, d).length > 0;
          const cls = [
            d.getMonth() !== state.mini.getMonth() ? "is-out" : "",
            same(d, TODAY) ? "is-today" : "",
            same(d, state.at) ? "is-sel" : "",
            busy ? "is-busy" : ""
          ].join(" ");
          return html3`<td>
            <button type="button" class="${cls}" data-go="${iso(d)}" aria-pressed="${same(d, state.at)}">
              ${d.getDate()}<span class="visually-hidden">, ${long(d)}${busy ? ", has events" : ""}</span>
            </button>
          </td>`;
        })}
      </tr>`
      );
    }
    render(
      $2("#kMini"),
      html3`<caption class="visually-hidden">
        Pick a day to show
      </caption>
      <thead>
        <tr>
          ${WD.map((w) => html3`<th scope="col" abbr="${w}">${w[0]}</th>`)}
        </tr>
      </thead>
      <tbody>
        ${rows}
      </tbody>`
    );
  }
  function drawCals() {
    render(
      $2("#kCals"),
      html3`${CALS.map((c) => {
        const n = EVENTS.filter((e) => e.cal === c.id && e.start.getMonth() === state.at.getMonth()).length;
        return html3`<div class="form-check cal-check lab-${c.c}">
        <input
          class="form-check-input"
          type="checkbox"
          id="kc-${c.id}"
          data-cal="${c.id}"
          ${state.hidden.has(c.id) ? "" : dom3.raw("checked")}
        /><label class="form-check-label" for="kc-${c.id}">${c.name}<small>${n}</small></label>
      </div>`;
      })}`
    );
  }
  function drawSoon() {
    const soon = visible().filter((e) => e.end >= NOW || e.all && day0(e.end) >= day0(NOW)).sort((a, b) => a.start - b.start).slice(0, 5);
    render(
      $2("#kSoon"),
      soon.length ? html3`${soon.map(
        (e) => html3`<li>
              <button type="button" class="cal-soon-i lab-${cal(e.cal).c}" data-ev="${e.id}">
                <b>${e.title}</b
                ><small
                  >${same(e.start, TODAY) ? "Today" : same(e.start, addDays(TODAY, 1)) ? "Tomorrow" : e.start.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short" })},
                  ${e.all ? "all day" : time(e.start)}</small
                >
              </button>
            </li>`
      )}` : html3`<li class="cal-none">Nothing coming up</li>`
    );
  }
  var chip = (e, d) => {
    const starts = same(e.start, d);
    return html3`<button
    type="button"
    class="cal-ev lab-${cal(e.cal).c} ${e.all ? "is-all" : ""} ${!starts ? "is-cont" : ""}"
    data-ev="${e.id}"
    draggable="true"
  >
    ${e.all ? "" : html3`<time>${time(e.start)}</time>`}<span>${e.title}</span
    ><span class="visually-hidden">, ${span(e)}, ${cal(e.cal).name}</span>
  </button>`;
  };
  var phone = window.matchMedia("(width < 768px)");
  var small = () => phone.matches;
  phone.addEventListener("change", () => draw());
  function month() {
    const first = new Date(state.at.getFullYear(), state.at.getMonth(), 1);
    const start = weekStart(first);
    const list = visible();
    const cells = Array.from({ length: 42 }, (_, i) => addDays(start, i));
    return html3`<div class="cal-month" role="grid" aria-label="${monthName(state.at)}">
    <div class="cal-wd" role="row">${WD.map((w) => html3`<span role="columnheader">${w}</span>`)}</div>
    ${[0, 1, 2, 3, 4, 5].map(
      (w) => html3`<div class="cal-week" role="row">
          ${cells.slice(w * 7, w * 7 + 7).map((d) => {
        const evs = onDay(list, d);
        const more = evs.length - 3;
        return html3`<div
              class="cal-day ${d.getMonth() !== first.getMonth() ? "is-out" : ""} ${same(d, TODAY) ? "is-today" : ""} ${[5, 6].includes((d.getDay() + 6) % 7) ? "is-wkend" : ""}"
              role="gridcell"
              data-drop="${iso(d)}"
            >
              <button type="button" class="cal-dn" data-day="${iso(d)}">
                ${d.getDate() === 1 ? d.toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : d.getDate()}<span
                  class="visually-hidden"
                  >, ${long(d)}${evs.length ? `, ${plural(evs.length, "event")}` : ""}. Show the day</span
                >
              </button>
              ${small() ? html3`<span class="cal-dots" aria-hidden="true"
                      >${evs.slice(0, 4).map((e) => html3`<i class="lab-${cal(e.cal).c} ${e.all ? "is-all" : ""}"></i>`)}${evs.length > 4 ? html3`<b>+${evs.length - 4}</b>` : ""}</span
                    >` : html3`<div class="cal-evs">
                      ${evs.slice(0, more > 0 ? 2 : 3).map((e) => chip(e, d))}${more > 0 ? html3`<button type="button" class="cal-more" data-day="${iso(d)}">${more + 1} more<span class="visually-hidden"> on ${long(d)}</span></button>` : ""}
                    </div>`}
              <button type="button" class="cal-add" data-add="${iso(d)}" aria-label="Add an event on ${long(d)}">${icon("plus")}</button>
            </div>`;
      })}
        </div>`
    )}
  </div>`;
  }
  var H0 = 7;
  var H1 = 21;
  var ROW = 52;
  function columns(evs) {
    const placed = [];
    evs.forEach((e) => {
      const lanes = placed.filter((p) => p.e.start < e.end && e.start < p.e.end).map((p) => p.lane);
      let lane = 0;
      while (lanes.includes(lane)) lane++;
      placed.push({ e, lane });
    });
    return placed.map((p) => ({
      ...p,
      of: Math.max(1, ...placed.filter((q) => q.e.start < p.e.end && p.e.start < q.e.end).map((q) => q.lane + 1))
    }));
  }
  function timeGrid(days) {
    const list = visible();
    const hours = Array.from({ length: H1 - H0 }, (_, i) => H0 + i);
    const nowTop = ((NOW.getHours() - H0) * 60 + NOW.getMinutes()) * (ROW / 60);
    return html3`<div class="cal-tg" data-var-days="${days.length}">
    <div class="cal-tg-h">
      <span></span>${days.map(
      (d) => html3`<button type="button" class="cal-tg-d ${same(d, TODAY) ? "is-today" : ""}" data-day="${iso(d)}">
            <small>${WD[(d.getDay() + 6) % 7]}</small><b>${d.getDate()}</b><span class="visually-hidden">, ${long(d)}. Show the day</span>
          </button>`
    )}
    </div>
    <div class="cal-tg-all">
      <span>All day</span>${days.map(
      (d) => html3`<div data-drop="${iso(d)}">
            ${onDay(list, d).filter((e) => e.all).map((e) => chip(e, d))}
          </div>`
    )}
    </div>
    <div class="cal-tg-b">
      <ol class="cal-hours" aria-hidden="true">
        ${hours.map((h) => html3`<li>${pad(h)}:00</li>`)}
      </ol>
      ${days.map((d) => {
      const evs = columns(onDay(list, d).filter((e) => !e.all));
      return html3`<div class="cal-col ${same(d, TODAY) ? "is-today" : ""}" data-col="${iso(d)}" aria-label="${long(d)}">
          ${evs.map(({ e, lane, of }) => {
        const top = ((e.start.getHours() - H0) * 60 + e.start.getMinutes()) * (ROW / 60);
        const h = Math.max(22, (e.end - e.start) / 6e4 * (ROW / 60) - 2);
        return html3`<button
              type="button"
              class="cal-blk lab-${cal(e.cal).c} ${h < 30 ? "is-short" : ""}"
              data-ev="${e.id}"
              draggable="true"
              data-var-top="${top}px"
              data-var-h="${h}px"
              data-var-lane="${lane}"
              data-var-of="${of}"
            >
              <b>${e.title}</b><small>${span(e)}${e.where ? `, ${e.where}` : ""}</small>
            </button>`;
      })}
          ${same(d, TODAY) && NOW.getHours() >= H0 && NOW.getHours() < H1 ? html3`<span class="cal-now" data-var-top="${nowTop}px" aria-hidden="true"></span>` : ""}
        </div>`;
    })}
    </div>
  </div>`;
  }
  function agenda() {
    const start = day0(state.at);
    const list = visible();
    const days = Array.from({ length: 21 }, (_, i) => addDays(start, i)).filter((d) => onDay(list, d).length);
    return days.length ? html3`<ol class="cal-ag">
        ${days.map(
      (d) => html3`<li class="${same(d, TODAY) ? "is-today" : ""}">
              <h3>
                <b>${d.getDate()}</b
                ><span
                  >${d.toLocaleDateString("en-GB", { weekday: "long" })}<small
                    >${d.toLocaleDateString("en-GB", { month: "long", year: "numeric" })}</small
                  ></span
                >
              </h3>
              <ul>
                ${onDay(list, d).map(
        (e) => html3`<li>
                      <button type="button" class="cal-ag-ev lab-${cal(e.cal).c}" data-ev="${e.id}">
                        <span class="cal-ag-t">${e.all ? "All day" : `${time(e.start)} to ${time(e.end)}`}</span><i aria-hidden="true"></i
                        ><span class="cal-ag-n"><b>${e.title}</b>${e.where ? html3`<small>${icon("map-pin")}${e.where}</small>` : ""}</span
                        ><span class="avs">${e.who.slice(0, 3).map((id) => face(person(id), "av-xs"))}</span>
                      </button>
                    </li>`
      )}
              </ul>
            </li>`
    )}
      </ol>` : html3`<div class="empty cal-empty">
        <span class="empty-pic" data-scene="box"></span><b>Nothing in the next three weeks</b>
        <p>Try another calendar or clear the search.</p>
      </div>`;
  }
  function draw() {
    const v = state.view;
    $$2("#kViews [data-view]").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.view === v));
      b.classList.toggle("active", b.dataset.view === v);
    });
    const ws = weekStart(state.at);
    $2("#kTitle").textContent = v === "month" ? monthName(state.at) : v === "week" ? `${ws.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} to ${addDays(ws, 6).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}` : v === "day" ? long(state.at) : `From ${state.at.toLocaleDateString("en-GB", { day: "numeric", month: "long" })}`;
    const days = v === "week" ? Array.from({ length: 7 }, (_, i) => addDays(ws, i)) : [state.at];
    render($2("#kBody"), v === "month" ? month() : v === "agenda" ? agenda() : timeGrid(days));
    $2("#kBody").dataset.view = v;
    shapes.apply($2("#kBody"));
    if (v === "week" || v === "day") {
      const b = $2(".cal-tg-b");
      b.scrollTop = (8 - H0) * ROW;
    }
    state.mini = new Date(state.at.getFullYear(), state.at.getMonth(), 1);
    drawMini();
    drawCals();
    drawSoon();
  }
  function step(n) {
    const v = state.view;
    const d = state.at;
    state.at = v === "month" ? new Date(d.getFullYear(), d.getMonth() + n, 1) : addDays(d, n * (v === "week" ? 7 : v === "agenda" ? 21 : 1));
    draw();
  }
  function setView(v) {
    state.view = v;
    try {
      window.localStorage.setItem(KEY, v);
    } catch {
    }
    draw();
  }
  $2("#kViews").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (b) setView(b.dataset.view);
  });
  $2("#kToday").addEventListener("click", () => {
    state.at = day0(TODAY);
    draw();
  });
  $2("#kPrev").addEventListener("click", () => step(-1));
  $2("#kNext").addEventListener("click", () => step(1));
  $2("#kMiniPrev").addEventListener("click", () => {
    state.mini = new Date(state.mini.getFullYear(), state.mini.getMonth() - 1, 1);
    drawMini();
  });
  $2("#kMiniNext").addEventListener("click", () => {
    state.mini = new Date(state.mini.getFullYear(), state.mini.getMonth() + 1, 1);
    drawMini();
  });
  $2("#kMini").addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (!b) return;
    state.at = fromIso(b.dataset.go);
    draw();
    $2(`#kMini [data-go="${b.dataset.go}"]`)?.focus();
  });
  $2("#kCals").addEventListener("change", (e) => {
    const id = e.target.dataset.cal;
    if (e.target.checked) state.hidden.delete(id);
    else state.hidden.add(id);
    draw();
    $2(`#kc-${id}`).focus();
  });
  var typing;
  $2("#kQ").addEventListener("input", (e) => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      state.q = e.target.value.trim();
      draw();
    }, 150);
  });
  document.addEventListener("click", (e) => {
    const evb = e.target.closest("#cal [data-ev]");
    const dayb = e.target.closest("#cal [data-day]");
    const add = e.target.closest("#cal [data-add], [data-new-event]");
    if (evb) show(EVENTS.find((x) => x.id === evb.dataset.ev));
    else if (dayb) {
      state.at = fromIso(dayb.dataset.day);
      setView("day");
    } else if (add) edit(null, add.dataset.add ? fromIso(add.dataset.add, "09:00") : null);
  });
  $2("#kBody").addEventListener("dblclick", (e) => {
    const col = e.target.closest("[data-col]");
    if (!col || e.target.closest("[data-ev]")) return;
    const mins = Math.floor((e.clientY - col.getBoundingClientRect().top) / ROW * 4) * 15;
    const at = fromIso(col.dataset.col);
    at.setHours(H0, mins);
    edit(null, at);
  });
  var current = null;
  function show(e) {
    current = e;
    const c = cal(e.cal);
    $2("#kViewH").textContent = e.title;
    $2("#kViewBar").className = `cal-ev-bar lab-${c.c}`;
    const REP = { week: "Every week", "2week": "Every two weeks", month: "Every month" };
    const REM = { 10: "10 minutes before", 60: "1 hour before", 1440: "The day before" };
    render(
      $2("#kViewB"),
      html3`<ul class="contact-list cal-facts">
        <li>
          ${icon("calendar-days")}<span>${e.all && !same(e.start, e.end) ? `${long(e.start)} to ${long(e.end)}` : long(e.start)}</span>
        </li>
        <li>
          ${icon("clock")}<span
            >${e.all ? "All day" : `${time(e.start)} to ${time(e.end)} (${Math.round((e.end - e.start) / 6e4)} minutes)`}</span
          >
        </li>
        ${e.where ? html3`<li>${icon("map-pin")}<span>${e.where}</span></li>` : ""}
        ${e.repeat ? html3`<li>${icon("repeat")}<span>${REP[e.repeat]}</span></li>` : ""}
        ${e.remind ? html3`<li>${icon("bell")}<span>Reminder ${REM[e.remind].toLowerCase()}</span></li>` : ""}
        <li><span class="mail-dot lab-${c.c}" aria-hidden="true"></span><span>${c.name} calendar</span></li>
      </ul>
      ${e.note ? html3`<p class="cal-note">${e.note}</p>` : ""}
      ${e.who.length ? html3`<h3 class="side-h">${icon("users")} ${plural(e.who.length, "person", "people")}</h3>
              <ul class="ppl-list cal-who">
                ${e.who.map((id) => {
        const p = person(id);
        return html3`<li>
                    ${face(p, "av-sm", true)}<span class="mini-t"
                      ><b>${p === ME ? `${p.name} (you)` : p.name}</b><small>${["Going", "Going", "Maybe", "Going"][p.i % 4]}</small></span
                    >
                  </li>`;
      })}
              </ul>` : ""}`
    );
    Modal.getOrCreateInstance($2("#kView")).show();
  }
  $2("#kEdit").addEventListener("click", () => {
    if (!current) return;
    Modal.getOrCreateInstance($2("#kView")).hide();
    edit(current);
  });
  $2("#kCopy").addEventListener("click", () => {
    if (!current) return;
    const copy = { ...current, id: `e${++seq}`, title: `${current.title} (copy)`, who: current.who.slice() };
    EVENTS.push(copy);
    Modal.getOrCreateInstance($2("#kView")).hide();
    draw();
    toast(`Copied: ${copy.title}`, {
      undo: () => {
        EVENTS.splice(EVENTS.indexOf(copy), 1);
        draw();
      }
    });
  });
  $2("#kDel").addEventListener("click", () => {
    if (!current) return;
    const e = current;
    const i = EVENTS.indexOf(e);
    EVENTS.splice(i, 1);
    Modal.getOrCreateInstance($2("#kView")).hide();
    draw();
    toast(`Deleted: ${e.title}`, {
      undo: () => {
        EVENTS.splice(i, 0, e);
        draw();
      }
    });
  });
  render($2("#kfCal"), html3`${CALS.map((c) => html3`<option value="${c.id}">${c.name}</option>`)}`);
  render(
    $2("#kfPeople"),
    html3`${TEAM.filter((p) => !["invited", "suspended"].includes(p.status)).map((p) => html3`<option value="${p.name}"></option>`)}`
  );
  var editing = null;
  function edit(e, at = null) {
    editing = e;
    const start = e ? e.start : at || new Date(state.at.getFullYear(), state.at.getMonth(), state.at.getDate(), 9, 0);
    const end = e ? e.end : new Date(start.getTime() + 60 * 6e4);
    $2("#kFormH").textContent = e ? "Change event" : "New event";
    $2("#kSave").textContent = e ? "Save changes" : "Add event";
    $2("#kfTitle").value = e ? e.title : "";
    $2("#kfCal").value = e ? e.cal : "team";
    $2("#kfAll").checked = e ? e.all : false;
    $2("#kfDay").value = iso(start);
    $2("#kfEndDay").value = iso(end);
    $2("#kfFrom").value = `${pad(start.getHours())}:${pad(start.getMinutes())}`;
    $2("#kfTo").value = `${pad(end.getHours())}:${pad(end.getMinutes())}`;
    $2("#kfRepeat").value = e ? e.repeat : "";
    $2("#kfRemind").value = e ? e.remind : "10";
    $2("#kfWhere").value = e ? e.where : "";
    $2("#kfNote").value = e ? e.note : "";
    setTags($2("#kfWhoIn").closest("[data-tags]"), e ? e.who.map((id) => person(id).name) : [ME.name]);
    allDay();
    $2("#kFormF").classList.remove("was-validated");
    Modal.getOrCreateInstance($2("#kForm")).show();
  }
  function allDay() {
    const all = $2("#kfAll").checked;
    $2("#kfFrom").hidden = all;
    $2("#kfTo").hidden = all;
  }
  $2("#kfAll").addEventListener("change", allDay);
  $2("#kForm").addEventListener("shown.bs.modal", () => $2("#kfTitle").focus());
  $2("#kView").addEventListener("shown.bs.modal", () => shapes.apply($2("#kViewB")));
  function checkEnd() {
    const all = $2("#kfAll").checked;
    const s = fromIso($2("#kfDay").value || iso(TODAY), all ? "00:00" : $2("#kfFrom").value || "00:00");
    const en = fromIso($2("#kfEndDay").value || iso(TODAY), all ? "00:00" : $2("#kfTo").value || "00:00");
    $2("#kfEndDay").setCustomValidity(
      all ? en < s ? "The end needs to be after the start" : "" : en <= s ? "The end needs to be after the start" : ""
    );
    return [s, en];
  }
  ["#kfDay", "#kfEndDay", "#kfFrom", "#kfTo", "#kfAll"].forEach((id) => $2(id).addEventListener("input", checkEnd));
  $2("#kfDay").addEventListener("change", () => {
    if ($2("#kfEndDay").value < $2("#kfDay").value) $2("#kfEndDay").value = $2("#kfDay").value;
    checkEnd();
  });
  $2("#kFormF").addEventListener("submit", checkEnd, true);
  $2("#kFormF").addEventListener("ombri:valid", () => {
    const [start, end] = checkEnd();
    const who = $2("#kfWho").value.split(",").filter(Boolean).map((n) => TEAM.find((p) => p.name === n)?.id).filter(Boolean);
    const data = {
      title: $2("#kfTitle").value.trim(),
      cal: $2("#kfCal").value,
      all: $2("#kfAll").checked,
      start,
      end,
      where: $2("#kfWhere").value.trim(),
      note: $2("#kfNote").value.trim(),
      repeat: $2("#kfRepeat").value,
      remind: $2("#kfRemind").value,
      who
    };
    Modal.getOrCreateInstance($2("#kForm")).hide();
    if (editing) {
      const before = { ...editing };
      Object.assign(editing, data);
      const e = editing;
      draw();
      toast(`Saved: ${e.title}`, {
        undo: () => {
          Object.assign(e, before);
          draw();
        }
      });
    } else {
      const e = ev(data.title, data.cal, start, end, data);
      EVENTS.push(e);
      state.at = day0(start);
      draw();
      toast(`Added: ${e.title}, ${long(start)}`, {
        undo: () => {
          EVENTS.splice(EVENTS.indexOf(e), 1);
          draw();
        }
      });
    }
  });
  var dragged = null;
  var body = $2("#kBody");
  body.addEventListener("dragstart", (e) => {
    const b = e.target.closest("[data-ev]");
    if (!b) return;
    dragged = EVENTS.find((x) => x.id === b.dataset.ev);
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", dragged.title);
    b.classList.add("is-drag");
  });
  body.addEventListener("dragend", () => {
    dragged = null;
    $$2(".is-over", body).forEach((x) => x.classList.remove("is-over"));
  });
  body.addEventListener("dragover", (e) => {
    const t = e.target.closest("[data-drop], [data-col]");
    if (!t || !dragged) return;
    e.preventDefault();
    $$2(".is-over", body).forEach((x) => x !== t && x.classList.remove("is-over"));
    t.classList.add("is-over");
  });
  body.addEventListener("drop", (e) => {
    const t = e.target.closest("[data-drop], [data-col]");
    if (!t || !dragged) return;
    e.preventDefault();
    const ev2 = dragged;
    const before = { start: ev2.start, end: ev2.end, all: ev2.all };
    const len = ev2.end - ev2.start;
    if (t.dataset.col) {
      const mins = Math.max(0, Math.round((e.clientY - t.getBoundingClientRect().top) / ROW * 4) * 15);
      const s = fromIso(t.dataset.col);
      s.setHours(H0, mins);
      ev2.start = s;
      ev2.end = new Date(s.getTime() + (ev2.all ? 60 * 6e4 : len));
      ev2.all = false;
    } else {
      const d = fromIso(t.dataset.drop);
      const shift = Math.round((d - day0(ev2.start)) / 864e5);
      ev2.start = addDays(ev2.start, shift);
      ev2.end = addDays(ev2.end, shift);
    }
    draw();
    toast(`Moved: ${ev2.title} to ${long(ev2.start)}${ev2.all ? "" : `, ${time(ev2.start)}`}`, {
      undo: () => {
        Object.assign(ev2, before);
        draw();
      }
    });
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest('input, textarea, select, [contenteditable="true"]') || e.ctrlKey || e.metaKey || e.altKey || document.querySelector(".modal.show"))
      return;
    const k = e.key.toLowerCase();
    const views = { m: "month", w: "week", d: "day", l: "agenda" };
    if (views[k]) setView(views[k]);
    else if (k === "t") $2("#kToday").click();
    else if (k === "n") step(1);
    else if (k === "p") step(-1);
  });
  $2("#kExport").addEventListener("click", () => {
    const stamp = (d, all) => all ? iso(d).replace(/-/g, "") : `${iso(d).replace(/-/g, "")}T${pad(d.getHours())}${pad(d.getMinutes())}00`;
    const lines = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Ombri//Calendar//EN"];
    EVENTS.forEach((e) => {
      lines.push(
        "BEGIN:VEVENT",
        `UID:${e.id}@ombri.example`,
        `SUMMARY:${e.title}`,
        `DTSTART${e.all ? ";VALUE=DATE" : ""}:${stamp(e.start, e.all)}`,
        `DTEND${e.all ? ";VALUE=DATE" : ""}:${stamp(e.all ? addDays(e.end, 1) : e.end, e.all)}`
      );
      if (e.where) lines.push(`LOCATION:${e.where}`);
      lines.push("END:VEVENT");
    });
    lines.push("END:VCALENDAR");
    download("northwind-calendar.ics", lines.join("\r\n"), "text/calendar;charset=utf-8");
    toast(`${plural(EVENTS.length, "event")} saved as northwind-calendar.ics`);
  });
  draw();
})();
