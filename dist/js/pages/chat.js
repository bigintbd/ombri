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
  var time = (d) => `${String(d.getHours()).padStart(2, "0")}:${String(d.getMinutes()).padStart(2, "0")}`;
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
  var TEAM = RAW2.map(([name, role2, team, place, status], i) => {
    const first = name.split(" ")[0];
    return {
      id: `u${i + 1}`,
      name,
      first,
      email: `${first.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()}@northwind.store`,
      role: role2,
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
  var role = (id) => ROLES.find((r2) => r2.id === id);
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
  var STATUS_LABEL = {
    online: "Online",
    away: "Away",
    busy: "Busy",
    offline: "Offline",
    invited: "Invited",
    suspended: "Suspended"
  };

  // src/js/apps/files.js
  var { dom: dom3, toast } = window.Ombri;
  var { $, html: html3, render, icon } = dom3;
  var FILE_ICON = { pdf: "file-text", image: "image", sheet: "file-spreadsheet" };
  var KIND = { pdf: "PDF document", image: "Picture", sheet: "Spreadsheet" };
  function saveFile(f) {
    const text2 = `Ombri sample attachment

${f.name} (${f.size}) is part of the demo data. In your app this button downloads the real file.
`;
    const url = URL.createObjectURL(new Blob([text2], { type: "text/plain;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: `${f.name}.txt` });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    toast(`${f.name} saved as a sample`);
  }
  function face2(f) {
    if (f.kind === "image") return html3`<div class="fp-img" aria-hidden="true"><i></i><i></i><i></i></div>`;
    if (f.kind === "sheet")
      return html3`<div class="fp-sheet" aria-hidden="true">
      ${Array.from({ length: 36 }, (_, i) => html3`<i class="${i < 6 ? "h" : ""}"></i>`)}
    </div>`;
    return html3`<div class="fp-doc" aria-hidden="true"><b></b>${Array.from({ length: 9 }, () => html3`<i></i>`)}</div>`;
  }
  function openFile(modal, f, from = "") {
    render(
      $(".modal-body", modal),
      html3`<div class="fp">
      <div class="fp-page">${face2(f)}</div>
      <div class="fp-meta">
        <span class="mail-fi ${f.kind}" aria-hidden="true">${icon(FILE_ICON[f.kind])}</span>
        <span class="fp-t"><b>${f.name}</b><small>${KIND[f.kind] || "File"} · ${f.size}${from ? ` \xB7 ${from}` : ""}</small></span>
      </div>
    </div>`
    );
    render($(".modal-title", modal), f.name);
    $("[data-file-save]", modal).onclick = () => saveFile(f);
    window.bootstrap.Modal.getOrCreateInstance(modal).show();
  }

  // src/js/apps/ui.js
  var { $: $2, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/chat.js
  var { dom: dom4, toast: toast2, shapes, initTips } = window.Ombri;
  var { $: $3, html: html4, render: render2, icon: icon2, esc } = dom4;
  var { Offcanvas, Modal } = window.bootstrap;
  var at = (daysAgo, h, m = 0) => new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - daysAgo, h, m);
  var NOW = at(0, 15, 4);
  var seq = 0;
  var msg = (by, date, text2, o = {}) => ({
    id: `x${++seq}`,
    by: person(by),
    at: date,
    text: text2,
    reacts: o.reacts || {},
    reply: o.reply || null,
    files: o.files || [],
    pic: o.pic || null,
    edited: false,
    gone: false
  });
  var R = (emoji, ...who) => ({ [emoji]: who });
  var CONVS = [
    {
      id: "mia",
      kind: "dm",
      who: person("u2"),
      unread: 2,
      msgs: [
        msg("u2", at(1, 9, 2), "Morning! Did you see the courier changed the collection to 15:00 on Monday?"),
        msg("u1", at(1, 9, 14), "Just saw it. That works, the warehouse finishes packing at 14:00 anyway."),
        msg("u2", at(1, 9, 15), "Perfect. I\u2019ll tell Tom.", { reacts: R("\u{1F44D}", "u1") }),
        msg("u1", at(1, 16, 40), "Can you look at the Christmas rota before it goes out? I put Jordan on the 28th but he asked to swap."),
        msg("u2", at(1, 16, 52), "Swapped him with Noor, she was happy to. Rota is in your inbox."),
        msg("u2", at(0, 8, 31), "The new linen throw photos came out really well", {
          pic: { tone: "sw-sand", label: "Linen throw on the sofa", of: "Wool throw" }
        }),
        msg("u2", at(0, 8, 32), "Shall I put them live today or wait for the January sale?")
      ]
    },
    {
      id: "warehouse",
      kind: "ch",
      name: "warehouse",
      about: "Picking, packing, stock counts and the loading bay",
      members: ["u1", "u2", "u7", "u8", "u3"],
      unread: 5,
      pin: null,
      msgs: [
        msg("u7", at(2, 7, 5), "Stock count is on Thursday from 07:00. Bring warm clothes, the heating in bay 3 is still broken \u{1F976}"),
        msg("u8", at(2, 7, 20), "Rotterdam will count on Friday instead, we have a delivery on Thursday.", { reacts: R("\u{1F44D}", "u7", "u1") }),
        msg("u7", at(1, 13, 10), "Packing list for Monday\u2019s collection", {
          files: [{ name: "Collection-21-Dec.xlsx", size: "38 KB", kind: "sheet" }]
        }),
        msg("u3", at(1, 13, 25), "The ash bookshelves are a week late, Fjordwood says the 6th now."),
        msg("u7", at(0, 9, 48), "64 parcels and 2 pallets ready for Monday \u{1F4E6}", { reacts: R("\u{1F389}", "u2", "u1", "u3") }),
        msg("u8", at(0, 10, 2), "We are out of the large boxes in Rotterdam, can Leeds send 200?"),
        msg("u7", at(0, 10, 9), "Sending 250 on Monday\u2019s van."),
        msg("u2", at(0, 11, 30), "One cedar candle arrived broken again. Can we add a second layer of paper around the jars?"),
        msg("u7", at(0, 11, 41), "Yes, starting today. I\u2019ll put a note on the packing table.", { reply: "prev", reacts: R("\u2764\uFE0F", "u2") })
      ]
    },
    {
      id: "jordan",
      kind: "dm",
      who: person("u5"),
      unread: 0,
      msgs: [
        msg("u5", at(3, 17, 2), "Weekend handover is in the support inbox. Nothing urgent."),
        msg("u1", at(3, 17, 10), "Thanks Jordan, have a good weekend!"),
        msg("u5", at(0, 12, 5), "A customer asked if we can wrap 60 candles for a corporate order. Can we?"),
        msg("u1", at(0, 12, 20), "Yes, give it a week. I\u2019ll answer the email.", { reacts: R("\u{1F64F}", "u5") })
      ]
    },
    {
      id: "support",
      kind: "ch",
      name: "support",
      about: "Customer questions, refunds and the help centre",
      members: ["u1", "u5", "u6", "u10", "u14"],
      unread: 0,
      muted: false,
      msgs: [
        msg("u6", at(1, 10, 0), "Three refunds over $200 are waiting for Alex."),
        msg("u10", at(1, 10, 6), "The returns template now says 30 days, not 14. Updated in the help centre too.", {
          reacts: R("\u{1F44D}", "u6", "u5")
        }),
        msg("u5", at(0, 9, 12), "Busy morning: 31 chats, average answer in 2 minutes \u{1F4AA}", { reacts: R("\u{1F525}", "u1", "u6") })
      ]
    },
    {
      id: "chloe",
      kind: "dm",
      who: person("u12"),
      unread: 1,
      msgs: [
        msg("u12", at(1, 10, 40), "Sent you the January sale emails. The last call one is my favourite.", {
          files: [{ name: "January-sale-emails.pdf", size: "1.8 MB", kind: "pdf" }]
        }),
        msg("u12", at(0, 14, 50), "Could you look today? The early access one needs to be scheduled by Wednesday.")
      ]
    },
    {
      id: "marketing",
      kind: "ch",
      name: "marketing",
      about: "Campaigns, the newsletter and social posts",
      members: ["u1", "u12", "u4", "u2"],
      unread: 0,
      msgs: [
        msg("u4", at(2, 15, 0), "Spring photos are done, 48 in all. Folder link is in the email.", {
          pic: { tone: "sw-moss", label: "Spring cover", of: "Terracotta planter" }
        }),
        msg("u12", at(2, 15, 20), "They look amazing \u{1F60D}")
      ]
    },
    {
      id: "kenji",
      kind: "dm",
      who: person("u11"),
      unread: 0,
      msgs: [
        msg("u11", at(3, 9, 30), "Checkout is 0.9 seconds faster on phones now."),
        msg("u1", at(3, 9, 35), "Brilliant work, thank you!", { reacts: R("\u{1F64C}", "u11") })
      ]
    },
    {
      id: "general",
      kind: "ch",
      name: "general",
      about: "Everyone at Northwind",
      members: TEAM.filter((p) => !["invited", "suspended"].includes(p.status)).map((p) => p.id),
      unread: 0,
      muted: true,
      msgs: [
        msg("u2", at(4, 12, 0), "Christmas lunch is on the 23rd at 13:00, the place by the canal \u{1F384}", {
          reacts: R("\u{1F389}", "u1", "u3", "u4", "u5", "u7")
        }),
        msg("u3", at(4, 12, 10), "I\u2019ll be back from Frankfurt that morning, save me a seat.")
      ]
    },
    {
      id: "leo",
      kind: "dm",
      who: person("u3"),
      unread: 0,
      msgs: [msg("u3", at(6, 11, 15), "Travel plan for the fair is in your inbox."), msg("u1", at(6, 11, 30), "Got it, looks good.")]
    },
    {
      id: "ben",
      kind: "dm",
      who: person("u9"),
      unread: 0,
      msgs: [
        msg("u9", at(1, 17, 5), "November VAT return is ready for you to check.", {
          files: [{ name: "VAT-return-November-2026.xlsx", size: "88 KB", kind: "sheet" }]
        })
      ]
    }
  ];
  CONVS.forEach(
    (c) => c.msgs.forEach((m, i) => {
      if (m.reply === "prev") m.reply = c.msgs[i - 1].id;
    })
  );
  CONVS.find((c) => c.id === "warehouse").pin = CONVS.find((c) => c.id === "warehouse").msgs[0].id;
  var ANSWERS = {
    u2: ["Great, thanks!", "On it.", "Let\u2019s go live today then \u{1F64C}", "Sounds good to me."],
    u5: ["Thanks!", "Will do.", "Perfect, I\u2019ll tell the customer."],
    u11: ["\u{1F44D}", "Happy to help.", "I\u2019ll look after lunch."],
    u7: ["Noted.", "Done \u2705"]
  };
  var EMOJI = [
    ["\u{1F44D}", "thumbs up"],
    ["\u2764\uFE0F", "heart"],
    ["\u{1F602}", "laughing"],
    ["\u{1F389}", "party"],
    ["\u{1F64C}", "raised hands"],
    ["\u{1F64F}", "thank you"],
    ["\u{1F525}", "fire"],
    ["\u{1F440}", "eyes"],
    ["\u2705", "done"],
    ["\u{1F60D}", "love it"],
    ["\u{1F60A}", "smile"],
    ["\u{1F914}", "thinking"],
    ["\u{1F605}", "phew"],
    ["\u{1F62C}", "awkward"],
    ["\u{1F976}", "cold"],
    ["\u{1F4AA}", "strong"],
    ["\u{1F4E6}", "parcel"],
    ["\u{1F69A}", "van"],
    ["\u{1F384}", "tree"],
    ["\u2615", "coffee"],
    ["\u{1F56F}\uFE0F", "candle"],
    ["\u{1F6CB}\uFE0F", "sofa"],
    ["\u{1F4A1}", "idea"],
    ["\u26A0\uFE0F", "warning"]
  ];
  var QUICK = ["\u{1F44D}", "\u2764\uFE0F", "\u{1F602}", "\u{1F389}"];
  var state = { open: null, chip: "all", q: "", quote: null, editing: null, uploads: [], find: [], findAt: -1, me: "on" };
  var chatEl = $3("#chat");
  var info = Offcanvas.getOrCreateInstance($3("#cInfo"));
  var narrow = () => window.matchMedia("(width < 768px)").matches;
  var title = (c) => c.kind === "dm" ? c.who.name : `#${c.name}`;
  var last = (c) => [...c.msgs].reverse().find((m) => !m.gone);
  var dayName = (d) => {
    const diff = Math.round(
      (new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5
    );
    if (diff === 0) return "Today";
    if (diff === 1) return "Yesterday";
    return d.toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });
  };
  var short = (d) => {
    const n = dayName(d);
    return n === "Today" ? time(d) : n === "Yesterday" ? "Yesterday" : d.toLocaleDateString("en-GB", { day: "numeric", month: "short" });
  };
  var chIcon = (c, size = "av-sm") => html4`<span class="av ${size} ch-hash" aria-hidden="true">${icon2("hash", "sm")}</span>`;
  var fileIcon = { pdf: "file-text", image: "image", sheet: "file-spreadsheet" };
  var preview = (m) => (m.text || (m.pic ? "Sent a picture" : m.files.length ? `Sent ${m.files[0].name}` : "")).replace(/\n/g, " ");
  var CHIPS = [
    ["all", "All", () => true],
    ["unread", "Unread", (c) => c.unread > 0],
    ["dm", "People", (c) => c.kind === "dm"],
    ["ch", "Channels", (c) => c.kind === "ch"]
  ];
  function drawList() {
    const q = fold(state.q.trim());
    const pool = CONVS.filter((c) => !q || fold(`${title(c)} ${c.kind === "dm" ? c.who.team : c.about}`).includes(q));
    const shown = pool.filter(CHIPS.find(([k]) => k === state.chip)[2]).sort((a, b) => last(b).at - last(a).at);
    const total = CONVS.filter((c) => !c.muted).reduce((s, c) => s + c.unread, 0);
    $3("#cUnread").textContent = total ? `${total} unread` : "All caught up";
    render2(
      $3("#cChips"),
      html4`${CHIPS.map(([k, label, test]) => html4`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">${label}<small>${pool.filter(test).length}</small></button>`)}`
    );
    const item = (c) => {
      const m = last(c);
      const mine = m.by === ME;
      return html4`<li>
      <button
        type="button"
        class="ch-conv ${c.unread ? "is-unread" : ""}"
        data-conv="${c.id}"
        aria-current="${state.open === c ? "true" : "false"}"
      >
        ${c.kind === "dm" ? face(c.who, "", true) : chIcon(c, "")}
        <span class="ch-ct"
          ><b
            >${title(c)}${c.muted ? html4`<span class="ch-muted">${icon2("bell-off")}<span class="visually-hidden">, muted</span></span>` : ""}</b
          ><time datetime="${m.at.toISOString()}">${short(m.at)}</time></span
        >
        <span class="ch-cp">${mine ? "You: " : c.kind === "ch" ? `${m.by.first}: ` : ""}${preview(m)}</span>
        ${c.unread ? html4`<span class="ch-badge ${c.muted ? "is-muted" : ""}">${c.unread}<span class="visually-hidden"> unread</span></span>` : ""}
      </button>
    </li>`;
    };
    const dms = shown.filter((c) => c.kind === "dm");
    const chs = shown.filter((c) => c.kind === "ch");
    render2(
      $3("#cConvs"),
      shown.length ? html4`${chs.length ? html4`<h3 class="ch-sec">Channels</h3>
                <ul class="ch-convs">
                  ${chs.map(item)}
                </ul>` : ""}${dms.length ? html4`<h3 class="ch-sec">Direct messages</h3>
                <ul class="ch-convs">
                  ${dms.map(item)}
                </ul>` : ""}` : html4`<div class="empty ch-none">
          <span class="empty-pic" data-scene="search"></span><b>No one by that name</b>
          <p>Start a new chat to talk to someone new.</p>
        </div>`
    );
    shapes.apply($3("#cConvs"));
  }
  $3("#cConvs").addEventListener("click", (e) => {
    const b = e.target.closest("[data-conv]");
    if (b) openConv(CONVS.find((c) => c.id === b.dataset.conv));
  });
  $3("#cChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]");
    if (!b) return;
    state.chip = b.dataset.chip;
    drawList();
    $3(`#cChips [data-chip="${state.chip}"]`).focus();
  });
  $3("#cQ").addEventListener("input", (e) => {
    state.q = e.target.value;
    drawList();
  });
  function openConv(c, focus = true) {
    const firstNew = c.unread ? c.msgs[c.msgs.length - c.unread].id : null;
    state.open = c;
    state.quote = null;
    state.editing = null;
    closeFind();
    c.unread = 0;
    chatEl.dataset.view = "main";
    history.replaceState(null, "", `#${c.id}`);
    drawList();
    drawHead();
    drawMsgs(firstNew);
    drawInfo();
    drawQuote();
    if (focus) $3(narrow() ? "#cTitle" : "#cText").focus();
  }
  function drawHead() {
    const c = state.open;
    render2($3("#cFace"), c.kind === "dm" ? face(c.who, "", true) : chIcon(c, ""));
    shapes.apply($3("#cFace"));
    $3("#cTitle").textContent = title(c);
    $3("#cSub").textContent = c.kind === "dm" ? `${STATUS_LABEL[c.who.status]}${c.who.status === "online" ? "" : `, last seen ${c.who.last.toLowerCase()}`} \xB7 ${role(c.who.role).name}` : `${plural(c.members.length, "member")} \xB7 ${c.about}`;
    $3("#cText").placeholder = `Message ${title(c)}`;
    $3("#cCall").hidden = c.kind === "ch";
    const pin = c.pin && c.msgs.find((m) => m.id === c.pin && !m.gone);
    $3("#cPin").hidden = !pin;
    if (pin) render2($3("#cPin"), html4`${icon2("pin")}<span><b>Pinned by ${pin.by === ME ? "you" : pin.by.first}</b> ${preview(pin)}</span>`);
  }
  function drawMsgs(firstNew = null) {
    const c = state.open;
    const out = [];
    let day = "";
    let prev = null;
    const terms = state.find.length ? fold($3("#cFind").value.trim()) : "";
    c.msgs.forEach((m) => {
      const d = dayName(m.at);
      if (d !== day) {
        out.push(html4`<li class="ch-day"><span>${d}</span></li>`);
        day = d;
        prev = null;
      }
      if (m.id === firstNew) out.push(html4`<li class="ch-new"><span>New messages</span></li>`);
      const mine = m.by === ME;
      const joined = prev && prev.by === m.by && m.at - prev.at < 6 * 6e4 && m.id !== firstNew;
      prev = m;
      const quote = m.reply && c.msgs.find((x) => x.id === m.reply);
      const text2 = m.gone ? "" : esc(m.text).replace(/\n/g, "<br>");
      const marked = terms && text2 ? text2.replace(new RegExp(`(${terms.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"), "<mark>$1</mark>") : text2;
      out.push(
        html4`<li
        class="ch-msg ${mine ? "is-me" : ""} ${joined ? "is-joined" : ""} ${m.gone ? "is-gone" : ""} ${state.find.includes(m.id) && state.find[state.findAt] === m.id ? "is-hit" : ""}"
        id="msg-${m.id}"
        data-msg="${m.id}"
      >
        ${joined || mine ? html4`<span class="ch-gap" aria-hidden="true"></span>` : face(m.by, "av-sm")}
        <div class="ch-b">
          ${joined ? "" : html4`<p class="ch-by"><b>${mine ? "You" : m.by.name}</b><time datetime="${m.at.toISOString()}">${time(m.at)}</time></p>`}
          ${quote && !m.gone ? html4`<button type="button" class="ch-q" data-jump="${quote.id}"><b>${quote.by === ME ? "You" : quote.by.first}</b><span>${quote.gone ? "Message deleted" : preview(quote)}</span></button>` : ""}
          ${m.gone ? html4`<p class="ch-t ch-del">${icon2("trash-2")}Message deleted</p>` : ""}
          ${m.text && !m.gone ? html4`<p class="ch-t">${dom4.raw(marked)}${m.edited ? html4`<small class="ch-ed">(edited)</small>` : ""}</p>` : ""}
          ${m.pic && !m.gone ? html4`<figure class="ch-pic art ${m.pic.tone}">
                  <span class="art-b"></span>${dom4.raw(drawing({ name: m.pic.of }))}
                  <figcaption>${m.pic.label}</figcaption>
                </figure>` : ""}
          ${m.files.length && !m.gone ? html4`<ul class="mail-files ch-files">
                  ${m.files.map(
          (f) => html4`<li>
                        <span class="mail-fi ${f.kind}" aria-hidden="true">${icon2(fileIcon[f.kind])}</span
                        ><button type="button" class="mail-fn" data-see="${f.name}"><b>${f.name}</b><small>${f.size}</small></button
                        ><button type="button" class="btn btn-light btn-icon btn-sm" data-get="${f.name}" aria-label="Download ${f.name}">
                          ${icon2("download")}
                        </button>
                      </li>`
        )}
                </ul>` : ""}
          ${Object.keys(m.reacts).length && !m.gone ? html4`<div class="ch-reacts">
                  ${Object.entries(m.reacts).map(
          ([e, who]) => html4`<button
                        type="button"
                        class="ch-react"
                        data-react="${e}"
                        aria-pressed="${who.includes(ME.id)}"
                        title="${who.map((id) => id === ME.id ? "You" : person(id).first).join(", ")}"
                      >
                        <span aria-hidden="true">${e}</span><b>${who.length}</b
                        ><span class="visually-hidden"
                          >: ${who.length} ${EMOJI.find(([x]) => x === e)?.[1] || "reactions"}. Add or remove yours.</span
                        >
                      </button>`
        )}
                </div>` : ""}
          ${mine && c.kind === "dm" && !m.gone && m === last(c) ? html4`<small class="ch-seen">${icon2(m.at < NOW ? "check-check" : "check")}${m.at < NOW ? "Seen" : "Sent"}</small>` : ""}
        </div>
        ${m.gone ? "" : html4`<div class="ch-acts" role="toolbar" aria-label="Message actions">
                ${QUICK.map((e) => html4`<button type="button" data-react="${e}" aria-label="React with ${EMOJI.find(([x]) => x === e)[1]}"><span aria-hidden="true">${e}</span></button>`)}
                <button type="button" data-act="reply" aria-label="Reply">${icon2("reply")}</button>
                <span class="dropdown">
                  <button type="button" data-bs-toggle="dropdown" aria-expanded="false" aria-label="More actions">
                    ${icon2("ellipsis")}
                  </button>
                  <span class="dropdown-menu dropdown-menu-end">
                    <button type="button" class="dropdown-item" data-act="copy">${icon2("copy")}Copy text</button>
                    <button type="button" class="dropdown-item" data-act="pin">
                      ${icon2(c.pin === m.id ? "pin-off" : "pin")}${c.pin === m.id ? "Unpin" : "Pin to the top"}
                    </button>
                    ${mine ? html4`<button type="button" class="dropdown-item" data-act="edit">${icon2("pencil")}Edit</button><button type="button" class="dropdown-item pop-danger" data-act="delete">${icon2("trash-2")}Delete</button>` : ""}
                  </span>
                </span>
              </div>`}
      </li>`
      );
    });
    render2($3("#cMsgs"), html4`${out}`);
    shapes.apply($3("#cMsgs"));
    const box = $3("#cMsgs");
    const target = firstNew ? $3(".ch-new", box) : null;
    box.scrollTop = target ? target.offsetTop - 24 : box.scrollHeight;
  }
  function drawInfo() {
    const c = state.open;
    const files = c.msgs.filter((m) => !m.gone).flatMap((m) => m.files.map((f) => ({ ...f, by: m.by, at: m.at })));
    const pics = c.msgs.filter((m) => m.pic && !m.gone);
    const head = c.kind === "dm" ? html4`<div class="ch-who">
          ${face(c.who, "av-xl", true)}<b>${c.who.name}</b><small>${role(c.who.role).name} · ${c.who.team}</small>
          <ul class="contact-list">
            <li>${icon2("mail")}<a href="mailto:${c.who.email}">${c.who.email}</a></li>
            <li>${icon2("map-pin")}<span>${c.who.place}</span></li>
            <li>
              ${icon2("clock")}<span>${STATUS_LABEL[c.who.status]}${c.who.status === "online" ? "" : `, ${c.who.last.toLowerCase()}`}</span>
            </li>
          </ul>
        </div>` : html4`<div class="ch-who">${chIcon(c, "av-xl")}<b>#${c.name}</b><small>${c.about}</small></div>
          <h3 class="side-h">Members <small>${c.members.length}</small></h3>
          <ul class="ppl-list">
            ${c.members.slice(0, 6).map((id) => {
      const p = person(id);
      return html4`<li>
                ${face(p, "av-sm", true)}<span class="mini-t"
                  ><b>${p === ME ? `${p.name} (you)` : p.name}</b><small>${role(p.role).name}</small></span
                >
              </li>`;
    })}
          </ul>
          ${c.members.length > 6 ? html4`<p class="ch-more">and ${plural(c.members.length - 6, "more person", "more people")}</p>` : ""}`;
    render2(
      $3("#cInfoB"),
      html4`${head}
      <div class="sw-rows">
        <div class="sw-row">
          <label for="cMute"><b>Mute</b><small>No sound or badge for new messages</small></label>
          <div class="form-check form-switch">
            <input class="form-check-input" type="checkbox" role="switch" id="cMute" ${c.muted ? dom4.raw("checked") : ""} />
          </div>
        </div>
      </div>
      <h3 class="side-h">Pictures <small>${pics.length}</small></h3>
      ${pics.length ? html4`<div class="ch-pics">${pics.map((m) => html4`<button type="button" class="art ${m.pic.tone}" data-jump="${m.id}" aria-label="Show ${m.pic.label}"><span class="art-b"></span>${dom4.raw(drawing({ name: m.pic.of }))}</button>`)}</div>` : html4`<p class="ch-more">No pictures yet</p>`}
      <h3 class="side-h">Files <small>${files.length}</small></h3>
      ${files.length ? html4`<ul class="mail-files ch-files">
              ${files.map(
        (f) => html4`<li>
                    <span class="mail-fi ${f.kind}" aria-hidden="true">${icon2(fileIcon[f.kind])}</span
                    ><span class="mail-fn"><b>${f.name}</b><small>${f.size} · ${f.by === ME ? "you" : f.by.first}</small></span>
                  </li>`
      )}
            </ul>` : html4`<p class="ch-more">No files yet</p>`}
      ${c.kind === "ch" ? html4`<button type="button" class="btn btn-outline-critical btn-sm w-100 mt-4" id="cLeave">${icon2("log-out")}Leave #${c.name}</button>` : ""}`
    );
    shapes.apply($3("#cInfoB"));
  }
  $3("#cInfoB").addEventListener("change", (e) => {
    if (e.target.id !== "cMute") return;
    state.open.muted = e.target.checked;
    drawList();
    toast2(e.target.checked ? `${title(state.open)} muted` : `${title(state.open)} unmuted`);
  });
  $3("#cInfoB").addEventListener("click", (e) => {
    const j = e.target.closest("[data-jump]");
    if (j) {
      info.hide();
      jump(j.dataset.jump);
    }
    if (e.target.closest("#cLeave")) {
      const c = state.open;
      const i = CONVS.indexOf(c);
      CONVS.splice(i, 1);
      info.hide();
      openConv(CONVS[0], false);
      toast2(`You left #${c.name}`, {
        undo: () => {
          CONVS.splice(i, 0, c);
          openConv(c, false);
        }
      });
    }
  });
  function jump(id) {
    const el = $3(`#msg-${id}`);
    if (!el) return;
    el.scrollIntoView({ block: "center", behavior: dom4.reducedMotion?.() ? "auto" : "smooth" });
    el.classList.add("is-flash");
    setTimeout(() => el.classList.remove("is-flash"), 1400);
  }
  var byId = (id) => state.open.msgs.find((m) => m.id === id);
  function react(m, e) {
    const who = m.reacts[e] || [];
    m.reacts[e] = who.includes(ME.id) ? who.filter((x) => x !== ME.id) : [...who, ME.id];
    if (!m.reacts[e].length) delete m.reacts[e];
    keep(() => drawMsgs());
  }
  function keep(fn) {
    const box = $3("#cMsgs");
    const top = box.scrollTop;
    fn();
    box.scrollTop = top;
  }
  $3("#cMsgs").addEventListener("click", (e) => {
    const li = e.target.closest("[data-msg]");
    if (!li) return;
    const m = byId(li.dataset.msg);
    const r2 = e.target.closest("[data-react]");
    const a = e.target.closest("[data-act]");
    const j = e.target.closest("[data-jump]");
    const g = e.target.closest("[data-get]");
    const see = e.target.closest("[data-see]");
    if (g) return saveFile(m.files.find((f) => f.name === g.dataset.get));
    if (see)
      return openFile(
        $3("#cFileBox"),
        m.files.find((f) => f.name === see.dataset.see),
        `from ${m.by.first} at ${time(m.at)}`
      );
    if (j) return jump(j.dataset.jump);
    if (r2) return react(m, r2.dataset.react);
    if (!a) return;
    const c = state.open;
    if (a.dataset.act === "reply") {
      state.quote = m;
      state.editing = null;
      drawQuote();
      $3("#cText").focus();
    } else if (a.dataset.act === "copy") {
      navigator.clipboard?.writeText(m.text).catch(() => {
      });
      toast2("Text copied");
    } else if (a.dataset.act === "pin") {
      c.pin = c.pin === m.id ? null : m.id;
      drawHead();
      keep(() => drawMsgs());
      toast2(c.pin ? "Pinned to the top" : "Unpinned");
    } else if (a.dataset.act === "edit") startEdit(m);
    else if (a.dataset.act === "delete") {
      m.gone = true;
      keep(() => drawMsgs());
      drawList();
      drawHead();
      toast2("Message deleted", {
        undo: () => {
          m.gone = false;
          keep(() => drawMsgs());
          drawList();
          drawHead();
        }
      });
    }
  });
  $3("#cPin").addEventListener("click", () => jump(state.open.pin));
  var text = $3("#cText");
  function drawQuote() {
    const q = state.quote || state.editing;
    $3("#cQuote").hidden = !q;
    if (q)
      render2(
        $3("#cQuoteT"),
        html4`${icon2(state.editing ? "pencil" : "corner-up-left")}<b
          >${state.editing ? "Editing your message" : `Replying to ${q.by === ME ? "yourself" : q.by.first}`}</b
        ><span>${preview(q)}</span>`
      );
  }
  function startEdit(m) {
    state.editing = m;
    state.quote = null;
    text.value = m.text;
    text.dispatchEvent(new Event("input", { bubbles: true }));
    drawQuote();
    text.focus();
  }
  $3("#cQuoteX").addEventListener("click", () => {
    if (state.editing) {
      text.value = "";
      text.dispatchEvent(new Event("input", { bubbles: true }));
    }
    state.quote = null;
    state.editing = null;
    drawQuote();
    text.focus();
  });
  function drawUploads() {
    render2(
      $3("#cUp"),
      html4`${state.uploads.map(
        (f, i) => html4`<li>
          <span class="mail-fi ${f.kind}" aria-hidden="true">${icon2(fileIcon[f.kind])}</span
          ><span class="mail-fn"><b>${f.name}</b><small>${f.size}</small></span
          ><button type="button" class="btn btn-light btn-icon btn-sm" data-unup="${i}" aria-label="Remove ${f.name}">${icon2("x")}</button>
        </li>`
      )}`
    );
  }
  $3("#cFile").addEventListener("change", (e) => {
    [...e.target.files].forEach((f) => {
      const kind = f.type.startsWith("image") ? "image" : /sheet|excel|csv/.test(f.type) ? "sheet" : "pdf";
      state.uploads.push({
        name: f.name,
        size: f.size > 1e6 ? `${(f.size / 1e6).toFixed(1)} MB` : `${Math.max(1, Math.round(f.size / 1e3))} KB`,
        kind
      });
    });
    e.target.value = "";
    drawUploads();
  });
  $3("#cUp").addEventListener("click", (e) => {
    const b = e.target.closest("[data-unup]");
    if (!b) return;
    state.uploads.splice(Number(b.dataset.unup), 1);
    drawUploads();
    text.focus();
  });
  render2(
    $3("#cEmoji"),
    html4`${EMOJI.map(([e, name]) => html4`<button type="button" data-emoji="${e}" aria-label="${name}"><span aria-hidden="true">${e}</span></button>`)}`
  );
  $3("#cEmoji").addEventListener("click", (e) => {
    const b = e.target.closest("[data-emoji]");
    if (!b) return;
    const s = text.selectionStart ?? text.value.length;
    text.value = text.value.slice(0, s) + b.dataset.emoji + text.value.slice(text.selectionEnd ?? s);
    text.dispatchEvent(new Event("input", { bubbles: true }));
    text.focus();
    text.setSelectionRange(s + b.dataset.emoji.length, s + b.dataset.emoji.length);
  });
  var clock = 0;
  var nextTime = () => new Date(NOW.getTime() + ++clock * 6e4);
  function send() {
    const c = state.open;
    const value = text.value.trim();
    if (state.editing) {
      if (!value) return;
      state.editing.text = value;
      state.editing.edited = true;
      state.editing = null;
    } else {
      if (!value && !state.uploads.length) return;
      c.msgs.push({ ...msg("u1", nextTime(), value, { files: state.uploads.slice() }), reply: state.quote?.id || null });
      state.quote = null;
      state.uploads = [];
      answer(c);
    }
    text.value = "";
    text.dispatchEvent(new Event("input", { bubbles: true }));
    drawQuote();
    drawUploads();
    drawMsgs();
    drawList();
    drawInfo();
  }
  var typing;
  function answer(c) {
    if (c.kind !== "dm" || c.who.status !== "online" || !ANSWERS[c.who.id]) return;
    clearTimeout(typing);
    typing = setTimeout(() => {
      if (state.open !== c) return;
      render2($3("#cTyping"), html4`<span class="ch-dots" aria-hidden="true"><i></i><i></i><i></i></span>${c.who.first} is typing…`);
      typing = setTimeout(() => {
        $3("#cTyping").textContent = "";
        const list = ANSWERS[c.who.id];
        c.msgs.push(msg(c.who.id, nextTime(), list[c.msgs.length % list.length]));
        if (state.open === c) drawMsgs();
        else c.unread += 1;
        drawList();
      }, 1600);
    }, 700);
  }
  $3("#cForm").addEventListener("submit", (e) => {
    e.preventDefault();
    send();
  });
  text.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
      e.preventDefault();
      send();
    } else if (e.key === "ArrowUp" && !text.value) {
      const mine = [...state.open.msgs].reverse().find((m) => m.by === ME && !m.gone && m.text);
      if (mine) {
        e.preventDefault();
        startEdit(mine);
      }
    } else if (e.key === "Escape" && (state.quote || state.editing)) $3("#cQuoteX").click();
  });
  function closeFind() {
    $3("#cFindBar").hidden = true;
    $3("#cFindOn").setAttribute("aria-expanded", "false");
    $3("#cFind").value = "";
    state.find = [];
    state.findAt = -1;
    $3("#cFindN").textContent = "";
  }
  $3("#cFindOn").addEventListener("click", () => {
    const on = $3("#cFindBar").hidden;
    if (!on) {
      closeFind();
      keep(() => drawMsgs());
      return;
    }
    $3("#cFindBar").hidden = false;
    $3("#cFindOn").setAttribute("aria-expanded", "true");
    $3("#cFind").focus();
  });
  $3("#cFindOff").addEventListener("click", () => {
    closeFind();
    keep(() => drawMsgs());
    $3("#cFindOn").focus();
  });
  function findGo(step) {
    if (!state.find.length) return;
    state.findAt = (state.findAt + step + state.find.length) % state.find.length;
    $3("#cFindN").textContent = `${state.findAt + 1} of ${state.find.length}`;
    keep(() => drawMsgs());
    jump(state.find[state.findAt]);
  }
  $3("#cFind").addEventListener("input", (e) => {
    const q = fold(e.target.value.trim());
    state.find = q ? state.open.msgs.filter((m) => !m.gone && fold(m.text).includes(q)).map((m) => m.id) : [];
    state.findAt = state.find.length - 1;
    $3("#cFindN").textContent = q ? state.find.length ? `${state.find.length} of ${state.find.length}` : "No matches" : "";
    keep(() => drawMsgs());
    if (state.find.length) jump(state.find[state.findAt]);
  });
  $3("#cFind").addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      findGo(e.shiftKey ? 1 : -1);
    } else if (e.key === "Escape") $3("#cFindOff").click();
  });
  $3("#cFindPrev").addEventListener("click", () => findGo(-1));
  $3("#cFindNext").addEventListener("click", () => findGo(1));
  $3("#cBack").addEventListener("click", () => {
    const id = state.open.id;
    chatEl.dataset.view = "list";
    $3(`[data-conv="${id}"]`)?.focus();
  });
  var call = { kind: "voice", conv: null, live: false, secs: 0, ring: 0, tick: 0 };
  var callBox = $3("#cCallBox");
  var mmss = (n) => `${String(Math.floor(n / 60)).padStart(2, "0")}:${String(n % 60).padStart(2, "0")}`;
  var spoken = (n) => n < 60 ? `${n} s` : `${Math.floor(n / 60)} min ${n % 60} s`;
  function setPressed(b, on, onLabel, offLabel, onIcon, offIcon) {
    b.setAttribute("aria-pressed", String(on));
    render2($3("span", b), on ? onLabel : offLabel);
    $3("use", b).setAttribute("href", `#i-${on ? onIcon : offIcon}`);
  }
  function startCall(kind) {
    const c = state.open;
    if (!c) return;
    clearTimeout(call.ring);
    clearInterval(call.tick);
    Object.assign(call, { kind, conv: c, live: false, secs: 0 });
    const people = c.kind === "dm" ? [c.who] : c.members.map(person).filter((p) => p && p !== ME);
    callBox.dataset.kind = kind;
    callBox.classList.remove("is-live", "is-missed");
    render2(
      $3("#ccWho"),
      c.kind === "dm" ? html4`<span class="ch-call-ring">${face(c.who, "av-xxl")}</span>` : html4`<span class="avs avs-lg">${people.slice(0, 4).map((p) => face(p, "av-lg"))}</span
          >${people.length > 4 ? html4`<small>and ${people.length - 4} more</small>` : ""}`
    );
    render2($3("#ccGrid"), html4`${people.slice(0, 6).map((p) => html4`<div class="ch-tile">${face(p, "av-xl")}<span>${p.first}</span></div>`)}`);
    $3("#ccGrid").hidden = true;
    $3("#ccSelf").hidden = true;
    render2($3("#ccName"), `${kind === "video" ? "Video call" : "Call"} with ${title(c)}`);
    render2($3("#ccState"), c.kind === "dm" ? `Calling ${c.who.first}\u2026` : `Calling ${plural(people.length, "person", "people")}\u2026`);
    $3("#ccCam").hidden = kind !== "video";
    $3("#ccShare").hidden = kind !== "video";
    $3("#ccHand").hidden = c.kind === "dm";
    setPressed($3("#ccMute"), false, "Unmute", "Mute", "mic-off", "mic");
    setPressed($3("#ccCam"), true, "Camera", "Camera off", "video", "video-off");
    setPressed($3("#ccShare"), false, "Stop sharing", "Share screen", "monitor-up", "monitor");
    setPressed($3("#ccHand"), false, "Lower hand", "Raise hand", "hand", "hand");
    $3("#ccMiss").hidden = true;
    $3(".ch-call-ctl").hidden = false;
    Modal.getOrCreateInstance(callBox).show();
    const answers = c.kind === "ch" || ["online", "away"].includes(c.who.status);
    call.ring = setTimeout(answers ? connect : missed, answers ? 2400 : 5200);
  }
  function connect() {
    call.live = true;
    callBox.classList.add("is-live");
    if (call.kind === "video") {
      $3("#ccGrid").hidden = false;
      $3("#ccSelf").hidden = false;
    }
    render2($3("#ccState"), mmss(0));
    call.tick = setInterval(() => {
      call.secs += 1;
      render2($3("#ccState"), mmss(call.secs));
    }, 1e3);
  }
  function missed() {
    callBox.classList.add("is-missed");
    render2(
      $3("#ccState"),
      `${call.conv.who.first} didn\u2019t answer. ${STATUS_LABEL[call.conv.who.status]}, last seen ${call.conv.who.last.toLowerCase()}.`
    );
    $3(".ch-call-ctl").hidden = true;
    $3("#ccMiss").hidden = false;
    $3("#ccRetry").focus();
    call.conv.msgs.push(msg("u1", nextTime(), `Missed ${call.kind} call`));
    if (state.open === call.conv) drawMsgs();
    drawList();
  }
  function endCall(say = true) {
    clearTimeout(call.ring);
    clearInterval(call.tick);
    Modal.getOrCreateInstance(callBox).hide();
    if (call.live) {
      call.conv.msgs.push(msg("u1", nextTime(), `${call.kind === "video" ? "Video call" : "Call"} \xB7 ${spoken(call.secs)}`));
      if (state.open === call.conv) drawMsgs();
      drawList();
      if (say) toast2(`Call ended after ${spoken(call.secs)}`);
    } else if (say && !callBox.classList.contains("is-missed")) toast2("Call cancelled");
    call.live = false;
  }
  $3("#cCall").addEventListener("click", () => startCall("voice"));
  $3("#cVideo").addEventListener("click", () => startCall("video"));
  $3("#ccEnd").addEventListener("click", () => endCall());
  $3("#ccRetry").addEventListener("click", () => startCall(call.kind));
  $3("#ccWrite").addEventListener("click", () => {
    endCall(false);
    $3("#cText").focus();
  });
  $3("#ccMute").addEventListener("click", (e) => {
    const b = e.currentTarget;
    setPressed(b, b.getAttribute("aria-pressed") !== "true", "Unmute", "Mute", "mic-off", "mic");
  });
  $3("#ccCam").addEventListener("click", (e) => {
    const b = e.currentTarget;
    const on = b.getAttribute("aria-pressed") !== "true";
    setPressed(b, on, "Camera", "Camera off", "video", "video-off");
    $3("#ccSelf").classList.toggle("is-off", !on);
  });
  $3("#ccShare").addEventListener("click", (e) => {
    const b = e.currentTarget;
    const on = b.getAttribute("aria-pressed") !== "true";
    setPressed(b, on, "Stop sharing", "Share screen", "monitor-up", "monitor");
    callBox.classList.toggle("is-sharing", on);
  });
  $3("#ccHand").addEventListener("click", (e) => {
    const b = e.currentTarget;
    const on = b.getAttribute("aria-pressed") !== "true";
    setPressed(b, on, "Lower hand", "Raise hand", "hand", "hand");
    if (on) toast2("Everyone on the call can see your hand is up");
  });
  callBox.addEventListener("shown.bs.modal", () => {
    shapes.apply(callBox);
    $3("#ccEnd").focus();
  });
  var ME_TEXT = { on: "Online", away: "Away", busy: "Do not disturb", off: "Offline" };
  $3("#cMeMenu").addEventListener("click", (e) => {
    const b = e.target.closest("[data-me]");
    if (!b) return;
    state.me = b.dataset.me;
    $3("#cMeBtn .ch-me-dot").className = `ch-me-dot ${state.me}`;
    $3("#cMeTxt").textContent = ME_TEXT[state.me];
    toast2(state.me === "busy" ? "Notifications paused until you switch back" : `You now show as ${ME_TEXT[state.me].toLowerCase()}`);
  });
  render2(
    $3("#cNewWho"),
    html4`${TEAM.filter((p) => p !== ME && !["invited", "suspended"].includes(p.status)).map((p) => html4`<option value="${p.id}">${p.name} · ${role(p.role).name}</option>`)}`
  );
  $3("#cNewForm").addEventListener("change", (e) => {
    if (e.target.name !== "kind") return;
    const ch = e.target.value === "ch";
    $3("#cNewDm").hidden = ch;
    $3("#cNewCh").hidden = !ch;
    $3("#cNewName").required = ch;
    $3("#cNewName").pattern = ch ? "[a-z0-9\\-]+" : "";
  });
  $3("#cNewForm").addEventListener("ombri:valid", () => {
    Modal.getOrCreateInstance($3("#cNew")).hide();
    let c;
    if ($3("#cKindCh").checked) {
      const name = $3("#cNewName").value.trim().toLowerCase();
      c = CONVS.find((x) => x.kind === "ch" && x.name === name);
      if (!c) {
        c = {
          id: `ch-${name}`,
          kind: "ch",
          name,
          about: $3("#cNewAbout").value.trim() || "A new channel",
          members: ["u1"],
          unread: 0,
          msgs: [msg("u1", nextTime(), `Created #${name}`)]
        };
        CONVS.unshift(c);
      }
    } else {
      const p = person($3("#cNewWho").value);
      c = CONVS.find((x) => x.kind === "dm" && x.who === p);
      if (!c) {
        c = { id: p.id, kind: "dm", who: p, unread: 0, msgs: [msg("u1", nextTime(), `Hi ${p.first} \u{1F44B}`)] };
        CONVS.unshift(c);
      }
    }
    openConv(c);
  });
  drawList();
  initTips($3("#chat"));
  var start = CONVS.find((c) => c.id === window.location.hash.slice(1));
  if (start) openConv(start, false);
  else if (!narrow()) openConv(CONVS[0], false);
})();
