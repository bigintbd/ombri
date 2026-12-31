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
    const day = DAYS[Math.min(DAYS.length - 1, Math.floor(Math.pow(r(), 0.55) * DAYS.length))];
    const date = new Date(day.getFullYear(), day.getMonth(), day.getDate(), 8 + Math.floor(r() * 13), Math.floor(r() * 60));
    const who2 = CUSTOMERS[BAG[Math.floor(r() * BAG.length)]];
    const live2 = PRODUCTS.filter((p) => p.status !== "Draft");
    const lines2 = [];
    const count = 1 + Math.floor(r() * r() * 4);
    for (let k = 0; k < count; k++) {
      const p = D.pick(live2, r);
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
      who: who2,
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
    const days = c.last ? (TODAY - c.last) / 864e5 : Infinity;
    c.segment = !c.orders ? "Prospect" : days > 28 ? "At risk" : c.orders >= 6 ? "Loyal" : c.orders >= 2 ? "Returning" : "New";
    c.aov = c.orders ? c.spent / c.orders : 0;
  });
  PRODUCTS.forEach((p) => {
    p.sold = ORDERS.reduce((s, o) => s + o.lines.filter((l) => l.p === p).reduce((a, l) => a + l.qty, 0), 0) * 9 + p.i % 7 * 11;
    p.revenue = p.sold * p.price;
  });
  var customer = (id) => CUSTOMERS.find((c) => c.id === id);
  var order = (id) => ORDERS.find((o) => o.id === String(id).replace("#", ""));
  var ordersOf = (c) => ORDERS.filter((o) => o.who === c);
  var param = (name) => new URLSearchParams(window.location.search).get(name);
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var art = (p, size = "", t = p.colours?.[0]?.[2] || tone(p.i)) => html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p))}</span>`;
  var avatar = (c, size = "") => html`<span class="av ${size} ${tone(c.i)}" data-shape="${["clover", "flower", "cookie"][c.i % 3]}" aria-hidden="true"
    >${initials(c.name)}</span
  >`;

  // src/js/pages/order-edit.js
  var { dom: dom2, toast, enhance, shapes } = window.Ombri;
  var { $, $$, html: html2, render, icon, fmt } = dom2;
  var { Modal } = window.bootstrap;
  var lines = [];
  var who = null;
  var code = "";
  var CODES = { WINTER10: "Winter sale, 10% off items", FREEPOST: "Free postage" };
  var live = PRODUCTS.filter((p) => p.status === "Active");
  render(
    $("#oeFind"),
    html2`<label class="visually-hidden" for="oeProdQ">Add a product</label>
    <div class="combo oe-combo" data-combo>
      <input
        class="form-control combo-in"
        id="oeProdQ"
        type="text"
        role="combobox"
        aria-autocomplete="list"
        aria-expanded="false"
        aria-controls="oeProdList"
        autocomplete="off"
        placeholder="Search products"
      />
      <ul class="combo-list" id="oeProdList" role="listbox" aria-label="Products">
        ${live.map(
      (p) => html2`<li role="option" data-value="${p.id}" data-label="${p.name}">
              ${art(p, "art-sm")}<span
                >${p.name}<small>${money(p.price)} · ${p.stock ? `${p.stock} in stock` : "Out of stock"}</small></span
              >
            </li>`
    )}
      </ul>
      <p class="combo-none" hidden>No product by that name.</p>
      <input type="hidden" name="product" value="" />
    </div>`
  );
  function whoPicker() {
    render(
      $("#oeWho"),
      html2`<label class="form-label" for="oeCustQ">Find a customer</label>
      <div class="combo" data-combo>
        <input
          class="form-control combo-in"
          id="oeCustQ"
          type="text"
          role="combobox"
          aria-autocomplete="list"
          aria-expanded="false"
          aria-controls="oeCustList"
          autocomplete="off"
          placeholder="Name or email"
        />
        <ul class="combo-list" id="oeCustList" role="listbox" aria-label="Customers">
          ${CUSTOMERS.map(
        (c) => html2`<li role="option" data-value="${c.id}" data-label="${c.name}">
                ${avatar(c, "av-sm")}<span>${c.name}<small>${c.email}</small></span>
              </li>`
      )}
        </ul>
        <p class="combo-none" hidden>No customer by that name. Add a new one with the link above.</p>
        <input type="hidden" name="customer" value="" />
      </div>`
    );
    enhance($("#oeWho"));
  }
  enhance($("#oeFind"));
  whoPicker();
  function add(p, v = p.variants[0], qty = 1) {
    const same = lines.find((l) => l.p === p && l.v === v);
    if (same) same.qty = Math.min(99, same.qty + qty);
    else lines.push({ p, v, qty, price: v.price });
    draw();
    toast(`${p.name} added`);
  }
  function draw() {
    $("#oeNone").hidden = lines.length > 0;
    render(
      $("#oeLines"),
      html2`${lines.map(
        (l, i) => l.p ? html2`<li data-i="${i}">
            ${art(l.p, "art-lg", l.v.sw)}
            <div class="oe-l-t">
              <a href="product.html?id=${l.p.id}">${l.p.name}</a>
              <label class="visually-hidden" for="oeV${i}">Variant of ${l.p.name}</label>
              <select class="form-select form-select-sm" id="oeV${i}" data-variant>
                ${l.p.variants.map(
          (v) => html2`<option value="${v.id}" ${v === l.v ? dom2.raw("selected") : ""} ${v.stock ? "" : dom2.raw("disabled")}>
                      ${v.colour}${v.size === "One size" ? "" : `, ${v.size}`}${v.stock ? "" : " (sold out)"}
                    </option>`
        )}
              </select>
              <small class="${l.qty > l.v.stock ? "oe-warn" : ""}"
                >${l.v.stock ? `${l.v.stock} in stock` : "Sold out"}${l.qty > l.v.stock ? ", fewer than ordered" : ""}</small
              >
            </div>
            <span class="oe-l-p">${money(l.price)}</span>
            <div class="stepper stepper-sm">
              <button type="button" data-q="-1" aria-label="One fewer ${l.p.name}" ${l.qty <= 1 ? dom2.raw("disabled") : ""}>
                ${icon("minus")}</button
              ><output aria-label="Quantity of ${l.p.name}">${l.qty}</output
              ><button type="button" data-q="1" aria-label="One more ${l.p.name}" ${l.qty >= 99 ? dom2.raw("disabled") : ""}>
                ${icon("plus")}
              </button>
            </div>
            <b class="oe-l-t2">${money(l.price * l.qty)}</b>
            <button type="button" class="btn btn-light btn-icon btn-sm" data-rm aria-label="Remove ${l.p.name}">${icon("trash-2")}</button>
          </li>` : html2`<li data-i="${i}">
            <span class="art art-lg tone-5" aria-hidden="true"><span class="art-b"></span>${icon("pen-line", "")}</span>
            <div class="oe-l-t"><b>${l.name}</b><small>Custom item</small></div>
            <span class="oe-l-p">${money(l.price)}</span>
            <div class="stepper stepper-sm">
              <button type="button" data-q="-1" aria-label="One fewer ${l.name}" ${l.qty <= 1 ? dom2.raw("disabled") : ""}>
                ${icon("minus")}</button
              ><output aria-label="Quantity of ${l.name}">${l.qty}</output
              ><button type="button" data-q="1" aria-label="One more ${l.name}">${icon("plus")}</button>
            </div>
            <b class="oe-l-t2">${money(l.price * l.qty)}</b>
            <button type="button" class="btn btn-light btn-icon btn-sm" data-rm aria-label="Remove ${l.name}">${icon("trash-2")}</button>
          </li>`
      )}`
    );
    totals();
  }
  $("#oeFind").addEventListener("change", (e) => {
    if (e.target.name !== "product" || !e.target.value) return;
    add(PRODUCTS.find((p) => p.id === e.target.value));
    setTimeout(() => {
      $("#oeProdQ").value = "";
    });
  });
  $("#oeLines").addEventListener("click", (e) => {
    const li = e.target.closest("[data-i]");
    if (!li) return;
    const i = Number(li.dataset.i);
    const l = lines[i];
    const q = e.target.closest("[data-q]");
    if (q) {
      l.qty = Math.max(1, Math.min(99, l.qty + Number(q.dataset.q)));
      draw();
      const again = $(`#oeLines [data-i="${i}"] [data-q="${q.dataset.q}"]`);
      (again.disabled ? $(`#oeLines [data-i="${i}"] [data-q="${-q.dataset.q}"]`) : again).focus();
    } else if (e.target.closest("[data-rm]")) {
      lines.splice(i, 1);
      draw();
      toast(`${l.p ? l.p.name : l.name} removed`, {
        undo: () => {
          lines.splice(i, 0, l);
          draw();
        }
      });
      ($$("#oeLines [data-rm]")[Math.min(i, lines.length - 1)] || $("#oeProdQ")).focus();
    }
  });
  $("#oeLines").addEventListener("change", (e) => {
    if (!e.target.matches("[data-variant]")) return;
    const l = lines[Number(e.target.closest("[data-i]").dataset.i)];
    l.v = l.p.variants.find((v) => v.id === e.target.value);
    l.price = l.v.price;
    const id = e.target.id;
    draw();
    $(`#${id}`).focus();
  });
  render(
    $("#oeQuick"),
    html2`${live.slice().sort((a, b) => b.sold - a.sold).slice(0, 4).map(
      (p) => html2`<button type="button" class="btn btn-outline-neutral btn-sm" data-quick="${p.id}">${icon("plus")}${p.name}</button>`
    )}`
  );
  $("#oeQuick").addEventListener("click", (e) => {
    const b = e.target.closest("[data-quick]");
    if (b) add(PRODUCTS.find((p) => p.id === b.dataset.quick));
    $("#oeProdQ").focus();
  });
  $("#oeCustomForm").addEventListener("ombri:valid", () => {
    lines.push({ p: null, name: $("#oeCiName").value.trim(), price: Number($("#oeCiPrice").value), qty: Number($("#oeCiQty").value) || 1 });
    draw();
    Modal.getOrCreateInstance($("#oeCustom")).hide();
    $("#oeCustomForm").reset();
    toast("Custom item added");
  });
  function pickWho(c) {
    who = c;
    $("#oeCustBox").hidden = !c;
    $("#oeWho").hidden = !!c;
    $("#oeCustErr").hidden = true;
    if (!c) {
      $("#oeCustQ").value = "";
      $("#oeCustQ").focus();
      totals();
      return;
    }
    const n = ordersOf(c).length;
    render(
      $("#oeCust"),
      html2`${avatar(c, "av-lg")}
      <span class="mini-t"
        ><a href="customer.html?id=${c.id}">${c.name}</a><small>${c.email}</small
        ><small>${n ? `${plural(n, "order")}, last ${when(c.last)}` : "No orders yet"}</small></span
      >
      <button type="button" class="btn btn-light btn-sm" id="oeChange">Change</button>`
    );
    shapes.apply($("#oeCust"));
    render($("#oeAddr"), html2`<b>${c.name}</b>${c.street}<br />${c.city} ${c.postcode}<br />${c.country}`);
    totals();
  }
  $("#oeWho").addEventListener("change", (e) => {
    if (e.target.name === "customer" && e.target.value) {
      pickWho(customer(e.target.value));
      $("#oeChange").focus();
    }
  });
  $("#oeCust").addEventListener("click", (e) => {
    if (e.target.closest("#oeChange")) pickWho(null);
  });
  function applyCode() {
    const typed = $("#oeCode").value.trim().toUpperCase();
    if (!typed) {
      code = "";
      $("#oeCodeSay").textContent = "Try WINTER10 or FREEPOST.";
    } else if (CODES[typed]) {
      code = typed;
      $("#oeCodeSay").textContent = `${typed} applied: ${CODES[typed]}.`;
      toast(`${typed} applied`);
    } else {
      code = "";
      $("#oeCodeSay").textContent = `${typed} isn\u2019t a code this store has.`;
    }
    $("#oeCode").classList.toggle("is-invalid", !!typed && !CODES[typed]);
    totals();
  }
  $("#oeCodeGo").addEventListener("click", applyCode);
  $("#oeCode").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      applyCode();
    }
  });
  var post = () => $('input[name="post"]:checked').value;
  function totals() {
    const n = lines.reduce((s, l) => s + l.qty, 0);
    const sub = lines.reduce((s, l) => s + l.qty * l.price, 0);
    const off = code === "WINTER10" ? Math.round(sub * 10) / 100 : 0;
    const method = post();
    const free = code === "FREEPOST" || method === "Standard" && sub - off >= 120;
    const ship = method === "Collect in store" || free ? 0 : method === "Express" ? 9.95 : 4.95;
    const total = sub - off + ship;
    const vat = total - total / 1.2;
    $("#oeStdPrice").textContent = sub - off >= 120 || code === "FREEPOST" ? "Free" : "$4.95";
    render(
      $("#oeSums"),
      html2`<div>
        <dt>Subtotal<small>${plural(n, "item")}</small></dt>
        <dd>${money(sub)}</dd>
      </div>
      ${off ? html2`<div class="is-off">
              <dt>Discount<small>WINTER10</small></dt>
              <dd>${money(-off)}</dd>
            </div>` : ""}
      <div>
        <dt>Postage<small>${method}</small></dt>
        <dd>${ship ? money(ship) : "Free"}</dd>
      </div>
      <div>
        <dt>VAT<small>20%, included</small></dt>
        <dd>${money(vat)}</dd>
      </div>
      <div class="is-total">
        <dt>Total</dt>
        <dd>${money(total)}</dd>
      </div>`
    );
    $("#oeN").textContent = fmt(n);
    $("#oeTot").textContent = money(total);
    const checks = [
      [lines.length > 0, lines.length ? plural(lines.length, "product") : "Add at least one product"],
      [!!who, who ? `For ${who.name}` : "Choose a customer"],
      [
        !lines.some((l) => l.p && l.qty > l.v.stock),
        lines.some((l) => l.p && l.qty > l.v.stock) ? "Some lines need more stock than there is" : "Enough stock for every line"
      ]
    ];
    render(
      $("#oeChecks"),
      html2`${checks.map(([ok, t]) => html2`<li class="${ok ? "ok" : ""}">${icon(ok ? "circle-check-big" : "circle")}${t}</li>`)}`
    );
    const ready = lines.length > 0 && who;
    $("#oeBarNote").textContent = ready ? `${plural(n, "item")} for ${who.name} \xB7 ${money(total)}` : "Add products and a customer";
    $("#oeBar").classList.toggle("is-dirty", !ready);
  }
  $$('input[name="post"]').forEach((r2) => r2.addEventListener("change", totals));
  $("#oeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const draft = e.submitter?.value === "draft";
    if (!lines.length) {
      toast("Add at least one product first");
      $("#oeProdQ").focus();
      return;
    }
    if (!who && !draft) {
      $("#oeCustErr").hidden = false;
      $("#oeCustQ").focus();
      return;
    }
    const no = `#${4932 + Math.floor(Math.random() * 20)}`;
    const pay = $('input[name="pay"]:checked').value;
    toast(
      draft ? "Draft saved. Nothing leaves your browser on this sample page." : `Order ${no} created${pay === "invoice" ? ` and an invoice sent to ${who.email}` : ""}. This sample page keeps nothing.`
    );
  });
  var from = order(param("from"));
  var start = customer(param("c")) || from && from.who;
  if (from) {
    from.lines.forEach((l) => lines.push({ p: l.p, v: l.v, qty: l.qty, price: l.v.price }));
    $("#oeSub").textContent = `A copy of order ${from.no}. Change anything before you create it.`;
  }
  if (start) pickWho(start);
  draw();
})();
