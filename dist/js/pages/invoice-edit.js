(() => {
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
    const lines2 = [];
    const count = 1 + Math.floor(r() * r() * 4);
    for (let k = 0; k < count; k++) {
      const p = D.pick(live, r);
      if (lines2.some((l) => l.p === p)) continue;
      const v = D.pick(p.variants, r);
      lines2.push({ p, v, qty: 1 + Math.floor(r() * r() * 3), price: v.price });
    }
    const subtotal = lines2.reduce((s, l) => s + l.price * l.qty, 0);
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
      lines: lines2,
      items: lines2.reduce((s, l) => s + l.qty, 0),
      subtotal,
      discount,
      code: discount ? "WINTER10" : "",
      shipping,
      method,
      tax,
      total,
      pay,
      ship,
      refunded: pay === "Refunded" ? total : pay === "Partly refunded" ? Math.round(lines2[0].price * 100) / 100 : 0,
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
    const days2 = c.last ? (TODAY - c.last) / 864e5 : Infinity;
    c.segment = !c.orders ? "Prospect" : days2 > 28 ? "At risk" : c.orders >= 6 ? "Loyal" : c.orders >= 2 ? "Returning" : "New";
    c.aov = c.orders ? c.spent / c.orders : 0;
  });
  PRODUCTS.forEach((p) => {
    p.sold = ORDERS.reduce((s, o) => s + o.lines.filter((l) => l.p === p).reduce((a, l) => a + l.qty, 0), 0) * 9 + p.i % 7 * 11;
    p.revenue = p.sold * p.price;
  });
  var param = (name) => new URLSearchParams(window.location.search).get(name);
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;

  // src/js/apps/billing.js
  var { data: D2, dom: dom2 } = window.Ombri;
  var { html: html2 } = dom2;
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
    const lines2 = [];
    const count = 2 + Math.floor(r2() * 3);
    for (let k = 0; k < count; k++) {
      if (k === count - 1 && r2() > 0.5) {
        const [desc, rate] = D2.pick(SERVICES, r2);
        lines2.push({ desc, qty: desc.includes("box") ? 10 + Math.floor(r2() * 30) : 1, rate });
      } else {
        const p = D2.pick(PRODUCTS, r2);
        if (lines2.some((l) => l.desc === p.name)) continue;
        lines2.push({ desc: p.name, sku: p.sku, qty: 2 + Math.floor(r2() * 18), rate: Math.round(p.price * 0.7 * 100) / 100 });
      }
    }
    const inv2 = {
      id: String(184 - n),
      no: `INV-2026-${String(184 - n).padStart(4, "0")}`,
      client,
      company: COMPANIES[n % COMPANIES.length],
      po: n % 3 === 0 ? `PO-${7e3 + n * 13}` : "",
      issued,
      due,
      terms,
      lines: lines2,
      discount: n % 4 === 0 ? 5 : 0,
      tax: 20,
      payments: [],
      notes: "Thank you for your order. Trade prices include a 30% discount on the shop price.",
      i: n
    };
    const t = totals(inv2);
    const late = TODAY > due;
    const paidOn = (after) => {
      const d = days(issued, after);
      return d < TODAY ? d : days(TODAY, -1);
    };
    if (n < 2) inv2.status = "Draft";
    else if (!late) {
      if (n % 6 === 1) {
        inv2.status = "Partly paid";
        inv2.payments.push({ date: paidOn(6), amount: Math.round(t.total * 0.4 * 100) / 100, how: "Bank transfer" });
      } else if (n % 4 === 3) {
        inv2.status = "Paid";
        inv2.payments.push({ date: paidOn(3 + Math.floor(r2() * 6)), amount: t.total, how: "Card" });
      } else inv2.status = "Sent";
    } else if (n < 26 && (n % 5 === 2 || n % 7 === 3)) inv2.status = "Overdue";
    else if (n % 9 === 4) {
      inv2.status = "Partly paid";
      inv2.payments.push({ date: paidOn(terms - 3), amount: Math.round(t.total * 0.5 * 100) / 100, how: "Bank transfer" });
    } else {
      inv2.status = "Paid";
      inv2.payments.push({ date: paidOn(Math.round(terms * (0.4 + r2() * 0.7))), amount: t.total, how: n % 2 ? "Bank transfer" : "Card" });
    }
    return inv2;
  });
  function totals(inv2) {
    const sub = inv2.lines.reduce((s, l) => s + l.qty * l.rate, 0);
    const off = Math.round(sub * (inv2.discount / 100) * 100) / 100;
    const tax = Math.round((sub - off) * (inv2.tax / 100) * 100) / 100;
    const total = Math.round((sub - off + tax) * 100) / 100;
    const paid = inv2.payments.reduce((s, p) => s + p.amount, 0);
    return { sub, off, tax, total, paid, balance: Math.round((total - paid) * 100) / 100 };
  }
  var invoice = (id) => INVOICES.find((x) => x.id === String(id) || x.no === id);
  var TONE = { Paid: "positive", Sent: "note", Overdue: "critical", Draft: "neutral", "Partly paid": "caution" };
  var statusTag = (s) => html2`<span class="badge badge-dot rounded-pill badge-soft-${TONE[s]}">${s}</span>`;
  var money2 = (v) => `$${dom2.fmt(v, 2)}`;
  var long = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  function paper(inv2) {
    const t = totals(inv2);
    return html2`<article class="inv-paper" aria-label="Invoice ${inv2.no}">
    <header class="inv-top">
      <div class="inv-brand">
        <span class="inv-logo" aria-hidden="true"></span>
        <div><b>${STORE.name}</b>${STORE.lines.map((l) => html2`<span>${l}</span>`)}<span>${STORE.email}</span></div>
      </div>
      <div class="inv-title">
        <h2>Invoice</h2>
        <span class="mono">${inv2.no}</span>
        ${statusTag(inv2.status)}
      </div>
    </header>
    <div class="inv-meta">
      <div>
        <h3>Bill to</h3>
        <b>${inv2.company || "Choose a client"}</b>
        ${inv2.client ? html2`<span>For ${inv2.client.name}</span><span>${inv2.client.street}</span><span>${inv2.client.city} ${inv2.client.postcode}</span><span>${inv2.client.country}</span>` : ""}
      </div>
      <dl>
        <div>
          <dt>Issued</dt>
          <dd>${long(inv2.issued)}</dd>
        </div>
        <div>
          <dt>Due</dt>
          <dd>${long(inv2.due)}</dd>
        </div>
        <div>
          <dt>Terms</dt>
          <dd>${inv2.terms} days</dd>
        </div>
        ${inv2.po ? html2`<div>
                <dt>Their order</dt>
                <dd class="mono">${inv2.po}</dd>
              </div>` : ""}
      </dl>
    </div>
    <table class="inv-lines">
      <caption class="visually-hidden">
        What the invoice is for
      </caption>
      <thead>
        <tr>
          <th scope="col">Item</th>
          <th scope="col" class="text-end">Qty</th>
          <th scope="col" class="text-end">Price</th>
          <th scope="col" class="text-end">Amount</th>
        </tr>
      </thead>
      <tbody>
        ${inv2.lines.length ? inv2.lines.map(
      (l) => html2`<tr>
                    <td><b>${l.desc || "Item"}</b>${l.sku ? html2`<small class="mono">${l.sku}</small>` : ""}</td>
                    <td class="text-end">${l.qty}</td>
                    <td class="text-end">${money2(l.rate)}</td>
                    <td class="text-end">${money2(l.qty * l.rate)}</td>
                  </tr>`
    ) : html2`<tr>
                <td colspan="4" class="inv-empty">Add an item</td>
              </tr>`}
      </tbody>
    </table>
    <div class="inv-foot">
      <div class="inv-notes">
        ${inv2.notes ? html2`<h3>Notes</h3>
                <p>${inv2.notes}</p>` : ""}
        <h3>Pay by bank transfer</h3>
        <dl>
          ${STORE.bank.map(
      ([k, v]) => html2`<div>
                <dt>${k}</dt>
                <dd>${v}</dd>
              </div>`
    )}
          <div>
            <dt>Reference</dt>
            <dd class="mono">${inv2.no}</dd>
          </div>
        </dl>
      </div>
      <dl class="sums inv-sums">
        <div>
          <dt>Subtotal</dt>
          <dd>${money2(t.sub)}</dd>
        </div>
        ${t.off ? html2`<div class="is-off">
                <dt>Trade discount<small>${inv2.discount}%</small></dt>
                <dd>−${money2(t.off)}</dd>
              </div>` : ""}
        <div>
          <dt>VAT<small>${inv2.tax}%</small></dt>
          <dd>${money2(t.tax)}</dd>
        </div>
        <div class="is-total">
          <dt>Total</dt>
          <dd>${money2(t.total)}</dd>
        </div>
        ${t.paid ? html2`<div>
                  <dt>Paid</dt>
                  <dd>−${money2(t.paid)}</dd>
                </div>
                <div class="inv-due-row">
                  <dt>Left to pay</dt>
                  <dd>${money2(t.balance)}</dd>
                </div>` : ""}
      </dl>
    </div>
    <footer class="inv-legal">${STORE.name} · ${STORE.company} · VAT ${STORE.vat}</footer>
  </article>`;
  }

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  function crumb(text) {
    const here = $('.crumbs [aria-current="page"]');
    if (here) here.textContent = text;
  }

  // src/js/pages/invoice-edit.js
  var { dom: dom3, toast } = window.Ombri;
  var { $: $2, $$: $$2, html: html3, render, icon } = dom3;
  var COMPANIES2 = [...new Map(INVOICES.map((x) => [x.company, x.client])).entries()];
  var src = invoice(param("id")) || invoice(param("from"));
  var editing = !!invoice(param("id"));
  var inv = {
    no: editing ? src.no : `INV-2026-${String(185).padStart(4, "0")}`,
    status: "Draft",
    company: src ? src.company : "",
    client: src ? src.client : null,
    po: src && editing ? src.po : "",
    issued: new Date(2026, 11, 20),
    terms: src ? src.terms : 30,
    lines: src ? src.lines.map((l) => ({ ...l })) : [{ desc: "", qty: 1, rate: 0 }],
    discount: src ? src.discount : 0,
    tax: 20,
    notes: $2("#ieNotes").value,
    payments: []
  };
  inv.due = new Date(inv.issued.getTime() + inv.terms * 864e5);
  COMPANIES2.forEach(([company, c]) => $2("#ieClient").append(new Option(`${company} (${c.name})`, company)));
  render($2("#ieProducts"), html3`${PRODUCTS.filter((p) => p.status === "Active").map((p) => html3`<option value="${p.name}"></option>`)}`);
  if (src) {
    $2("#ieClient").value = inv.company;
    $2("#iePo").value = inv.po;
    $2("#ieTerms").value = String(inv.terms);
    $2("#ieOff").value = inv.discount;
    $2("#ieOff").dispatchEvent(new Event("input", { bubbles: true }));
  }
  if (editing) {
    $2("#ieTitle").textContent = `Edit ${inv.no}`;
    document.title = `Edit ${inv.no} \xB7 Ombri`;
  } else if (src) $2("#ieSub").textContent = `A copy of ${src.no}. Dates start from today.`;
  if (editing) crumb(`Edit ${inv.no}`);
  function lines() {
    render(
      $2("#ieLines"),
      html3`${inv.lines.map(
        (l, i) => html3`<li data-i="${i}">
          <span class="ie-n" aria-hidden="true">${i + 1}</span>
          <div class="ie-desc">
            <label class="visually-hidden" for="ieD${i}">Item ${i + 1}</label>
            <input
              type="text"
              class="form-control"
              id="ieD${i}"
              data-k="desc"
              list="ieProducts"
              value="${l.desc}"
              placeholder="What it is"
              autocomplete="off"
              ${i === 0 ? dom3.raw("required") : ""}
            />
          </div>
          <div class="ie-qty">
            <label class="visually-hidden" for="ieQ${i}">Quantity of item ${i + 1}</label
            ><input type="number" class="form-control" id="ieQ${i}" data-k="qty" min="1" value="${l.qty}" />
          </div>
          <div class="ie-rate">
            <label class="visually-hidden" for="ieR${i}">Price of item ${i + 1}</label>
            <div class="input-group">
              <span class="input-group-text">$</span
              ><input type="number" class="form-control" id="ieR${i}" data-k="rate" min="0" step="0.01" value="${l.rate.toFixed(2)}" />
            </div>
          </div>
          <output class="ie-amt" data-amt>${money(l.qty * l.rate)}</output>
          <span class="ie-move">
            <button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-mv="-1"
              aria-label="Move item ${i + 1} up"
              ${i === 0 ? dom3.raw("disabled") : ""}
            >
              ${icon("arrow-up")}</button
            ><button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-mv="1"
              aria-label="Move item ${i + 1} down"
              ${i === inv.lines.length - 1 ? dom3.raw("disabled") : ""}
            >
              ${icon("arrow-down")}</button
            ><button
              type="button"
              class="btn btn-light btn-icon btn-sm"
              data-rm
              aria-label="Remove item ${i + 1}"
              ${inv.lines.length === 1 ? dom3.raw("disabled") : ""}
            >
              ${icon("trash-2")}
            </button>
          </span>
        </li>`
      )}`
    );
  }
  $2("#ieLines").addEventListener("input", (e) => {
    const li = e.target.closest("[data-i]");
    const k = e.target.dataset.k;
    if (!li || !k) return;
    const l = inv.lines[Number(li.dataset.i)];
    l[k] = k === "desc" ? e.target.value : Number(e.target.value) || 0;
    if (k === "desc") {
      const p = PRODUCTS.find((x) => x.name === e.target.value);
      if (p) {
        l.rate = Math.round(p.price * 0.7 * 100) / 100;
        l.sku = p.sku;
        $2('[data-k="rate"]', li).value = l.rate.toFixed(2);
      } else delete l.sku;
    }
    $2("[data-amt]", li).textContent = money(l.qty * l.rate);
    preview();
  });
  $2("#ieLines").addEventListener("click", (e) => {
    const li = e.target.closest("[data-i]");
    if (!li) return;
    const i = Number(li.dataset.i);
    const mv = e.target.closest("[data-mv]");
    if (mv) {
      const to = i + Number(mv.dataset.mv);
      const [l] = inv.lines.splice(i, 1);
      inv.lines.splice(to, 0, l);
      lines();
      preview();
      const again = $2(`#ieLines [data-i="${to}"] [data-mv="${mv.dataset.mv}"]`);
      (again.disabled ? $2(`#ieLines [data-i="${to}"] [data-k="desc"]`) : again).focus();
    } else if (e.target.closest("[data-rm]")) {
      const [l] = inv.lines.splice(i, 1);
      lines();
      preview();
      toast(`${l.desc || "Empty line"} removed`, {
        undo: () => {
          inv.lines.splice(i, 0, l);
          lines();
          preview();
        }
      });
      $2(`#ieLines [data-i="${Math.min(i, inv.lines.length - 1)}"] [data-k="desc"]`).focus();
    }
  });
  function addLine(desc = "", rate = 0, qty = 1) {
    const empty = inv.lines.findIndex((l) => !l.desc && !l.rate);
    if (desc && empty >= 0) inv.lines[empty] = { desc, qty, rate };
    else inv.lines.push({ desc, qty, rate });
    lines();
    preview();
    const last = desc && empty >= 0 ? empty : inv.lines.length - 1;
    $2(`#ieLines [data-i="${last}"] [data-k="${desc ? "qty" : "desc"}"]`).focus();
  }
  $2("#ieAdd").addEventListener("click", () => addLine());
  $$2("[data-add]").forEach(
    (b) => b.addEventListener("click", () => {
      const [d, r3] = b.dataset.add.split("|");
      addLine(d, Number(r3));
    })
  );
  var short = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
  function preview() {
    inv.company = $2("#ieClient").value;
    inv.client = (COMPANIES2.find(([c]) => c === inv.company) || [])[1] || null;
    inv.po = $2("#iePo").value.trim();
    inv.issued = new Date($2("#ieIssued").value || "2026-12-20");
    inv.terms = Number($2("#ieTerms").value);
    inv.due = new Date(inv.issued.getTime() + inv.terms * 864e5);
    inv.discount = Number($2("#ieOff").value);
    inv.tax = Number($2("#ieTax").value);
    inv.notes = $2("#ieNotes").value.trim();
    $2("#ieDue").textContent = short(inv.due);
    render($2("#iePaper"), paper({ ...inv, lines: inv.lines.filter((l) => l.desc || l.rate) }));
    const t = totals(inv);
    $2("#ieBarNote").textContent = `${inv.lines.filter((l) => l.desc).length} items \xB7 ${money(t.total)}${inv.company ? ` for ${inv.company}` : ""}`;
  }
  $2("#ieForm").addEventListener("input", (e) => {
    if (!e.target.closest("#ieLines")) preview();
  });
  $2("#ieForm").addEventListener("change", preview);
  $2(".ie-sw").addEventListener("click", (e) => {
    const b = e.target.closest("[data-lay]");
    if (!b) return;
    $$2(".ie-sw [data-lay]").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
    $2("#ieWrap").dataset.lay = b.dataset.lay;
  });
  $2("#ieForm").addEventListener("ombri:valid", (e) => {
    const send = e.detail.submitter?.value === "send";
    inv.status = send ? "Sent" : "Draft";
    preview();
    toast(send ? `${inv.no} sent to ${inv.client.email}. Nothing leaves this sample page.` : `${inv.no} saved as a draft`);
  });
  lines();
  preview();
})();
