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
    const count2 = 1 + Math.floor(r() * r() * 4);
    for (let k = 0; k < count2; k++) {
      const p = D.pick(live, r);
      if (lines.some((l) => l.p === p)) continue;
      const v = D.pick(p.variants, r);
      lines.push({ p, v, qty: 1 + Math.floor(r() * r() * 3), price: v.price });
    }
    const subtotal2 = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const discount = r() > 0.8 ? Math.round(subtotal2 * 0.1 * 100) / 100 : 0;
    const [method, rate] = D.pick(SHIP, r);
    const shipping = subtotal2 > 120 && method === "Standard" ? 0 : rate;
    const tax = Math.round((subtotal2 - discount) * (20 / 120) * 100) / 100;
    const total = Math.round((subtotal2 - discount + shipping) * 100) / 100;
    const age = (TODAY - date) / 864e5;
    const roll = r();
    let pay = "Paid";
    let ship2 = age < 1.5 ? "Unfulfilled" : age < 3 ? "Packed" : age < 7 ? "Shipped" : "Delivered";
    if (roll > 0.94) {
      pay = "Refunded";
      ship2 = age < 6 ? "Cancelled" : "Returned";
    } else if (roll > 0.89) pay = "Partly refunded";
    else if (roll < 0.1 && age < 5) {
      pay = "Pending";
      ship2 = "Unfulfilled";
    }
    if (method === "Collect in store" && ship2 === "Shipped") ship2 = "Ready for pickup";
    const card = pay === "Pending" ? "Bank transfer" : D.pick(["Visa", "Mastercard", "Amex", "PayPal", "Apple Pay"], r);
    return {
      id: String(4931 - n),
      no: `#${4931 - n}`,
      date,
      who,
      lines,
      items: lines.reduce((s, l) => s + l.qty, 0),
      subtotal: subtotal2,
      discount,
      code: discount ? "WINTER10" : "",
      shipping,
      method,
      tax,
      total,
      pay,
      ship: ship2,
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
  var product = (id) => PRODUCTS.find((p) => p.id === id);
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var art = (p, size = "", t = p.colours?.[0]?.[2] || tone(p.i)) => html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p))}</span>`;
  var stars = (v) => html`<span class="stars" role="img" aria-label="${v.toFixed(1)} out of 5"
    >${[1, 2, 3, 4, 5].map((n) => html`<i class="${v >= n - 0.25 ? "on" : v >= n - 0.75 ? "half" : ""}"></i>`)}</span
  >`;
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

  // src/js/pages/cart.js
  var { dom: dom2, toast, enhance, states } = window.Ombri;
  var { $, $$, html: html2, render } = dom2;
  var FREE_FROM = 250;
  var SHIP2 = { standard: 6, express: 14, pickup: 0 };
  var TAX = 0.2;
  var CODES = {
    SPRING10: { label: "SPRING10, 10% off", off: (sub) => Math.round(sub * 10) / 100 },
    FREESHIP: { label: "FREESHIP, free standard delivery", ship: true }
  };
  var seq = 0;
  var line = (sku, vi = 0, qty = 1) => {
    const p = product(sku);
    return { id: ++seq, p, v: p.variants[Math.min(vi, p.variants.length - 1)], qty };
  };
  var cart = [line("NW-1042", 0, 1), line("NW-2210", 1, 2), line("NW-1219", 0, 1), line("NW-7019", 0, 3)];
  var later = [line("NW-3340", 0, 1)];
  var code = null;
  var each = (l) => l.v.price || l.p.price;
  var subtotal = () => cart.reduce((s, l) => s + each(l) * l.qty, 0);
  var count = () => cart.reduce((s, l) => s + l.qty, 0);
  var ship = () => $('[name="ctShip"]:checked').value;
  function stockNote(l) {
    const n = l.v.stock;
    if (n === 0) return html2`<span class="ct-stock is-out">Back in stock in about 2 weeks; it ships when it arrives</span>`;
    if (n < 6) return html2`<span class="ct-stock is-low">Only ${n} left</span>`;
    return html2`<span class="ct-stock">In stock, ships tomorrow</span>`;
  }
  var variantText = (l) => [l.v.colour, l.v.size === "One size" ? "" : l.v.size].filter(Boolean).join(" \xB7 ");
  function row(l, saved) {
    const max = Math.max(1, Math.min(10, l.v.stock || 10));
    return html2`<li class="ct-line" data-id="${l.id}">
    <a class="ct-pic" href="product.html?id=${l.p.id}" tabindex="-1" aria-hidden="true">${art(l.p, "art-lg", l.v.sw)}</a>
    <div class="ct-info">
      <a class="ct-name" href="product.html?id=${l.p.id}">${l.p.name}</a>
      <small>${variantText(l)}</small>
      ${saved ? html2`<span class="ct-stock">${money(each(l))}</span>` : stockNote(l)}
      <div class="ct-acts">
        ${saved ? html2`<button type="button" class="ct-act" data-ct="back">Move to cart</button>` : html2`<button type="button" class="ct-act" data-ct="later">Save for later</button>`}
        <button type="button" class="ct-act" data-ct="remove">Remove</button>
      </div>
    </div>
    ${saved ? "" : html2`<div class="stepper stepper-sm ct-qty" data-stepper>
              <button type="button" aria-label="One fewer ${l.p.name}">
                <svg class="ico-sm" aria-hidden="true"><use href="#i-minus"></use></svg>
              </button>
              <input type="number" min="1" max="${max}" value="${l.qty}" inputmode="numeric" aria-label="How many ${l.p.name}" />
              <button type="button" aria-label="One more ${l.p.name}">
                <svg class="ico-sm" aria-hidden="true"><use href="#i-plus"></use></svg>
              </button>
            </div>
            <div class="ct-price">
              <b class="tn" data-total>${money(each(l) * l.qty)}</b>
              <small class="tn">${l.qty > 1 ? `${money(each(l))} each` : ""}</small>
              ${l.p.compare ? html2`<span class="ct-was tn">${money(l.p.compare * l.qty)}</span>` : ""}
            </div>`}
  </li>`;
  }
  function drawLines() {
    render($("#ctLines"), ...cart.map((l) => row(l, false)));
    render($("#ctLater"), ...later.map((l) => row(l, true)));
    $("#ctLaterCard").hidden = !later.length;
    const empty = !cart.length;
    $("#ctEmpty").hidden = !empty;
    $("#ctLines").hidden = empty;
    $("#ctFree").hidden = empty;
    $("#ctClear").hidden = empty;
    if (empty)
      states.empty($("#ctEmpty"), {
        scene: "box",
        title: "Your cart is empty",
        text: later.length ? "Your saved items are below, ready to move back." : "Find something you like, and it waits here for you.",
        action: { label: "Browse the products", run: () => window.location.href = "products.html" }
      });
    enhance($("#ctLines"));
    totals();
  }
  function totals() {
    const sub = subtotal();
    const off = code && code.off ? code.off(sub) : 0;
    const after = sub - off;
    const freeStd = after >= FREE_FROM || code && code.ship;
    const way = ship();
    const delivery = way === "standard" && freeStd ? 0 : SHIP2[way];
    const total = cart.length ? after + delivery : 0;
    const tax = total - total / (1 + TAX);
    $("#ctSub").textContent = cart.length ? `${plural(count(), "item")}, kept for 7 days` : "Nothing in the cart yet";
    $("#ctStdP").textContent = freeStd ? "Free" : money(SHIP2.standard);
    const left = Math.max(0, FREE_FROM - after);
    $("#ctFreeT").textContent = left > 0 ? `Add ${money(left)} more for free standard delivery` : "Your order has free standard delivery";
    const pct = Math.min(100, Math.round(after / FREE_FROM * 100));
    const bar = $("#ctFreeBar");
    bar.setAttribute("aria-valuenow", String(pct));
    bar.firstElementChild.style.setProperty("width", `${pct}%`);
    $("#ctFree").classList.toggle("is-done", left === 0);
    render(
      $("#ctTot"),
      html2`<div>
      <dt>Subtotal</dt>
      <dd class="tn">${money(sub)}</dd>
    </div>`,
      off ? html2`<div class="is-off">
          <dt>Discount</dt>
          <dd class="tn">${money(-off)}</dd>
        </div>` : "",
      html2`<div>
      <dt>Delivery</dt>
      <dd class="tn">${cart.length ? delivery ? money(delivery) : "Free" : "\u2014"}</dd>
    </div>`,
      html2`<div class="is-total">
      <dt>Total</dt>
      <dd class="tn">${money(total)}</dd>
    </div>`,
      html2`<div class="is-tax">
      <dt>Includes tax</dt>
      <dd class="tn">${money(tax)}</dd>
    </div>`
    );
    $("#ctGo").disabled = !cart.length;
  }
  var find = (list, el) => list.find((l) => l.id === Number(el.closest(".ct-line").dataset.id));
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ct]");
    if (!b) return;
    const a = b.dataset.ct;
    const inCart = !!b.closest("#ctLines");
    const l = find(inCart ? cart : later, b);
    if (!l) return;
    const from = inCart ? cart : later;
    const at = from.indexOf(l);
    if (a === "remove") {
      from.splice(at, 1);
      drawLines();
      toast(`${l.p.name} removed`, {
        undo: () => {
          (inCart ? cart : later).splice(at, 0, l);
          drawLines();
        }
      });
    } else if (a === "later") {
      cart.splice(at, 1);
      later.unshift(l);
      drawLines();
      toast(`${l.p.name} saved for later`);
    } else if (a === "back") {
      later.splice(at, 1);
      cart.push(l);
      drawLines();
      toast(`${l.p.name} is back in your cart`);
    }
  });
  $("#ctLines").addEventListener("input", (e) => {
    if (!e.target.matches(".ct-qty input")) return;
    const l = find(cart, e.target);
    const max = Number(e.target.max);
    const n = Math.min(max, Math.max(1, Math.round(Number(e.target.value) || 1)));
    l.qty = n;
    const li = e.target.closest(".ct-line");
    $("[data-total]", li).textContent = money(each(l) * n);
    $(".ct-price small", li).textContent = n > 1 ? `${money(each(l))} each` : "";
    const was = $(".ct-was", li);
    if (was) was.textContent = money(l.p.compare * n);
    totals();
  });
  $("#ctLines").addEventListener("change", (e) => {
    if (e.target.matches(".ct-qty input")) e.target.value = String(find(cart, e.target).qty);
  });
  $("#ctClear").addEventListener("click", () => {
    const kept = cart;
    cart = [];
    drawLines();
    toast("Cart emptied", {
      undo: () => {
        cart = kept;
        drawLines();
      }
    });
  });
  $$('[name="ctShip"]').forEach((r2) => r2.addEventListener("change", totals));
  $("#ctCode").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = $("#ctCodeIn");
    const m = $("#ctCodeM");
    const value = input.value.trim().toUpperCase();
    m.classList.remove("is-ok", "is-bad");
    input.classList.remove("is-invalid", "is-valid");
    if (!value) {
      code = null;
      m.textContent = "";
    } else if (CODES[value]) {
      code = CODES[value];
      m.textContent = `Applied: ${code.label}`;
      m.classList.add("is-ok");
      input.classList.add("is-valid");
    } else {
      code = null;
      m.textContent = "That code isn\u2019t valid. Check the spelling, or try SPRING10.";
      m.classList.add("is-bad");
      input.classList.add("is-invalid");
    }
    input.setAttribute("aria-invalid", String(input.classList.contains("is-invalid")));
    totals();
  });
  $("#ctGo").addEventListener("click", () => toast("This is a sample: connect Check out to your own payment page"));
  var inCartSkus = new Set([...cart, ...later].map((l) => l.p.id));
  var cats = new Set(cart.map((l) => l.p.cat));
  var recs = PRODUCTS.filter((p) => p.status === "Active" && p.stock > 0 && !inCartSkus.has(p.id)).sort((a, b) => Number(cats.has(b.cat)) - Number(cats.has(a.cat))).slice(0, 8);
  render(
    $("#ctRecs"),
    html2`<section class="slider slider-4" data-slider aria-label="Suggested products">
    <ul class="slider-track list-unstyled mb-0">
      ${recs.map(
      (p) => productCard(
        p,
        html2`<button type="button" class="btn btn-soft-accent btn-sm ct-add" data-add="${p.id}" aria-label="Add ${p.name} to the cart">
            <svg class="ico-sm" aria-hidden="true"><use href="#i-plus"></use></svg>Add
          </button>`
      )
    )}
    </ul>
  </section>`
  );
  $$("#ctRecs .pcard").forEach((li) => li.classList.add("slider-item"));
  enhance($("#ctRecs"));
  $("#ctRecs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-add]");
    if (!b) return;
    const have = cart.find((l) => l.p.id === b.dataset.add);
    if (have) have.qty = Math.min(10, have.qty + 1);
    else cart.push(line(b.dataset.add));
    drawLines();
    toast(`${product(b.dataset.add).name} added to your cart`);
  });
  drawLines();
})();
