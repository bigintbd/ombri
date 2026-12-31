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
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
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
  var STATE_TONE = { Active: "positive", Draft: "caution", Archived: "neutral" };
  var pill = (t, text) => html`<span class="badge badge-dot rounded-pill badge-soft-${t}">${text}</span>`;
  var payTag = (s) => pill(PAY_TONE[s], s);
  var shipTag = (s) => pill(SHIP_TONE[s], s);
  var stateTag = (s) => pill(STATE_TONE[s], s);

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/search.js
  var { dom: dom2 } = window.Ombri;
  var { $: $2, $$: $$2, html: html2, render, icon } = dom2;
  var PER_PAGE = 8;
  var KINDS = [
    ["all", "All", ""],
    ["page", "Pages", "file-text"],
    ["order", "Orders", "receipt-text"],
    ["customer", "Customers", "user"],
    ["product", "Products", "package"],
    ["help", "Help", "circle-help"]
  ];
  var PAGES = $$2(".side .nav-scroll a[href]:not([data-soon])").map((a) => ({
    kind: "page",
    title: a.querySelector(".lbl").textContent.trim(),
    text: `Page \xB7 ${a.getAttribute("href")}`,
    href: a.getAttribute("href"),
    date: null
  }));
  var HELP = [
    [
      "How refunds reach the customer",
      "Refunds go back to the card that paid, in 3 to 5 working days. Partial refunds keep the rest of the order open."
    ],
    [
      "Changing a linen product\u2019s care label",
      "Edit the product, open Details, and replace the care text. It shows on the product page and the packing slip."
    ],
    ["Payout schedule and holds", "Payouts leave every weekday. A new store\u2019s first payout is held for 7 days while the account is checked."],
    [
      "Returns within 30 days",
      "Customers can start a return from their order page. You approve it, print the label and refund once it arrives."
    ],
    ["Two-step sign-in for staff", "Turn on two-step sign-in in Settings, Security. Staff are asked for a code from an authenticator app."],
    ["Shipping rates by weight", "Set rates per zone and weight band. Orders over $120 can ship free with the Standard method."]
  ].map(([title, text], i) => ({ kind: "help", title, text, href: "faq.html", date: new Date(2026, 10 - i, 3 + i * 4) }));
  var ALL = [
    ...PAGES,
    ...ORDERS.map((o) => ({
      kind: "order",
      title: `Order ${o.no} \xB7 ${o.who.name}`,
      text: `${o.lines.map((l) => `${l.qty} \xD7 ${l.p.name}`).join(", ")} \xB7 ${money(o.total)} \xB7 ${o.channel}`,
      href: `order.html?id=${o.id}`,
      date: o.date,
      pic: () => html2`<span class="sr-ic tone-2" data-shape="cookie" aria-hidden="true">${icon("receipt-text")}</span>`,
      tags: () => html2`${payTag(o.pay)}${shipTag(o.ship)}`
    })),
    ...CUSTOMERS.map((c) => ({
      kind: "customer",
      title: c.name,
      text: `${c.email} \xB7 ${c.city}, ${c.country} \xB7 ${c.orders} orders \xB7 ${money(c.spent)} spent`,
      href: `customer.html?id=${c.id}`,
      date: c.last || c.since,
      pic: () => avatar(c),
      tags: () => html2`<span class="badge rounded-pill badge-soft-neutral">${c.segment}</span>`
    })),
    ...PRODUCTS.map((p) => ({
      kind: "product",
      title: p.name,
      text: `${p.cat} \xB7 ${p.sku} \xB7 ${money(p.price)} \xB7 ${p.stock ? `${p.stock} in stock` : "Out of stock"} \xB7 ${p.vendor}`,
      href: `product.html?id=${p.id}`,
      date: p.created,
      pic: () => art(p, "art-sm"),
      tags: () => stateTag(p.status)
    })),
    ...HELP
  ];
  ALL.forEach((x) => {
    x.hay = fold(`${x.title} ${x.text}`);
  });
  var form = $2("#srForm");
  var input = $2("#srQ");
  var list = $2("#srList");
  var none = $2("#srNone");
  var pager = $2("#srPager");
  var sum = $2("#srSum");
  var kindsBox = $2("#srKinds");
  var sortSel = $2("#srSort");
  var whenSel = $2("#srWhen");
  var state = { q: param("q") ?? input.value, kind: param("kind") || "all", page: 1 };
  input.value = state.q;
  function terms(q) {
    const out = [];
    const rest = q.replace(/"([^"]+)"/g, (m, phrase) => {
      out.push(fold(phrase.trim()));
      return " ";
    });
    return [...out, ...fold(rest).split(/\s+/)].filter(Boolean);
  }
  function score(x, ts) {
    if (!ts.length) return 1;
    let s = 0;
    const title = fold(x.title);
    for (const t of ts) {
      if (!x.hay.includes(t)) return 0;
      s += title.startsWith(t) ? 30 : title.includes(t) ? 18 : 6;
    }
    return s;
  }
  function marked(text, ts) {
    if (!ts.length) return text;
    const low = fold(text);
    const hits = [];
    for (const t of ts) {
      let at = low.indexOf(t);
      while (at >= 0) {
        hits.push([at, at + t.length]);
        at = low.indexOf(t, at + t.length);
      }
    }
    if (!hits.length) return text;
    hits.sort((a, b) => a[0] - b[0]);
    const parts = [];
    let from = 0;
    for (const [a, b] of hits) {
      if (a < from) continue;
      parts.push(text.slice(from, a), html2`<mark>${text.slice(a, b)}</mark>`);
      from = b;
    }
    parts.push(text.slice(from));
    return html2`${parts}`;
  }
  function found() {
    const ts = terms(state.q);
    const days = whenSel.value === "all" ? Infinity : Number(whenSel.value);
    let rows = ALL.map((x) => ({ x, s: score(x, ts) })).filter(
      ({ x, s }) => s && (days === Infinity || x.date && (TODAY - x.date) / 864e5 <= days)
    );
    if (sortSel.value === "best") rows.sort((a, b) => b.s - a.s || (b.x.date || 0) - (a.x.date || 0));
    else rows.sort((a, b) => ((b.x.date || 0) - (a.x.date || 0)) * (sortSel.value === "new" ? 1 : -1));
    rows = rows.map((r2) => r2.x);
    return { ts, rows };
  }
  function draw() {
    const { ts, rows } = found();
    const count = (k) => k === "all" ? rows.length : rows.filter((x) => x.kind === k).length;
    render(
      kindsBox,
      html2`${KINDS.map(
        ([k, label]) => html2`<input type="radio" name="srKind" id="srK-${k}" value="${k}" ${dom2.raw(state.kind === k ? "checked" : "")} /><label
            for="srK-${k}"
            >${label}<span class="sr-n tn">${count(k)}</span></label
          >`
      )}`
    );
    const shown = state.kind === "all" ? rows : rows.filter((x) => x.kind === state.kind);
    const pages = Math.max(1, Math.ceil(shown.length / PER_PAGE));
    state.page = Math.min(state.page, pages);
    const slice = shown.slice((state.page - 1) * PER_PAGE, state.page * PER_PAGE);
    const what = state.q.trim() ? html2`for “<b>${state.q.trim()}</b>”` : "in the whole store";
    render(sum, html2`${dom2.fmt(shown.length)} ${shown.length === 1 ? "result" : "results"} ${what}`);
    none.hidden = shown.length > 0;
    render(
      list,
      html2`${slice.map(
        (x) => html2`<li class="sr-i">
          ${x.pic ? x.pic() : html2`<span class="sr-ic tone-1" data-shape="flower" aria-hidden="true">${icon(KINDS.find((k) => k[0] === x.kind)[2])}</span>`}
          <div class="sr-b">
            <a class="sr-t" href="${x.href}">${marked(x.title, ts)}</a>
            <p class="sr-x">${marked(x.text, ts)}</p>
            <p class="sr-m">
              <span class="sr-kind">${KINDS.find((k) => k[0] === x.kind)[1].replace(/s$/, "")}</span
              >${x.date ? html2`<span>${when(x.date, true)}</span>` : ""}${x.tags ? x.tags() : ""}
            </p>
          </div>
          <span class="sr-go" aria-hidden="true">${icon("arrow-up-right")}</span>
        </li>`
      )}`
    );
    render(
      pager,
      pages > 1 ? html2`<ul class="pagination">
          <li class="page-item${state.page === 1 ? " disabled" : ""}">
            <button
              type="button"
              class="page-link"
              data-p="${state.page - 1}"
              aria-label="Previous page"
              ${dom2.raw(state.page === 1 ? "disabled" : "")}
            >
              ${icon("chevron-left")}
            </button>
          </li>
          ${Array.from({ length: pages }, (_, i) => i + 1).map(
        (p) => html2`<li class="page-item${p === state.page ? " active" : ""}">
                <button
                  type="button"
                  class="page-link"
                  data-p="${p}"
                  aria-label="Page ${p}"
                  ${dom2.raw(p === state.page ? 'aria-current="page"' : "")}
                >
                  ${p}
                </button>
              </li>`
      )}
          <li class="page-item${state.page === pages ? " disabled" : ""}">
            <button
              type="button"
              class="page-link"
              data-p="${state.page + 1}"
              aria-label="Next page"
              ${dom2.raw(state.page === pages ? "disabled" : "")}
            >
              ${icon("chevron-right")}
            </button>
          </li>
        </ul>` : ""
    );
    window.Ombri.shapes.apply(list);
    drawRelated();
  }
  function drawRelated() {
    const seen = new Set(terms(state.q));
    const tally = /* @__PURE__ */ new Map();
    found().rows.filter((x) => x.kind !== "order" && x.kind !== "customer").slice(0, 40).forEach(
      (x) => fold(x.title).split(/[^a-z0-9]+/).filter((w) => w.length > 3 && !seen.has(w) && !/^\d+$/.test(w)).forEach((w) => tally.set(w, (tally.get(w) || 0) + 1))
    );
    const top = [...tally].sort((a, b) => b[1] - a[1]).slice(0, 6);
    const base = state.q.trim();
    render(
      $2("#srRel"),
      top.length ? html2`${top.map(
        ([w]) => html2`<li>
              <a href="search.html?q=${encodeURIComponent(`${base} ${w}`.trim())}"
                >${icon("search")}<span>${base} <b>${w}</b></span></a
              >
            </li>`
      )}` : html2`<li class="sr-rel-none">Search for a word to see related searches.</li>`
    );
  }
  function remember() {
    const u = new URL(window.location.href);
    u.searchParams.set("q", state.q);
    if (state.kind === "all") u.searchParams.delete("kind");
    else u.searchParams.set("kind", state.kind);
    window.history.replaceState(null, "", u);
  }
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    state.q = input.value;
    state.page = 1;
    remember();
    draw();
  });
  kindsBox.addEventListener("change", (e) => {
    state.kind = e.target.value;
    state.page = 1;
    remember();
    draw();
    $2(`#srK-${state.kind}`)?.focus();
  });
  [sortSel, whenSel].forEach(
    (s) => s.addEventListener("change", () => {
      state.page = 1;
      draw();
    })
  );
  pager.addEventListener("click", (e) => {
    const b = e.target.closest("[data-p]");
    if (!b || b.disabled) return;
    state.page = Number(b.dataset.p);
    draw();
    list.closest(".card").scrollIntoView({ block: "start", behavior: dom2.reducedMotion() ? "auto" : "smooth" });
  });
  $2("#srReset").addEventListener("click", () => {
    state.kind = "all";
    whenSel.value = "all";
    state.page = 1;
    remember();
    draw();
  });
  draw();
})();
