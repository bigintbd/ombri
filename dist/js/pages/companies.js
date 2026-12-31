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
  var dealsOf = (rec) => DEALS.filter((d) => rec.id.startsWith("co") ? d.company === rec.id : d.contact === rec.id);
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
  var STAGE_TONE = { Lead: "neutral", Prospect: "note", Customer: "positive", Churned: "critical" };
  var HEALTH_TONE = { Healthy: "positive", Watch: "caution", "At risk": "critical" };
  var DEAL_TONE = { lead: "neutral", qualified: "note", proposal: "accent", negotiation: "caution", won: "positive", lost: "critical" };
  var TIER_TONE = { Platinum: "accent", Gold: "caution", Silver: "neutral", Bronze: "note" };
  var pill = (t, text) => html3`<span class="badge badge-dot rounded-pill badge-soft-${t}">${text}</span>`;
  var contactTag = (s) => pill(STAGE_TONE[s], s);
  var healthTag = (s) => pill(HEALTH_TONE[s], s);
  var dealTag = (id) => pill(DEAL_TONE[id], stage(id).name);
  var tierTag = (t) => html3`<span class="badge rounded-pill badge-soft-${TIER_TONE[t]}">${t}</span>`;
  var logo = (co, size = "") => html3`<span class="av av-initials ${size} is-square ${tone2(co.i + 2)}" aria-hidden="true">${initials2(co.name)}</span>`;
  var twoInitials = (name) => {
    const w = name.split(" ");
    return `${w[0][0]}${w.length > 1 ? w[w.length - 1][0] : ""}`.toUpperCase();
  };
  var pic = (c, size = "") => html3`<span class="av ${size} ${tone2(c.i)}" data-shape="${["flower", "cookie", "clover"][c.i % 3]}" aria-hidden="true"
    >${twoInitials(c.name)}</span
  >`;
  var k = (v) => v >= 1e6 ? `$${(v / 1e6).toFixed(2)}M` : v >= 1e3 ? `$${(v / 1e3).toFixed(v >= 1e4 ? 0 : 1)}k` : `$${v}`;

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/companies.js
  var { dom: dom4, table, stats, viz: V, initTips, shapes } = window.Ombri;
  var { $: $2, $$: $$2, html: html4, render, icon } = dom4;
  var { Offcanvas } = window.bootstrap;
  var TIERS = ["Platinum", "Gold", "Silver", "Bronze"];
  var TIER_COLOR = { Platinum: "--ch-1", Gold: "--ch-3", Silver: "--ch-5", Bronze: "--ch-2" };
  var isOpen = (d) => d.stage !== "won" && d.stage !== "lost";
  var sum = (list) => list.reduce((s, d) => s + d.value, 0);
  var figs = (co) => {
    const deals = dealsOf(co);
    return { people: contactsOf(co).length, open: sum(deals.filter(isOpen)), won: sum(deals.filter((d) => d.stage === "won")), deals };
  };
  var state = { tier: "All", q: "", ind: "", health: "", sort: "won", view: localStorage.getItem("ombri.companies.view") || "cards" };
  var SORTS = {
    won: (a, b) => figs(b).won - figs(a).won || figs(b).open - figs(a).open,
    open: (a, b) => figs(b).open - figs(a).open,
    people: (a, b) => figs(b).people - figs(a).people,
    name: (a, b) => a.name.localeCompare(b.name)
  };
  var won = sum(DEALS.filter((d) => d.stage === "won"));
  var open = sum(DEALS.filter(isOpen));
  stats($2("#coStats"), [
    {
      label: "Companies",
      value: String(COMPANIES.length),
      change: "+2",
      icon: "building-2",
      spark: [9, 10, 10, 11, 11, 12, 12, 13, 13, 14],
      note: `${CONTACTS.length} people in them`
    },
    {
      label: "Open deals",
      value: k(open),
      change: "+12%",
      icon: "handshake",
      spark: [210, 240, 250, 270, 300, 310, 330, 350, 370, 383],
      note: `${DEALS.filter(isOpen).length} deals`
    },
    {
      label: "Won this year",
      value: k(won),
      change: "+18%",
      icon: "trophy",
      spark: [8, 12, 15, 18, 22, 26, 30, 33, 38, 44],
      sparkType: "bar",
      note: "Across 3 deals"
    },
    {
      label: "At risk",
      value: String(COMPANIES.filter((c) => c.health === "At risk").length),
      change: "-1",
      trend: "down",
      icon: "heart-pulse",
      spark: [4, 4, 3, 3, 3, 3, 2, 3, 2, 2],
      note: "Healthy accounts first"
    }
  ]);
  [...new Set(COMPANIES.map((c) => c.industry))].sort().forEach((x) => $2("#coInd").append(new Option(x, x)));
  function base(co) {
    const q = fold(state.q.trim());
    if (q && !fold([co.name, co.city, co.country, co.industry].join(" ")).includes(q)) return false;
    if (state.ind && co.industry !== state.ind) return false;
    if (state.health && co.health !== state.health) return false;
    return true;
  }
  function drawChips() {
    const seen = COMPANIES.filter(base);
    render(
      $2("#coChips"),
      html4`${["All", ...TIERS].map(
        (t) => html4`<button type="button" class="app-chip" data-tier="${t}" aria-pressed="${String(state.tier === t)}">
          ${t}<small>${t === "All" ? seen.length : seen.filter((c) => c.tier === t).length}</small>
        </button>`
      )}`
    );
  }
  function card(co) {
    const f = figs(co);
    const people = contactsOf(co);
    return html4`<li class="rcard">
    <div class="rcard-top">
      ${logo(co, "av-md")}
      <div class="co-t">
        <h3 class="rcard-t"><button type="button" class="co-open" data-open="${co.id}">${co.name}</button></h3>
        <small>${co.industry} · ${co.city}, ${co.country}</small>
      </div>
    </div>
    <div class="co-tags">${tierTag(co.tier)}${healthTag(co.health)}</div>
    <dl class="rcard-figs">
      <div>
        <dt>Open deals</dt>
        <dd>${f.open ? k(f.open) : "\u2013"}</dd>
      </div>
      <div>
        <dt>Won</dt>
        <dd>${f.won ? k(f.won) : "\u2013"}</dd>
      </div>
      <div>
        <dt>Size</dt>
        <dd>${co.size}</dd>
      </div>
      <div>
        <dt>Customer since</dt>
        <dd>${when(co.since, true)}</dd>
      </div>
    </dl>
    <div class="rcard-foot">
      <span class="avs"
        >${people.slice(0, 4).map((c) => pic(c, "av-xs"))}${people.length > 4 ? html4`<span class="av av-xs av-more" aria-hidden="true">+${people.length - 4}</span>` : ""}</span
      >
      <span class="visually-hidden">${plural(people.length, "person", "people")}</span>
      <span class="dt-who">${face(person(co.owner), "av-xs")}<span>${person(co.owner).first}</span></span>
    </div>
  </li>`;
  }
  var grid = table($2("#coTable"), {
    label: "Companies",
    rows: [],
    pageSizes: [10, 20],
    columnsMenu: true,
    export: { file: "northwind-companies", title: "Northwind companies" },
    columns: [
      {
        key: "name",
        label: "Company",
        sort: true,
        toggle: false,
        cell: (co) => html4`<span class="rec"
          >${logo(co, "av-sm")}<span
            ><button type="button" class="co-open" data-open="${co.id}">${co.name}</button><small>${co.industry}</small></span
          ></span
        >`,
        csv: (co) => co.name
      },
      {
        key: "city",
        label: "Where",
        sort: true,
        hide: "md",
        cell: (co) => `${co.city}, ${co.country}`,
        csv: (co) => `${co.city}, ${co.country}`
      },
      {
        key: "tier",
        label: "Tier",
        sort: true,
        sortValue: (co) => TIERS.indexOf(co.tier),
        cell: (co) => tierTag(co.tier),
        csv: (co) => co.tier
      },
      { key: "health", label: "Health", sort: true, cell: (co) => healthTag(co.health), csv: (co) => co.health },
      {
        key: "people",
        label: "People",
        sort: true,
        align: "end",
        hide: "sm",
        sortValue: (co) => figs(co).people,
        cell: (co) => String(figs(co).people),
        csv: (co) => figs(co).people
      },
      {
        key: "open",
        label: "Open",
        sort: true,
        align: "end",
        sortValue: (co) => figs(co).open,
        cell: (co) => html4`<span class="num">${k(figs(co).open)}</span>`,
        csv: (co) => figs(co).open
      },
      {
        key: "won",
        label: "Won",
        sort: true,
        align: "end",
        hide: "sm",
        sortValue: (co) => figs(co).won,
        cell: (co) => html4`<span class="num">${k(figs(co).won)}</span>`,
        csv: (co) => figs(co).won
      },
      {
        key: "owner",
        label: "Owner",
        sort: true,
        hide: "md",
        sortValue: (co) => person(co.owner).name,
        cell: (co) => html4`<span class="dt-who">${face(person(co.owner), "av-xs")}<span>${person(co.owner).first}</span></span>`,
        csv: (co) => person(co.owner).name
      }
    ],
    empty: { title: "No companies match", text: "Try another name, tier or industry." }
  });
  function paint() {
    const list = COMPANIES.filter((co) => base(co) && (state.tier === "All" || co.tier === state.tier)).sort(SORTS[state.sort]);
    drawChips();
    $2("#coCount").textContent = plural(list.length, "company", "companies");
    const cards = state.view === "cards";
    $2("#coCards").hidden = !cards || !list.length;
    $2("#coTable").hidden = cards;
    $2("#coNone").hidden = !cards || list.length > 0;
    if (cards) {
      render($2("#coCards"), html4`${list.map(card)}`);
      shapes.apply($2("#coCards"));
    } else grid.setRows(list);
    $$2(".view-sw [data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
  }
  $2("#coChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tier]");
    if (!b) return;
    state.tier = b.dataset.tier;
    paint();
    $2(`#coChips [data-tier="${state.tier}"]`).focus();
  });
  var timer = 0;
  $2("#coQ").addEventListener("input", (e) => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      state.q = e.target.value;
      paint();
    }, 120);
  });
  [
    ["#coInd", "ind"],
    ["#coHealth", "health"],
    ["#coSort", "sort"]
  ].forEach(
    ([sel, key]) => $2(sel).addEventListener("change", (e) => {
      state[key] = e.target.value;
      paint();
    })
  );
  $$2(".view-sw [data-view]").forEach(
    (b) => b.addEventListener("click", () => {
      state.view = b.dataset.view;
      localStorage.setItem("ombri.companies.view", state.view);
      paint();
    })
  );
  var panel = $2("#coPanel");
  var sheet = Offcanvas.getOrCreateInstance(panel);
  function openPanel(co) {
    const f = figs(co);
    const people = contactsOf(co);
    render(
      $2("#coPanelId"),
      html4`${logo(co, "av-md")}<span><b id="coPanelH">${co.name}</b><small>${co.industry} · ${co.size} people</small></span>`
    );
    render(
      $2("#coPanelBody"),
      html4`<div class="co-tags">${tierTag(co.tier)}${healthTag(co.health)}</div>
      <dl class="ent-figs co-figs">
        <div>
          <dt>Open deals</dt>
          <dd>${k(f.open)}</dd>
        </div>
        <div>
          <dt>Won</dt>
          <dd>${k(f.won)}</dd>
        </div>
        <div>
          <dt>People</dt>
          <dd>${f.people}</dd>
        </div>
        <div>
          <dt>Since</dt>
          <dd>${when(co.since, true)}</dd>
        </div>
      </dl>
      <ul class="contact-list">
        <li>${icon("map-pin")}<span>${co.city}, ${co.country}</span></li>
        <li>${icon("globe")}<a href="https://${co.domain}" rel="noopener">${co.domain}</a></li>
        <li>${face(person(co.owner), "av-xs")}<span>Looked after by ${person(co.owner).name}</span></li>
      </ul>
      <h3 class="side-h">People</h3>
      <ul class="co-list list-unstyled">
        ${people.map(
        (c) => html4`<li>
              <span class="rec"
                >${pic(c, "av-sm")}<span><a href="contact.html?id=${c.id}">${c.name}</a><small>${c.title}</small></span></span
              >${contactTag(c.stage)}
            </li>`
      )}
      </ul>
      <h3 class="side-h">Deals</h3>
      <ul class="co-list list-unstyled">
        ${f.deals.length ? f.deals.map(
        (d) => html4`<li>
                    <span class="rec"
                      ><span><b>${d.name}</b><small>${d.next}</small></span></span
                    >
                    <span class="co-deal">${dealTag(d.stage)}<b class="num">${k(d.value)}</b></span>
                  </li>`
      ) : html4`<li class="co-none">No deals yet</li>`}
      </ul>`
    );
    sheet.show();
    panel.addEventListener("shown.bs.offcanvas", () => shapes.apply(panel), { once: true });
  }
  var opener = null;
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    opener = b;
    openPanel(COMPANIES.find((c) => c.id === b.dataset.open));
  });
  panel.addEventListener("hidden.bs.offcanvas", () => opener?.focus());
  V.donut($2("#coTier"), {
    label: "Won by tier",
    legend: $2("#coTierL"),
    center: { value: k(won), label: "won" },
    items: TIERS.map((t) => ({
      name: t,
      value: sum(DEALS.filter((d) => d.stage === "won" && COMPANIES.find((c) => c.id === d.company).tier === t)) || 0,
      color: TIER_COLOR[t]
    })).filter((x) => x.value)
  });
  var COUNTRIES = [...new Set(COMPANIES.map((c) => c.country))].map((country) => {
    const cos = COMPANIES.filter((c) => c.country === country);
    return { country, n: cos.length, open: sum(DEALS.filter((d) => isOpen(d) && cos.some((c) => c.id === d.company))), cos };
  }).sort((a, b) => b.open - a.open);
  table($2("#coWhere"), {
    label: "Companies by country",
    rows: COUNTRIES,
    pageSizes: [10],
    columns: [
      {
        key: "country",
        label: "Country",
        sort: true,
        cell: (r2) => html4`<span class="rec"
          ><span><b>${r2.country}</b><small>${r2.cos.map((c) => c.city).join(", ")}</small></span></span
        >`
      },
      { key: "n", label: "Companies", sort: true, align: "end" },
      { key: "open", label: "Open deals", sort: true, align: "end", cell: (r2) => html4`<span class="num">${k(r2.open)}</span>` }
    ]
  });
  initTips($2(".view-sw"));
  paint();
})();
