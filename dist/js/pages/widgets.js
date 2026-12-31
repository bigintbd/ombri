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
  var ORDERS = Array.from({ length: 96 }, (_, n2) => {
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
      id: String(4931 - n2),
      no: `#${4931 - n2}`,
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
  ORDERS.forEach((o, n2) => {
    o.id = String(4931 - n2);
    o.no = `#${o.id}`;
    o.i = n2;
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
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
  var time = (d) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  var art = (p, size = "", t = p.colours?.[0]?.[2] || tone(p.i)) => html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p))}</span>`;
  var avatar = (c, size = "") => html`<span class="av ${size} ${tone(c.i)}" data-shape="${["clover", "flower", "cookie"][c.i % 3]}" aria-hidden="true"
    >${initials(c.name)}</span
  >`;
  var PAY_TONE = { Paid: "positive", Pending: "caution", Refunded: "neutral", "Partly refunded": "note" };
  var pill = (t, text) => html`<span class="badge badge-dot rounded-pill badge-soft-${t}">${text}</span>`;
  var payTag = (s) => pill(PAY_TONE[s], s);

  // src/js/pages/widgets.js
  var { dom: dom2, toast, stats, viz: V, data: D2 } = window.Ombri;
  var { $, $$, html: html2, render, icon, tone: tone2, fmt, raw: raw2 } = dom2;
  var n = 0;
  var card = (title, note, body, { cls = "", corner = "" } = {}) => {
    n += 1;
    const id = `wg${n}`;
    return html2`<article class="card wg ${cls}" aria-labelledby="${id}">
    <div class="c-h">
      <div>
        <h3 id="${id}">${title}</h3>
        ${note ? html2`<p>${note}</p>` : ""}
      </div>
      ${corner}
    </div>
    ${body}
  </article>`;
  };
  var more = (what) => html2`<button type="button" class="ib wg-more" aria-label="More for ${what}" data-toast="${what}: menu actions go here">
    ${icon("ellipsis")}
  </button>`;
  var bar = (pct, cls = "") => html2`<span
    class="wg-bar ${cls}"
    role="progressbar"
    aria-valuenow="${Math.round(pct)}"
    aria-valuemin="0"
    aria-valuemax="100"
    aria-label="${Math.round(pct)}%"
    ><span data-var-w="${Math.min(100, pct)}%"></span
  ></span>`;
  var r2 = D2.rng(62);
  var sp = (seed, base = 100, trend = 1) => D2.series(14, { seed, base, trend, noise: base * 0.12, round: base >= 50 });
  var NUMBERS = [
    { label: "Revenue today", value: "$8,412", change: "+12.4%", icon: "wallet", spark: sp(1, 800, 12) },
    { label: "Orders", value: "186", change: "+6.1%", icon: "shopping-bag", spark: sp(2, 160, 2), sparkType: "bar" },
    { label: "New customers", value: "42", change: "+18%", icon: "users", spark: sp(3, 30, 0.8) },
    { label: "Average order", value: "$65.64", change: "\u22121.4%", trend: "down", good: false, icon: "receipt", spark: sp(4, 66, -0.2) },
    { label: "Visitors", value: "12.8k", change: "+9.2%", icon: "eye", spark: sp(5, 900, 18), sparkType: "line" },
    { label: "Refund rate", value: "1.9%", change: "\u22120.4 pt", trend: "down", good: true, icon: "rotate-ccw", spark: sp(6, 3, -0.06) },
    { label: "Review score", value: "4.7", change: "+0.1", icon: "star", spark: sp(7, 4.5, 0.01), sparkType: "line" },
    { label: "On-time delivery", value: "96.4%", change: "+1.2 pt", icon: "truck", spark: sp(8, 94, 0.15) },
    { label: "Conversion", value: "3.82%", change: "+0.4 pt", icon: "mouse-pointer-click", spark: sp(9, 3.4, 0.03), sparkType: "line" },
    { label: "Returning buyers", value: "38%", change: "No change", trend: "flat", icon: "repeat", spark: sp(10, 38, 0) },
    {
      label: "Items in stock",
      value: "4,127",
      change: "\u2212212",
      trend: "down",
      good: false,
      icon: "package",
      spark: sp(11, 4300, -14),
      sparkType: "bar"
    },
    { label: "Reply time", value: "1 h 12 m", change: "\u221218 m", trend: "down", good: true, icon: "timer", spark: sp(12, 90, -1.5) }
  ];
  render(
    $("#wgNum"),
    html2`${NUMBERS.map(() => {
      n += 1;
      return html2`<article class="card wg wg-stat" aria-label="Stat card ${n}"></article>`;
    })}`
  );
  $$("#wgNum .wg-stat").forEach((host, i) => {
    stats(host, [{ ...NUMBERS[i], note: i % 3 === 0 ? "Compared with yesterday" : "" }]);
    host.setAttribute("aria-label", NUMBERS[i].label);
  });
  var goalEl = $("#wgGoal");
  render(
    goalEl,
    html2`
    ${card(
      "December sales goal",
      "$186,400 of $240,000",
      html2`<p class="wg-big tn">78<small>%</small></p>
        ${bar(78)}
        <p class="wg-foot"><span>11 days left</span><span class="tn">$4,870 a day to go</span></p>`,
      { corner: more("December sales goal") }
    )}
    ${card(
      "Storage",
      "38.2 GB of 50 GB used",
      html2`<div class="wg-ringrow">
        <span class="wg-ring" role="img" aria-label="76% used" data-var-p="76"><b class="tn">76%</b></span>
        <ul class="wg-keys">
          <li><i class="k1"></i>Pictures<b class="tn">24.1 GB</b></li>
          <li><i class="k2"></i>Files<b class="tn">9.6 GB</b></li>
          <li><i class="k3"></i>Backups<b class="tn">4.5 GB</b></li>
        </ul>
      </div>`
    )}
    ${card(
      "Finish your profile",
      "3 of 5 done",
      html2`<ul class="wg-check">
        <li class="is-done">${icon("check")}Add a photo</li>
        <li class="is-done">${icon("check")}Verify your email</li>
        <li class="is-done">${icon("check")}Turn on two-step sign-in</li>
        <li>${icon("check")}<a href="settings.html">Add a phone number</a></li>
        <li>${icon("check")}<a href="settings.html">Set your time zone</a></li>
      </ul>`
    )}
    ${card("Quarter target", "Net revenue against plan", html2`<div class="chart wg-ch" id="wgGauge"></div>`)}
    ${card("Team targets", "Calls, demos and deals this week", html2`<div class="chart wg-ch" id="wgRings"></div>`)}
    ${card(
      "Course progress",
      "Shop basics \xB7 6 lessons",
      html2`<div class="wg-steps" role="list">
          ${["Set up", "Products", "Payments", "Shipping", "Taxes", "Launch"].map(
        (s, i) => html2`<span role="listitem" class="wg-step${i < 4 ? " is-done" : i === 4 ? " is-now" : ""}"
                ><span class="visually-hidden">${i < 4 ? "Done: " : i === 4 ? "Now: " : "Next: "}</span>${s}</span
              >`
      )}
        </div>
        <p class="wg-foot"><span>Lesson 5 of 6</span><a href="faq.html">Carry on</a></p>`,
      { corner: html2`<span class="wg-ic tone-3" data-shape="flower" aria-hidden="true">${icon("graduation-cap")}</span>` }
    )}
    ${card(
      "Orders shipped on time",
      "Past 30 days",
      html2`<p class="wg-big tn">96.4<small>%</small></p>
        <div class="wg-split">
          <span><b class="tn">1,284</b><small>On time</small></span>
          <span><b class="tn">48</b><small>Late</small></span>
          <span><b class="tn">3</b><small>Lost</small></span>
        </div>
        ${bar(96.4, "is-ok")}`
    )}
    ${card(
      "Plan renews",
      "Team plan \xB7 $49 a month",
      html2`<div class="wg-count" role="timer" aria-label="Renews in 12 days">
          ${[
        ["12", "days"],
        ["04", "hours"],
        ["37", "minutes"]
      ].map(([v, u]) => html2`<span><b class="tn">${v}</b><small>${u}</small></span>`)}
        </div>
        <p class="wg-foot"><span>Jan 1, 2027</span><a href="pricing.html">Change plan</a></p>`,
      { corner: html2`<span class="wg-ic tone-2" data-shape="cookie" aria-hidden="true">${icon("calendar-clock")}</span>` }
    )}
  `
  );
  V.gauge($("#wgGauge"), {
    value: 72,
    min: 0,
    max: 100,
    unit: "%",
    label: "Quarter target, 72% reached",
    caption: "$302k of $420k",
    bands: [
      { to: 50, color: "--bad" },
      { to: 80, color: "--warn" },
      { to: 100, color: "--ok" }
    ]
  });
  V.radialBars($("#wgRings"), {
    label: "Team targets",
    center: { value: "81%", label: "average" },
    items: [
      { name: "Calls", value: 92, color: "--ch-1" },
      { name: "Demos", value: 76, color: "--ch-2" },
      { name: "Deals", value: 64, color: "--ch-3" }
    ]
  });
  var DAYS14 = D2.days(14).map((d) => D2.label(d));
  render(
    $("#wgChart"),
    html2`
    ${card("Revenue", "Past 14 days", html2`<div class="chart wg-ch" id="wgArea"></div>`, { corner: html2`<b class="wg-corner tn">$96.2k</b>` })}
    ${card("Orders by day", "This week against last", html2`<div class="chart wg-ch" id="wgBars"></div>`)}
    ${card(
      "Traffic sources",
      "Visits this month",
      html2`<div class="wg-dn">
        <div class="chart wg-ch" id="wgDonut"></div>
        <ul class="rl wg-lgd" id="wgDonutL"></ul>
      </div>`
    )}
    ${card("Devices", "Share of orders", html2`<div class="chart wg-ch" id="wgPie"></div>`)}
    ${card("Checkout funnel", "Visitors to paid orders", html2`<div class="chart wg-ch wg-ch-tall" id="wgFunnel"></div>`)}
    ${card("Busiest hours", "Orders by weekday and hour", html2`<div class="chart wg-ch" id="wgHeat"></div>`)}
    ${card("Channel strengths", "Scored out of 100", html2`<div class="chart wg-ch wg-ch-tall" id="wgRadar"></div>`)}
    ${card("Top collections", "Revenue this month", html2`<div class="chart wg-ch wg-ch-tall" id="wgHbar"></div>`)}
    ${card("Price and rating", "Each dot is a product", html2`<div class="chart wg-ch wg-ch-tall" id="wgScatter"></div>`)}
    ${card("Visitors by country", "Past 7 days", html2`<div class="chart wg-ch wg-ch-map" id="wgMap"></div>`, { cls: "wg-wide" })}
  `
  );
  V.xy($("#wgArea"), {
    labels: DAYS14,
    series: [{ name: "Revenue", values: sp(21, 6800, 60), type: "area", color: "--ch-1" }],
    money: true,
    label: "Revenue, past 14 days"
  });
  V.xy($("#wgBars"), {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    series: [
      { name: "This week", values: [142, 168, 151, 189, 204, 236, 178], type: "bar", color: "--ch-1" },
      { name: "Last week", values: [131, 149, 160, 171, 182, 210, 169], type: "line", dashed: true, color: "--ch-3" }
    ],
    label: "Orders by day"
  });
  V.donut($("#wgDonut"), {
    label: "Traffic sources",
    legend: $("#wgDonutL"),
    center: { value: "48.2k", label: "visits" },
    items: [
      { name: "Search", value: 18400, color: "--ch-1" },
      { name: "Direct", value: 12100, color: "--ch-2" },
      { name: "Social", value: 9800, color: "--ch-3" },
      { name: "Email", value: 7900, color: "--ch-4" }
    ]
  });
  V.donut($("#wgPie"), {
    pie: true,
    label: "Orders by device",
    unit: "%",
    items: [
      { name: "Phone", value: 61, color: "--ch-1" },
      { name: "Computer", value: 31, color: "--ch-2" },
      { name: "Tablet", value: 8, color: "--ch-3" }
    ]
  });
  V.funnel($("#wgFunnel"), {
    label: "Checkout funnel",
    steps: [
      { name: "Visited", value: 48200 },
      { name: "Viewed a product", value: 21900 },
      { name: "Added to bag", value: 6400 },
      { name: "Checked out", value: 2410 },
      { name: "Paid", value: 1842 }
    ]
  });
  V.heatmap($("#wgHeat"), {
    label: "Orders by weekday and hour",
    rows: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    cols: Array.from({ length: 12 }, (_, i) => `${8 + i}`),
    values: Array.from(
      { length: 7 },
      (_, d) => Array.from({ length: 12 }, (_2, h) => Math.round(8 + Math.sin(h / 11 * Math.PI) * 22 + (d > 4 ? 10 : 0) + r2() * 8))
    ),
    colEvery: 3
  });
  V.radar($("#wgRadar"), {
    label: "Channel strengths",
    max: 100,
    axes: ["Reach", "Conversion", "Order size", "Loyalty", "Cost"],
    series: [
      { name: "Online store", values: [82, 74, 68, 77, 61], color: "--ch-1" },
      { name: "Marketplace", values: [94, 58, 52, 40, 72], color: "--ch-2" }
    ]
  });
  var byCat = {};
  PRODUCTS.forEach((p) => byCat[p.cat] = (byCat[p.cat] || 0) + p.revenue);
  var cats = Object.entries(byCat).sort((a, b) => b[1] - a[1]).slice(0, 6);
  V.hbar($("#wgHbar"), {
    labels: cats.map((c) => c[0]),
    series: [{ name: "Revenue", values: cats.map((c) => Math.round(c[1] / 10)), color: "--ch-1" }],
    money: true,
    label: "Revenue by collection"
  });
  V.scatter($("#wgScatter"), {
    label: "Price against rating",
    x: { label: "Price", money: true },
    y: { label: "Rating" },
    series: [{ name: "Products", color: "--ch-2", points: PRODUCTS.map((p) => ({ x: p.price, y: p.rating, label: p.name })) }]
  });
  V.worldmap($("#wgMap"), {
    label: "Visitors by country",
    items: [
      { code: "GB", value: 4210 },
      { code: "US", value: 3380 },
      { code: "DE", value: 1620 },
      { code: "FR", value: 1240 },
      { code: "NL", value: 980 },
      { code: "ES", value: 760 },
      { code: "JP", value: 540 },
      { code: "AU", value: 410 }
    ]
  });
  var top = PRODUCTS.slice().sort((a, b) => b.revenue - a.revenue).slice(0, 5);
  var recent = ORDERS.slice(0, 5);
  var best = CUSTOMERS.slice().sort((a, b) => b.spent - a.spent).slice(0, 5);
  var TODO = [
    ["Reply to Leo about the replacement", true],
    ["Approve the January newsletter", false],
    ["Restock Herb seed kit", false],
    ["Check the DPD late deliveries", false],
    ["Send Loom Works their invoice", true]
  ];
  render(
    $("#wgList"),
    html2`
    ${card(
      "Best sellers",
      "By revenue this month",
      html2`<ol class="wg-rows">
        ${top.map(
        (p, i) => html2`<li>
              <span class="wg-rank tn">${i + 1}</span>${art(p, "art-sm")}
              <span class="wg-rt"><a href="product.html?id=${p.id}">${p.name}</a><small>${fmt(p.sold)} sold</small></span>
              <b class="tn">${money(p.revenue, 0)}</b>
            </li>`
      )}
      </ol>`,
      { corner: more("Best sellers") }
    )}
    ${card(
      "Latest orders",
      "Updated a minute ago",
      html2`<ul class="wg-rows">
        ${recent.map(
        (o) => html2`<li>
              ${avatar(o.who)}
              <span class="wg-rt"
                ><a href="order.html?id=${o.id}">${o.no} · ${o.who.name}</a><small>${when(o.date)} · ${time(o.date)}</small></span
              >
              <span class="wg-re"><b class="tn">${money(o.total)}</b>${payTag(o.pay)}</span>
            </li>`
      )}
      </ul>`,
      { cls: "wg-w2", corner: html2`<a class="wg-link" href="orders.html">All orders</a>` }
    )}
    ${card(
      "Top customers",
      "By money spent",
      html2`<ul class="wg-rows">
        ${best.map(
        (c) => html2`<li>
              ${avatar(c)}
              <span class="wg-rt"><a href="customer.html?id=${c.id}">${c.name}</a>${bar(c.spent / best[0].spent * 100)}</span>
              <b class="tn">${money(c.spent, 0)}</b>
            </li>`
      )}
      </ul>`
    )}
    ${card(
      "To do",
      html2`<span id="wgTodoN"></span>`,
      html2`<ul class="wg-todo" id="wgTodo">
          ${TODO.map(
        ([t, done], i) => html2`<li>
                <input class="form-check-input" type="checkbox" id="wgT${i}" ${raw2(done ? "checked" : "")} /><label for="wgT${i}"
                  >${t}</label
                >
              </li>`
      )}
        </ul>
        <form class="wg-add" id="wgTodoAdd">
          <label class="visually-hidden" for="wgTodoIn">New task</label>
          <input class="form-control form-control-sm" id="wgTodoIn" placeholder="Add a task" autocomplete="off" />
          <button class="btn btn-sm btn-soft-accent" type="submit" aria-label="Add task">${icon("plus")}</button>
        </form>`
    )}
    ${card(
      "Team online",
      "4 of 7 working now",
      html2`<ul class="wg-rows">
        ${[
        ["Maya Reyes", "Sales lead", "on"],
        ["Leo Kim", "Support", "on"],
        ["Sara Patel", "Finance", "away"],
        ["Ben Adeyemi", "Support", "on"],
        ["Hana Novak", "Warehouse", "off"]
      ].map(
        ([name, role, st], i) => html2`<li>
              <span class="wg-av">${avatar({ name, i: i + 3 })}<i class="wg-st is-${st}" aria-hidden="true"></i></span>
              <span class="wg-rt"><b>${name}</b><small>${role}</small></span>
              <span class="wg-stt">${st === "on" ? "Online" : st === "away" ? "Away" : "Offline"}</span>
            </li>`
      )}
      </ul>`
    )}
    ${card(
      "Coming up",
      "Your next 4 events",
      html2`<ul class="wg-rows wg-cal">
        ${[
        ["Dec", "21", "Supplier call with Loom Works", "10:00 \xB7 30 min"],
        ["Dec", "22", "Photo shoot for spring", "13:30 \xB7 Studio 2"],
        ["Dec", "23", "Warehouse stock count", "All day"],
        ["Jan", "02", "Quarterly review", "09:00 \xB7 Board room"]
      ].map(
        ([m, d, t, s]) => html2`<li>
              <span class="wg-date"><small>${m}</small><b class="tn">${d}</b></span>
              <span class="wg-rt"><b>${t}</b><small>${s}</small></span>
            </li>`
      )}
      </ul>`,
      { corner: html2`<a class="wg-link" href="calendar.html">Calendar</a>` }
    )}
    ${card(
      "Recent files",
      "Shared with the team",
      html2`<ul class="wg-rows">
        ${[
        ["file-text", "Spring catalogue.pdf", "4.2 MB \xB7 Maya", 1],
        ["image", "Linen tote, sand.jpg", "1.8 MB \xB7 Leo", 2],
        ["file-spreadsheet", "December stock.xlsx", "96 KB \xB7 Sara", 3],
        ["file-text", "Returns policy.docx", "42 KB \xB7 Alex", 4]
      ].map(
        ([ic, name, meta, t]) => html2`<li>
              <span class="wg-ic ${tone2(t)}" data-shape="soft" aria-hidden="true">${icon(ic)}</span>
              <span class="wg-rt"><a href="file-manager.html">${name}</a><small>${meta}</small></span>
              <button type="button" class="ib" aria-label="Download ${name}" data-toast="Downloads are a sample">
                ${icon("download")}
              </button>
            </li>`
      )}
      </ul>`
    )}
    ${card(
      "Messages",
      "3 unread",
      html2`<ul class="wg-rows wg-msgs">
        ${[
        ["Priya Nair", "Can I change the colour on my order?", "2 min", true],
        ["Tom Okafor", "The lamp arrived, it\u2019s lovely, thank you!", "1 h", true],
        ["Mia Reyes", "Do you ship to Iceland?", "3 h", true],
        ["Kenji Sato", "Thanks, that fixed it.", "Yesterday", false]
      ].map(
        ([who, text, ago, unread], i) => html2`<li class="${unread ? "is-unread" : ""}">
              ${avatar({ name: who, i })}
              <span class="wg-rt"><a href="chat.html">${who}</a><small>${text}</small></span>
              <small class="wg-ago">${ago}</small>
            </li>`
      )}
      </ul>`,
      { cls: "wg-w2", corner: html2`<a class="wg-link" href="chat.html">Open chat</a>` }
    )}
    ${card(
      "Top countries",
      "Orders this month",
      html2`<ul class="wg-rows">
        ${[
        ["GB", "United Kingdom", 412],
        ["US", "United States", 288],
        ["DE", "Germany", 151],
        ["FR", "France", 97],
        ["NL", "Netherlands", 64]
      ].map(
        ([code, name, v]) => html2`<li>
              <span class="wg-cc">${code}</span>
              <span class="wg-rt"><b>${name}</b>${bar(v / 412 * 100)}</span>
              <b class="tn">${v}</b>
            </li>`
      )}
      </ul>`
    )}
    ${card(
      "Activity",
      "Today",
      html2`<ul class="tl wg-tl">
        <li>
          <span class="tl-t">15:02</span><span class="tl-d" aria-hidden="true"></span
          ><span><b>Order #4931 paid</b><small>Priya Nair · $248.00</small></span>
        </li>
        <li>
          <span class="tl-t">13:40</span><span class="tl-d" aria-hidden="true"></span
          ><span><b>6 orders shipped</b><small>Leo Kim · DPD</small></span>
        </li>
        <li>
          <span class="tl-t">11:12</span><span class="tl-d" aria-hidden="true"></span
          ><span><b>Price changed</b><small>Linen tote · $38 to $34</small></span>
        </li>
        <li class="next">
          <span class="tl-t">17:00</span><span class="tl-d" aria-hidden="true"></span
          ><span><b>Courier collection</b><small>Expected</small></span>
        </li>
      </ul>`
    )}
  `
  );
  var todoN = () => {
    const all = $$("#wgTodo input");
    render($("#wgTodoN"), `${all.filter((x) => x.checked).length} of ${all.length} done`);
  };
  $("#wgTodo").addEventListener("change", todoN);
  $("#wgTodoAdd").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#wgTodoIn");
    const text = input.value.trim();
    if (!text) return input.focus();
    const i = $$("#wgTodo li").length;
    $("#wgTodo").append(html2`<li><input class="form-check-input" type="checkbox" id="wgT${i}" /><label for="wgT${i}">${text}</label></li>`);
    input.value = "";
    todoN();
    return void 0;
  });
  todoN();
  var FOLLOWERS = 1284;
  render(
    $("#wgPpl"),
    html2`
    ${card(
      "Profile",
      "",
      html2`<div class="wg-prof">
        <span class="wg-cover" aria-hidden="true"></span>
        <span class="wg-face" aria-hidden="true">${raw2(window.Ombri.faces.face("Alex Morgan"))}</span>
        <b class="wg-name">Alex Morgan</b><small>Owner · Northwind</small>
        <div class="wg-split">
          <span><b class="tn">96</b><small>Orders</small></span>
          <span><b class="tn" id="wgFolN">${fmt(FOLLOWERS)}</b><small>Followers</small></span>
          <span><b class="tn">4.9</b><small>Rating</small></span>
        </div>
        <button type="button" class="btn btn-accent btn-sm" id="wgFollow" aria-pressed="false">
          ${icon("user-plus")}<span>Follow</span>
        </button>
      </div>`,
      { cls: "wg-prof-card" }
    )}
    ${card(
      "Contact",
      "Account manager",
      html2`<div class="wg-contact">
          ${avatar({ name: "Sara Patel", i: 2 }, "av-lg")}
          <span class="wg-rt"><b>Sara Patel</b><small>Finance · Leeds</small></span>
        </div>
        <ul class="wg-kv">
          <li>${icon("mail")}<a href="mailto:sara@northwind.example">sara@northwind.example</a></li>
          <li>${icon("phone")}<a href="tel:+447700900123">+44 7700 900123</a></li>
          <li>${icon("map-pin")}<span>12 Mill Lane, Leeds</span></li>
        </ul>`
    )}
    ${card(
      "Your team",
      "7 people \xB7 2 invites waiting",
      html2`<div class="avs wg-avs">
          ${["Maya Reyes", "Leo Kim", "Sara Patel", "Ben Adeyemi", "Hana Novak"].map((name, i) => avatar({ name, i }))}<span
            class="av wg-plus"
            >+2</span
          >
        </div>
        <div class="wg-split">
          <span><b class="tn">3</b><small>Admins</small></span>
          <span><b class="tn">4</b><small>Staff</small></span>
          <span><b class="tn">2</b><small>Invited</small></span>
        </div>
        <a class="btn btn-sm btn-soft-accent" href="roles.html">${icon("user-plus")}Invite people</a>`
    )}
    ${card(
      "What customers say",
      "",
      html2`<figure class="wg-quote">
        <span class="wg-qi" aria-hidden="true">${icon("quote")}</span>
        <blockquote>The throw is even softer than it looks. Packed beautifully, and it came in two days.</blockquote>
        <figcaption>
          ${avatar({ name: "Hana Novak", i: 4 })}<span class="wg-rt"><b>Hana Novak</b><small>Bought the Wool throw</small></span>
        </figcaption>
      </figure>`
    )}
    ${card(
      "Celebrations",
      "This week",
      html2`<ul class="wg-rows">
        <li>
          <span class="wg-ic tone-4" data-shape="flower" aria-hidden="true">${icon("cake")}</span
          ><span class="wg-rt"><b>Leo Kim’s birthday</b><small>Tomorrow</small></span
          ><button type="button" class="btn btn-sm btn-light" data-toast="Card sent to Leo (sample)">Send a card</button>
        </li>
        <li>
          <span class="wg-ic tone-1" data-shape="cookie" aria-hidden="true">${icon("gift")}</span
          ><span class="wg-rt"><b>Maya’s 3 years at Northwind</b><small>Friday</small></span
          ><button type="button" class="btn btn-sm btn-light" data-toast="Note sent to Maya (sample)">Say thanks</button>
        </li>
      </ul>`
    )}
    ${card(
      "Invite a friend",
      "Give $20, get $20",
      html2`<p class="wg-txt">When a friend opens a store with your link, you both get $20 off your next bill.</p>
        <div class="wg-copy">
          <code id="wgRef">ombri.app/r/alex-7f3a</code>
          <button type="button" class="btn btn-sm btn-accent" data-copy="wgRef">Copy link</button>
        </div>`,
      { cls: "wg-tinted" }
    )}
  `
  );
  var follow = $("#wgFollow");
  follow.addEventListener("click", () => {
    const on = follow.getAttribute("aria-pressed") !== "true";
    follow.setAttribute("aria-pressed", String(on));
    follow.classList.toggle("btn-accent", !on);
    follow.classList.toggle("btn-outline-neutral", on);
    render($("span", follow), on ? "Following" : "Follow");
    render($("#wgFolN"), fmt(FOLLOWERS + (on ? 1 : 0)));
  });
  var RATES = { USD: 1, EUR: 0.92, GBP: 0.79, JPY: 151.4, BDT: 117.5 };
  render(
    $("#wgMoneyGrid"),
    html2`
    ${card(
      "Balance",
      "Available to pay out",
      html2`<p class="wg-big tn">$12,408<small>.62</small></p>
        <div class="wg-bank" aria-label="Business card ending 4242" role="img">
          <span class="wg-chip" aria-hidden="true"></span>
          <span class="wg-num tn">•••• 4242</span>
          <span class="wg-cn">Northwind Ltd</span><span class="wg-exp tn">09/29</span>
        </div>`,
      { corner: more("Balance") }
    )}
    ${card(
      "Transactions",
      "Latest 4",
      html2`<ul class="wg-rows">
        ${[
        ["in", "Payout from card sales", "Dec 19", 4812.4],
        ["out", "DPD shipping", "Dec 18", -642.1],
        ["out", "Loom Works \xB7 stock", "Dec 17", -2140],
        ["in", "Marketplace sales", "Dec 16", 1268.3]
      ].map(
        ([dir, t, d, v]) => html2`<li>
              <span class="wg-io is-${dir}" aria-hidden="true">${icon(dir === "in" ? "arrow-down-left" : "arrow-up-right")}</span>
              <span class="wg-rt"><b>${t}</b><small>${d}</small></span>
              <b class="tn wg-amt is-${dir}">${v > 0 ? "+" : ""}${money(v)}</b>
            </li>`
      )}
      </ul>`
    )}
    ${card(
      "Monthly budget",
      "$7,820 of $10,000 spent",
      html2`<ul class="wg-budget">
        ${[
        ["Stock", 4200, 5e3],
        ["Shipping", 1680, 2e3],
        ["Ads", 1340, 1500],
        ["Software", 600, 1500]
      ].map(
        ([k, v, max]) => html2`<li>
              <span class="wg-bl"><b>${k}</b><small class="tn">${money(v, 0)} of ${money(max, 0)}</small></span>
              ${bar(v / max * 100, v / max > 0.85 ? "is-warn" : "")}
            </li>`
      )}
      </ul>`
    )}
    ${card(
      "Invoice due",
      "INV-2041 \xB7 Loom Works",
      html2`<p class="wg-big tn">$3,240<small>.00</small></p>
        <p class="wg-due"><span class="badge badge-dot rounded-pill badge-soft-caution">Due in 3 days</span><span>Dec 23</span></p>
        <div class="wg-btns">
          <a class="btn btn-sm btn-accent" href="invoice.html">View invoice</a
          ><button type="button" class="btn btn-sm btn-light" data-toast="Reminder sent to Loom Works (sample)">
            ${icon("send")}Remind
          </button>
        </div>`
    )}
    ${card(
      "Next payouts",
      "To the account ending 0921",
      html2`<ul class="wg-rows">
        ${[
        ["Mon", "Dec 22", 1840.2],
        ["Tue", "Dec 23", 2210.75],
        ["Wed", "Dec 24", 960]
      ].map(
        ([d, date, v]) => html2`<li>
              <span class="wg-date"><small>${d}</small><b class="tn">${date.split(" ")[1]}</b></span>
              <span class="wg-rt"><b>${date}</b><small>Card and wallet sales</small></span>
              <b class="tn">${money(v)}</b>
            </li>`
      )}
      </ul>`,
      { corner: html2`<span class="wg-ic tone-2" data-shape="cookie" aria-hidden="true">${icon("landmark")}</span>` }
    )}
    ${card(
      "Currency",
      "Today\u2019s rates, sample",
      html2`<form class="wg-fx" id="wgFx">
        <label class="form-label" for="wgFxAmt">Amount in US dollars</label>
        <input class="form-control" id="wgFxAmt" type="number" min="0" step="0.01" value="100" inputmode="decimal" />
        <label class="form-label" for="wgFxTo">Into</label>
        <select class="form-select" id="wgFxTo">
          ${Object.keys(RATES).filter((c) => c !== "USD").map((c) => html2`<option value="${c}">${c}</option>`)}
        </select>
        <output class="wg-fx-out tn" id="wgFxOut" for="wgFxAmt wgFxTo" aria-live="polite"></output>
      </form>`
    )}
    ${card(
      "Your plan",
      "",
      html2`<p class="wg-plan"><b>Team</b><span class="badge rounded-pill badge-soft-accent">Monthly</span></p>
        <p class="wg-big tn">$49<small> a month</small></p>
        <ul class="wg-check wg-check-sm">
          <li class="is-done">${icon("check")}Up to 10 people</li>
          <li class="is-done">${icon("check")}Unlimited products</li>
          <li class="is-done">${icon("check")}Saved views and exports</li>
        </ul>
        <a class="btn btn-sm btn-outline-neutral" href="pricing.html">Compare plans</a>`
    )}
    ${card(
      "Savings pot",
      "For the new warehouse shelves",
      html2`<div class="wg-ringrow">
        <span class="wg-ring is-alt" role="img" aria-label="62% saved" data-var-p="62"><b class="tn">62%</b></span>
        <div class="wg-rt">
          <b class="tn">$6,200 saved</b><small>of $10,000</small><small>$500 added each week</small><small>Full by Feb 14</small>
        </div>
      </div>`,
      { corner: html2`<span class="wg-ic tone-4" data-shape="flower" aria-hidden="true">${icon("piggy-bank")}</span>` }
    )}
  `
  );
  var fx = () => {
    const v = Number($("#wgFxAmt").value) || 0;
    const to = $("#wgFxTo").value;
    render($("#wgFxOut"), `${new Intl.NumberFormat("en-US", { style: "currency", currency: to }).format(v * RATES[to])}`);
  };
  $("#wgFx").addEventListener("input", fx);
  $("#wgFx").addEventListener("submit", (e) => e.preventDefault());
  fx();
  render(
    $("#wgAct"),
    html2`
    ${card(
      "Grow with Business",
      "Lower card fees and a second warehouse",
      html2`<p class="wg-txt">Stores your size save about $210 a month on fees with Business.</p>
        <a class="btn btn-sm btn-light" href="pricing.html">${icon("rocket")}See Business</a>`,
      { cls: "wg-hero" }
    )}
    ${card(
      "Announcement",
      "From the Ombri team",
      html2`<p class="wg-txt">Saved views are here: keep a search, filter and sort on any list under a name.</p>
        <div class="wg-btns">
          <a class="btn btn-sm btn-soft-accent" href="tables-data.html">Try it</a
          ><button type="button" class="btn btn-sm btn-link" data-dismiss-card>Dismiss</button>
        </div>`,
      { corner: html2`<span class="wg-ic tone-1" data-shape="cookie" aria-hidden="true">${icon("megaphone")}</span>` }
    )}
    ${card(
      "No discounts yet",
      "",
      html2`<div class="empty wg-empty">
        <span class="empty-pic" data-scene="sprout"></span>
        <b>Start a winter sale</b>
        <p>Make a code customers type at checkout, or a price cut on a collection.</p>
        <button type="button" class="btn btn-sm btn-accent" data-toast="Discounts are a sample page">${icon("plus")}Make a discount</button>
      </div>`
    )}
    ${card(
      "How likely are you to recommend us?",
      "0 is not at all, 10 is very likely",
      html2`<div class="wg-nps" role="radiogroup" aria-label="Score from 0 to 10" id="wgNps">
          ${Array.from({ length: 11 }, (_, i) => html2`<button type="button" role="radio" aria-checked="false" data-v="${i}">${i}</button>`)}
        </div>
        <p class="wg-foot"><span>Not likely</span><span>Very likely</span></p>
        <p class="wg-thanks" id="wgNpsSay" aria-live="polite"></p>`
    )}
    ${card(
      "Get the app",
      "Orders and alerts on your phone",
      html2`<div class="wg-app">
        <span class="wg-phone" aria-hidden="true">${icon("smartphone", "")}</span>
        <div class="wg-btns wg-col">
          <button type="button" class="btn btn-sm btn-neutral" data-toast="App stores are a sample">${icon("download")}iPhone</button>
          <button type="button" class="btn btn-sm btn-neutral" data-toast="App stores are a sample">${icon("download")}Android</button>
        </div>
      </div>`
    )}
    ${card(
      "Planned maintenance",
      "Sunday, Dec 28 \xB7 02:00 to 03:00",
      html2`<p class="wg-txt">Checkout keeps working. The dashboard may be slow for a few minutes.</p>
        <button type="button" class="btn btn-sm btn-light" data-toast="We’ll remind you on Saturday (sample)">
          ${icon("bell")}Remind me
        </button>`,
      { cls: "wg-warn", corner: html2`<span class="wg-ic" data-shape="soft" aria-hidden="true">${icon("wrench")}</span>` }
    )}
    ${card(
      "Rate your last delivery",
      "Order #4910 \xB7 arrived Friday",
      html2`<div class="wg-rate" role="radiogroup" aria-label="Stars" id="wgRate">
          ${[1, 2, 3, 4, 5].map((s) => html2`<button type="button" role="radio" aria-checked="false" aria-label="${s} ${s === 1 ? "star" : "stars"}" data-v="${s}">${icon("star")}</button>`)}
        </div>
        <p class="wg-thanks" id="wgRateSay" aria-live="polite"></p>`
    )}
    ${card(
      "Quick actions",
      "",
      html2`<div class="wg-quick">
        ${[
        ["plus", "New product", "product-edit.html"],
        ["receipt", "New invoice", "invoice-edit.html"],
        ["user-plus", "Add customer", "customer-edit.html"],
        ["send", "Send email", "email.html"],
        ["calendar", "Plan event", "calendar.html"],
        ["sparkles", "Customize", "#"]
      ].map(
        ([ic, t, href], i) => href === "#" ? html2`<button type="button" class="wg-q" data-customizer-open>
                <span class="wg-ic ${tone2(i)}" data-shape="cookie" aria-hidden="true">${icon(ic)}</span>${t}
              </button>` : html2`<a class="wg-q" href="${href}"
                ><span class="wg-ic ${tone2(i)}" data-shape="cookie" aria-hidden="true">${icon(ic)}</span>${t}</a
              >`
      )}
      </div>`
    )}
  `
  );
  var pickOne = (box, say, words) => box.addEventListener("click", (e) => {
    const b = e.target.closest("[data-v]");
    if (!b) return;
    const v = Number(b.dataset.v);
    $$("[data-v]", box).forEach((x) => {
      x.setAttribute("aria-checked", String(x === b));
      x.classList.toggle("is-lit", Number(x.dataset.v) <= v);
    });
    render(say, words(v));
  });
  pickOne(
    $("#wgNps"),
    $("#wgNpsSay"),
    (v) => v >= 9 ? "Thank you! We\u2019re glad you like it." : v >= 7 ? "Thanks. What would make it a 10?" : "Thanks for telling us. We\u2019ll be in touch."
  );
  pickOne($("#wgRate"), $("#wgRateSay"), (v) => `You gave ${v} ${v === 1 ? "star" : "stars"}. Thanks!`);
  $("#wgAct").addEventListener("click", (e) => {
    const b = e.target.closest("[data-dismiss-card]");
    if (!b) return;
    const c = b.closest(".card");
    const next = c.nextElementSibling || c.previousElementSibling;
    c.hidden = true;
    next?.querySelector("a, button")?.focus();
    toast("Announcement dismissed", {
      undo: () => {
        c.hidden = false;
        b.focus();
      }
    });
  });
  render($("#wgSum"), `${$$(".wg").length} ready-made cards to copy into any dashboard`);
  window.Ombri.enhance(document.querySelector("main") || document);
})();
