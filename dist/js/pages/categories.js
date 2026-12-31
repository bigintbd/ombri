(() => {
  // src/js/apps/shop.js
  var { data: D, dom } = window.Ombri;
  var { html, tone, initials, raw } = dom;
  var r = D.rng(4417);
  var TODAY = new Date(2026, 11, 20);
  var CATS = ["Home", "Kitchen", "Apparel", "Lighting", "Furniture", "Books", "Garden", "Bath"];
  var CAT_ICON = {
    Home: "house",
    Kitchen: "coffee",
    Apparel: "shirt",
    Lighting: "lamp",
    Furniture: "sofa",
    Books: "book-open",
    Garden: "flower-2",
    Bath: "bath"
  };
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
  var plural = (n, one, many = `${one}s`) => `${dom.fmt(n)} ${n === 1 ? one : many}`;

  // src/js/pages/categories.js
  var { dom: dom2, toast, table, stats } = window.Ombri;
  var { $, html: html2, fmt } = dom2;
  var SUBS = {
    Home: ["Throws and blankets", "Bedding", "Trays and decor"],
    Kitchen: ["Mugs and cups", "Knives", "Kettles and carafes"],
    Apparel: ["Bags", "Knitwear", "Robes"],
    Lighting: ["Desk lamps", "Pendants", "Floor lamps"],
    Furniture: ["Side tables", "Shelves", "Cushions"],
    Books: ["Journals", "Cookbooks"],
    Garden: ["Planters", "Seeds", "Tools"],
    Bath: ["Towels", "Soap", "Robes and slippers"]
  };
  var UPDATED = ["Dec 18", "Dec 12", "Dec 9", "Dec 2", "Nov 28", "Nov 21", "Nov 14", "Nov 3"];
  var slugify = (s) => s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
  var seq = 0;
  var ROWS = CATS.map((cat, ci) => {
    const count = PRODUCTS.filter((p) => p.cat === cat).length;
    const subs = SUBS[cat];
    const share = subs.map((_, i) => Math.floor(count / subs.length) + (i < count % subs.length ? 1 : 0));
    return {
      id: `c${++seq}`,
      name: cat,
      slug: slugify(cat),
      icon: CAT_ICON[cat],
      count,
      visible: true,
      featured: ci < 3,
      updated: UPDATED[ci % UPDATED.length],
      desc: `Everything in ${cat.toLowerCase()} from Northwind's makers.`,
      children: subs.map((name, si) => ({
        id: `c${++seq}`,
        name,
        slug: slugify(name),
        count: share[si],
        visible: !(cat === "Books" && si === 1) && !(cat === "Garden" && si === 2),
        featured: false,
        updated: UPDATED[(ci + si + 2) % UPDATED.length],
        desc: "",
        children: []
      }))
    };
  });
  ROWS.push({
    id: `c${++seq}`,
    name: "Gift sets",
    slug: "gift-sets",
    icon: "gift",
    count: 0,
    visible: false,
    featured: false,
    updated: "Dec 19",
    desc: "Ready-made gifts, wrapped by hand.",
    children: []
  });
  var all = () => ROWS.flatMap((r2) => [r2, ...r2.children]);
  var parentOf = (row) => ROWS.find((r2) => r2.children.includes(row));
  var byId = (id) => all().find((r2) => r2.id === id);
  function drawStats() {
    const rows = all();
    stats($("#caStats"), [
      {
        label: "Categories",
        value: String(ROWS.length),
        icon: "folder-tree",
        note: `${rows.length - ROWS.length} subcategories`,
        spark: [5, 5, 6, 6, 7, 7, 8, 8, 8, ROWS.length]
      },
      {
        label: "Products sorted",
        value: fmt(PRODUCTS.length),
        icon: "package",
        note: "Every product has a category",
        spark: [12, 13, 15, 16, 18, 19, 20, 22, 23, PRODUCTS.length]
      },
      {
        label: "Hidden from the store",
        value: String(rows.filter((r2) => !r2.visible).length),
        icon: "eye-off",
        note: "Still being set up",
        spark: [1, 2, 2, 3, 2, 3, 3, 2, 3, rows.filter((r2) => !r2.visible).length],
        sparkType: "bar"
      },
      {
        label: "On the home page",
        value: String(rows.filter((r2) => r2.featured).length),
        icon: "star",
        note: "Featured categories",
        spark: [2, 2, 3, 3, 3, 3, 3, 3, 3, rows.filter((r2) => r2.featured).length],
        sparkType: "line"
      }
    ]);
    $("#caCount").textContent = `${plural(ROWS.length, "category", "categories")}, ${plural(rows.length - ROWS.length, "subcategory", "subcategories")}`;
  }
  var nameCell = (r2) => {
    const sub = !!parentOf(r2);
    return html2`<span class="ca-name">
    ${sub ? html2`<span class="ca-sub" aria-hidden="true"
            ><svg class="ico-sm flip-rtl"><use href="#i-corner-down-right"></use></svg
          ></span>` : html2`<span class="ca-ico" data-shape="cookie" aria-hidden="true"
            ><svg class="ico-sm"><use href="#i-${r2.icon || "folder"}"></use></svg
          ></span>`}
    <span class="ca-name-t"><b>${r2.name}</b><small class="tn">/shop/${sub ? `${parentOf(r2).slug}/` : ""}${r2.slug}</small></span>
    ${r2.featured ? html2`<span class="badge badge-soft-accent">Home page</span>` : ""}
  </span>`;
  };
  var visCell = (r2) => {
    const cell = html2`<div class="form-check form-switch m-0 ca-vis">
    <input class="form-check-input" type="checkbox" role="switch" data-vis="${r2.id}" aria-label="Show ${r2.name} in the store" />
  </div>`;
    cell.querySelector("input").checked = r2.visible;
    return cell;
  };
  var grid = table($("#caTable"), {
    label: "Categories",
    rows: ROWS,
    tree: { open: ["c1"] },
    pageSize: 40,
    search: { placeholder: "Search categories", keys: ["name", "slug"] },
    columns: [
      { key: "name", label: "Category", sort: true, cell: nameCell },
      {
        key: "count",
        label: "Products",
        sort: true,
        align: "end",
        cell: (r2) => html2`<a class="num ca-count" href="products.html" aria-label="${plural(r2.count, "product")} in ${r2.name}">${fmt(r2.count)}</a>`
      },
      { key: "visible", label: "In store", align: "end", cell: visCell, sortValue: (r2) => Number(r2.visible) },
      { key: "updated", label: "Updated", hide: "md", cell: (r2) => html2`<span class="tn ca-when">${r2.updated}</span>` }
    ],
    actions: (r2) => [
      { id: "edit", label: "Edit", icon: "pencil" },
      ...parentOf(r2) ? [] : [{ id: "sub", label: "Add a subcategory", icon: "folder-plus" }],
      { id: "view", label: "See its products", icon: "package" },
      { id: "delete", label: "Delete", icon: "trash-2", danger: true }
    ],
    onAction: (id, r2) => act(id, r2),
    empty: { title: "No categories match", text: "Try another word." }
  });
  $("#caTable").addEventListener("change", (e) => {
    const input = e.target.closest("[data-vis]");
    if (!input) return;
    const r2 = byId(input.dataset.vis);
    r2.visible = input.checked;
    drawStats();
    toast(`${r2.name} is ${r2.visible ? "back in" : "hidden from"} the store`, {
      undo: () => {
        r2.visible = !r2.visible;
        grid.refresh();
        drawStats();
      }
    });
  });
  var open = false;
  $("#caOpenAll").addEventListener("click", (e) => {
    open = !open;
    grid.openAll(open);
    e.currentTarget.setAttribute("aria-pressed", String(open));
    $("span", e.currentTarget).textContent = open ? "Close all" : "Open all";
  });
  function act(id, r2) {
    if (id === "edit") edit(r2);
    else if (id === "sub") edit(null, r2);
    else if (id === "view") window.location.href = "products.html";
    else if (id === "delete") {
      if (r2.count) {
        toast(`Move the ${plural(r2.count, "product")} in ${r2.name} to another category first`);
        return;
      }
      const parent = parentOf(r2);
      const list = parent ? parent.children : ROWS;
      const at = list.indexOf(r2);
      list.splice(at, 1);
      grid.setRows(ROWS);
      drawStats();
      toast(`${r2.name} deleted`, {
        undo: () => {
          list.splice(at, 0, r2);
          grid.setRows(ROWS);
          drawStats();
        }
      });
    }
  }
  var panel = window.bootstrap.Offcanvas.getOrCreateInstance($("#caPanel"));
  var form = $("#caForm");
  var f = (name) => form.elements[name];
  var slugTouched = false;
  function preview() {
    const parent = byId(f("parent").value);
    const slug = f("slug").value || slugify(f("name").value);
    $("#caSeoUrl").textContent = `northwind.example/shop/${parent ? `${parent.slug}/` : ""}${slug}`;
    $("#caSeoT").textContent = f("seoTitle").value || `${f("name").value || "Category"} \xB7 Northwind`;
    $("#caSeoD").textContent = f("seoDesc").value || f("desc").value || "A short description shows here.";
  }
  function edit(row, parent = null) {
    form.reset();
    form.classList.remove("was-validated");
    form.querySelectorAll(".is-invalid, .is-valid").forEach((el) => el.classList.remove("is-invalid", "is-valid"));
    const own = row ? parentOf(row) : parent;
    const sel = f("parent");
    sel.replaceChildren(
      new Option("Nothing, a top-level category", ""),
      ...ROWS.filter((r2) => r2 !== row).map((r2) => new Option(r2.name, r2.id))
    );
    sel.disabled = !!(row && row.children.length);
    sel.value = own ? own.id : "";
    f("id").value = row ? row.id : "";
    f("name").value = row ? row.name : "";
    f("slug").value = row ? row.slug : "";
    f("desc").value = row ? row.desc : "";
    f("visible").checked = row ? row.visible : true;
    f("featured").checked = row ? row.featured : false;
    slugTouched = !!row;
    $("#caPanelH").textContent = row ? `Edit ${row.name}` : parent ? `New subcategory in ${parent.name}` : "New category";
    $("#caSave").textContent = row ? "Save changes" : "Create category";
    form.querySelectorAll("[data-count]").forEach((el) => el.dispatchEvent(new Event("input", { bubbles: true })));
    preview();
    panel.show();
  }
  f("name").addEventListener("input", () => {
    if (!slugTouched) f("slug").value = slugify(f("name").value);
    preview();
  });
  f("slug").addEventListener("input", () => {
    slugTouched = f("slug").value !== "";
    preview();
  });
  ["parent", "seoTitle", "seoDesc", "desc"].forEach((n) => f(n).addEventListener("input", preview));
  $("#caPanel").addEventListener("shown.bs.offcanvas", () => f("name").focus());
  $("#caNew").addEventListener("click", () => edit(null));
  form.addEventListener("ombri:valid", () => {
    const id = f("id").value;
    const parent = byId(f("parent").value) || null;
    const data = {
      name: f("name").value.trim(),
      slug: f("slug").value,
      desc: f("desc").value.trim(),
      visible: f("visible").checked,
      featured: f("featured").checked,
      updated: "Today"
    };
    let row = id ? byId(id) : null;
    if (row) {
      Object.assign(row, data);
      const was = parentOf(row);
      if (!f("parent").disabled && was !== parent) {
        (was ? was.children : ROWS).splice((was ? was.children : ROWS).indexOf(row), 1);
        (parent ? parent.children : ROWS).push(row);
      }
    } else {
      row = { id: `c${++seq}`, icon: "folder", count: 0, children: [], ...data };
      (parent ? parent.children : ROWS).push(row);
    }
    grid.setRows(ROWS);
    drawStats();
    panel.hide();
    toast(id ? `${row.name} saved` : `${row.name} created${parent ? ` in ${parent.name}` : ""}`);
  });
  drawStats();
})();
