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
    const first2 = name.split(" ")[0];
    return {
      id: `C${1201 + i}`,
      name,
      first: first2,
      email: `${first2.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}.${name.split(" ")[1].normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}@example.com`,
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
    const who2 = CUSTOMERS[BAG[Math.floor(r() * BAG.length)]];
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
      who: who2,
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
  var time = (d) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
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
    const first2 = name.split(" ")[0];
    return {
      id: `u${i + 1}`,
      name,
      first: first2,
      email: `${first2.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}@northwind.store`,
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
    const av = html2`<span class="av ${size} tone-${p.i % 5 + 1}" data-shape="${SHAPES[p.i % 3]}" aria-hidden="true"
    >${dom2.initials(p.name)}</span
  >`;
    return dot ? html2`<span class="av-wrap av-${p.status === "online" ? "on" : p.status === "busy" ? "busy" : p.status === "away" ? "away" : "off"}"
        >${av}</span
      >` : av;
  };

  // src/js/apps/files.js
  var { dom: dom3, toast } = window.Ombri;
  var { $, html: html3, render, icon } = dom3;
  var FILE_ICON = { pdf: "file-text", image: "image", sheet: "file-spreadsheet" };
  var KIND = { pdf: "PDF document", image: "Picture", sheet: "Spreadsheet" };
  function saveFile(f) {
    const text = `Ombri sample attachment

${f.name} (${f.size}) is part of the demo data. In your app this button downloads the real file.
`;
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${f.name}.txt` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    toast(`${f.name} saved as a sample`);
  }
  function face2(f) {
    if (f.kind === "image") return html3`<div class="fp-img" aria-hidden="true"><i></i><i></i><i></i></div>`;
    if (f.kind === "sheet")
      return html3`<div class="fp-sheet" aria-hidden="true">
      ${Array.from({ length: 36 }, (_, i) => html3`<i class="${i < 6 ? "h" : ""}"></i>`)}
    </div>`;
    return html3`<div class="fp-doc" aria-hidden="true"><b></b>${Array.from({ length: 9 }, () => html3`<i></i>`)}</div>`;
  }
  function openFile(modal, f, from = "") {
    render(
      $(".modal-body", modal),
      html3`<div class="fp">
      <div class="fp-page">${face2(f)}</div>
      <div class="fp-meta">
        <span class="mail-fi ${f.kind}" aria-hidden="true">${icon(FILE_ICON[f.kind])}</span>
        <span class="fp-t"><b>${f.name}</b><small>${KIND[f.kind] || "File"} · ${f.size}${from ? ` \xB7 ${from}` : ""}</small></span>
      </div>
    </div>`
    );
    render($(".modal-title", modal), f.name);
    $("[data-file-save]", modal).onclick = () => saveFile(f);
    window.bootstrap.Modal.getOrCreateInstance(modal).show();
  }

  // src/js/apps/ui.js
  var { $: $2, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/email.js
  var { dom: dom4, toast: toast2, shapes, initTips } = window.Ombri;
  var { $: $3, $$: $$2, html: html4, render: render2, icon: icon2, esc } = dom4;
  var { Offcanvas, Modal } = window.bootstrap;
  var OUT = (name, email, i) => ({ name, first: name.split(" ")[0], email, i });
  var C = (n) => OUT(CUSTOMERS[n].name, CUSTOMERS[n].email, CUSTOMERS[n].i);
  var T = (n) => TEAM[n];
  var SUP = {
    linen: OUT("Ingrid Holm", "ingrid@linenandloom.example", 7),
    fjord: OUT("Erik Dahl", "erik@fjordwood.example", 3),
    post: OUT("Swiftpost Business", "business@swiftpost.example", 2),
    pay: OUT("Northwind Payments", "payouts@payments.example", 1),
    harbour: OUT("Daniel Price", "accounts@harbourinteriors.example", 4),
    fjeld: OUT("Sigrid Aas", "purchasing@fjeldhotels.example", 0),
    atelier: OUT("Mateo Ricci", "mateo@atelier-rousseau.example", 6),
    spam1: OUT("Prize Desk", "winner@prize-desk.example", 9),
    spam2: OUT("Growth Hackers", "hello@growth-fast.example", 8)
  };
  var LABELS = [
    { id: "orders", name: "Orders", c: 1 },
    { id: "suppliers", name: "Suppliers", c: 2 },
    { id: "team", name: "Team", c: 3 },
    { id: "finance", name: "Finance", c: 4 },
    { id: "marketing", name: "Marketing", c: 5 }
  ];
  var at = (daysAgo, h, m = 0) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - daysAgo, h, m);
  var pdf = (name, size) => ({ name, size, kind: "pdf" });
  var pic = (name, size) => ({ name, size, kind: "image" });
  var sheet = (name, size) => ({ name, size, kind: "sheet" });
  var seq = 0;
  var mail = (folder, from, subject, date, lines, o = {}) => ({
    id: `m${++seq}`,
    folder,
    from,
    to: o.to || [ME],
    subject,
    date,
    unread: !!o.unread,
    starred: !!o.star,
    important: !!o.important,
    labels: o.labels || [],
    files: o.files || [],
    earlier: o.earlier || [],
    body: lines.map((l) => l.replace("{f}", from.first)),
    when: o.when
  });
  var MAIL = [
    mail(
      "inbox",
      C(3),
      "Where is my order #4928?",
      at(0, 9, 42),
      [
        "Hello,",
        "I ordered the linen throw and two cedar candles on Tuesday and the tracking page still says the parcel is being prepared. It is a present for Saturday, so I am getting a little nervous.",
        "Could you tell me when it will be sent?",
        "Many thanks,\n{f}"
      ],
      {
        unread: true,
        important: true,
        labels: ["orders"]
      }
    ),
    mail(
      "inbox",
      SUP.linen,
      "Quote for 400 waffle bath towels",
      at(0, 8, 15),
      [
        "Hi Alex,",
        "As promised, the quote for 400 waffle bath towels in sand and moss is attached. The price holds until 15 January, and we can ship from our mill in eight working days.",
        "If you confirm before Christmas we can add the embroidered loop at no extra cost.",
        "Best wishes,\nIngrid"
      ],
      {
        unread: true,
        star: true,
        labels: ["suppliers"],
        files: [pdf("Quote-Q-2291-Northwind.pdf", "184 KB"), pic("Waffle-towel-colours.jpg", "1.2 MB")]
      }
    ),
    mail(
      "inbox",
      T(1),
      "Rota for the Christmas week",
      at(0, 7, 58),
      [
        "Hi all,",
        "Here is the rota for 22 to 31 December. The warehouse closes at 14:00 on the 24th and opens again on the 27th. Support is covered every day except Christmas Day.",
        "Please tell me by Monday if anything does not work for you.",
        "Mia"
      ],
      {
        unread: true,
        labels: ["team"],
        files: [sheet("Rota-Christmas-2026.xlsx", "42 KB")],
        earlier: [{ from: T(4), date: at(1, 16, 20), body: ["Can I swap my 28 December shift with Noor? She said yes already.", "Jordan"] }]
      }
    ),
    mail(
      "inbox",
      C(8),
      "Broken candle jar in my parcel",
      at(0, 7, 12),
      [
        "Hi,",
        "My order arrived this morning but one of the cedar candles is broken, the glass jar cracked in two. Photo attached. The box looked fine from the outside.",
        "Could you send a new one? I do not need the broken one back, I hope.",
        "Thanks,\n{f}"
      ],
      {
        unread: true,
        important: true,
        labels: ["orders"],
        files: [pic("IMG_2041.jpg", "2.4 MB")]
      }
    ),
    mail(
      "inbox",
      T(8),
      "November VAT return ready to check",
      at(1, 17, 5),
      [
        "Hi Alex,",
        "The VAT return for November is ready. Sales are up 14% on last year, so we owe a little more than in October. The figures and the working are in the spreadsheet.",
        "It is due to be filed by 7 January. Could you look before the 30th?",
        "Ben"
      ],
      {
        labels: ["finance"],
        files: [sheet("VAT-return-November-2026.xlsx", "88 KB"), pdf("VAT-summary.pdf", "64 KB")]
      }
    ),
    mail(
      "inbox",
      SUP.harbour,
      "Re: INV-2026-0179",
      at(1, 15, 30),
      [
        "Hi,",
        "Our accounts system lost the PDF of invoice INV-2026-0179. Could you send it again? We will pay it this week.",
        "Kind regards,\nDaniel Price\nHarbour Interiors"
      ],
      {
        labels: ["finance"],
        earlier: [
          {
            from: ME,
            date: at(6, 10, 0),
            body: [
              "Hello Daniel,",
              "A gentle note that INV-2026-0179 was due on 14 December. You can pay by bank transfer using the reference on the invoice.",
              "Thank you,\nAlex"
            ]
          }
        ]
      }
    ),
    mail(
      "inbox",
      SUP.post,
      "Collection booked for Monday 21 December",
      at(1, 12, 4),
      [
        "Your collection is booked.",
        "Date: Monday 21 December, between 15:00 and 18:00\nParcels: 64\nPallets: 2",
        "Please have the parcels labelled and ready at the loading bay."
      ],
      { labels: ["orders"] }
    ),
    mail(
      "inbox",
      T(11),
      "January sale emails, draft for review",
      at(1, 10, 45),
      [
        "Hi Alex,",
        "Draft of the three January sale emails is attached: the early access note for loyal customers on the 2nd, the launch on the 4th and the last call on the 11th.",
        "I kept discounts at 20% on home and 30% on apparel. Happy to change.",
        "Chlo\xE9"
      ],
      {
        star: true,
        labels: ["marketing"],
        files: [pdf("January-sale-emails.pdf", "1.8 MB")]
      }
    ),
    mail(
      "inbox",
      T(3),
      "New product photos are in the shared folder",
      at(2, 16, 10),
      [
        "The spring collection photos are done, 48 pictures in all, already cut to the shop sizes. I also redid the ash bookshelf ones because the old ones looked too yellow.",
        "Sara"
      ],
      {
        labels: ["team"],
        files: [pic("spring-cover.jpg", "3.1 MB")]
      }
    ),
    mail(
      "inbox",
      C(12),
      "Gift wrapping for a corporate order of 60",
      at(2, 11, 22),
      [
        "Hello,",
        "We would like to order 60 cedar candles as client presents, each wrapped with a small card. Is that something you can do, and how long would it take?",
        "Best,\n{f}"
      ],
      {
        unread: true,
        labels: ["orders"]
      }
    ),
    mail(
      "inbox",
      SUP.fjord,
      "Ash bookshelf restock delayed by a week",
      at(3, 14, 2),
      [
        "Hi Alex,",
        "I am sorry, the kiln for the ash boards broke down and the 24 bookshelves will leave us on 6 January instead of 30 December.",
        "We will take 5% off the order for the wait.",
        "Erik"
      ],
      {
        important: true,
        labels: ["suppliers"]
      }
    ),
    mail(
      "inbox",
      T(10),
      "Checkout speed report",
      at(3, 9, 30),
      [
        "Checkout now loads in 1.4 seconds on phones, down from 2.3. Card payments fail less often too (0.8% instead of 1.9%). Full report attached.",
        "Kenji"
      ],
      {
        labels: ["team"],
        files: [pdf("Checkout-speed-December.pdf", "520 KB")]
      }
    ),
    mail(
      "inbox",
      C(5),
      "Thank you for the lovely throw",
      at(4, 20, 14),
      [
        "Just wanted to say the wool throw is even nicer than in the pictures. My mum loved it. I will be back for the cushions!",
        "Kind regards,\n{f}"
      ],
      { labels: ["orders"] }
    ),
    mail(
      "inbox",
      SUP.fjeld,
      "Trade account for our three hotels",
      at(4, 13, 0),
      [
        "Hello,",
        "Fjeld Hotel Group would like to open a trade account for our hotels in Bergen, \xC5lesund and Troms\xF8. We buy about 300 bath sets and 150 throws each year.",
        "What payment terms can you offer?",
        "Sigrid Aas\nPurchasing"
      ],
      {
        star: true,
        labels: ["finance"]
      }
    ),
    mail(
      "inbox",
      T(5),
      "Refunds waiting for your OK (3)",
      at(5, 15, 40),
      [
        "Three refunds are over my $200 limit and need your OK: #4890 ($240), #4871 ($312) and #4866 ($205). All three are returned and checked.",
        "Noor"
      ],
      { labels: ["orders"] }
    ),
    mail(
      "inbox",
      SUP.pay,
      "Your payout of $8,412.60 is on its way",
      at(5, 6, 0),
      [
        "Your payout for 12 to 18 December is on its way to the account ending 0000.",
        "Sales: $9,102.40\nRefunds: \u2212$412.80\nFees: \u2212$277.00\nPayout: $8,412.60"
      ],
      { labels: ["finance"] }
    ),
    mail(
      "inbox",
      T(2),
      "Trade fair in Frankfurt, travel plan",
      at(6, 11, 11),
      [
        "Hi Alex,",
        "Travel plan for the home fair attached. I booked the train to save money and the hotel is a 10 minute walk from the halls. I have meetings with six makers so far.",
        "Leo"
      ],
      {
        labels: ["team"],
        files: [pdf("Frankfurt-trip.pdf", "230 KB")]
      }
    ),
    mail(
      "inbox",
      C(17),
      "Can I change my delivery address?",
      at(7, 18, 30),
      ["Hi, I moved last week and just noticed my order still has my old address. Can you change it before it ships?", "Thanks,\n{f}"],
      { labels: ["orders"] }
    ),
    mail(
      "inbox",
      SUP.atelier,
      "Samples arrived, thank you",
      at(8, 10, 5),
      ["The samples arrived safely. The stoneware mugs are perfect for our caf\xE9; we will place the order in January.", "Mateo"],
      { labels: ["suppliers"] }
    ),
    mail(
      "inbox",
      T(4),
      "Weekend support handover",
      at(9, 17, 45),
      ["Handover for the weekend: 12 open tickets, two waiting on the carrier. The template for broken items is updated.", "Jordan"],
      { labels: ["team"] }
    ),
    mail(
      "inbox",
      C(21),
      "Do you ship to Canada?",
      at(11, 8, 50),
      ["Hello, do you ship to Canada and how much would postage be for a small lamp?", "Thank you"],
      {}
    ),
    mail(
      "inbox",
      T(6),
      "Stock count on Thursday",
      at(12, 14, 0),
      ["Reminder that we count stock on Thursday from 07:00. The shop stays open but orders will ship a day later.", "Tom"],
      { labels: ["team"] }
    ),
    mail(
      "sent",
      ME,
      "Re: Where is my order #4890?",
      at(1, 9, 5),
      ["Hello,", "Your refund of $240 is on its way and should reach your card in 3 to 5 working days.", "Best wishes,\nAlex"],
      { to: [C(9)] }
    ),
    mail(
      "sent",
      ME,
      "Order for 120 stoneware mugs",
      at(2, 12, 30),
      [
        "Hi Mateo,",
        "Please go ahead with 120 mugs in moss and sand, as quoted. Delivery to Leeds in the week of 11 January would be ideal.",
        "Thanks,\nAlex"
      ],
      { to: [SUP.atelier] }
    ),
    mail(
      "sent",
      ME,
      "Re: Christmas opening hours",
      at(4, 16, 0),
      ["Hi team, I put the opening hours on the website and in the order confirmation emails.", "Alex"],
      { to: [T(1), T(4)] }
    ),
    mail(
      "sent",
      ME,
      "Gentle reminder: INV-2026-0179",
      at(6, 10, 0),
      ["Hello Daniel,", "A gentle note that INV-2026-0179 was due on 14 December.", "Thank you,\nAlex"],
      { to: [SUP.harbour] }
    ),
    mail(
      "drafts",
      ME,
      "Trade terms for Fjeld Hotel Group",
      at(0, 10, 20),
      ["Hello Sigrid,", "Thank you for thinking of us. For a group your size we can offer 30 days to pay and"],
      { to: [SUP.fjeld] }
    ),
    mail("drafts", ME, "Year in numbers", at(2, 21, 0), ["Hi all, what a year. A few numbers before we break for Christmas:"], {
      to: [T(1), T(2), T(3)]
    }),
    mail("scheduled", ME, "Happy new year from Northwind", at(-12, 9, 0), ["Hello everyone, thank you for a wonderful year."], {
      to: [T(1), T(2), T(3), T(4)],
      when: at(-12, 9, 0)
    }),
    mail("scheduled", ME, "Reminder: stock count on Thursday", at(-3, 8, 0), ["Morning all, a reminder that we count stock tomorrow."], {
      to: [T(6), T(7)],
      when: at(-3, 8, 0)
    }),
    mail("archive", SUP.post, "Your December rates", at(15, 9, 0), ["Your business rates for December are attached."], {
      files: [pdf("Rates-December.pdf", "96 KB")]
    }),
    mail("archive", T(1), "Window display ideas", at(18, 11, 30), ["Three ideas for the January window, with sketches."], {
      labels: ["team"]
    }),
    mail("spam", SUP.spam1, "You have won a free cruise!!!", at(0, 3, 12), ["Click now to claim your prize before midnight."], {
      unread: true
    }),
    mail(
      "spam",
      SUP.spam2,
      "Grow your store traffic 900% this week",
      at(2, 4, 40),
      ["Our secret method sends thousands of visitors to any shop."],
      {}
    ),
    mail("trash", C(14), "Unsubscribe me please", at(5, 12, 0), ["Please take me off the newsletter."], {}),
    mail("trash", SUP.post, "Survey: how did we do?", at(9, 9, 0), ["Tell us about your last collection."], {})
  ];
  var FOLDERS = [
    ["inbox", "Inbox", "inbox"],
    ["starred", "Starred", "star"],
    ["important", "Important", "flag"],
    ["sent", "Sent", "send"],
    ["drafts", "Drafts", "file-pen-line"],
    ["scheduled", "Scheduled", "calendar-clock"],
    ["archive", "Archive", "archive"],
    ["spam", "Spam", "shield-alert"],
    ["trash", "Bin", "trash-2"]
  ];
  var CHIPS = [
    ["all", "All", () => true],
    ["unread", "Unread", (m) => m.unread],
    ["starred", "Starred", (m) => m.starred],
    ["files", "With files", (m) => m.files.length > 0]
  ];
  var SMART = {
    orders: ["Thanks, I\u2019ll look into it now.", "I\u2019ve sent a replacement today.", "Could you send your order number?"],
    suppliers: ["Thanks, that works for us.", "Could you do a better price for 500?", "Please hold the stock for us."],
    team: ["Looks good, thank you!", "Let\u2019s talk about it on Monday.", "Fine by me."],
    finance: ["Thanks, I\u2019ll look today.", "Approved.", "Could you send the details?"],
    marketing: ["Love it, go ahead.", "Can we try 25% on home?", "Let\u2019s review it together."],
    none: ["Thank you!", "I\u2019ll get back to you soon.", "Sounds good."]
  };
  var TEMPLATES = [
    [
      "Order is on its way",
      "Your order is on its way",
      "<p>Hello,</p><p>Good news: your order left our warehouse today and should reach you in 2 to 3 working days. You will get a tracking link from the carrier.</p><p>Best wishes,<br>Alex</p>"
    ],
    [
      "Sorry it arrived broken",
      "A replacement for your order",
      "<p>Hello,</p><p>I\u2019m so sorry it arrived broken. A replacement goes out today, and there is no need to send the broken one back.</p><p>Best wishes,<br>Alex</p>"
    ],
    [
      "Payment reminder",
      "A gentle payment reminder",
      "<p>Hello,</p><p>A gentle note that your invoice is now due. You can pay by bank transfer using the reference on the invoice.</p><p>Thank you,<br>Alex</p>"
    ]
  ];
  var state = { folder: "inbox", label: "", chip: "all", q: "", sort: "new", page: 0, open: null, cursor: 0, picked: /* @__PURE__ */ new Set() };
  var PER = 12;
  var mailEl = $3("#mail");
  var nav = Offcanvas.getOrCreateInstance($3("#mNav"));
  var narrow = () => window.matchMedia("(width < 768px)").matches;
  var today = (d) => d.toDateString() === TODAY.toDateString();
  var stamp = (d) => today(d) ? time(d) : when(d);
  var full = (d) => `${d.toLocaleDateString("en-GB", { weekday: "short", day: "numeric", month: "short", year: "numeric" })}, ${time(d)}`;
  var lab = (id) => LABELS.find((l) => l.id === id);
  var labTag = (id) => html4`<span class="mail-lab lab-${lab(id).c}">${lab(id).name}</span>`;
  var who = (p) => p === ME ? "Me" : p.name;
  var fileIcon = { pdf: "file-text", image: "image", sheet: "file-spreadsheet" };
  var pick = (m) => m.from === ME ? m.to[0] : m.from;
  var faceOf = (p, size = "av-sm") => TEAM.includes(p) ? face(p, size) : html4`<span class="av ${size} tone-${p.i % 5 + 1}" data-shape="${["clover", "flower", "cookie"][p.i % 3]}" aria-hidden="true"
        >${dom4.initials(p.name)}</span
      >`;
  function inFolder(m, f = state.folder) {
    if (state.label) return m.labels.includes(state.label) && !["trash", "spam"].includes(m.folder);
    if (f === "starred") return m.starred && !["trash", "spam"].includes(m.folder);
    if (f === "important") return m.important && !["trash", "spam"].includes(m.folder);
    return m.folder === f;
  }
  function list() {
    const q = fold(state.q.trim());
    const pool = MAIL.filter(
      (m) => inFolder(m) && (!q || fold(`${m.subject} ${who(m.from)} ${m.from.email} ${m.to.map((t) => t.name).join(" ")} ${m.body.join(" ")}`).includes(q))
    );
    const shown = pool.filter(CHIPS.find(([k]) => k === state.chip)[2]);
    shown.sort(
      (a, b) => state.sort === "old" ? a.date - b.date : state.sort === "unread" ? b.unread - a.unread || b.date - a.date : b.date - a.date
    );
    return { pool, shown };
  }
  function drawNav() {
    const unread = (f) => MAIL.filter((m) => inFolder(m, f) && m.unread).length;
    const saved = state.label;
    state.label = "";
    render2(
      $3("#mFolders"),
      html4`${FOLDERS.map(([id, name, ic]) => {
        const n = id === "drafts" || id === "scheduled" ? MAIL.filter((m) => m.folder === id).length : unread(id);
        return html4`<li>
        <button type="button" class="mail-f" data-folder="${id}" aria-current="${!saved && state.folder === id ? "true" : "false"}">
          ${icon2(ic)}<span>${name}</span>${n ? html4`<small>${n}</small>` : ""}
        </button>
      </li>`;
      })}`
    );
    state.label = saved;
    render2(
      $3("#mLabels"),
      html4`${LABELS.map((l) => {
        const n = MAIL.filter((m) => m.labels.includes(l.id) && m.unread && !["trash", "spam"].includes(m.folder)).length;
        return html4`<li>
        <button type="button" class="mail-f" data-label="${l.id}" aria-current="${state.label === l.id ? "true" : "false"}">
          <i class="mail-dot lab-${l.c}" aria-hidden="true"></i><span>${l.name}</span>${n ? html4`<small>${n}</small>` : ""}
        </button>
      </li>`;
      })}`
    );
    const labelMenu = (attr) => html4`<span class="dropdown-header">Label as</span
      >${LABELS.map((l) => html4`<button type="button" class="dropdown-item" ${dom4.raw(attr)}="${l.id}"><i class="mail-dot lab-${l.c}" aria-hidden="true"></i>${l.name}</button>`)}`;
    render2($3("#mBulkLabels"), labelMenu("data-bulk-label"));
    render2($3("#mOneLabels"), labelMenu("data-one-label"));
  }
  function go(folder, label2 = "") {
    state.folder = folder;
    state.label = label2;
    state.page = 0;
    state.chip = "all";
    state.picked.clear();
    state.cursor = 0;
    nav.hide();
    paint();
    closeMail();
  }
  $3("#mNav").addEventListener("click", (e) => {
    const f = e.target.closest("[data-folder]");
    const l = e.target.closest("[data-label]");
    if (f) go(f.dataset.folder);
    else if (l) go("inbox", l.dataset.label);
  });
  function paint() {
    const { pool, shown } = list();
    const pages = Math.max(1, Math.ceil(shown.length / PER));
    state.page = Math.min(state.page, pages - 1);
    const rows = shown.slice(state.page * PER, state.page * PER + PER);
    const title = state.label ? lab(state.label).name : FOLDERS.find(([id]) => id === state.folder)[1];
    $3("#mListH").textContent = title;
    const unread = pool.filter((m) => m.unread).length;
    $3("#mListN").textContent = `${plural(pool.length, "message")}${unread ? `, ${unread} unread` : ""}`;
    render2(
      $3("#mChips"),
      html4`${CHIPS.map(([k, label2, test]) => html4`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">${label2}<small>${pool.filter(test).length}</small></button>`)}`
    );
    render2(
      $3("#mRows"),
      rows.length ? html4`${rows.map((m, i) => {
        const p = pick(m);
        const extra = m.earlier.length ? html4`<b class="mail-n">${m.earlier.length + 1}</b>` : "";
        return html4`<li
            class="mail-row ${m.unread ? "is-unread" : ""} ${state.open === m ? "is-open" : ""} ${state.picked.has(m.id) ? "is-picked" : ""} ${state.cursor === i ? "is-cursor" : ""}"
            data-id="${m.id}"
          >
            <span class="form-check m-0"
              ><input
                class="form-check-input"
                type="checkbox"
                id="mc-${m.id}"
                data-pick="${m.id}"
                ${state.picked.has(m.id) ? dom4.raw("checked") : ""}
              /><label class="visually-hidden" for="mc-${m.id}">Select: ${m.subject}</label></span
            >
            <button type="button" class="mail-star" data-star="${m.id}" aria-pressed="${m.starred}">
              ${icon2("star")}<span class="visually-hidden">Star: ${m.subject}</span>
            </button>
            ${faceOf(p)}
            <button type="button" class="mail-open-b" data-open="${m.id}">
              <span class="mail-who"
                >${m.folder === "sent" || m.folder === "drafts" || m.folder === "scheduled" ? `To ${m.to.map(who).join(", ")}` : who(m.from)}${extra}</span
              >
              <time class="mail-t" datetime="${m.date.toISOString()}"
                >${m.folder === "scheduled" ? `${when(m.when)}, ${time(m.when)}` : stamp(m.date)}</time
              >
              <span class="mail-s"
                >${m.folder === "drafts" ? html4`<em>Draft</em> ` : ""}${m.important ? html4`<span class="mail-imp">${icon2("flag")}<span class="visually-hidden">Important.</span></span>` : ""}${m.subject}</span
              >
              <span class="mail-p">${m.body.join(" ").replace(/\n/g, " ")}</span>
              ${m.labels.length || m.files.length ? html4`<span class="mail-meta">${m.labels.map(labTag)}${m.files.length ? html4`<span class="mail-clip">${icon2("paperclip")}${m.files.length}<span class="visually-hidden"> files</span></span>` : ""}</span>` : ""}
              ${m.unread ? html4`<span class="visually-hidden">Unread.</span>` : ""}
            </button>
          </li>`;
      })}` : html4`<li class="empty mail-empty">
          <span class="empty-pic" data-scene="${state.q ? "search" : "box"}"></span>
          <h3>${state.q ? "Nothing matches" : `${title} is empty`}</h3>
          <p>
            ${state.q ? "Try other words, or another folder." : state.chip !== "all" ? "Try showing all messages." : "Nothing here right now."}
          </p>
        </li>`
    );
    shapes.apply($3("#mRows"));
    const from = shown.length ? state.page * PER + 1 : 0;
    $3("#mRange").textContent = `${from}\u2013${Math.min(shown.length, (state.page + 1) * PER)} of ${shown.length}`;
    $3("#mPrev").disabled = state.page === 0;
    $3("#mNext").disabled = state.page >= pages - 1;
    const ids = rows.map((m) => m.id);
    const n = ids.filter((id) => state.picked.has(id)).length;
    $3("#mAll").checked = n > 0 && n === ids.length;
    $3("#mAll").indeterminate = n > 0 && n < ids.length;
    $3("#mPicked").textContent = state.picked.size ? `${state.picked.size} selected` : "";
    $3("#mBulk").classList.toggle("has-picked", state.picked.size > 0);
    $$2("#mBulkActs button").forEach((b) => b.disabled = !state.picked.size);
    const spam = $3('[data-bulk="spam"]');
    spam.setAttribute("aria-label", state.folder === "spam" ? "Not spam" : "Report selected as spam");
    drawNav();
    return rows;
  }
  var rowsNow = () => {
    const { shown } = list();
    return shown.slice(state.page * PER, state.page * PER + PER);
  };
  $3("#mRows").addEventListener("click", (e) => {
    const star = e.target.closest("[data-star]");
    const open = e.target.closest("[data-open]");
    if (star) {
      const m = MAIL.find((x) => x.id === star.dataset.star);
      m.starred = !m.starred;
      paint();
      if (state.open === m) drawOpen();
      $3(`[data-star="${m.id}"]`)?.focus();
    } else if (open) openMail(MAIL.find((x) => x.id === open.dataset.open));
  });
  $3("#mRows").addEventListener("change", (e) => {
    const id = e.target.dataset.pick;
    if (!id) return;
    if (e.target.checked) state.picked.add(id);
    else state.picked.delete(id);
    paint();
    $3(`[data-pick="${id}"]`)?.focus();
  });
  $3("#mAll").addEventListener("change", (e) => {
    rowsNow().forEach((m) => e.target.checked ? state.picked.add(m.id) : state.picked.delete(m.id));
    paint();
  });
  $3("#mChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]");
    if (!b) return;
    state.chip = b.dataset.chip;
    state.page = 0;
    paint();
    $3(`#mChips [data-chip="${state.chip}"]`).focus();
  });
  var typing;
  $3("#mQ").addEventListener("input", (e) => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      state.q = e.target.value;
      state.page = 0;
      paint();
    }, 120);
  });
  $3("#mSort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    paint();
  });
  $3("#mPrev").addEventListener("click", () => {
    state.page -= 1;
    paint();
  });
  $3("#mNext").addEventListener("click", () => {
    state.page += 1;
    paint();
  });
  $3("#mRefresh").addEventListener("click", (e) => {
    const b = e.currentTarget;
    b.classList.add("is-spin");
    setTimeout(() => {
      b.classList.remove("is-spin");
      toast2("No new mail since 09:42");
    }, 700);
  });
  var NAMES2 = { archive: "Archived", trash: "Moved to the bin", spam: "Marked as spam", inbox: "Moved to the inbox" };
  function move(ms, to) {
    if (!ms.length) return;
    const before = ms.map((m) => m.folder);
    const forever = to === "trash" && ms.every((m) => m.folder === "trash");
    if (forever) {
      ms.forEach((m) => MAIL.splice(MAIL.indexOf(m), 1));
    } else ms.forEach((m) => m.folder = to);
    if (ms.includes(state.open)) stepAfterMove();
    ms.forEach((m) => state.picked.delete(m.id));
    paint();
    const what = ms.length === 1 ? "Conversation" : plural(ms.length, "conversation");
    if (forever) toast2(`${what} deleted for good`);
    else
      toast2(`${what} ${NAMES2[to].toLowerCase()}`, {
        undo: () => {
          ms.forEach((m, i) => m.folder = before[i]);
          paint();
        }
      });
  }
  function stepAfterMove() {
    const rows = rowsNow();
    const i = rows.indexOf(state.open);
    const next = rows[i + 1] || rows[i - 1];
    if (next && !narrow()) openMail(next, false);
    else closeMail();
  }
  function mark(ms, unread) {
    ms.forEach((m) => m.unread = unread);
    paint();
    toast2(`${ms.length === 1 ? "Conversation" : plural(ms.length, "conversation")} marked as ${unread ? "unread" : "read"}`);
  }
  function label(ms, id) {
    const add = !ms.every((m) => m.labels.includes(id));
    ms.forEach((m) => {
      m.labels = add ? [.../* @__PURE__ */ new Set([...m.labels, id])] : m.labels.filter((x) => x !== id);
    });
    paint();
    if (ms.includes(state.open)) drawOpen();
    toast2(`${add ? "Label added" : "Label taken off"}: ${lab(id).name}`);
  }
  var pickedMail = () => MAIL.filter((m) => state.picked.has(m.id));
  $3("#mBulk").addEventListener("click", (e) => {
    const b = e.target.closest("[data-bulk]");
    const l = e.target.closest("[data-bulk-label]");
    if (l) return label(pickedMail(), l.dataset.bulkLabel);
    if (!b) return;
    const ms = pickedMail();
    const a = b.dataset.bulk;
    if (a === "read" || a === "unread") mark(ms, a === "unread");
    else if (a === "spam") move(ms, state.folder === "spam" ? "inbox" : "spam");
    else move(ms, a);
  });
  function openMail(m, focus = true, read = true) {
    if (m.folder === "drafts") return compose({ draft: m });
    state.open = m;
    if (read) m.unread = false;
    state.cursor = Math.max(0, rowsNow().indexOf(m));
    mailEl.dataset.view = "main";
    history.replaceState(null, "", `#${m.id}`);
    paint();
    drawOpen();
    if (focus) $3("#mSubj").focus();
  }
  function closeMail() {
    state.open = null;
    mailEl.dataset.view = "list";
    $3("#mOpen").hidden = true;
    $3("#mReadBar").hidden = true;
    $3("#mNone").hidden = false;
    if (window.location.hash) history.replaceState(null, "", window.location.pathname + window.location.search);
  }
  function drawOpen() {
    const m = state.open;
    if (!m) return;
    $3("#mNone").hidden = true;
    $3("#mOpen").hidden = false;
    $3("#mReadBar").hidden = false;
    $3("#mSubj").textContent = m.subject;
    $3("#mSubj").tabIndex = -1;
    $3("#mOneStar").setAttribute("aria-pressed", String(m.starred));
    render2(
      $3("#mOneTags"),
      html4`${m.labels.map(labTag)}${m.important ? html4`<span class="mail-lab lab-4">${icon2("flag")}Important</span>` : ""}`
    );
    const msgs = [...m.earlier, { from: m.from, to: m.to, date: m.date, body: m.body, files: m.files }];
    render2(
      $3("#mThread"),
      html4`${msgs.map((x, i2) => {
        const last = i2 === msgs.length - 1;
        return html4`<li class="mail-msg ${last ? "is-open" : ""}">
        <button type="button" class="mail-mh" aria-expanded="${last}" aria-controls="mm-${m.id}-${i2}">
          ${faceOf(x.from, "")}
          <span class="mail-mw"><b>${who(x.from)}</b><small>${x.from.email}</small></span>
          <span class="mail-ms">${x.body.join(" ").slice(0, 90)}</span>
          <time datetime="${x.date.toISOString()}">${full(x.date)}</time>
        </button>
        <div class="mail-mb" id="mm-${m.id}-${i2}" ${last ? "" : dom4.raw("hidden")}>
          <p class="mail-mto">
            To
            ${(x.to || [ME]).map((t) => t === ME ? "me" : t.name).join(", ")}${m.folder === "scheduled" ? html4`, sends ${full(m.when)}` : ""}
          </p>
          ${x.body.map((p) => html4`<p>${dom4.raw(esc(p).replace(/\n/g, "<br>"))}</p>`)}
          ${x.files && x.files.length ? html4`<ul class="mail-files">
                  ${x.files.map(
          (f) => html4`<li>
                        <span class="mail-fi ${f.kind}" aria-hidden="true">${icon2(fileIcon[f.kind])}</span
                        ><button type="button" class="mail-fn" data-see="${f.name}"><b>${f.name}</b><small>${f.size}</small></button
                        ><button type="button" class="btn btn-light btn-icon btn-sm" data-get="${f.name}" aria-label="Download ${f.name}">
                          ${icon2("download")}
                        </button>
                      </li>`
        )}
                </ul>` : ""}
        </div>
      </li>`;
      })}`
    );
    shapes.apply($3("#mThread"));
    const smart = SMART[m.labels[0] || "none"];
    render2($3("#mSmart"), html4`${smart.map((t) => html4`<button type="button" class="app-chip" data-smart="${t}">${t}</button>`)}`);
    $3("#mReply").hidden = ["sent", "scheduled", "spam", "trash"].includes(m.folder);
    rto();
    const rows = rowsNow();
    const i = rows.indexOf(m);
    $3("#mPos").textContent = i >= 0 ? `${i + 1 + state.page * PER} of ${list().shown.length}` : "";
    $3('[data-step="-1"]').disabled = i <= 0;
    $3('[data-step="1"]').disabled = i < 0 || i >= rows.length - 1;
    $3('[data-one="spam"]').lastChild.textContent = m.folder === "spam" ? "Not spam" : "Report spam";
  }
  function rto() {
    const m = state.open;
    if (!m) return;
    const all = $3("#mMode").value === "all";
    const to = all ? [m.from, ...m.to.filter((t) => t !== ME)] : [m.from];
    $3("#mRto").textContent = `to ${to.map((t) => t.name).join(", ")}`;
  }
  $3("#mMode").addEventListener("change", rto);
  $3("#mThread").addEventListener("click", (e) => {
    const h = e.target.closest(".mail-mh");
    const g = e.target.closest("[data-get]");
    const see = e.target.closest("[data-see]");
    const m = state.open;
    const fileOf = (name) => [...m.earlier, m].flatMap((x) => x.files || []).find((f) => f.name === name);
    if (g) return saveFile(fileOf(g.dataset.get));
    if (see) return openFile($3("#mFileBox"), fileOf(see.dataset.see), `in \u201C${m.subject}\u201D`);
    if (!h) return;
    const open = h.getAttribute("aria-expanded") === "true";
    h.setAttribute("aria-expanded", String(!open));
    h.nextElementSibling.hidden = open;
    h.parentElement.classList.toggle("is-open", !open);
  });
  $3("#mOneStar").addEventListener("click", () => {
    state.open.starred = !state.open.starred;
    paint();
    drawOpen();
  });
  $3("#mBack").addEventListener("click", () => {
    const id = state.open?.id;
    closeMail();
    paint();
    $3(`[data-open="${id}"]`)?.focus();
  });
  $3("#mRead").addEventListener("click", (e) => {
    const b = e.target.closest("[data-one]");
    const l = e.target.closest("[data-one-label]");
    const s = e.target.closest("[data-step]");
    const m = state.open;
    if (!m) return;
    if (l) return label([m], l.dataset.oneLabel);
    if (s) {
      const rows = rowsNow();
      const next = rows[rows.indexOf(m) + Number(s.dataset.step)];
      if (next) openMail(next, false);
      return;
    }
    if (!b) return;
    const a = b.dataset.one;
    if (a === "archive" || a === "trash") move([m], a);
    else if (a === "spam") move([m], m.folder === "spam" ? "inbox" : "spam");
    else if (a === "unread") {
      m.unread = true;
      closeMail();
      paint();
      toast2("Marked as unread");
    } else if (a === "forward") compose({ forward: m });
    else if (a === "print") window.print();
    else if (a === "task") toast2(`\u201C${m.subject}\u201D added to the To do column on the board`);
  });
  var replyText = $3("#mReplyText");
  var setEditor = (area, value) => {
    render2(area, html4`${dom4.raw(value)}`);
    area.dispatchEvent(new Event("input", { bubbles: true }));
  };
  $3("#mSmart").addEventListener("click", (e) => {
    const b = e.target.closest("[data-smart]");
    if (!b) return;
    setEditor(replyText, `<p>${esc(b.dataset.smart)}</p><p>${esc(ME.first)}</p>`);
    replyText.focus();
  });
  $3("#mReply").addEventListener("submit", (e) => {
    e.preventDefault();
    const m = state.open;
    const text = replyText.innerText.trim();
    if (!text) {
      toast2("Write a reply first");
      replyText.focus();
      return;
    }
    const note = {
      from: ME,
      to: $3("#mMode").value === "all" ? [m.from, ...m.to.filter((t) => t !== ME)] : [m.from],
      date: new Date(TODAY.getTime() + 15.1 * 36e5),
      body: text.split(/\n{2,}/),
      files: []
    };
    m.earlier.push({ from: m.from, to: m.to, date: m.date, body: m.body, files: m.files });
    Object.assign(m, { from: note.from, to: note.to, date: note.date, body: note.body, files: [] });
    const sent = { ...note };
    setEditor(replyText, "");
    drawOpen();
    paint();
    toast2(`Reply sent to ${note.to.map((t) => t.first).join(", ")}`, {
      undo: () => {
        const back = m.earlier.pop();
        Object.assign(m, back);
        setEditor(replyText, sent.body.map((p) => `<p>${esc(p)}</p>`).join(""));
        drawOpen();
        paint();
      }
    });
  });
  var box = $3("#mCompose");
  var cText = $3("#mcText");
  var draft = null;
  var files = [];
  render2(
    $3("#mcPeople"),
    html4`${[...TEAM.filter((p) => p.status !== "suspended"), ...Object.values(SUP).slice(0, 7)].map((p) => html4`<option value="${p.email}">${p.name}</option>`)}`
  );
  render2(
    $3("#mcTemplates"),
    html4`<span class="dropdown-header">Start from</span
    >${TEMPLATES.map(([name], i) => html4`<button type="button" class="dropdown-item" data-tpl="${i}">${name}</button>`)}`
  );
  var tagsTo = () => $3("#mcToV").value.split(",").filter(Boolean);
  function setTagsBox(input, values) {
    const holder = input.closest("[data-tags]");
    $$2(".tag-x", holder).reverse().forEach((x) => x.click());
    values.forEach((v) => {
      input.value = v;
      input.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    });
  }
  function drawFiles() {
    render2(
      $3("#mcFiles"),
      html4`${files.map(
        (f, i) => html4`<li>
          <span class="mail-fi ${f.kind}" aria-hidden="true">${icon2(fileIcon[f.kind])}</span
          ><span class="mail-fn"><b>${f.name}</b><small>${f.size}</small></span
          ><button type="button" class="btn btn-light btn-icon btn-sm" data-unfile="${i}" aria-label="Remove ${f.name}">
            ${icon2("x")}
          </button>
        </li>`
      )}`
    );
  }
  function compose({ draft: d = null, forward = null, to = [] } = {}) {
    draft = d;
    files = d ? d.files.slice() : forward ? forward.files.slice() : [];
    box.hidden = false;
    box.classList.remove("is-min");
    $3("#mcMin").setAttribute("aria-pressed", "false");
    $3("#mcH").textContent = d ? "Draft" : forward ? "Forward" : "New message";
    setTagsBox($3("#mcTo"), d ? d.to.map((t) => t.email) : to);
    setTagsBox($3("#mcCc"), []);
    $3("#mcCcRow").hidden = true;
    $3("#mcCcOn").setAttribute("aria-expanded", "false");
    $3("#mcSubj").value = d ? d.subject : forward ? `Fwd: ${forward.subject}` : "";
    setEditor(
      cText,
      d ? d.body.map((p) => `<p>${esc(p)}</p>`).join("") : !forward && SET.sigOn && SET.sig.trim() ? `<p><br></p><p class="mail-sig">--<br>${esc(SET.sig.trim()).replace(/\n/g, "<br>")}</p>` : forward ? `<p><br></p><blockquote><p>From ${esc(forward.from.name)}, ${esc(full(forward.date))}</p>${forward.body.map((p) => `<p>${esc(p)}</p>`).join("")}</blockquote>` : ""
    );
    drawFiles();
    $3("#mcToErr").hidden = true;
    (d || forward ? tagsTo().length ? cText : $3("#mcTo") : $3("#mcTo")).focus();
  }
  function closeCompose(keep = true) {
    const text = cText.innerText.trim();
    const has = tagsTo().length || $3("#mcSubj").value.trim() || text;
    box.hidden = true;
    if (!keep || !has) {
      if (draft && !keep) MAIL.splice(MAIL.indexOf(draft), 1);
      paint();
      return;
    }
    const body = text ? text.split(/\n{2,}/) : [""];
    const to = tagsTo().map((e) => [...TEAM, ...Object.values(SUP)].find((p) => p.email === e) || OUT(e, e, 3));
    if (draft)
      Object.assign(draft, { to, subject: $3("#mcSubj").value || "(no subject)", body, files, date: new Date(TODAY.getTime() + 15 * 36e5) });
    else MAIL.push(mail("drafts", ME, $3("#mcSubj").value || "(no subject)", new Date(TODAY.getTime() + 15 * 36e5), body, { to, files }));
    paint();
    toast2("Saved in Drafts");
  }
  function send(later = "") {
    const to = tagsTo();
    if (!to.length) {
      $3("#mcToErr").hidden = false;
      $3("#mcTo").focus();
      return;
    }
    const people = to.map((e) => [...TEAM, ...Object.values(SUP)].find((p) => p.email === e) || OUT(e, e, 3));
    const body = cText.innerText.trim().split(/\n{2,}/);
    const slots = { "tomorrow-8": at(-1, 8), "tomorrow-13": at(-1, 13), "monday-9": at(-1, 9) };
    const m = mail(
      later ? "scheduled" : "sent",
      ME,
      $3("#mcSubj").value || "(no subject)",
      later ? slots[later] : new Date(TODAY.getTime() + 15.2 * 36e5),
      body,
      { to: people, files, when: later ? slots[later] : void 0 }
    );
    if (draft) MAIL.splice(MAIL.indexOf(draft), 1);
    MAIL.push(m);
    box.hidden = true;
    paint();
    const what = later ? `Scheduled for ${$3(`[data-later="${later}"]`).textContent.toLowerCase()}` : `Sent to ${people.map((p) => p.first).join(", ")}`;
    toast2(what, {
      ms: SET.undo * 1e3,
      undo: () => {
        MAIL.splice(MAIL.indexOf(m), 1);
        if (draft) MAIL.push(draft);
        paint();
        box.hidden = false;
      }
    });
  }
  $$2("[data-compose]").forEach((b) => b.addEventListener("click", () => compose()));
  $3("#mcForm").addEventListener("submit", (e) => {
    e.preventDefault();
    send();
  });
  $3("#mcForm").addEventListener("click", (e) => {
    const later = e.target.closest("[data-later]");
    const tpl = e.target.closest("[data-tpl]");
    const un = e.target.closest("[data-unfile]");
    if (later) send(later.dataset.later);
    else if (tpl) {
      const [, subj, body] = TEMPLATES[Number(tpl.dataset.tpl)];
      if (!$3("#mcSubj").value) $3("#mcSubj").value = subj;
      setEditor(cText, body);
      cText.focus();
    } else if (un) {
      files.splice(Number(un.dataset.unfile), 1);
      drawFiles();
    }
  });
  $3("#mcFile").addEventListener("change", (e) => {
    [...e.target.files].forEach((f) => {
      const kind = f.type.startsWith("image") ? "image" : /sheet|excel|csv/.test(f.type) ? "sheet" : "pdf";
      files.push({
        name: f.name,
        size: f.size > 1e6 ? `${(f.size / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1e3))} KB`,
        kind
      });
    });
    e.target.value = "";
    drawFiles();
  });
  $3("#mcToV").addEventListener("change", () => {
    if (tagsTo().length) $3("#mcToErr").hidden = true;
  });
  $3("#mcCcOn").addEventListener("click", (e) => {
    $3("#mcCcRow").hidden = false;
    e.currentTarget.setAttribute("aria-expanded", "true");
    $3("#mcCc").focus();
  });
  $3("#mcMin").addEventListener("click", (e) => {
    const on = box.classList.toggle("is-min");
    e.currentTarget.setAttribute("aria-pressed", String(on));
    e.currentTarget.setAttribute("aria-label", on ? "Show the message again" : "Minimise");
  });
  $3("#mcBig").addEventListener("click", (e) => {
    const on = box.classList.toggle("is-big");
    box.classList.remove("is-min");
    e.currentTarget.setAttribute("aria-pressed", String(on));
  });
  $3("#mcClose").addEventListener("click", () => closeCompose(true));
  $3("#mcDiscard").addEventListener("click", () => {
    closeCompose(false);
    toast2("Message discarded");
  });
  box.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      closeCompose(true);
    }
  });
  $3("#mLabelForm").addEventListener("ombri:valid", () => {
    const name = $3("#mLabelName").value.trim();
    const id = fold(name).replace(/[^a-z0-9]+/g, "-");
    if (!lab(id)) LABELS.push({ id, name, c: Number($3('[name="lc"]:checked').value) });
    Modal.getOrCreateInstance($3("#mLabelNew")).hide();
    $3("#mLabelName").value = "";
    paint();
    toast2(`Label \u201C${name}\u201D added`);
  });
  document.addEventListener("keydown", (e) => {
    if (e.target.closest('input, textarea, select, [contenteditable="true"]')) {
      if (e.key === "Enter" && (e.ctrlKey || e.metaKey)) {
        if (e.target.closest("#mCompose")) send();
        else if (e.target.closest("#mReply")) $3("#mReply").requestSubmit();
      }
      return;
    }
    if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector(".modal.show, .offcanvas.show")) return;
    const rows = rowsNow();
    const k = e.key;
    if (k === "j" || k === "k") {
      e.preventDefault();
      const base = state.open ? rows.indexOf(state.open) : state.cursor;
      const next = Math.max(0, Math.min(rows.length - 1, base + (k === "j" ? 1 : -1)));
      if (state.open) openMail(rows[next], false);
      else {
        state.cursor = next;
        paint();
        $3(`[data-open="${rows[next].id}"]`)?.focus();
      }
    } else if (k === "Enter" && !state.open && rows[state.cursor] && !e.target.closest("button")) openMail(rows[state.cursor]);
    else if (k === "c") {
      e.preventDefault();
      compose();
    } else if (k === "/") {
      e.preventDefault();
      $3("#mQ").focus();
    } else if (k === "Escape" && state.open) $3("#mBack").click();
    else if (state.open) {
      if (k === "r") {
        e.preventDefault();
        replyText.focus();
      } else if (k === "f") compose({ forward: state.open });
      else if (k === "s") $3("#mOneStar").click();
      else if (k === "e") move([state.open], "archive");
      else if (k === "#") move([state.open], "trash");
      else if (k === "u") $3('[data-one="unread"]').click();
    }
  });
  var SET_KEY = "ombri.mail.settings";
  var SET_DEFAULT = {
    sig: "Alex Morgan\nNorthwind Home \xB7 orders@northwind.store",
    sigOn: true,
    away: false,
    from: "2026-12-24",
    to: "2027-01-02",
    awayMsg: "Thanks for your message. The shop team is away for the holidays and back on January 3. Orders still ship every weekday.",
    awayTeam: true,
    undo: 10,
    addr: "orders@northwind.store",
    replyAll: false
  };
  var SET = { ...SET_DEFAULT };
  try {
    SET = { ...SET_DEFAULT, ...JSON.parse(localStorage.getItem(SET_KEY) || "{}") };
  } catch {
  }
  var shortDay = (iso) => (/* @__PURE__ */ new Date(`${iso}T12:00`)).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  function awayFields() {
    $$2("#msAwayBox input, #msAwayBox textarea").forEach((x) => x.disabled = !$3("#msAwayOn").checked);
  }
  function fillSettings(from = SET) {
    $3("#msSig").value = from.sig;
    $3("#msSigOn").checked = from.sigOn;
    $3("#msAwayOn").checked = from.away;
    $3("#msFrom").value = from.from;
    $3("#msTo").value = from.to;
    $3("#msAwayMsg").value = from.awayMsg;
    $3("#msAwayTeam").checked = from.awayTeam;
    $3("#msUndo").value = String(from.undo);
    $3("#msFromAddr").value = from.addr;
    $3("#msReplyAll").checked = from.replyAll;
    $3("#msTo").classList.remove("is-invalid");
    awayFields();
    $3("#msSig").dispatchEvent(new Event("input", { bubbles: true }));
  }
  function applySettings() {
    $3("#mAway").hidden = !SET.away;
    render2($3("#mAwayT"), `Away reply is on from ${shortDay(SET.from)} to ${shortDay(SET.to)}`);
    $3("#mMode").value = SET.replyAll ? "all" : "reply";
    rto();
  }
  function saveSettings() {
    try {
      localStorage.setItem(SET_KEY, JSON.stringify(SET));
    } catch {
    }
    applySettings();
  }
  $3("#mSet").addEventListener("show.bs.modal", () => fillSettings());
  $3("#msAwayOn").addEventListener("change", awayFields);
  $3("#msReset").addEventListener("click", () => fillSettings(SET_DEFAULT));
  $3("#mSetForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = $3("#msAwayOn").checked && $3("#msTo").value && $3("#msFrom").value && $3("#msTo").value < $3("#msFrom").value;
    $3("#msTo").classList.toggle("is-invalid", Boolean(bad));
    $3("#msTo").setAttribute("aria-invalid", String(Boolean(bad)));
    if (bad) {
      $3("#msTo").focus();
      return;
    }
    const before = { ...SET };
    SET = {
      sig: $3("#msSig").value,
      sigOn: $3("#msSigOn").checked,
      away: $3("#msAwayOn").checked,
      from: $3("#msFrom").value || SET.from,
      to: $3("#msTo").value || SET.to,
      awayMsg: $3("#msAwayMsg").value,
      awayTeam: $3("#msAwayTeam").checked,
      undo: Number($3("#msUndo").value),
      addr: $3("#msFromAddr").value,
      replyAll: $3("#msReplyAll").checked
    };
    saveSettings();
    Modal.getOrCreateInstance($3("#mSet")).hide();
    toast2("Mail settings saved", {
      undo: () => {
        SET = before;
        saveSettings();
      }
    });
  });
  $3("#mAwayOff").addEventListener("click", () => {
    SET.away = false;
    saveSettings();
    toast2("Away reply turned off", {
      undo: () => {
        SET.away = true;
        saveSettings();
      }
    });
  });
  applySettings();
  paint();
  initTips($3("#mail"));
  var writeTo = new URLSearchParams(window.location.search).get("to");
  if (writeTo) compose({ to: [writeTo] });
  var first = MAIL.find((m) => m.id === window.location.hash.slice(1));
  if (first) openMail(first, false);
  else if (!narrow()) openMail(rowsNow()[0], false, false);
})();
