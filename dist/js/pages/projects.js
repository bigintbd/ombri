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
    const day2 = DAYS[Math.min(DAYS.length - 1, Math.floor(Math.pow(r(), 0.55) * DAYS.length))];
    const date = new Date(day2.getFullYear(), day2.getMonth(), day2.getDate(), 8 + Math.floor(r() * 13), Math.floor(r() * 60));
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
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;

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

  // src/js/apps/work.js
  var { dom: dom3 } = window.Ombri;
  var { html: html3, icon } = dom3;
  var day = (n) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n);
  var STATUS = [
    ["todo", "To do"],
    ["doing", "In progress"],
    ["review", "In review"],
    ["done", "Done"]
  ];
  var STATUS_NAME = Object.fromEntries(STATUS);
  var PRI = [
    ["urgent", "Urgent"],
    ["high", "High"],
    ["medium", "Medium"],
    ["low", "Low"]
  ];
  var PRI_NAME = Object.fromEntries(PRI);
  var HEALTH = ["On track", "At risk", "Off track", "On hold", "Done"];
  var HEALTH_TONE = { "On track": "positive", "At risk": "caution", "Off track": "critical", "On hold": "neutral", Done: "accent" };
  var RAW3 = [
    [
      "Spring catalogue",
      "Shoot, write and lay out the 48-page spring catalogue and its web pages",
      "Marketing",
      "u12",
      ["u4", "u2", "u11"],
      "On track",
      -48,
      34,
      18e3,
      9400,
      "tone-1"
    ],
    [
      "New checkout",
      "One-page checkout with saved cards, Apple Pay and address search",
      "Website",
      "u11",
      ["u3", "u5", "u4"],
      "At risk",
      -62,
      12,
      42e3,
      33800,
      "tone-2"
    ],
    [
      "Rotterdam warehouse move",
      "Move stock and packing from the old unit to the new Rotterdam site",
      "Operations",
      "u3",
      ["u7", "u8", "u2"],
      "On track",
      -30,
      41,
      65e3,
      21900,
      "tone-3"
    ],
    [
      "Loyalty programme",
      "Points for every order, three tiers and a birthday gift",
      "Growth",
      "u2",
      ["u12", "u11", "u9"],
      "Off track",
      -75,
      -4,
      24e3,
      25600,
      "tone-4"
    ],
    [
      "Returns portal",
      "Customers start a return themselves, print a label and track the refund",
      "Website",
      "u5",
      ["u6", "u10", "u11"],
      "On track",
      -21,
      27,
      15e3,
      4200,
      "tone-5"
    ],
    [
      "Wholesale price list",
      "A trade price list and order form for shops that stock Northwind",
      "Sales",
      "u1",
      ["u9", "u13", "u3"],
      "On hold",
      -40,
      60,
      6e3,
      1800,
      "tone-1"
    ],
    [
      "Product photo refresh",
      "New photos for the 120 best sellers, on the same set and light",
      "Marketing",
      "u4",
      ["u12", "u2"],
      "On track",
      -14,
      20,
      12e3,
      3100,
      "tone-2"
    ],
    [
      "Help centre rewrite",
      "Rewrite the 40 most-read help answers in plain words",
      "Support",
      "u6",
      ["u5", "u10", "u14"],
      "At risk",
      -35,
      6,
      5e3,
      4100,
      "tone-3"
    ],
    [
      "Autumn sale",
      "The September sale: prices, emails, banners and stock",
      "Marketing",
      "u12",
      ["u2", "u4", "u9"],
      "Done",
      -120,
      -70,
      9e3,
      8600,
      "tone-4"
    ],
    [
      "Stock count app",
      "A phone app the warehouse uses to count stock by scanning shelves",
      "Operations",
      "u7",
      ["u8", "u11"],
      "On track",
      -10,
      55,
      2e4,
      2600,
      "tone-5"
    ]
  ];
  var MILES = [
    [
      ["Shot list agreed", -40, 1],
      ["Photo shoot", -18, 1],
      ["Copy and layout", 14, 0],
      ["To the printer", 34, 0]
    ],
    [
      ["Designs approved", -50, 1],
      ["Payments wired up", -9, 1],
      ["Testing with 5% of visitors", 5, 0],
      ["Everyone on the new checkout", 12, 0]
    ],
    [
      ["Lease signed", -28, 1],
      ["Racking fitted", 8, 0],
      ["Stock moved", 30, 0],
      ["Old unit handed back", 41, 0]
    ],
    [
      ["Tiers decided", -60, 1],
      ["Points engine", -20, 1],
      ["Emails and pages", -4, 0],
      ["Launch", 10, 0]
    ],
    [
      ["Flow designed", -15, 1],
      ["Label printing", 9, 0],
      ["Refund tracking", 21, 0],
      ["Live", 27, 0]
    ],
    [
      ["Prices agreed", -30, 1],
      ["Order form", 30, 0],
      ["First ten shops", 60, 0]
    ],
    [
      ["Set built", -10, 1],
      ["First 60 shot", 6, 0],
      ["All 120 live", 20, 0]
    ],
    [
      ["Top 40 picked", -30, 1],
      ["First 20 rewritten", -2, 0],
      ["All 40 live", 6, 0]
    ],
    [
      ["Prices set", -110, 1],
      ["Emails sent", -95, 1],
      ["Sale ended", -70, 1]
    ],
    [
      ["Screens designed", -5, 1],
      ["Scanning works", 25, 0],
      ["Warehouse trial", 55, 0]
    ]
  ];
  var PROJECTS = RAW3.map(([name, about, kind, lead, team, status, s, d, budget, spent, tone2], i) => ({
    id: `p${i + 1}`,
    name,
    about,
    kind,
    lead,
    team: [lead, ...team.filter((x) => x !== lead)],
    status,
    start: day(s),
    due: day(d),
    budget,
    spent,
    tone: tone2,
    i,
    milestones: MILES[i].map(([n, o, done]) => ({ name: n, due: day(o), done: !!done }))
  }));
  var T = [
    [0, "Write the cover story", "doing", "high", 3, 6],
    [0, "Pick the 60 hero products", "done", "medium", -20, 4],
    [0, "Book the printer", "todo", "medium", 12, 1],
    [0, "Lay out pages 1 to 24", "doing", "high", 8, 16],
    [0, "Lay out pages 25 to 48", "todo", "medium", 16, 16],
    [0, "Proofread every price", "todo", "urgent", 20, 5],
    [0, "Web pages for each spread", "todo", "low", 28, 12],
    [0, "Retouch the shoot", "review", "medium", 1, 10],
    [1, "Address search on the delivery step", "review", "high", 0, 8],
    [1, "Saved cards for signed-in customers", "doing", "urgent", 2, 14],
    [1, "Apple Pay and Google Pay buttons", "done", "high", -6, 10],
    [1, "Error messages in plain words", "doing", "medium", 4, 4],
    [1, "Load test at sale-day traffic", "todo", "urgent", 6, 6],
    [1, "Turn on for 5% of visitors", "todo", "high", 5, 2],
    [1, "Fix the coupon field on phones", "todo", "high", -2, 3],
    [1, "Track drop-off at each step", "review", "medium", 3, 5],
    [2, "Order the new racking", "done", "high", -20, 2],
    [2, "Plan the move weekend", "doing", "high", 6, 6],
    [2, "Label every shelf", "todo", "medium", 14, 8],
    [2, "Move slow stock first", "todo", "medium", 20, 20],
    [2, "Set up the packing benches", "todo", "low", 26, 10],
    [2, "Courier collections from the new site", "doing", "medium", 9, 3],
    [3, "Points shown in the basket", "doing", "urgent", -3, 6],
    [3, "Tier emails", "review", "high", -1, 5],
    [3, "Birthday gift rules", "todo", "medium", 4, 3],
    [3, "Points page in the account", "doing", "high", -4, 8],
    [3, "Terms of the programme", "todo", "high", 2, 4],
    [3, "Points engine", "done", "urgent", -20, 30],
    [4, "Return reasons list", "done", "medium", -10, 2],
    [4, "Label printing with the courier", "doing", "high", 9, 12],
    [4, "Refund tracking page", "todo", "medium", 18, 8],
    [4, "Emails at each step", "todo", "low", 22, 6],
    [4, "Exchange for another size", "todo", "medium", 24, 10],
    [5, "Draft trade prices", "done", "medium", -25, 4],
    [5, "Order form for shops", "todo", "low", 30, 12],
    [5, "Minimum order rules", "todo", "low", 34, 2],
    [6, "Build the photo set", "done", "high", -10, 6],
    [6, "Shoot kitchen and bath", "doing", "high", 3, 12],
    [6, "Shoot home and lighting", "todo", "medium", 10, 12],
    [6, "Upload and replace old photos", "todo", "medium", 18, 6],
    [7, "Rewrite returns answers", "review", "high", -2, 5],
    [7, "Rewrite delivery answers", "doing", "urgent", 1, 5],
    [7, "Rewrite payment answers", "todo", "high", 4, 4],
    [7, "Search terms for each answer", "todo", "medium", 6, 3],
    [8, "Sale prices in the shop", "done", "high", -100, 3],
    [8, "Banner and email artwork", "done", "medium", -96, 6],
    [8, "Sale results write-up", "done", "low", -60, 2],
    [9, "Scanning screen", "doing", "high", 7, 10],
    [9, "Count by shelf", "todo", "medium", 18, 12],
    [9, "Sync counts to the stock list", "todo", "high", 30, 14],
    [9, "Trial with two pickers", "todo", "low", 50, 4]
  ];
  var SUBS = [
    ["Draft", "Check with the team", "Final version"],
    ["Brief written", "Done on a phone", "Done on a laptop", "Checked by someone else"],
    ["Agree the plan", "Book the time"]
  ];
  var LABEL_OF = {
    Marketing: ["Copy", "Design", "Photos"],
    Website: ["Build", "Design"],
    Operations: ["Ops"],
    Growth: ["Build", "Copy", "Legal"],
    Sales: ["Copy"],
    Support: ["Copy"]
  };
  var TASKS = T.map(([pi, title, status, pri, due2, est], n) => {
    const p = PROJECTS[pi];
    const subs = SUBS[n % 3].map((t, k) => ({ t, done: status === "done" || status !== "todo" && k < SUBS[n % 3].length - 1 - n % 2 }));
    return {
      id: `T-${140 + n}`,
      title,
      project: p.id,
      who: p.team[n % p.team.length],
      status,
      pri,
      due: day(due2),
      est,
      logged: status === "done" ? est : status === "todo" ? 0 : Math.round(est * (0.3 + n % 5 * 0.12)),
      subs,
      labels: [LABEL_OF[p.kind][n % LABEL_OF[p.kind].length]],
      comments: n * 7 % 5,
      files: n * 3 % 4
    };
  });
  var tasksOf = (p) => TASKS.filter((t) => t.project === p.id);
  var progress = (p) => {
    const ts = tasksOf(p);
    if (p.status === "Done") return 100;
    return ts.length ? Math.round(ts.filter((t) => t.status === "done").length / ts.length * 100) : 0;
  };
  var isLate = (t) => t.status !== "done" && t.due < TODAY;
  var daysLeft = (d) => Math.round((d - TODAY) / 864e5);
  var pill = (tone2, text, dot = true) => html3`<span class="badge ${dot ? "badge-dot " : ""}rounded-pill badge-soft-${tone2}">${text}</span>`;
  var healthTag = (s) => pill(HEALTH_TONE[s], s);
  var PRI_COLOR = { urgent: "--bad", high: "--warn", medium: "--info", low: "--ch-5" };
  var faces = (ids, face2, max = 4) => html3`<span class="avs"
    >${ids.slice(0, max).map((id) => face2(person(id), "av-xs"))}${ids.length > max ? html3`<span class="av av-xs av-more" aria-hidden="true">+${ids.length - max}</span>` : ""}</span
  >`;

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/projects.js
  var { dom: dom4, table, toast, stats, viz: V, initTips } = window.Ombri;
  var { $: $2, $$: $$2, html: html4, render, icon: icon2, fmt } = dom4;
  var { Modal } = window.bootstrap;
  var KINDS = [...new Set(PROJECTS.map((p) => p.kind))].sort();
  var state = { health: "All", q: "", kind: "", sort: "due", mine: false, view: localStorage.getItem("ombri.projects.view") || "cards" };
  function drawStats() {
    const live = PROJECTS.filter((p) => p.status !== "Done");
    const open = TASKS.filter((t) => t.status !== "done");
    const budget = live.reduce((s, p) => s + p.budget, 0);
    const spent = live.reduce((s, p) => s + p.spent, 0);
    stats($2("#pjStats"), [
      {
        label: "Active projects",
        value: String(live.filter((p) => p.status !== "On hold").length),
        change: "+2",
        icon: "folder-kanban",
        spark: [5, 5, 6, 6, 7, 7, 7, 8, 8, 8],
        note: `${live.filter((p) => p.status === "At risk" || p.status === "Off track").length} need attention`
      },
      {
        label: "Due in 30 days",
        value: String(live.filter((p) => daysLeft(p.due) >= 0 && daysLeft(p.due) <= 30).length),
        icon: "calendar-clock",
        spark: [2, 3, 3, 2, 4, 3, 4, 5, 4, 5],
        sparkType: "bar",
        note: `${live.filter((p) => daysLeft(p.due) < 0).length} past their date`
      },
      {
        label: "Open tasks",
        value: fmt(open.length),
        change: "\u22126",
        icon: "list-checks",
        spark: [48, 46, 47, 44, 43, 41, 40, 39, 38, 37],
        note: `${open.filter(isLate).length} late`
      },
      {
        label: "Budget used",
        value: `${Math.round(spent / budget * 100)}%`,
        icon: "wallet",
        spark: [22, 26, 30, 33, 37, 40, 44, 47, 50, 52],
        note: `${money(spent, 0)} of ${money(budget, 0)}`
      }
    ]);
  }
  var SORTS = {
    due: (a, b) => (a.status === "Done") - (b.status === "Done") || a.due - b.due,
    progress: (a, b) => progress(a) - progress(b),
    budget: (a, b) => b.spent / b.budget - a.spent / a.budget,
    name: (a, b) => a.name.localeCompare(b.name)
  };
  function base(p) {
    const q = fold(state.q.trim());
    if (q && !fold([p.name, p.kind, person(p.lead).name, p.about].join(" ")).includes(q)) return false;
    if (state.kind && p.kind !== state.kind) return false;
    if (state.mine && !p.team.includes(ME.id)) return false;
    return true;
  }
  KINDS.forEach((k) => $2("#pjKind").append(new Option(k, k)));
  function drawChips() {
    const seen = PROJECTS.filter(base);
    const count = (h) => h === "All" ? seen.length : seen.filter((p) => p.status === h).length;
    render(
      $2("#pjChips"),
      html4`${["All", ...HEALTH].map(
        (h) => html4`<button type="button" class="app-chip" data-health="${h}" aria-pressed="${String(state.health === h)}">
          ${h}<small>${count(h)}</small>
        </button>`
      )}`
    );
  }
  var barClass = (p) => ({ "At risk": "is-risk", "Off track": "is-off", Done: "is-done" })[p.status] || "";
  var bar = (p) => {
    const pc = progress(p);
    return html4`<span class="bar-p ${barClass(p)}" role="img" aria-label="${pc}% done"
    ><span><i data-var-w="${pc}%"></i></span><b>${pc}%</b></span
  >`;
  };
  function dueLine(p) {
    if (p.status === "Done") return `Finished ${when(p.due)}`;
    const n = daysLeft(p.due);
    if (n < 0) return `${plural(-n, "day")} past ${when(p.due)}`;
    return n === 0 ? "Due today" : `Due ${when(p.due)} \xB7 ${plural(n, "day")} left`;
  }
  var menu = (p) => html4`<div class="dropdown">
    <button
      type="button"
      class="btn btn-light btn-icon btn-sm"
      data-bs-toggle="dropdown"
      aria-expanded="false"
      aria-label="${p.name}: more"
    >
      ${icon2("ellipsis")}
    </button>
    <ul class="dropdown-menu dropdown-menu-end">
      <li><a class="dropdown-item" href="project.html?id=${p.id}">${icon2("eye")}Open</a></li>
      ${p.status === "Done" ? "" : html4`<li>
                <button class="dropdown-item" type="button" data-act="hold" data-id="${p.id}">
                  ${p.status === "On hold" ? html4`${icon2("play")}Start again` : html4`${icon2("pause")}Put on hold`}
                </button>
              </li>
              <li>
                <button class="dropdown-item" type="button" data-act="done" data-id="${p.id}">${icon2("circle-check")}Mark as done</button>
              </li>`}
      <li><hr class="dropdown-divider" /></li>
      <li><button class="dropdown-item danger" type="button" data-act="delete" data-id="${p.id}">${icon2("trash-2")}Delete</button></li>
    </ul>
  </div>`;
  var card = (p) => {
    const ts = tasksOf(p);
    const open = ts.filter((t) => t.status !== "done").length;
    return html4`<li class="rcard">
    <div class="rcard-top">
      <span class="pj-mark ${p.tone}" data-shape="cookie" aria-hidden="true">${icon2("folder-kanban")}</span>
      <span class="badge rounded-pill badge-soft-neutral">${p.kind}</span>
      ${menu(p)}
    </div>
    <h3 class="rcard-t"><a href="project.html?id=${p.id}">${p.name}</a></h3>
    <p class="pj-about" dir="auto">${p.about}</p>
    ${bar(p)}
    <dl class="rcard-figs">
      <div>
        <dt>Tasks</dt>
        <dd>${open ? `${open} open` : "All done"}</dd>
      </div>
      <div>
        <dt>Budget</dt>
        <dd>${Math.round(p.spent / p.budget * 100)}% used</dd>
      </div>
    </dl>
    <div class="rcard-foot">
      ${faces(p.team, face)}
      <span class="visually-hidden">Team: ${p.team.map((id) => person(id).name).join(", ")}</span>
      ${healthTag(p.status)}
    </div>
    <p class="pj-due ${p.status !== "Done" && daysLeft(p.due) < 0 ? "is-late" : ""}">${icon2("calendar")}${dueLine(p)}</p>
  </li>`;
  };
  var grid = table($2("#pjTable"), {
    label: "Projects",
    rows: [],
    pageSizes: [10, 20],
    columnsMenu: true,
    export: { file: "northwind-projects", title: "Northwind projects" },
    columns: [
      {
        key: "name",
        label: "Project",
        sort: true,
        toggle: false,
        cell: (p) => html4`<span class="rec"
          ><span class="pj-mark pj-mark-sm ${p.tone}" data-shape="cookie" aria-hidden="true">${icon2("folder-kanban")}</span
          ><span><a href="project.html?id=${p.id}">${p.name}</a><small>${p.kind}</small></span></span
        >`,
        csv: (p) => p.name
      },
      {
        key: "lead",
        label: "Lead",
        sort: true,
        hide: "md",
        sortValue: (p) => person(p.lead).name,
        cell: (p) => html4`<span class="dt-who">${face(person(p.lead), "av-xs")}<span>${person(p.lead).name}</span></span>`,
        csv: (p) => person(p.lead).name
      },
      { key: "progress", label: "Done", sort: true, sortValue: progress, cell: bar, csv: (p) => progress(p) },
      {
        key: "due",
        label: "Due",
        sort: true,
        sortValue: (p) => p.due.getTime(),
        cell: (p) => html4`<span class="${p.status !== "Done" && daysLeft(p.due) < 0 ? "pj-late" : ""}">${when(p.due)}</span>`,
        csv: (p) => p.due.toISOString().slice(0, 10)
      },
      {
        key: "budget",
        label: "Budget",
        sort: true,
        align: "end",
        hide: "sm",
        sortValue: (p) => p.spent / p.budget,
        cell: (p) => html4`<span class="num">${money(p.spent, 0)}</span><small class="pj-of"> of ${money(p.budget, 0)}</small>`,
        csv: (p) => p.spent
      },
      { key: "status", label: "Health", sort: true, cell: (p) => healthTag(p.status), csv: (p) => p.status }
    ],
    actions: () => [
      { id: "open", label: "Open", icon: "eye" },
      { id: "done", label: "Mark as done", icon: "circle-check" },
      { id: "delete", label: "Delete", icon: "trash-2", danger: true }
    ],
    onAction: (id, p) => id === "open" ? window.location.href = `project.html?id=${p.id}` : act(id, p),
    empty: { title: "No projects match", text: "Try another name, health or kind." }
  });
  function paint() {
    const list = PROJECTS.filter((p) => base(p) && (state.health === "All" || p.status === state.health)).sort(SORTS[state.sort]);
    drawChips();
    drawStats();
    $2("#pjCount").textContent = plural(list.length, "project");
    const cards = state.view === "cards";
    $2("#pjCards").hidden = !cards || !list.length;
    $2("#pjTable").hidden = cards;
    $2("#pjNone").hidden = !cards || list.length > 0;
    if (cards) {
      render($2("#pjCards"), html4`${list.map(card)}`);
      initTips($2("#pjCards"));
    } else grid.setRows(list);
    $$2(".view-sw [data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
  }
  function act(what, p) {
    const before = { status: p.status };
    if (what === "delete") {
      const at = PROJECTS.indexOf(p);
      PROJECTS.splice(at, 1);
      paint();
      toast(`${p.name} deleted`, {
        undo: () => {
          PROJECTS.splice(at, 0, p);
          paint();
        }
      });
      return;
    }
    p.status = what === "done" ? "Done" : p.status === "On hold" ? "On track" : "On hold";
    paint();
    toast(what === "done" ? `${p.name} marked as done` : p.status === "On hold" ? `${p.name} is on hold` : `${p.name} started again`, {
      undo: () => {
        p.status = before.status;
        paint();
      }
    });
  }
  $2("#pjCards").addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    if (b)
      act(
        b.dataset.act,
        PROJECTS.find((p) => p.id === b.dataset.id)
      );
  });
  $2("#pjChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-health]");
    if (!b) return;
    state.health = b.dataset.health;
    paint();
    $2(`#pjChips [data-health="${CSS.escape(state.health)}"]`).focus();
  });
  var timer = 0;
  $2("#pjQ").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = e.target.value;
      paint();
    }, 120);
  });
  $2("#pjKind").addEventListener("change", (e) => {
    state.kind = e.target.value;
    paint();
  });
  $2("#pjSort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    paint();
  });
  $2("#pjMine").addEventListener("change", (e) => {
    state.mine = e.target.checked;
    paint();
  });
  $$2(".view-sw [data-view]").forEach(
    (b) => b.addEventListener("click", () => {
      state.view = b.dataset.view;
      localStorage.setItem("ombri.projects.view", state.view);
      paint();
    })
  );
  KINDS.forEach((k) => $2("#pjNewKind").append(new Option(k, k)));
  TEAM.filter((m) => m.status !== "invited" && m.status !== "suspended").forEach((m) => $2("#pjNewLead").append(new Option(m.name, m.id)));
  $2("#pjNewLead").value = ME.id;
  var iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  var due = $2("#pjNewDue");
  due.min = iso(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 1));
  due.value = iso(new Date(TODAY.getFullYear(), TODAY.getMonth() + 2, TODAY.getDate()));
  $2("#pjNewForm").addEventListener("ombri:valid", () => {
    const [y, m, d] = due.value.split("-").map(Number);
    const lead = $2("#pjNewLead").value;
    const p = {
      id: `p${PROJECTS.length + 100}`,
      name: $2("#pjNewName").value.trim(),
      about: $2("#pjNewAbout").value.trim() || "A new project",
      kind: $2("#pjNewKind").value,
      lead,
      team: [lead],
      status: "On track",
      start: TODAY,
      due: new Date(y, m - 1, d),
      budget: Number($2("#pjNewBudget").value) || 0,
      spent: 0,
      tone: `tone-${PROJECTS.length % 5 + 1}`,
      i: PROJECTS.length,
      milestones: []
    };
    PROJECTS.unshift(p);
    Modal.getInstance($2("#pjNew")).hide();
    $2("#pjNewForm").reset();
    $2("#pjNewForm").classList.remove("was-validated");
    $2("#pjNewLead").value = ME.id;
    state.health = "All";
    paint();
    toast(`${p.name} created`, {
      undo: () => {
        PROJECTS.splice(PROJECTS.indexOf(p), 1);
        paint();
      }
    });
  });
  var ahead = PROJECTS.flatMap(
    (p) => p.milestones.filter((m) => !m.done && daysLeft(m.due) >= -3 && daysLeft(m.due) <= 30).map((m) => ({ ...m, p }))
  ).sort((a, b) => a.due - b.due).slice(0, 7);
  render(
    $2("#pjMiles"),
    html4`${ahead.map((m) => {
      const n = daysLeft(m.due);
      return html4`<li>
      <span class="pj-date ${n < 0 ? "is-late" : n <= 7 ? "is-soon" : ""}"
        ><b>${m.due.getDate()}</b><small>${when(m.due).split(" ")[0]}</small></span
      >
      <span class="rec"
        ><span
          ><b>${m.name}</b><small><a href="project.html?id=${m.p.id}">${m.p.name}</a></small></span
        ></span
      >
      <span class="dated-when">${n < 0 ? `${plural(-n, "day")} late` : n === 0 ? "Today" : `In ${plural(n, "day")}`}</span>
    </li>`;
    })}`
  );
  var people = TEAM.filter((m) => TASKS.some((t) => t.who === m.id && t.status !== "done")).map((m) => ({ m, ts: TASKS.filter((t) => t.who === m.id && t.status !== "done") })).sort((a, b) => b.ts.length - a.ts.length).slice(0, 8);
  V.hbar($2("#pjLoad"), {
    label: "Open tasks per person, by priority",
    labels: people.map((x) => x.m.name),
    stacked: true,
    legend: $2("#pjLoadL"),
    series: PRI.map(([id, name]) => ({ name, values: people.map((x) => x.ts.filter((t) => t.pri === id).length), color: PRI_COLOR[id] }))
  });
  paint();
})();
