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
    const live2 = PRODUCTS.filter((p) => p.status !== "Draft");
    const lines = [];
    const count = 1 + Math.floor(r() * r() * 4);
    for (let k = 0; k < count; k++) {
      const p = D.pick(live2, r);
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
  var ordersOf = (c) => ORDERS.filter((o) => o.who === c);
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var avatar = (c, size = "") => html`<span class="av ${size} ${tone(c.i)}" data-shape="${["clover", "flower", "cookie"][c.i % 3]}" aria-hidden="true"
    >${initials(c.name)}</span
  >`;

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

  // src/js/apps/desk.js
  var { dom: dom3 } = window.Ombri;
  var { html: html3, icon } = dom3;
  var at = (days, h = 10, m = 0) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + days, h, m);
  var NOW = at(0, 11, 30);
  var AGENTS = [...TEAM.filter((p) => p.role === "support" || p.id === "u2"), TEAM[0]];
  var GROUPS = ["Orders", "Returns", "Billing", "Products"];
  var STATUSES = [
    ["open", "Open"],
    ["pending", "Waiting on customer"],
    ["hold", "On hold"],
    ["solved", "Solved"]
  ];
  var STATUS_NAME = Object.fromEntries(STATUSES);
  var PRIS = [
    ["urgent", "Urgent"],
    ["high", "High"],
    ["normal", "Normal"],
    ["low", "Low"]
  ];
  var PRI_NAME = Object.fromEntries(PRIS);
  var CHANNELS2 = {
    email: ["mail", "Email"],
    chat: ["message-circle", "Chat"],
    phone: ["phone", "Phone"],
    form: ["file-text", "Web form"]
  };
  var SLA = { urgent: 1, high: 4, normal: 8, low: 24 };
  var RAW3 = [
    [
      "Parcel says delivered but it isn\u2019t here",
      "Orders",
      "email",
      "open",
      "urgent",
      -1,
      0.6,
      ["Missing parcel"],
      "The tracking says my order was delivered this morning but nothing has arrived and my neighbours don\u2019t have it. Can you help?"
    ],
    [
      "Wrong colour sent",
      "Returns",
      "chat",
      "open",
      "high",
      0,
      2,
      ["Wrong item"],
      "I ordered the linen tote in Moss but got Sand. I need it for a gift on Saturday."
    ],
    [
      "Can I change my delivery address?",
      "Orders",
      "email",
      "open",
      "normal",
      5,
      3.5,
      ["Address change"],
      "I\u2019ve just moved. Could the order go to my new flat instead? It hasn\u2019t shipped yet."
    ],
    [
      "Charged twice",
      "Billing",
      "email",
      "open",
      "urgent",
      2,
      1.2,
      ["Double charge"],
      "My card shows two payments for the same order. Please refund one of them."
    ],
    [
      "When will the wool throw be back?",
      "Products",
      "form",
      "pending",
      "low",
      0,
      26,
      ["Back in stock"],
      "The grey wool throw has been sold out for weeks. Is it coming back before Christmas?"
    ],
    [
      "Refund not received",
      "Billing",
      "email",
      "hold",
      "high",
      3,
      52,
      ["Refund"],
      "I returned my lamp two weeks ago and still haven\u2019t had the money back."
    ],
    [
      "Discount code doesn\u2019t work",
      "Billing",
      "chat",
      "open",
      "normal",
      -1,
      5,
      ["Discount code"],
      "WINTER10 says it isn\u2019t valid, but the email said it lasts until Sunday."
    ],
    [
      "Broken mug in the box",
      "Returns",
      "email",
      "open",
      "high",
      1,
      7,
      ["Damaged"],
      "One of the four mugs arrived in pieces. I\u2019ve attached a photo."
    ],
    ["Gift note missing", "Orders", "form", "solved", "low", 2, 30, ["Gift"], "The order went to my mum without the gift note I wrote."],
    [
      "Do the candles have a scent?",
      "Products",
      "chat",
      "solved",
      "low",
      0,
      48,
      ["Product question"],
      "Are the beeswax pillar candles scented? My partner has allergies."
    ],
    [
      "Return label won\u2019t print",
      "Returns",
      "email",
      "pending",
      "normal",
      3,
      20,
      ["Return label"],
      "The link in your email gives me a blank page."
    ],
    [
      "Order stuck on packed",
      "Orders",
      "phone",
      "open",
      "normal",
      2,
      9,
      ["Late delivery"],
      "Called to ask why the order has said packed for three days."
    ],
    [
      "Invoice with our company name",
      "Billing",
      "email",
      "pending",
      "low",
      1,
      70,
      ["Invoice"],
      "Could I have an invoice with our company name and VAT number on it?"
    ],
    ["Cushion cover size", "Products", "form", "solved", "low", 3, 96, ["Product question"], "Will the 45 cm cover fit a 50 cm insert?"],
    [
      "Cancel my order please",
      "Orders",
      "email",
      "open",
      "high",
      -1,
      1.8,
      ["Cancel"],
      "I ordered by mistake. Please cancel before it ships."
    ],
    [
      "Exchange for a larger size",
      "Returns",
      "chat",
      "hold",
      "normal",
      5,
      40,
      ["Exchange"],
      "The apron is too small. Can I swap it for a large?"
    ],
    [
      "Payment declined three times",
      "Billing",
      "phone",
      "solved",
      "normal",
      2,
      120,
      ["Payment"],
      "My card keeps being declined at checkout."
    ],
    ["Lamp flickers", "Products", "email", "open", "high", 5, 11, ["Faulty"], "The arc desk lamp flickers when it\u2019s dimmed."],
    ["Where is my order?", "Orders", "chat", "solved", "normal", 1, 60, ["Late delivery"], "It\u2019s been a week and nothing has come."],
    [
      "Wrong price at checkout",
      "Billing",
      "form",
      "open",
      "normal",
      -1,
      4,
      ["Pricing"],
      "The planter showed \xA318 on the page but \xA322 in the basket."
    ],
    [
      "Courier left parcel in the rain",
      "Orders",
      "email",
      "pending",
      "normal",
      0,
      28,
      ["Damaged"],
      "The box was soaked and the throw inside is wet."
    ],
    [
      "Can I collect from the Leeds store?",
      "Orders",
      "chat",
      "solved",
      "low",
      2,
      80,
      ["Pickup"],
      "Is it possible to collect my order instead of delivery?"
    ]
  ];
  var REPLY = [
    "Thanks for letting us know. I\u2019ve opened a claim with the courier and will update you by tomorrow.",
    "Sorry about that. I\u2019ve sent the Moss tote by express today so it arrives before Saturday, and you can keep the other one.",
    "No problem: I\u2019ve changed the address before it shipped. You\u2019ll get a new tracking email.",
    "You\u2019re right, the second payment was a hold that drops off in a few days. I\u2019ve released it now.",
    "It\u2019s due back on January 9. I\u2019ve added you to the list, so we\u2019ll email you the moment it\u2019s in.",
    "I\u2019m sorry for the wait. Your return reached us on Dec 12; I\u2019ve asked the finance team to check the refund today.",
    "WINTER10 needs a basket of \xA340 or more. Yours is \xA336, so add one more item and it will work.",
    "I\u2019m sorry it broke. A new mug is on its way, and there is no need to send the old one back.",
    "Sorry the note didn\u2019t make it. I\u2019ve emailed your mum the message with a 10% code from us.",
    "They\u2019re unscented: pure beeswax with a cotton wick, so they should be fine for your partner.",
    "Here\u2019s a new label as a PDF. If it still won\u2019t open, you can show this email at any post office.",
    "The courier missed the pickup on Monday. It went out this morning and should reach you tomorrow.",
    "Of course. Reply with your company name and VAT number and I\u2019ll send a new invoice today.",
    "The 45 cm cover is snug on a 50 cm insert, which most people like for a fuller cushion.",
    "Done: I cancelled it before it was packed, and the refund is on its way to your card.",
    "Happy to swap it. I\u2019ve sent a return label; the large goes out as soon as the small is scanned.",
    "Your bank stopped the payment as unusual. Once you confirm it with them, it will go through.",
    "Sorry about the flicker. Could you tell me which bulb you\u2019re using? Some LED bulbs don\u2019t dim well.",
    "It was held at the depot by the snow. It\u2019s out for delivery today.",
    "The basket was right: the \xA318 price ended on Sunday and the page hadn\u2019t updated. I\u2019ve refunded the \xA34.",
    "I\u2019m sorry it got wet. A new throw is on its way, and I\u2019ve told the courier.",
    "Yes. Choose Collect in store at checkout and we\u2019ll text you when it\u2019s ready at the Leeds shop."
  ];
  var BAG2 = CUSTOMERS.filter((c) => c.orders);
  var CSAT = [5, 4, 5, 5, 2, 5];
  var rated = 0;
  var TICKETS = RAW3.map(([subject, group, channel, status, pri, ag, hours, tags, text], n) => {
    const customer = BAG2[n * 7 % BAG2.length];
    const orders = ordersOf(customer);
    const order = group === "Orders" || group === "Returns" || /charged|refund/i.test(subject) ? orders[n % orders.length] || ORDERS[n] : null;
    const created = new Date(NOW - hours * 36e5);
    const who = ag < 0 ? null : AGENTS[ag % AGENTS.length].id;
    const thread = [{ kind: "customer", by: customer.id, at: created, text }];
    if (who) thread.push({ kind: "event", by: who, at: /* @__PURE__ */ new Date(+created + 6e5), text: "assigned" });
    if (status !== "open" || n % 3 === 0) {
      thread.push({ kind: "reply", by: who || AGENTS[0].id, at: new Date(+created + Math.min(hours, 3) * 18e5), text: REPLY[n] });
    }
    if (status === "hold")
      thread.push({
        kind: "note",
        by: who,
        at: /* @__PURE__ */ new Date(+created + 54e5),
        text: "Waiting for the courier\u2019s claim team before we refund."
      });
    if (status === "solved")
      thread.push({ kind: "customer", by: customer.id, at: /* @__PURE__ */ new Date(+created + 72e5), text: "That\u2019s sorted, thank you!" });
    const replied = thread.some((m) => m.kind === "reply");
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
      due: replied ? null : new Date(+created + SLA[pri] * 36e5),
      tags,
      csat: status === "solved" ? CSAT[rated++ % CSAT.length] : null,
      thread,
      i: n
    };
  });
  var slaLeft = (t) => t.due && t.status !== "solved" ? Math.round((t.due - NOW) / 6e4) : null;
  function slaText(t) {
    const m = slaLeft(t);
    if (m === null) return "";
    const abs = Math.abs(m);
    const span = abs >= 60 ? `${Math.floor(abs / 60)} h ${abs % 60 ? `${abs % 60} min` : ""}`.trim() : `${abs} min`;
    return m < 0 ? `${span} over` : `${span} left`;
  }
  function since(d) {
    const m = Math.round((NOW - d) / 6e4);
    if (m < 60) return `${Math.max(1, m)} min ago`;
    const h = Math.round(m / 60);
    if (h < 24) return `${h} h ago`;
    const days = Math.round(h / 24);
    return days === 1 ? "Yesterday" : `${days} days ago`;
  }
  var STATUS_TONE = { open: "accent", pending: "caution", hold: "neutral", solved: "positive" };
  var statusTag = (s) => html3`<span class="badge badge-dot rounded-pill badge-soft-${STATUS_TONE[s]}">${STATUS_NAME[s]}</span>`;
  var priTag = (p) => html3`<span class="pri pri-${p}">${icon("flag")}${PRI_NAME[p]}</span>`;
  var slaTag = (t) => {
    const m = slaLeft(t);
    if (m === null) return "";
    return html3`<span class="sla ${m < 0 ? "is-over" : m < 60 ? "is-soon" : ""}">${icon("timer")}${slaText(t)}</span>`;
  };
  var channelIcon = (c) => html3`<span class="tk-ch" title="${CHANNELS2[c][1]}">${icon(CHANNELS2[c][0])}<span class="visually-hidden">${CHANNELS2[c][1]}</span></span>`;

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/tickets.js
  var { dom: dom4, table, toast, stats, viz: V, data: D2, shapes } = window.Ombri;
  var { $: $2, html: html4, render, icon: icon2 } = dom4;
  var { Modal } = window.bootstrap;
  var live = (t) => t.status !== "solved";
  var VIEWS = [
    ["open", "Open", "inbox", (t) => live(t)],
    ["mine", "Mine", "user", (t) => live(t) && t.who === ME.id],
    ["none", "Nobody yet", "users", (t) => live(t) && !t.who],
    ["urgent", "Urgent", "zap", (t) => live(t) && (t.pri === "urgent" || (slaLeft(t) ?? 1) < 0)],
    ["pending", "Waiting on customer", "clock", (t) => t.status === "pending"],
    ["hold", "On hold", "pause", (t) => t.status === "hold"],
    ["solved", "Solved", "circle-check", (t) => t.status === "solved"]
  ];
  var state = { view: "open", group: "", q: "", pri: "", chan: "" };
  function drawStats() {
    const open = TICKETS.filter(live);
    const rated2 = TICKETS.filter((t) => t.csat);
    stats($2("#tkStats"), [
      {
        label: "Open tickets",
        value: String(open.length),
        change: "-3",
        trend: "down",
        icon: "inbox",
        spark: [22, 20, 21, 19, 18, 18, 17, 16, 15, open.length],
        note: `${open.filter((t) => !t.who).length} with nobody yet`
      },
      {
        label: "First reply",
        value: "72 min",
        change: "-18 min",
        trend: "down",
        icon: "timer",
        spark: [140, 128, 120, 110, 104, 96, 90, 84, 78, 72],
        note: "Median this week"
      },
      {
        label: "Past the reply clock",
        value: String(open.filter((t) => (slaLeft(t) ?? 1) < 0).length),
        change: "+1",
        trend: "up",
        good: false,
        icon: "gauge",
        spark: [1, 0, 2, 1, 1, 0, 1, 2, 1, 2],
        sparkType: "bar",
        note: "Waiting for a first reply"
      },
      {
        label: "Satisfaction",
        value: `${Math.round(rated2.filter((t) => t.csat >= 4).length / Math.max(1, rated2.length) * 100)}%`,
        change: "+3 pts",
        icon: "smile",
        spark: [82, 84, 83, 86, 85, 87, 88, 86, 89, 90],
        note: `${rated2.length} ratings this week`
      }
    ]);
  }
  function drawViews() {
    render(
      $2("#tkViews"),
      html4`${VIEWS.map(
        ([id, name, ic, test]) => html4`<li>
          <button type="button" class="tk-view" data-view="${id}" aria-pressed="${String(state.view === id && !state.group)}">
            ${icon2(ic)}<span>${name}</span><small>${TICKETS.filter(test).length}</small>
          </button>
        </li>`
      )}`
    );
    render(
      $2("#tkGroups"),
      html4`${GROUPS.map(
        (g) => html4`<li>
          <button type="button" class="tk-view" data-group="${g}" aria-pressed="${String(state.group === g)}">
            ${icon2("folder")}<span>${g}</span><small>${TICKETS.filter((t) => live(t) && t.group === g).length}</small>
          </button>
        </li>`
      )}`
    );
  }
  $2(".tk-views").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view], [data-group]");
    if (!b) return;
    if (b.dataset.view) {
      state.view = b.dataset.view;
      state.group = "";
    } else {
      state.view = "open";
      state.group = b.dataset.group;
    }
    paint();
    $2(b.dataset.view ? `[data-view="${b.dataset.view}"]` : `[data-group="${b.dataset.group}"]`, $2(".tk-views")).focus();
  });
  PRIS.forEach(([id, name]) => $2("#tkPri").append(new Option(name, id)));
  Object.entries(CHANNELS2).forEach(([id, [, name]]) => $2("#tkChan").append(new Option(name, id)));
  function shown() {
    const test = VIEWS.find((v) => v[0] === state.view)[3];
    const q = fold(state.q.trim());
    return TICKETS.filter((t) => {
      if (!test(t)) return false;
      if (state.group && t.group !== state.group) return false;
      if (state.pri && t.pri !== state.pri) return false;
      if (state.chan && t.channel !== state.chan) return false;
      return !q || fold([t.subject, t.customer.name, t.no, t.id, ...t.tags].join(" ")).includes(q);
    });
  }
  var PRI_ORDER = PRIS.map(([id]) => id);
  var grid = table($2("#tkTable"), {
    label: "Tickets",
    rows: [],
    pageSizes: [10, 25],
    select: true,
    columnsMenu: true,
    density: true,
    export: { file: "northwind-tickets", title: "Northwind tickets" },
    columns: [
      {
        key: "subject",
        label: "Ticket",
        sort: true,
        toggle: false,
        sortValue: (t) => t.subject,
        cell: (t) => html4`<span class="rec tk-rec"
          >${avatar(t.customer, "av-sm")}<span
            ><a href="ticket.html?id=${t.id}">${t.subject}</a><small>${channelIcon(t.channel)}${t.customer.name} · ${t.no}</small></span
          ></span
        >`,
        csv: (t) => `${t.no} ${t.subject}`
      },
      {
        key: "pri",
        label: "Priority",
        sort: true,
        sortValue: (t) => PRI_ORDER.indexOf(t.pri),
        cell: (t) => priTag(t.pri),
        csv: (t) => PRI_NAME[t.pri]
      },
      { key: "status", label: "Status", sort: true, hide: "sm", cell: (t) => statusTag(t.status), csv: (t) => t.status },
      {
        key: "sla",
        label: "Reply due",
        sort: true,
        hide: "md",
        sortValue: (t) => slaLeft(t) ?? 99999,
        cell: (t) => slaTag(t) || html4`<span class="tk-done">Replied</span>`,
        csv: (t) => slaLeft(t) ?? ""
      },
      {
        key: "who",
        label: "Agent",
        sort: true,
        hide: "md",
        sortValue: (t) => t.who ? person(t.who).name : "zz",
        cell: (t) => t.who ? html4`<span class="dt-who">${face(person(t.who), "av-xs")}<span>${person(t.who).first}</span></span>` : html4`<span class="tk-none">Nobody yet</span>`,
        csv: (t) => t.who ? person(t.who).name : ""
      },
      {
        key: "updated",
        label: "Updated",
        sort: true,
        hide: "sm",
        sortValue: (t) => t.updated.getTime(),
        cell: (t) => since(t.updated),
        csv: (t) => t.updated.toISOString()
      },
      { key: "group", label: "Group", hidden: true, sort: true, cell: (t) => t.group, csv: (t) => t.group }
    ],
    bulk: [
      { id: "mine", label: "Assign to me", icon: "user-round-check" },
      { id: "urgent", label: "Make urgent", icon: "flag" },
      { id: "solve", label: "Solve", icon: "circle-check" }
    ],
    onBulk: (id, rows) => {
      const was = rows.map((t) => [t, { who: t.who, pri: t.pri, status: t.status }]);
      rows.forEach((t) => {
        if (id === "mine") t.who = ME.id;
        else if (id === "urgent") t.pri = "urgent";
        else t.status = "solved";
      });
      paint();
      const say = { mine: "assigned to you", urgent: "made urgent", solve: "solved" }[id];
      toast(`${plural(rows.length, "ticket")} ${say}`, {
        undo: () => {
          was.forEach(([t, w]) => Object.assign(t, w));
          paint();
        }
      });
    },
    actions: () => [{ id: "open", label: "Open", icon: "eye" }],
    onAction: (id, t) => {
      window.location.href = `ticket.html?id=${t.id}`;
    },
    empty: { title: "Nothing in this view", text: "Every ticket here has been dealt with. Try another view." }
  });
  function paint() {
    const list = shown().sort((a, b) => (slaLeft(a) ?? 99999) - (slaLeft(b) ?? 99999) || b.updated - a.updated);
    drawViews();
    drawStats();
    $2("#tkH").textContent = state.group || VIEWS.find((v) => v[0] === state.view)[1];
    $2("#tkCount").textContent = plural(list.length, "ticket");
    grid.setRows(list);
  }
  var timer = 0;
  $2("#tkQ").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = e.target.value;
      paint();
    }, 120);
  });
  $2("#tkPri").addEventListener("change", (e) => {
    state.pri = e.target.value;
    paint();
  });
  $2("#tkChan").addEventListener("change", (e) => {
    state.chan = e.target.value;
    paint();
  });
  CUSTOMERS.forEach((c) => $2("#tkNewWho").append(new Option(`${c.name} (${c.email})`, c.id)));
  Object.entries(CHANNELS2).forEach(([id, [, name]]) => $2("#tkNewChan").append(new Option(name, id)));
  GROUPS.forEach((g) => $2("#tkNewGroup").append(new Option(g, g)));
  PRIS.forEach(([id, name]) => $2("#tkNewPri").append(new Option(name, id)));
  $2("#tkNewPri").value = "normal";
  AGENTS.filter((a) => a.status !== "suspended").forEach((a) => $2("#tkNewAgent").append(new Option(a.name, a.id)));
  $2("#tkNewForm").addEventListener("ombri:valid", () => {
    const customer = CUSTOMERS.find((c) => c.id === $2("#tkNewWho").value);
    const no = Math.max(...TICKETS.map((t2) => Number(t2.id))) + 1;
    const pri = $2("#tkNewPri").value;
    const t = {
      id: String(no),
      no: `#${no}`,
      subject: $2("#tkNewSubj").value.trim(),
      customer,
      order: null,
      channel: $2("#tkNewChan").value,
      status: "open",
      pri,
      who: $2("#tkNewAgent").value || null,
      group: $2("#tkNewGroup").value,
      created: NOW,
      updated: NOW,
      due: new Date(+NOW + { urgent: 1, high: 4, normal: 8, low: 24 }[pri] * 36e5),
      tags: [],
      csat: null,
      thread: [{ kind: "customer", by: customer.id, at: NOW, text: $2("#tkNewText").value.trim() }],
      i: TICKETS.length
    };
    TICKETS.unshift(t);
    Modal.getInstance($2("#tkNew")).hide();
    $2("#tkNewForm").reset();
    $2("#tkNewForm").classList.remove("was-validated");
    $2("#tkNewPri").value = "normal";
    state.view = "open";
    state.group = "";
    paint();
    toast(`Ticket ${t.no} opened for ${customer.name}`, {
      undo: () => {
        TICKETS.splice(TICKETS.indexOf(t), 1);
        paint();
      }
    });
  });
  var CH_COLORS = ["--ch-1", "--ch-2", "--ch-3", "--ch-4"];
  V.donut($2("#tkCh"), {
    label: "Tickets this week by channel",
    legend: $2("#tkChL"),
    center: { value: "186", label: "tickets" },
    items: Object.values(CHANNELS2).map(([, name], i) => ({ name, value: [82, 61, 17, 26][i], color: CH_COLORS[i] }))
  });
  var hourRng = D2.rng(53);
  var DAYS2 = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var HOURS = Array.from({ length: 14 }, (_, h) => `${String(h + 8).padStart(2, "0")}:00`);
  var curve = (h) => 2 + 6 * Math.exp(-((h - 2) ** 2) / 6) + 5 * Math.exp(-((h - 11) ** 2) / 8);
  V.heatmap($2("#tkHr"), {
    label: "New tickets by day and hour",
    rows: DAYS2,
    cols: HOURS,
    colEvery: 3,
    unit: " tickets",
    color: "--ch-4",
    values: DAYS2.map((_, d) => HOURS.map((__, h) => Math.round(curve(h) * (d === 0 ? 1.4 : d >= 5 ? 0.6 : 1) * (0.7 + hourRng() * 0.6))))
  });
  render(
    $2("#tkCs"),
    html4`${TICKETS.filter((t) => t.csat).slice(0, 5).map(
      (t) => html4`<li>
          ${avatar(t.customer, "av-sm")}
          <div>
            <b>${t.customer.name}</b>
            <small><a href="ticket.html?id=${t.id}">${t.subject}</a></small>
          </div>
          <span class="tk-rate ${t.csat >= 4 ? "is-good" : "is-bad"}" role="img" aria-label="Rated ${t.csat} out of 5"
            >${icon2("star")}${t.csat}</span
          >
        </li>`
    )}`
  );
  shapes.apply($2("#tkCs"));
  paint();
})();
