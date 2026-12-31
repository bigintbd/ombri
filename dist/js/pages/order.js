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
  var WEIGHT = CUSTOMERS.map((c2, i) => i < 4 ? 7 : i < 10 ? 3 : i < 26 ? 1 : 0);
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
  ORDERS.forEach((o2, n) => {
    o2.id = String(4931 - n);
    o2.no = `#${o2.id}`;
    o2.i = n;
    const c2 = o2.who;
    c2.orders += 1;
    c2.spent += o2.total - o2.refunded;
    if (!c2.last || o2.date > c2.last) c2.last = o2.date;
  });
  CUSTOMERS.forEach((c2) => {
    const days2 = c2.last ? (TODAY - c2.last) / 864e5 : Infinity;
    c2.segment = !c2.orders ? "Prospect" : days2 > 28 ? "At risk" : c2.orders >= 6 ? "Loyal" : c2.orders >= 2 ? "Returning" : "New";
    c2.aov = c2.orders ? c2.spent / c2.orders : 0;
  });
  PRODUCTS.forEach((p) => {
    p.sold = ORDERS.reduce((s, o2) => s + o2.lines.filter((l) => l.p === p).reduce((a, l) => a + l.qty, 0), 0) * 9 + p.i % 7 * 11;
    p.revenue = p.sold * p.price;
  });
  var order = (id) => ORDERS.find((o2) => o2.id === String(id).replace("#", ""));
  var param = (name) => new URLSearchParams(window.location.search).get(name);
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
  var time = (d) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var art = (p, size = "", t = p.colours?.[0]?.[2] || tone(p.i)) => html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p))}</span>`;
  var avatar = (c2, size = "") => html`<span class="av ${size} ${tone(c2.i)}" data-shape="${["clover", "flower", "cookie"][c2.i % 3]}" aria-hidden="true"
    >${initials(c2.name)}</span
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

  // src/js/core/dom.js
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var RAW2 = /* @__PURE__ */ Symbol("ombri.raw");
  var esc = (text) => String(text).replace(/[&<>"']/g, (c2) => ESC[c2]);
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
    const lines = [];
    const count = 2 + Math.floor(r2() * 3);
    for (let k = 0; k < count; k++) {
      if (k === count - 1 && r2() > 0.5) {
        const [desc, rate] = D2.pick(SERVICES, r2);
        lines.push({ desc, qty: desc.includes("box") ? 10 + Math.floor(r2() * 30) : 1, rate });
      } else {
        const p = D2.pick(PRODUCTS, r2);
        if (lines.some((l) => l.desc === p.name)) continue;
        lines.push({ desc: p.name, sku: p.sku, qty: 2 + Math.floor(r2() * 18), rate: Math.round(p.price * 0.7 * 100) / 100 });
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
      lines,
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
  function slip(o2) {
    const c2 = o2.who;
    return html4`<article class="inv-paper slip-paper" aria-label="Packing slip for order ${o2.no}">
    <header class="inv-top">
      <div class="inv-brand">
        <span class="inv-logo" aria-hidden="true"></span>
        <div><b>${STORE.name}</b>${STORE.lines.map((l) => html4`<span>${l}</span>`)}</div>
      </div>
      <div class="inv-title">
        <h2>Packing slip</h2>
        <span class="mono">${o2.no}</span>
      </div>
    </header>
    <div class="inv-meta">
      <div>
        <h3>${o2.method === "Collect in store" ? "Collecting" : "Ship to"}</h3>
        <b>${c2.name}</b>
        <span>${c2.street}</span><span>${c2.city} ${c2.postcode}</span><span>${c2.country}</span>
      </div>
      <dl>
        <div>
          <dt>Ordered</dt>
          <dd>${when(o2.date, true)}</dd>
        </div>
        <div>
          <dt>Delivery</dt>
          <dd>${o2.method}</dd>
        </div>
        <div>
          <dt>Items</dt>
          <dd>${o2.items}</dd>
        </div>
        ${o2.method !== "Collect in store" ? html4`<div>
                <dt>Carrier</dt>
                <dd>${o2.carrier}</dd>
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
        ${o2.lines.map(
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
      ${o2.note ? html4`<h3>Note from ${c2.first}</h3>
              <p>${o2.note}</p>` : ""}
      <p class="inv-legal">Thank you for shopping with ${STORE.name}. Returns are free within 30 days: keep this slip in the box.</p>
    </div>
  </article>`;
  }

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  function crumb(text) {
    const here = $('.crumbs [aria-current="page"]');
    if (here) here.textContent = text;
  }

  // src/js/pages/order.js
  var { dom: dom4, toast, viz: V, shapes } = window.Ombri;
  var { $: $2, $$: $$2, html: html5, render: render2, icon } = dom4;
  var { Modal } = window.bootstrap;
  var o = order(param("id")) || ORDERS[0];
  var c = o.who;
  $2("#orContactEdit").href = `customer-edit.html?id=${c.id}`;
  var at = (d, add = 0) => new Date(d.getTime() + add * 36e5);
  var stamp = (d) => `${when(d)}, ${time(d)}`;
  var events = [];
  var ev = (d, title, text, ic, who = "") => events.push({ d, title, text, ic, who });
  function story() {
    events.length = 0;
    ev(o.date, "Order placed", `${plural(o.items, "item")} through the ${o.channel.toLowerCase()}`, "receipt-text", c.name);
    ev(at(o.date, 0.01), "Confirmation email sent", `To ${c.email}`, "mail");
    if (o.pay !== "Pending") ev(at(o.date, 0.02), "Payment taken", `${money(o.total)} on ${o.card}`, "credit-card");
    if (o.note) ev(at(o.date, 0.03), "Customer left a note", o.note, "message-square", c.name);
    if (["Packed", "Shipped", "Ready for pickup", "Delivered", "Returned"].includes(o.ship))
      ev(at(o.date, 20), "Packed", "At Leeds warehouse by Tom Okafor", "package-check", "Tom Okafor");
    if (["Shipped", "Delivered", "Returned"].includes(o.ship))
      ev(at(o.date, 30), "Shipped", `${o.carrier}, tracking ${o.tracking}`, "truck", "Tom Okafor");
    if (o.ship === "Ready for pickup") ev(at(o.date, 30), "Ready to collect", "Customer told by email and text", "store");
    if (["Delivered", "Returned"].includes(o.ship)) ev(at(o.date, 76), "Delivered", `Signed for by ${c.first}`, "house");
    if (o.ship === "Returned") ev(at(o.date, 150), "Returned", "Back at the warehouse and checked", "rotate-ccw");
    if (o.pay === "Partly refunded")
      ev(at(o.date, 100), "Partly refunded", `${money(o.refunded)} back to ${o.card}`, "rotate-ccw", "Alex Morgan");
    if (o.pay === "Refunded") ev(at(o.date, 3), "Refunded", `${money(o.total)} back to ${o.card}`, "rotate-ccw", "Alex Morgan");
    if (o.ship === "Cancelled") ev(at(o.date, 2), "Cancelled", "At the customer\u2019s request", "ban", "Alex Morgan");
  }
  story();
  var notes = [];
  document.title = `Order ${o.no} \xB7 Ombri`;
  crumb(o.no);
  $2("#orTitle").textContent = `Order ${o.no}`;
  $2("#orSub").textContent = `${when(o.date, true)} at ${time(o.date)} \xB7 ${o.channel}`;
  $2("#orLink").textContent = `https://northwind.store/track/${o.id}`;
  $2("#orAgain").href = `order-edit.html?from=${o.id}`;
  var NEXT = {
    Pending: ["Mark as paid", "credit-card"],
    Unfulfilled: ["Fulfil items", "package-check"],
    Packed: ["Fulfil items", "package-check"],
    Shipped: ["Mark delivered", "house"],
    "Ready for pickup": ["Mark collected", "store"]
  };
  function head() {
    render2($2("#orTags"), html5`${payTag(o.pay)}${shipTag(o.ship)}`);
    const key = o.pay === "Pending" ? "Pending" : o.ship;
    const next = NEXT[key];
    $2("#orNext").hidden = !next || o.pay === "Refunded";
    if (next) {
      $2("#orNextT").textContent = next[0];
      $2("#orNext use").setAttribute("href", `#i-${next[1]}`);
    }
    const refundable = o.total - o.refunded > 0 && o.pay !== "Pending" && o.pay !== "Refunded";
    $2("#orRefundBtn").hidden = !refundable;
    $2("#orCancelBtn").closest("li").hidden = !["Unfulfilled", "Packed"].includes(o.ship) || o.pay === "Refunded";
  }
  function steps() {
    const cancelled = o.ship === "Cancelled" || o.pay === "Refunded";
    const rank = { Unfulfilled: 1, Packed: 2, Shipped: 3, "Ready for pickup": 3, Delivered: 4, Returned: 4, Cancelled: 0 }[o.ship] + (o.pay === "Pending" ? -1 : 0);
    const pickup = o.method === "Collect in store";
    const list = [
      ["Placed", stamp(o.date)],
      ["Paid", o.pay === "Pending" ? "Waiting" : stamp(at(o.date, 0.02))],
      ["Packed", rank >= 2 ? stamp(at(o.date, 20)) : "Next"],
      [pickup ? "Ready to collect" : "Shipped", rank >= 3 ? stamp(at(o.date, 30)) : pickup ? "In about a day" : "Due in 1 to 2 days"],
      [pickup ? "Collected" : "Delivered", rank >= 4 ? stamp(at(o.date, 76)) : `Expected ${when(at(o.date, 96))}`]
    ];
    render2(
      $2("#orSteps"),
      cancelled ? html5`<li class="is-done">Placed<small>${stamp(o.date)}</small></li>
          <li class="is-now or-stop" aria-current="step">
            ${o.ship === "Cancelled" ? "Cancelled" : "Refunded"}<small>${stamp(at(o.date, 3))}</small>
          </li>` : html5`${list.map(
        ([t, s], i) => i <= rank ? i === rank && rank < 4 ? html5`<li class="is-now" aria-current="step">${t}<small>${s}</small></li>` : html5`<li class="is-done">${t}<small>${s}</small></li>` : html5`<li>${t}<small>${s}</small></li>`
      )}`
    );
  }
  function items() {
    $2("#orItemsSub").textContent = `${plural(o.items, "item")} \xB7 ${o.method}`;
    render2($2("#orShipTag"), shipTag(o.ship));
    render2(
      $2("#orLines"),
      html5`${o.lines.map(
        (l) => html5`<li>
          ${art(l.p, "art-lg", l.v.sw)}
          <span class="mini-t"
            ><a href="product.html?id=${l.p.id}">${l.p.name}</a
            ><small>${l.v.colour}${l.v.size === "One size" ? "" : ` \xB7 ${l.v.size}`} · SKU ${l.v.sku}</small>${l.back ? html5`<small class="or-back">${icon("rotate-ccw")}${plural(l.back, "item")} refunded</small>` : ""}</span
          >
          <span class="or-q">${money(l.price)} × ${l.qty}</span>
          <b class="or-lt">${money(l.price * l.qty)}</b>
        </li>`
      )}`
    );
    render2(
      $2("#orItemsF"),
      ["Unfulfilled", "Packed"].includes(o.ship) && o.pay !== "Pending" && o.pay !== "Refunded" ? html5`<span>${icon("truck")}Ships from Leeds warehouse</span
          ><button type="button" class="btn btn-accent btn-sm" data-open="fulfil">Fulfil items</button>` : o.ship === "Shipped" ? html5`<span>${icon("truck")}${o.carrier} · <span class="mono">${o.tracking}</span></span
            ><button type="button" class="btn btn-outline-neutral btn-sm" data-copy-text="${o.tracking}">
              ${icon("copy")}Copy tracking
            </button>` : o.pay === "Pending" ? html5`<span>${icon("clock-3")}Ships once the payment arrives</span>` : html5`<span>${icon("circle-check-big")}${o.ship === "Delivered" ? `Delivered ${when(at(o.date, 76))}` : o.ship}</span>`
    );
  }
  function payment() {
    render2($2("#orPayTag"), payTag(o.pay));
    $2("#orPaySub").textContent = o.pay === "Pending" ? "Waiting for the bank transfer" : `Paid with ${o.card}`;
    const net = o.total - o.refunded;
    render2(
      $2("#orSums"),
      html5`<div>
        <dt>Subtotal<small>${plural(o.items, "item")}</small></dt>
        <dd>${money(o.subtotal)}</dd>
      </div>
      ${o.discount ? html5`<div class="is-off">
              <dt>Discount<small>${o.code}</small></dt>
              <dd>${money(-o.discount)}</dd>
            </div>` : ""}
      <div>
        <dt>Postage<small>${o.method}</small></dt>
        <dd>${o.shipping ? money(o.shipping) : "Free"}</dd>
      </div>
      <div>
        <dt>VAT<small>20%, included</small></dt>
        <dd>${money(o.tax)}</dd>
      </div>
      <div class="is-total">
        <dt>Total</dt>
        <dd>${money(o.total)}</dd>
      </div>
      <div>
        <dt>${o.pay === "Pending" ? "Still to pay" : "Paid by the customer"}</dt>
        <dd>${money(o.total)}</dd>
      </div>
      ${o.refunded ? html5`<div>
                <dt>Refunded</dt>
                <dd>${money(-o.refunded)}</dd>
              </div>
              <div>
                <dt>Kept</dt>
                <dd>${money(net)}</dd>
              </div>` : ""}`
    );
    const brand = o.card.split(" ")[0];
    render2(
      $2("#orCard"),
      html5`<span class="or-brand or-brand-${brand.toLowerCase()}">${brand}</span
      ><span
        ><b>${o.card}${o.card.includes("Pay") || o.card.includes(" ") ? "" : ` \u2022\u2022\u2022\u2022 ${o.last4}`}</b
        ><small>${o.pay === "Pending" ? "Not charged yet" : `Charged ${stamp(at(o.date, 0.02))}`}</small></span
      >`
    );
    render2(
      $2("#orPayKv"),
      html5`<dt>Processing fee</dt>
      <dd>${money(o.total * 0.014 + 0.2)}</dd>
      <dt>Payout</dt>
      <dd>${o.pay === "Pending" ? "After payment" : `Dec ${Math.min(31, o.date.getDate() + 2)}`}</dd>
      <dt>Gateway</dt>
      <dd>Stripe</dd>`
    );
  }
  function timeline() {
    const all = [...events, ...notes].sort((a, b) => b.d - a.d);
    render2(
      $2("#orTl"),
      html5`${all.map(
        (e, i) => html5`<li class="${i === 0 ? "now" : ""}${e.note ? " or-tl-note" : ""}">
          <span class="tl-t">${when(e.d)}<br />${time(e.d)}</span><span class="tl-d" aria-hidden="true"></span
          ><span>
            <b>${e.note ? "" : icon(e.ic)} ${e.title}</b
            >${e.note ? html5`<p>${e.text}</p>` : html5`<small>${e.text}</small>`}${e.who ? html5`<small class="or-who">${e.who}</small>` : ""}
          </span>
        </li>`
      )}`
    );
  }
  $2("#orNoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const box = $2("#orNote");
    const text = box.value.trim();
    if (!text) {
      box.focus();
      return;
    }
    notes.push({
      d: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate(), 16, 40 + notes.length),
      title: "Alex Morgan",
      text,
      note: true
    });
    box.value = "";
    box.dispatchEvent(new Event("input"));
    timeline();
    toast("Note added to the timeline");
  });
  function side() {
    const n = ORDERS.filter((x) => x.who === c).length;
    render2(
      $2("#orCust"),
      html5`${avatar(c, "av-lg")}
      <span class="mini-t"
        ><a href="customer.html?id=${c.id}">${c.name}</a
        ><small>${n === 1 ? "First order" : `${n} orders`} · customer since ${when(c.since, true)}</small></span
      >`
    );
    shapes.apply($2("#orCust"));
    render2(
      $2("#orContact"),
      html5`<li>
        ${icon("mail")}<a href="mailto:${c.email}">${c.email}</a
        ><button type="button" class="btn btn-light btn-icon btn-sm" data-copy-text="${c.email}" aria-label="Copy email address">
          ${icon("copy")}
        </button>
      </li>
      <li>
        ${icon("phone")}<a href="tel:${c.phone.replace(/\s/g, "")}">${c.phone}</a
        ><button type="button" class="btn btn-light btn-icon btn-sm" data-copy-text="${c.phone}" aria-label="Copy phone number">
          ${icon("copy")}
        </button>
      </li>`
    );
    render2($2("#orShipTo"), html5`<b>${c.name}</b>${c.street}<br />${c.city} ${c.postcode}<br />${c.country}`);
    $2("#orDelSub").textContent = o.method === "Collect in store" ? "Collect in store, Leeds" : `${o.method}, ${o.carrier}`;
    render2(
      $2("#orParcel"),
      o.method === "Collect in store" ? html5`<p class="or-pc">
          ${icon("store")}<span><b>Northwind Leeds</b><small>4 Mill Lane, open 9 to 6. Bring the order number.</small></span>
        </p>` : html5`<p class="or-pc">
            ${icon("truck")}<span
              ><b class="mono">${["Shipped", "Delivered", "Returned"].includes(o.ship) ? o.tracking : "No tracking yet"}</b
              ><small
                >${o.ship === "Delivered" ? `Delivered ${stamp(at(o.date, 76))}` : o.ship === "Shipped" ? `Expected ${when(at(o.date, 96))}` : "Added when the parcel ships"}</small
              ></span
            >
          </p>
          <dl class="dlist or-pc-kv">
            <dt>Weight</dt>
            <dd>${o.lines.reduce((s, l) => s + l.p.weight * l.qty, 0).toFixed(1)} kg</dd>
            <dt>Label</dt>
            <dd>${o.shipping ? money(o.shipping) : "Free to the customer"}</dd>
          </dl>`
    );
    $2("#orBillTo").textContent = o.i % 4 === 1 ? `${c.name}, 9 Park Row, ${c.city}` : "Same as the shipping address";
    $2("#orCustNote").textContent = o.note || "No note";
    const score = { Low: 12 + o.i % 9, Medium: 54, High: 81 }[o.risk];
    V.gauge($2("#orGauge"), {
      label: `Fraud risk ${score} out of 100`,
      value: score,
      min: 0,
      max: 100,
      caption: `${o.risk} risk`,
      bands: [
        { to: 40, color: "--good" },
        { to: 70, color: "--warn" },
        { to: 100, color: "--bad" }
      ]
    });
    const checks = [
      ["Card security code matched", true],
      ["Billing address matches the card", o.risk === "Low"],
      [`Paid from ${c.country}`, true],
      ["Email address seen before", o.risk !== "High"],
      ["Delivery address is not a parcel locker", true]
    ];
    render2(
      $2("#orChecks"),
      html5`${checks.map(([t, ok]) => html5`<li class="${ok ? "ok" : "no"}">${icon(ok ? "shield-check" : "shield-alert")}${t}<span class="visually-hidden">${ok ? ", passed" : ", not passed"}</span></li>`)}`
    );
  }
  function fulfilDialog() {
    $2("#orTracking").value = "";
    $2("#orFulfilForm").classList.remove("was-validated");
    $2("#orCarrier").value = o.carrier;
    render2(
      $2("#orPick"),
      html5`${o.lines.map(
        (l, i) => html5`<li>
          <input class="form-check-input" type="checkbox" id="orPk${i}" checked />
          <label for="orPk${i}"
            >${art(l.p, "art-sm", l.v.sw)}<span class="mini-t"
              ><b>${l.p.name}</b><small>${l.v.colour} · ${l.qty} × ${money(l.price)}</small></span
            ></label
          >
        </li>`
      )}`
    );
    Modal.getOrCreateInstance($2("#orFulfil")).show();
  }
  $2("#orFulfilForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    if (!f.checkValidity()) {
      f.classList.add("was-validated");
      $2("#orTracking").focus();
      return;
    }
    const picked = $$2("#orPick input:checked").length;
    if (!picked) {
      toast("Tick at least one item for this parcel");
      return;
    }
    const before = [o.ship, o.carrier, o.tracking];
    o.carrier = $2("#orCarrier").value;
    o.tracking = $2("#orTracking").value.toUpperCase();
    o.ship = o.method === "Collect in store" ? "Ready for pickup" : "Shipped";
    story();
    paint();
    Modal.getOrCreateInstance($2("#orFulfil")).hide();
    toast(`${o.no} shipped${$2("#orNotify").checked ? ` and ${c.first} told` : ""}`, {
      undo: () => {
        [o.ship, o.carrier, o.tracking] = before;
        story();
        paint();
      }
    });
  });
  function step(to, say) {
    const before = [o.ship, o.pay];
    if (to === "Paid") o.pay = "Paid";
    else o.ship = to;
    story();
    paint();
    toast(say, {
      undo: () => {
        [o.ship, o.pay] = before;
        story();
        paint();
      }
    });
  }
  $2("#orNext").addEventListener("click", () => {
    if (o.pay === "Pending") step("Paid", `${o.no} marked as paid`);
    else if (o.ship === "Unfulfilled" || o.ship === "Packed") fulfilDialog();
    else if (o.ship === "Shipped") step("Delivered", `${o.no} marked as delivered`);
    else if (o.ship === "Ready for pickup") step("Delivered", `${o.no} collected`);
  });
  document.addEventListener("click", (e) => {
    if (e.target.closest('[data-open="fulfil"]')) fulfilDialog();
  });
  var take = o.lines.map(() => 0);
  function refundDialog() {
    take.fill(0);
    $2("#orRfShip").checked = false;
    $2("#orRfTo").textContent = o.card;
    drawRefund();
  }
  function drawRefund() {
    render2(
      $2("#orRf"),
      html5`${o.lines.map((l, i) => {
        const max = l.qty - (l.back || 0);
        return html5`<li>
        ${art(l.p, "art-sm", l.v.sw)}
        <span class="mini-t"
          ><b>${l.p.name}</b><small>${l.v.colour} · ${money(l.price)} each · ${max} of ${l.qty} can be refunded</small></span
        >
        <div class="stepper stepper-sm" data-line="${i}">
          <button type="button" data-d="-1" aria-label="One fewer ${l.p.name}" ${take[i] <= 0 ? dom4.raw("disabled") : ""}>
            ${icon("minus")}</button
          ><output aria-live="polite" aria-label="${l.p.name} to refund">${take[i]}</output
          ><button type="button" data-d="1" aria-label="One more ${l.p.name}" ${take[i] >= max ? dom4.raw("disabled") : ""}>
            ${icon("plus")}
          </button>
        </div>
      </li>`;
      })}`
    );
    sums();
  }
  function sums() {
    const itemsBack = o.lines.reduce((s, l, i) => s + take[i] * l.price, 0);
    const post = $2("#orRfShip").checked ? o.shipping : 0;
    const left = o.total - o.refunded;
    const total = Math.min(left, itemsBack + post);
    $2("#orRfItems").textContent = money(itemsBack);
    $2("#orRfPost").textContent = money(post);
    $2("#orRfTotal").textContent = money(total);
    $2("#orRfGo").textContent = `Refund ${money(total)}`;
    $2("#orRfGo").disabled = total <= 0;
    $2("#orRfLeft").textContent = `${money(left)} can still be refunded`;
    return total;
  }
  $2("#orRf").addEventListener("click", (e) => {
    const b = e.target.closest("[data-d]");
    if (!b) return;
    const i = Number(b.closest("[data-line]").dataset.line);
    const max = o.lines[i].qty - (o.lines[i].back || 0);
    take[i] = Math.max(0, Math.min(max, take[i] + Number(b.dataset.d)));
    drawRefund();
    const again = $2(`#orRf [data-line="${i}"] [data-d="${b.dataset.d}"]`);
    (again.disabled ? $2(`#orRf [data-line="${i}"] [data-d="${-b.dataset.d}"]`) : again).focus();
  });
  $2("#orRfShip").addEventListener("change", sums);
  $2("#orRefund").addEventListener("show.bs.modal", refundDialog);
  $2("#orRefundForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const amount = sums();
    if (amount <= 0) return;
    const before = { refunded: o.refunded, pay: o.pay, back: o.lines.map((l) => l.back || 0) };
    o.refunded = Math.round((o.refunded + amount) * 100) / 100;
    o.pay = o.refunded >= o.total - 5e-3 ? "Refunded" : "Partly refunded";
    o.lines.forEach((l, i) => l.back = (l.back || 0) + take[i]);
    story();
    events.push({
      d: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate(), 16, 30),
      title: "Refunded",
      text: `${money(amount)} to ${o.card}: ${$2("#orRfWhy").value.toLowerCase()}`,
      ic: "rotate-ccw",
      who: "Alex Morgan"
    });
    paint();
    Modal.getOrCreateInstance($2("#orRefund")).hide();
    toast(`${money(amount)} refunded to ${c.first}`, {
      undo: () => {
        o.refunded = before.refunded;
        o.pay = before.pay;
        o.lines.forEach((l, i) => l.back = before.back[i]);
        story();
        paint();
      }
    });
  });
  $2("#orCancelGo").addEventListener("click", () => {
    const before = [o.ship, o.pay, o.refunded];
    o.ship = "Cancelled";
    if (o.pay !== "Pending") {
      o.pay = "Refunded";
      o.refunded = o.total;
    }
    story();
    paint();
    Modal.getOrCreateInstance($2("#orCancel")).hide();
    toast(`${o.no} cancelled`, {
      undo: () => {
        [o.ship, o.pay, o.refunded] = before;
        story();
        paint();
      }
    });
  });
  $2("#orPrint").addEventListener("click", () => window.print());
  $2("#orInvoice").addEventListener("click", () => toast(`Invoice for ${o.no} sent to ${c.email}`));
  $2("#orSlip").addEventListener("click", () => printSheets([slip(o)]));
  function paint() {
    head();
    steps();
    items();
    payment();
    timeline();
    side();
  }
  paint();
  if (param("refund") && !$2("#orRefundBtn").hidden) Modal.getOrCreateInstance($2("#orRefund")).show();
})();
