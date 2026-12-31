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
    const live = PRODUCTS.filter((p) => p.status !== "Draft");
    const lines2 = [];
    const count = 1 + Math.floor(r() * r() * 4);
    for (let k = 0; k < count; k++) {
      const p = D.pick(live, r);
      if (lines2.some((l) => l.p === p)) continue;
      const v = D.pick(p.variants, r);
      lines2.push({ p, v, qty: 1 + Math.floor(r() * r() * 3), price: v.price });
    }
    const subtotal = lines2.reduce((s, l) => s + l.price * l.qty, 0);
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
      lines: lines2,
      items: lines2.reduce((s, l) => s + l.qty, 0),
      subtotal,
      discount,
      code: discount ? "WINTER10" : "",
      shipping,
      method,
      tax,
      total,
      pay,
      ship,
      refunded: pay === "Refunded" ? total : pay === "Partly refunded" ? Math.round(lines2[0].price * 100) / 100 : 0,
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
    const days2 = c.last ? (TODAY - c.last) / 864e5 : Infinity;
    c.segment = !c.orders ? "Prospect" : days2 > 28 ? "At risk" : c.orders >= 6 ? "Loyal" : c.orders >= 2 ? "Returning" : "New";
    c.aov = c.orders ? c.spent / c.orders : 0;
  });
  PRODUCTS.forEach((p) => {
    p.sold = ORDERS.reduce((s, o) => s + o.lines.filter((l) => l.p === p).reduce((a, l) => a + l.qty, 0), 0) * 9 + p.i % 7 * 11;
    p.revenue = p.sold * p.price;
  });
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
  var time = (d) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  function ago(d) {
    const days2 = Math.floor((TODAY - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    if (days2 <= 0) return "Today";
    if (days2 === 1) return "Yesterday";
    if (days2 < 7) return `${days2} days ago`;
    if (days2 < 60) return Math.round(days2 / 7) === 1 ? "1 week ago" : `${Math.round(days2 / 7)} weeks ago`;
    return `${Math.round(days2 / 30)} months ago`;
  }
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var art = (p, size = "", t = p.colours?.[0]?.[2] || tone(p.i)) => html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p))}</span>`;
  var avatar = (c, size = "") => html`<span class="av ${size} ${tone(c.i)}" data-shape="${["clover", "flower", "cookie"][c.i % 3]}" aria-hidden="true"
    >${initials(c.name)}</span
  >`;
  var PAY_TONE = { Paid: "positive", Pending: "caution", Refunded: "neutral", "Partly refunded": "note" };
  var SHIP_TONE = {
    Unfulfilled: "caution",
    Packed: "note",
    Shipped: "accent",
    "Ready for pickup": "accent",
    Delivered: "positive",
    Returned: "critical",
    Cancelled: "neutral"
  };
  var pill = (t, text) => html`<span class="badge badge-dot rounded-pill badge-soft-${t}">${text}</span>`;
  var payTag = (s) => pill(PAY_TONE[s], s);
  var shipTag = (s) => pill(SHIP_TONE[s], s);
  var cell = (v) => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
  var csv = (rows, cols) => [cols.map(([h]) => cell(h)), ...rows.map((r3) => cols.map(([, f]) => cell(f(r3))))].map((l) => l.join(",")).join("\r\n");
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

  // src/js/core/dom.js
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var RAW2 = /* @__PURE__ */ Symbol("ombri.raw");
  var esc = (text) => String(text).replace(/[&<>"']/g, (c) => ESC[c]);
  function applyVars(root) {
    const els = root.querySelectorAll ? [...root.querySelectorAll("*")] : [];
    if (root.attributes) els.unshift(root);
    els.forEach((el) => {
      [...el.attributes].forEach((a) => {
        if (!a.name.startsWith("data-var-")) return;
        el.style.setProperty(`--${a.name.slice(9)}`, a.value);
        el.removeAttribute(a.name);
      });
    });
  }
  function build(strings, values, inSvg) {
    const nodes = [];
    const part = (v) => {
      if (v === null || v === void 0 || v === false) return "";
      if (Array.isArray(v)) return v.map(part).join("");
      if (v instanceof Node) {
        nodes.push(v);
        return `<!--ombri:${nodes.length - 1}-->`;
      }
      if (typeof v === "object" && RAW2 in v) return v[RAW2];
      return esc(v);
    };
    let markup = strings[0];
    values.forEach((v, i) => {
      markup += part(v) + strings[i + 1];
    });
    const tpl = document.createElement("template");
    tpl.innerHTML = inSvg ? `<svg>${markup}</svg>` : markup;
    let frag = tpl.content;
    if (inSvg) {
      const host = frag.firstChild;
      frag = document.createDocumentFragment();
      frag.append(...host.childNodes);
    }
    if (nodes.length) {
      const walker = document.createTreeWalker(frag, NodeFilter.SHOW_COMMENT);
      const marks = [];
      while (walker.nextNode()) if (walker.currentNode.data.startsWith("ombri:")) marks.push(walker.currentNode);
      marks.forEach((m) => m.replaceWith(nodes[Number(m.data.slice(6))]));
    }
    applyVars(frag);
    return frag;
  }
  var html2 = (strings, ...values) => build(strings, values, false);
  var render = (el, ...content) => el.replaceChildren(...content);

  // src/js/core/print.js
  function printSheets(papers) {
    document.querySelector(".print-sheets")?.remove();
    const holder = document.createElement("div");
    holder.className = "print-sheets";
    render(holder, html2`${papers.map((p) => html2`<div class="print-sheet">${p}</div>`)}`);
    document.body.append(holder);
    const root = document.documentElement;
    root.classList.add("is-printing");
    const done = () => {
      root.classList.remove("is-printing");
      holder.remove();
      window.removeEventListener("afterprint", done);
    };
    window.addEventListener("afterprint", done);
    window.print();
    setTimeout(() => root.classList.contains("is-printing") && !window.matchMedia("print").matches && done(), 1500);
  }

  // src/js/apps/billing.js
  var { data: D2, dom: dom2 } = window.Ombri;
  var { html: html3 } = dom2;
  var r2 = D2.rng(909);
  var STORE = {
    name: "Northwind Home Ltd",
    lines: ["4 Mill Lane", "Leeds LS1 4AB", "United Kingdom"],
    email: "accounts@northwind.store",
    vat: "GB 284 1931 07",
    company: "Company no. 11928374",
    bank: [
      ["Bank", "Northern Sample Bank"],
      ["Account name", "Northwind Home Ltd"],
      ["Sort code", "00-00-00"],
      ["Account", "00000000"]
    ]
  };
  var COMPANIES = [
    "Harbour Interiors",
    "Fjeld Hotel Group",
    "Kettle & Co Caf\xE9s",
    "Linden Gift Shop",
    "Atelier Rousseau",
    "Brightside Offices",
    "Moss Wellness Spa",
    "Canalside Florists"
  ];
  var SERVICES = [
    ["Room styling, half day", 240],
    ["Delivery and set-up", 85],
    ["Gift wrapping, per box", 4.5]
  ];
  var days = (d, n) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
  var INVOICES = Array.from({ length: 40 }, (_, n) => {
    const client = CUSTOMERS[(n % COMPANIES.length * 3 + 1) % CUSTOMERS.length];
    const issued = days(TODAY, -Math.round(n * 4.4 + r2() * 3));
    const terms = [14, 30, 30, 30, 60][n % 5];
    const due = days(issued, terms);
    const lines2 = [];
    const count = 2 + Math.floor(r2() * 3);
    for (let k = 0; k < count; k++) {
      if (k === count - 1 && r2() > 0.5) {
        const [desc, rate] = D2.pick(SERVICES, r2);
        lines2.push({ desc, qty: desc.includes("box") ? 10 + Math.floor(r2() * 30) : 1, rate });
      } else {
        const p = D2.pick(PRODUCTS, r2);
        if (lines2.some((l) => l.desc === p.name)) continue;
        lines2.push({ desc: p.name, sku: p.sku, qty: 2 + Math.floor(r2() * 18), rate: Math.round(p.price * 0.7 * 100) / 100 });
      }
    }
    const inv = {
      id: String(184 - n),
      no: `INV-2026-${String(184 - n).padStart(4, "0")}`,
      client,
      company: COMPANIES[n % COMPANIES.length],
      po: n % 3 === 0 ? `PO-${7e3 + n * 13}` : "",
      issued,
      due,
      terms,
      lines: lines2,
      discount: n % 4 === 0 ? 5 : 0,
      tax: 20,
      payments: [],
      notes: "Thank you for your order. Trade prices include a 30% discount on the shop price.",
      i: n
    };
    const t = totals(inv);
    const late = TODAY > due;
    const paidOn = (after) => {
      const d = days(issued, after);
      return d < TODAY ? d : days(TODAY, -1);
    };
    if (n < 2) inv.status = "Draft";
    else if (!late) {
      if (n % 6 === 1) {
        inv.status = "Partly paid";
        inv.payments.push({ date: paidOn(6), amount: Math.round(t.total * 0.4 * 100) / 100, how: "Bank transfer" });
      } else if (n % 4 === 3) {
        inv.status = "Paid";
        inv.payments.push({ date: paidOn(3 + Math.floor(r2() * 6)), amount: t.total, how: "Card" });
      } else inv.status = "Sent";
    } else if (n < 26 && (n % 5 === 2 || n % 7 === 3)) inv.status = "Overdue";
    else if (n % 9 === 4) {
      inv.status = "Partly paid";
      inv.payments.push({ date: paidOn(terms - 3), amount: Math.round(t.total * 0.5 * 100) / 100, how: "Bank transfer" });
    } else {
      inv.status = "Paid";
      inv.payments.push({ date: paidOn(Math.round(terms * (0.4 + r2() * 0.7))), amount: t.total, how: n % 2 ? "Bank transfer" : "Card" });
    }
    return inv;
  });
  function totals(inv) {
    const sub = inv.lines.reduce((s, l) => s + l.qty * l.rate, 0);
    const off = Math.round(sub * (inv.discount / 100) * 100) / 100;
    const tax = Math.round((sub - off) * (inv.tax / 100) * 100) / 100;
    const total = Math.round((sub - off + tax) * 100) / 100;
    const paid = inv.payments.reduce((s, p) => s + p.amount, 0);
    return { sub, off, tax, total, paid, balance: Math.round((total - paid) * 100) / 100 };
  }

  // src/js/apps/slip.js
  var { dom: dom3 } = window.Ombri;
  var { html: html4 } = dom3;
  function slip(o) {
    const c = o.who;
    return html4`<article class="inv-paper slip-paper" aria-label="Packing slip for order ${o.no}">
    <header class="inv-top">
      <div class="inv-brand">
        <span class="inv-logo" aria-hidden="true"></span>
        <div><b>${STORE.name}</b>${STORE.lines.map((l) => html4`<span>${l}</span>`)}</div>
      </div>
      <div class="inv-title">
        <h2>Packing slip</h2>
        <span class="mono">${o.no}</span>
      </div>
    </header>
    <div class="inv-meta">
      <div>
        <h3>${o.method === "Collect in store" ? "Collecting" : "Ship to"}</h3>
        <b>${c.name}</b>
        <span>${c.street}</span><span>${c.city} ${c.postcode}</span><span>${c.country}</span>
      </div>
      <dl>
        <div>
          <dt>Ordered</dt>
          <dd>${when(o.date, true)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>${o.method}</dd>
        </div>
        <div>
          <dt>Items</dt>
          <dd>${o.items}</dd>
        </div>
        ${o.method !== "Collect in store" ? html4`<div>
                <dt>Carrier</dt>
                <dd>${o.carrier}</dd>
              </div>` : ""}
      </dl>
    </div>
    <table class="inv-lines">
      <caption class="visually-hidden">
        What to pack
      </caption>
      <thead>
        <tr>
          <th scope="col">Item</th>
          <th scope="col">Code</th>
          <th scope="col" class="text-end">Qty</th>
          <th scope="col" class="text-end">Packed</th>
        </tr>
      </thead>
      <tbody>
        ${o.lines.map(
      (l) => html4`<tr>
              <td><b>${l.p.name}</b><small>${l.v.colour || ""}${l.v.size ? ` \xB7 ${l.v.size}` : ""}</small></td>
              <td class="mono">${l.v.sku}</td>
              <td class="text-end">${l.qty}</td>
              <td class="text-end"><span class="slip-box" aria-hidden="true"></span></td>
            </tr>`
    )}
      </tbody>
    </table>
    <div class="slip-note">
      ${o.note ? html4`<h3>Note from ${c.first}</h3>
              <p>${o.note}</p>` : ""}
      <p class="inv-legal">Thank you for shopping with ${STORE.name}. Returns are free within 30 days: keep this slip in the box.</p>
    </div>
  </article>`;
  }

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/orders.js
  var { dom: dom4, table, toast, stats, dateRange, viz: V, data: D3, initTips } = window.Ombri;
  var { $: $2, $$: $$2, html: html5, render: render2, icon, fmt } = dom4;
  var day = (d) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
  var state = {
    chip: "all",
    q: "",
    channel: "",
    pay: "",
    risky: false,
    from: new Date(2026, 10, 21),
    to: TODAY,
    view: localStorage.getItem("ombri.orders.view") || "table"
  };
  var CHIPS = [
    ["all", "All", () => true],
    ["unpaid", "Unpaid", (o) => o.pay === "Pending"],
    ["open", "To fulfil", (o) => o.ship === "Unfulfilled" && o.pay !== "Pending"],
    ["packed", "Ready to ship", (o) => o.ship === "Packed"],
    ["shipped", "On the way", (o) => o.ship === "Shipped" || o.ship === "Ready for pickup"],
    ["done", "Delivered", (o) => o.ship === "Delivered"],
    ["returns", "Returns", (o) => o.ship === "Returned" || o.ship === "Cancelled" || o.pay === "Partly refunded"]
  ];
  function base(o) {
    const d = day(o.date);
    if (d < state.from || d > state.to) return false;
    if (state.channel && o.channel !== state.channel) return false;
    if (state.pay && o.pay !== state.pay) return false;
    if (state.risky && o.risk === "Low") return false;
    const q = fold(state.q.trim());
    if (q && !fold([o.no, o.id, o.who.name, o.who.email, o.tracking, o.who.city, ...o.lines.map((l) => l.p.name)].join(" ")).includes(q))
      return false;
    return true;
  }
  var chipTest = () => CHIPS.find(([k]) => k === state.chip)[2];
  var list = [];
  function drawStats(inRange) {
    const paid = inRange.filter((o) => o.pay !== "Refunded");
    const value = paid.reduce((s, o) => s + o.total - o.refunded, 0);
    const days2 = Math.max(1, Math.round((state.to - state.from) / 864e5) + 1);
    const per = D3.series(10, { seed: 21, base: inRange.length / 10, noise: 2 });
    stats($2("#odStats"), [
      {
        label: "Orders",
        value: fmt(inRange.length),
        change: "+14%",
        icon: "receipt-text",
        spark: per,
        note: `About ${fmt(inRange.length / days2, 1)} a day`
      },
      {
        label: "To fulfil",
        value: String(inRange.filter((o) => o.ship === "Unfulfilled" || o.ship === "Packed").length),
        change: "\u22123",
        trend: "down",
        good: true,
        icon: "package-check",
        spark: [9, 8, 10, 7, 8, 6, 7, 5, 6, 5],
        sparkType: "bar",
        note: "Packed and waiting to go out"
      },
      {
        label: "Returns and refunds",
        value: String(inRange.filter((o) => o.ship === "Returned" || o.pay !== "Paid" && o.pay !== "Pending").length),
        change: "+1",
        good: false,
        icon: "rotate-ccw",
        spark: [1, 2, 1, 3, 2, 2, 3, 2, 3, 4],
        note: `${(inRange.filter((o) => o.ship === "Returned").length / Math.max(1, inRange.length) * 100).toFixed(1)}% of orders came back`
      },
      {
        label: "Average order",
        value: money(value / Math.max(1, paid.length)),
        change: "+4.1%",
        icon: "circle-dollar-sign",
        spark: [82, 85, 84, 88, 86, 90, 89, 93, 92, 95],
        note: `${money(value, 0)} taken in`
      }
    ]);
  }
  var lines = (o) => html5`<div class="od-x">
    <ul class="od-x-lines">
      ${o.lines.map(
    (l) => html5`<li>
            ${art(l.p, "art-sm", l.v.sw)}<span class="mini-t"
              ><a href="product.html?id=${l.p.id}">${l.p.name}</a
              ><small>${l.v.colour}${l.v.size === "One size" ? "" : `, ${l.v.size}`} · ${l.qty} × ${money(l.price)}</small></span
            ><b class="num">${money(l.qty * l.price)}</b>
          </li>`
  )}
    </ul>
    <dl class="od-x-kv">
      <div>
        <dt>Ships to</dt>
        <dd>${o.who.name}, ${o.who.city}</dd>
      </div>
      <div>
        <dt>Method</dt>
        <dd>${o.method}${o.method === "Collect in store" ? "" : ` \xB7 ${o.carrier}`}</dd>
      </div>
      <div>
        <dt>Paid with</dt>
        <dd>${o.card}${o.card.includes("Pay") ? "" : ` \u2022\u2022\u2022\u2022 ${o.last4}`}</dd>
      </div>
      ${o.note ? html5`<div>
              <dt>Note</dt>
              <dd>${o.note}</dd>
            </div>` : ""}
    </dl>
  </div>`;
  var grid = table($2("#odTable"), {
    label: "Orders",
    rows: [],
    pageSizes: [10, 25, 50],
    select: true,
    columnsMenu: true,
    density: true,
    expand: lines,
    columns: [
      {
        key: "no",
        label: "Order",
        sort: true,
        toggle: false,
        sortValue: (o) => Number(o.id),
        cell: (o) => html5`<a class="od-no" href="order.html?id=${o.id}">${o.no}</a
          >${o.risk !== "Low" ? html5`<span class="od-flag" title="${o.risk} risk">${icon("shield-alert")}<span class="visually-hidden">${o.risk} risk</span></span>` : ""}`
      },
      {
        key: "date",
        label: "Placed",
        sort: true,
        sortValue: (o) => o.date.getTime(),
        cell: (o) => html5`<span class="od-when"><b>${when(o.date)}</b><small>${time(o.date)}</small></span>`,
        hide: "sm"
      },
      {
        key: "who",
        label: "Customer",
        sort: true,
        sortValue: (o) => o.who.name,
        cell: (o) => html5`<span class="dt-who"
          >${avatar(o.who, "av-sm")}<span
            ><a class="od-cust" href="customer.html?id=${o.who.id}">${o.who.name}</a><small>${o.who.city}</small></span
          ></span
        >`
      },
      { key: "channel", label: "Channel", sort: true, hide: "md" },
      { key: "items", label: "Items", sort: true, align: "end", hide: "md", cell: (o) => html5`<span class="num">${o.items}</span>` },
      { key: "pay", label: "Payment", sort: true, cell: (o) => payTag(o.pay) },
      { key: "ship", label: "Fulfilment", sort: true, cell: (o) => shipTag(o.ship) },
      { key: "total", label: "Total", sort: true, align: "end", cell: (o) => html5`<span class="num">${money(o.total)}</span>` }
    ],
    bulk: [
      { id: "Packed", label: "Mark packed", icon: "package-check" },
      { id: "Shipped", label: "Mark shipped", icon: "truck" },
      { id: "slips", label: "Print packing slips", icon: "printer" },
      { id: "archive", label: "Archive", icon: "archive", danger: true }
    ],
    onBulk: (id, rows) => {
      if (id === "slips") {
        printSheets(rows.map(slip));
        return;
      }
      if (id === "archive") {
        const gone = new Set(rows);
        const before = ORDERS.slice();
        ORDERS.splice(0, ORDERS.length, ...ORDERS.filter((o) => !gone.has(o)));
        paint();
        toast(`${plural(rows.length, "order")} archived`, {
          undo: () => {
            ORDERS.splice(0, ORDERS.length, ...before);
            paint();
          }
        });
        return;
      }
      const can = rows.filter((o) => ORDER_OF[o.ship] < ORDER_OF[id] && o.pay !== "Pending" && o.pay !== "Refunded");
      move(can, id);
      if (can.length < rows.length) toast(`${plural(rows.length - can.length, "order")} skipped: unpaid, refunded or already further along`);
    },
    actions: (o) => [
      { id: "view", label: "View order", icon: "eye" },
      { id: "slip", label: "Print packing slip", icon: "printer" },
      ...o.pay === "Paid" ? [{ id: "refund", label: "Refund", icon: "rotate-ccw", danger: true }] : []
    ],
    onAction: (id, o) => {
      if (id === "view") window.location.href = `order.html?id=${o.id}`;
      else if (id === "slip") printSheets([slip(o)]);
      else window.location.href = `order.html?id=${o.id}&refund=1`;
    },
    empty: { title: "No orders match", text: "Try another word, status or date range." }
  });
  var ORDER_OF = { Unfulfilled: 0, Packed: 1, Shipped: 2, "Ready for pickup": 2, Delivered: 3, Returned: 4, Cancelled: 4 };
  function move(rows, to) {
    if (!rows.length) return;
    const was = rows.map((o) => o.ship);
    rows.forEach((o) => o.ship = to === "Shipped" && o.method === "Collect in store" ? "Ready for pickup" : to);
    paint();
    toast(
      rows.length === 1 ? `${rows[0].no} is now ${rows[0].ship.toLowerCase()}` : `${plural(rows.length, "order")} marked ${to.toLowerCase()}`,
      {
        undo: () => {
          rows.forEach((o, i) => o.ship = was[i]);
          paint();
        }
      }
    );
  }
  var COLS = [
    ["Unfulfilled", "To pack", "hourglass", (o) => o.ship === "Unfulfilled", "Mark packed", "Packed"],
    ["Packed", "Ready to ship", "package-check", (o) => o.ship === "Packed", "Mark shipped", "Shipped"],
    ["Shipped", "On the way", "truck", (o) => o.ship === "Shipped" || o.ship === "Ready for pickup", "Mark delivered", "Delivered"],
    ["Delivered", "Delivered", "circle-check-big", (o) => o.ship === "Delivered", "", ""],
    ["Closed", "Returned or cancelled", "ban", (o) => o.ship === "Returned" || o.ship === "Cancelled", "", ""]
  ];
  var open = /* @__PURE__ */ new Set();
  function board() {
    render2(
      $2("#odBoard"),
      html5`${COLS.map(([key, title, ic, test, btn, to]) => {
        const items = list.filter(test);
        const shown = open.has(key) ? items : items.slice(0, 6);
        const value = items.reduce((s, o) => s + o.total, 0);
        return html5`<section class="od-col" aria-label="${title}, ${plural(items.length, "order")}">
        <header class="od-col-h">
          <span class="od-col-i">${icon(ic)}</span><b>${title}</b><span class="badge rounded-pill badge-soft-neutral">${items.length}</span>
          <small>${money(value, 0)}</small>
        </header>
        <ul class="od-cards">
          ${shown.map(
          (o) => html5`<li class="od-card">
                <div class="od-card-h"><a href="order.html?id=${o.id}">${o.no}</a><small>${ago(o.date)}</small></div>
                <div class="od-card-who">${avatar(o.who, "av-xs")}<span>${o.who.name}</span></div>
                <div class="od-card-arts" aria-hidden="true">${o.lines.slice(0, 4).map((l) => art(l.p, "art-sm", l.v.sw))}</div>
                <div class="od-card-f">
                  <span>${plural(o.items, "item")} · <b>${money(o.total)}</b></span>
                  ${o.pay !== "Paid" ? payTag(o.pay) : ""}
                </div>
                ${btn && o.pay !== "Pending" ? html5`<button type="button" class="btn btn-light btn-sm w-100" data-move="${o.id}" data-to="${to}">${btn}</button>` : btn ? html5`<p class="od-card-note">${icon("clock-3")}Waiting for payment</p>` : ""}
              </li>`
        )}
        </ul>
        ${items.length > 6 ? html5`<button type="button" class="btn btn-link btn-sm" data-more="${key}" aria-expanded="${open.has(key)}">${open.has(key) ? "Show fewer" : `Show all ${items.length}`}</button>` : ""}
        ${items.length ? "" : html5`<p class="od-col-none">Nothing here</p>`}
      </section>`;
      })}`
    );
    window.Ombri.shapes.apply($2("#odBoard"));
  }
  $2("#odBoard").addEventListener("click", (e) => {
    const m = e.target.closest("[data-move]");
    const more = e.target.closest("[data-more]");
    if (m) {
      const o = ORDERS.find((x) => x.id === m.dataset.move);
      const col = m.closest(".od-col");
      const i = $$2("[data-move]", col).indexOf(m);
      move([o], m.dataset.to);
      const next = $$2(".od-col")[[...$2("#odBoard").children].indexOf(col)];
      ($$2("[data-move]", next)[i] || $$2("[data-move]", next).pop() || $2("a", next) || $2("#odQ")).focus();
    } else if (more) {
      open[open.has(more.dataset.more) ? "delete" : "add"](more.dataset.more);
      board();
      $2(`[data-more="${more.dataset.more}"]`).focus();
    }
  });
  function chips(inRange) {
    render2(
      $2("#odChips"),
      html5`${CHIPS.map(
        ([k, label, test]) => html5`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">
          ${label}<small>${inRange.filter(test).length}</small>
        </button>`
      )}`
    );
    const used = [];
    if (state.q) used.push([`\u201C${state.q}\u201D`, () => $2("#odQ").value = state.q = ""]);
    if (state.channel) used.push([state.channel, () => $2("#odChannel").value = state.channel = ""]);
    if (state.pay) used.push([state.pay, () => $2("#odPay").value = state.pay = ""]);
    if (state.risky)
      used.push([
        "Flagged",
        () => {
          state.risky = false;
          $2("#odRisky").checked = false;
        }
      ]);
    inUse = used;
    render2(
      $2("#odActive"),
      used.length ? html5`<span class="app-count">Filtered by</span>${used.map(
        ([label], i) => html5`<span class="chip-x"
                >${label}<button type="button" data-x="${i}" aria-label="Remove filter ${label}">${icon("x")}</button></span
              >`
      )}<button type="button" class="btn btn-link" data-clear>Clear all</button>` : ""
    );
  }
  var inUse = [];
  var CH = [
    ["Online store", "--ch-1"],
    ["Marketplace", "--ch-2"],
    ["In person", "--ch-3"]
  ];
  function charts(inRange) {
    const days2 = [];
    for (let d = new Date(state.from); d <= state.to; d = new Date(d.getFullYear(), d.getMonth(), d.getDate() + 1)) days2.push(d);
    const step = days2.length > 45 ? 7 : 1;
    const buckets = [];
    for (let i = 0; i < days2.length; i += step) buckets.push(days2.slice(i, i + step));
    V.xy($2("#odDays"), {
      label: "Orders per day by channel",
      labels: buckets.map((b) => D3.label(b[0])),
      stacked: true,
      legend: $2("#odDaysL"),
      series: CH.map(([name, color]) => ({
        name,
        color,
        type: "bar",
        values: buckets.map((b) => inRange.filter((o) => o.channel === name && b.some((d) => d.getTime() === day(o.date).getTime())).length)
      }))
    });
    const by = {};
    inRange.forEach((o) => by[o.who.country] = (by[o.who.country] || 0) + 1);
    const rows = Object.entries(by).sort((a, b) => b[1] - a[1]).slice(0, 7);
    V.hbar($2("#odWhere"), {
      label: "Orders by country",
      labels: rows.map(([c]) => c),
      pct: true,
      series: [
        { name: "Share of orders", color: "--ch-2", values: rows.map(([, n]) => Math.round(n / Math.max(1, inRange.length) * 100)) }
      ]
    });
  }
  function attention() {
    const items = [
      ...ORDERS.filter((o) => o.pay === "Pending").map((o) => [o, "hourglass", "Waiting for payment", "tone-3"]),
      ...ORDERS.filter((o) => o.risk !== "Low" && o.ship === "Unfulfilled").map((o) => [
        o,
        "shield-alert",
        `${o.risk} fraud risk, check before packing`,
        "tone-5"
      ]),
      ...ORDERS.filter((o) => o.ship === "Shipped" && (TODAY - o.date) / 864e5 > 4).map((o) => [
        o,
        "truck",
        `On the way for ${Math.floor((TODAY - o.date) / 864e5)} days`,
        "tone-2"
      ])
    ].slice(0, 6);
    render2(
      $2("#odAttention"),
      items.length ? html5`${items.map(
        ([o, ic, why, t]) => html5`<li>
              <span class="stat-i ${t}" data-shape="cookie" aria-hidden="true">${icon(ic)}</span>
              <span class="mini-t"><a href="order.html?id=${o.id}">${o.no} · ${o.who.name}</a><small>${why}</small></span>
              <b class="mini-e">${money(o.total, 0)}</b>
            </li>`
      )}` : html5`<li>
          <span class="mini-t"><b>All clear</b><small>Nothing needs you right now.</small></span>
        </li>`
    );
    window.Ombri.shapes.apply($2("#odAttention"));
  }
  function paint() {
    const inRange = ORDERS.filter(base);
    list = inRange.filter(chipTest());
    $2("#odCount").textContent = `${plural(list.length, "order")} \xB7 ${money(
      list.reduce((s, o) => s + o.total, 0),
      0
    )}`;
    grid.setRows(list);
    $2("#odTable").hidden = state.view !== "table";
    $2("#odBoard").hidden = state.view !== "board";
    if (state.view === "board") board();
    $$2(".view-sw [data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    chips(inRange);
    drawStats(ORDERS.filter((o) => day(o.date) >= state.from && day(o.date) <= state.to));
    charts(inRange);
    attention();
  }
  dateRange($2("#odRange"), {
    from: state.from,
    to: state.to,
    today: TODAY,
    onChange: ({ from, to }) => {
      state.from = day(from);
      state.to = day(to);
      paint();
    }
  });
  var typing;
  $2("#odQ").addEventListener("input", (e) => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      state.q = e.target.value;
      paint();
    }, 120);
  });
  $2("#odTools").addEventListener("change", (e) => {
    if (e.target.id === "odChannel") state.channel = e.target.value;
    else if (e.target.id === "odPay") state.pay = e.target.value;
    else if (e.target.id === "odRisky") state.risky = e.target.checked;
    else return;
    paint();
  });
  $2("#odChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]");
    if (!b) return;
    state.chip = b.dataset.chip;
    paint();
    $2(`#odChips [data-chip="${state.chip}"]`).focus();
  });
  $2(".view-sw").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (!b) return;
    state.view = b.dataset.view;
    localStorage.setItem("ombri.orders.view", state.view);
    paint();
  });
  document.addEventListener("click", (e) => {
    const x = e.target.closest("#odActive [data-x]");
    if (x) {
      const i = Number(x.dataset.x);
      inUse[i][1]();
      paint();
      const left = $$2("#odActive [data-x]");
      (left[i] || left[i - 1] || $2("#odQ")).focus();
    } else if (e.target.closest("#odActive [data-clear]")) {
      state.q = state.channel = state.pay = "";
      state.risky = false;
      $2("#odQ").value = "";
      $2("#odChannel").value = "";
      $2("#odPay").value = "";
      $2("#odRisky").checked = false;
      paint();
      $2("#odQ").focus();
    }
  });
  $2("#odExport").addEventListener("click", () => {
    download(
      "northwind-orders.csv",
      csv(list, [
        ["Order", (o) => o.no],
        ["Placed", (o) => `${o.date.toISOString().slice(0, 10)} ${time(o.date)}`],
        ["Customer", (o) => o.who.name],
        ["Email", (o) => o.who.email],
        ["Channel", (o) => o.channel],
        ["Items", (o) => o.items],
        ["Payment", (o) => o.pay],
        ["Fulfilment", (o) => o.ship],
        ["Total", (o) => o.total.toFixed(2)]
      ])
    );
    toast(`${plural(list.length, "order")} saved as northwind-orders.csv`);
  });
  paint();
  initTips($2(".view-sw"));
})();
