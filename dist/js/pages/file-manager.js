(() => {
  // src/js/apps/art.js
  var SHADOW = '<ellipse class="sh" cx="60" cy="101" rx="34" ry="5"/>';
  var DRAW = {
    tote: '<path class="sk" d="M47 48c0-17 26-17 26 0"/><path class="o" d="M33 46h54l-5 50H38z"/><path class="d" d="M33 46h54l-1 8H34z"/><rect class="w" x="48" y="64" width="24" height="15" rx="2"/>',
    mugs: '<rect class="d" x="62" y="42" width="26" height="36" rx="5"/><path class="sd" d="M88 50c9 0 9 18 0 18"/><rect class="o" x="32" y="54" width="32" height="42" rx="6"/><path class="so" d="M64 62c11 0 11 22 0 22"/><ellipse class="d" cx="48" cy="57" rx="13" ry="3"/><rect class="l" x="38" y="66" width="6" height="22" rx="3"/>',
    throw: '<rect class="d" x="26" y="70" width="68" height="22" rx="8"/><rect class="o" x="28" y="50" width="64" height="24" rx="8"/><path class="sl" d="M36 58h48M36 66h48"/><path class="sd" d="M30 92v6M38 92v6M46 92v6M54 92v6M62 92v6M70 92v6M78 92v6M86 92v6"/>',
    desklamp: '<ellipse class="k" cx="42" cy="96" rx="16" ry="4"/><path class="so" d="M42 94V66l26-22"/><path class="o" d="M60 38l24-8 8 20-26 8z"/><circle class="fl" cx="78" cy="58" r="5"/>',
    sidetable: '<path class="smd" d="M42 62l-6 34M78 62l6 34M60 66v32"/><path class="md" d="M30 52v5c0 5 13 9 30 9s30-4 30-9v-5c0 5-13 9-30 9s-30-4-30-9z"/><ellipse class="m" cx="60" cy="52" rx="30" ry="9"/><rect class="o" x="53" y="35" width="14" height="15" rx="3"/>',
    notebook: '<g transform="rotate(-8 60 64)"><rect class="w" x="42" y="34" width="44" height="60" rx="4"/><rect class="o" x="38" y="34" width="44" height="60" rx="4"/><rect class="d" x="38" y="34" width="8" height="60" rx="3"/><rect class="k" x="70" y="34" width="4" height="60"/></g>',
    kettle: '<path class="so" d="M40 84C26 80 26 62 17 55"/><path class="sk" d="M82 64c13 0 13 24 0 26"/><path class="o" d="M38 96c-3-26 6-40 22-40s25 14 22 40z"/><ellipse class="d" cx="60" cy="57" rx="14" ry="4"/><circle class="k" cx="60" cy="50" r="4"/><path class="sl" d="M46 70v16"/>',
    robe: '<path class="sk" d="M60 26v-4a4 4 0 1 1 4 4"/><path class="sk" d="M60 28L34 40M60 28l26 12"/><path class="o" d="M36 40l24-6 24 6 8 56H28z"/><path class="d" d="M50 36l10 24 10-24z"/><rect class="d" x="31" y="66" width="58" height="6" rx="2"/>',
    pendant: '<path class="sk" d="M60 8v30"/><path class="m" d="M28 78c0-24 14-40 32-40s32 16 32 40z"/><path class="smd" d="M36 64h48M32 72h56M60 40v38M46 44l-8 34M74 44l8 34"/><circle class="fl" cx="60" cy="83" r="6"/>',
    candle: '<path class="fl" d="M60 34c6 7 6 11 0 15-6-4-6-8 0-15z"/><path class="sk" d="M60 58v-8"/><rect class="g" x="40" y="46" width="40" height="50" rx="6"/><rect class="o" x="44" y="58" width="32" height="34" rx="4"/><rect class="w" x="46" y="70" width="28" height="12" rx="2"/>',
    tray: '<ellipse class="md" cx="60" cy="80" rx="42" ry="14"/><ellipse class="m" cx="60" cy="75" rx="42" ry="14"/><ellipse class="md" cx="60" cy="75" rx="33" ry="9" opacity=".45"/><rect class="o" x="46" y="60" width="13" height="14" rx="3"/><circle class="l" cx="72" cy="70" r="6"/>',
    cushion: '<rect class="d" x="16" y="66" width="88" height="24" rx="11"/><rect class="o" x="16" y="58" width="88" height="24" rx="11"/><circle class="d" cx="38" cy="70" r="2.6"/><circle class="d" cx="60" cy="70" r="2.6"/><circle class="d" cx="82" cy="70" r="2.6"/>',
    knife: '<path class="mt" d="M22 88L78 36c7-5 13 1 8 8L34 96z"/><path class="mtd" d="M22 88L78 36l3 3L28 92z"/><path class="o" d="M80 42l16-14c5-3 9 1 6 6L88 48z"/><circle class="w" cx="90" cy="38" r="1.8"/><circle class="w" cx="96" cy="33" r="1.8"/>',
    journal: '<path class="rd" d="M70 92v12l4-3 4 3V92z"/><rect class="o" x="36" y="28" width="48" height="66" rx="4"/><rect class="d" x="36" y="28" width="8" height="66" rx="3"/><rect class="w" x="51" y="44" width="26" height="13" rx="2"/><path class="sl" d="M54 66h20M54 72h14"/>',
    planter: '<path class="lf" d="M60 58C45 52 39 35 43 24c13 6 17 21 17 34z"/><path class="lf2" d="M60 58c12-9 27-9 33-2-10 9-23 9-33 2z"/><path class="lf2" d="M60 60c-12-2-25 2-31 10 13 4 23 0 31-10z"/><path class="o" d="M38 62h44l-6 34H44z"/><rect class="d" x="34" y="57" width="52" height="10" rx="3"/>',
    seeds: '<rect class="w" x="30" y="30" width="36" height="54" rx="3"/><rect class="o" x="30" y="30" width="36" height="11" rx="3"/><circle class="lf" cx="48" cy="61" r="10"/><path class="lf2" d="M48 61c0-7 5-10 9-9-1 5-5 8-9 9z"/><path class="o" d="M72 80h24l-3 18H75z"/><path class="lf" d="M84 80c0-9 6-13 11-11-2 7-6 10-11 11z"/><path class="lf2" d="M84 80c0-7-5-10-9-9 1 5 5 8 9 9z"/>',
    towels: '<rect class="d" x="24" y="70" width="72" height="22" rx="6"/><rect class="o" x="28" y="48" width="64" height="24" rx="6"/><path class="sl" d="M38 48v24M48 48v24M58 48v24M68 48v24M78 48v24M28 60h64"/><rect class="l" x="24" y="84" width="72" height="3"/>',
    soap: '<rect class="d" x="28" y="78" width="64" height="16" rx="6"/><rect class="o" x="33" y="63" width="54" height="17" rx="6"/><rect class="l" x="38" y="48" width="44" height="17" rx="6"/><path class="lf" d="M74 40c4-6 12-8 16-4-4 6-11 7-16 4z"/>',
    sheets: '<rect class="w" x="22" y="72" width="76" height="20" rx="5"/><rect class="o" x="26" y="55" width="68" height="19" rx="5"/><rect class="l" x="30" y="39" width="60" height="18" rx="5"/><path class="sd" d="M34 64h52"/><path class="sl" d="M36 48h48"/>',
    carafe: '<path class="g" d="M50 28h20v16c12 8 18 20 18 34 0 10-7 16-28 16s-28-6-28-16c0-14 6-26 18-34z"/><path class="o" opacity=".55" d="M33 76c9 3 45 3 54 0 0 11-6 17-27 17s-27-6-27-17z"/><path class="sk" d="M50 28h20"/><path class="sl" d="M44 58c-4 5-6 11-6 16"/>',
    beanie: '<circle class="l" cx="60" cy="34" r="9"/><path class="o" d="M31 82c0-27 12-42 29-42s29 15 29 42z"/><rect class="d" x="27" y="76" width="66" height="18" rx="7"/><path class="sl" d="M37 78v14M47 78v14M57 78v14M67 78v14M77 78v14M87 78v14"/>',
    floorlamp: '<ellipse class="k" cx="60" cy="99" rx="15" ry="3.5"/><path class="smd" d="M60 97V42"/><ellipse class="fl" cx="60" cy="44" rx="14" ry="3" opacity=".8"/><path class="o" d="M41 43l7-24h24l7 24z"/><path class="d" d="M41 43h38l-1 3H42z"/>',
    bookshelf: '<rect class="md" x="30" y="20" width="60" height="80" rx="3"/><rect class="m" x="34" y="24" width="52" height="72" rx="1"/><path class="smd" d="M34 48h52M34 72h52"/><rect class="o" x="38" y="30" width="7" height="18"/><rect class="d" x="46" y="33" width="6" height="15"/><rect class="k" x="53" y="31" width="5" height="17"/><rect class="l" x="64" y="54" width="8" height="18"/><rect class="o" x="73" y="57" width="6" height="15"/><rect class="rd" x="40" y="77" width="7" height="19"/><rect class="d" x="48" y="79" width="6" height="17"/><circle class="lf" cx="76" cy="86" r="6"/>',
    kneeler: '<path class="sk" d="M34 64c0-18 12-18 12 0M74 64c0-18 12-18 12 0"/><rect class="d" x="24" y="70" width="72" height="22" rx="9"/><rect class="o" x="24" y="62" width="72" height="22" rx="9"/><path class="sl" d="M36 73h48"/>'
  };
  var BY_NAME = {
    "Linen tote": "tote",
    "Stoneware mug set": "mugs",
    "Wool throw": "throw",
    "Arc desk lamp": "desklamp",
    "Oak side table": "sidetable",
    "Field notebook": "notebook",
    "Pour-over kettle": "kettle",
    "Cotton robe": "robe",
    "Rattan pendant": "pendant",
    "Cedar candle": "candle",
    "Walnut tray": "tray",
    "Bench cushion": "cushion",
    "Chef knife": "knife",
    "Recipe journal": "journal",
    "Terracotta planter": "planter",
    "Herb seed kit": "seeds",
    "Waffle bath towel": "towels",
    "Olive soap trio": "soap",
    "Linen bed sheet": "sheets",
    "Glass carafe": "carafe",
    "Wool beanie": "beanie",
    "Brass floor lamp": "floorlamp",
    "Ash bookshelf": "bookshelf",
    "Garden kneeler": "kneeler"
  };
  var BY_CAT = {
    Home: "throw",
    Kitchen: "mugs",
    Apparel: "tote",
    Lighting: "floorlamp",
    Furniture: "sidetable",
    Books: "notebook",
    Garden: "planter",
    Bath: "towels"
  };
  var drawing = (p) => {
    const key = BY_NAME[p.name] || BY_CAT[p.cat] || "tote";
    return `<svg class="pic" viewBox="0 0 120 120" aria-hidden="true">${SHADOW}${DRAW[key]}</svg>`;
  };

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
  function ago(d) {
    const days = Math.floor((TODAY - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    if (days <= 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    if (days < 60) return Math.round(days / 7) === 1 ? "1 week ago" : `${Math.round(days / 7)} weeks ago`;
    return `${Math.round(days / 30)} months ago`;
  }
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var art = (p, size = "", t = p.colours?.[0]?.[2] || tone(p.i)) => html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p))}</span>`;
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
  var TEAM = RAW2.map(([name, role, team, place2, status], i) => {
    const first = name.split(" ")[0];
    return {
      id: `u${i + 1}`,
      name,
      first,
      email: `${first.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}@northwind.store`,
      role,
      team,
      place: place2,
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

  // src/js/pages/file-manager.js
  var { dom: dom3, toast, states } = window.Ombri;
  var { $: $2, $$: $$2, html: html3, raw: raw2, render, icon, fmt } = dom3;
  var { Modal, Offcanvas } = window.bootstrap;
  var KINDS = {
    folder: { name: "Folder", icon: "folder", group: "" },
    pdf: { name: "PDF document", icon: "file-text", group: "docs", ext: "pdf" },
    doc: { name: "Document", icon: "file-text", group: "docs", ext: "docx" },
    sheet: { name: "Spreadsheet", icon: "file-spreadsheet", group: "docs", ext: "xlsx" },
    slides: { name: "Presentation", icon: "presentation", group: "docs", ext: "pptx" },
    image: { name: "Picture", icon: "image", group: "media", ext: "jpg" },
    video: { name: "Video", icon: "film", group: "media", ext: "mp4" },
    audio: { name: "Sound", icon: "music", group: "media", ext: "mp3" },
    zip: { name: "Archive", icon: "file-archive", group: "other", ext: "zip" },
    code: { name: "Code", icon: "file-code", group: "other", ext: "json" },
    file: { name: "File", icon: "file", group: "other", ext: "" }
  };
  var GROUPS = [
    ["docs", "Documents", 1],
    ["media", "Pictures and video", 2],
    ["other", "Other", 3]
  ];
  var EXT_KIND = {
    pdf: "pdf",
    doc: "doc",
    docx: "doc",
    txt: "doc",
    md: "doc",
    rtf: "doc",
    odt: "doc",
    xls: "sheet",
    xlsx: "sheet",
    csv: "sheet",
    ods: "sheet",
    ppt: "slides",
    pptx: "slides",
    key: "slides",
    jpg: "image",
    jpeg: "image",
    png: "image",
    gif: "image",
    webp: "image",
    svg: "image",
    avif: "image",
    heic: "image",
    mp4: "video",
    mov: "video",
    webm: "video",
    mp3: "audio",
    wav: "audio",
    m4a: "audio",
    zip: "zip",
    rar: "zip",
    "7z": "zip",
    gz: "zip",
    json: "code",
    js: "code",
    css: "code",
    html: "code",
    xml: "code"
  };
  var kindOf = (name) => EXT_KIND[(name.split(".").pop() || "").toLowerCase()] || "file";
  var QUOTA = 50 * 1024 ** 3;
  var MB = 1024 ** 2;
  var seq = 0;
  var items = [];
  var day = (n, h = 10) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - n, h, n * 17 % 60);
  var owner = (n) => TEAM[n % TEAM.length].id;
  function add(parent, name, o = {}) {
    const kind = o.kind || (o.folder ? "folder" : kindOf(name));
    const it = {
      id: `f${++seq}`,
      name,
      kind,
      parent,
      size: kind === "folder" ? 0 : Math.round(o.size ?? (0.2 + seq * 37 % 90 / 10) * MB),
      mod: o.mod || day(seq * 7 % 60, 9 + seq % 8),
      made: null,
      owner: o.owner || owner(seq % 5),
      starred: !!o.star,
      shared: o.shared || [],
      trashed: 0,
      p: o.p ?? null,
      url: null,
      log: []
    };
    it.made = o.made || new Date(it.mod.getTime() - seq * 5 % 40 * 864e5);
    items.push(it);
    return it.id;
  }
  var folder = (parent, name, o = {}) => add(parent, name, { ...o, folder: true });
  var ROOT = "root";
  {
    const photos = folder(ROOT, "Product photos", { star: true, shared: ["u2", "u4", "u7"], mod: day(1, 15) });
    PRODUCTS.slice(0, 18).forEach(
      (p, i) => add(photos, `${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}.jpg`, {
        kind: "image",
        p: p.id,
        size: (1.8 + i * 13 % 30 / 10) * MB,
        mod: day(i * 2 + 1, 11),
        owner: i % 3 ? "u4" : ME.id
      })
    );
    const shoot = folder(photos, "Spring shoot raw", { mod: day(9) });
    PRODUCTS.slice(18, 26).forEach(
      (p, i) => add(shoot, `IMG_${4031 + i}.jpg`, { kind: "image", p: p.id, size: (8 + i) * MB, mod: day(9 + i, 14), owner: "u4" })
    );
    const inv = folder(ROOT, "Invoices 2026", { shared: ["u3"], mod: day(0, 9) });
    ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November"].forEach(
      (m, i) => add(inv, `Supplier invoices ${m}.pdf`, { size: (0.6 + i % 4 * 0.35) * MB, mod: day(330 - i * 30), owner: "u3" })
    );
    add(inv, "Supplier invoices December.pdf", { size: 0.9 * MB, mod: day(0, 9), owner: "u3", star: true });
    add(inv, "VAT return Q3.xlsx", { size: 0.3 * MB, mod: day(52), owner: "u3" });
    const mkt = folder(ROOT, "Marketing", { shared: ["u7", "u12"], mod: day(2) });
    const brand = folder(mkt, "Brand kit", { star: true, mod: day(40) });
    add(brand, "Northwind logo pack.zip", { size: 24 * MB, mod: day(40), owner: "u7" });
    add(brand, "Brand guidelines.pdf", { size: 6.4 * MB, mod: day(44), owner: "u7" });
    add(brand, "Colours and type.pdf", { size: 2.1 * MB, mod: day(44), owner: "u7" });
    add(brand, "theme-tokens.json", { size: 0.02 * MB, mod: day(30), owner: ME.id });
    const sale = folder(mkt, "January sale", { mod: day(2) });
    add(sale, "Sale email draft.docx", { size: 0.4 * MB, mod: day(2, 16), owner: "u12", star: true });
    add(sale, "Sale banner.png", { kind: "image", p: PRODUCTS[3].id, size: 3.2 * MB, mod: day(3), owner: "u7" });
    add(sale, "Sale plan.pptx", { size: 12 * MB, mod: day(5), owner: ME.id });
    add(sale, "Behind the scenes.mp4", { size: 340 * MB, mod: day(6), owner: "u12" });
    add(sale, "Radio spot.mp3", { size: 4.8 * MB, mod: day(8), owner: "u12" });
    add(mkt, "Campaign results 2026.xlsx", { size: 1.1 * MB, mod: day(12), owner: "u12" });
    add(mkt, "Influencer list.xlsx", { size: 0.2 * MB, mod: day(20), owner: "u12", shared: [ME.id] });
    const contracts = folder(ROOT, "Supplier contracts", { mod: day(25) });
    ["Hearth & Loom", "Copper Lane", "Fernwood Ceramics", "Tidewater Linen", "Oak & Ash"].forEach(
      (s, i) => add(contracts, `${s} agreement.pdf`, { size: (0.8 + i * 0.2) * MB, mod: day(25 + i * 18), owner: ME.id })
    );
    const ware = folder(ROOT, "Warehouse", { shared: ["u5", "u9"], mod: day(1) });
    add(ware, "Stock count December.xlsx", { size: 0.8 * MB, mod: day(1, 18), owner: "u5" });
    add(ware, "Packing checklist.docx", { size: 0.1 * MB, mod: day(15), owner: "u5" });
    add(ware, "Shelf map.pdf", { size: 1.4 * MB, mod: day(60), owner: "u9" });
    add(ware, "Fire drill.mp4", { size: 210 * MB, mod: day(90), owner: "u9" });
    const rep = folder(ROOT, "Reports", { mod: day(3) });
    add(rep, "Sales by month.xlsx", { size: 0.6 * MB, mod: day(3), owner: ME.id, star: true });
    add(rep, "Customer survey.pdf", { size: 3.3 * MB, mod: day(27), owner: "u2" });
    add(rep, "Board pack November.pptx", { size: 18 * MB, mod: day(24), owner: ME.id });
    folder(rep, "Archive", { mod: day(200) });
    add(ROOT, "Team rota.xlsx", { size: 0.1 * MB, mod: day(0, 8), owner: "u2", shared: [ME.id] });
    add(ROOT, "Store opening hours.docx", { size: 0.05 * MB, mod: day(70), owner: ME.id });
    add(ROOT, "Website backup.zip", { size: 1.9 * 1024 * MB, mod: day(14), owner: ME.id });
    const old = add(ROOT, "Old price list.xlsx", { size: 0.2 * MB, mod: day(120), owner: ME.id });
    const draft = add(ROOT, "Draft returns policy.docx", { size: 0.1 * MB, mod: day(40), owner: ME.id });
    [old, draft].forEach((id, i) => Object.assign(byId(id), { trashed: TODAY.getTime() - (i + 2) * 864e5 }));
    items.forEach((it, i) => {
      it.log = [
        ["made", it.owner, it.made],
        ...it.mod - it.made > 864e5 ? [["changed", owner(i + 2), it.mod]] : [],
        ...it.shared.length ? [["shared", it.owner, new Date(it.made.getTime() + 864e5)]] : []
      ];
    });
  }
  function byId(id) {
    return items.find((x) => x.id === id);
  }
  var live = () => items.filter((x) => !x.trashed);
  var kids = (id) => live().filter((x) => x.parent === id);
  var isFolder = (it) => it.kind === "folder";
  var pathOf = (id) => {
    const out = [];
    for (let it = byId(id); it; it = byId(it.parent)) out.unshift(it);
    return out;
  };
  var inside = (id, anc) => pathOf(id).some((x) => x.id === anc);
  var deep = (id) => {
    const out = [];
    const walk = (pid) => items.filter((x) => x.parent === pid).forEach((x) => {
      out.push(x);
      if (isFolder(x)) walk(x.id);
    });
    walk(id);
    return out;
  };
  var sizeOf = (it) => isFolder(it) ? deep(it.id).filter((x) => !x.trashed).reduce((s, x) => s + x.size, 0) : it.size;
  var bytes = (n) => {
    if (n < 1024) return `${n} B`;
    const u = ["KB", "MB", "GB", "TB"];
    let v = n / 1024;
    let i = 0;
    while (v >= 1024 && i < u.length - 1) {
      v /= 1024;
      i++;
    }
    return `${fmt(v, v < 10 ? 1 : 0)} ${u[i]}`;
  };
  var where = (it) => it.parent === ROOT ? "My files" : byId(it.parent)?.name || "My files";
  var nameTaken = (parent, name, except) => live().some((x) => x.parent === parent && x.id !== except && x.name.toLowerCase() === name.toLowerCase());
  function freeName(parent, name) {
    if (!nameTaken(parent, name)) return name;
    const dot = name.lastIndexOf(".");
    const [stem, ext] = dot > 0 ? [name.slice(0, dot), name.slice(dot)] : [name, ""];
    for (let n = 2; ; n++) if (!nameTaken(parent, `${stem} (${n})${ext}`)) return `${stem} (${n})${ext}`;
  }
  var log = (it, what) => it.log.push([what, ME.id, /* @__PURE__ */ new Date()]);
  var st = {
    place: "files",
    // files | recent | starred | shared | trash
    dir: ROOT,
    q: "",
    kind: "",
    sort: "name",
    desc: false,
    view: matchMedia("(max-width: 575.98px)").matches ? "list" : "grid",
    sel: /* @__PURE__ */ new Set(),
    anchor: null,
    focus: null,
    info: false,
    open: /* @__PURE__ */ new Set([ROOT])
    // folders open in the tree
  };
  var PLACES2 = [
    ["files", "My files", "hard-drive"],
    ["recent", "Recent", "clock"],
    ["starred", "Starred", "star"],
    ["shared", "Shared with me", "users"],
    ["trash", "Trash", "trash-2"]
  ];
  var fm = $2("#fm");
  var list = $2("#fItems");
  var body = $2("#fBody");
  var nav = $2("#fNav");
  var info = $2("#fInfo");
  var ctx = $2("#fCtx");
  var nameModal = new Modal("#fName");
  var moveModal = new Modal("#fMove");
  var prevModal = new Modal("#fPrev");
  var emptyModal = new Modal("#fEmptyAsk");
  function shown() {
    let pool;
    const q = fold(st.q.trim());
    if (st.place === "trash") pool = items.filter((x) => x.trashed && !(x.parent && byId(x.parent)?.trashed));
    else if (q)
      pool = live().filter(
        (x) => fold(x.name).includes(q) && !pathOf(x.id).slice(0, -1).some((a) => a.trashed)
      );
    else if (st.place === "recent")
      pool = live().filter((x) => !isFolder(x)).sort((a, b) => b.mod - a.mod).slice(0, 20);
    else if (st.place === "starred") pool = live().filter((x) => x.starred);
    else if (st.place === "shared") pool = live().filter((x) => x.owner !== ME.id && x.shared.includes(ME.id));
    else pool = kids(st.dir);
    if (st.kind) pool = pool.filter((x) => isFolder(x) || KINDS[x.kind].group === st.kind);
    if (st.place === "recent" && !q) return pool;
    const by = {
      name: (a, b) => a.name.localeCompare(b.name, void 0, { numeric: true, sensitivity: "base" }),
      mod: (a, b) => a.mod - b.mod,
      size: (a, b) => sizeOf(a) - sizeOf(b),
      kind: (a, b) => KINDS[a.kind].name.localeCompare(KINDS[b.kind].name) || a.name.localeCompare(b.name)
    }[st.sort];
    const dir = st.desc ? -1 : 1;
    return pool.sort((a, b) => (isFolder(b) - isFolder(a)) * 1 || by(a, b) * dir);
  }
  var view = [];
  function thumb(it, big = false) {
    if (it.url) return html3`<span class="fm-pic is-img"><img src="${it.url}" alt="" loading="lazy" decoding="async" /></span>`;
    if (it.p !== null && it.kind === "image") {
      const p = PRODUCTS.find((x) => x.id === it.p);
      if (p) return html3`<span class="fm-pic is-img">${art(p, big ? "art-xl" : "")}</span>`;
    }
    const k = KINDS[it.kind];
    return html3`<span class="fm-pic k-${it.kind}"
    >${icon(isFolder(it) ? "folder" : k.icon, big ? "" : "sm")}${k.ext ? html3`<b>${it.name.split(".").pop().slice(0, 4)}</b>` : ""}</span
  >`;
  }
  function drawPlaces() {
    const n = {
      files: live().length,
      recent: 0,
      starred: live().filter((x) => x.starred).length,
      shared: live().filter((x) => x.owner !== ME.id && x.shared.includes(ME.id)).length,
      trash: items.filter((x) => x.trashed).length
    };
    render(
      $2("#fPlaces"),
      html3`${PLACES2.map(
        ([k, label, ic]) => html3`<li>
          <button
            type="button"
            class="fm-place${st.place === k && !st.q ? " on" : ""}"
            data-place="${k}"
            ${st.place === k && !st.q ? raw2(' aria-current="true"') : ""}
            data-drop="${k === "files" ? ROOT : ""}"
          >
            ${icon(ic)}<span>${label}</span>${n[k] && k !== "files" ? html3`<small>${n[k]}</small>` : ""}
          </button>
        </li>`
      )}`
    );
  }
  function drawTree() {
    const branch = (pid, depth) => kids(pid).filter(isFolder).sort((a, b) => a.name.localeCompare(b.name)).map((f) => {
      const sub = kids(f.id).some(isFolder);
      const open2 = st.open.has(f.id);
      const cur = st.place === "files" && !st.q && st.dir === f.id;
      return html3`<li
          role="treeitem"
          aria-level="${depth}"
          aria-selected="${cur}"
          ${sub ? raw2(` aria-expanded="${open2}"`) : ""}
          data-tree="${f.id}"
          tabindex="-1"
        >
          <span class="fm-tn${cur ? " on" : ""}" data-drop="${f.id}"
            >${sub ? html3`<i class="fm-tw" aria-hidden="true">${icon("chevron-right")}</i>` : html3`<i class="fm-tw"></i>`}${icon(open2 && sub ? "folder-open" : "folder")}<span>${f.name}</span></span
          >
          ${sub && open2 ? html3`<ul role="group">
                  ${branch(f.id, depth + 1)}
                </ul>` : ""}
        </li>`;
    });
    const rootCur = st.place === "files" && !st.q && st.dir === ROOT;
    render(
      $2("#fTree"),
      html3`<li role="treeitem" aria-level="1" aria-expanded="true" aria-selected="${rootCur}" data-tree="${ROOT}" tabindex="-1">
      <span class="fm-tn${rootCur ? " on" : ""}" data-drop="${ROOT}"
        ><i class="fm-tw" aria-hidden="true">${icon("chevron-right")}</i>${icon("house")}<span>My files</span></span
      >
      <ul role="group">
        ${branch(ROOT, 2)}
      </ul>
    </li>`
    );
    const t = $2('[aria-selected="true"]', $2("#fTree")) || $2('[role="treeitem"]', $2("#fTree"));
    t.tabIndex = 0;
  }
  function drawStore() {
    const used = live().reduce((s, x) => s + x.size, 0) + items.filter((x) => x.trashed).reduce((s, x) => s + x.size, 0);
    const per = GROUPS.map(([g, label, c]) => [
      label,
      c,
      items.filter((x) => !isFolder(x) && KINDS[x.kind].group === g).reduce((s, x) => s + x.size, 0)
    ]);
    const pc = (v) => `${Math.max(0.6, v / QUOTA * 100).toFixed(2)}%`;
    render(
      $2("#fStore"),
      html3`<div class="fm-store-h">
        <small>Storage</small><small><b>${bytes(used)}</b> of ${bytes(QUOTA)}</small>
      </div>
      <div
        class="fm-meter"
        role="img"
        aria-label="${`${bytes(used)} of ${bytes(QUOTA)} used: ${per.map(([l, , v]) => `${l} ${bytes(v)}`).join(", ")}`}"
      >
        ${per.map(([, c, v]) => html3`<i class="c-${c}" data-var-w="${pc(v)}"></i>`)}
      </div>
      <ul class="fm-legend">
        ${per.map(([l, c, v]) => html3`<li><i class="c-${c}" aria-hidden="true"></i><span>${l}</span><b>${bytes(v)}</b></li>`)}
      </ul>`
    );
  }
  function drawKinds() {
    const pool = st.place === "files" && !st.q ? kids(st.dir) : view;
    render(
      $2("#fKinds"),
      html3`${[["", "All"], ...GROUPS].map(
        ([k, label]) => html3`<button type="button" class="app-chip" data-kind="${k}" aria-pressed="${st.kind === k}">
          ${label}${k ? html3`<small>${pool.filter((x) => KINDS[x.kind].group === k).length}</small>` : ""}
        </button>`
      )}`
    );
  }
  function drawPath() {
    const trail = st.q ? [["Search", null]] : st.place === "files" ? pathOf(st.dir).map((f) => [f.name, f.id]) : [[PLACES2.find((p) => p[0] === st.place)[1], null]];
    const all = st.place === "files" && !st.q ? [["My files", ROOT], ...trail] : trail;
    render(
      $2("#fPath"),
      html3`${all.map(
        ([label, id], i) => i === all.length - 1 ? html3`<li aria-current="page">${label}</li>` : html3`<li><button type="button" class="fm-crumb" data-go="${id}" data-drop="${id}">${label}</button>${icon("chevron-right")}</li>`
      )}`
    );
    $2("#fH").textContent = st.q ? `Results for \u201C${st.q.trim()}\u201D` : all[all.length - 1][0];
  }
  function row(it) {
    const sel = st.sel.has(it.id);
    const o = person(it.owner);
    const sub = isFolder(it) ? plural(kids(it.id).length, "item") : bytes(it.size);
    const showWhere = st.q || st.place !== "files" && st.place !== "trash";
    return html3`<li
    class="fm-it${sel ? " is-sel" : ""}${isFolder(it) ? " is-dir" : ""}"
    role="option"
    id="fi-${it.id}"
    aria-selected="${sel}"
    tabindex="-1"
    data-id="${it.id}"
    data-context-item
    data-context-name="${it.name}"
    draggable="${st.place !== "trash"}"
    ${isFolder(it) && st.place !== "trash" ? raw2(` data-drop="${it.id}"`) : ""}
  >
    <span class="fm-ck" data-check aria-hidden="true">${icon("check")}</span>
    ${thumb(it)}
    <span class="fm-nm"
      ><span class="fm-l"
        ><span class="fm-n">${it.name}</span>${it.starred ? html3`<span class="fm-star">${icon("star")}<span class="visually-hidden">, starred</span></span>` : ""}</span
      ><small class="fm-sub">${showWhere ? `${where(it)} \xB7 ` : ""}${sub}</small>${st.place === "trash" ? html3`<small class="fm-sub">Deleted ${ago(new Date(it.trashed))} from ${where(it)}</small>` : ""}</span
    >
    <span class="fm-own">${face(o, "av-xs")}<span>${o.id === ME.id ? "You" : o.first}</span></span>
    <span class="fm-mod">${when(it.mod)}</span>
    <span class="fm-size">${isFolder(it) ? "\u2014" : bytes(it.size)}</span>
  </li>`;
  }
  function draw(keepFocus = true) {
    view = shown();
    const ids = new Set(view.map((x) => x.id));
    st.sel.forEach((id) => ids.has(id) || st.sel.delete(id));
    if (st.focus && !ids.has(st.focus)) st.focus = null;
    const had = keepFocus && list.contains(document.activeElement);
    fm.dataset.look = st.view;
    $$2(".view-sw [data-view]").forEach((b) => b.setAttribute("aria-pressed", b.dataset.view === st.view));
    render(list, html3`${view.map(row)}`);
    list.hidden = !view.length;
    $2("#fCols").hidden = !view.length || st.view !== "list";
    const t = st.focus && $2(`#fi-${st.focus}`) || list.firstElementChild;
    if (t) t.tabIndex = 0;
    if (had && t) t.focus({ preventScroll: true });
    const empty = $2("#fEmpty");
    empty.hidden = !!view.length;
    if (!view.length) {
      const o = st.q || st.kind ? {
        scene: "search",
        title: "Nothing matches",
        text: "Try other words, or show every kind.",
        action: { label: "Clear search", run: clearSearch }
      } : st.place === "trash" ? { icon: "trash-2", title: "The trash is empty", text: "Deleted files wait here until you empty it." } : st.place === "starred" ? { icon: "star", title: "No starred files", text: "Star a file or folder to keep it here." } : st.place === "shared" ? { icon: "users", title: "Nothing shared with you yet", text: "Files a teammate shares with you show here." } : {
        scene: "box",
        title: "This folder is empty",
        text: "Drop files here, or use Upload.",
        action: { label: "Upload files", run: pickFiles }
      };
      states.empty(empty, o);
    }
    const n = view.length;
    const size = view.reduce((s, x) => s + sizeOf(x), 0);
    $2("#fCount").textContent = n ? `${plural(n, "item")}${st.place !== "recent" ? `, ${bytes(size)}` : ""}` : "";
    drawPath();
    drawPlaces();
    drawTree();
    drawKinds();
    drawStore();
    drawBulk();
    drawInfo();
    $2("#fDropT").textContent = `Drop to upload to ${st.place === "files" ? st.dir === ROOT ? "My files" : byId(st.dir).name : "My files"}`;
  }
  function drawBulk() {
    const n = st.sel.size;
    $2("#fBulk").hidden = !n;
    if (!n) return;
    const picked = [...st.sel].map(byId);
    const trash2 = st.place === "trash";
    $2("#fPicked").textContent = `${n} selected \xB7 ${bytes(picked.reduce((s, x) => s + sizeOf(x), 0))}`;
    const allStar = picked.every((x) => x.starred);
    $2("#fStarL").textContent = allStar ? "Unstar" : "Star";
    $2("#fTrashL").textContent = trash2 ? "Delete for good" : "Delete";
    $$2("#fBulkActs [data-do]").forEach((b) => {
      const k = b.dataset.do;
      b.hidden = trash2 ? !["restore", "trash"].includes(k) : k === "restore" || k === "rename" && n > 1;
    });
  }
  function drawInfo() {
    info.hidden = !st.info;
    $2("#fInfoOn").setAttribute("aria-pressed", st.info);
    fm.classList.toggle("has-info", st.info);
    if (!st.info) return;
    const b = $2("#fInfoB");
    const picked = [...st.sel].map(byId);
    if (picked.length > 1) {
      render(
        b,
        html3`<div class="fm-info-pic is-many">${icon("files", "")}</div>
        <h3 class="fm-info-n">${plural(picked.length, "item")}</h3>
        <dl class="fm-dl">
          <dt>Total size</dt>
          <dd>${bytes(picked.reduce((s, x) => s + sizeOf(x), 0))}</dd>
          <dt>Folders</dt>
          <dd>${picked.filter(isFolder).length}</dd>
          <dt>Files</dt>
          <dd>${picked.filter((x) => !isFolder(x)).length}</dd>
        </dl>`
      );
      return;
    }
    const it = picked[0] || (st.place === "files" && !st.q && st.dir !== ROOT ? byId(st.dir) : null);
    if (!it) {
      const pool = st.place === "files" && !st.q ? deep(ROOT).filter((x) => !x.trashed) : view;
      render(
        b,
        html3`<div class="fm-info-pic k-folder">${icon("hard-drive", "")}</div>
        <h3 class="fm-info-n">${$2("#fH").textContent}</h3>
        <p class="fm-info-say">Pick a file or folder to see its details.</p>
        <dl class="fm-dl">
          <dt>Folders</dt>
          <dd>${pool.filter(isFolder).length}</dd>
          <dt>Files</dt>
          <dd>${pool.filter((x) => !isFolder(x)).length}</dd>
          <dt>Size</dt>
          <dd>${bytes(pool.reduce((s, x) => s + x.size, 0))}</dd>
        </dl>`
      );
      return;
    }
    const o = person(it.owner);
    const people = [it.owner, ...it.shared.filter((x) => x !== it.owner)].map(person).filter(Boolean);
    const LOG = {
      made: "made it",
      changed: "changed it",
      shared: "shared it",
      renamed: "renamed it",
      moved: "moved it",
      starred: "starred it",
      uploaded: "uploaded it",
      restored: "restored it",
      copied: "made it as a copy"
    };
    render(
      b,
      html3`<div class="fm-info-pic">${thumb(it, true)}</div>
      <h3 class="fm-info-n">${it.name}</h3>
      <div class="fm-info-acts">
        ${isFolder(it) ? "" : html3`<button type="button" class="btn btn-neutral btn-sm" data-do="download">${icon("download")}Download</button>`}
        <button type="button" class="btn btn-neutral btn-sm" data-do="link">${icon("link")}Copy link</button>
      </div>
      <dl class="fm-dl">
        <dt>Kind</dt>
        <dd>${KINDS[it.kind].name}</dd>
        <dt>Size</dt>
        <dd>${isFolder(it) ? `${bytes(sizeOf(it))}, ${plural(deep(it.id).filter((x) => !x.trashed).length, "item")}` : bytes(it.size)}</dd>
        <dt>Where</dt>
        <dd>
          ${pathOf(it.parent).map((x) => x.name).join(" / ") || "My files"}
        </dd>
        <dt>Owner</dt>
        <dd>${o.id === ME.id ? "You" : o.name}</dd>
        <dt>Changed</dt>
        <dd>${when(it.mod, true)}</dd>
        <dt>Made</dt>
        <dd>${when(it.made, true)}</dd>
      </dl>
      <h4 class="side-h">Who can open it</h4>
      <ul class="fm-people">
        ${people.map(
        (p) => html3`<li>
              ${face(p, "av-sm")}<span
                ><b>${p.id === ME.id ? `${p.name} (you)` : p.name}</b><small>${p.id === it.owner ? "Owner" : "Can edit"}</small></span
              >
            </li>`
      )}
      </ul>
      <h4 class="side-h">History</h4>
      <ol class="fm-log">
        ${[...it.log].reverse().map(
        ([what, who, d]) => html3`<li><b>${who === ME.id ? "You" : person(who).first}</b> ${LOG[what] || what}<small>${ago(d)}</small></li>`
      )}
      </ol>`
    );
  }
  function go(id) {
    st.place = "files";
    st.dir = id;
    st.q = "";
    $2("#fQ").value = "";
    st.sel.clear();
    st.focus = null;
    st.anchor = null;
    pathOf(id).forEach((f) => st.open.add(f.parent));
    draw(false);
    closeNav();
  }
  function place(k) {
    st.place = k;
    st.q = "";
    $2("#fQ").value = "";
    st.kind = "";
    st.sel.clear();
    st.focus = null;
    if (k === "files") st.dir = ROOT;
    draw(false);
    closeNav();
  }
  function closeNav() {
    if (nav.matches(".show, .showing")) Offcanvas.getInstance(nav)?.hide();
  }
  function clearSearch() {
    st.q = "";
    st.kind = "";
    $2("#fQ").value = "";
    draw(false);
  }
  function up() {
    if (st.place !== "files" || st.q || st.dir === ROOT) return;
    const from = st.dir;
    go(byId(st.dir).parent);
    st.focus = from;
    st.sel = /* @__PURE__ */ new Set([from]);
    draw(false);
    $2(`#fi-${from}`)?.focus();
  }
  function open(id) {
    const it = byId(id);
    if (!it) return;
    if (st.place === "trash") {
      toast(`Restore ${it.name} to open it`);
      return;
    }
    if (isFolder(it)) {
      go(id);
      list.firstElementChild?.focus();
      return;
    }
    preview(id);
  }
  var prevAt = null;
  function preview(id) {
    prevAt = id;
    const it = byId(id);
    const files = view.filter((x) => !isFolder(x));
    const at = files.findIndex((x) => x.id === id);
    $2("#fPrevH").textContent = it.name;
    const o = person(it.owner);
    const kind = it.kind;
    let shot;
    if (kind === "image") shot = html3`<div class="fm-prev-img">${thumb(it, true)}</div>`;
    else if (kind === "sheet")
      shot = html3`<div class="fm-prev-doc is-sheet" aria-hidden="true">
      <table>
        ${Array.from(
        { length: 9 },
        (_, r2) => html3`<tr>
              ${Array.from({ length: 5 }, (__, c) => r2 === 0 ? html3`<th>${"ABCDE"[c]}</th>` : html3`<td>${c === 0 ? `Row ${r2}` : fmt((r2 * 37 + c * 91) % 900 + 100)}</td>`)}
            </tr>`
      )}
      </table>
    </div>`;
    else if (["pdf", "doc", "slides"].includes(kind))
      shot = html3`<div class="fm-prev-doc${kind === "slides" ? " is-slide" : ""}" aria-hidden="true">
      <b>${it.name.replace(/\.[^.]+$/, "")}</b>${Array.from(
        { length: kind === "slides" ? 3 : 9 },
        (_, i) => html3`<i class="w-var" data-var-w="${`${60 + i * 23 % 40}%`}"></i>`
      )}
    </div>`;
    else if (kind === "video" || kind === "audio")
      shot = html3`<div class="fm-prev-media k-${kind}">
      ${icon(KINDS[kind].icon, "")}<span class="fm-prev-bar" aria-hidden="true"><i class="w-var" data-var-w="34%"></i></span
      ><small>0:42 / 2:05 · sample</small>
    </div>`;
    else
      shot = html3`<div class="fm-prev-none">
      ${thumb(it, true)}
      <p>No preview for this kind of file. Download it to open it.</p>
    </div>`;
    render(
      $2("#fPrevB"),
      html3`${shot}
      <p class="fm-prev-meta">
        ${KINDS[kind].name} · ${bytes(it.size)} · ${o.id === ME.id ? "You" : o.first} changed it
        ${ago(it.mod).toLowerCase()}${files.length > 1 ? ` \xB7 ${at + 1} of ${files.length}` : ""}
      </p>`
    );
    $2("#fPrevBack").disabled = at <= 0;
    $2("#fPrevNext").disabled = at < 0 || at >= files.length - 1;
    prevModal.show();
  }
  $2("#fPrevBack").addEventListener("click", () => step(-1));
  $2("#fPrevNext").addEventListener("click", () => step(1));
  $2("#fPrev").addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft" || e.key === "ArrowRight") {
      const rtl = document.dir === "rtl";
      step(e.key === "ArrowRight" !== rtl ? 1 : -1);
    }
  });
  function step(d) {
    const files = view.filter((x) => !isFolder(x));
    const at = files.findIndex((x) => x.id === prevAt);
    const next = files[at + d];
    if (next) preview(next.id);
  }
  $2("#fPrevSave").addEventListener("click", () => save([prevAt]));
  var targets = () => [...st.sel];
  function save(ids) {
    const files = ids.map(byId).filter((x) => x && !isFolder(x));
    if (!files.length) {
      toast("Folders download as a zip in your app; the demo has no files behind them");
      return;
    }
    if (files.length === 1 && files[0].url) {
      const a = Object.assign(document.createElement("a"), { href: files[0].url, download: files[0].name });
      document.body.append(a);
      a.click();
      a.remove();
      return;
    }
    const text = files.map((f) => `${f.name}	${bytes(f.size)}`).join("\n");
    download(
      files.length === 1 ? `${files[0].name}.txt` : "northwind-files.txt",
      `Ombri sample download

In your app this gives the real ${files.length === 1 ? "file" : "files"}:

${text}
`,
      "text/plain;charset=utf-8"
    );
    toast(files.length === 1 ? `${files[0].name} downloaded as a sample` : `${plural(files.length, "file")} downloaded as a sample list`);
  }
  function star(ids) {
    const its = ids.map(byId);
    const on = !its.every((x) => x.starred);
    its.forEach((x) => {
      x.starred = on;
      if (on) log(x, "starred");
    });
    draw();
    toast(
      its.length === 1 ? `${its[0].name} ${on ? "starred" : "unstarred"}` : `${plural(its.length, "item")} ${on ? "starred" : "unstarred"}`
    );
  }
  function trash(ids) {
    const its = ids.map(byId).filter(Boolean);
    if (!its.length) return;
    if (st.place === "trash") {
      askForget(its);
      return;
    }
    const at = Date.now();
    its.forEach((x) => {
      x.trashed = at;
    });
    st.sel.clear();
    draw();
    toast(its.length === 1 ? `${its[0].name} moved to the trash` : `${plural(its.length, "item")} moved to the trash`, {
      undo: () => {
        its.forEach((x) => {
          x.trashed = 0;
        });
        st.sel = new Set(its.map((x) => x.id));
        draw();
      }
    });
  }
  function restore(ids) {
    const its = ids.map(byId);
    its.forEach((x) => {
      x.trashed = 0;
      if (!byId(x.parent) && x.parent !== ROOT) x.parent = ROOT;
      if (pathOf(x.parent).some((a) => a.trashed)) x.parent = ROOT;
      x.name = freeName(x.parent, x.name);
      log(x, "restored");
    });
    st.sel.clear();
    draw();
    toast(its.length === 1 ? `${its[0].name} is back in ${where(its[0])}` : `${plural(its.length, "item")} restored`);
  }
  var forget = [];
  function askForget(its) {
    forget = its;
    $2("#fEmptySay").textContent = its.length === 1 ? `${its[0].name} will be gone for good. This can\u2019t be undone.` : `${plural(its.length, "item")} (${bytes(its.reduce((s, x) => s + sizeOf(x), 0))}) will be gone for good. This can\u2019t be undone.`;
    emptyModal.show();
  }
  $2("#fEmptyGo").addEventListener("click", () => {
    const gone = new Set(forget.flatMap((x) => [x.id, ...deep(x.id).map((d) => d.id)]));
    gone.forEach((id) => {
      const it = byId(id);
      if (it?.url) URL.revokeObjectURL(it.url);
    });
    for (let i = items.length - 1; i >= 0; i--) if (gone.has(items[i].id)) items.splice(i, 1);
    emptyModal.hide();
    st.sel.clear();
    draw();
    toast(`${plural(forget.length, "item")} deleted for good`);
  });
  function copy(ids) {
    const made = ids.map(byId).filter((x) => !isFolder(x)).map((x) => {
      const id = `f${++seq}`;
      const dot = x.name.lastIndexOf(".");
      const name = freeName(x.parent, dot > 0 ? `${x.name.slice(0, dot)} copy${x.name.slice(dot)}` : `${x.name} copy`);
      items.push({
        ...x,
        id,
        name,
        mod: /* @__PURE__ */ new Date(),
        made: /* @__PURE__ */ new Date(),
        owner: ME.id,
        starred: false,
        shared: [],
        log: [["copied", ME.id, /* @__PURE__ */ new Date()]]
      });
      return id;
    });
    if (!made.length) {
      toast("Folders can\u2019t be copied in the demo");
      return;
    }
    st.sel = new Set(made);
    st.focus = made[0];
    draw();
    toast(made.length === 1 ? `${byId(made[0]).name} made` : `${plural(made.length, "copy", "copies")} made`);
  }
  function link(ids) {
    const it = byId(ids[0]);
    const url = `https://drive.northwind.store/${isFolder(it) ? "folder" : "file"}/${it.id}`;
    navigator.clipboard?.writeText(url).then(
      () => toast(`Link to ${it.name} copied`),
      () => toast(`Link: ${url}`)
    );
    if (!navigator.clipboard) toast(`Link: ${url}`);
  }
  function moveTo(ids, dest) {
    const its = ids.map(byId).filter((x) => x && x.id !== dest && x.parent !== dest && !(isFolder(x) && inside(dest, x.id)));
    if (!its.length) {
      toast(ids.some((id) => id === dest || inside(dest, id)) ? "A folder can\u2019t go inside itself" : "Already there");
      return;
    }
    const from = its.map((x) => [x, x.parent, x.name]);
    its.forEach((x) => {
      x.name = freeName(dest, x.name);
      x.parent = dest;
      log(x, "moved");
    });
    st.sel.clear();
    draw();
    const to = dest === ROOT ? "My files" : byId(dest).name;
    toast(its.length === 1 ? `${its[0].name} moved to ${to}` : `${plural(its.length, "item")} moved to ${to}`, {
      undo: () => {
        from.forEach(([x, p, n]) => Object.assign(x, { parent: p, name: n }));
        st.sel = new Set(its.map((x) => x.id));
        draw();
      }
    });
  }
  var moving = [];
  function askMove(ids) {
    moving = ids;
    const its = ids.map(byId);
    $2("#fMoveSay").textContent = its.length === 1 ? `Where should ${its[0].name} go?` : `Where should these ${its.length} items go?`;
    const blocked = (f) => ids.includes(f.id) || ids.some((id) => isFolder(byId(id)) && inside(f.id, id));
    const opts = [];
    const walk = (pid, depth) => kids(pid).filter(isFolder).sort((a, b) => a.name.localeCompare(b.name)).forEach((f) => {
      opts.push([f, depth]);
      walk(f.id, depth + 1);
    });
    walk(ROOT, 1);
    const here = st.place === "files" ? st.dir : ROOT;
    render(
      $2("#fMoveL"),
      html3`${[[{ id: ROOT, name: "My files" }, 0], ...opts].map(
        ([f, depth]) => html3`<label class="fm-pick-i" data-var-d="${depth}"
          ><input
            class="form-check-input"
            type="radio"
            name="fDest"
            value="${f.id}"
            ${blocked(f) ? raw2(" disabled") : ""}${f.id === here ? raw2(" data-here") : ""}
          />${icon(f.id === ROOT ? "house" : "folder")}<span>${f.name}${f.id === here ? html3` <small>(here now)</small>` : ""}</span></label
        >`
      )}`
    );
    const first = $$2("#fMoveL input:not(:disabled):not([data-here])")[0];
    if (first) first.checked = true;
    moveModal.show();
  }
  $2("#fMoveForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = $2("#fMoveL input:checked")?.value;
    if (!v) return;
    moveModal.hide();
    moveTo(moving, v);
  });
  var naming = null;
  function askName(id = null) {
    naming = id;
    const it = id && byId(id);
    $2("#fNameH").textContent = it ? `Rename ${isFolder(it) ? "folder" : "file"}` : "New folder";
    $2("#fNameGo").textContent = it ? "Rename" : "Make the folder";
    const input = $2("#fNameIn");
    input.value = it ? it.name : freeName(st.place === "files" ? st.dir : ROOT, "New folder");
    input.classList.remove("is-invalid");
    nameModal.show();
  }
  $2("#fName").addEventListener("shown.bs.modal", () => {
    const input = $2("#fNameIn");
    input.focus();
    const dot = input.value.lastIndexOf(".");
    input.setSelectionRange(0, naming && dot > 0 && !isFolder(byId(naming)) ? dot : input.value.length);
  });
  $2("#fNameForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $2("#fNameIn");
    const name = input.value.trim().replace(/\s+/g, " ");
    const parent = naming ? byId(naming).parent : st.place === "files" ? st.dir : ROOT;
    let err = "";
    if (!name) err = "Give it a name.";
    else if (/[\\/:*?"<>|]/.test(name)) err = 'A name can\u2019t have \\ / : * ? " < > or |.';
    else if (nameTaken(parent, name, naming)) err = `${where({ parent })} already has something called ${name}.`;
    $2("#fNameErr").textContent = err;
    input.classList.toggle("is-invalid", !!err);
    if (err) {
      input.focus();
      return;
    }
    nameModal.hide();
    if (naming) {
      const it = byId(naming);
      const old = it.name;
      if (old === name) return;
      it.name = name;
      log(it, "renamed");
      st.focus = it.id;
      draw();
      toast(`Renamed to ${name}`, {
        undo: () => {
          it.name = old;
          draw();
        }
      });
    } else {
      if (st.place !== "files" || st.q) go(ROOT);
      const id = folder(parent, name, { owner: ME.id, mod: /* @__PURE__ */ new Date(), made: /* @__PURE__ */ new Date() });
      byId(id).log = [["made", ME.id, /* @__PURE__ */ new Date()]];
      st.sel = /* @__PURE__ */ new Set([id]);
      st.focus = id;
      draw();
      $2(`#fi-${id}`)?.focus();
      toast(`${name} made`);
    }
  });
  function act(k, ids) {
    if (k === "newfolder") return askName();
    if (!ids.length) return;
    if (k === "open") return open(ids[0]);
    if (k === "rename") return askName(ids[0]);
    if (k === "star") return star(ids);
    if (k === "move") return askMove(ids);
    if (k === "copy") return copy(ids);
    if (k === "link") return link(ids);
    if (k === "download") return save(ids);
    if (k === "trash") return trash(ids);
    if (k === "restore") return restore(ids);
    return null;
  }
  $2("#fBulkActs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-do]");
    if (b) act(b.dataset.do, targets());
  });
  $2("#fInfoB").addEventListener("click", (e) => {
    const b = e.target.closest("[data-do]");
    if (!b) return;
    const ids = targets().length ? targets() : st.dir !== ROOT ? [st.dir] : [];
    act(b.dataset.do, ids);
  });
  $2("#fNone").addEventListener("click", () => {
    st.sel.clear();
    draw();
  });
  function pick(id, { add: plus = false, range = false } = {}) {
    if (range && st.anchor) {
      const a = view.findIndex((x) => x.id === st.anchor);
      const b = view.findIndex((x) => x.id === id);
      if (!plus) st.sel.clear();
      view.slice(Math.min(a, b), Math.max(a, b) + 1).forEach((x) => st.sel.add(x.id));
    } else if (plus) {
      if (st.sel.has(id)) st.sel.delete(id);
      else st.sel.add(id);
      st.anchor = id;
    } else {
      st.sel = /* @__PURE__ */ new Set([id]);
      st.anchor = id;
    }
    paint(id);
  }
  function paint(focusId = st.focus) {
    st.focus = focusId;
    $$2(".fm-it", list).forEach((li) => {
      const on = st.sel.has(li.dataset.id);
      li.classList.toggle("is-sel", on);
      li.setAttribute("aria-selected", on);
      li.tabIndex = li.dataset.id === focusId ? 0 : -1;
    });
    drawBulk();
    drawInfo();
  }
  var coarse = matchMedia("(pointer: coarse)");
  list.addEventListener("click", (e) => {
    const li = e.target.closest(".fm-it");
    if (!li) return;
    const id = li.dataset.id;
    if (e.target.closest("[data-check]")) {
      pick(id, { add: true });
      li.focus();
      return;
    }
    if (coarse.matches && !e.shiftKey && !e.ctrlKey && !e.metaKey) {
      if (st.sel.size) pick(id, { add: true });
      else open(id);
      return;
    }
    pick(id, { add: e.ctrlKey || e.metaKey, range: e.shiftKey });
    li.focus();
  });
  list.addEventListener("dblclick", (e) => {
    const li = e.target.closest(".fm-it");
    if (li && !coarse.matches) open(li.dataset.id);
  });
  body.addEventListener("click", (e) => {
    if (!e.target.closest(".fm-it, .empty, button") && st.sel.size) {
      st.sel.clear();
      draw();
    }
  });
  function cols() {
    if (st.view === "list" || view.length < 2) return 1;
    const first = list.firstElementChild.getBoundingClientRect().top;
    return Math.max(
      1,
      [...list.children].findIndex((li) => li.getBoundingClientRect().top > first + 2)
    ) || view.length;
  }
  list.addEventListener("keydown", (e) => {
    const li = e.target.closest(".fm-it");
    if (!li) return;
    const i = view.findIndex((x) => x.id === li.dataset.id);
    const rtl = document.dir === "rtl";
    const c = cols();
    const moves = {
      ArrowDown: c,
      ArrowUp: -c,
      ArrowRight: st.view === "list" ? 0 : rtl ? -1 : 1,
      ArrowLeft: st.view === "list" ? 0 : rtl ? 1 : -1,
      Home: -i,
      End: view.length - 1 - i
    };
    if (e.key in moves && moves[e.key] !== 0) {
      e.preventDefault();
      const to = view[Math.max(0, Math.min(view.length - 1, i + moves[e.key]))];
      if (e.shiftKey) {
        if (!st.anchor) st.anchor = li.dataset.id;
        pick(to.id, { range: true });
      } else if (e.ctrlKey || e.metaKey) paint(to.id);
      else pick(to.id);
      $2(`#fi-${to.id}`).focus();
      $2(`#fi-${to.id}`).scrollIntoView({ block: "nearest" });
      return;
    }
    const ids = st.sel.size ? targets() : [li.dataset.id];
    if (e.key === " ") {
      e.preventDefault();
      pick(li.dataset.id, { add: true });
    } else if (e.key === "Enter") {
      e.preventDefault();
      open(li.dataset.id);
    } else if (e.key === "F2" && st.place !== "trash") {
      e.preventDefault();
      askName(li.dataset.id);
    } else if (e.key === "Delete") {
      e.preventDefault();
      trash(ids);
    } else if (e.key === "Backspace" || e.altKey && e.key === "ArrowUp") {
      e.preventDefault();
      up();
    } else if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "a") {
      e.preventDefault();
      st.sel = new Set(view.map((x) => x.id));
      paint(li.dataset.id);
    } else if (e.key === "Escape" && st.sel.size) {
      st.sel.clear();
      paint(li.dataset.id);
    }
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.ctrlKey || e.metaKey || e.altKey || e.target.closest("input, textarea, select, [contenteditable], dialog, .modal"))
      return;
    e.preventDefault();
    $2("#fQ").focus();
  });
  var tree = $2("#fTree");
  tree.addEventListener("click", (e) => {
    const li = e.target.closest("[data-tree]");
    if (!li) return;
    const id = li.dataset.tree;
    if (e.target.closest(".fm-tw") && li.hasAttribute("aria-expanded") && id !== ROOT) {
      if (st.open.has(id)) st.open.delete(id);
      else st.open.add(id);
      drawTree();
      $2(`[data-tree="${id}"]`, tree).focus();
      return;
    }
    st.open.add(id);
    go(id);
  });
  tree.addEventListener("keydown", (e) => {
    const li = e.target.closest("[data-tree]");
    if (!li) return;
    const shownItems = $$2('[role="treeitem"]', tree).filter((x) => x.offsetParent);
    const i = shownItems.indexOf(li);
    const id = li.dataset.tree;
    const rtl = document.dir === "rtl";
    const out = rtl ? "ArrowRight" : "ArrowLeft";
    const inn = rtl ? "ArrowLeft" : "ArrowRight";
    const focus = (el) => {
      if (!el) return;
      shownItems.forEach((x) => {
        x.tabIndex = -1;
      });
      el.tabIndex = 0;
      el.focus();
    };
    if (e.key === "ArrowDown") focus(shownItems[i + 1]);
    else if (e.key === "ArrowUp") focus(shownItems[i - 1]);
    else if (e.key === "Home") focus(shownItems[0]);
    else if (e.key === "End") focus(shownItems[shownItems.length - 1]);
    else if (e.key === inn && li.getAttribute("aria-expanded") === "false") {
      st.open.add(id);
      drawTree();
      focus($2(`[data-tree="${id}"]`, tree));
    } else if (e.key === inn && li.getAttribute("aria-expanded") === "true") focus($2('[role="treeitem"]', li.lastElementChild));
    else if (e.key === out && li.getAttribute("aria-expanded") === "true" && id !== ROOT) {
      st.open.delete(id);
      drawTree();
      focus($2(`[data-tree="${id}"]`, tree));
    } else if (e.key === out) focus(li.parentElement.closest('[role="treeitem"]'));
    else if (e.key === "Enter" || e.key === " ") {
      st.open.add(id);
      go(id);
      $2(`[data-tree="${id}"]`, tree)?.focus();
    } else return;
    e.preventDefault();
  });
  $2("#fPlaces").addEventListener("click", (e) => {
    const b = e.target.closest("[data-place]");
    if (b) place(b.dataset.place);
  });
  $2("#fPath").addEventListener("click", (e) => {
    const b = e.target.closest("[data-go]");
    if (b) go(b.dataset.go);
  });
  var qTimer = 0;
  $2("#fQ").addEventListener("input", (e) => {
    clearTimeout(qTimer);
    qTimer = setTimeout(() => {
      st.q = e.target.value;
      st.sel.clear();
      draw();
    }, 150);
  });
  $2("#fKinds").addEventListener("click", (e) => {
    const b = e.target.closest("[data-kind]");
    if (!b) return;
    st.kind = b.dataset.kind;
    draw();
  });
  $2("#fSort").addEventListener("change", (e) => {
    st.sort = e.target.value;
    draw();
  });
  $2("#fDir").addEventListener("click", (e) => {
    st.desc = !st.desc;
    e.currentTarget.setAttribute(
      "aria-label",
      st.desc ? "Order: Z to A, largest or newest first" : "Order: A to Z, smallest or oldest first"
    );
    e.currentTarget.classList.toggle("is-desc", st.desc);
    draw();
  });
  $2(".fm-tools .view-sw").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (!b) return;
    st.view = b.dataset.view;
    draw();
  });
  $2("#fInfoOn").addEventListener("click", () => {
    st.info = !st.info;
    drawInfo();
  });
  $2("#fInfoX").addEventListener("click", () => {
    st.info = false;
    drawInfo();
    $2("#fInfoOn").focus();
  });
  $2("#fNewOn").addEventListener("click", () => askName());
  body.addEventListener(
    "contextmenu",
    (e) => {
      const li = e.target.closest(".fm-it");
      if (li && !st.sel.has(li.dataset.id)) pick(li.dataset.id);
      const trashView = st.place === "trash";
      $$2("[data-ctx]", ctx).forEach((b) => {
        const k = b.dataset.ctx;
        const needs = k !== "newfolder";
        b.disabled = needs && !li || trashView && k !== "trash" || k === "rename" && st.sel.size > 1 || k === "link" && st.sel.size > 1;
      });
    },
    true
  );
  body.addEventListener("ombri:context", (e) => {
    const { action, item } = e.detail;
    const ids = item ? targets() : [];
    if (action === "trash" && st.place === "trash") return askForget(ids.map(byId));
    return act(action, ids);
  });
  var dragging = [];
  list.addEventListener("dragstart", (e) => {
    const li = e.target.closest(".fm-it");
    if (!li || st.place === "trash") return;
    if (!st.sel.has(li.dataset.id)) pick(li.dataset.id);
    dragging = targets();
    e.dataTransfer.effectAllowed = "move";
    e.dataTransfer.setData("text/plain", dragging.map((id) => byId(id).name).join("\n"));
    requestAnimationFrame(() => dragging.forEach((id) => $2(`#fi-${id}`)?.classList.add("is-drag")));
  });
  list.addEventListener("dragend", () => {
    dragging = [];
    $$2(".is-drag, .is-over").forEach((x) => x.classList.remove("is-drag", "is-over"));
  });
  var dropTarget = (e) => e.target.closest('[data-drop]:not([data-drop=""])');
  var outside = (e) => [...e.dataTransfer?.types || []].includes("Files");
  var dragDepth = 0;
  document.addEventListener("dragover", (e) => {
    const t = dropTarget(e);
    if (dragging.length && t && !dragging.includes(t.dataset.drop)) {
      e.preventDefault();
      e.dataTransfer.dropEffect = "move";
      $$2(".is-over").forEach((x) => x !== t && x.classList.remove("is-over"));
      t.classList.add("is-over");
    } else if (outside(e) && (fm.contains(e.target) || t)) {
      e.preventDefault();
      e.dataTransfer.dropEffect = "copy";
    }
  });
  document.addEventListener("dragleave", (e) => {
    const t = dropTarget(e);
    if (t && !t.contains(e.relatedTarget)) t.classList.remove("is-over");
  });
  fm.addEventListener("dragenter", (e) => {
    if (!outside(e) || dragging.length) return;
    dragDepth++;
    fm.classList.add("is-dropping");
  });
  fm.addEventListener("dragleave", (e) => {
    if (!outside(e) || dragging.length) return;
    dragDepth = Math.max(0, dragDepth - 1);
    if (!dragDepth) fm.classList.remove("is-dropping");
  });
  document.addEventListener("drop", (e) => {
    const t = dropTarget(e);
    fm.classList.remove("is-dropping");
    dragDepth = 0;
    $$2(".is-over").forEach((x) => x.classList.remove("is-over"));
    if (dragging.length && t) {
      e.preventDefault();
      moveTo(dragging, t.dataset.drop);
      dragging = [];
      return;
    }
    if (outside(e) && (fm.contains(e.target) || t)) {
      e.preventDefault();
      upload([...e.dataTransfer.files], t && byId(t.dataset.drop) ? t.dataset.drop : null);
    }
  });
  function pickFiles() {
    $2("#fUp").click();
  }
  $2("#fUpOn").addEventListener("click", pickFiles);
  $2("#fUp").addEventListener("change", (e) => {
    upload([...e.target.files]);
    e.target.value = "";
  });
  function upload(files, into = null) {
    if (!files.length) return;
    const dest = into || (st.place === "files" && !st.q ? st.dir : ROOT);
    if (dest === ROOT && st.place !== "files") go(ROOT);
    const ups = $2("#fUps");
    const ul = $2("#fUpsL");
    ups.hidden = false;
    const room = QUOTA - items.reduce((s, x) => s + x.size, 0);
    let left = files.length;
    $2("#fUpsH").textContent = `Uploading ${plural(left, "file")}`;
    files.forEach((f, n) => {
      const name = freeName(dest, f.name || "Untitled");
      const li = html3`<li class="fm-up">
      <span class="fm-up-n">${name}</span><small>${bytes(f.size)}</small
      ><span
        class="fm-up-bar"
        role="progressbar"
        aria-label="${`Uploading ${name}`}"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow="0"
        ><i class="w-var"></i
      ></span>
    </li>`.firstElementChild;
      ul.prepend(li);
      const bar = $2(".fm-up-bar", li);
      const done = (ok, say) => {
        left--;
        li.classList.add(ok ? "is-ok" : "is-bad");
        bar.replaceWith(html3`<span class="fm-up-end">${icon(ok ? "circle-check" : "circle-alert")}<span>${say}</span></span>`);
        $2("#fUpsH").textContent = left ? `Uploading ${plural(left, "file")}` : "Uploads finished";
      };
      if (f.size > room) {
        setTimeout(() => done(false, "Not enough space"), 300);
        return;
      }
      let p = 0;
      const tick = setInterval(
        () => {
          p = Math.min(100, p + 8 + Math.random() * 22);
          bar.setAttribute("aria-valuenow", Math.round(p));
          bar.firstElementChild.style.setProperty("--w", `${p}%`);
          if (p < 100) return;
          clearInterval(tick);
          const kind = f.type.startsWith("image/") ? "image" : kindOf(name);
          const id = add(dest, name, { kind, size: f.size, mod: /* @__PURE__ */ new Date(), made: /* @__PURE__ */ new Date(), owner: ME.id });
          const it = byId(id);
          it.log = [["uploaded", ME.id, /* @__PURE__ */ new Date()]];
          if (kind === "image" && f.size < 25 * MB) it.url = URL.createObjectURL(f);
          done(true, "Done");
          draw();
          if (!left)
            toast(
              files.length === 1 ? `${name} uploaded` : `${plural(files.length, "file")} uploaded to ${dest === ROOT ? "My files" : byId(dest).name}`
            );
        },
        160 + n * 40
      );
    });
  }
  $2("#fUpsX").addEventListener("click", () => {
    $2("#fUps").hidden = true;
    render($2("#fUpsL"));
  });
  draw(false);
})();
