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
    const day3 = DAYS[Math.min(DAYS.length - 1, Math.floor(Math.pow(r(), 0.55) * DAYS.length))];
    const date = new Date(day3.getFullYear(), day3.getMonth(), day3.getDate(), 8 + Math.floor(r() * 13), Math.floor(r() * 60));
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
  var param = (name) => new URLSearchParams(window.location.search).get(name);
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;

  // src/js/apps/crm.js
  var { dom: dom2 } = window.Ombri;
  var { html: html2, initials: initials2, tone: tone2 } = dom2;
  var day = (n) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n);
  var slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "");
  var STAGES = [
    { id: "lead", name: "New", prob: 10 },
    { id: "qualified", name: "Qualified", prob: 25 },
    { id: "proposal", name: "Proposal", prob: 50 },
    { id: "negotiation", name: "Negotiation", prob: 75 },
    { id: "won", name: "Won", prob: 100 },
    { id: "lost", name: "Lost", prob: 0 }
  ];
  var OPEN_STAGES = STAGES.filter((s) => s.id !== "won" && s.id !== "lost");
  var stage = (id) => STAGES.find((s) => s.id === id);
  var CO = [
    ["Harbour & Pine", "Home stores", "11 to 50", "Bristol", "UK", "u3", "Gold", 900, "Healthy"],
    ["Maison Lune", "Boutique hotel", "51 to 200", "Lyon", "France", "u12", "Gold", 640, "Healthy"],
    ["Nordhavn Living", "Home stores", "201 to 500", "Copenhagen", "Denmark", "u3", "Platinum", 1200, "Healthy"],
    ["Copper Kettle Caf\xE9", "Caf\xE9s", "1 to 10", "York", "UK", "u2", "Silver", 300, "Watch"],
    ["Studio Verde", "Interior design", "11 to 50", "Milan", "Italy", "u12", "Silver", 210, "Healthy"],
    ["The Linen Room", "Home stores", "1 to 10", "Edinburgh", "UK", "u2", "Bronze", 120, "At risk"],
    ["Atlas Hotels", "Hotel group", "501 to 1,000", "Dublin", "Ireland", "u1", "Platinum", 1500, "Healthy"],
    ["Fern & Fable", "Gift shops", "11 to 50", "Manchester", "UK", "u3", "Silver", 420, "Watch"],
    ["Bloom Florists", "Florists", "1 to 10", "Leeds", "UK", "u2", "Bronze", 60, "Healthy"],
    ["Kaya Spa", "Spas", "11 to 50", "Amsterdam", "Netherlands", "u12", "Gold", 500, "At risk"],
    ["Westbrook Co-op", "Co-operative", "201 to 500", "Cardiff", "UK", "u1", "Gold", 800, "Healthy"],
    ["Oak Street Market", "Markets", "51 to 200", "Oslo", "Norway", "u3", "Silver", 260, "Watch"],
    ["Sora Ceramics", "Makers", "1 to 10", "Kyoto", "Japan", "u12", "Bronze", 30, "Healthy"],
    ["Little Haven B&B", "Guest houses", "1 to 10", "Galway", "Ireland", "u2", "Bronze", 15, "Healthy"]
  ];
  var COMPANIES = CO.map(([name, industry, size, city, country, owner, tier, since, health], i) => ({
    id: `co${i + 1}`,
    name,
    domain: `${slug(name)}.example.com`,
    industry,
    size,
    city,
    country,
    owner,
    tier,
    since: day(-since),
    health,
    i
  }));
  var PEOPLE = [
    ["Grace Holloway", "Buyer", 0],
    ["Daniel Ashworth", "Owner", 0],
    ["Camille Roux", "Head of purchasing", 1],
    ["Hugo Bernard", "General manager", 1],
    ["Freja Madsen", "Category manager", 2],
    ["Mads Kj\xE6r", "Head of buying", 2],
    ["Ida Nielsen", "Store planner", 2],
    ["Hannah Briggs", "Owner", 3],
    ["Luca Romano", "Lead designer", 4],
    ["Giulia Ferri", "Project manager", 4],
    ["Fiona MacLeod", "Owner", 5],
    ["Siobh\xE1n Kelly", "Procurement lead", 6],
    ["Conor Walsh", "Housekeeping director", 6],
    ["Aoife Byrne", "Finance", 6],
    ["Rory Patel", "Owner", 7],
    ["Ellie Shaw", "Buyer", 7],
    ["Zara Ahmed", "Owner", 8],
    ["Pieter de Vries", "Spa director", 9],
    ["Sanne Bakker", "Operations", 9],
    ["Gareth Rhys", "Head of non-food", 10],
    ["Megan Lloyd", "Buyer", 10],
    ["Ingrid Berg", "Market manager", 11],
    ["Yui Tanaka", "Founder", 12],
    ["Niamh Doyle", "Owner", 13],
    ["Owen Price", "Assistant buyer", 10],
    ["Lars Holm", "Visual merchandiser", 2]
  ];
  var CSTAGE = [
    "Customer",
    "Customer",
    "Customer",
    "Prospect",
    "Customer",
    "Prospect",
    "Customer",
    "Lead",
    "Customer",
    "Prospect",
    "Churned",
    "Customer",
    "Prospect",
    "Customer",
    "Customer",
    "Lead",
    "Prospect",
    "Customer",
    "Lead",
    "Customer",
    "Customer",
    "Prospect",
    "Lead",
    "Lead",
    "Prospect",
    "Customer"
  ];
  var TAGS = [["Key account"], ["Trade fair"], ["Key account", "Hotels"], [], ["Newsletter"], ["Samples sent"], [], ["Referral"]];
  var CONTACTS = PEOPLE.map(([name, title, co], i) => {
    const c = COMPANIES[co];
    const first = slug(name.split(" ")[0]);
    return {
      id: `ct${i + 1}`,
      name,
      title,
      company: c.id,
      email: `${first}@${c.domain}`,
      phone: `+44 7700 9${String(1e4 + i * 371).slice(-5)}`,
      owner: c.owner,
      stage: CSTAGE[i],
      last: day(-(i * 5 % 34)),
      score: 35 + i * 29 % 63,
      tags: TAGS[i % TAGS.length],
      i
    };
  });
  var DL = [
    ["Spring range for 4 stores", 0, 0, "negotiation", 18400, 9, "Send revised prices"],
    ["Room linens refresh", 1, 2, "proposal", 32600, 21, "Samples to the hotel"],
    ["Flagship store fit-out", 2, 4, "qualified", 54e3, 40, "Visit the Copenhagen store"],
    ["Caf\xE9 tableware", 3, 7, "lead", 2800, 30, "First call"],
    ["Show flat styling", 4, 8, "won", 9600, -6, "Invoice sent"],
    ["Gift shop starter pack", 5, 10, "lost", 1900, -12, "Went with a cheaper supplier"],
    ["Atlas guest rooms, phase 2", 6, 11, "negotiation", 86500, 14, "Contract with their legal team"],
    ["Christmas gift range", 7, 14, "proposal", 7400, 11, "Agree the delivery date"],
    ["Shop window displays", 8, 16, "qualified", 3200, 26, "Send the lookbook"],
    ["Treatment room textiles", 9, 17, "proposal", 14800, 18, "Quote for 40 robes"],
    ["Co-op home aisle", 10, 19, "negotiation", 41200, 7, "Final margin call"],
    ["Market stall kits", 11, 21, "lead", 5600, 45, "Qualify the budget"],
    ["Studio collaboration", 12, 22, "qualified", 6200, 33, "Design a joint range"],
    ["Guest room bundles", 13, 23, "lead", 2400, 38, "Book a call"],
    ["Atlas spa linens", 6, 12, "won", 22800, -20, "Delivered"],
    ["Nordhavn kitchen line", 2, 5, "proposal", 27500, 24, "Pricing review"],
    ["Maison Lune restaurant", 1, 3, "qualified", 11200, 29, "Tasting-room visit"],
    ["Harbour & Pine lighting", 0, 1, "won", 12300, -30, "Paid"],
    ["Westbrook bathroom range", 10, 20, "lead", 9800, 50, "Send the catalogue"],
    ["Kaya retail shelf", 9, 18, "lost", 4100, -9, "Paused their retail plan"],
    ["Fern & Fable spring", 7, 15, "qualified", 6900, 35, "Range meeting"],
    ["Oak Street Easter", 11, 21, "proposal", 4800, 16, "Confirm stall count"],
    ["Nordhavn outdoor range", 2, 25, "negotiation", 31800, 12, "Delivery schedule"],
    ["Atlas lobby styling", 6, 13, "qualified", 15600, 42, "Mood board"]
  ];
  var DEALS = DL.map(([name, co, ct, st, value, close, next], i) => ({
    id: `d${i + 1}`,
    name,
    company: COMPANIES[co].id,
    contact: CONTACTS[ct].id,
    owner: COMPANIES[co].owner,
    stage: st,
    value,
    prob: stage(st).prob,
    close: day(close),
    next,
    created: day(-20 - i * 13 % 70),
    i
  }));
  var LD = [
    ["Ruth Adler", "Adler Interiors", "Founder", "Website", 82, "New", 0],
    ["Tom\xE1s Silva", "Casa Silva", "Buyer", "Trade fair", 74, "Contacted", -1],
    ["Emma Wright", "Wright & Daughter", "Owner", "Referral", 91, "Qualified", -2],
    ["Jakub Nowak", "Nowak Hotels", "Procurement", "Outbound", 46, "Contacted", -3],
    ["Lina Haddad", "Lina Home", "Owner", "Instagram", 63, "New", -3],
    ["Peter Gr\xFCn", "Gr\xFCn M\xF6bel", "Head of buying", "Trade fair", 58, "New", -4],
    ["Sophie Laurent", "H\xF4tel Laurent", "General manager", "Website", 88, "Qualified", -5],
    ["Arjun Mehta", "Mehta Gifts", "Owner", "Ads", 31, "Unqualified", -6],
    ["Clara Jensen", "Jensen Studio", "Designer", "Referral", 77, "Contacted", -7],
    ["Ben Carter", "Carter Caf\xE9s", "Operations", "Website", 52, "New", -8],
    ["Marta Kowalska", "Kowalska Spa", "Owner", "Instagram", 69, "Contacted", -9],
    ["Felix Braun", "Braun & Co", "Buyer", "Outbound", 24, "Unqualified", -11],
    ["Hana Novak", "Novak Living", "Category lead", "Trade fair", 81, "Qualified", -12],
    ["Oliver Grant", "Grant Guest Houses", "Owner", "Ads", 40, "New", -13],
    ["Elena Rossi", "Rossi Casa", "Buyer", "Website", 72, "Contacted", -15],
    ["Sam Taylor", "Taylor Market", "Manager", "Referral", 66, "New", -16],
    ["Nadia Petrova", "Petrova Design", "Founder", "Instagram", 55, "Contacted", -18],
    ["Will Hughes", "Hughes Hardware", "Owner", "Outbound", 19, "Unqualified", -21]
  ];
  var OWNERS = ["u2", "u3", "u12", "u1"];
  var LEADS = LD.map(([name, co, title, source, score, status, created], i) => ({
    id: `l${i + 1}`,
    name,
    company: co,
    title,
    email: `${slug(name.split(" ")[0])}@${slug(co)}.example.com`,
    source,
    score,
    status,
    created: day(created),
    owner: OWNERS[i % OWNERS.length],
    i
  }));

  // src/js/apps/finance.js
  var { dom: dom3, data: D2 } = window.Ombri;
  var { html: html3, icon, fmt } = dom3;
  var day2 = (n) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + n);
  var money0 = (v) => `${v < 0 ? "\u2212" : ""}$${fmt(Math.abs(Math.round(v)))}`;
  var PLANS = [
    {
      id: "starter",
      name: "Starter",
      price: 49,
      yearly: 39,
      color: "--ch-5",
      about: "For a single shop or caf\xE9 buying a few times a year",
      features: ["Trade prices", "1 buyer account", "Net 14 days"]
    },
    {
      id: "trade",
      name: "Trade",
      price: 149,
      yearly: 119,
      color: "--ch-1",
      about: "For shops and studios that reorder every month",
      features: ["Everything in Starter", "5 buyer accounts", "Net 30 days", "Free delivery over $400"]
    },
    {
      id: "pro",
      name: "Pro",
      price: 399,
      yearly: 319,
      color: "--ch-2",
      about: "For hotel groups and chains with several sites",
      features: ["Everything in Trade", "Unlimited buyers", "Net 45 days", "A named account manager", "Own-label packaging"]
    }
  ];
  var plan = (id) => PLANS.find((p) => p.id === id);
  var RAW2 = [
    [0, "trade", "active", "monthly", 900, 4],
    [1, "pro", "active", "yearly", 640, 12],
    [2, "pro", "active", "yearly", 1200, 20],
    [3, "starter", "past_due", "monthly", 300, 1],
    [4, "trade", "active", "monthly", 210, 3],
    [5, "starter", "cancelled", "monthly", 120, 1],
    [6, "pro", "active", "yearly", 1500, 32],
    [7, "trade", "active", "monthly", 420, 2],
    [8, "starter", "trialing", "monthly", 9, 1],
    [9, "trade", "paused", "monthly", 500, 3],
    [10, "pro", "active", "monthly", 800, 8],
    [11, "trade", "past_due", "monthly", 260, 4],
    [12, "starter", "active", "yearly", 30, 1],
    [13, "starter", "trialing", "monthly", 4, 1]
  ];
  var CARDS = ["Visa 4242", "Mastercard 4444", "Amex 0005", "Visa 1881", "Bank transfer"];
  var SUBS = RAW2.map(([co, pl, status, cycle, ago, seats], i) => {
    const started = day2(-ago);
    const step = cycle === "yearly" ? 12 : 1;
    const renews = new Date(started);
    while (renews <= TODAY) renews.setMonth(renews.getMonth() + step);
    return {
      id: `sub_${1040 + i}`,
      company: COMPANIES[co].id,
      plan: pl,
      status,
      cycle,
      started,
      renews,
      seats,
      card: CARDS[i % CARDS.length],
      i
    };
  });
  var STATUS = {
    active: ["positive", "Active"],
    trialing: ["note", "Trial"],
    past_due: ["caution", "Payment due"],
    paused: ["neutral", "Paused"],
    cancelled: ["critical", "Cancelled"]
  };
  var SUB_STATUS = Object.fromEntries(Object.entries(STATUS).map(([k, [, name]]) => [k, name]));
  var MONTHS = Array.from({ length: 12 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth() - 11 + i, 1));
  var r2 = D2.rng(9031);
  var start = 2240;
  var MRR_MONTHS = MONTHS.map((month) => {
    const m = {
      month,
      start,
      new: Math.round(180 + r2() * 220),
      expansion: Math.round(60 + r2() * 140),
      contraction: Math.round(20 + r2() * 60),
      churn: Math.round(40 + r2() * 120)
    };
    start += m.new + m.expansion - m.contraction - m.churn;
    m.end = start;
    return m;
  });

  // src/js/pages/checkout.js
  var { dom: dom4, shapes } = window.Ombri;
  var { $, $$, html: html4, render, icon: icon2 } = dom4;
  var CODES = { WELCOME10: 0.1 };
  var EU = ["IE", "NL", "FR", "DE", "ES"];
  var state = {
    plan: PLANS.some((p) => p.id === param("plan")) ? param("plan") : "trade",
    cycle: param("cycle") === "yearly" ? "yearly" : "monthly",
    code: ""
  };
  var trialEnd = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 14);
  render(
    $("#coPlans"),
    html4`<legend class="visually-hidden">Plan</legend>
    ${PLANS.map(
      (p) => html4`<div class="co-plan" data-var-c="var(${p.color})">
          <input class="form-check-input" type="radio" name="coPlan" id="coPl-${p.id}" value="${p.id}" />
          <label for="coPl-${p.id}"
            ><span><b>${p.name}</b><small>${p.features[1]}</small></span
            ><span class="num co-plan-p" data-plan="${p.id}"></span
          ></label>
        </div>`
    )}`
  );
  function totals() {
    const p = plan(state.plan);
    const months = state.cycle === "yearly" ? 12 : 1;
    const base = (state.cycle === "yearly" ? p.yearly : p.price) * months;
    const off = Math.round(base * (CODES[state.code] || 0));
    const country = $("#coCountry").value;
    const vatRate = country === "GB" || EU.includes(country) && !$("#coVat").value.trim() ? 0.2 : 0;
    const vat = Math.round((base - off) * vatRate);
    return { p, base, off, vat, vatRate, total: base - off + vat, per: state.cycle === "yearly" ? "a year" : "a month" };
  }
  function draw() {
    const t = totals();
    $(`#coPl-${state.plan}`).checked = true;
    $$(".co-plan-p").forEach((n) => {
      const p = plan(n.dataset.plan);
      n.textContent = `${money0(state.cycle === "yearly" ? p.yearly : p.price)}/mo`;
    });
    $$(".co-cycle [data-cycle]").forEach((b) => {
      b.classList.toggle("active", b.dataset.cycle === state.cycle);
      b.setAttribute("aria-pressed", String(b.dataset.cycle === state.cycle));
    });
    render(
      $("#coLines"),
      html4`<div>
        <dt>${t.p.name}, billed ${state.cycle}</dt>
        <dd class="num">${money0(t.base)}</dd>
      </div>
      ${t.off ? html4`<div class="co-off">
              <dt>${icon2("tag")}${state.code}</dt>
              <dd class="num">−${money0(t.off)}</dd>
            </div>` : ""}
      <div>
        <dt>VAT${t.vatRate ? " at 20%" : ""}</dt>
        <dd class="num">${t.vatRate ? money0(t.vat) : "None"}</dd>
      </div>
      <div class="co-later">
        <dt>From ${when(trialEnd, true)}</dt>
        <dd class="num">${money0(t.total)} <small>${t.per}</small></dd>
      </div>
      <div class="co-today">
        <dt>Due today</dt>
        <dd class="num">$0</dd>
      </div>`
    );
    const invoice = $("#coPayInv");
    invoice.disabled = state.plan === "starter";
    if (invoice.disabled && invoice.checked) {
      $("#coPayCard").checked = true;
      payWay();
    }
  }
  $("#coPlans").addEventListener("change", (e) => {
    state.plan = e.target.value;
    draw();
  });
  $$(".co-cycle [data-cycle]").forEach(
    (b) => b.addEventListener("click", () => {
      state.cycle = b.dataset.cycle;
      draw();
    })
  );
  ["#coCountry", "#coVat"].forEach((s) => $(s).addEventListener("input", draw));
  $("#coPromo").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#coCode");
    const code = input.value.trim().toUpperCase();
    const msg = $("#coCodeM");
    if (!code) {
      state.code = "";
      msg.textContent = "";
      input.classList.remove("is-invalid", "is-valid");
    } else if (CODES[code]) {
      state.code = code;
      msg.textContent = `${code} takes ${CODES[code] * 100}% off.`;
      input.classList.remove("is-invalid");
      input.classList.add("is-valid");
    } else {
      state.code = "";
      msg.textContent = `${code} is not a code we know. Check the spelling.`;
      input.classList.remove("is-valid");
      input.classList.add("is-invalid");
    }
    msg.classList.toggle("is-bad", input.classList.contains("is-invalid"));
    draw();
  });
  var cardFields = ["#coName", "#coNum", "#coExp", "#coCvc"];
  function payWay() {
    const card = $("#coPayCard").checked;
    $("#coCard").hidden = !card;
    $("#coInv").hidden = card;
    cardFields.forEach((s) => {
      $(s).required = card;
    });
  }
  $$('input[name="coPay"]').forEach((r3) => r3.addEventListener("change", payWay));
  var brandOf = (d) => /^3[47]/.test(d) ? "Amex" : /^4/.test(d) ? "Visa" : /^(5[1-5]|2[2-7])/.test(d) ? "Mastercard" : "";
  var luhn = (d) => [...d].reverse().reduce((s, c, i) => {
    let n = Number(c);
    if (i % 2) n = n * 2 > 9 ? n * 2 - 9 : n * 2;
    return s + n;
  }, 0) % 10 === 0;
  var num = $("#coNum");
  num.addEventListener("input", () => {
    const d = num.value.replace(/\D/g, "").slice(0, 19);
    const amex = brandOf(d) === "Amex";
    num.value = amex ? [d.slice(0, 4), d.slice(4, 10), d.slice(10, 15)].filter(Boolean).join(" ") : d.replace(/(\d{4})(?=\d)/g, "$1 ");
    $("#coBrand").textContent = brandOf(d);
    $("#coCvc").maxLength = amex ? 4 : 3;
  });
  var exp = $("#coExp");
  exp.addEventListener("input", (e) => {
    const d = exp.value.replace(/\D/g, "").slice(0, 4);
    exp.value = d.length > 2 || d.length === 2 && e.inputType !== "deleteContentBackward" ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
  });
  $("#coCvc").addEventListener("input", (e) => {
    e.target.value = e.target.value.replace(/\D/g, "");
  });
  function own(input) {
    let bad = "";
    if (input === num && num.required) {
      const d = num.value.replace(/\D/g, "");
      if (d.length < 13 || !luhn(d)) bad = "Check the card number.";
    } else if (input === exp && exp.required) {
      const [mm, yy] = exp.value.split("/").map((s) => Number(s.trim()));
      const end = new Date(2e3 + yy, mm, 1);
      if (!mm || mm > 12 || !yy || end <= TODAY) bad = "Enter a date in the future, like 08 / 29.";
    } else if (input.id === "coCvc" && input.required) {
      if (input.value.length !== input.maxLength) bad = "Three digits, or four on Amex.";
    }
    input.setCustomValidity(bad);
  }
  var fields = () => $$("input, select", $("#coForm")).filter((f) => f.type !== "radio");
  function check(f) {
    own(f);
    const ok = f.checkValidity();
    f.classList.toggle("is-invalid", !ok);
    f.setAttribute("aria-invalid", String(!ok));
    return ok;
  }
  fields().forEach((f) => {
    if (f.type === "checkbox" || f.tagName === "SELECT") {
      f.addEventListener("change", () => check(f));
      return;
    }
    f.addEventListener("input", () => {
      if (f.classList.contains("is-invalid")) check(f);
    });
    f.addEventListener("blur", () => {
      if (f.value) check(f);
    });
  });
  $("#coForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const bad = fields().filter((f) => !check(f));
    if (bad.length) {
      bad[0].focus();
      return;
    }
    const t = totals();
    $("#coBody").hidden = true;
    $(".co-h").hidden = true;
    const done = $("#coDone");
    done.hidden = false;
    $("#coDoneT").textContent = `Welcome to Northwind Trade, ${$("#coFirst").value.trim()}. We sent the details to ${$("#coMail").value.trim()}. Your trial of ${t.p.name} runs until ${when(trialEnd, true)}.`;
    render(
      $("#coDoneL"),
      html4`<div>
        <dt>Business</dt>
        <dd>${$("#coCo").value.trim()}</dd>
      </div>
      <div>
        <dt>Plan</dt>
        <dd>${t.p.name}, billed ${state.cycle}</dd>
      </div>
      <div>
        <dt>Then</dt>
        <dd class="num">${money0(t.total)} ${t.per}</dd>
      </div>
      <div>
        <dt>Paying by</dt>
        <dd>
          ${$("#coPayCard").checked ? `${$("#coBrand").textContent || "Card"} ending ${num.value.replace(/\D/g, "").slice(-4)}` : "Monthly invoice"}
        </dd>
      </div>`
    );
    shapes.apply(done);
    done.focus();
    window.scrollTo({ top: 0 });
  });
  payWay();
  draw();
})();
