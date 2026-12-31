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
  ORDERS.forEach((o, n) => {
    o.id = String(4931 - n);
    o.no = `#${o.id}`;
    o.i = n;
    const c2 = o.who;
    c2.orders += 1;
    c2.spent += o.total - o.refunded;
    if (!c2.last || o.date > c2.last) c2.last = o.date;
  });
  CUSTOMERS.forEach((c2) => {
    const days2 = c2.last ? (TODAY - c2.last) / 864e5 : Infinity;
    c2.segment = !c2.orders ? "Prospect" : days2 > 28 ? "At risk" : c2.orders >= 6 ? "Loyal" : c2.orders >= 2 ? "Returning" : "New";
    c2.aov = c2.orders ? c2.spent / c2.orders : 0;
  });
  PRODUCTS.forEach((p) => {
    p.sold = ORDERS.reduce((s, o) => s + o.lines.filter((l) => l.p === p).reduce((a, l) => a + l.qty, 0), 0) * 9 + p.i % 7 * 11;
    p.revenue = p.sold * p.price;
  });
  var customer = (id) => CUSTOMERS.find((c2) => c2.id === id);
  var ordersOf = (c2) => ORDERS.filter((o) => o.who === c2);
  var param = (name) => new URLSearchParams(window.location.search).get(name);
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

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  function setTags(box, values) {
    const input = $(".tag-in", box);
    const press = (key) => input.dispatchEvent(new KeyboardEvent("keydown", { key, bubbles: true }));
    while ($(".tag-list li", box)) {
      input.value = "";
      press("Backspace");
    }
    values.forEach((v) => {
      input.value = v;
      press("Enter");
    });
    input.value = "";
  }
  function crumb(text) {
    const here = $('.crumbs [aria-current="page"]');
    if (here) here.textContent = text;
  }

  // src/js/pages/customer.js
  var { dom: dom2, toast, table, viz: V, data: D2, shapes } = window.Ombri;
  var { $: $2, $$: $$2, html: html2, render, icon } = dom2;
  var { Modal } = window.bootstrap;
  var c = customer(param("id")) || CUSTOMERS.slice().sort((a, b) => b.spent - a.spent)[0];
  var merged = customer(param("merged"));
  var movedN = 0;
  if (merged && merged !== c) {
    ORDERS.forEach((o) => {
      if (o.who !== merged) return;
      o.who = c;
      movedN += 1;
    });
    c.orders += merged.orders;
    c.spent += merged.spent;
    c.aov = c.orders ? c.spent / c.orders : 0;
    if (merged.last && (!c.last || merged.last > c.last)) c.last = merged.last;
    c.tags = [.../* @__PURE__ */ new Set([...c.tags, ...merged.tags])];
    c.since = merged.since < c.since ? merged.since : c.since;
  }
  var orders = ordersOf(c);
  var SEG_TONE = { New: "note", Returning: "accent", Loyal: "positive", "At risk": "caution", Prospect: "neutral" };
  var MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
  document.title = `${c.name} \xB7 Ombri`;
  crumb(c.name);
  $2("#cvName").textContent = c.name;
  $2("#cvSub").textContent = `Customer since ${MONTHS[c.since.getMonth()]} ${c.since.getFullYear()} \xB7 ${c.city}, ${c.country}`;
  $2("#cvMail").href = `email.html?to=${encodeURIComponent(c.email)}`;
  $2("#cvEmailText").textContent = c.email;
  $2("#cvEdit").href = `customer-edit.html?id=${c.id}`;
  $2("#cvOrder").href = `order-edit.html?c=${c.id}`;
  var ZONES = { GB: 0, IE: 0, NL: 1, FR: 1, DE: 1, NO: 1, US: -5, CA: -5, AU: 11, JP: 9 };
  var local = new Date(Date.UTC(2026, 11, 20, 14 + ZONES[c.cc], 30));
  render(
    $2("#cvId"),
    html2`${avatar(c, "av-xl")}
    <div>
      <h3>${c.name}</h3>
      <p>
        <span class="badge rounded-pill badge-soft-${SEG_TONE[c.segment]}">${c.segment}</span>${c.tags.includes("VIP") ? html2` <span class="badge rounded-pill badge-soft-caution">${icon("star")}VIP</span>` : ""}
      </p>
      <small
        >${icon("clock-3")}${String(local.getUTCHours()).padStart(2, "0")}:${String(local.getUTCMinutes()).padStart(2, "0")} where they
        are</small
      >
    </div>`
  );
  shapes.apply($2("#cvId"));
  render(
    $2("#cvFigs"),
    html2`<div>
      <dt>Orders</dt>
      <dd>${c.orders}</dd>
    </div>
    <div>
      <dt>Spent</dt>
      <dd>${money(c.spent, 0)}</dd>
    </div>
    <div>
      <dt>Average order</dt>
      <dd>${c.orders ? money(c.aov, 0) : "\u2013"}</dd>
    </div>
    <div>
      <dt>Last order</dt>
      <dd>${c.last ? ago(c.last) : "Never"}</dd>
    </div>`
  );
  render(
    $2("#cvContact"),
    html2`<li>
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
  var addrs = [
    { label: "Home", street: c.street, town: c.city, post: c.postcode, main: true },
    ...c.i % 2 ? [] : [
      { label: "Work", street: `Unit ${3 + c.i % 7}, Quay Street`, town: c.city, post: c.postcode.replace(/^.{2}/, "Q1"), main: false }
    ]
  ];
  function drawAddrs() {
    render(
      $2("#cvAddrs"),
      html2`${addrs.map(
        (a, i) => html2`<li class="${a.main ? "is-main" : ""}">
          <span class="cv-addr-i">${icon(a.label === "Home" ? "house" : a.label === "Work" ? "briefcase" : "map-pin")}</span>
          <address class="addr">
            <b>${a.label}${a.main ? html2` <span class="badge badge-soft-accent">Default</span>` : ""}</b>${a.street}<br />${a.town}
            ${a.post}<br />${c.country}
          </address>
          ${a.main ? "" : html2`<button type="button" class="btn btn-link btn-sm" data-main="${i}">Make default</button>`}
        </li>`
      )}`
    );
  }
  drawAddrs();
  $2("#cvAddrs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-main]");
    if (!b) return;
    addrs.forEach((a, i) => a.main = i === Number(b.dataset.main));
    drawAddrs();
    toast("Default address changed");
    $2("#cvAddrs .is-main address").setAttribute("tabindex", "-1");
    $2("#cvAddrs .is-main address").focus();
  });
  $2("#cvAddrForm").addEventListener("ombri:valid", () => {
    const main = $2("#cvA5").checked;
    if (main) addrs.forEach((a) => a.main = false);
    addrs.push({
      label: $2("#cvA1").value.trim() || "Address",
      street: $2("#cvA2").value.trim(),
      town: $2("#cvA3").value.trim(),
      post: $2("#cvA4").value.trim().toUpperCase(),
      main
    });
    drawAddrs();
    Modal.getOrCreateInstance($2("#cvAddr")).hide();
    $2("#cvAddrForm").reset();
    toast("Address added");
  });
  $2("#cvMk1").checked = c.subscribed;
  $2("#cvMk2").checked = c.sms;
  $2("#cvMk3").checked = c.i % 3 === 0;
  $2("#cvMk1Say").textContent = c.subscribed ? `Agreed at checkout on ${when(c.since, true)}` : "Has not agreed";
  $$2(".sw-rows input").forEach(
    (s) => s.addEventListener("change", () => toast(`${s.closest(".sw-row").querySelector("b").textContent}: ${s.checked ? "on" : "off"}`))
  );
  setTags($2("#cvTagIn").closest("[data-tags]"), c.tags);
  $2("#cvTagIn").closest("[data-tags]").addEventListener("change", (e) => {
    c.tags = e.target.value.split(",").filter(Boolean);
  });
  $2("#cvNoteV").textContent = c.note || "No note";
  var months = Array.from({ length: 12 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth() - 11 + i, 1));
  var real = months.map(
    (m) => orders.filter((o) => o.date.getFullYear() === m.getFullYear() && o.date.getMonth() === m.getMonth()).reduce((s, o) => s + o.total, 0)
  );
  var r2 = D2.rng(c.i + 9);
  var spend = real.map((v, i) => i < 9 && c.orders > 1 ? Math.round(c.aov * (r2() > 0.55 ? 1 + Math.floor(r2() * 2) : 0)) : Math.round(v));
  V.xy($2("#cvSpend"), {
    label: `${c.name}: spend by month`,
    labels: months.map((m) => D2.label(m, "month")),
    legend: $2("#cvSpendL"),
    money: true,
    series: [
      { name: "Spend", type: "bar", color: "--ch-1", values: spend },
      { name: "Store average", type: "line", color: "--ch-4", dashed: true, values: months.map((_, i) => 60 + i * 7 % 30) }
    ]
  });
  var byCat = CATS.map((k) => [
    k,
    orders.reduce((s, o) => s + o.lines.filter((l) => l.p.cat === k).reduce((a, l) => a + l.qty * l.price, 0), 0)
  ]).filter(([, v]) => v).sort((a, b) => b[1] - a[1]).slice(0, 5);
  if (byCat.length)
    V.hbar($2("#cvCats"), {
      label: "Spend by category",
      labels: byCat.map(([k]) => k),
      money: true,
      series: [{ name: "Spent", color: "--ch-2", values: byCat.map(([, v]) => Math.round(v)) }]
    });
  else render($2("#cvCats"), html2`<p class="cv-none">Nothing bought yet.</p>`);
  render(
    $2("#cvLast"),
    orders.length ? html2`${orders.slice(0, 4).map(
      (o) => html2`<li>
            ${art(o.lines[0].p, "art-sm", o.lines[0].v.sw)}
            <span class="mini-t"
              ><a href="order.html?id=${o.id}">Order ${o.no}</a><small>${when(o.date)} · ${plural(o.items, "item")}</small></span
            >
            <span class="d-flex flex-column align-items-end gap-1"><b class="mini-e">${money(o.total)}</b>${shipTag(o.ship)}</span>
          </li>`
    )}` : html2`<li>
        <span class="mini-t"><b>No orders yet</b><small>Create one with the button at the top.</small></span>
      </li>`
  );
  var fav = byCat[0] ? byCat[0][0] : "Nothing yet";
  var days = orders.length > 1 ? Math.round((orders[0].date - orders[orders.length - 1].date) / 864e5 / (orders.length - 1)) : 0;
  render(
    $2("#cvHabits"),
    html2`${[
      ["Favourite category", fav],
      ["Orders about every", days ? `${days} days` : "Not enough orders yet"],
      [
        "Usually orders",
        orders.length ? `${["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"][orders[0].date.getDay()]} evenings` : "\u2013"
      ],
      ["Pays with", orders.length ? orders[0].card : "\u2013"],
      ["Returns", `${orders.filter((o) => o.ship === "Returned").length} of ${orders.length}`],
      ["Discount codes used", `${orders.filter((o) => o.code).length}`]
    ].map(
      ([k, v]) => html2`<div>
        <dt>${k}</dt>
        <dd>${v}</dd>
      </div>`
    )}`
  );
  $2("#cvOrdN").textContent = orders.length;
  table($2("#cvOrders"), {
    label: `Orders from ${c.name}`,
    rows: orders,
    pageSize: 8,
    columns: [
      {
        key: "no",
        label: "Order",
        sort: true,
        sortValue: (o) => Number(o.id),
        cell: (o) => html2`<a class="fw-bold" href="order.html?id=${o.id}">${o.no}</a>`
      },
      { key: "date", label: "Placed", sort: true, sortValue: (o) => o.date.getTime(), cell: (o) => `${when(o.date)}, ${time(o.date)}` },
      { key: "items", label: "Items", sort: true, align: "end", hide: "sm" },
      { key: "pay", label: "Payment", sort: true, cell: (o) => payTag(o.pay), hide: "sm" },
      { key: "ship", label: "Fulfilment", sort: true, cell: (o) => shipTag(o.ship) },
      { key: "total", label: "Total", sort: true, align: "end", cell: (o) => html2`<span class="num">${money(o.total)}</span>` }
    ],
    empty: { title: "No orders yet", text: `${c.first} hasn\u2019t ordered anything.` }
  });
  var acts = [];
  orders.slice(0, 5).forEach((o) => {
    acts.push([o.date, "shopping-cart", `Placed order ${o.no}`, `${plural(o.items, "item")}, ${money(o.total)}`]);
    acts.push([new Date(o.date.getTime() - 26 * 6e4), "eye", `Looked at ${o.lines[0].p.name}`, "Came from a search"]);
  });
  acts.push([new Date(TODAY.getTime() - 2 * 864e5 + 9 * 36e5), "mail-open", "Opened \u201CWinter is here\u201D", "And clicked the throws"]);
  acts.push([
    new Date(TODAY.getTime() - 5 * 864e5 + 20 * 36e5),
    "mouse-pointer-click",
    "Left items in the basket",
    "Wool throw, Cedar candle"
  ]);
  acts.push([c.since, "star", "Became a customer", `Signed up on the ${c.subscribed ? "newsletter form" : "checkout page"}`]);
  acts.sort((a, b) => b[0] - a[0]);
  render(
    $2("#cvActivity"),
    html2`${acts.map(
      ([d, ic, t, s], i) => html2`<li class="${i === 0 ? "now" : ""}">
        <span class="tl-t">${when(d)}</span><span class="tl-d" aria-hidden="true"></span
        ><span><b>${icon(ic)} ${t}</b><small>${s}</small></span>
      </li>`
    )}`
  );
  var notes = [
    {
      who: "Mia Reyes",
      d: new Date(TODAY.getTime() - 3 * 864e5),
      text: `${c.first} rang about a delivery date. Sorted, and they were happy with the update.`
    },
    ...c.note ? [{ who: "Tom Okafor", d: new Date(TODAY.getTime() - 12 * 864e5), text: c.note }] : []
  ];
  function drawNotes() {
    $2("#cvNoteN").textContent = notes.length;
    render(
      $2("#cvNotes"),
      html2`${notes.map(
        (n, i) => html2`<li>
          <div class="cv-note-h">
            <b>${n.who}</b><small>${ago(n.d)}</small
            ><button type="button" class="btn btn-light btn-icon btn-sm" data-del="${i}" aria-label="Delete note from ${n.who}">
              ${icon("trash-2")}
            </button>
          </div>
          <p>${n.text}</p>
        </li>`
      )}`
    );
  }
  drawNotes();
  $2("#cvNoteForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const t = $2("#cvNote").value.trim();
    if (!t) {
      $2("#cvNote").focus();
      return;
    }
    notes.unshift({ who: "Alex Morgan", d: TODAY, text: t });
    $2("#cvNote").value = "";
    $2("#cvNote").dispatchEvent(new Event("input"));
    drawNotes();
    toast("Note added");
  });
  $2("#cvNotes").addEventListener("click", (e) => {
    const b = e.target.closest("[data-del]");
    if (!b) return;
    const i = Number(b.dataset.del);
    const [n] = notes.splice(i, 1);
    drawNotes();
    toast("Note deleted", {
      undo: () => {
        notes.splice(i, 0, n);
        drawNotes();
      }
    });
    $2("#cvNote").focus();
  });
  var others = CUSTOMERS.filter((x) => x !== c && x !== merged).sort((a, b) => a.name.localeCompare(b.name));
  render($2("#cvMergeWho"), html2`${others.map((x) => html2`<option value="${x.id}">${x.name} · ${x.email}</option>`)}`);
  var twin = others.find((x) => x.first === c.first) || others[0];
  $2("#cvMergeWho").value = twin.id;
  function mergeSay() {
    const x = customer($2("#cvMergeWho").value);
    render(
      $2("#cvMergeSay"),
      html2`<div class="cv-merge-row">
        ${avatar(x)}<span><b>${x.name}</b><small>${plural(x.orders, "order")} · ${money(x.spent)} spent · ${x.city}</small></span>
      </div>
      <p>${plural(x.orders, "order")} and ${money(x.spent)} of spending move to ${c.name}. ${x.email} stays as a second address.</p>`
    );
    shapes.apply($2("#cvMergeSay"));
  }
  $2("#cvMergeWho").addEventListener("change", mergeSay);
  $2("#cvMerge").addEventListener("show.bs.modal", mergeSay);
  $2("#cvMergeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    window.location.href = `customer.html?id=${c.id}&merged=${$2("#cvMergeWho").value}`;
  });
  if (merged && merged !== c) {
    history.replaceState(null, "", `customer.html?id=${c.id}`);
    $2("#cvEmailText").textContent = `${c.email} \xB7 ${merged.email}`;
    toast(`${merged.name} merged in: ${plural(movedN, "order")} moved`, { undo: () => window.location.href = `customer.html?id=${c.id}` });
  }
  $2("#cvExport").addEventListener("click", () => {
    const data = {
      customer: {
        id: c.id,
        name: c.name,
        email: c.email,
        phone: c.phone,
        address: [c.street, c.city, c.postcode, c.country],
        since: c.since,
        tags: c.tags,
        newsletter: c.subscribed,
        sms: c.sms
      },
      orders: orders.map((o) => ({
        number: o.no,
        date: o.date,
        total: o.total,
        paid: o.pay,
        delivery: o.ship,
        items: o.lines.map((l) => ({ name: l.p.name, qty: l.qty, price: l.price }))
      }))
    };
    download(`customer-${c.id}.json`, `${JSON.stringify(data, null, 2)}
`, "application/json");
    toast(`customer-${c.id}.json saved`);
  });
  $2("#cvDeleteGo").addEventListener("click", () => {
    Modal.getOrCreateInstance($2("#cvDelete")).hide();
    window.location.href = `customers.html?deleted=${c.id}`;
  });
})();
