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
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var art = (p, size = "", t = p.colours?.[0]?.[2] || tone(p.i)) => html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p))}</span>`;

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

  // src/js/pages/activity.js
  var { dom: dom3, toast, shapes } = window.Ombri;
  var { $, $$, html: html3, render, icon, fmt } = dom3;
  var H = 36e5;
  var at = (h) => new Date(TODAY.getTime() + 17 * H - h * H);
  var pics = (...skus) => skus.map((s) => PRODUCTS.find((p) => p.sku === s) || PRODUCTS[0]);
  var POSTS = [
    {
      id: "p8",
      by: "u12",
      h: 1.5,
      news: true,
      text: "The spring catalogue shoot is booked for January 14 and 15 at the Leeds studio. If you would like a product in it, add it to the shared list by Friday. #spring",
      likes: 24,
      comments: [
        ["u4", "Adding the new linen range now.", 1],
        ["u2", "Can we include the ceramic bowls? They sold out twice in December.", 0.6]
      ]
    },
    {
      id: "p7",
      by: "u7",
      h: 3,
      text: "Rotterdam packed 412 orders yesterday, our best day so far. Thank you to everyone who stayed late. #warehouse #team",
      photos: pics("NW-3301", "NW-1042", "NW-7004"),
      likes: 41,
      comments: [["u1", "Brilliant work, team. Lunch is on me on Monday.", 2.4]]
    },
    {
      id: "p6",
      by: "u5",
      h: 5,
      text: "Which hours should the holiday support desk keep between December 27 and January 2? #support",
      poll: {
        q: "Holiday support hours",
        opts: [
          ["9 to 5", 14],
          ["10 to 4", 9],
          ["Mornings only", 3]
        ],
        voted: null
      },
      likes: 6,
      comments: []
    },
    {
      id: "p5",
      by: "u3",
      h: 26,
      text: "Samples from the Porto linen mill arrived. The oat and moss colours are lovely in daylight; the clay one runs darker than the swatch. #buying #spring",
      photos: pics("NW-1042", "NW-1088"),
      likes: 18,
      comments: [
        ["u12", "The moss would be great for the spring shoot.", 25],
        ["u3", "Agreed, I will ask for 40 more metres.", 24.5]
      ]
    },
    {
      id: "p4",
      by: "u1",
      h: 30,
      news: true,
      text: "From January we close the store at 3 pm on the last Friday of each month, so everyone gets an early start to the weekend. #team",
      likes: 63,
      comments: [["u10", "This is the best news of the week.", 29]]
    },
    {
      id: "p3",
      by: "u11",
      h: 50,
      text: "The new order search is live. Search by postcode, product name or the last four digits of a card. Tell me what you would like it to find next. #product #support",
      likes: 15,
      comments: []
    },
    {
      id: "p2",
      by: "u4",
      h: 74,
      text: "Our gift guide went out to 18,400 subscribers this morning. 41% opened it in the first two hours. #marketing #spring",
      photos: pics("NW-1203"),
      likes: 22,
      comments: []
    }
  ];
  var seq = 0;
  var posts = POSTS.map((p) => ({
    ...p,
    at: at(p.h),
    liked: false,
    saved: false,
    open: false,
    comments: p.comments.map(([by, text2, h]) => ({ id: `c${seq += 1}`, by, text: text2, at: at(h) }))
  }));
  var following = /* @__PURE__ */ new Set(["u2", "u3", "u7", "u12"]);
  var SUGGEST = ["u5", "u11", "u10", "u9"];
  var SOON = [
    { d: 22, icon: "cake", t: "Sara Patel\u2019s birthday", s: "Thursday" },
    { d: 23, icon: "party-popper", t: "Leo Kim, 3 years at Northwind", s: "Friday" },
    { d: 24, icon: "calendar", t: "Store closes at 3 pm", s: "Christmas Eve" },
    { d: 27, icon: "users", t: "Holiday support desk starts", s: "Jordan and Noor" }
  ];
  var state = { show: "all", tag: "" };
  var tagsOf = (p) => [...p.text.matchAll(/#(\w+)/g)].map((m) => m[1]);
  function ago(d) {
    const m = Math.round((at(0) - d) / 6e4);
    if (m < 1) return "Just now";
    if (m < 60) return `${m} min ago`;
    if (m < 60 * 24) return `${Math.round(m / 60)} h ago`;
    return when(d);
  }
  function body(text2) {
    return text2.split(/(#\w+)/g).map(
      (part) => part.startsWith("#") ? html3`<button type="button" class="af-hash" data-tag="${part.slice(1)}">${part}</button>` : part
    );
  }
  function poll(p) {
    const total = p.poll.opts.reduce((s, [, n]) => s + n, 0);
    const done = p.poll.voted !== null;
    return html3`<fieldset class="af-vote ${done ? "is-done" : ""}">
    <legend class="visually-hidden">${p.poll.q}</legend>
    ${p.poll.opts.map(
      ([label, n], k) => done ? html3`<div class="af-opt ${p.poll.voted === k ? "is-mine" : ""}" data-var-w="${n / total * 100}%">
            <span>${label}${p.poll.voted === k ? html3` <small>Your vote</small>` : ""}</span
            ><b class="num">${Math.round(n / total * 100)}%</b>
          </div>` : html3`<button type="button" class="af-opt" data-vote="${k}">${label}</button>`
    )}
    <small class="af-vote-n">${plural(total, "vote")}${done ? "" : " so far"}</small>
  </fieldset>`;
  }
  function comments(p) {
    return html3`<div class="af-com" id="afC-${p.id}">
    <ul class="list-unstyled mb-0">
      ${p.comments.map((c) => {
      const who = person(c.by);
      return html3`<li class="af-c">
          ${face(who, "av-sm")}
          <div class="af-c-b">
            <p><b>${who.name}</b> ${c.text}</p>
            <small>${ago(c.at)}</small>
          </div>
        </li>`;
    })}
    </ul>
    <form class="af-reply" data-reply="${p.id}" novalidate>
      ${face(ME, "av-sm")}
      <label class="visually-hidden" for="afR-${p.id}">Write a comment</label>
      <input type="text" class="form-control" id="afR-${p.id}" placeholder="Write a comment" maxlength="300" autocomplete="off" />
      <button type="submit" class="btn btn-icon btn-ghost" aria-label="Send comment">${icon("send")}</button>
    </form>
  </div>`;
  }
  function post(p) {
    const who = person(p.by);
    return html3`<article class="card af-post" data-id="${p.id}" aria-labelledby="afH-${p.id}">
    <header class="af-head">
      ${face(who, "av-md")}
      <div class="af-head-t">
        <h3 id="afH-${p.id}">
          ${who.name}${p.news ? html3` <span class="badge rounded-pill badge-soft-primary">${icon("megaphone")}Announcement</span>` : ""}
        </h3>
        <small
          >${role(who.role).name} · ${who.team} ·
          <time datetime="${p.at.toISOString()}">${ago(p.at)}</time>${p.who && p.who !== "Everyone" ? ` \xB7 ${p.who}` : ""}</small
        >
      </div>
      <button
        type="button"
        class="btn btn-icon btn-ghost af-save"
        data-act="save"
        aria-pressed="${String(p.saved)}"
        aria-label="Save post"
        data-tip="Save"
      >
        ${icon("bookmark")}
      </button>
    </header>
    <p class="af-text">${body(p.text)}</p>
    ${p.photos ? html3`<div class="af-pics af-pics-${Math.min(p.photos.length, 3)}">${p.photos.map((x) => art(x, "art-xl af-pic"))}</div>` : ""}
    ${p.poll ? poll(p) : ""}
    <div class="af-acts">
      <button type="button" class="af-act af-like" data-act="like" aria-pressed="${String(p.liked)}">
        ${icon("heart")}<span>${fmt(p.likes + (p.liked ? 1 : 0))}</span><span class="visually-hidden"> likes</span>
      </button>
      <button type="button" class="af-act" data-act="comment" aria-expanded="${String(p.open)}" aria-controls="afC-${p.id}">
        ${icon("message-circle")}<span>${fmt(p.comments.length)}</span><span class="visually-hidden"> comments</span>
      </button>
      <button type="button" class="af-act" data-act="share">${icon("share-2")}Share</button>
    </div>
    ${p.open ? comments(p) : ""}
  </article>`;
  }
  function list() {
    return posts.filter((p) => {
      if (state.tag && !tagsOf(p).includes(state.tag)) return false;
      if (state.show === "following") return following.has(p.by) || p.by === ME.id;
      if (state.show === "news") return p.news;
      if (state.show === "photos") return Boolean(p.photos);
      return true;
    });
  }
  function paint() {
    const seen = list();
    render(
      $("#afFeed"),
      seen.length ? html3`${seen.map(post)}` : html3`<div class="card af-none">
          <p>No posts here yet.</p>
          <button type="button" class="btn btn-outline-neutral btn-sm" data-act="reset">Show everything</button>
        </div>`
    );
    const topic = $("#afTopic");
    topic.hidden = !state.tag;
    if (state.tag)
      render(
        topic,
        html3`Posts about <b>#${state.tag}</b
        ><button type="button" class="btn btn-icon btn-ghost btn-sm" data-act="untag" aria-label="Show every topic">${icon("x")}</button>`
      );
    shapes.apply($("#afFeed"));
    drawTags();
  }
  function drawMe() {
    render($("#afMe"), face(ME, "av-md"));
    const mine = posts.filter((p) => p.by === ME.id).length;
    render(
      $("#afMeCard"),
      html3`${face(ME, "av-lg")}
      <h2 id="afMeH">${ME.name}</h2>
      <p>${role(ME.role).name} · ${ME.place}</p>
      <dl class="af-me-figs">
        <div>
          <dt>Posts</dt>
          <dd>${mine}</dd>
        </div>
        <div>
          <dt>Following</dt>
          <dd>${following.size}</dd>
        </div>
        <div>
          <dt>Followers</dt>
          <dd>${TEAM.length - 3}</dd>
        </div>
      </dl>`
    );
  }
  function drawTags() {
    const count = {};
    posts.forEach((p) => tagsOf(p).forEach((t) => count[t] = (count[t] || 0) + 1 + p.likes / 50));
    const top = Object.entries(count).sort((a, b) => b[1] - a[1]).slice(0, 7);
    render(
      $("#afTags"),
      html3`${top.map(([t]) => {
        const n = posts.filter((p) => tagsOf(p).includes(t)).length;
        return html3`<li>
        <button type="button" class="af-tag" data-tag="${t}" aria-pressed="${String(state.tag === t)}">
          ${icon("hash")}<span>${t}</span><small>${plural(n, "post")}</small>
        </button>
      </li>`;
      })}`
    );
  }
  function drawPeople() {
    render(
      $("#afPeople"),
      html3`${SUGGEST.map((id) => {
        const p = person(id);
        const on = following.has(id);
        return html3`<li class="af-person">
        ${face(p, "av-md", true)}
        <span class="af-person-t"><b>${p.name}</b><small>${role(p.role).name} · ${p.team}</small></span>
        <button
          type="button"
          class="btn btn-sm ${on ? "btn-neutral" : "btn-outline-neutral"}"
          data-follow="${id}"
          aria-pressed="${String(on)}"
        >
          ${icon(on ? "user-check" : "user-plus")}${on ? "Following" : "Follow"}<span class="visually-hidden"> ${p.name}</span>
        </button>
      </li>`;
      })}`
    );
    shapes.apply($("#afPeople"));
  }
  render(
    $("#afSoon"),
    html3`${SOON.map(
      (s) => html3`<li>
        <span class="pj-date"><b>${s.d}</b><small>Dec</small></span>
        <span class="rec"
          ><span><b>${s.t}</b><small>${s.s}</small></span></span
        >
        <span class="dated-when af-soon-ic">${icon(s.icon)}</span>
      </li>`
    )}`
  );
  var find = (el) => posts.find((p) => p.id === el.closest("[data-id]")?.dataset.id);
  function refocus(id, sel) {
    $(`[data-id="${id}"] ${sel}`)?.focus();
  }
  $("#afFeed").addEventListener("click", (e) => {
    const tag = e.target.closest("[data-tag]");
    if (tag) {
      state.tag = tag.dataset.tag;
      paint();
      $("#afTopic").querySelector("button").focus();
      return;
    }
    const vote = e.target.closest("[data-vote]");
    if (vote) {
      const p2 = find(vote);
      p2.poll.voted = Number(vote.dataset.vote);
      p2.poll.opts[p2.poll.voted][1] += 1;
      paint();
      toast("Thanks, your vote is in");
      refocus(p2.id, '[data-act="like"]');
      return;
    }
    const b = e.target.closest("[data-act]");
    if (!b) return;
    const act = b.dataset.act;
    if (act === "reset") {
      state.show = "all";
      state.tag = "";
      $("#afShowAll").checked = true;
      paint();
      return;
    }
    const p = find(b);
    if (!p) return;
    if (act === "like") p.liked = !p.liked;
    else if (act === "save") {
      p.saved = !p.saved;
      toast(p.saved ? "Saved for later" : "Removed from saved posts");
    } else if (act === "comment") p.open = !p.open;
    else if (act === "share") {
      const link = `${window.location.href.split("#")[0]}#${p.id}`;
      navigator.clipboard?.writeText(link).catch(() => {
      });
      toast("Link to the post copied");
      return;
    }
    paint();
    if (act === "comment" && p.open) $(`#afR-${p.id}`).focus();
    else refocus(p.id, `[data-act="${act}"]`);
  });
  $("#afFeed").addEventListener("submit", (e) => {
    const f = e.target.closest("[data-reply]");
    if (!f) return;
    e.preventDefault();
    const input = $("input", f);
    const text2 = input.value.trim();
    if (!text2) {
      input.focus();
      return;
    }
    const p = posts.find((x) => x.id === f.dataset.reply);
    p.comments.push({ id: `c${seq += 1}`, by: ME.id, text: text2, at: at(0) });
    paint();
    $(`#afR-${p.id}`).focus();
  });
  $("#afTopic").addEventListener("click", (e) => {
    if (!e.target.closest('[data-act="untag"]')) return;
    state.tag = "";
    paint();
    $("#afText").focus();
  });
  $("#afTags").addEventListener("click", (e) => {
    const b = e.target.closest("[data-tag]");
    if (!b) return;
    state.tag = state.tag === b.dataset.tag ? "" : b.dataset.tag;
    paint();
    $(`#afTags [data-tag="${b.dataset.tag}"]`).focus();
  });
  $$('input[name="afShow"]').forEach(
    (r2) => r2.addEventListener("change", () => {
      state.show = r2.value;
      paint();
    })
  );
  $("#afPeople").addEventListener("click", (e) => {
    const b = e.target.closest("[data-follow]");
    if (!b) return;
    const id = b.dataset.follow;
    const name = person(id).first;
    if (following.has(id)) following.delete(id);
    else following.add(id);
    drawPeople();
    drawMe();
    if (state.show === "following") paint();
    toast(following.has(id) ? `You follow ${name} now` : `You stopped following ${name}`);
    $(`#afPeople [data-follow="${id}"]`).focus();
  });
  var text = $("#afText");
  var left = () => {
    const n = 500 - text.value.length;
    $("#afLeft").textContent = `${n} left`;
    $("#afLeft").classList.toggle("is-low", n < 50);
  };
  text.addEventListener("input", left);
  var photos = [];
  var SPARE = PRODUCTS.filter((p) => p.status !== "Archived");
  function drawFiles() {
    render(
      $("#afFiles"),
      html3`${photos.map(
        (p, k) => html3`<li class="af-file">
          ${art(p, "art-lg")}
          <button type="button" class="af-file-x" data-drop="${k}" aria-label="Remove photo ${k + 1}">${icon("x")}</button>
        </li>`
      )}`
    );
  }
  $("#afPhoto").addEventListener("click", () => {
    if (photos.length >= 3) {
      toast("Three photos is the most a post can have");
      return;
    }
    photos.push(SPARE[(photos.length * 7 + posts.length) % SPARE.length]);
    drawFiles();
  });
  $("#afFiles").addEventListener("click", (e) => {
    const b = e.target.closest("[data-drop]");
    if (!b) return;
    photos.splice(Number(b.dataset.drop), 1);
    drawFiles();
    $("#afPhoto").focus();
  });
  $("#afPollBtn").addEventListener("click", (e) => {
    const on = e.currentTarget.getAttribute("aria-pressed") !== "true";
    e.currentTarget.setAttribute("aria-pressed", String(on));
    $("#afPoll").hidden = !on;
    if (on) $("#afOpt1").focus();
  });
  $("#afForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const value = text.value.trim();
    const usePoll = !$("#afPoll").hidden;
    const opts = [$("#afOpt1").value.trim(), $("#afOpt2").value.trim()];
    if (!value) {
      text.classList.add("is-invalid");
      text.focus();
      toast("Write something to post first");
      return;
    }
    if (usePoll && opts.some((o) => !o)) {
      toast("Give the poll two choices, or take the poll off");
      $(opts[0] ? "#afOpt2" : "#afOpt1").focus();
      return;
    }
    text.classList.remove("is-invalid");
    posts.unshift({
      id: `n${seq += 1}`,
      by: ME.id,
      at: at(0),
      text: value,
      who: $("#afWho").value,
      photos: photos.length ? [...photos] : null,
      poll: usePoll ? { q: value, opts: opts.map((o) => [o, 0]), voted: null } : null,
      likes: 0,
      liked: false,
      saved: false,
      open: false,
      comments: []
    });
    e.target.reset();
    photos = [];
    drawFiles();
    $("#afPoll").hidden = true;
    $("#afPollBtn").setAttribute("aria-pressed", "false");
    left();
    state.tag = "";
    if (state.show !== "all" && state.show !== "following") {
      state.show = "all";
      $("#afShowAll").checked = true;
    }
    paint();
    drawMe();
    toast("Posted");
  });
  drawMe();
  drawPeople();
  paint();
  shapes.apply($("#afMe").parentElement);
  shapes.apply($("#afMeCard"));
})();
