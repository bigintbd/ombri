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
  var project = (id) => PROJECTS.find((p) => p.id === id);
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
  var TASKS = T.map(([pi, title, status, pri, due, est], n) => {
    const p = PROJECTS[pi];
    const subs = SUBS[n % 3].map((t, k) => ({ t, done: status === "done" || status !== "todo" && k < SUBS[n % 3].length - 1 - n % 2 }));
    return {
      id: `T-${140 + n}`,
      title,
      project: p.id,
      who: p.team[n % p.team.length],
      status,
      pri,
      due: day(due),
      est,
      logged: status === "done" ? est : status === "todo" ? 0 : Math.round(est * (0.3 + n % 5 * 0.12)),
      subs,
      labels: [LABEL_OF[p.kind][n % LABEL_OF[p.kind].length]],
      comments: n * 7 % 5,
      files: n * 3 % 4
    };
  });
  var isLate = (t) => t.status !== "done" && t.due < TODAY;
  var daysLeft = (d) => Math.round((d - TODAY) / 864e5);
  var priTag = (p) => html3`<span class="pri pri-${p}">${icon("flag")}${PRI_NAME[p]}</span>`;
  function dueText(t) {
    if (t.status === "done") return "Done";
    const n = daysLeft(t.due);
    if (n < 0) return `${plural(-n, "day")} late`;
    if (n === 0) return "Due today";
    if (n === 1) return "Due tomorrow";
    if (n < 7) return `Due in ${n} days`;
    return `Due ${when(t.due)}`;
  }

  // src/js/apps/taskpanel.js
  var { dom: dom4, toast } = window.Ombri;
  var { $, html: html4, render, icon: icon2 } = dom4;
  var { Offcanvas } = window.bootstrap;
  var iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function taskPanel({ onChange = () => {
  }, onDelete = () => {
  } } = {}) {
    const el = html4`<aside class="offcanvas offcanvas-end tp" id="taskPanel" tabindex="-1" aria-labelledby="tpH">
    <div class="offcanvas-header">
      <h2 class="offcanvas-title" id="tpH">Task</h2>
      <button type="button" class="btn btn-light btn-icon btn-sm ms-auto" id="tpDel" aria-label="Delete task" data-tip="Delete task">
        ${icon2("trash-2")}
      </button>
      <button type="button" class="btn-close" data-bs-dismiss="offcanvas" aria-label="Close"></button>
    </div>
    <div class="offcanvas-body">
      <p class="tp-proj" id="tpProj"></p>
      <label class="visually-hidden" for="tpTitle">Title</label>
      <textarea class="form-control tp-title" id="tpTitle" rows="1" data-autosize maxlength="120"></textarea>
      <div class="tp-grid">
        <label for="tpStatus">Status</label
        ><select class="form-select form-select-sm" id="tpStatus">
          ${STATUS.map(([id, n]) => html4`<option value="${id}">${n}</option>`)}
        </select>
        <label for="tpWho">Person</label
        ><select class="form-select form-select-sm" id="tpWho"></select>
        <label for="tpPri">Priority</label
        ><select class="form-select form-select-sm" id="tpPri">
          ${PRI.map(([id, n]) => html4`<option value="${id}">${n}</option>`)}
        </select>
        <label for="tpDue">Due</label><input type="date" class="form-control form-control-sm" id="tpDue" /> <span>Time</span
        ><span class="tp-time" id="tpTime"></span>
      </div>
      <h3 class="tp-h">${icon2("list-checks")}Checklist <small id="tpSubN"></small></h3>
      <ul class="tp-subs" id="tpSubs"></ul>
      <form class="tp-add" id="tpSubForm">
        <label class="visually-hidden" for="tpSubNew">New checklist item</label>
        <input type="text" class="form-control form-control-sm" id="tpSubNew" placeholder="Add an item" maxlength="80" autocomplete="off" />
        <button type="submit" class="btn btn-light btn-icon btn-sm" aria-label="Add item">${icon2("plus")}</button>
      </form>
      <h3 class="tp-h">${icon2("message-square")}Comments</h3>
      <ol class="tp-comments" id="tpComments"></ol>
      <form class="tp-add" id="tpComForm">
        <label class="visually-hidden" for="tpComNew">Write a comment</label>
        <textarea
          class="form-control form-control-sm"
          id="tpComNew"
          rows="1"
          data-autosize
          placeholder="Write a comment"
          maxlength="400"
        ></textarea>
        <button type="submit" class="btn btn-accent btn-icon btn-sm" aria-label="Post comment">${icon2("send")}</button>
      </form>
    </div>
  </aside>`.firstElementChild;
    document.body.append(el);
    window.Ombri.enhance(el);
    const sheet = Offcanvas.getOrCreateInstance(el);
    let t = null;
    const notes = /* @__PURE__ */ new Map();
    const field = (id) => $(`#${id}`, el);
    const commit = (what) => {
      onChange(t, what);
      paintTime();
    };
    function paintTime() {
      field("tpTime").textContent = `${t.logged} of ${t.est} h logged \xB7 ${dueText(t)}`;
      field("tpTime").classList.toggle("is-late", isLate(t));
    }
    function paintSubs() {
      const done = t.subs.filter((s) => s.done).length;
      field("tpSubN").textContent = t.subs.length ? `${done} of ${t.subs.length}` : "";
      render(
        field("tpSubs"),
        html4`${t.subs.map(
          (s, k) => html4`<li>
            <div class="form-check">
              <input class="form-check-input" type="checkbox" id="tpSub${k}" data-sub="${k}" ${s.done ? "checked" : ""} /><label
                class="form-check-label"
                for="tpSub${k}"
                >${s.t}</label
              >
            </div>
            <button type="button" class="btn btn-light btn-icon btn-sm" data-sub-x="${k}" aria-label="Remove ${s.t}">${icon2("x")}</button>
          </li>`
        )}`
      );
    }
    function paintComments() {
      const list = notes.get(t.id) || [];
      const sample = t.comments ? [{ by: project(t.project).lead, text: "Can we keep this to the date? The next step waits on it.", at: "Yesterday" }] : [];
      const all = [...sample, ...list];
      render(
        field("tpComments"),
        all.length ? html4`${all.map(
          (c) => html4`<li>
                ${face(person(c.by), "av-xs")}
                <div>
                  <b>${person(c.by).name}</b><small>${c.at}</small>
                  <p>${c.text}</p>
                </div>
              </li>`
        )}` : html4`<li class="tp-none">No comments yet</li>`
      );
    }
    function open(task, opener) {
      t = task;
      const p = project(t.project);
      render(field("tpProj"), html4`${icon2("folder-kanban")}<a href="project.html?id=${p.id}">${p.name}</a><span>${t.id}</span>`);
      field("tpTitle").value = t.title;
      field("tpTitle").dispatchEvent(new Event("input"));
      field("tpStatus").value = t.status;
      render(
        field("tpWho"),
        html4`${(p.team.includes(t.who) ? p.team : [...p.team, t.who]).map((id) => html4`<option value="${id}">${person(id).name}</option>`)}`
      );
      field("tpWho").value = t.who;
      field("tpPri").value = t.pri;
      field("tpDue").value = iso(t.due);
      paintTime();
      paintSubs();
      paintComments();
      if (opener) el.addEventListener("hidden.bs.offcanvas", () => opener.isConnected && opener.focus(), { once: true });
      sheet.show();
    }
    field("tpTitle").addEventListener("change", (e) => {
      const v = e.target.value.trim();
      if (!v) {
        e.target.value = t.title;
        return;
      }
      t.title = v;
      commit("title");
    });
    field("tpStatus").addEventListener("change", (e) => {
      t.status = e.target.value;
      if (t.status === "done") t.subs.forEach((s) => s.done = true);
      paintSubs();
      commit("status");
    });
    field("tpWho").addEventListener("change", (e) => {
      t.who = e.target.value;
      commit("who");
    });
    field("tpPri").addEventListener("change", (e) => {
      t.pri = e.target.value;
      commit("pri");
    });
    field("tpDue").addEventListener("change", (e) => {
      if (!e.target.value) {
        e.target.value = iso(t.due);
        return;
      }
      const [y, m, d] = e.target.value.split("-").map(Number);
      t.due = new Date(y, m - 1, d);
      commit("due");
    });
    field("tpSubs").addEventListener("change", (e) => {
      const k = e.target.dataset.sub;
      if (k === void 0) return;
      t.subs[k].done = e.target.checked;
      paintSubs();
      field(`tpSub${k}`).focus();
      commit("subs");
    });
    field("tpSubs").addEventListener("click", (e) => {
      const b = e.target.closest("[data-sub-x]");
      if (!b) return;
      const k = Number(b.dataset.subX);
      const [gone] = t.subs.splice(k, 1);
      paintSubs();
      field("tpSubNew").focus();
      commit("subs");
      toast(`Removed \u201C${gone.t}\u201D`, {
        undo: () => {
          t.subs.splice(k, 0, gone);
          paintSubs();
          commit("subs");
        }
      });
    });
    field("tpSubForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const v = field("tpSubNew").value.trim();
      if (!v) return;
      t.subs.push({ t: v, done: false });
      field("tpSubNew").value = "";
      paintSubs();
      commit("subs");
    });
    field("tpComForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const v = field("tpComNew").value.trim();
      if (!v) return;
      notes.set(t.id, [...notes.get(t.id) || [], { by: ME.id, text: v, at: "Just now" }]);
      field("tpComNew").value = "";
      field("tpComNew").dispatchEvent(new Event("input"));
      paintComments();
      t.comments += 1;
      commit("comments");
    });
    field("tpDel").addEventListener("click", () => {
      const gone = t;
      sheet.hide();
      onDelete(gone);
    });
    return { open, el };
  }

  // src/js/apps/ui.js
  var { $: $2, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/tasks.js
  var { dom: dom5, toast: toast2, viz: V } = window.Ombri;
  var { $: $3, html: html5, render: render2, icon: icon3 } = dom5;
  var state = { q: "", proj: "", who: "", pri: "", mine: false, done: false };
  var folded = new Set(JSON.parse(localStorage.getItem("ombri.tasks.folded") || "[]"));
  var GROUPS = [
    ["late", "Late", (t) => isLate(t)],
    ["today", "Today", (t) => t.status !== "done" && daysLeft(t.due) === 0],
    ["week", "This week", (t) => t.status !== "done" && daysLeft(t.due) > 0 && daysLeft(t.due) <= 7],
    ["next", "Next week", (t) => t.status !== "done" && daysLeft(t.due) > 7 && daysLeft(t.due) <= 14],
    ["later", "Later", (t) => t.status !== "done" && daysLeft(t.due) > 14],
    ["done", "Done", (t) => t.status === "done"]
  ];
  PROJECTS.forEach((p) => $3("#tkProj").append(new Option(p.name, p.id)));
  TEAM.filter((m) => TASKS.some((t) => t.who === m.id)).forEach((m) => $3("#tkWho").append(new Option(m.name, m.id)));
  PRI.forEach(([id, n]) => $3("#tkPri").append(new Option(n, id)));
  var match = (t) => (!state.q || fold(`${t.title} ${t.id} ${project(t.project).name}`).includes(fold(state.q))) && (!state.proj || t.project === state.proj) && (!state.who || t.who === state.who) && (!state.pri || t.pri === state.pri) && (!state.mine || t.who === ME.id) && (state.done || t.status !== "done");
  var row = (t) => {
    const p = project(t.project);
    const subs = t.subs.filter((s) => s.done).length;
    const done = t.status === "done";
    return html5`<li class="tsk-row ${done ? "is-done" : ""}" data-task="${t.id}">
    <input
      class="form-check-input"
      type="checkbox"
      id="tk-${t.id}"
      data-tick="${t.id}"
      ${done ? "checked" : ""}
      aria-label="${done ? "Reopen" : "Finish"} ${t.title}"
    />
    <div class="tsk-main">
      <button type="button" class="tsk-t" data-open="${t.id}">${t.title}</button>
      <div class="board-meta">
        <span class="tsk-proj"><i class="tsk-sw ${p.tone}" aria-hidden="true"></i>${p.name}</span>
        ${t.subs.length ? html5`<span title="Checklist">${icon3("list-checks")}${subs}/${t.subs.length}</span>` : ""}
        ${t.comments ? html5`<span title="Comments">${icon3("message-square")}${t.comments}</span>` : ""}
      </div>
    </div>
    ${priTag(t.pri)}
    <span class="tsk-due ${isLate(t) ? "is-late" : ""}">${icon3("calendar")}${done ? "Done" : dueText(t)}</span>
    ${face(person(t.who), "av-xs")}<span class="visually-hidden">${person(t.who).name}</span>
  </li>`;
  };
  function paint() {
    const list = TASKS.filter(match).sort(
      (a, b) => a.due - b.due || PRI.findIndex(([x]) => x === a.pri) - PRI.findIndex(([x]) => x === b.pri)
    );
    $3("#tkCount").textContent = `${plural(list.filter((t) => t.status !== "done").length, "open task")}${state.done ? `, ${list.filter((t) => t.status === "done").length} done` : ""}`;
    $3("#tkNone").hidden = list.length > 0;
    render2(
      $3("#tkGroups"),
      html5`${GROUPS.map(([id, name, test]) => {
        const rows = list.filter(test);
        if (!rows.length) return "";
        const open = !folded.has(id);
        return html5`<section class="tsk-group tsk-g-${id}">
        <h3 class="tsk-gh">
          <button type="button" aria-expanded="${String(open)}" aria-controls="tkG-${id}" data-fold="${id}">
            ${icon3("chevron-down")}${name}<small>${rows.length}</small>
          </button>
        </h3>
        <ul class="tsk-list" id="tkG-${id}" ${open ? "" : "hidden"}>
          ${rows.map(row)}
        </ul>
      </section>`;
      })}`
    );
    drawSide();
  }
  var panel = taskPanel({ onChange: paint, onDelete: (t) => remove(t) });
  function remove(t) {
    const at = TASKS.indexOf(t);
    TASKS.splice(at, 1);
    paint();
    toast2(`${t.title} deleted`, {
      undo: () => {
        TASKS.splice(at, 0, t);
        paint();
      }
    });
  }
  $3("#tkGroups").addEventListener("change", (e) => {
    const t = TASKS.find((x) => x.id === e.target.dataset.tick);
    if (!t) return;
    const was = t.status;
    t.status = e.target.checked ? "done" : "todo";
    paint();
    const again = $3(`#tk-${CSS.escape(t.id)}`);
    (again || $3("#tkQ")).focus();
    toast2(t.status === "done" ? `Done: ${t.title}` : `${t.title} reopened`, {
      undo: () => {
        t.status = was;
        paint();
      }
    });
  });
  $3("#tkGroups").addEventListener("click", (e) => {
    const f = e.target.closest("[data-fold]");
    if (f) {
      const id = f.dataset.fold;
      if (folded.has(id)) folded.delete(id);
      else folded.add(id);
      localStorage.setItem("ombri.tasks.folded", JSON.stringify([...folded]));
      f.setAttribute("aria-expanded", String(!folded.has(id)));
      $3(`#tkG-${id}`).hidden = folded.has(id);
      return;
    }
    const o = e.target.closest("[data-open]");
    if (o)
      panel.open(
        TASKS.find((t) => t.id === o.dataset.open),
        o
      );
  });
  var timer = 0;
  $3("#tkQ").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = e.target.value.trim();
      paint();
    }, 120);
  });
  [
    ["#tkProj", "proj"],
    ["#tkWho", "who"],
    ["#tkPri", "pri"]
  ].forEach(
    ([sel, key]) => $3(sel).addEventListener("change", (e) => {
      state[key] = e.target.value;
      paint();
    })
  );
  $3("#tkMine").addEventListener("change", (e) => {
    state.mine = e.target.checked;
    paint();
  });
  $3("#tkDone").addEventListener("change", (e) => {
    state.done = e.target.checked;
    paint();
  });
  PROJECTS.filter((p) => p.status !== "Done").forEach((p) => $3("#tkAddP").append(new Option(p.name, p.id)));
  var seq = 800;
  $3("#tkAdd").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $3("#tkAddT");
    const title = input.value.trim();
    if (!title) {
      input.focus();
      return;
    }
    const n = Number($3("#tkAddD").value);
    const t = {
      id: `T-${seq += 1}`,
      title,
      project: $3("#tkAddP").value,
      who: ME.id,
      status: "todo",
      pri: "medium",
      due: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n),
      est: 2,
      logged: 0,
      subs: [],
      labels: [],
      comments: 0,
      files: 0
    };
    TASKS.push(t);
    input.value = "";
    paint();
    input.focus();
    toast2(`Added \u201C${t.title}\u201D for ${when(t.due)}`, {
      undo: () => {
        TASKS.splice(TASKS.indexOf(t), 1);
        paint();
      }
    });
  });
  function drawSide() {
    const pressing = TASKS.filter((t) => t.status !== "done" && (isLate(t) || t.pri === "urgent")).sort((a, b) => a.due - b.due).slice(0, 5);
    render2(
      $3("#tkFocus"),
      html5`${pressing.map((t) => {
        const n = daysLeft(t.due);
        return html5`<li>
        <span class="pj-date ${n < 0 ? "is-late" : n <= 2 ? "is-soon" : ""}"
          ><b>${t.due.getDate()}</b><small>${when(t.due).split(" ")[0]}</small></span
        >
        <span class="rec"
          ><span
            ><button type="button" class="tsk-t" data-open="${t.id}">${t.title}</button><small>${project(t.project).name}</small></span
          ></span
        >
        ${face(person(t.who), "av-xs")}
      </li>`;
      })}`
    );
    const live = PROJECTS.map((p) => ({ p, n: TASKS.filter((t) => t.project === p.id && t.status !== "done").length })).filter((x) => x.n).sort((a, b) => b.n - a.n);
    const top = live.slice(0, 5);
    const rest = live.slice(5).reduce((s, x) => s + x.n, 0);
    const total = live.reduce((s, x) => s + x.n, 0);
    V.donut($3("#tkBy"), {
      label: "Open tasks by project",
      legend: $3("#tkByL"),
      center: { value: String(total), label: "open" },
      items: [
        ...top.map((x, i) => ({ name: x.p.name, value: x.n, color: `--ch-${i + 1}` })),
        ...rest ? [{ name: "Other projects", value: rest, color: "--ch-6" }] : []
      ]
    });
  }
  $3("#tkFocus").addEventListener("click", (e) => {
    const o = e.target.closest("[data-open]");
    if (o)
      panel.open(
        TASKS.find((t) => t.id === o.dataset.open),
        o
      );
  });
  V.xy($3("#tkWeek"), {
    label: "Tasks finished each week",
    labels: Array.from({ length: 8 }, (_, w) => when(new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - (7 - w) * 7))),
    series: [
      {
        name: "Finished",
        type: "bar",
        color: "--ch-2",
        values: [9, 12, 8, 14, 11, 15, 13, TASKS.filter((t) => t.status === "done").length - 5]
      }
    ]
  });
  paint();
})();
