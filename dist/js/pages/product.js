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
  var drawing = (p2) => {
    const key = BY_NAME[p2.name] || BY_CAT[p2.cat] || "tote";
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
    const variants2 = [];
    colours.forEach(
      ([colour2, t, sw], ci) => sizes.forEach(
        (size2, si) => variants2.push({
          id: `${sku}-${ci}${si}`,
          colour: colour2,
          tone: t,
          sw,
          size: size2,
          price: price + (si > 1 ? 4 : 0),
          stock: Math.max(0, Math.round(stock / (colours.length * sizes.length) * (0.4 + r() * 1.2))),
          sku: `${sku}-${colour2.slice(0, 2).toUpperCase()}${size2 === "One size" ? "" : `-${size2.slice(0, 2).toUpperCase()}`}`
        })
      )
    );
    if (stock === 0) variants2.forEach((v) => v.stock = 0);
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
      variants: variants2,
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
    const live = PRODUCTS.filter((p2) => p2.status !== "Draft");
    const lines = [];
    const count = 1 + Math.floor(r() * r() * 4);
    for (let k = 0; k < count; k++) {
      const p2 = D.pick(live, r);
      if (lines.some((l) => l.p === p2)) continue;
      const v = D.pick(p2.variants, r);
      lines.push({ p: p2, v, qty: 1 + Math.floor(r() * r() * 3), price: v.price });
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
  PRODUCTS.forEach((p2) => {
    p2.sold = ORDERS.reduce((s, o) => s + o.lines.filter((l) => l.p === p2).reduce((a, l) => a + l.qty, 0), 0) * 9 + p2.i % 7 * 11;
    p2.revenue = p2.sold * p2.price;
  });
  var product = (id) => PRODUCTS.find((p2) => p2.id === id);
  var ordersWith = (p2) => ORDERS.filter((o) => o.lines.some((l) => l.p === p2));
  var param = (name) => new URLSearchParams(window.location.search).get(name);
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
  function ago(d) {
    const days = Math.floor((TODAY - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5);
    if (days <= 0) return "Today";
    if (days === 1) return "Yesterday";
    if (days < 7) return `${days} days ago`;
    if (days < 60) return Math.round(days / 7) === 1 ? "1 week ago" : `${Math.round(days / 7)} weeks ago`;
    return `${Math.round(days / 30)} months ago`;
  }
  var art = (p2, size2 = "", t = p2.colours?.[0]?.[2] || tone(p2.i)) => html`<span class="art ${size2} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p2))}</span>`;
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
  var shipTag = (s) => pill(SHIP_TONE[s], s);
  var stateTag = (s) => pill(STATE_TONE[s], s);
  var stars = (v) => html`<span class="stars" role="img" aria-label="${v.toFixed(1)} out of 5"
    >${[1, 2, 3, 4, 5].map((n) => html`<i class="${v >= n - 0.25 ? "on" : v >= n - 0.75 ? "half" : ""}"></i>`)}</span
  >`;
  var flags = (p2, withState = true) => html`${p2.compare ? html`<span class="badge text-bg-critical">Sale</span>` : ""}${p2.tags.includes("New in") ? html`<span class="badge text-bg-accent">New</span>` : ""}${withState && p2.status !== "Active" ? html`<span class="badge bg-light text-ink">${p2.status}</span>` : ""}`;
  var stockBar = (p2) => {
    const pct = Math.min(100, Math.round(p2.stock / 120 * 100));
    const c = p2.stock === 0 ? "var(--bad)" : p2.stock < 15 ? "var(--warn)" : "var(--ok)";
    return html`<span
    class="meter sm"
    role="img"
    aria-label="${p2.stock} in stock"
    data-var-p="${Math.max(pct, 3)}%"
    data-var-c="${c}"
  ></span>`;
  };
  var productCard = (p2, end = "") => html`<li class="pcard">
    <div class="pcard-pic">${art(p2, "art-xl")}<span class="pcard-flags">${flags(p2)}</span></div>
    <div class="pcard-b">
      <small>${p2.cat} · ${p2.vendor}</small>
      <a class="pcard-t" href="product.html?id=${p2.id}">${p2.name}</a>
      <span class="pcard-p">${money(p2.price)}${p2.compare ? html`<span class="was">${money(p2.compare)}</span>` : ""}</span>
      <span class="rate">${stars(p2.rating)}<small>${p2.rating.toFixed(1)} · ${dom.fmt(p2.reviews)} reviews</small></span>
    </div>
    ${stockBar(p2)}
    <div class="pcard-f"><span>${p2.stock ? `${dom.fmt(p2.stock)} in stock` : "Out of stock"}</span>${end}</div>
  </li>`;

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  function tabGo(scope = document) {
    scope.addEventListener("click", (e) => {
      const go = e.target.closest("[data-tab-go]");
      if (!go) return;
      const tab = $(go.dataset.tabGo);
      window.bootstrap.Tab.getOrCreateInstance(tab).show();
      tab.focus();
      tab.scrollIntoView({ block: "center", behavior: "smooth" });
    });
  }
  function crumb(text) {
    const here = $('.crumbs [aria-current="page"]');
    if (here) here.textContent = text;
  }

  // src/js/pages/product.js
  var { dom: dom2, data: D2, toast, viz: V, shapes } = window.Ombri;
  var { $: $2, $$: $$2, html: html2, render, icon, fmt } = dom2;
  var { Modal } = window.bootstrap;
  var p = product(param("id")) || product("NW-1170");
  var colour = p.colours[0][0];
  var size = p.sizes[Math.min(1, p.sizes.length - 1)];
  var variant = () => p.variants.find((v) => v.colour === colour && v.size === size) || p.variants[0];
  document.title = `${p.name} \xB7 Ombri`;
  $$2("[data-f]").forEach((el) => {
    const v = { rating: p.rating.toFixed(1), reviews: fmt(p.reviews) }[el.dataset.f] ?? p[el.dataset.f];
    el.textContent = v;
  });
  crumb(p.name);
  $2("#pvEdit").href = `product-edit.html?id=${p.id}`;
  var slug = p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  $2("#pvLink").textContent = `https://northwind.store/products/${slug}`;
  render($2("#pvState"), stateTag(p.status));
  render($2("#pvTags"), html2`${p.tags.map((t) => html2`<span class="badge badge-soft-neutral">${t}</span>`)}`);
  render($2("#pvStars"), stars(p.rating));
  $2("#pvVisible").checked = p.status === "Active";
  var LEADS = {
    Home: "Made to live with every day: soft to the touch, easy to wash and better with age.",
    Kitchen: "A cook\u2019s everyday piece, sturdy enough for daily use and good-looking enough to leave out.",
    Apparel: "Cut for comfort from natural fibres that breathe, wash well and soften over time.",
    Lighting: "A warm, glare-free light with a hand-finished shade and a long fabric cable.",
    Furniture: "Solid wood, joined by hand and finished with natural oil. Built to outlast trends.",
    Books: "Thread-sewn so it lies flat, with thick paper that takes ink without showing through.",
    Garden: "For balconies and big gardens alike: weatherproof, frost-safe and easy to care for.",
    Bath: "Gentle, plant-based and made in small batches without anything you can\u2019t pronounce."
  };
  $2("#pvLead").textContent = LEADS[p.cat];
  $2("#pvSeoT").textContent = `${p.name} \xB7 Northwind Home`;
  $2("#pvSeoD").textContent = LEADS[p.cat];
  $2("#pvSlug").textContent = slug;
  var VIEWS = [
    ["front", "Front"],
    ["close", "Close up"],
    ["room", "In a room"]
  ];
  var view = "front";
  function gallery() {
    const v = variant();
    render($2("#pvBig"), html2`<div class="pv-shot is-${view}">${art(p, "art-xl", v.sw)}</div>`);
    render(
      $2("#pvThumbs"),
      html2`${p.colours.map(
        ([c, , sw]) => html2`<button type="button" class="pv-th" data-colour="${c}" aria-pressed="${c === colour}" aria-label="${c}">
          ${art(p, "art-lg", sw)}
        </button>`
      )}${VIEWS.slice(1).map(
        ([k, label]) => html2`<button type="button" class="pv-th pv-th-${k}" data-shot="${k}" aria-pressed="${view === k}" aria-label="${label}">
          <span class="pv-shot is-${k}">${art(p, "art-lg", v.sw)}</span>
        </button>`
      )}`
    );
    $2("#pvCap").textContent = `${p.name} in ${v.colour.toLowerCase()}, ${VIEWS.find(([k]) => k === view)[1].toLowerCase()}`;
  }
  render(
    $2("#pvColours"),
    html2`${p.colours.map(
      ([c, , sw], i) => html2`<div class="swatch">
        <input type="radio" name="pvColour" id="pvC${i}" value="${c}" ${i === 0 ? dom2.raw("checked") : ""} /><label
          for="pvC${i}"
          class="${sw}"
          >${icon("check")}<span class="visually-hidden">${c}</span></label
        >
      </div>`
    )}`
  );
  render(
    $2("#pvSizes"),
    html2`${p.sizes.map(
      (s, i) => html2`<input type="radio" name="pvSize" id="pvS${i}" value="${s}" ${s === size ? dom2.raw("checked") : ""} /><label for="pvS${i}"
          >${s}</label
        >`
    )}`
  );
  var LOCS = ["Leeds warehouse", "Rotterdam hub", "Shop floor"];
  var split = (v) => {
    const a = Math.round(v.stock * 0.6);
    const b = Math.round((v.stock - a) * 0.7);
    return [a, b, v.stock - a - b];
  };
  function pick() {
    const v = variant();
    $2("#pvColourName").textContent = v.colour;
    $2("#pvVarSku").textContent = v.sku;
    $2("#pvVarPrice").textContent = money(v.price);
    $2("#pvVarStock").textContent = v.stock ? fmt(v.stock) : "None";
    $2("#pvPrice").textContent = money(v.price);
    $2("#pvWas").hidden = !p.compare;
    $2("#pvSave").hidden = !p.compare;
    if (p.compare) {
      $2("#pvWas").textContent = money(p.compare);
      $2("#pvSave").textContent = `Save ${Math.round((1 - v.price / p.compare) * 100)}%`;
    }
    render(
      $2("#pvLocs"),
      html2`${split(v).map(
        (n, i) => html2`<li class="${n ? "" : "is-none"}"><span>${LOCS[i]}</span><b>${n ? `${n} available` : "None"}</b></li>`
      )}`
    );
    $2("#pvAdjFor").textContent = `${p.name}, ${v.colour.toLowerCase()}${v.size === "One size" ? "" : `, ${v.size}`} \xB7 SKU ${v.sku}`;
    say();
    gallery();
  }
  $2(".pv-info").addEventListener("change", (e) => {
    if (e.target.name === "pvColour") colour = e.target.value;
    else if (e.target.name === "pvSize") size = e.target.value;
    else return;
    pick();
  });
  $2("#pvThumbs").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.colour) {
      colour = b.dataset.colour;
      view = "front";
      $2(`input[name="pvColour"][value="${colour}"]`).checked = true;
    } else view = b.dataset.shot;
    pick();
    $2(`#pvThumbs [aria-pressed="true"]`)?.focus();
  });
  var orders = ordersWith(p);
  var views = p.views;
  var conv = p.sold / views * 100;
  var margin = (p.price - p.cost) / p.price * 100;
  render(
    $2("#pvFigs"),
    html2`${[
      ["Revenue", money(p.revenue, 0), "+12%"],
      ["Units sold", fmt(p.sold), "+8%"],
      ["Product views", fmt(views), "+21%"],
      ["Views to orders", `${conv.toFixed(1)}%`, "+0.4 pts"],
      ["Margin", `${margin.toFixed(0)}%`, `${money(p.price - p.cost)} each`],
      ["Return rate", `${(1 + p.i % 5 * 0.7).toFixed(1)}%`, "store 3.2%"]
    ].map(
      ([t, v, s]) => html2`<div>
        <dt>${t}</dt>
        <dd>${v}<small>${s}</small></dd>
      </div>`
    )}`
  );
  var HIGH = {
    Home: ["Woven from undyed wool", "Machine washable on a wool cycle", "Made in a family mill", "Comes in a reusable cotton bag"],
    Kitchen: ["Dishwasher safe", "Lead-free glaze", "Made in small batches", "Lifetime chip guarantee"],
    Apparel: ["Organic cotton and linen", "Pre-washed so it won\u2019t shrink", "Fair-wage workshop", "Free alterations"],
    Lighting: ["Warm 2700 K bulb included", "Dimmable", "Two-metre fabric cable", "Two-year guarantee"],
    Furniture: ["Solid oak or ash", "Natural oil finish", "Arrives assembled", "Ten-year guarantee"],
    Books: ["Thread-sewn binding", "120 gsm paper", "Lies flat when open", "Ribbon marker"],
    Garden: ["Frost-proof", "Drainage hole and saucer", "Recycled packaging", "Grown in the UK"],
    Bath: ["Plant-based", "No palm oil", "Not tested on animals", "Plastic-free wrap"]
  };
  render(
    $2("#pvDesc"),
    html2`<p>${LEADS[p.cat]}</p>
    <p>
      Each ${p.name.toLowerCase()} is made by ${p.vendor} and checked by hand before it leaves the workshop. Small differences in colour and
      texture are part of the making, not a fault.
    </p>`
  );
  render($2("#pvHigh"), html2`${HIGH[p.cat].map((t) => html2`<li>${icon("check")}${t}</li>`)}`);
  render(
    $2("#pvSpecs"),
    html2`${[
      ["SKU", html2`<span class="mono">${p.sku}</span>`],
      ["Barcode", html2`<span class="mono">${p.barcode}</span>`],
      ["Vendor", p.vendor],
      ["Category", p.cat],
      ["Weight", `${p.weight} kg`],
      ["Cost", `${money(p.cost)} (margin ${margin.toFixed(0)}%)`],
      ["Added", when(p.created, true)],
      ["Tags", p.tags.length ? p.tags.join(", ") : "None"]
    ].map(
      ([k, v]) => html2`<dt>${k}</dt>
        <dd>${v}</dd>`
    )}`
  );
  $2("#pvVarN").textContent = p.variants.length;
  function variants() {
    render(
      $2("#pvVariants"),
      html2`${p.variants.map(
        (v, i) => html2`<tr>
          <td>
            <span class="pv-vname"
              ><span class="pv-dot ${v.sw}" aria-hidden="true"></span
              ><b>${v.colour}</b>${v.size === "One size" ? "" : html2`<small>${v.size}</small>`}</span
            >
          </td>
          <td class="mono">${v.sku}</td>
          <td class="text-end num">${money(v.price)}</td>
          <td>
            <div class="stepper stepper-sm" data-v="${i}">
              <button type="button" data-step="-1" aria-label="One fewer ${v.colour} ${v.size}">${icon("minus")}</button
              ><input
                type="number"
                value="${v.stock}"
                min="0"
                max="999"
                inputmode="numeric"
                aria-label="Stock of ${v.colour} ${v.size}"
              /><button type="button" data-step="1" aria-label="One more ${v.colour} ${v.size}">${icon("plus")}</button>
            </div>
          </td>
          <td>
            <div class="form-check form-switch m-0">
              <input class="form-check-input" type="checkbox" role="switch" id="pvVs${i}" ${v.stock ? dom2.raw("checked") : ""} /><label
                class="form-check-label visually-hidden"
                for="pvVs${i}"
                >Show ${v.colour} ${v.size} in the store</label
              >
            </div>
          </td>
        </tr>`
      )}`
    );
  }
  variants();
  var saveTimer;
  function setStock(v, n) {
    v.stock = Math.max(0, Math.min(999, n));
    p.stock = p.variants.reduce((s, x) => s + x.stock, 0);
    clearTimeout(saveTimer);
    saveTimer = setTimeout(() => toast(`Stock of ${v.colour.toLowerCase()} ${v.size === "One size" ? "" : v.size} saved: ${v.stock}`), 600);
    if (v === variant()) pick();
  }
  $2("#pvVariants").addEventListener("click", (e) => {
    const b = e.target.closest("[data-step]");
    if (!b) return;
    const box = b.closest("[data-v]");
    const v = p.variants[Number(box.dataset.v)];
    setStock(v, v.stock + Number(b.dataset.step));
    $2("input", box).value = v.stock;
  });
  $2("#pvVariants").addEventListener("change", (e) => {
    const box = e.target.closest("[data-v]");
    if (box) {
      const v = p.variants[Number(box.dataset.v)];
      setStock(v, Math.round(Number(e.target.value) || 0));
      e.target.value = v.stock;
    } else if (e.target.role === "switch") toast(e.target.checked ? "Variant shown in the store" : "Variant hidden from the store");
  });
  function inventory() {
    const parts = [0, 1, 2].map((k) => p.variants.reduce((s, v) => s + split(v)[k], 0));
    const held = [Math.round(parts[0] * 0.12), Math.round(parts[1] * 0.08), 0];
    const most = Math.max(...parts, 1);
    render(
      $2("#pvWh"),
      html2`${LOCS.map(
        (name, k) => html2`<li>
          <span class="pv-wh-t"><b>${name}</b><small>${parts[k]} on hand · ${held[k]} held for orders</small></span>
          <span class="meter sm" data-var-p="${Math.max(3, Math.round(parts[k] / most * 100))}%" data-var-c="var(--ch-${k + 1})"></span>
          <b class="pv-wh-n">${parts[k] - held[k]}<small>available</small></b>
        </li>`
      )}`
    );
    const week = Math.max(1, Math.round(p.sold / 52));
    $2("#pvCover").textContent = p.stock ? `At about ${week} sold a week, stock lasts about ${Math.max(1, Math.round(p.stock / week))} weeks.` : "Sold out everywhere. Customers can join a waiting list in the store.";
  }
  inventory();
  var moves = [
    ["Today", "Shop floor count", "Counted by Tom Okafor, no change", "clipboard-check", ""],
    ["Dec 18", "Sold online", `${2 + p.i % 3} units, order #${4920 - p.i}`, "arrow-up-right", ""],
    ["Dec 15", "Delivery received", `${24 + p.i % 4 * 6} units from ${p.vendor}`, "arrow-down-left", "now"],
    ["Dec 9", "Customer return", "1 unit, back in stock after a check", "rotate-ccw", ""],
    ["Dec 2", "Moved to Rotterdam", "10 units by van", "truck", ""]
  ];
  function drawMoves() {
    render(
      $2("#pvMoves"),
      html2`${moves.map(
        ([t, a, b, i, cls]) => html2`<li class="${cls}">
          <span class="tl-t">${t}</span><span class="tl-d" aria-hidden="true"></span><span><b>${icon(i)} ${a}</b><small>${b}</small></span>
        </li>`
      )}`
    );
  }
  drawMoves();
  var qty = $2("#pvAdjQty");
  function say() {
    const v = variant();
    const n = Number(qty.value) || 0;
    $2("#pvAdjSay").textContent = `Stock goes from ${v.stock} to ${Math.max(0, v.stock + n)}.`;
  }
  qty.addEventListener("input", say);
  $2("#pvAdjust").addEventListener("click", (e) => e.target.closest(".stepper button") && setTimeout(say));
  $2("#pvAdjustForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const v = variant();
    const n = Number(qty.value) || 0;
    const before = v.stock;
    v.stock = Math.max(0, v.stock + n);
    p.stock = p.variants.reduce((s, x) => s + x.stock, 0);
    moves.unshift([
      "Now",
      $2("#pvAdjWhy").value,
      `${n >= 0 ? "+" : ""}${n} at ${$2("#pvAdjLoc").value}, ${v.colour.toLowerCase()} ${v.size}`,
      n >= 0 ? "arrow-down-left" : "arrow-up-right",
      "now"
    ]);
    drawMoves();
    variants();
    inventory();
    pick();
    Modal.getOrCreateInstance($2("#pvAdjust")).hide();
    toast(`Stock of ${v.colour.toLowerCase()} ${v.size} is now ${v.stock}`, {
      undo: () => {
        v.stock = before;
        p.stock = p.variants.reduce((s, x) => s + x.stock, 0);
        moves.shift();
        drawMoves();
        variants();
        inventory();
        pick();
      }
    });
  });
  var SAYS = [
    [5, "Better than the photos", "Beautiful quality and it arrived in two days. Already ordered a second one as a gift."],
    [5, "Worth every penny", "You can feel the care that went into it. It has become the thing everyone reaches for."],
    [4, "Lovely, a bit smaller than I thought", "Really well made. I would have liked it slightly bigger, so check the size before you buy."],
    [5, "Perfect gift", "Bought it for my sister and she loves it. The packaging was lovely too, no plastic at all."],
    [3, "Good, but the colour differs", "Nice piece, but the shade is warmer than on my screen. Customer service was quick to help."],
    [5, "Second time buying", "Still as good as the first one after a year of daily use. Highly recommend."],
    [2, "Arrived damaged", "The box was crushed and one corner was marked. A replacement is on its way, so let\u2019s see."],
    [4, "Very nice", "Does exactly what it should and looks great in our living room."]
  ];
  var reviews = SAYS.map(([stars2, t, body], i) => ({
    who: CUSTOMERS[(p.i * 3 + i * 5) % CUSTOMERS.length],
    stars: stars2,
    t,
    body,
    date: new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() - i * 6 - p.i % 5),
    reply: i === 1 || i === 4 ? "Thank you for taking the time to write. We pass every review on to the maker." : "",
    verified: i % 3 !== 2
  }));
  var dist = [0.72, 0.18, 0.06, 0.02, 0.02];
  $2("#pvScore").textContent = p.rating.toFixed(1);
  render($2("#pvScoreStars"), stars(p.rating));
  $2("#pvScoreN").textContent = `${fmt(p.reviews)} reviews`;
  render(
    $2("#pvBars"),
    html2`${dist.map(
      (d, k) => html2`<li>
        <span>${5 - k} stars</span><span class="meter sm" data-var-p="${Math.round(d * 100)}%"></span><b>${Math.round(d * p.reviews)}</b>
      </li>`
    )}`
  );
  var rvFilter = "all";
  function drawReviews() {
    const list = reviews.filter(
      (v) => rvFilter === "5" ? v.stars === 5 : rvFilter === "low" ? v.stars <= 3 : rvFilter === "open" ? !v.reply : true
    );
    $2("#pvRvNone").hidden = list.length > 0;
    render(
      $2("#pvReviews"),
      html2`${list.map((v) => {
        const i = reviews.indexOf(v);
        return html2`<li class="pv-rv">
        <div class="pv-rv-h">
          <span class="av tone-${v.who.i % 5 + 1} is-round" aria-hidden="true">${dom2.initials(v.who.name)}</span>
          <span class="pv-rv-who"><b>${v.who.name}</b><small>${v.verified ? "Verified buyer \xB7 " : ""}${ago(v.date)}</small></span>
          ${stars(v.stars)}
        </div>
        <h4>${v.t}</h4>
        <p>${v.body}</p>
        ${v.reply ? html2`<div class="pv-reply">
                <b>Northwind replied</b>
                <p>${v.reply}</p>
              </div>` : html2`<div class="pv-rv-acts">
                  <button type="button" class="btn btn-light btn-sm" data-reply="${i}">${icon("reply")}Reply</button>
                  <button type="button" class="btn btn-light btn-sm" data-toast="Review hidden on this sample page only">Hide</button>
                </div>
                <form class="pv-reply-f" data-for="${i}" hidden>
                  <label class="visually-hidden" for="pvRe${i}">Reply to ${v.who.name}</label>
                  <textarea
                    class="form-control"
                    id="pvRe${i}"
                    rows="2"
                    placeholder="Write a reply that everyone can see"
                    required
                  ></textarea>
                  <div class="d-flex gap-2 justify-content-end mt-2">
                    <button type="button" class="btn btn-outline-neutral btn-sm" data-cancel="${i}">Cancel</button>
                    <button type="submit" class="btn btn-accent btn-sm">${icon("send")}Post reply</button>
                  </div>
                </form>`}
      </li>`;
      })}`
    );
  }
  drawReviews();
  $2(".pv-rv-tools").addEventListener("click", (e) => {
    const b = e.target.closest("[data-rv]");
    if (!b) return;
    rvFilter = b.dataset.rv;
    $$2(".pv-rv-tools [data-rv]").forEach((x) => {
      x.classList.toggle("active", x === b);
      x.setAttribute("aria-pressed", String(x === b));
    });
    drawReviews();
  });
  $2("#pvReviews").addEventListener("click", (e) => {
    const open = e.target.closest("[data-reply]");
    const cancel = e.target.closest("[data-cancel]");
    if (open) {
      const f = $2(`.pv-reply-f[data-for="${open.dataset.reply}"]`);
      f.hidden = false;
      open.closest(".pv-rv-acts").hidden = true;
      $2("textarea", f).focus();
    } else if (cancel) {
      const f = $2(`.pv-reply-f[data-for="${cancel.dataset.cancel}"]`);
      f.hidden = true;
      const acts = f.previousElementSibling;
      acts.hidden = false;
      $2("[data-reply]", acts).focus();
    }
  });
  $2("#pvReviews").addEventListener("submit", (e) => {
    e.preventDefault();
    const f = e.target;
    const text = $2("textarea", f).value.trim();
    if (!text) {
      $2("textarea", f).focus();
      return;
    }
    const v = reviews[Number(f.dataset.for)];
    v.reply = text;
    drawReviews();
    toast(`Reply to ${v.who.first} posted`);
  });
  var drawn = false;
  $2("#pvT5").addEventListener("shown.bs.tab", () => {
    if (drawn) return;
    drawn = true;
    const units = D2.series(12, { seed: p.i + 3, base: Math.max(4, p.sold / 52), trend: 0.4, noise: Math.max(2, p.sold / 200) });
    V.xy($2("#pvSales"), {
      label: `${p.name}: units sold and revenue by week`,
      labels: Array.from({ length: 12 }, (_, i) => `W${41 + i}`),
      legend: $2("#pvSalesL"),
      rightFormat: (v) => `$${fmt(v)}`,
      series: [
        { name: "Units sold", type: "bar", color: "--ch-1", values: units },
        { name: "Revenue", type: "line", color: "--ch-3", axis: "right", values: units.map((u) => Math.round(u * p.price)) }
      ]
    });
    V.funnel($2("#pvFunnel"), {
      label: "From product view to order",
      steps: [
        { name: "Viewed", value: views },
        { name: "Added to cart", value: Math.round(views * 0.11) },
        { name: "Checked out", value: Math.round(views * 0.05) },
        { name: "Ordered", value: Math.round(views * (conv / 100)) }
      ]
    });
  });
  render(
    $2("#pvOrders"),
    orders.length ? html2`${orders.slice(0, 8).map((o) => {
      const l = o.lines.find((x) => x.p === p);
      return html2`<li>
          <span class="av tone-${o.who.i % 5 + 1} is-round" aria-hidden="true">${dom2.initials(o.who.name)}</span>
          <span class="mini-t"
            ><a href="order.html?id=${o.id}">Order ${o.no}</a
            ><small>${o.who.name} · ${l.qty} × ${l.v.colour.toLowerCase()} · ${when(o.date)}</small></span
          >
          <span class="d-flex align-items-center gap-3">${shipTag(o.ship)}<b class="mini-e">${money(l.price * l.qty)}</b></span>
        </li>`;
    })}` : html2`<li>
        <span class="mini-t"><b>No orders yet</b><small>Orders that include ${p.name} show here.</small></span>
      </li>`
  );
  var same = PRODUCTS.filter((x) => x !== p && x.cat === p.cat);
  var fill = PRODUCTS.filter((x) => x !== p && x.cat !== p.cat && x.status === "Active");
  render(
    $2("#pvRelated"),
    html2`${[...same, ...fill].slice(0, 5).map(
      (x) => productCard(
        x,
        html2`<a class="btn btn-light btn-icon btn-sm" href="product-edit.html?id=${x.id}" aria-label="Edit ${x.name}"
          >${icon("pencil")}</a
        >`
      )
    )}`
  );
  $2("#pvVisible").addEventListener(
    "change",
    (e) => toast(e.target.checked ? `${p.name} is shown in the store` : `${p.name} is hidden from the store`)
  );
  $2("#pvArchiveGo").addEventListener("click", () => {
    const before = p.status;
    p.status = "Archived";
    render($2("#pvState"), stateTag(p.status));
    $2("#pvVisible").checked = false;
    Modal.getOrCreateInstance($2("#pvArchive")).hide();
    toast(`${p.name} archived`, {
      undo: () => {
        p.status = before;
        render($2("#pvState"), stateTag(p.status));
        $2("#pvVisible").checked = before === "Active";
      }
    });
  });
  tabGo();
  pick();
  $2("#pvCopy").href = `product-edit.html?from=${p.id}`;
  var saleForm = $2("#pvSaleForm");
  var saleKind = () => new FormData(saleForm).get("kind");
  function salePrice(price) {
    const v = Number($2("#pvSaleV").value) || 0;
    return Math.max(0.5, Math.round((saleKind() === "pct" ? price * (1 - v / 100) : price - v) * 100) / 100);
  }
  function saleCheck() {
    const v = Number($2("#pvSaleV").value);
    const pct = saleKind() === "pct";
    const max = pct ? 90 : Math.floor(p.price * 0.9);
    $2("#pvSaleV").max = String(max);
    $2("#pvSaleVL").textContent = pct ? "Percent off" : "Amount off, in dollars";
    $2("#pvSaleErr").textContent = pct ? "Choose a discount between 1 and 90%." : `Choose an amount between $1 and $${max}.`;
    const ok = v >= 1 && v <= max;
    $2("#pvSaleV").classList.toggle("is-invalid", !ok && $2("#pvSaleV").value !== "");
    const base = p.compare || p.price;
    $2("#pvSaleNew").textContent = ok ? `${money(base)} becomes ${money(salePrice(base))} on every option.` : "";
    return ok;
  }
  saleForm.addEventListener("input", saleCheck);
  $2("#pvSale").addEventListener("show.bs.modal", saleCheck);
  saleForm.addEventListener("submit", (e) => {
    e.preventDefault();
    if (!saleCheck()) {
      $2("#pvSaleV").classList.add("is-invalid");
      $2("#pvSaleV").focus();
      return;
    }
    const before = { price: p.price, compare: p.compare, prices: p.variants.map((v) => v.price) };
    const base = p.compare || p.price;
    const regular = (x) => before.compare ? x * before.compare / before.price : x;
    p.compare = $2("#pvSaleWas").checked ? base : 0;
    p.variants.forEach((v, i) => v.price = salePrice(regular(before.prices[i])));
    p.price = salePrice(base);
    pick();
    Modal.getOrCreateInstance($2("#pvSale")).hide();
    const from = /* @__PURE__ */ new Date(`${$2("#pvSaleFrom").value}T12:00`);
    toast(`${p.name} on sale from ${from.toLocaleDateString("en-GB", { day: "numeric", month: "short" })} at ${money(p.price)}`, {
      undo: () => {
        p.price = before.price;
        p.compare = before.compare;
        p.variants.forEach((v, i) => v.price = before.prices[i]);
        pick();
      }
    });
  });
  $2("#pvStore").addEventListener("show.bs.modal", () => {
    const v = variant();
    render(
      $2("#pvStoreBody"),
      html2`<div class="pv-store-pic">${art(p, "art-xl")}</div>
      <div class="pv-store-b">
        <small>${p.vendor}</small>
        <h3>${p.name}</h3>
        <p class="pv-store-p"><b>${money(v.price)}</b>${p.compare ? html2`<span class="was">${money(p.compare)}</span>` : ""}</p>
        <p class="pv-store-r">${stars(p.rating)}<small>${p.rating.toFixed(1)} · ${fmt(p.reviews)} reviews</small></p>
        <div class="pv-store-o">
          <span>Colour: <b>${v.colour}</b></span
          ><span class="pv-store-sw"
            >${p.colours.map(([c, , sw]) => html2`<i class="sw-${sw} ${c === v.colour ? "on" : ""}" title="${c}"></i>`)}</span
          >
        </div>
        ${p.sizes.length > 1 ? html2`<div class="pv-store-o"><span>Size</span><span class="pv-store-sz">${p.sizes.map((s) => html2`<i class="${s === v.size ? "on" : ""}">${s}</i>`)}</span></div>` : ""}
        <span class="btn btn-accent pv-store-add" aria-disabled="true">Add to bag</span>
        <p class="pv-store-n">${v.stock ? v.stock < 6 ? `Only ${v.stock} left` : "In stock, ships in 1 to 2 days" : "Out of stock"}</p>
      </div>`
    );
    $2("#pvStoreUrl").textContent = `northwind.store/products/${p.name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
    shapes.apply($2("#pvStoreBody"));
  });
})();
