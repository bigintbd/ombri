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
    for (let k2 = 0; k2 < count; k2++) {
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

  // src/js/apps/crm.js
  var { dom: dom3 } = window.Ombri;
  var { html: html3, initials: initials2, tone: tone2 } = dom3;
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
  var company = (id) => COMPANIES.find((c) => c.id === id);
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
  var contact = (id) => CONTACTS.find((c) => c.id === id);
  var contactsOf = (co) => CONTACTS.filter((c) => c.company === co.id);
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
  var DEAL_TONE = { lead: "neutral", qualified: "note", proposal: "accent", negotiation: "caution", won: "positive", lost: "critical" };
  var pill = (t, text) => html3`<span class="badge badge-dot rounded-pill badge-soft-${t}">${text}</span>`;
  var dealTag = (id) => pill(DEAL_TONE[id], stage(id).name);
  var logo = (co, size = "") => html3`<span class="av av-initials ${size} is-square ${tone2(co.i + 2)}" aria-hidden="true">${initials2(co.name)}</span>`;
  var k = (v) => v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : v >= 1e3 ? `$${(v / 1e3).toFixed(v >= 1e4 ? 0 : 1)}k` : `$${v}`;

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/deals.js
  var { dom: dom4, table, toast, stats, viz: V, initTips, shapes } = window.Ombri;
  var { $: $2, $$: $$2, html: html4, render, icon } = dom4;
  var { Modal } = window.bootstrap;
  var isOpen = (d) => d.stage !== "won" && d.stage !== "lost";
  var sum = (list, f = (d) => d.value) => list.reduce((s, d) => s + f(d), 0);
  var weighted = (d) => d.value * d.prob / 100;
  var daysTo = (d) => Math.round((d - TODAY) / 864e5);
  var state = { q: "", owner: "", close: "", closed: true, view: localStorage.getItem("ombri.deals.view") || "board" };
  function drawStats() {
    const open = DEALS.filter(isOpen);
    const won = DEALS.filter((d) => d.stage === "won");
    const lost = DEALS.filter((d) => d.stage === "lost");
    stats($2("#dlStats"), [
      {
        label: "Open pipeline",
        value: k(sum(open)),
        change: "+12%",
        icon: "handshake",
        spark: [210, 240, 250, 270, 300, 310, 330, 350, 370, 383],
        note: plural(open.length, "open deal")
      },
      {
        label: "Weighted forecast",
        value: k(sum(open, weighted)),
        change: "+8%",
        icon: "scale",
        spark: [110, 118, 122, 130, 141, 150, 158, 166, 172, 181],
        note: "Value times the chance of winning"
      },
      {
        label: "Won this quarter",
        value: k(sum(won)),
        change: "+18%",
        icon: "trophy",
        spark: [4, 8, 12, 18, 22, 26, 30, 33, 38, 44],
        sparkType: "bar",
        note: plural(won.length, "deal")
      },
      {
        label: "Win rate",
        value: `${Math.round(won.length / Math.max(1, won.length + lost.length) * 100)}%`,
        change: "+4 pts",
        icon: "percent",
        spark: [48, 50, 52, 51, 55, 54, 57, 58, 59, 60],
        note: `${won.length} won, ${lost.length} lost`
      }
    ]);
  }
  [...new Set(DEALS.map((d) => d.owner))].forEach((id) => $2("#dlOwner").append(new Option(person(id).name, id)));
  function shown() {
    const q = fold(state.q.trim());
    return DEALS.filter((d) => {
      if (q && !fold([d.name, company(d.company).name, contact(d.contact).name].join(" ")).includes(q)) return false;
      if (state.owner && d.owner !== state.owner) return false;
      if (state.close === "30" && !(isOpen(d) && daysTo(d.close) >= 0 && daysTo(d.close) <= 30)) return false;
      if (state.close === "late" && !(isOpen(d) && daysTo(d.close) < 0)) return false;
      return state.closed || isOpen(d);
    });
  }
  function closeText(d) {
    if (!isOpen(d)) return `Closed ${when(d.close)}`;
    const n = daysTo(d.close);
    return n < 0 ? `${plural(-n, "day")} late` : n === 0 ? "Closes today" : `Closes ${when(d.close)}`;
  }
  var cardOf = (d) => {
    const co = company(d.company);
    return html4`<li class="board-card" data-deal="${d.id}" data-sort-name="${d.name}">
    <div class="board-meta">
      <span class="rec dl-co">${logo(co, "av-xs")}<span>${co.name}</span></span>
      <button type="button" class="board-grip" data-sort-grip aria-label="Move ${d.name}">${icon("grip-vertical")}</button>
    </div>
    <b class="dl-t">${d.name}</b>
    <div class="dl-val"><b class="num">${k(d.value)}</b>${isOpen(d) ? html4`<small>${d.prob}% likely</small>` : ""}</div>
    <div class="board-meta">
      <span class="${isOpen(d) && daysTo(d.close) < 0 ? "dl-late" : ""}">${icon("calendar")}${closeText(d)}</span>
    </div>
    <div class="board-foot">
      <small class="dl-next">${d.next}</small>
      ${face(person(d.owner), "av-xs")}<span class="visually-hidden">Owner: ${person(d.owner).name}</span>
    </div>
  </li>`;
  };
  function head(id, list) {
    const total = sum(list);
    return html4`<span class="board-dot dl-dot-${id}" aria-hidden="true"></span>
    <h3 id="dlCol-${id}">${stage(id).name}</h3>
    <small data-count="${id}">${list.length}</small>
    <span class="dl-sum" data-sum="${id}"
      ><b class="num">${k(total)}</b
      >${OPEN_STAGES.some((s) => s.id === id) ? html4`<small>${k(sum(list, weighted))} weighted</small>` : ""}</span
    >`;
  }
  function drawBoard(list) {
    const cols = state.closed ? STAGES : OPEN_STAGES;
    render(
      $2("#dlBoard"),
      html4`${cols.map((s) => {
        const col = list.filter((d) => d.stage === s.id).sort((a, b) => a.close - b.close);
        return html4`<section class="board-col" aria-labelledby="dlCol-${s.id}">
        <div class="board-h" data-head="${s.id}">${head(s.id, col)}</div>
        <ol class="board-list" data-sortable="dl-deals" data-col="${s.id}" data-sort-label="${s.name}" aria-labelledby="dlCol-${s.id}">
          ${col.map(cardOf)}
        </ol>
        <p class="board-empty">No deals here. Drag one in.</p>
      </section>`;
      })}`
    );
    shapes.apply($2("#dlBoard"));
  }
  function refreshHeads() {
    $$2("[data-head]", $2("#dlBoard")).forEach((h) => {
      const id = h.dataset.head;
      render(
        h,
        head(
          id,
          $$2(".board-card", $2(`[data-col="${id}"]`, $2("#dlBoard"))).map((c) => DEALS.find((d) => d.id === c.dataset.deal))
        )
      );
    });
  }
  $2("#dlBoard").addEventListener("ombri:sort", (e) => {
    const { item, to } = e.detail;
    const d = DEALS.find((x) => x.id === item.dataset.deal);
    if (!d || d.stage === to.dataset.col) return;
    const was = { stage: d.stage, prob: d.prob, close: d.close };
    d.stage = to.dataset.col;
    d.prob = stage(d.stage).prob;
    if (!isOpen(d)) d.close = TODAY;
    refreshHeads();
    const hadFocus = item.contains(document.activeElement);
    item.replaceChildren(...cardOf(d).firstElementChild.childNodes);
    shapes.apply(item);
    if (hadFocus) $2("[data-sort-grip]", item).focus();
    drawStats();
    drawCharts();
    const say = d.stage === "won" ? `Won: ${d.name}` : d.stage === "lost" ? `${d.name} marked as lost` : `${d.name} moved to ${stage(d.stage).name}`;
    toast(say, {
      undo: () => {
        Object.assign(d, was);
        paint();
      }
    });
  });
  var grid = table($2("#dlTable"), {
    label: "Deals",
    rows: [],
    pageSizes: [10, 25],
    select: true,
    columnsMenu: true,
    export: { file: "northwind-deals", title: "Northwind deals" },
    columns: [
      {
        key: "name",
        label: "Deal",
        sort: true,
        toggle: false,
        cell: (d) => html4`<span class="rec"
          ><span><b>${d.name}</b><small>${d.next}</small></span></span
        >`,
        csv: (d) => d.name
      },
      {
        key: "company",
        label: "Company",
        sort: true,
        sortValue: (d) => company(d.company).name,
        cell: (d) => html4`<span class="rec"
          >${logo(company(d.company), "av-xs")}<span
            ><a href="contact.html?id=${d.contact}">${contact(d.contact).name}</a><small>${company(d.company).name}</small></span
          ></span
        >`,
        csv: (d) => company(d.company).name
      },
      {
        key: "stage",
        label: "Stage",
        sort: true,
        sortValue: (d) => STAGES.findIndex((s) => s.id === d.stage),
        cell: (d) => dealTag(d.stage),
        csv: (d) => stage(d.stage).name
      },
      {
        key: "value",
        label: "Value",
        sort: true,
        align: "end",
        cell: (d) => html4`<span class="num">${k(d.value)}</span>`,
        csv: (d) => d.value
      },
      { key: "prob", label: "Chance", sort: true, align: "end", hide: "sm", cell: (d) => `${d.prob}%`, csv: (d) => d.prob },
      {
        key: "close",
        label: "Close",
        sort: true,
        hide: "md",
        sortValue: (d) => d.close.getTime(),
        cell: (d) => html4`<span class="${isOpen(d) && daysTo(d.close) < 0 ? "dl-late" : ""}">${when(d.close)}</span>`,
        csv: (d) => d.close.toISOString().slice(0, 10)
      },
      {
        key: "owner",
        label: "Owner",
        sort: true,
        hide: "md",
        sortValue: (d) => person(d.owner).name,
        cell: (d) => html4`<span class="dt-who">${face(person(d.owner), "av-xs")}<span>${person(d.owner).first}</span></span>`,
        csv: (d) => person(d.owner).name
      }
    ],
    bulk: [
      { id: "won", label: "Mark won", icon: "circle-check" },
      { id: "lost", label: "Mark lost", icon: "circle-x" }
    ],
    onBulk: (id, rows) => {
      const was = rows.map((d) => [d, { stage: d.stage, prob: d.prob, close: d.close }]);
      rows.forEach((d) => {
        d.stage = id;
        d.prob = stage(id).prob;
        d.close = TODAY;
      });
      paint();
      toast(`${plural(rows.length, "deal")} marked as ${id}`, {
        undo: () => {
          was.forEach(([d, w]) => Object.assign(d, w));
          paint();
        }
      });
    },
    actions: () => [{ id: "contact", label: "Open contact", icon: "eye" }],
    onAction: (id, d) => {
      window.location.href = `contact.html?id=${d.contact}`;
    },
    empty: { title: "No deals match", text: "Try another name, owner or close date." }
  });
  function paint() {
    const list = shown();
    $2("#dlCount").textContent = `${plural(list.length, "deal")} \xB7 ${k(sum(list.filter(isOpen)))} open`;
    const board = state.view === "board";
    $2("#dlBoard").hidden = !board;
    $2("#dlHint").hidden = !board;
    $2("#dlTable").hidden = board;
    if (board) drawBoard(list);
    else grid.setRows(list);
    $$2(".view-sw [data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    drawStats();
    drawCharts();
  }
  var timer = 0;
  $2("#dlQ").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = e.target.value;
      paint();
    }, 120);
  });
  $2("#dlOwner").addEventListener("change", (e) => {
    state.owner = e.target.value;
    paint();
  });
  $2("#dlClose").addEventListener("change", (e) => {
    state.close = e.target.value;
    paint();
  });
  $2("#dlClosed").addEventListener("change", (e) => {
    state.closed = e.target.checked;
    paint();
  });
  $$2(".view-sw [data-view]").forEach(
    (b) => b.addEventListener("click", () => {
      state.view = b.dataset.view;
      localStorage.setItem("ombri.deals.view", state.view);
      paint();
    })
  );
  COMPANIES.forEach((c) => $2("#dlNewCo").append(new Option(c.name, c.id)));
  OPEN_STAGES.forEach((s) => $2("#dlNewStage").append(new Option(`${s.name} (${s.prob}% likely)`, s.id)));
  function fillContacts() {
    const co = company($2("#dlNewCo").value);
    const pick = $2("#dlNewCt");
    pick.disabled = !co;
    pick.replaceChildren(
      new Option(co ? "Choose a contact" : "Choose a company first", ""),
      ...co ? contactsOf(co).map((c) => new Option(c.name, c.id)) : []
    );
    if (co && pick.options.length === 2) pick.selectedIndex = 1;
  }
  $2("#dlNewCo").addEventListener("change", fillContacts);
  fillContacts();
  var iso = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  $2("#dlNewClose").min = iso(TODAY);
  $2("#dlNewClose").value = iso(new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, TODAY.getDate()));
  $2("#dlNewForm").addEventListener("ombri:valid", () => {
    const co = company($2("#dlNewCo").value);
    const [y, m, day2] = $2("#dlNewClose").value.split("-").map(Number);
    const st = $2("#dlNewStage").value;
    const d = {
      id: `d${DEALS.length + 100}`,
      name: $2("#dlNewName").value.trim(),
      company: co.id,
      contact: $2("#dlNewCt").value,
      owner: ME.id,
      stage: st,
      value: Number($2("#dlNewValue").value),
      prob: stage(st).prob,
      close: new Date(y, m - 1, day2),
      next: "First call",
      created: TODAY,
      i: DEALS.length
    };
    DEALS.push(d);
    Modal.getInstance($2("#dlNew")).hide();
    $2("#dlNewForm").reset();
    $2("#dlNewForm").classList.remove("was-validated");
    $2("#dlNewClose").value = iso(new Date(TODAY.getFullYear(), TODAY.getMonth() + 1, TODAY.getDate()));
    fillContacts();
    paint();
    toast(`${d.name} added to ${stage(st).name}`, {
      undo: () => {
        DEALS.splice(DEALS.indexOf(d), 1);
        paint();
      }
    });
  });
  var MONTHS = Array.from({ length: 4 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth() + i, 1));
  var inMonth = (d, m) => d.close.getFullYear() === m.getFullYear() && d.close.getMonth() === m.getMonth();
  function drawCharts() {
    const open = DEALS.filter(isOpen);
    V.xy($2("#dlFc"), {
      label: "Open deals by close month",
      labels: MONTHS.map((m) => m.toLocaleString("en", { month: "short", year: "numeric" })),
      legend: $2("#dlFcL"),
      money: true,
      series: [
        { name: "Total value", type: "bar", color: "--ch-5", values: MONTHS.map((m) => sum(open.filter((d) => inMonth(d, m)))) },
        {
          name: "Weighted",
          type: "bar",
          color: "--ch-1",
          values: MONTHS.map(
            (m) => Math.round(
              sum(
                open.filter((d) => inMonth(d, m)),
                weighted
              )
            )
          )
        }
      ]
    });
  }
  var REACHED = [54, 38, 24, 14, 9];
  V.funnel($2("#dlFun"), {
    label: "Deals that reached each stage",
    color: "--ch-2",
    steps: [...OPEN_STAGES.map((s) => s.name), "Won"].map((name, i) => ({ name, value: REACHED[i] }))
  });
  var closed = DEALS.filter((d) => !isOpen(d)).sort((a, b) => b.close - a.close);
  render(
    $2("#dlWhy"),
    html4`${closed.map(
      (d) => html4`<li>
        <span class="dl-why-i ${d.stage === "won" ? "is-won" : "is-lost"}" aria-hidden="true"
          >${icon(d.stage === "won" ? "circle-check" : "circle-x")}</span
        >
        <span class="rec"
          ><span><b>${d.name}</b><small>${company(d.company).name} · ${when(d.close)}</small></span></span
        >
        <span class="dl-why">${d.next}</span>
        ${dealTag(d.stage)}
        <b class="num">${k(d.value)}</b>
      </li>`
    )}`
  );
  initTips($2(".view-sw"));
  paint();
})();
