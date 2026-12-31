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
    const days2 = c.last ? (TODAY - c.last) / 864e5 : Infinity;
    c.segment = !c.orders ? "Prospect" : days2 > 28 ? "At risk" : c.orders >= 6 ? "Loyal" : c.orders >= 2 ? "Returning" : "New";
    c.aov = c.orders ? c.spent / c.orders : 0;
  });
  PRODUCTS.forEach((p) => {
    p.sold = ORDERS.reduce((s, o) => s + o.lines.filter((l) => l.p === p).reduce((a, l) => a + l.qty, 0), 0) * 9 + p.i % 7 * 11;
    p.revenue = p.sold * p.price;
  });
  var money = (v, d = 2) => `${v < 0 ? "\u2212" : ""}$${dom.fmt(Math.abs(v), d)}`;
  var M = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var when = (d, withYear = d.getFullYear() !== TODAY.getFullYear()) => `${M[d.getMonth()]} ${d.getDate()}${withYear ? `, ${d.getFullYear()}` : ""}`;
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;
  var avatar = (c, size = "") => html`<span class="av ${size} ${tone(c.i)}" data-shape="${["clover", "flower", "cookie"][c.i % 3]}" aria-hidden="true"
    >${initials(c.name)}</span
  >`;
  var cell = (v) => /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v);
  var csv = (rows, cols) => [cols.map(([h]) => cell(h)), ...rows.map((r3) => cols.map(([, f]) => cell(f(r3))))].map((l) => l.join(",")).join("\r\n");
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
  function dueText(inv) {
    if (inv.status === "Paid") return `Paid ${when(inv.payments[inv.payments.length - 1].date)}`;
    if (inv.status === "Draft") return "Not sent yet";
    const d = Math.round((inv.due - TODAY) / 864e5);
    if (d === 0) return "Due today";
    return d > 0 ? `Due in ${d} ${d === 1 ? "day" : "days"}` : `${-d} ${d === -1 ? "day" : "days"} late`;
  }
  var TONE = { Paid: "positive", Sent: "note", Overdue: "critical", Draft: "neutral", "Partly paid": "caution" };
  var statusTag = (s) => html2`<span class="badge badge-dot rounded-pill badge-soft-${TONE[s]}">${s}</span>`;
  var money2 = (v) => `$${dom2.fmt(v, 2)}`;
  var long = (d) => d.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  function paper(inv) {
    const t = totals(inv);
    return html2`<article class="inv-paper" aria-label="Invoice ${inv.no}">
    <header class="inv-top">
      <div class="inv-brand">
        <span class="inv-logo" aria-hidden="true"></span>
        <div><b>${STORE.name}</b>${STORE.lines.map((l) => html2`<span>${l}</span>`)}<span>${STORE.email}</span></div>
      </div>
      <div class="inv-title">
        <h2>Invoice</h2>
        <span class="mono">${inv.no}</span>
        ${statusTag(inv.status)}
      </div>
    </header>
    <div class="inv-meta">
      <div>
        <h3>Bill to</h3>
        <b>${inv.company || "Choose a client"}</b>
        ${inv.client ? html2`<span>For ${inv.client.name}</span><span>${inv.client.street}</span><span>${inv.client.city} ${inv.client.postcode}</span><span>${inv.client.country}</span>` : ""}
      </div>
      <dl>
        <div>
          <dt>Issued</dt>
          <dd>${long(inv.issued)}</dd>
        </div>
        <div>
          <dt>Due</dt>
          <dd>${long(inv.due)}</dd>
        </div>
        <div>
          <dt>Terms</dt>
          <dd>${inv.terms} days</dd>
        </div>
        ${inv.po ? html2`<div>
                <dt>Their order</dt>
                <dd class="mono">${inv.po}</dd>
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
        ${inv.lines.length ? inv.lines.map(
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
        ${inv.notes ? html2`<h3>Notes</h3>
                <p>${inv.notes}</p>` : ""}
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
            <dd class="mono">${inv.no}</dd>
          </div>
        </dl>
      </div>
      <dl class="sums inv-sums">
        <div>
          <dt>Subtotal</dt>
          <dd>${money2(t.sub)}</dd>
        </div>
        ${t.off ? html2`<div class="is-off">
                <dt>Trade discount<small>${inv.discount}%</small></dt>
                <dd>−${money2(t.off)}</dd>
              </div>` : ""}
        <div>
          <dt>VAT<small>${inv.tax}%</small></dt>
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

  // src/js/core/dom.js
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var RAW2 = /* @__PURE__ */ Symbol("ombri.raw");
  var esc = (text) => String(text).replace(/[&<>"']/g, (c) => ESC[c]);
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
  var html3 = (strings, ...values) => build(strings, values, false);
  var render = (el, ...content) => el.replaceChildren(...content);

  // src/js/core/print.js
  function printSheets(papers) {
    document.querySelector(".print-sheets")?.remove();
    const holder = document.createElement("div");
    holder.className = "print-sheets";
    render(holder, html3`${papers.map((p) => html3`<div class="print-sheet">${p}</div>`)}`);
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

  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

  // src/js/pages/invoices.js
  var { dom: dom3, table, toast, stats, viz: V, data: D3, shapes } = window.Ombri;
  var { $: $2, html: html4, render: render2 } = dom3;
  var { Modal } = window.bootstrap;
  var state = { chip: "all", q: "", terms: "" };
  var CHIPS = [
    ["all", "All", () => true],
    ["Draft", "Drafts", (x) => x.status === "Draft"],
    ["open", "Waiting", (x) => x.status === "Sent" || x.status === "Partly paid"],
    ["Overdue", "Overdue", (x) => x.status === "Overdue"],
    ["Paid", "Paid", (x) => x.status === "Paid"]
  ];
  function drawStats() {
    const open = INVOICES.filter((x) => x.status !== "Paid" && x.status !== "Draft");
    const late = INVOICES.filter((x) => x.status === "Overdue");
    const paid = INVOICES.filter((x) => x.status === "Paid" && (TODAY - x.payments.at(-1).date) / 864e5 <= 30);
    const daysToPay = INVOICES.filter((x) => x.status === "Paid").map((x) => (x.payments.at(-1).date - x.issued) / 864e5);
    stats($2("#ivStats"), [
      {
        label: "Still to come in",
        value: money(
          open.reduce((s, x) => s + totals(x).balance, 0),
          0
        ),
        change: "+12%",
        icon: "hourglass",
        spark: [8, 9, 11, 10, 12, 13, 12, 14, 15, 16],
        note: plural(open.length, "invoice")
      },
      {
        label: "Overdue",
        value: money(
          late.reduce((s, x) => s + totals(x).balance, 0),
          0
        ),
        change: `${late.length}`,
        good: false,
        icon: "circle-alert",
        spark: [2, 3, 2, 4, 3, 3, 4, 5, 4, 5],
        sparkType: "bar",
        note: "Send a reminder from the row menu"
      },
      {
        label: "Paid, last 30 days",
        value: money(
          paid.reduce((s, x) => s + totals(x).total, 0),
          0
        ),
        change: "+8.6%",
        icon: "circle-check-big",
        spark: [20, 22, 21, 24, 26, 25, 28, 27, 30, 31],
        note: plural(paid.length, "invoice")
      },
      {
        label: "Days to get paid",
        value: String(Math.round(daysToPay.reduce((s, d) => s + d, 0) / Math.max(1, daysToPay.length))),
        change: "\u22123 days",
        trend: "down",
        good: true,
        icon: "file-text",
        spark: [24, 23, 22, 22, 21, 19, 20, 18, 18, 17],
        note: "On average, after the invoice date"
      }
    ]);
  }
  var grid = table($2("#ivTable"), {
    label: "Invoices",
    rows: [],
    pageSizes: [10, 20, 30],
    select: true,
    columnsMenu: true,
    density: true,
    columns: [
      {
        key: "no",
        label: "Invoice",
        sort: true,
        toggle: false,
        sortValue: (x) => Number(x.id),
        cell: (x) => html4`<a class="iv-no" href="invoice.html?id=${x.id}">${x.no}</a>`
      },
      {
        key: "company",
        label: "Client",
        sort: true,
        cell: (x) => html4`<span class="dt-who"
          >${avatar(x.client, "av-sm")}<span><b>${x.company}</b><small>${x.client.name}</small></span></span
        >`
      },
      { key: "issued", label: "Issued", sort: true, hide: "md", sortValue: (x) => x.issued.getTime(), cell: (x) => when(x.issued) },
      {
        key: "due",
        label: "Due",
        sort: true,
        sortValue: (x) => x.due.getTime(),
        cell: (x) => html4`<span class="iv-due ${/late/.test(dueText(x)) ? "late" : ""}"><b>${when(x.due)}</b><small>${dueText(x)}</small></span>`
      },
      {
        key: "total",
        label: "Amount",
        sort: true,
        align: "end",
        sortValue: (x) => totals(x).total,
        cell: (x) => html4`<span class="num">${money(totals(x).total)}</span>`
      },
      {
        key: "balance",
        label: "Balance",
        sort: true,
        align: "end",
        hide: "sm",
        sortValue: (x) => totals(x).balance,
        cell: (x) => totals(x).balance ? html4`<span class="num fw-bold">${money(totals(x).balance)}</span>` : html4`<span class="num text-body-secondary">$0.00</span>`
      },
      { key: "status", label: "Status", sort: true, cell: (x) => statusTag(x.status) }
    ],
    bulk: [
      { id: "remind", label: "Send reminders", icon: "bell" },
      { id: "paid", label: "Mark paid in full", icon: "circle-check-big" },
      { id: "print", label: "Print", icon: "printer" }
    ],
    onBulk: (id, rows) => {
      if (id === "remind") {
        const can = rows.filter((x) => x.status === "Overdue" || x.status === "Sent" || x.status === "Partly paid");
        toast(can.length ? `${plural(can.length, "reminder")} sent` : "None of those are waiting for money");
      } else if (id === "paid") {
        const can = rows.filter((x) => x.status !== "Paid" && x.status !== "Draft");
        const before = can.map((x) => [x.status, x.payments.slice()]);
        can.forEach((x) => {
          x.payments.push({ date: TODAY, amount: totals(x).balance, how: "Bank transfer" });
          x.status = "Paid";
        });
        paint();
        toast(`${plural(can.length, "invoice")} marked paid`, {
          undo: () => {
            can.forEach((x, i) => [x.status, x.payments] = before[i]);
            paint();
          }
        });
      } else printSheets(rows.map(paper));
    },
    actions: (x) => [
      { id: "view", label: "View", icon: "eye" },
      ...x.status === "Draft" ? [
        { id: "edit", label: "Edit", icon: "pencil" },
        { id: "send", label: "Send", icon: "send" }
      ] : [],
      ...["Sent", "Overdue", "Partly paid"].includes(x.status) ? [
        { id: "pay", label: "Record a payment", icon: "banknote" },
        { id: "remind", label: "Send a reminder", icon: "bell" }
      ] : [],
      { id: "copy", label: "Duplicate", icon: "copy" },
      ...x.status === "Draft" ? [{ id: "delete", label: "Delete", icon: "trash-2", danger: true }] : []
    ],
    onAction: (id, x) => {
      if (id === "view") window.location.href = `invoice.html?id=${x.id}`;
      else if (id === "edit") window.location.href = `invoice-edit.html?id=${x.id}`;
      else if (id === "copy") window.location.href = `invoice-edit.html?from=${x.id}`;
      else if (id === "pay") askPay(x);
      else if (id === "remind") toast(`Reminder for ${x.no} sent to ${x.client.email}`);
      else if (id === "send") {
        x.status = "Sent";
        paint();
        toast(`${x.no} sent to ${x.client.email}`, {
          undo: () => {
            x.status = "Draft";
            paint();
          }
        });
      } else if (id === "delete") {
        const i = INVOICES.indexOf(x);
        INVOICES.splice(i, 1);
        paint();
        toast(`${x.no} deleted`, {
          undo: () => {
            INVOICES.splice(i, 0, x);
            paint();
          }
        });
      }
    },
    empty: { title: "No invoices match", text: "Try another number, client or status." }
  });
  var paying = null;
  function askPay(x) {
    paying = x;
    const b = totals(x).balance;
    $2("#ivPayFor").textContent = `${x.no} for ${x.company}: ${money(b)} left to pay`;
    $2("#ivPayAmt").max = b;
    $2("#ivPayAmt").value = b.toFixed(2);
    Modal.getOrCreateInstance($2("#ivPay")).show();
  }
  $2("#ivPayForm").addEventListener("ombri:valid", () => {
    const x = paying;
    const amount = Number($2("#ivPayAmt").value);
    const before = [x.status, x.payments.slice()];
    x.payments.push({ date: new Date($2("#ivPayDate").value), amount, how: $2("#ivPayHow").value });
    x.status = totals(x).balance <= 5e-3 ? "Paid" : "Partly paid";
    Modal.getOrCreateInstance($2("#ivPay")).hide();
    paint();
    toast(`${money(amount)} recorded on ${x.no}`, {
      undo: () => {
        [x.status, x.payments] = before;
        paint();
      }
    });
  });
  function charts() {
    const months = Array.from({ length: 6 }, (_, i) => new Date(TODAY.getFullYear(), TODAY.getMonth() - 5 + i, 1));
    const inMonth = (x, m) => x.issued.getFullYear() === m.getFullYear() && x.issued.getMonth() === m.getMonth();
    V.xy($2("#ivMonths"), {
      label: "Invoiced amounts by month: paid and still owed",
      labels: months.map((m) => D3.label(m, "month")),
      legend: $2("#ivMonthsL"),
      money: true,
      stacked: true,
      series: [
        {
          name: "Paid",
          type: "bar",
          color: "--ch-1",
          values: months.map((m) => Math.round(INVOICES.filter((x) => inMonth(x, m)).reduce((s, x) => s + totals(x).paid, 0)))
        },
        {
          name: "Still owed",
          type: "bar",
          color: "--ch-6",
          values: months.map(
            (m) => Math.round(INVOICES.filter((x) => inMonth(x, m) && x.status !== "Draft").reduce((s, x) => s + totals(x).balance, 0))
          )
        }
      ]
    });
    const unpaid = INVOICES.filter((x) => ["Sent", "Overdue", "Partly paid"].includes(x.status));
    const late = (x) => (TODAY - x.due) / 864e5;
    const buckets = [
      ["Not due yet", (x) => late(x) <= 0],
      ["1 to 30 days", (x) => late(x) > 0 && late(x) <= 30],
      ["31 to 60 days", (x) => late(x) > 30 && late(x) <= 60],
      ["Over 60 days", (x) => late(x) > 60]
    ];
    V.hbar($2("#ivAge"), {
      label: "Unpaid balances by how late they are",
      labels: buckets.map(([n]) => n),
      money: true,
      series: [
        {
          name: "Unpaid",
          color: "--ch-4",
          values: buckets.map(([, f]) => Math.round(unpaid.filter(f).reduce((s, x) => s + totals(x).balance, 0)))
        }
      ]
    });
    const by = /* @__PURE__ */ new Map();
    unpaid.forEach((x) => {
      if (!by.has(x.company)) by.set(x.company, { x, sum: 0 });
      by.get(x.company).sum += totals(x).balance;
    });
    render2(
      $2("#ivOwe"),
      html4`${[...by.values()].sort((a, b) => b.sum - a.sum).slice(0, 5).map(
        ({ x, sum }) => html4`<li>
            ${avatar(x.client, "av-sm")}<span class="mini-t"><b>${x.company}</b><small>${x.client.name}</small></span
            ><b class="mini-e">${money(sum, 0)}</b>
          </li>`
      )}`
    );
    shapes.apply($2("#ivOwe"));
  }
  function paint() {
    const q = fold(state.q.trim());
    const pool = INVOICES.filter(
      (x) => (!q || fold(`${x.no} ${x.company} ${x.client.name} ${x.po}`).includes(q)) && (!state.terms || String(x.terms) === state.terms)
    );
    const list = pool.filter(CHIPS.find(([k]) => k === state.chip)[2]);
    render2(
      $2("#ivChips"),
      html4`${CHIPS.map(([k, label, test]) => html4`<button type="button" class="app-chip" data-chip="${k}" aria-pressed="${state.chip === k}">${label}<small>${pool.filter(test).length}</small></button>`)}`
    );
    $2("#ivCount").textContent = `${plural(list.length, "invoice")} \xB7 ${money(
      list.reduce((s, x) => s + totals(x).total, 0),
      0
    )}`;
    grid.setRows(list);
    drawStats();
    charts();
  }
  var typing;
  $2("#ivQ").addEventListener("input", (e) => {
    clearTimeout(typing);
    typing = setTimeout(() => {
      state.q = e.target.value;
      paint();
    }, 120);
  });
  $2("#ivTerms").addEventListener("change", (e) => {
    state.terms = e.target.value;
    paint();
  });
  $2("#ivChips").addEventListener("click", (e) => {
    const b = e.target.closest("[data-chip]");
    if (!b) return;
    state.chip = b.dataset.chip;
    paint();
    $2(`#ivChips [data-chip="${state.chip}"]`).focus();
  });
  $2("#ivExport").addEventListener("click", () => {
    download(
      "northwind-invoices.csv",
      csv(INVOICES, [
        ["Invoice", (x) => x.no],
        ["Client", (x) => x.company],
        ["Contact", (x) => x.client.name],
        ["Issued", (x) => x.issued.toISOString().slice(0, 10)],
        ["Due", (x) => x.due.toISOString().slice(0, 10)],
        ["Amount", (x) => totals(x).total.toFixed(2)],
        ["Balance", (x) => totals(x).balance.toFixed(2)],
        ["Status", (x) => x.status]
      ])
    );
    toast("Invoices saved as northwind-invoices.csv");
  });
  paint();
})();
