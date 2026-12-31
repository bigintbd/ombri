(() => {
  // src/js/pages/notifications.js
  var { dom, toast } = window.Ombri;
  var { $, html, render, icon, tone } = dom;
  var KINDS = [
    ["all", "All"],
    ["unread", "Unread"],
    ["mention", "Mentions"],
    ["order", "Orders"],
    ["stock", "Stock"],
    ["system", "System"]
  ];
  var KIND_ICON = {
    order: "credit-card",
    stock: "package",
    mention: "at-sign",
    ship: "truck",
    system: "shield-alert",
    review: "star",
    team: "user-plus"
  };
  var KIND_OF = { ship: "order", review: "order", team: "system" };
  var NOW = new Date(2026, 11, 20, 15, 10);
  var at = (d, h, m) => new Date(2026, 11, 20 - d, h, m);
  var NOTES = [
    ["order", "Priya Nair paid order #4931", "$248.00 by card \xB7 2 items", at(0, 15, 2), true, "order.html?id=4931"],
    [
      "mention",
      "Leo Kim mentioned you in Order #4918",
      "\u201C@Alex can we send the replacement by Express?\u201D",
      at(0, 14, 40),
      true,
      "order.html?id=4918"
    ],
    ["stock", "Linen tote is running low", "8 left in stock \xB7 sells about 6 a day", at(0, 13, 18), true, "product.html?id=NW-1042"],
    [
      "review",
      "New 5-star review on Waffle bath towel",
      "\u201CSoft from the first wash, and the colour held.\u201D",
      at(0, 11, 5),
      false,
      "product.html?id=NW-7004"
    ],
    ["ship", "Order #4910 was delivered", "Hana Novak \xB7 DPD \xB7 signed by H. Novak", at(0, 9, 47), false, "order.html?id=4910"],
    ["system", "Two-step sign-in turned on for Sara Patel", "Changed by Alex Morgan from Settings", at(1, 18, 22), false, "settings.html"],
    [
      "order",
      "Refund of $39.00 sent for order #4844",
      "Back to the card ending 4242 in 3 to 5 days",
      at(1, 16, 9),
      true,
      "order.html?id=4844"
    ],
    ["stock", "Herb seed kit is out of stock", "0 left \xB7 14 people are waiting for it", at(1, 12, 30), false, "product.html?id=NW-6031"],
    [
      "mention",
      "Maya Reyes replied to your note",
      "\u201CSupplier confirmed the new linen colours for January.\u201D",
      at(1, 10, 2),
      false,
      "chat.html"
    ],
    ["team", "Ben Adeyemi joined the workspace", "Role: Support agent \xB7 invited by Alex Morgan", at(3, 9, 15), false, "roles.html"],
    ["order", "Payout of $4,812.40 is on its way", "Arrives in the account ending 0921 on Dec 19", at(3, 8, 0), false, "invoices.html"],
    [
      "system",
      "New sign-in from Chrome on Windows",
      "London, United Kingdom \xB7 if this wasn\u2019t you, change your password",
      at(4, 21, 44),
      true,
      "settings.html"
    ],
    ["ship", "Order #4888 is late", "DPD says it will arrive one day later than planned", at(5, 14, 12), false, "order.html?id=4888"],
    ["stock", "Restocked: Brass floor lamp", "20 added by Northwind Studio", at(8, 11, 0), false, "product.html?id=NW-3340"],
    ["system", "Your plan renews on Jan 1", "Team plan \xB7 $49 a month \xB7 card ending 4242", at(12, 9, 0), false, "pricing.html"]
  ].map(([kind, t, m, date, unread, href], i) => ({ id: i, kind, t, m, date, unread, href }));
  var filter = "all";
  var list = $("#ntList");
  var group = (d) => {
    const days = Math.round(
      (new Date(NOW.getFullYear(), NOW.getMonth(), NOW.getDate()) - new Date(d.getFullYear(), d.getMonth(), d.getDate())) / 864e5
    );
    return days === 0 ? "Today" : days === 1 ? "Yesterday" : days < 7 ? "Earlier this week" : "Older";
  };
  function ago(d) {
    const mins = Math.round((NOW - d) / 6e4);
    if (mins < 60) return `${mins} min ago`;
    if (mins < 24 * 60) return `${Math.round(mins / 60)} h ago`;
    return d.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  }
  var matches = (n) => filter === "all" || (filter === "unread" ? n.unread : (KIND_OF[n.kind] || n.kind) === filter);
  function draw() {
    const unread = NOTES.filter((n) => n.unread).length;
    render($("#ntSum"), unread ? `${unread} unread of ${NOTES.length}` : `All ${NOTES.length} read`);
    $("#ntAll").disabled = !unread;
    const counts = Object.fromEntries(
      KINDS.map(([k]) => [
        k,
        NOTES.filter((n) => k === "all" ? true : k === "unread" ? n.unread : (KIND_OF[n.kind] || n.kind) === k).length
      ])
    );
    render(
      $("#ntKinds"),
      html`${KINDS.map(
        ([k, label]) => html`<input type="radio" name="ntKind" id="ntK-${k}" value="${k}" ${dom.raw(k === filter ? "checked" : "")} /><label for="ntK-${k}"
            >${label}${counts[k] ? html`<span class="nt-n tn">${counts[k]}</span>` : ""}</label
          >`
      )}`
    );
    const shown = NOTES.filter(matches);
    $("#ntNone").hidden = shown.length > 0;
    const groups = [];
    shown.forEach((n) => {
      const g = group(n.date);
      if (!groups.length || groups[groups.length - 1].name !== g) groups.push({ name: g, rows: [] });
      groups[groups.length - 1].rows.push(n);
    });
    render(
      list,
      html`${groups.map(
        (g, gi) => html`<section class="nt-g" aria-labelledby="ntG${gi}">
          <h3 class="nt-gh" id="ntG${gi}">${g.name}</h3>
          <ul class="nt-list">
            ${g.rows.map(
          (n) => html`<li class="nt-i${n.unread ? " is-unread" : ""}" data-id="${n.id}">
                  <span
                    class="nt-ic ${tone(Object.keys(KIND_ICON).indexOf(n.kind))}"
                    data-shape="${["cookie", "flower", "clover"][n.id % 3]}"
                    aria-hidden="true"
                    >${icon(KIND_ICON[n.kind])}</span
                  >
                  <div class="nt-b">
                    <a class="nt-t" href="${n.href}">${n.t}</a>
                    <p class="nt-m">${n.m}</p>
                    <time class="nt-time" datetime="${n.date.toISOString()}">${ago(n.date)}</time>
                  </div>
                  <span class="nt-dot" aria-hidden="true"></span>
                  ${n.unread ? html`<span class="visually-hidden">Unread</span>` : ""}
                  <div class="nt-acts">
                    <button
                      type="button"
                      class="nt-a"
                      data-act="read"
                      aria-label="${n.unread ? "Mark as read" : "Mark as unread"}: ${n.t}"
                      data-tip="${n.unread ? "Mark as read" : "Mark as unread"}"
                    >
                      ${icon(n.unread ? "mail-open" : "mail")}</button
                    ><button type="button" class="nt-a" data-act="dismiss" aria-label="Dismiss: ${n.t}" data-tip="Dismiss">
                      ${icon("x")}
                    </button>
                  </div>
                </li>`
        )}
          </ul>
        </section>`
      )}`
    );
    window.Ombri.shapes.apply(list);
    window.Ombri.initTips?.(list);
  }
  $("#ntKinds").addEventListener("change", (e) => {
    filter = e.target.value;
    draw();
    $(`#ntK-${filter}`)?.focus();
  });
  $("#ntAll").addEventListener("click", () => {
    const before = NOTES.filter((n) => n.unread).map((n) => n.id);
    NOTES.forEach((n) => n.unread = false);
    draw();
    toast(`Marked ${before.length} as read`, {
      undo: () => {
        NOTES.forEach((n) => n.unread = before.includes(n.id));
        draw();
      }
    });
  });
  list.addEventListener("click", (e) => {
    const b = e.target.closest("[data-act]");
    const li = e.target.closest(".nt-i");
    if (!li) return;
    const n = NOTES.find((x) => x.id === Number(li.dataset.id));
    if (!b) {
      if (e.target.closest(".nt-t")) n.unread = false;
      return;
    }
    const next = li.nextElementSibling || li.previousElementSibling;
    if (b.dataset.act === "read") {
      n.unread = !n.unread;
      draw();
      $(`.nt-i[data-id="${n.id}"] [data-act="read"]`, list)?.focus();
      return;
    }
    const at0 = NOTES.indexOf(n);
    NOTES = NOTES.filter((x) => x !== n);
    draw();
    (next && $(`.nt-i[data-id="${next.dataset.id}"] .nt-a`, list))?.focus();
    toast("Notification dismissed", {
      undo: () => {
        NOTES.splice(at0, 0, n);
        draw();
      }
    });
  });
  var GRID = [
    ["Orders and payments", [true, true, true]],
    ["Mentions and replies", [true, true, true]],
    ["Stock", [true, false, true]],
    ["Reviews", [true, false, false]],
    ["Security", [true, true, true], true],
    ["Product news", [false, false, false]]
  ];
  var CH = ["In app", "Email", "Push"];
  render(
    $("#ntGrid"),
    html`${GRID.map(
      ([name, on, locked], r) => html`<tr>
        <th scope="row">${name}${locked ? html`<small>Always on, for your safety</small>` : ""}</th>
        ${on.map(
        (v, c) => html`<td>
              <div class="form-check form-switch m-0">
                <input
                  class="form-check-input"
                  type="checkbox"
                  role="switch"
                  id="ntS${r}${c}"
                  ${dom.raw(v ? "checked" : "")}
                  ${dom.raw(locked ? "disabled" : "")}
                /><label class="visually-hidden" for="ntS${r}${c}">${name}: ${CH[c]}</label>
              </div>
            </td>`
      )}
      </tr>`
    )}`
  );
  $("#ntGrid").addEventListener("change", (e) => {
    const sw = e.target;
    const [name, chan] = sw.labels[0].textContent.split(": ");
    toast(`${chan} for ${name.toLowerCase()} ${sw.checked ? "on" : "off"}`);
  });
  $("#ntQuiet").addEventListener(
    "change",
    (e) => toast(e.target.value ? `Quiet hours: ${e.target.selectedOptions[0].text}` : "Quiet hours off")
  );
  $("#ntDigest").addEventListener("change", (e) => {
    render($("#ntDigNote"), e.target.checked ? "Sent at 8 AM to alex@northwind.example." : "Off. Turn it on to get one email a day.");
  });
  draw();
})();
