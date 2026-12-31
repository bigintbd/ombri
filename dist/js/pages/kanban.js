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

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/kanban.js
  var { dom: dom3, toast, shapes } = window.Ombri;
  var { $: $2, $$: $$2, html: html3, render, icon } = dom3;
  var { Modal } = window.bootstrap;
  var LABELS = [
    { id: "email", name: "Email", c: 1 },
    { id: "site", name: "Website", c: 2 },
    { id: "photo", name: "Photos", c: 3 },
    { id: "stock", name: "Stock", c: 4 },
    { id: "social", name: "Social", c: 5 }
  ];
  var PRI = { low: "Low", mid: "Normal", high: "High", urgent: "Urgent" };
  var day = (n) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n);
  var seq = 0;
  var card = (title, o = {}) => ({
    id: `k${++seq}`,
    title,
    desc: o.desc || "",
    labels: o.labels || [],
    who: o.who || [],
    pri: o.pri || "mid",
    due: o.due ?? null,
    check: (o.check || []).map(([t, done]) => ({ t, done })),
    comments: (o.comments || []).map(([by, text, ago]) => ({ by, text, ago })),
    files: o.files || 0
  });
  var BOARDS = {
    sale: {
      name: "January sale",
      about: "Everything that has to happen before the sale starts on 4 January",
      goal: ["Sale starts", new Date(2027, 0, 4)],
      cols: [
        {
          id: "backlog",
          name: "Ideas",
          cards: [
            card("Bundle deal: throw and two cushions", { labels: ["site"], who: ["u4"], pri: "low" }),
            card("Gift card bonus for orders over $150", {
              labels: ["email", "site"],
              pri: "low",
              comments: [["u12", "Finance said yes in principle.", "2 days ago"]]
            }),
            card("TikTok behind the scenes at the warehouse", { labels: ["social"], who: ["u12", "u7"], pri: "low" })
          ]
        },
        {
          id: "todo",
          name: "To do",
          cards: [
            card("Pick the 40 products in the sale", {
              labels: ["stock", "site"],
              who: ["u2", "u3"],
              pri: "high",
              due: day(2),
              check: [
                ["Home", true],
                ["Kitchen", true],
                ["Apparel", false],
                ["Lighting", false]
              ],
              comments: [["u3", "Leave out the new spring cushions please.", "Yesterday"]]
            }),
            card("Banner for the home page", { labels: ["site", "photo"], who: ["u4"], due: day(5), files: 2 }),
            card("Order 250 large boxes for Rotterdam", {
              labels: ["stock"],
              who: ["u8"],
              pri: "urgent",
              due: day(-1),
              desc: "Rotterdam ran out of large boxes. Leeds is sending 250 on Monday; order more from the supplier for January."
            }),
            card("Last call email on the 11th", { labels: ["email"], who: ["u12"], due: day(16) })
          ]
        },
        {
          id: "doing",
          name: "In progress",
          limit: 3,
          cards: [
            card("Write the three sale emails", {
              labels: ["email"],
              who: ["u12", "u1"],
              pri: "high",
              due: day(2),
              check: [
                ["Early access", true],
                ["Launch", true],
                ["Last call", false]
              ],
              comments: [
                ["u1", "Love the last call one.", "3 hours ago"],
                ["u12", "Thanks! Scheduling on Wednesday.", "1 hour ago"]
              ],
              files: 1
            }),
            card("Photograph the sale products on white", {
              labels: ["photo"],
              who: ["u4"],
              due: day(3),
              check: [
                ["Home", true],
                ["Kitchen", false],
                ["Apparel", false]
              ],
              files: 18
            }),
            card("Sale price rules in the shop", {
              labels: ["site"],
              who: ["u11"],
              pri: "high",
              due: day(9),
              desc: "20% off home, 30% off apparel. Exclude gift cards and the spring collection."
            })
          ]
        },
        {
          id: "review",
          name: "Review",
          cards: [
            card("Instagram posts for the first week", {
              labels: ["social", "photo"],
              who: ["u12"],
              due: day(4),
              comments: [["u2", "Can we use the moss throw in the first one?", "20 minutes ago"]],
              files: 7
            })
          ]
        },
        {
          id: "done",
          name: "Done",
          cards: [
            card("Sale dates agreed", { labels: [], who: ["u1", "u2"], check: [["Dates", true]] }),
            card("Discount codes created", {
              labels: ["site"],
              who: ["u11"],
              check: [
                ["SALE20", true],
                ["SALE30", true]
              ]
            }),
            card("Stock count before the sale", { labels: ["stock"], who: ["u7", "u8"] })
          ]
        }
      ]
    },
    spring: {
      name: "Spring collection",
      about: "New pieces for March: samples, photos and the launch",
      goal: ["Launch", new Date(2027, 2, 1)],
      cols: [
        {
          id: "todo",
          name: "To do",
          cards: [
            card("Choose the colours for linen", { labels: ["stock"], who: ["u3"], due: day(20) }),
            card("Brief the photographer", { labels: ["photo"], who: ["u4"], due: day(25) })
          ]
        },
        {
          id: "doing",
          name: "In progress",
          limit: 4,
          cards: [
            card("Samples from Atelier Rousseau", {
              labels: ["stock"],
              who: ["u3"],
              due: day(10),
              check: [
                ["Mugs", true],
                ["Bowls", false]
              ]
            })
          ]
        },
        { id: "done", name: "Done", cards: [card("Mood board", { labels: ["photo"], who: ["u4", "u12"] })] }
      ]
    },
    ops: {
      name: "Warehouse",
      about: "Jobs in the Leeds and Rotterdam warehouses this week",
      cols: [
        {
          id: "todo",
          name: "To do",
          cards: [
            card("Fix the heating in bay 3", { labels: [], who: ["u7"], pri: "urgent", due: day(1) }),
            card("Second layer of paper around candle jars", { labels: ["stock"], who: ["u7"], due: day(0) })
          ]
        },
        {
          id: "doing",
          name: "Doing",
          limit: 2,
          cards: [
            card("Pack the Monday collection", {
              labels: ["stock"],
              who: ["u7", "u8"],
              due: day(1),
              check: [
                ["Labels printed", true],
                ["Pallets wrapped", false]
              ]
            })
          ]
        },
        { id: "done", name: "Done", cards: [] }
      ]
    }
  };
  var state = { board: "sale", q: "", who: /* @__PURE__ */ new Set(), label: "", due: "", view: "board", collapsed: /* @__PURE__ */ new Set() };
  var B = () => BOARDS[state.board];
  var lab = (id) => LABELS.find((l) => l.id === id);
  var live = (t) => {
    $2("#bLive").textContent = "";
    setTimeout(() => $2("#bLive").textContent = t, 30);
  };
  var dueText = (d) => {
    const n = Math.round((d - TODAY) / 864e5);
    return n === 0 ? "Today" : n === 1 ? "Tomorrow" : n === -1 ? "Yesterday" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  };
  var dueTone = (c, col) => {
    if (!c.due || col.id === "done") return "";
    const n = Math.round((c.due - TODAY) / 864e5);
    return n < 0 ? "is-late" : n <= 2 ? "is-soon" : "";
  };
  function shown(c) {
    const q = fold(state.q.trim());
    if (q && !fold(`${c.title} ${c.desc} ${c.labels.map((l) => lab(l).name).join(" ")}`).includes(q)) return false;
    if (state.who.size && !c.who.some((w) => state.who.has(w))) return false;
    if (state.label && !c.labels.includes(state.label)) return false;
    if (state.due === "late" && !(c.due && c.due < TODAY)) return false;
    if (state.due === "week" && !(c.due && c.due >= TODAY && c.due - TODAY <= 7 * 864e5)) return false;
    if (state.due === "none" && c.due) return false;
    return true;
  }
  var filtering = () => state.q || state.who.size || state.label || state.due;
  function cardHtml(c, col) {
    const done = c.check.filter((x) => x.done).length;
    return html3`<li class="kb-card ${c.pri === "urgent" ? "is-urgent" : ""}" data-card="${c.id}" draggable="true">
    <button type="button" class="kb-open" data-open="${c.id}" aria-describedby="bHelp">
      <span class="visually-hidden">Open ${c.title}</span>
    </button>
    ${c.labels.length ? html3`<span class="kb-labs">${c.labels.map((l) => html3`<span class="mail-lab lab-${lab(l).c}">${lab(l).name}</span>`)}</span>` : ""}
    <b class="kb-t">${c.title}</b>
    ${c.desc ? html3`<p class="kb-d" dir="auto">${c.desc}</p>` : ""}
    ${c.check.length ? html3`<span class="kb-prog ${done === c.check.length ? "is-done" : ""}"><i class="w-var" data-var-w="${Math.round(done / c.check.length * 100)}%"></i></span>` : ""}
    <span class="kb-f">
      ${c.pri === "high" || c.pri === "urgent" ? html3`<span class="kb-pri ${c.pri}">${icon("flag")}${PRI[c.pri]}</span>` : ""}
      ${c.due ? html3`<span class="kb-due ${dueTone(c, col)}">${icon("calendar")}${dueText(c.due)}</span>` : ""}
      ${c.check.length ? html3`<span class="kb-n">${icon("list-checks")}${done}/${c.check.length}</span>` : ""}
      ${c.comments.length ? html3`<span class="kb-n">${icon("message-square")}${c.comments.length}</span>` : ""}
      ${c.files ? html3`<span class="kb-n">${icon("paperclip")}${c.files}</span>` : ""}
      <span class="avs">${c.who.slice(0, 3).map((id) => face(person(id), "av-xs"))}</span>
    </span>
  </li>`;
  }
  function board() {
    const b = B();
    return html3`${b.cols.map((col) => {
      const list2 = col.cards.filter(shown);
      const over = col.limit && col.cards.length > col.limit;
      const folded = state.collapsed.has(col.id);
      return html3`<section
        class="kb-col ${folded ? "is-folded" : ""} ${over ? "is-over-limit" : ""}"
        data-col="${col.id}"
        aria-labelledby="kh-${col.id}"
      >
        <header class="kb-ch">
          <h3 id="kh-${col.id}">${col.name}</h3>
          <span class="kb-count ${over ? "is-over" : ""}" title="${col.limit ? `Limit ${col.limit}` : ""}"
            >${filtering() ? `${list2.length} of ${col.cards.length}` : col.cards.length}${col.limit ? html3` / ${col.limit}` : ""}</span
          >
          <span class="dropdown">
            <button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-bs-toggle="dropdown"
              aria-expanded="false"
              aria-label="${col.name} column actions"
            >
              ${icon("ellipsis")}
            </button>
            <span class="dropdown-menu dropdown-menu-end">
              <button type="button" class="dropdown-item" data-colact="rename">${icon("pencil")}Rename</button>
              <button type="button" class="dropdown-item" data-colact="limit">
                ${icon("gauge")}${col.limit ? "Change the limit" : "Set a limit"}
              </button>
              <button type="button" class="dropdown-item" data-colact="sort">${icon("arrow-down-wide-narrow")}Sort by due date</button>
              <button type="button" class="dropdown-item" data-colact="fold">
                ${icon(folded ? "chevrons-right" : "chevrons-left")}${folded ? "Expand" : "Collapse"}
              </button>
              ${col.cards.length ? html3`<button type="button" class="dropdown-item" data-colact="clear">${icon("archive")}Archive every card</button>` : ""}
              ${b.cols.length > 1 ? html3`<button type="button" class="dropdown-item pop-danger" data-colact="delete">${icon("trash-2")}Delete column</button>` : ""}
            </span>
          </span>
        </header>
        ${over ? html3`<p class="kb-warn">${plural(col.cards.length - col.limit, "card")} over the limit of ${col.limit}</p>` : ""}
        <ol class="kb-cards" data-drop="${col.id}" aria-label="${col.name} cards">
          ${list2.map((c) => cardHtml(c, col))}${!list2.length ? html3`<li class="kb-empty">${filtering() ? "No cards match" : "Drop cards here"}</li>` : ""}
        </ol>
        <form class="kb-add" data-addform="${col.id}" hidden>
          <label class="visually-hidden" for="ka-${col.id}">New card in ${col.name}</label>
          <textarea class="form-control form-control-sm" id="ka-${col.id}" rows="2" placeholder="What needs doing?"></textarea>
          <span
            ><button type="submit" class="btn btn-accent btn-sm">Add card</button
            ><button type="button" class="btn btn-light btn-sm" data-addcancel>Cancel</button></span
          >
        </form>
        <button type="button" class="kb-addb" data-add-card="${col.id}">${icon("plus")}Add a card</button>
      </section>`;
    })}<button type="button" class="kb-newcol" id="bNewCol">${icon("plus")}Add a column</button>`;
  }
  function list() {
    const rows = B().cols.flatMap((col) => col.cards.filter(shown).map((c) => ({ c, col })));
    return html3`<div class="card kb-list">
    <div class="table-responsive">
      <table class="table tr">
        <caption class="visually-hidden">
          Cards on ${B().name}
        </caption>
        <thead>
          <tr>
            <th scope="col">Card</th>
            <th scope="col">Column</th>
            <th scope="col">Labels</th>
            <th scope="col">People</th>
            <th scope="col">Due</th>
            <th scope="col">Priority</th>
            <th scope="col">Checklist</th>
          </tr>
        </thead>
        <tbody>
          ${rows.length ? rows.map(({ c, col }) => {
      const done = c.check.filter((x) => x.done).length;
      return html3`<tr>
                    <td><button type="button" class="kb-lt" data-open="${c.id}">${c.title}</button></td>
                    <td>${col.name}</td>
                    <td>${c.labels.map((l) => html3`<span class="mail-lab lab-${lab(l).c}">${lab(l).name}</span> `)}</td>
                    <td><span class="avs">${c.who.map((id) => face(person(id), "av-xs"))}</span></td>
                    <td>
                      ${c.due ? html3`<span class="kb-due ${dueTone(c, col)}">${dueText(c.due)}</span>` : html3`<span class="text-body-secondary">None</span>`}
                    </td>
                    <td>${PRI[c.pri]}</td>
                    <td>${c.check.length ? `${done} of ${c.check.length}` : ""}</td>
                  </tr>`;
    }) : html3`<tr>
                  <td colspan="7" class="text-center text-body-secondary py-4">No cards match</td>
                </tr>`}
        </tbody>
      </table>
    </div>
  </div>`;
  }
  function summary() {
    const all = B().cols.flatMap((c) => c.cards.map((x) => ({ x, col: c })));
    const done = B().cols.find((c) => c.id === "done")?.cards.length || 0;
    const late = all.filter(({ x, col }) => dueTone(x, col) === "is-late").length;
    const soon = all.filter(({ x, col }) => dueTone(x, col) === "is-soon").length;
    const pct = all.length ? Math.round(done / all.length * 100) : 0;
    render(
      $2("#bSum"),
      html3`<div class="kb-sum-i"><small>Cards</small><b>${all.length}</b></div>
      <div class="kb-sum-i">
        <small>Done</small><b>${pct}%</b
        ><span
          class="meter sm"
          data-var-p="${pct}%"
          data-var-c="var(--good)"
          role="progressbar"
          aria-label="Done"
          aria-valuenow="${pct}"
          aria-valuemin="0"
          aria-valuemax="100"
          ><i></i
        ></span>
      </div>
      <div class="kb-sum-i ${late ? "is-bad" : ""}"><small>Late</small><b>${late}</b></div>
      <div class="kb-sum-i"><small>Due in 2 days</small><b>${soon}</b></div>
      ${B().goal ? html3`<div class="kb-sum-i"><small>${B().goal[0]}</small><b>${dueText(B().goal[1])}</b></div>` : html3`<div class="kb-sum-i"><small>Columns</small><b>${B().cols.length}</b></div>`}`
    );
  }
  function draw() {
    $2("#bTitle").textContent = B().name;
    $2("#bAbout").textContent = B().about || "A board for your team";
    document.title = `${B().name} \xB7 Kanban \xB7 Ombri`;
    $2("#bDelOn").disabled = Object.keys(BOARDS).length < 2;
    render($2("#board"), state.view === "board" ? board() : list());
    $2("#board").dataset.view = state.view;
    $2("#bHelp").hidden = state.view !== "board";
    shapes.apply($2("#board"));
    summary();
    const used = new Set(B().cols.flatMap((c) => c.cards.flatMap((x) => x.who)));
    render(
      $2("#bPeople"),
      html3`${TEAM.filter((p) => used.has(p.id)).map(
        (p) => html3`<button type="button" class="kb-pp" data-who="${p.id}" aria-pressed="${state.who.has(p.id)}" title="${p.name}">
          <span class="visually-hidden">${p.name}</span>${face(p, "av-sm")}
        </button>`
      )}`
    );
    shapes.apply($2("#bPeople"));
    $2("#bClear").hidden = !filtering();
  }
  render(
    $2("#bLabel"),
    html3`<option value="">Any label</option>
    ${LABELS.map((l) => html3`<option value="${l.id}">${l.name}</option>`)}`
  );
  $2("#bQ").addEventListener("input", (e) => {
    state.q = e.target.value;
    draw();
  });
  $2("#bLabel").addEventListener("change", (e) => {
    state.label = e.target.value;
    draw();
  });
  $2("#bDue").addEventListener("change", (e) => {
    state.due = e.target.value;
    draw();
  });
  $2("#bPeople").addEventListener("click", (e) => {
    const b = e.target.closest("[data-who]");
    if (!b) return;
    const id = b.dataset.who;
    if (state.who.has(id)) state.who.delete(id);
    else state.who.add(id);
    draw();
    $2(`#bPeople [data-who="${id}"]`).focus();
  });
  $2("#bClear").addEventListener("click", () => {
    state.q = "";
    state.label = "";
    state.due = "";
    state.who.clear();
    $2("#bQ").value = "";
    $2("#bLabel").value = "";
    $2("#bDue").value = "";
    draw();
    $2("#bQ").focus();
  });
  $2("#bViews").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (!b) return;
    state.view = b.dataset.view;
    $$2("#bViews [data-view]").forEach((x) => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    draw();
  });
  function pickBoard(id) {
    state.board = id;
    state.collapsed.clear();
    $2("#bBoard").value = id;
    draw();
  }
  $2("#bBoard").addEventListener("change", (e) => pickBoard(e.target.value));
  var TEMPLATES = {
    blank: ["To do", "Doing", "Done"],
    sprint: ["Backlog", "To do", "In progress", "Review", "Done"],
    content: ["Ideas", "Writing", "Editing", "Scheduled", "Published"],
    hiring: ["Applied", "Phone call", "Interview", "Offer", "Hired"]
  };
  var slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "board";
  function boardOptions() {
    render($2("#bBoard"), html3`${Object.entries(BOARDS).map(([id, b]) => html3`<option value="${id}">${b.name}</option>`)}`);
    $2("#bBoard").value = state.board;
  }
  var boardMode = "new";
  function askBoardForm(mode) {
    boardMode = mode;
    const f = $2("#bbForm");
    f.reset();
    $2("#bbName").classList.remove("is-invalid");
    $2("#bbKinds").hidden = mode !== "new";
    render($2("#bbH"), mode === "new" ? "New board" : mode === "copy" ? "Copy board" : "Rename board");
    render($2("#bbGo"), mode === "new" ? "Make the board" : mode === "copy" ? "Make the copy" : "Save");
    if (mode !== "new") {
      $2("#bbName").value = mode === "copy" ? `${B().name} (copy)` : B().name;
      $2("#bbAbout").value = B().about || "";
    }
    Modal.getOrCreateInstance($2("#bBoardBox")).show();
  }
  $2("#bNewOn").addEventListener("click", () => askBoardForm("new"));
  $2("#bEditOn").addEventListener("click", () => askBoardForm("edit"));
  $2("#bCopyOn").addEventListener("click", () => askBoardForm("copy"));
  $2("#bBoardBox").addEventListener("shown.bs.modal", () => $2("#bbName").select());
  $2("#bbForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $2("#bbName").value.trim();
    $2("#bbName").classList.toggle("is-invalid", !name);
    $2("#bbName").setAttribute("aria-invalid", String(!name));
    if (!name) {
      $2("#bbName").focus();
      return;
    }
    const about = $2("#bbAbout").value.trim();
    Modal.getOrCreateInstance($2("#bBoardBox")).hide();
    if (boardMode === "edit") {
      const before = [B().name, B().about];
      Object.assign(B(), { name, about });
      boardOptions();
      draw();
      toast(`Board renamed to ${name}`, {
        undo: () => {
          [B().name, B().about] = before;
          boardOptions();
          draw();
        }
      });
      return;
    }
    let id = slug(name);
    while (BOARDS[id]) id += "-2";
    if (boardMode === "copy") {
      BOARDS[id] = {
        name,
        about,
        goal: B().goal,
        cols: B().cols.map((c) => ({ ...c, cards: c.cards.map((x) => ({ ...x, id: `k${++seq}`, check: x.check.map((k) => ({ ...k })) })) }))
      };
    } else {
      const kind = new FormData($2("#bbForm")).get("tpl");
      BOARDS[id] = {
        name,
        about,
        cols: TEMPLATES[kind].map((n, i, all) => ({ id: i === 0 ? "todo" : i === all.length - 1 ? "done" : slug(n), name: n, cards: [] }))
      };
    }
    boardOptions();
    pickBoard(id);
    toast(boardMode === "copy" ? `${name} made from a copy` : `${name} is ready. Add the first card.`);
  });
  $2("#bDelOn").addEventListener("click", () => {
    const n = B().cols.reduce((a, c) => a + c.cards.length, 0);
    render($2("#bDelSay"), `${B().name} and its ${n === 1 ? "card" : `${n} cards`} go. You can undo this for a few seconds after.`);
    Modal.getOrCreateInstance($2("#bDel")).show();
  });
  $2("#bDelGo").addEventListener("click", () => {
    const id = state.board;
    const gone = BOARDS[id];
    const order = Object.keys(BOARDS);
    delete BOARDS[id];
    Modal.getOrCreateInstance($2("#bDel")).hide();
    boardOptions();
    pickBoard(Object.keys(BOARDS)[0]);
    toast(`${gone.name} deleted`, {
      undo: () => {
        const rest = { ...BOARDS };
        order.forEach((k) => delete BOARDS[k]);
        order.forEach((k) => BOARDS[k] = k === id ? gone : rest[k]);
        Object.keys(rest).forEach((k) => BOARDS[k] ?? (BOARDS[k] = rest[k]));
        boardOptions();
        pickBoard(id);
      }
    });
  });
  var where = (id) => {
    for (const col of B().cols) {
      const i = col.cards.findIndex((c) => c.id === id);
      if (i >= 0) return { col, i, c: col.cards[i] };
    }
    return null;
  };
  function moveCard(id, toCol, toIndex, say = true) {
    const from = where(id);
    const col = B().cols.find((c) => c.id === toCol);
    const before = { col: from.col.id, i: from.i };
    from.col.cards.splice(from.i, 1);
    col.cards.splice(Math.max(0, Math.min(toIndex, col.cards.length)), 0, from.c);
    draw();
    if (say) {
      const msg = from.col === col ? `${from.c.title}: now ${toIndex + 1} of ${col.cards.length} in ${col.name}` : `${from.c.title} moved to ${col.name}`;
      live(msg);
      if (from.col !== col)
        toast(msg, {
          undo: () => {
            moveCard(id, before.col, before.i, false);
          }
        });
      if (col.limit && col.cards.length > col.limit) toast(`${col.name} is over its limit of ${col.limit}`);
    }
  }
  var dragging = null;
  var boardEl = $2("#board");
  boardEl.addEventListener("dragstart", (e) => {
    const li = e.target.closest("[data-card]");
    if (!li) return;
    dragging = li.dataset.card;
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", dragging);
    requestAnimationFrame(() => li.classList.add("is-drag"));
  });
  boardEl.addEventListener("dragend", () => {
    dragging = null;
    $$2(".is-drag, .is-target", boardEl).forEach((x) => x.classList.remove("is-drag", "is-target"));
    $2(".kb-ghost", boardEl)?.remove();
  });
  var ghost = document.createElement("li");
  ghost.className = "kb-ghost";
  ghost.setAttribute("aria-hidden", "true");
  boardEl.addEventListener("dragover", (e) => {
    const listEl = e.target.closest("[data-drop]");
    if (!listEl || !dragging) return;
    e.preventDefault();
    $$2(".is-target", boardEl).forEach((x) => x !== listEl && x.classList.remove("is-target"));
    listEl.classList.add("is-target");
    const after = [...listEl.querySelectorAll("[data-card]:not(.is-drag)")].find(
      (li) => e.clientY < li.getBoundingClientRect().top + li.offsetHeight / 2
    );
    if (after) listEl.insertBefore(ghost, after);
    else listEl.append(ghost);
  });
  boardEl.addEventListener("drop", (e) => {
    const listEl = e.target.closest("[data-drop]");
    if (!listEl || !dragging) return;
    e.preventDefault();
    const items = [...listEl.children].filter((x) => x.matches("[data-card]:not(.is-drag)") || x === ghost);
    let index = items.indexOf(ghost);
    const col = B().cols.find((c) => c.id === listEl.dataset.drop);
    const shownCards = col.cards.filter((c) => shown(c) && c.id !== dragging);
    const anchor = shownCards[index];
    index = anchor ? col.cards.filter((c) => c.id !== dragging).indexOf(anchor) : col.cards.filter((c) => c.id !== dragging).length;
    moveCard(dragging, col.id, index);
  });
  boardEl.addEventListener("keydown", (e) => {
    const li = e.target.closest("[data-card]");
    if (!li || !e.altKey || !["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
    e.preventDefault();
    const id = li.dataset.card;
    const { col, i } = where(id);
    const cols = B().cols;
    const ci = cols.indexOf(col);
    if (e.key === "ArrowLeft" && ci > 0) moveCard(id, cols[ci - 1].id, cols[ci - 1].cards.length);
    else if (e.key === "ArrowRight" && ci < cols.length - 1) moveCard(id, cols[ci + 1].id, cols[ci + 1].cards.length);
    else if (e.key === "ArrowUp" && i > 0) moveCard(id, col.id, i - 1);
    else if (e.key === "ArrowDown" && i < col.cards.length - 1) moveCard(id, col.id, i + 1);
    else return;
    $2(`[data-open="${id}"]`, boardEl)?.focus();
  });
  document.addEventListener("click", (e) => {
    const add = e.target.closest("[data-add-card]");
    if (!add) return;
    let colId = add.dataset.addCard;
    if (!B().cols.some((c) => c.id === colId)) colId = B().cols[0].id;
    if (state.view !== "board") $2('#bViews [data-view="board"]').click();
    state.collapsed.delete(colId);
    if (state.collapsed.size) draw();
    const f = $2(`[data-addform="${colId}"]`, boardEl);
    f.hidden = false;
    $2(`[data-add-card="${colId}"]`, boardEl).hidden = true;
    $2("textarea", f).focus();
  });
  boardEl.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-addform]");
    if (!f) return;
    e.preventDefault();
    const title = $2("textarea", f).value.trim();
    if (!title) return $2("textarea", f).focus();
    const col = B().cols.find((c) => c.id === f.dataset.addform);
    col.cards.push(card(title, { who: [ME.id] }));
    draw();
    live(`${title} added to ${col.name}`);
    const again = $2(`[data-addform="${col.id}"]`, boardEl);
    again.hidden = false;
    $2(`[data-add-card="${col.id}"]`, boardEl).hidden = true;
    $2("textarea", again).focus();
  });
  boardEl.addEventListener("keydown", (e) => {
    const ta = e.target.closest("[data-addform] textarea");
    if (!ta) return;
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      ta.form.requestSubmit();
    } else if (e.key === "Escape") ta.form.querySelector("[data-addcancel]").click();
  });
  boardEl.addEventListener("click", (e) => {
    const cancel = e.target.closest("[data-addcancel]");
    if (cancel) {
      const f = cancel.closest("[data-addform]");
      f.hidden = true;
      $2(`[data-add-card="${f.dataset.addform}"]`, boardEl).hidden = false;
      $2(`[data-add-card="${f.dataset.addform}"]`, boardEl).focus();
      return;
    }
    if (e.target.closest("#bNewCol")) {
      const name = "New column";
      const id = `c${Date.now().toString(36)}`;
      B().cols.push({ id, name, cards: [] });
      draw();
      renameCol(id);
      return;
    }
    const open2 = e.target.closest("[data-open]");
    if (open2) return edit(open2.dataset.open);
    const act = e.target.closest("[data-colact]");
    if (!act) return;
    const colEl = act.closest("[data-col]");
    const col = B().cols.find((c) => c.id === colEl.dataset.col);
    const a = act.dataset.colact;
    if (a === "rename") renameCol(col.id);
    else if (a === "limit") {
      const head = $2(".kb-ch", colEl);
      render(
        head,
        html3`<form class="kb-limit" data-limit="${col.id}">
        <label for="kl-${col.id}">Most cards in ${col.name}</label
        ><input
          class="form-control form-control-sm"
          type="number"
          min="0"
          max="50"
          id="kl-${col.id}"
          value="${col.limit || ""}"
          placeholder="No limit"
        /><button type="submit" class="btn btn-accent btn-sm">Set</button>
      </form>`
      );
      $2("input", head).focus();
    } else if (a === "sort") {
      const before = col.cards.slice();
      col.cards.sort((x, y) => (x.due || Infinity) - (y.due || Infinity));
      draw();
      toast(`${col.name} sorted by due date`, {
        undo: () => {
          col.cards = before;
          draw();
        }
      });
    } else if (a === "fold") {
      if (state.collapsed.has(col.id)) state.collapsed.delete(col.id);
      else state.collapsed.add(col.id);
      draw();
    } else if (a === "clear") {
      const before = col.cards.slice();
      col.cards = [];
      draw();
      toast(`${plural(before.length, "card")} archived from ${col.name}`, {
        undo: () => {
          col.cards = before;
          draw();
        }
      });
    } else if (a === "delete") {
      const i = B().cols.indexOf(col);
      const target = B().cols[i === 0 ? 1 : i - 1];
      B().cols.splice(i, 1);
      target.cards.push(...col.cards);
      draw();
      toast(`${col.name} deleted${col.cards.length ? `, its cards moved to ${target.name}` : ""}`, {
        undo: () => {
          target.cards.splice(target.cards.length - col.cards.length, col.cards.length);
          B().cols.splice(i, 0, col);
          draw();
        }
      });
    }
  });
  function renameCol(id) {
    const col = B().cols.find((c) => c.id === id);
    const h = $2(`[data-col="${id}"] h3`, boardEl);
    render(
      h,
      html3`<label class="visually-hidden" for="kr-${id}">Column name</label
      ><input class="form-control form-control-sm kb-rename" id="kr-${id}" value="${col.name}" maxlength="30" />`
    );
    const input = $2("input", h);
    input.focus();
    input.select();
    const done = (save) => {
      if (save && input.value.trim()) col.name = input.value.trim();
      draw();
      $2(`[data-col="${id}"] .kb-ch .dropdown button`, boardEl)?.focus();
    };
    input.addEventListener("keydown", (e) => {
      if (e.key === "Enter") done(true);
      else if (e.key === "Escape") done(false);
    });
    input.addEventListener("blur", () => done(true), { once: true });
  }
  boardEl.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-limit]");
    if (!f) return;
    e.preventDefault();
    const col = B().cols.find((c) => c.id === f.dataset.limit);
    const n = Number($2("input", f).value);
    col.limit = n > 0 ? n : void 0;
    draw();
    toast(col.limit ? `${col.name} limited to ${col.limit} cards` : `${col.name} has no limit now`);
  });
  var modal = Modal.getOrCreateInstance($2("#bCard"));
  var open = null;
  var draft = null;
  function edit(id) {
    open = where(id);
    draft = JSON.parse(JSON.stringify({ ...open.c, due: open.c.due ? open.c.due.getTime() : null }));
    $2("#bcTitle").value = draft.title;
    $2("#bcDesc").value = draft.desc;
    $2("#bcDesc").dispatchEvent(new Event("input"));
    render($2("#bcCol"), html3`${B().cols.map((c) => html3`<option value="${c.id}">${c.name}</option>`)}`);
    $2("#bcCol").value = open.col.id;
    $2("#bcPri").value = draft.pri;
    $2("#bcDue").value = draft.due ? new Date(draft.due).toLocaleDateString("sv-SE") : "";
    render(
      $2("#bcWho"),
      html3`${TEAM.filter((p) => !["invited", "suspended"].includes(p.status)).map(
        (p) => html3`<input
            type="checkbox"
            class="btn-check"
            id="bw-${p.id}"
            value="${p.id}"
            ${draft.who.includes(p.id) ? dom3.raw("checked") : ""}
          /><label class="kb-chip" for="bw-${p.id}" title="${p.name}">${face(p, "av-xs")}<span>${p.first}</span></label>`
      )}`
    );
    render(
      $2("#bcLabels"),
      html3`${LABELS.map(
        (l) => html3`<input
            type="checkbox"
            class="btn-check"
            id="bl-${l.id}"
            value="${l.id}"
            ${draft.labels.includes(l.id) ? dom3.raw("checked") : ""}
          /><label class="kb-chip lab-${l.c}" for="bl-${l.id}"><i class="mail-dot" aria-hidden="true"></i><span>${l.name}</span></label>`
      )}`
    );
    shapes.apply($2("#bcWho"));
    drawCheck();
    drawComments();
    $2("#bcForm").classList.remove("was-validated");
    modal.show();
  }
  function drawCheck() {
    const done = draft.check.filter((x) => x.done).length;
    const pct = draft.check.length ? Math.round(done / draft.check.length * 100) : 0;
    $2("#bcCheckN").textContent = draft.check.length ? `${done} of ${draft.check.length}` : "No items yet";
    $2("#bcBar").setAttribute("aria-valuenow", String(pct));
    $2("#bcBar .progress-bar").style.setProperty("--w", `${pct}%`);
    render(
      $2("#bcCheck"),
      html3`${draft.check.map(
        (x, i) => html3`<li>
          <div class="form-check">
            <input class="form-check-input" type="checkbox" id="bci-${i}" data-ci="${i}" ${x.done ? dom3.raw("checked") : ""} /><label
              class="form-check-label"
              for="bci-${i}"
              >${x.t}</label
            >
          </div>
          <button type="button" class="btn btn-light btn-icon btn-sm" data-cdel="${i}" aria-label="Remove ${x.t}">${icon("x")}</button>
        </li>`
      )}`
    );
  }
  function drawComments() {
    render(
      $2("#bcComments"),
      draft.comments.length ? html3`${draft.comments.map((c) => {
        const p = person(c.by);
        return html3`<li>
            ${face(p, "av-sm")}
            <div>
              <p><b>${p === ME ? "You" : p.name}</b><small>${c.ago}</small></p>
              <p>${c.text}</p>
            </div>
          </li>`;
      })}` : html3`<li class="kb-none">No comments yet</li>`
    );
    shapes.apply($2("#bcComments"));
  }
  $2("#bcCheck").addEventListener("change", (e) => {
    const i = e.target.dataset.ci;
    if (i === void 0) return;
    draft.check[Number(i)].done = e.target.checked;
    drawCheck();
    $2(`#bci-${i}`).focus();
  });
  $2("#bcCheck").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cdel]");
    if (!b) return;
    draft.check.splice(Number(b.dataset.cdel), 1);
    drawCheck();
    $2("#bcItem").focus();
  });
  var addItem = () => {
    const t = $2("#bcItem").value.trim();
    if (!t) return;
    draft.check.push({ t, done: false });
    $2("#bcItem").value = "";
    drawCheck();
    $2("#bcItem").focus();
  };
  $2("#bcItemAdd").addEventListener("click", addItem);
  $2("#bcItem").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      addItem();
    }
  });
  $2("#bcCommentAdd").addEventListener("click", () => {
    const t = $2("#bcComment").value.trim();
    if (!t) return $2("#bcComment").focus();
    draft.comments.push({ by: ME.id, text: t, ago: "Just now" });
    $2("#bcComment").value = "";
    $2("#bcComment").dispatchEvent(new Event("input"));
    drawComments();
  });
  $2("#bcForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (!$2("#bcTitle").value.trim()) {
      $2("#bcForm").classList.add("was-validated");
      $2("#bcTitle").focus();
      return;
    }
    const c = open.c;
    const before = JSON.parse(JSON.stringify({ ...c, due: c.due ? c.due.getTime() : null }));
    Object.assign(c, {
      title: $2("#bcTitle").value.trim(),
      desc: $2("#bcDesc").value.trim(),
      pri: $2("#bcPri").value,
      due: $2("#bcDue").value ? /* @__PURE__ */ new Date(`${$2("#bcDue").value}T00:00`) : null,
      who: $$2("#bcWho input:checked").map((x) => x.value),
      labels: $$2("#bcLabels input:checked").map((x) => x.value),
      check: draft.check,
      comments: draft.comments
    });
    modal.hide();
    if ($2("#bcCol").value !== open.col.id)
      moveCard(c.id, $2("#bcCol").value, B().cols.find((x) => x.id === $2("#bcCol").value).cards.length, false);
    draw();
    toast(`Saved: ${c.title}`, {
      undo: () => {
        Object.assign(c, { ...before, due: before.due ? new Date(before.due) : null });
        draw();
      }
    });
  });
  $2("#bcDelete").addEventListener("click", () => {
    const { col, i, c } = open;
    col.cards.splice(i, 1);
    modal.hide();
    draw();
    toast(`Deleted: ${c.title}`, {
      undo: () => {
        col.cards.splice(i, 0, c);
        draw();
      }
    });
  });
  $2("#bCard").addEventListener("shown.bs.modal", () => {
    shapes.apply($2("#bCard"));
    $2("#bcTitle").focus();
  });
  var askBoard = new URLSearchParams(window.location.search).get("board");
  if (askBoard && BOARDS[askBoard]) {
    state.board = askBoard;
    $2("#bBoard").value = askBoard;
  }
  draw();
})();
