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
  var PRODUCTS = RAW.map(([name, cat, price, compare, stock2, sku, rating, status, tags], i) => {
    const cost = Math.round(price * (0.38 + r() * 0.18) * 100) / 100;
    const colours = COLOURS.slice(i % 3, i % 3 + 2 + i % 2);
    const sizes = cat === "Apparel" ? ["S", "M", "L", "XL"] : cat === "Bath" || cat === "Home" ? ["Standard", "Large"] : ["One size"];
    const variants2 = [];
    colours.forEach(
      ([colour, t, sw], ci) => sizes.forEach(
        (size, si) => variants2.push({
          id: `${sku}-${ci}${si}`,
          colour,
          tone: t,
          sw,
          size,
          price: price + (si > 1 ? 4 : 0),
          stock: Math.max(0, Math.round(stock2 / (colours.length * sizes.length) * (0.4 + r() * 1.2))),
          sku: `${sku}-${colour.slice(0, 2).toUpperCase()}${size === "One size" ? "" : `-${size.slice(0, 2).toUpperCase()}`}`
        })
      )
    );
    if (stock2 === 0) variants2.forEach((v) => v.stock = 0);
    return {
      id: sku,
      sku,
      name,
      cat,
      price,
      compare,
      cost,
      stock: stock2,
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
  var param = (name) => new URLSearchParams(window.location.search).get(name);
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var art = (p2, size = "", t = p2.colours?.[0]?.[2] || tone(p2.i)) => html`<span class="art ${size} ${t}" aria-hidden="true"><span class="art-b"></span>${raw(drawing(p2))}</span>`;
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
  function setCombo(input, value) {
    $$(`#${input.getAttribute("aria-controls")} [role="option"]`).find((x) => x.dataset.value === value)?.click();
  }

  // src/js/pages/product-edit.js
  var { dom: dom2, toast } = window.Ombri;
  var { $: $2, $$: $$2, html: html2, render, icon, fmt } = dom2;
  var { Modal } = window.bootstrap;
  var form = $2("#peForm");
  var copyOf = param("id") ? null : product(param("from"));
  var p = product(param("id")) || copyOf;
  var f = (name) => form.elements.namedItem(name);
  var num = (name) => Number(f(name).value) || 0;
  var slugify = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  var pics = [];
  if (p) {
    document.title = `Edit ${p.name} \xB7 Ombri`;
    $2("#peTitle").textContent = `Edit ${p.name}`;
    $2("#peSub").textContent = `${p.cat} by ${p.vendor} \xB7 last saved Dec 18 by Alex Morgan`;
    const crumb = $2('.crumbs [aria-current="page"]');
    if (crumb) crumb.textContent = "Edit";
    $2("#peView").hidden = false;
    $2("#peView").href = `product.html?id=${p.id}`;
    f("name").value = p.name;
    render(
      $2("#peDesc"),
      html2`<p>${p.name} by ${p.vendor}, checked by hand before it leaves the workshop.</p>
      <ul>
        <li>Made in small batches</li>
        <li>Natural materials</li>
        <li>Two-year guarantee</li>
      </ul>`
    );
    $2("#peDesc").dispatchEvent(new Event("input", { bubbles: true }));
    f("price").value = p.price.toFixed(2);
    if (p.compare) f("compare").value = p.compare.toFixed(2);
    f("cost").value = p.cost.toFixed(2);
    f("sku").value = p.sku;
    f("barcode").value = p.barcode;
    const a = Math.round(p.stock * 0.6);
    const b = Math.round((p.stock - a) * 0.7);
    f("q1").value = a;
    f("q2").value = b;
    f("q3").value = p.stock - a - b;
    f("weight").value = p.weight;
    f("cat").value = p.cat;
    setCombo($2("#peVendor"), p.vendor);
    setTags($2("#peTagIn").closest("[data-tags]"), p.tags);
    setTags(
      $2("#peOpt0V").closest("[data-tags]"),
      p.colours.map(([c]) => c)
    );
    if (p.sizes.length > 1) setTags($2("#peOpt1V").closest("[data-tags]"), p.sizes);
    else hideOpt(1);
    const st = p.status === "Archived" ? "Draft" : p.status;
    form.querySelector(`input[name="status"][value="${st}"]`).checked = true;
    f("seoTitle").value = `${p.name} \xB7 Northwind Home`;
    pics = p.colours.map(([c, , sw]) => ({ name: `${p.name}, ${c.toLowerCase()}`, sw }));
    pics.push({ name: `${p.name}, close up`, sw: p.colours[0][2] });
  }
  if (copyOf) {
    document.title = "New product \xB7 Ombri";
    $2("#peTitle").textContent = `Copy of ${copyOf.name}`;
    $2("#peSub").textContent = "A new draft with the same details, prices and options. Change what differs, then save.";
    const crumb = $2('.crumbs [aria-current="page"]');
    if (crumb) crumb.textContent = "Duplicate";
    $2("#peView").hidden = true;
    f("name").value = `${copyOf.name} (copy)`;
    f("sku").value = `${copyOf.sku}-2`;
    f("barcode").value = "";
    ["q1", "q2", "q3"].forEach((n) => f(n).value = 0);
    form.querySelector('input[name="status"][value="Draft"]').checked = true;
  }
  function drawPics() {
    $2("#pePicN").textContent = `${pics.length} ${pics.length === 1 ? "picture" : "pictures"}`;
    const cat = f("cat").value || "Home";
    render(
      $2("#pePics"),
      html2`${pics.map(
        (x, i) => html2`<li class="pe-pic">
          ${art({ cat, i }, "art-xl", x.sw)}
          ${i === 0 ? html2`<span class="badge text-bg-accent pe-pic-main">${icon("star")}Main</span>` : ""}
          <span class="pe-pic-acts">
            <button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-pic="back"
              data-i="${i}"
              aria-label="Move ${x.name} earlier"
              ${i === 0 ? dom2.raw("disabled") : ""}
            >
              ${icon("arrow-left")}</button
            ><button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-pic="on"
              data-i="${i}"
              aria-label="Move ${x.name} later"
              ${i === pics.length - 1 ? dom2.raw("disabled") : ""}
            >
              ${icon("arrow-right")}</button
            ><button type="button" class="btn btn-light btn-icon btn-sm" data-pic="x" data-i="${i}" aria-label="Remove ${x.name}">
              ${icon("trash-2")}
            </button>
          </span>
        </li>`
      )}`
    );
    $2("#pePics").hidden = !pics.length;
  }
  $2("#pePics").addEventListener("click", (e) => {
    const b = e.target.closest("[data-pic]");
    if (!b) return;
    const i = Number(b.dataset.i);
    const [x] = pics.splice(i, 1);
    if (b.dataset.pic === "x") {
      drawPics();
      dirty();
      toast(`${x.name} removed`, {
        undo: () => {
          pics.splice(i, 0, x);
          drawPics();
        }
      });
      ($$2('#pePics [data-pic="x"]')[Math.min(i, pics.length - 1)] || $2("#pePicIn")).focus();
      return;
    }
    const to = b.dataset.pic === "back" ? i - 1 : i + 1;
    pics.splice(to, 0, x);
    drawPics();
    dirty();
    const same = $2(`#pePics [data-pic="${b.dataset.pic}"][data-i="${to}"]`);
    (same && !same.disabled ? same : $2(`#pePics [data-pic="x"][data-i="${to}"]`))?.focus();
  });
  function pricing() {
    const price = num("price");
    const compare = num("compare");
    const cost = num("cost");
    f("compare").setCustomValidity(compare && compare <= price ? "It has to be higher than the price" : "");
    $2("#peMargin").textContent = price && cost ? `${Math.round((price - cost) / price * 100)}%` : "\u2013";
    $2("#peProfit").textContent = price && cost ? money(price - cost) : "\u2013";
    $2("#peOff").textContent = compare > price && price ? `${Math.round((1 - price / compare) * 100)}% off` : "None";
    const rate = $2("#peTax").checked ? Number(f("taxClass").value) : 0;
    $2("#peVat").textContent = price ? money(price * (1 + rate / 100)) : "\u2013";
    $2("#peVat").previousElementSibling.textContent = rate ? `Price with ${rate}% VAT` : "Price, no VAT";
    $2("#peMargin").classList.toggle("is-low", price && cost && (price - cost) / price < 0.3);
  }
  function stock() {
    $2("#peTotal").textContent = fmt(num("q1") + num("q2") + num("q3"));
    const track = $2("#peTrack").checked;
    $2("#peLocs").hidden = !track;
    $2("#peShipBody").hidden = !$2("#pePhysical").checked;
  }
  var edits = /* @__PURE__ */ new Map();
  function hideOpt(i) {
    const row = $2(`.pe-opt[data-opt="${i}"]`);
    setTags($2("[data-tags]", row), []);
    row.hidden = true;
  }
  function options() {
    return $$2(".pe-opt:not([hidden])").map((row) => ({
      name: $2(".pe-opt-n input", row).value.trim() || "Option",
      values: ($2('input[type="hidden"]', row).value || "").split(",").filter(Boolean)
    })).filter((o) => o.values.length);
  }
  function variants() {
    const opts = options();
    const combos = opts.reduce((all, o) => all.flatMap((a) => o.values.map((v) => [...a, v])), [[]]).filter((c) => c.length);
    $2("#peOptAdd").hidden = $$2(".pe-opt[hidden]").length === 0;
    const base = num("price");
    const sku = f("sku").value || "NW-NEW";
    const total = num("q1") + num("q2") + num("q3");
    const each = combos.length ? Math.floor(total / combos.length) : 0;
    render(
      $2("#peVars"),
      combos.length ? html2`${combos.slice(0, 60).map((c, i) => {
        const key = c.join(" / ");
        const e = edits.get(key) || {};
        const code = `${sku}-${c.map((v) => v.slice(0, 2).toUpperCase()).join("-")}`;
        return html2`<tr data-key="${key}">
            <th scope="row">
              <span class="pe-vname"
                >${c.map((v, k) => html2`<span class="badge badge-soft-neutral" title="${opts[k].name}">${v}</span>`)}</span
              >
            </th>
            <td>
              <div class="input-group input-group-sm pe-vprice">
                <span class="input-group-text">$</span
                ><input
                  type="number"
                  class="form-control"
                  data-k="price"
                  min="0"
                  step="0.01"
                  value="${e.price ?? (base ? base.toFixed(2) : "")}"
                  aria-label="Price of ${key}"
                />
              </div>
            </td>
            <td>
              <input
                type="number"
                class="form-control form-control-sm pe-vstock"
                data-k="stock"
                min="0"
                value="${e.stock ?? each}"
                aria-label="Stock of ${key}"
              />
            </td>
            <td>
              <input
                type="text"
                class="form-control form-control-sm mono"
                data-k="sku"
                value="${e.sku ?? code}"
                aria-label="SKU of ${key}"
              />
            </td>
          </tr>`;
      })}` : html2`<tr>
          <td colspan="4" class="text-body-secondary">No options yet, so this product is sold as one item.</td>
        </tr>`
    );
    $2("#peVarSay").textContent = combos.length ? `${combos.length} ${combos.length === 1 ? "variant" : "variants"} from ${opts.map((o) => `${o.values.length} ${o.name.toLowerCase()}`).join(" \xD7 ")}${combos.length > 60 ? ". The first 60 are shown." : ""}` : "";
  }
  $2("#peVars").addEventListener("input", (e) => {
    const row = e.target.closest("[data-key]");
    if (!row) return;
    edits.set(row.dataset.key, { ...edits.get(row.dataset.key) || {}, [e.target.dataset.k]: e.target.value });
  });
  $2("#peOptAdd").addEventListener("click", () => {
    const row = $2(".pe-opt[hidden]");
    if (!row) return;
    row.hidden = false;
    $2(".pe-opt-n input", row).focus();
    variants();
  });
  $2("#peOpts").addEventListener("click", (e) => {
    const x = e.target.closest("[data-opt-x]");
    if (!x) return;
    const row = x.closest(".pe-opt");
    const name = $2(".pe-opt-n input", row).value || "Option";
    hideOpt(x.dataset.optX);
    variants();
    dirty();
    toast(`${name} removed`);
    $2("#peOptAdd").focus();
  });
  function seo() {
    const name = f("name").value.trim();
    const text = $2("#peDesc").innerText.replace(/\s+/g, " ").trim();
    f("seoTitle").placeholder = name ? `${name} \xB7 Northwind Home` : "Page title";
    f("seoDesc").placeholder = text.slice(0, 160) || "A short summary for search results";
    f("slug").placeholder = slugify(name) || "new-product";
    $2("#peSeoT").textContent = f("seoTitle").value || (name ? `${name} \xB7 Northwind Home` : "New product");
    $2("#peSeoD").textContent = f("seoDesc").value || text.slice(0, 160) || "Add a description to see how it reads in search results.";
    $2("#peSeoSlug").textContent = f("slug").value || slugify(name) || "new-product";
  }
  function preview() {
    const cat = f("cat").value || "Home";
    const tags = (f("tags").value || "").split(",").filter(Boolean);
    const status = form.querySelector('input[name="status"]:checked').value;
    const item = {
      id: p ? p.id : "new",
      name: f("name").value.trim() || "New product",
      cat,
      vendor: f("vendor").value || "No maker yet",
      price: num("price"),
      compare: num("compare") > num("price") ? num("compare") : 0,
      rating: p ? p.rating : 0,
      reviews: p ? p.reviews : 0,
      stock: num("q1") + num("q2") + num("q3"),
      tags,
      status: status === "Scheduled" ? "Draft" : status,
      i: p ? p.i : 0
    };
    render($2("#pePrev"), productCard(item));
    $2("#pePrev .pcard-t").setAttribute("tabindex", "-1");
    $2("#pePrev .pcard-t").setAttribute("aria-disabled", "true");
    $2("#pePrev .pcard-t").removeAttribute("href");
    $2("#peWhen").hidden = status !== "Scheduled";
    drawPics();
  }
  var changed = false;
  var bar = $2("#peBar");
  function dirty() {
    if (changed) return;
    changed = true;
    bar.classList.add("is-dirty");
    $2("#peBarNote").textContent = "Unsaved changes";
  }
  function refresh() {
    pricing();
    stock();
    variants();
    seo();
    preview();
  }
  form.addEventListener("input", (e) => {
    if (e.target.closest("#peVars")) {
      dirty();
      return;
    }
    dirty();
    refresh();
  });
  form.addEventListener("change", () => {
    dirty();
    refresh();
  });
  form.addEventListener("click", (e) => {
    if (e.target.closest(".stepper button"))
      setTimeout(() => {
        dirty();
        refresh();
      });
  });
  window.addEventListener("beforeunload", (e) => {
    if (changed) e.preventDefault();
  });
  $2("#peDiscard").addEventListener("click", () => {
    if (!changed) {
      toast("Nothing to discard");
      return;
    }
    Modal.getOrCreateInstance($2("#peLeave")).show();
  });
  $2("#peDiscardGo").addEventListener("click", () => {
    changed = false;
    window.location.reload();
  });
  form.addEventListener("ombri:valid", (e) => {
    const draft = e.detail.submitter?.value === "draft";
    if (draft) form.querySelector('input[name="status"][value="Draft"]').checked = true;
    const name = f("name").value.trim();
    changed = false;
    bar.classList.remove("is-dirty");
    const now = /* @__PURE__ */ new Date();
    $2("#peBarNote").textContent = `Saved at ${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    if (!p) $2("#peTitle").textContent = `Edit ${name}`;
    preview();
    toast(draft ? `${name} saved as a draft` : `${name} saved. Nothing leaves your browser on this sample page.`);
  });
  drawPics();
  refresh();
  changed = false;
  bar.classList.remove("is-dirty");
  $2("#peBarNote").textContent = p ? "All changes saved" : "No changes yet";
})();
