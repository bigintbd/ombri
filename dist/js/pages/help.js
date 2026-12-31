(() => {
  // src/js/apps/ui.js
  var { $, $$ } = window.Ombri.dom;
  var fold = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  var words = (s) => fold(s).replace(/[^a-z0-9\s-]/g, " ").split(/\s+/).filter(Boolean);

  // src/js/pages/help.js
  var { dom, toast, shapes } = window.Ombri;
  var { $: $2, $$: $$2, html, render, icon } = dom;
  var TOPICS = [
    { id: "start", name: "Getting started", icon: "user-cog", about: "Opening an account, checks and your first order" },
    { id: "orders", name: "Orders", icon: "package", about: "Placing, changing and reordering" },
    { id: "delivery", name: "Delivery", icon: "truck", about: "Times, tracking and where we deliver" },
    { id: "billing", name: "Invoices and payment", icon: "file-text", about: "Terms, statements, VAT and cards" },
    { id: "returns", name: "Returns", icon: "rotate-ccw", about: "Damaged items, refunds and swaps" },
    { id: "team", name: "Your team", icon: "users", about: "Buyers, limits and who can see what" }
  ];
  var RAW = [
    [
      "start",
      "How we check a new trade account",
      "What we look at and how long it takes.",
      "We check the business name, address and VAT or company number you give us. On working days this takes under an hour. If anything does not match we email you and ask for a recent invoice or a photo of the shop front.",
      412,
      3
    ],
    [
      "start",
      "Placing your first trade order",
      "From the catalogue to the confirmation email.",
      "Open the catalogue, filter by range or by what is in stock, and add cases to the basket. Trade prices show on every product. Check the delivery address, choose how to pay and place the order. You get an email straight away and another when it ships.",
      380,
      9
    ],
    [
      "start",
      "Choosing between Starter, Trade and Pro",
      "Which plan suits the size of your business.",
      "Starter suits a single shop that orders a few times a year. Trade adds monthly terms, five buyer accounts and free delivery over $400. Pro adds unlimited buyers, 45-day terms, an account manager and your own label. You can change plan at any time.",
      290,
      14
    ],
    [
      "orders",
      "Setting up automatic reorders",
      "Keep your favourite lines in stock without thinking about it.",
      "On any product, choose Reorder and set the stock you like to keep and how many you sell in a week. We suggest an order before you run low. You approve it in two taps from the app or the email, or let it go through on its own.",
      520,
      2
    ],
    [
      "orders",
      "Changing an order after it is placed",
      "What you can change, and until when.",
      "You can change quantities, add lines or change the address until the order is picked, usually by 2 pm on the day it ships. Open the order and choose Change. After that, contact us and we will do what we can.",
      344,
      6
    ],
    [
      "orders",
      "Ordering by the case and by the piece",
      "Case prices, mixed cases and minimums.",
      "Most lines come in cases of 6, 12 or 24. Case prices are lower than the piece price. On Trade and Pro you can mix colours of the same product in one case.",
      160,
      21
    ],
    [
      "delivery",
      "Delivery times and cut-off",
      "When your order arrives, by country.",
      "Orders placed by 2 pm on a working day ship the same day. The UK and Ireland get them the next working day from Leeds; the rest of Europe gets them in two working days from Rotterdam. Delivery is free over $400 on Trade and Pro.",
      610,
      1
    ],
    [
      "delivery",
      "Tracking a delivery",
      "Find where your parcels are.",
      "Every shipping email has a tracking link for each parcel. You can also open the order in your account and choose Track. The driver texts the delivery contact an hour before arriving.",
      455,
      4
    ],
    [
      "delivery",
      "Delivering to more than one address",
      "Shops and hotels with several sites.",
      "Add each site as a delivery address in your account. On Pro you can split one order across sites, and each site gets its own delivery note.",
      120,
      30
    ],
    [
      "billing",
      "Paying on monthly terms",
      "How invoices, statements and due dates work.",
      "On Trade and Pro, each order is added to a monthly statement sent on the 1st. Pay by bank transfer within 30 days on Trade and 45 days on Pro. We send a reminder five days before the due date.",
      498,
      5
    ],
    [
      "billing",
      "VAT on your invoices",
      "When we add VAT and when we do not.",
      "UK customers pay VAT at 20%. Customers elsewhere in the EU pay no VAT when they give us a valid VAT number; without one we add VAT at 20%. Every invoice shows the VAT line.",
      302,
      12
    ],
    [
      "billing",
      "Changing the card you pay with",
      "Update your payment method.",
      "Open Billing in your account, choose Payment method and add the new card. It is used for the next renewal and for orders paid by card. Your card details go straight to the payment provider.",
      210,
      8
    ],
    [
      "returns",
      "Reporting a damaged item",
      "Something arrived broken or wrong.",
      "Within 7 days of delivery, open the order, choose Report a problem and add a photo. We send a replacement with your next order or straight away, whichever you prefer, and you do not need to send the broken item back.",
      388,
      2
    ],
    [
      "returns",
      "Returning unsold stock",
      "Swaps and refunds on lines that did not sell.",
      "On Trade and Pro, you can return up to 10% of what you bought in the last 90 days, unused and in its box. We collect it and credit your next statement.",
      233,
      18
    ],
    [
      "team",
      "Adding buyers to your account",
      "Give your staff their own sign-in.",
      "Open Team in your account and choose Invite. Each buyer gets their own sign-in, and you can see who placed each order. Starter has one buyer, Trade five and Pro as many as you need.",
      276,
      7
    ],
    [
      "team",
      "Setting a spending limit for a buyer",
      "Keep each buyer to a budget.",
      "Open Team, choose the buyer and set a limit per order or per month. Orders over the limit wait for an owner or manager to approve them.",
      198,
      11
    ]
  ];
  var ARTICLES = RAW.map(([topic2, title, summary, text, reads, ago], i) => ({ id: `a${i + 1}`, topic: topic2, title, summary, text, reads, ago }));
  var topic = (id) => TOPICS.find((t) => t.id === id);
  var turn = (name) => html`<svg class="ico-sm flip-rtl" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  var escapeRe = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  function mark(text, terms) {
    if (!terms.length) return text;
    const re = new RegExp(`(${terms.map(escapeRe).join("|")})`, "gi");
    return text.split(re).map((part) => terms.some((t) => fold(part) === fold(t)) ? html`<mark>${part}</mark>` : part);
  }
  var q = $2("#hcQ");
  function search() {
    const terms = words(q.value);
    const box = $2("#hcResults");
    $2("#hcTry").hidden = terms.length > 0;
    box.hidden = !terms.length;
    if (!terms.length) return;
    const hits = ARTICLES.map((a) => {
      const title = fold(a.title);
      const all = fold(`${a.title} ${a.summary} ${a.text}`);
      if (!terms.every((t) => all.includes(fold(t)))) return null;
      return { a, score: terms.reduce((s, t) => s + (title.includes(fold(t)) ? 3 : 1), 0) + a.reads / 1e3 };
    }).filter(Boolean).sort((x, y) => y.score - x.score);
    $2("#hcCount").textContent = hits.length ? `${hits.length} ${hits.length === 1 ? "article" : "articles"} for \u201C${q.value.trim()}\u201D` : `Nothing for \u201C${q.value.trim()}\u201D. Try fewer words, or contact us below.`;
    render(
      $2("#hcList"),
      html`${hits.slice(0, 6).map(
        ({ a }) => html`<li>
          <button type="button" class="hc-hit" data-open="${a.id}">
            <span class="hc-hit-t"><b>${mark(a.title, terms)}</b><small>${topic(a.topic).name} · ${mark(a.summary, terms)}</small></span>
            ${turn("chevron-right")}
          </button>
        </li>`
      )}`
    );
  }
  var timer = 0;
  q.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(search, 100);
  });
  $2("#hcForm").addEventListener("submit", (e) => {
    e.preventDefault();
    search();
    $2("#hcList button")?.focus();
  });
  $2("#hcTry").addEventListener("click", (e) => {
    const b = e.target.closest("[data-q]");
    if (!b) return;
    q.value = b.dataset.q;
    search();
    q.focus();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key !== "/" || e.target.closest("input, textarea, select, [contenteditable]")) return;
    e.preventDefault();
    q.focus();
  });
  render(
    $2("#hcTopics"),
    html`${TOPICS.map((t, i) => {
      const n = ARTICLES.filter((a) => a.topic === t.id).length;
      return html`<li>
      <button type="button" class="hc-topic" data-topic="${t.id}" aria-pressed="false">
        <span class="hc-topic-i tone-${i % 5 + 1}" data-shape="${["cookie", "flower", "clover"][i % 3]}" aria-hidden="true"
          >${icon(t.icon)}</span
        >
        <span class="hc-topic-t"><b>${t.name}</b><small>${t.about}</small></span>
        <span class="hc-topic-n">${n} articles</span>
      </button>
    </li>`;
    })}`
  );
  var current = "";
  function drawList() {
    const list = current ? ARTICLES.filter((a) => a.topic === current) : [...ARTICLES].sort((a, b) => b.reads - a.reads).slice(0, 6);
    $2("#hcPopH").textContent = current ? topic(current).name : "Popular articles";
    render(
      $2("#hcPopP"),
      current ? html`${topic(current).about}. <button type="button" class="hc-all" data-all>${turn("arrow-left")}All topics</button>` : "What other trade customers read this week"
    );
    render(
      $2("#hcPop"),
      html`${list.map(
        (a) => html`<li>
          <button type="button" class="hc-pop-b" data-open="${a.id}" aria-pressed="${String(open === a.id)}">
            <span><b>${a.title}</b><small>${a.summary}</small></span
            >${turn("chevron-right")}
          </button>
        </li>`
      )}`
    );
    $$2("#hcTopics [data-topic]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.topic === current)));
  }
  $2("#hcTopics").addEventListener("click", (e) => {
    const b = e.target.closest("[data-topic]");
    if (!b) return;
    current = current === b.dataset.topic ? "" : b.dataset.topic;
    drawList();
    if (current) {
      $2("#hcPopH").focus();
      $2("#hcPopH").scrollIntoView({ behavior: "smooth", block: "start" });
    }
  });
  $2("#hcPopP").addEventListener("click", (e) => {
    if (!e.target.closest("[data-all]")) return;
    current = "";
    drawList();
    $2("#hcPopH").focus();
  });
  var open = "";
  var votes = {};
  function read(id, focus = false) {
    const a = ARTICLES.find((x) => x.id === id);
    open = id;
    const t = topic(a.topic);
    render(
      $2("#hcRead"),
      html`<p class="hc-read-topic">${icon(t.icon)}${t.name}</p>
      <h3 id="hcReadH">${a.title}</h3>
      <p class="hc-read-meta">${icon("clock")}Updated ${a.ago === 1 ? "yesterday" : `${a.ago} days ago`} · ${a.reads} reads this week</p>
      <p class="hc-read-lead">${a.summary}</p>
      <p>${a.text}</p>
      <div class="hc-vote" role="group" aria-labelledby="hcVoteL">
        ${votes[id] ? html`<p class="hc-thanks" aria-live="polite">
                Thanks for telling us.${votes[id] === "no" ? html` <a href="#contact">Ask our team</a>` : ""}
              </p>` : html`<span id="hcVoteL">Did this answer your question?</span>
                <button type="button" class="btn btn-sm btn-outline-neutral" data-vote="yes">${icon("thumbs-up")}Yes</button>
                <button type="button" class="btn btn-sm btn-outline-neutral" data-vote="no">${icon("thumbs-down")}No</button>`}
      </div>`
    );
    drawList();
    if (focus) {
      const r = $2("#hcRead");
      r.focus({ preventScroll: true });
      r.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-open]");
    if (!b) return;
    read(b.dataset.open, true);
  });
  $2("#hcRead").addEventListener("click", (e) => {
    const b = e.target.closest("[data-vote]");
    if (!b) return;
    votes[open] = b.dataset.vote;
    read(open);
    $2("#hcRead").focus();
  });
  $2("#hcChat").addEventListener("click", () => toast("The chat opens here in your own site. This template has no chat service."));
  read([...ARTICLES].sort((a, b) => b.reads - a.reads)[0].id);
  shapes.apply(document);
})();
