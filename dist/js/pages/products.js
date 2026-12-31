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
  var CATS = ["Home", "Kitchen", "Apparel", "Lighting", "Furniture", "Books", "Garden", "Bath"];
  var CAT_ICON = {
    Home: "house",
    Kitchen: "coffee",
    Apparel: "shirt",
    Lighting: "lamp",
    Furniture: "sofa",
    Books: "book-open",
    Garden: "flower-2",
    Bath: "bath"
  };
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
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var art = (p, size = "", t = p.colours?.[0]?.[2] || tone(p.i)) => html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p))}</span>`;
  var STATE_TONE = { Active: "positive", Draft: "caution", Archived: "neutral" };
  var pill = (t, text) => html`<span class="badge badge-dot rounded-pill badge-soft-${t}">${text}</span>`;
  var stateTag = (s) => pill(STATE_TONE[s], s);
  function stockTag(p) {
    if (p.stock === 0) return html`<span class="lvl">Out of stock</span>`;
    if (p.stock < 15) return html`<span class="lvl warn">${p.stock} left</span>`;
    return html`<span class="num">${dom.fmt(p.stock)}</span>`;
  }
  var stars = (v) => html`<span class="stars" role="img" aria-label="${v.toFixed(1)} out of 5"
    >${[1, 2, 3, 4, 5].map((n) => html`<i class="${v >= n - 0.25 ? "on" : v >= n - 0.75 ? "half" : ""}"></i>`)}</span
  >`;
  var cell = (v) => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
  var csv = (rows, cols) => [cols.map(([h]) => cell(h)), ...rows.map((r2) => cols.map(([, f]) => cell(f(r2))))].map((l) => l.join(",")).join("\r\n");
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
  var flags = (p, withState = true) => html`${p.compare ? html`<span class="badge text-bg-critical">Sale</span>` : ""}${p.tags.includes("New in") ? html`<span class="badge text-bg-accent">New</span>` : ""}${withState && p.status !== "Active" ? html`<span class="badge bg-light text-ink">${p.status}</span>` : ""}`;
  var stockBar = (p) => {
    const pct = Math.min(100, Math.round(p.stock / 120 * 100));
    const c = p.stock === 0 ? "var(--bad)" : p.stock < 15 ? "var(--warn)" : "var(--ok)";
    return html`<span
    class="meter sm"
    role="img"
    aria-label="${p.stock} in stock"
    data-var-p="${Math.max(pct, 3)}%"
    data-var-c="${c}"
  ></span>`;
  };
  var productCard = (p, end = "") => html`<li class="pcard">
    <div class="pcard-pic">${art(p, "art-xl")}<span class="pcard-flags">${flags(p)}</span></div>
    <div class="pcard-b">
      <small>${p.cat} · ${p.vendor}</small>
      <a class="pcard-t" href="product.html?id=${p.id}">${p.name}</a>
      <span class="pcard-p">${money(p.price)}${p.compare ? html`<span class="was">${money(p.compare)}</span>` : ""}</span>
      <span class="rate">${stars(p.rating)}<small>${p.rating.toFixed(1)} · ${dom.fmt(p.reviews)} reviews</small></span>
    </div>
    ${stockBar(p)}
    <div class="pcard-f"><span>${p.stock ? `${dom.fmt(p.stock)} in stock` : "Out of stock"}</span>${end}</div>
  </li>`;

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/products.js
  var { dom: dom2, table, toast, stats, viz: V, initTips } = window.Ombri;
  var { $: $2, $$: $$2, html: html2, render, icon, fmt } = dom2;
  var PAGE = 12;
  var VIEW_KEY = "ombri.products.view";
  var state = {
    cat: "",
    q: "",
    status: "",
    sort: "new",
    lo: 0,
    hi: 400,
    stock: "",
    rate: 0,
    vendors: /* @__PURE__ */ new Set(),
    tags: /* @__PURE__ */ new Set(),
    sale: false,
    shown: PAGE,
    view: localStorage.getItem(VIEW_KEY) || "table"
  };
  var list = PRODUCTS.slice();
  var active = PRODUCTS.filter((p) => p.status === "Active");
  stats($2("#pdStats"), [
    {
      label: "Active products",
      value: String(active.length),
      change: "+3",
      icon: "package",
      spark: [14, 15, 15, 16, 17, 17, 18, 19, 20, active.length],
      note: `${PRODUCTS.length - active.length} drafts or archived`
    },
    {
      label: "Fewer than 15 left",
      value: String(active.filter((p) => p.stock > 0 && p.stock < 15).length),
      change: "+2",
      good: false,
      icon: "triangle-alert",
      spark: [3, 4, 3, 5, 4, 5, 6, 5, 6, 7],
      sparkType: "bar",
      note: "Reorder from the list below"
    },
    {
      label: "Out of stock",
      value: String(active.filter((p) => p.stock === 0).length),
      change: "0",
      trend: "flat",
      icon: "circle-off",
      spark: [1, 2, 2, 1, 2, 3, 2, 2, 2, 2],
      note: "Hidden from the store until restocked"
    },
    {
      label: "Stock value at cost",
      value: money(
        PRODUCTS.reduce((s, p) => s + p.stock * p.cost, 0),
        0
      ),
      change: "+6.4%",
      icon: "boxes",
      spark: [52, 54, 53, 57, 58, 60, 59, 61, 63, 64],
      note: "Across 3 locations"
    }
  ]);
  var countIn = (cat) => cat ? PRODUCTS.filter((p) => p.cat === cat).length : PRODUCTS.length;
  render(
    $2("#pdCats"),
    html2`${["", ...CATS].map(
      (c) => html2`<button type="button" class="app-chip" data-cat="${c}" aria-pressed="${c === "" ? "true" : "false"}">
        ${c ? icon(CAT_ICON[c]) : icon("layout-grid")}${c || "All"}<small>${countIn(c)}</small>
      </button>`
    )}`
  );
  var VENDORS2 = [...new Set(PRODUCTS.map((p) => p.vendor))].sort();
  var TAGS = [...new Set(PRODUCTS.flatMap((p) => p.tags))].sort();
  render(
    $2("#pdVendors"),
    html2`${VENDORS2.map(
      (v, i) => html2`<div class="form-check">
        <input class="form-check-input" type="checkbox" id="pdV${i}" value="${v}" data-vendor /><label
          class="form-check-label d-flex justify-content-between"
          for="pdV${i}"
          >${v}<small class="text-body-secondary">${PRODUCTS.filter((p) => p.vendor === v).length}</small></label
        >
      </div>`
    )}`
  );
  render(
    $2("#pdTags"),
    html2`${TAGS.map(
      (t, i) => html2`<input class="btn-check" type="checkbox" id="pdT${i}" value="${t}" data-tag /><label
          class="btn btn-outline-neutral btn-sm"
          for="pdT${i}"
          >${t}</label
        >`
    )}`
  );
  var SORTS = {
    new: (a, b) => b.created - a.created,
    sold: (a, b) => b.sold - a.sold,
    "price-up": (a, b) => a.price - b.price,
    "price-down": (a, b) => b.price - a.price,
    rating: (a, b) => b.rating - a.rating,
    stock: (a, b) => a.stock - b.stock,
    name: (a, b) => a.name.localeCompare(b.name)
  };
  function matches(p, skip = "") {
    const q = fold(state.q.trim());
    if (q && !fold([p.name, p.sku, p.vendor, p.cat, ...p.tags].join(" ")).includes(q)) return false;
    if (skip !== "cat" && state.cat && p.cat !== state.cat) return false;
    if (state.status && p.status !== state.status) return false;
    if (p.price < state.lo || p.price > state.hi) return false;
    if (state.stock === "in" && p.stock === 0) return false;
    if (state.stock === "low" && !(p.stock > 0 && p.stock < 15)) return false;
    if (state.stock === "out" && p.stock !== 0) return false;
    if (state.rate && p.rating < state.rate) return false;
    if (state.vendors.size && !state.vendors.has(p.vendor)) return false;
    if (state.tags.size && !p.tags.some((t) => state.tags.has(t))) return false;
    if (state.sale && !p.compare) return false;
    return true;
  }
  var nameCell = (p) => html2`<span class="dt-who"
    >${art(p, "art-sm")}<span
      ><a class="pd-link" href="product.html?id=${p.id}">${p.name}</a><small class="mono">${p.sku}</small></span
    ></span
  >`;
  var grid = table($2("#pdTable"), {
    label: "Products",
    rows: list,
    pageSizes: [8, 16, 32],
    select: true,
    columnsMenu: true,
    density: true,
    csv: "northwind-products.csv",
    columns: [
      { key: "name", label: "Product", sort: true, toggle: false, cell: nameCell },
      { key: "cat", label: "Category", sort: true, hide: "sm" },
      { key: "vendor", label: "Vendor", sort: true, hidden: true },
      {
        key: "price",
        label: "Price",
        sort: true,
        align: "end",
        edit: "number",
        validate: (v) => v <= 0 ? "Enter a price above $0" : v > 5e3 ? "That looks too high" : "",
        cell: (p) => html2`<span class="num">${money(p.price)}</span>${p.compare ? html2` <span class="was">${money(p.compare)}</span>` : ""}`,
        csv: (p) => p.price.toFixed(2)
      },
      { key: "stock", label: "Stock", sort: true, align: "end", cell: stockTag },
      { key: "sold", label: "Sold", sort: true, align: "end", hide: "md", cell: (p) => html2`<span class="num">${fmt(p.sold)}</span>` },
      {
        key: "rating",
        label: "Rating",
        sort: true,
        hide: "md",
        cell: (p) => html2`<span class="rate">${stars(p.rating)}<small>${p.rating.toFixed(1)}</small></span>`
      },
      {
        key: "status",
        label: "Status",
        sort: true,
        edit: "select",
        options: ["Active", "Draft", "Archived"],
        cell: (p) => stateTag(p.status)
      }
    ],
    onEdit: (p, key, value, before) => {
      p[key] = value;
      paint();
      toast(key === "price" ? `${p.name} now costs ${money(value)}` : `${p.name} is now ${String(value).toLowerCase()}`, {
        undo: () => {
          p[key] = before;
          paint();
        }
      });
    },
    bulk: [
      { id: "Active", label: "Set active", icon: "circle-check-big" },
      { id: "Draft", label: "Set as draft", icon: "file-pen" },
      { id: "Archived", label: "Archive", icon: "archive" },
      { id: "delete", label: "Delete", icon: "trash-2", danger: true }
    ],
    onBulk: (id, rows) => {
      if (id === "delete") {
        const before = PRODUCTS.slice();
        rows.forEach((p) => PRODUCTS.splice(PRODUCTS.indexOf(p), 1));
        paint();
        toast(`${plural(rows.length, "product")} deleted`, {
          undo: () => {
            PRODUCTS.splice(0, PRODUCTS.length, ...before);
            paint();
          }
        });
        return;
      }
      const was = rows.map((p) => p.status);
      rows.forEach((p) => p.status = id);
      paint();
      toast(`${plural(rows.length, "product")} set to ${id.toLowerCase()}`, {
        undo: () => {
          rows.forEach((p, i) => p.status = was[i]);
          paint();
        }
      });
    },
    actions: () => [
      { id: "view", label: "View", icon: "eye" },
      { id: "edit", label: "Edit", icon: "pencil" },
      { id: "copy", label: "Duplicate", icon: "copy" },
      { id: "archive", label: "Archive", icon: "archive", danger: true }
    ],
    onAction: (id, p) => act(id, p),
    empty: { title: "No products match", text: "Try another word, category or filter." }
  });
  $2("#pdTable").addEventListener("ombri:export", (e) => toast(`${plural(e.detail.rows, "product")} saved as ${e.detail.file}`));
  function act(id, p) {
    if (id === "view") window.location.href = `product.html?id=${p.id}`;
    else if (id === "edit") window.location.href = `product-edit.html?id=${p.id}`;
    else if (id === "copy") {
      const copy = { ...p, id: `${p.id}-C`, sku: `${p.sku}-C`, name: `${p.name} (copy)`, status: "Draft", created: /* @__PURE__ */ new Date() };
      PRODUCTS.unshift(copy);
      paint();
      toast(`${p.name} duplicated as a draft`, {
        undo: () => {
          PRODUCTS.splice(PRODUCTS.indexOf(copy), 1);
          paint();
        }
      });
    } else if (id === "archive") {
      const before = p.status;
      p.status = "Archived";
      paint();
      toast(`${p.name} archived`, {
        undo: () => {
          p.status = before;
          paint();
        }
      });
    }
  }
  var menu = (p) => html2`<div class="dropdown">
    <button
      type="button"
      class="btn btn-light btn-icon btn-sm"
      data-bs-toggle="dropdown"
      aria-expanded="false"
      aria-label="More for ${p.name}"
    >
      ${icon("ellipsis")}
    </button>
    <ul class="dropdown-menu dropdown-menu-end">
      <li><a class="dropdown-item" href="product-edit.html?id=${p.id}">${icon("pencil")}Edit</a></li>
      <li><button class="dropdown-item" type="button" data-act="copy" data-id="${p.id}">${icon("copy")}Duplicate</button></li>
      <li><hr class="dropdown-divider" /></li>
      <li><button class="dropdown-item danger" type="button" data-act="archive" data-id="${p.id}">${icon("archive")}Archive</button></li>
    </ul>
  </div>`;
  var card = (p) => productCard(p, menu(p));
  var row = (p) => html2`<li class="row-card">
    ${art(p, "art-lg")}
    <div class="row-card-b">
      <span class="d-flex flex-wrap align-items-center gap-2"
        ><a class="pd-link fw-bold" href="product.html?id=${p.id}">${p.name}</a>${stateTag(p.status)}${flags(p, false)}</span
      >
      <p>${p.cat} by ${p.vendor} · ${p.variants.length} ${p.variants.length === 1 ? "variant" : "variants"}</p>
      <span class="row-card-m"
        ><span>SKU <b class="mono">${p.sku}</b></span
        ><span>Sold <b>${fmt(p.sold)}</b></span
        ><span>Rating <b>${p.rating.toFixed(1)}</b></span
        ><span>Stock <b>${p.stock}</b></span></span
      >
    </div>
    <div class="row-card-e">
      <span class="pcard-p">${money(p.price)}${p.compare ? html2`<span class="was">${money(p.compare)}</span>` : ""}</span>
      <span class="d-flex gap-2"
        ><a class="btn btn-outline-neutral btn-sm" href="product-edit.html?id=${p.id}">${icon("pencil")}Edit</a>${menu(p)}</span
      >
    </div>
  </li>`;
  var chip = (label, clear) => ({ label, clear });
  function inUse() {
    const out = [];
    if (state.q) out.push(chip(`\u201C${state.q}\u201D`, () => $2("#pdQ").value = state.q = ""));
    if (state.cat) out.push(chip(state.cat, () => state.cat = ""));
    if (state.status) out.push(chip(state.status, () => $2("#pdStatus").value = state.status = ""));
    if (state.lo > 0 || state.hi < 400) out.push(chip(`$${state.lo} to $${state.hi}`, () => setPrice(0, 400)));
    if (state.stock)
      out.push(
        chip({ in: "In stock", low: "Fewer than 15 left", out: "Out of stock" }[state.stock], () => {
          state.stock = "";
          $2("#pdStockAny").checked = true;
        })
      );
    if (state.rate)
      out.push(
        chip(`${state.rate} stars and up`, () => {
          state.rate = 0;
          $2("#pdRateAny").checked = true;
        })
      );
    state.vendors.forEach(
      (v) => out.push(
        chip(v, () => {
          state.vendors.delete(v);
          $$2("[data-vendor]").forEach((b) => b.value === v && (b.checked = false));
        })
      )
    );
    state.tags.forEach(
      (t) => out.push(
        chip(t, () => {
          state.tags.delete(t);
          $$2("[data-tag]").forEach((b) => b.value === t && (b.checked = false));
        })
      )
    );
    if (state.sale)
      out.push(
        chip("On sale", () => {
          state.sale = false;
          $2("#pdSale").checked = false;
        })
      );
    return out;
  }
  var chips = [];
  function drawChips() {
    chips = inUse();
    const panel = chips.filter(
      (c) => !c.label.startsWith("\u201C") && !CATS.includes(c.label) && !["Active", "Draft", "Archived"].includes(c.label)
    );
    $2("#pdFilterN").hidden = !panel.length;
    $2("#pdFilterN").textContent = panel.length;
    render(
      $2("#pdActive"),
      chips.length ? html2`<span class="app-count">Filtered by</span>${chips.map(
        (c, i) => html2`<span class="chip-x"
                >${c.label}<button type="button" data-chip="${i}" aria-label="Remove filter ${c.label}">${icon("x")}</button></span
              >`
      )}<button type="button" class="btn btn-link" data-clear>Clear all</button>` : ""
    );
  }
  function paint() {
    list = PRODUCTS.filter((p) => matches(p)).sort(SORTS[state.sort]);
    $$2("#pdCats .app-chip").forEach((b) => {
      b.setAttribute("aria-pressed", String(b.dataset.cat === state.cat));
      b.querySelector("small").textContent = PRODUCTS.filter((p) => matches(p, "cat") && (!b.dataset.cat || p.cat === b.dataset.cat)).length;
    });
    $2("#pdCount").textContent = list.length === PRODUCTS.length ? plural(list.length, "product") : `${list.length} of ${plural(PRODUCTS.length, "product")}`;
    $2("#pdShow").textContent = `Show ${plural(list.length, "product")}`;
    grid.setRows(list);
    const cards = state.view !== "table";
    $2("#pdTable").hidden = cards;
    $2("#pdGridWrap").hidden = state.view !== "grid";
    $2("#pdRowsWrap").hidden = state.view !== "rows";
    $2("#pdNone").hidden = !cards || list.length > 0;
    const page = list.slice(0, state.shown);
    if (state.view === "grid") render($2("#pdGrid"), html2`${page.map(card)}`);
    if (state.view === "rows") render($2("#pdRows"), html2`${page.map(row)}`);
    const more = cards && list.length > state.shown;
    $2("#pdMore").hidden = !cards || list.length === 0;
    $2("#pdMoreBtn").hidden = !more;
    $2("#pdShown").textContent = `Showing ${Math.min(state.shown, list.length)} of ${list.length}`;
    $$2(".view-sw [data-view]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === state.view)));
    drawChips();
  }
  var reset = () => {
    state.shown = PAGE;
    paint();
  };
  var typing;
  $2("#pdQ").addEventListener("input", (e) => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      state.q = e.target.value;
      reset();
    }, 120);
  });
  $2("#pdStatus").addEventListener("change", (e) => {
    state.status = e.target.value;
    reset();
  });
  $2("#pdSort").addEventListener("change", (e) => {
    state.sort = e.target.value;
    reset();
  });
  $2("#pdCats").addEventListener("click", (e) => {
    const b = e.target.closest("[data-cat]");
    if (!b) return;
    state.cat = b.dataset.cat;
    reset();
  });
  $2(".view-sw").addEventListener("click", (e) => {
    const b = e.target.closest("[data-view]");
    if (!b) return;
    state.view = b.dataset.view;
    localStorage.setItem(VIEW_KEY, state.view);
    reset();
  });
  $2("#pdMoreBtn").addEventListener("click", () => {
    const first = state.shown;
    state.shown += PAGE;
    paint();
    const items = $$2(state.view === "grid" ? "#pdGrid > li" : "#pdRows > li");
    items[first]?.querySelector("a")?.focus();
  });
  var [lowIn, highIn] = $$2("#pdPrice input");
  function setPrice(lo, hi) {
    lowIn.value = lo;
    highIn.value = hi;
    lowIn.dispatchEvent(new Event("input", { bubbles: true }));
    highIn.dispatchEvent(new Event("input", { bubbles: true }));
    state.lo = lo;
    state.hi = hi;
  }
  $2("#pdFilterForm").addEventListener("input", (e) => {
    const t = e.target;
    if (t.closest("#pdPrice")) {
      state.lo = Number(lowIn.value);
      state.hi = Number(highIn.value);
    } else if (t.name === "pdStock") state.stock = t.value;
    else if (t.name === "pdRate") state.rate = Number(t.value);
    else if (t.matches("[data-vendor]")) state.vendors[t.checked ? "add" : "delete"](t.value);
    else if (t.matches("[data-tag]")) state.tags[t.checked ? "add" : "delete"](t.value);
    else if (t.id === "pdSale") state.sale = t.checked;
    reset();
  });
  function clearAll() {
    state.q = state.cat = state.status = state.stock = "";
    state.rate = 0;
    state.sale = false;
    state.vendors.clear();
    state.tags.clear();
    $2("#pdQ").value = "";
    $2("#pdStatus").value = "";
    $2("#pdStockAny").checked = true;
    $2("#pdRateAny").checked = true;
    $2("#pdSale").checked = false;
    $$2("[data-vendor], [data-tag]").forEach((b) => b.checked = false);
    setPrice(0, 400);
    reset();
  }
  document.addEventListener("click", (e) => {
    if (e.target.closest("[data-clear]")) {
      clearAll();
      $2("#pdQ").focus();
      return;
    }
    const x = e.target.closest("[data-chip]");
    if (x) {
      const c = chips[Number(x.dataset.chip)];
      const i = Number(x.dataset.chip);
      c.clear();
      reset();
      const left = $$2("#pdActive [data-chip]");
      (left[i] || left[i - 1] || $2("#pdQ")).focus();
      return;
    }
    const a = e.target.closest("[data-act]");
    if (a)
      act(
        a.dataset.act,
        PRODUCTS.find((p) => p.id === a.dataset.id)
      );
    const ex = e.target.closest("[data-export]");
    if (ex) {
      const rows = ex.dataset.export === "all" ? PRODUCTS : list;
      const name = ex.dataset.export === "all" ? "northwind-all-products.csv" : "northwind-products-in-view.csv";
      download(
        name,
        csv(rows, [
          ["SKU", (p) => p.sku],
          ["Name", (p) => p.name],
          ["Category", (p) => p.cat],
          ["Vendor", (p) => p.vendor],
          ["Price", (p) => p.price.toFixed(2)],
          ["Compare at", (p) => p.compare ? p.compare.toFixed(2) : ""],
          ["Stock", (p) => p.stock],
          ["Status", (p) => p.status],
          ["Tags", (p) => p.tags.join("; ")]
        ])
      );
      toast(`${plural(rows.length, "product")} saved as ${name}`);
    }
  });
  var low = PRODUCTS.filter((p) => p.status === "Active" && p.stock < 15).sort((a, b) => a.stock - b.stock);
  render(
    $2("#pdLow"),
    html2`${low.map((p) => {
      const week = Math.max(1, Math.round(p.sold / 52));
      const qty = Math.max(12, Math.ceil(week * 6 / 6) * 6);
      return html2`<li>
      ${art(p, "art-sm")}
      <span class="mini-t"
        ><a href="product.html?id=${p.id}">${p.name}</a
        ><small>${p.stock ? `${p.stock} left` : "Sold out"} · sells about ${week} a week</small></span
      >
      <button type="button" class="btn btn-soft-accent btn-sm" data-reorder="${p.id}" data-qty="${qty}">
        ${icon("truck")}Reorder ${qty}
      </button>
    </li>`;
    })}`
  );
  $2("#pdLow").addEventListener("click", (e) => {
    const b = e.target.closest("[data-reorder]");
    if (!b) return;
    const p = PRODUCTS.find((x) => x.id === b.dataset.reorder);
    const label = [...b.childNodes].map((n) => n.cloneNode(true));
    b.disabled = true;
    b.textContent = "Ordered";
    toast(`Purchase order for ${b.dataset.qty} \xD7 ${p.name} drafted for ${p.vendor}`, {
      undo: () => {
        b.disabled = false;
        b.replaceChildren(...label);
      }
    });
  });
  var byCat = CATS.map((c) => [c, PRODUCTS.filter((p) => p.cat === c).reduce((s, p) => s + p.sold, 0)]).sort((a, b) => b[1] - a[1]);
  var top = byCat.slice(0, 5);
  var rest = byCat.slice(5).reduce((s, [, v]) => s + v, 0);
  V.donut($2("#pdMix"), {
    label: "Units sold by category",
    legend: $2("#pdMixL"),
    center: { value: fmt(byCat.reduce((s, [, v]) => s + v, 0)), label: "units" },
    items: [...top.map(([name, value], i) => ({ name, value, color: `--ch-${i + 1}` })), { name: "Other", value: rest, color: "--ch-6" }]
  });
  var COLS = [
    ["Winter warmers", (p) => ["Wool throw", "Wool beanie", "Cedar candle", "Cotton robe", "Linen bed sheet"].includes(p.name), "Live"],
    ["Kitchen gifts", (p) => p.cat === "Kitchen", "Live"],
    ["Under $30", (p) => p.price < 30, "Automatic"],
    ["Spring garden", (p) => p.cat === "Garden", "Scheduled for Mar 1"]
  ];
  function drawCols() {
    render(
      $2("#pdCols"),
      html2`${COLS.map(([name, test, note], i) => {
        const items = PRODUCTS.filter(test);
        return html2`<li>
        <span class="pd-stack">${items.slice(0, 3).map((p) => art(p, "art-sm"))}</span>
        <span class="mini-t"><b>${name}</b><small>${plural(items.length, "product")} · ${note}</small></span>
        <button type="button" class="btn btn-light btn-icon btn-sm" data-col-open="${i}" aria-label="Open ${name}">
          ${icon("chevron-right")}
        </button>
      </li>`;
      })}`
    );
  }
  drawCols();
  var COL_TAGS = [...new Set(PRODUCTS.flatMap((p) => p.tags))].sort();
  var RULES = {
    cat: { values: CATS, test: (v) => (p) => p.cat === v, note: (v) => `Category: ${v}` },
    under: { values: ["20", "30", "50", "100"], test: (v) => (p) => p.price < Number(v), note: (v) => `Under $${v}` },
    tag: { values: COL_TAGS, test: (v) => (p) => p.tags.includes(v), note: (v) => `Tagged ${v}` },
    sale: { values: [], test: () => (p) => Boolean(p.compare), note: () => "On sale" }
  };
  function colRule() {
    const rule = RULES[$2("#pdColRule").value];
    const v = $2("#pdColVal").value;
    return { test: rule.test(v), note: rule.note(v) };
  }
  function colValues() {
    const rule = RULES[$2("#pdColRule").value];
    $2("#pdColValWrap").hidden = !rule.values.length;
    render(
      $2("#pdColVal"),
      html2`${rule.values.map((v) => html2`<option value="${v}">${$2("#pdColRule").value === "under" ? `$${v}` : v}</option>`)}`
    );
    colCount();
  }
  function colCount() {
    const n = PRODUCTS.filter(colRule().test).length;
    $2("#pdColN").textContent = n ? `${plural(n, "product")} match, and new ones join by themselves.` : "No products match yet. New ones join by themselves.";
  }
  $2("#pdColRule").addEventListener("change", colValues);
  $2("#pdColVal").addEventListener("change", colCount);
  $2("#pdColNew").addEventListener("show.bs.modal", () => {
    $2("#pdColForm").reset();
    $2("#pdColName").classList.remove("is-invalid");
    colValues();
  });
  $2("#pdColNew").addEventListener("shown.bs.modal", () => $2("#pdColName").focus());
  $2("#pdColForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = $2("#pdColName").value.trim();
    $2("#pdColName").classList.toggle("is-invalid", !name);
    $2("#pdColName").setAttribute("aria-invalid", String(!name));
    if (!name) {
      $2("#pdColName").focus();
      return;
    }
    const { test, note } = colRule();
    const when = $2("#pdColWhen").value;
    COLS.unshift([name, test, `${note} \xB7 ${when}`]);
    drawCols();
    window.bootstrap.Modal.getOrCreateInstance($2("#pdColNew")).hide();
    toast(`${name} made`, {
      undo: () => {
        COLS.shift();
        drawCols();
      }
    });
  });
  var colOpen = -1;
  $2("#pdCols").addEventListener("click", (e) => {
    const b = e.target.closest("[data-col-open]");
    if (!b) return;
    colOpen = Number(b.dataset.colOpen);
    const [name, test, note] = COLS[colOpen];
    const items = PRODUCTS.filter(test);
    render($2("#pdColViewH"), `${name} \xB7 ${plural(items.length, "product")}`);
    render(
      $2("#pdColList"),
      items.length ? html2`${items.map(
        (p) => html2`<li>
              ${art(p, "art-sm")}<a href="product.html?id=${p.id}"><b>${p.name}</b><small>${p.cat} · ${note}</small></a
              ><b class="tn">${money(p.price)}</b>
            </li>`
      )}` : html2`<li class="pd-col-none">No products in it yet.</li>`
    );
    window.bootstrap.Modal.getOrCreateInstance($2("#pdColView")).show();
  });
  $2("#pdColDel").addEventListener("click", () => {
    const [gone] = COLS.splice(colOpen, 1);
    const at = colOpen;
    drawCols();
    window.bootstrap.Modal.getOrCreateInstance($2("#pdColView")).hide();
    toast(`${gone[0]} deleted`, {
      undo: () => {
        COLS.splice(at, 0, gone);
        drawCols();
      }
    });
  });
  $2("#pdTemplate").addEventListener("click", () => {
    download(
      "northwind-products-template.csv",
      'name,sku,category,vendor,price,compare_at_price,cost,stock,status,tags\nWool throw,NW-1170,Home,Kiln House,89.50,,41.00,24,Active,"winter, gift"\n'
    );
    toast("northwind-products-template.csv saved");
  });
  $2("#pdPriceList").addEventListener("click", () => {
    const rows = PRODUCTS.filter((p) => p.status !== "Archived").sort((a, b) => a.cat.localeCompare(b.cat) || a.name.localeCompare(b.name));
    download(
      "northwind-price-list.csv",
      csv(rows, [
        ["Product", (p) => p.name],
        ["SKU", (p) => p.sku],
        ["Category", (p) => p.cat],
        ["Price", (p) => p.price.toFixed(2)],
        ["Was", (p) => p.compare ? p.compare.toFixed(2) : ""],
        ["In stock", (p) => p.stock]
      ])
    );
    toast(`Price list with ${plural(rows.length, "product")} saved`);
  });
  $2("#pdImportForm").addEventListener("submit", (e) => {
    e.preventDefault();
    window.bootstrap.Modal.getOrCreateInstance($2("#pdImport")).hide();
    toast($2("#pdFiles li") ? "Nothing was imported: this is a sample page" : "Choose a CSV file first. Nothing was imported.");
  });
  $2("#pdStatus").value = "";
  paint();
  initTips($2(".view-sw"));
})();
