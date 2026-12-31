(() => {
  // src/js/core/dom.js
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var RAW = /* @__PURE__ */ Symbol("ombri.raw");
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
      if (typeof v === "object" && RAW in v) return v[RAW];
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
  var html = (strings, ...values) => build(strings, values, false);
  var render = (el, ...content) => el.replaceChildren(...content);

  // src/js/core/print.js
  function printSheets(papers) {
    document.querySelector(".print-sheets")?.remove();
    const holder = document.createElement("div");
    holder.className = "print-sheets";
    render(holder, html`${papers.map((p) => html`<div class="print-sheet">${p}</div>`)}`);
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

  // src/js/pages/settings.js
  var { dom, toast, settings, customizer, shapes } = window.Ombri;
  var { Modal } = window.bootstrap;
  var { $, $$, html: html2, render: render2, icon } = dom;
  var links = $$(".set-nav a");
  var mark = (id) => {
    links.forEach((a) => {
      if (a.hash === `#${id}`) {
        a.setAttribute("aria-current", "true");
        if (a.parentElement.scrollWidth > a.parentElement.clientWidth) a.scrollIntoView({ block: "nearest", inline: "nearest" });
      } else {
        a.removeAttribute("aria-current");
      }
    });
  };
  var secs = $$(".set-sec");
  var frame = 0;
  var track = () => {
    frame = 0;
    let cur = secs[0];
    secs.forEach((s) => {
      const edge = parseFloat(getComputedStyle(s).scrollMarginTop) + 8;
      if (s.getBoundingClientRect().top <= edge) cur = s;
    });
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) cur = secs[secs.length - 1];
    mark(cur.id);
  };
  window.addEventListener("scroll", () => {
    if (!frame) frame = requestAnimationFrame(track);
  });
  track();
  links.forEach((a) => a.addEventListener("click", () => mark(a.hash.slice(1))));
  var syncLook = () => {
    const s = settings.get();
    $$('[name="stScheme"]').forEach((r) => {
      r.checked = r.value === s.scheme;
    });
    $("#stMotion").checked = s.motion === "reduced";
    $("#stRtl").checked = s.dir === "rtl";
  };
  syncLook();
  settings.subscribe?.(syncLook);
  $$('[name="stScheme"]').forEach((r) => {
    r.addEventListener("change", () => {
      settings.set("scheme", r.value);
      toast(`Colour scheme: ${r.nextElementSibling.querySelector("b").textContent}`);
    });
  });
  $("#stMotion").addEventListener("change", (e) => settings.set("motion", e.target.checked ? "reduced" : "full"));
  $("#stRtl").addEventListener("change", (e) => settings.set("dir", e.target.checked ? "rtl" : "ltr"));
  $("[data-open-customizer]").addEventListener("click", () => customizer?.open());
  var signOut = (li) => {
    const name = li.querySelector(".set-lt b").textContent.trim();
    li.remove();
    return name;
  };
  $$("[data-signout]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const list = btn.closest(".set-list");
      const name = signOut(btn.closest("li"));
      list.querySelector("li")?.setAttribute("tabindex", "-1");
      list.querySelector("li")?.focus();
      toast(`Signed out of ${name}`);
    });
  });
  $("[data-signout-all]").addEventListener("click", (e) => {
    const others = $$("[data-signout]").map((b) => b.closest("li"));
    if (!others.length) {
      toast("You\u2019re only signed in here");
      return;
    }
    others.forEach(signOut);
    e.currentTarget.disabled = true;
    toast(`Signed out of ${others.length} other ${others.length === 1 ? "device" : "devices"}`);
  });
  $$("[data-role-name]").forEach((sel) => {
    sel.addEventListener("change", () => toast(`${sel.dataset.roleName} is now ${sel.value}`));
  });
  $$("[data-remove-member]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const li = btn.closest("li");
      const list = li.parentElement;
      const next = li.nextElementSibling;
      const name = li.querySelector(".set-lt b").textContent.trim();
      li.remove();
      list.setAttribute("tabindex", "-1");
      list.focus();
      toast(`${name} removed from the team`, {
        undo: () => {
          list.insertBefore(li, next);
          btn.focus();
        }
      });
    });
  });
  $$("[data-app]").forEach((sw) => {
    sw.addEventListener("change", () => toast(`${sw.dataset.app} ${sw.checked ? "connected" : "turned off"}`));
  });
  $$("[data-revoke]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const li = btn.closest("li");
      const name = li.querySelector(".set-lt b").textContent.trim();
      li.classList.add("is-revoked");
      li.querySelector(".set-lt small").textContent = "Revoked just now \xB7 no longer works";
      btn.disabled = true;
      btn.textContent = "Revoked";
      toast(`${name} key revoked`);
    });
  });
  $("#stPause").addEventListener("change", (e) => toast(e.target.checked ? "Store paused on this sample page only" : "Store open again"));
  var word = $("#stDelName");
  var go = $("#stDelGo");
  word.addEventListener("input", () => {
    go.disabled = word.value.trim().toLowerCase() !== word.dataset.confirmWord;
  });
  $("#stDelForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (go.disabled) return;
    Modal.getOrCreateInstance($("#stDelModal")).hide();
    word.value = "";
    go.disabled = true;
    toast("Nothing was deleted: this is a sample page");
  });
  var ask = (id) => Modal.getOrCreateInstance($(`#${id}`)).show();
  var hide = (id) => Modal.getOrCreateInstance($(`#${id}`)).hide();
  var rand = (n, chars = "abcdefghjkmnpqrstuvwxyz23456789") => Array.from(crypto.getRandomValues(new Uint32Array(n)), (x) => chars[x % chars.length]).join("");
  async function copyText(text, say) {
    try {
      await navigator.clipboard.writeText(text);
      toast(say);
    } catch {
      toast("Copying was blocked by the browser. Select the text and copy it by hand.");
    }
  }
  function saveFile(name, text) {
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain;charset=utf-8" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    toast(`${name} saved`);
  }
  var codes = [];
  function newCodes() {
    codes = Array.from({ length: 8 }, () => `${rand(4)}-${rand(4)}`);
    render2($("#stCodeList"), html2`${codes.map((c) => html2`<li class="mono">${c}</li>`)}`);
    $("#st2faNote").firstChild.textContent = "You have 8 backup codes left. ";
  }
  $("#stCodesCopy").addEventListener("click", () => copyText(codes.join("\n"), "Backup codes copied"));
  $("#stCodesSave").addEventListener(
    "click",
    () => saveFile(
      "northwind-backup-codes.txt",
      `Northwind backup codes, made ${(/* @__PURE__ */ new Date()).toLocaleDateString("en-GB")}
Each code works once.

${codes.join("\n")}
`
    )
  );
  var cancelled = false;
  var planSay = () => render2(
    $("#stPlanSay"),
    cancelled ? html2`<b>$29</b> a month. The plan ends on <time datetime="2027-01-01">January 1</time>, then the store moves to the free plan.` : html2`<b>$29</b> a month, billed monthly. Next bill on <time datetime="2027-01-01">January 1</time>.`
  );
  $("#stPlanCancelGo").addEventListener("click", () => {
    cancelled = true;
    planSay();
    $('[data-set="cancel-plan"]').textContent = "Keep my plan";
    hide("stPlanCancel");
    toast("Plan cancelled. It ends on January 1.");
  });
  var editing = null;
  var cardList = $("#stCards");
  var digits = (v) => v.replace(/\D/g, "");
  $("#stCardNo").addEventListener("input", (e) => {
    e.target.value = digits(e.target.value).slice(0, 16).replace(/(\d{4})(?=\d)/g, "$1 ");
  });
  $("#stCardExp").addEventListener("input", (e) => {
    const d = digits(e.target.value).slice(0, 4);
    e.target.value = d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
  });
  function openCard(li) {
    editing = li;
    $("#stCardForm").reset();
    $$("#stCardForm .is-invalid").forEach((x) => x.classList.remove("is-invalid"));
    render2($("#stCardH"), li ? "Update the card" : "Add a card");
    render2($("#stCardGo"), li ? "Save the card" : "Add the card");
    ask("stCard");
  }
  $("#stCard").addEventListener("shown.bs.modal", () => $("#stCardName").focus());
  $("#stCardForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const [mm, yy] = $("#stCardExp").value.split("/").map(Number);
    const checks = [
      ["#stCardName", $("#stCardName").value.trim().length > 1],
      ["#stCardNo", digits($("#stCardNo").value).length === 16],
      ["#stCardExp", mm >= 1 && mm <= 12 && (2e3 + yy > 2026 || 2e3 + yy === 2026 && mm === 12)],
      ["#stCardCvc", /^\d{3,4}$/.test($("#stCardCvc").value)]
    ];
    checks.forEach(([sel, ok]) => {
      $(sel).classList.toggle("is-invalid", !ok);
      $(sel).setAttribute("aria-invalid", String(!ok));
    });
    const bad = checks.find(([, ok]) => !ok);
    if (bad) {
      $(bad[0]).focus();
      return;
    }
    const no = digits($("#stCardNo").value);
    const brand = no.startsWith("4") ? ["VISA", "Visa", ""] : no.startsWith("3") ? ["AMEX", "Amex", "is-mc"] : ["MC", "Mastercard", "is-mc"];
    const row = html2`<li>
    <span class="set-card ${brand[2]}" aria-hidden="true">${brand[0]}</span>
    <span class="set-lt"><b>${brand[1]} ending ${no.slice(-4)}</b><small>Expires ${$("#stCardExp").value}</small></span>
    <button type="button" class="btn btn-sm btn-outline-neutral" data-set="card-edit">Edit</button>
  </li>`;
    if (editing) editing.replaceWith(row);
    else cardList.append(row);
    if ($("#stCardDefault").checked) {
      $$(".badge", cardList).forEach((b) => b.remove());
      $("li:last-child b", cardList)?.append(html2` <span class="badge badge-soft-neutral">Default</span>`);
    }
    hide("stCard");
    toast(editing ? "Card updated" : `${brand[1]} ending ${no.slice(-4)} added`);
  });
  function receipt(no, date, amount) {
    return html2`<article class="inv-paper" aria-label="Receipt ${no}">
    <header class="inv-top">
      <div class="inv-brand">
        <span class="inv-logo" aria-hidden="true"></span>
        <div><b>Ombri</b><span>Plans and billing</span></div>
      </div>
      <div class="inv-title">
        <h2>Receipt</h2>
        <span class="mono">${no}</span>
      </div>
    </header>
    <div class="inv-meta">
      <div>
        <h3>Billed to</h3>
        <b>Northwind Home Ltd</b><span>4 Mill Lane</span><span>Leeds LS1 4AB</span>
      </div>
      <dl>
        <div>
          <dt>Date</dt>
          <dd>${date}</dd>
        </div>
        <div>
          <dt>Paid with</dt>
          <dd>Visa ending 4242</dd>
        </div>
      </dl>
    </div>
    <table class="inv-lines">
      <caption class="visually-hidden">
        What the receipt is for
      </caption>
      <thead>
        <tr>
          <th scope="col">Item</th>
          <th scope="col" class="text-end">Amount</th>
        </tr>
      </thead>
      <tbody>
        <tr>
          <td><b>Growth plan</b><small>One month</small></td>
          <td class="text-end">${amount}</td>
        </tr>
      </tbody>
    </table>
    <p class="inv-legal">Thank you. This receipt is sample data from the Ombri admin template.</p>
  </article>`;
  }
  var invite = $("#stInviteForm");
  invite.addEventListener("ombri:valid", () => {
    const email = $("#stInvite").value.trim();
    const role = $("#stInviteRole").value;
    const li = html2`<li class="is-pending">
    <span class="av is-round" aria-hidden="true">${icon("mail")}</span>
    <span class="set-lt"><b>${email}</b><small>Invited today as ${role} · waiting</small></span>
    <button type="button" class="btn btn-sm btn-link" data-set="reinvite">Send again</button>
  </li>`.firstElementChild;
    $("#stMembers").append(li);
    invite.reset();
    toast(`Invite sent to ${email}`, { undo: () => li.remove() });
  });
  var madeKey = null;
  $("#stKey").addEventListener("show.bs.modal", () => {
    madeKey = null;
    $("#stKeyForm").reset();
    $("#stKeyName").classList.remove("is-invalid");
    $("#stKeyAsk").hidden = false;
    $("#stKeyShow").hidden = true;
    render2($("#stKeyGo"), "Make the key");
    $("#stKeyCancel").hidden = false;
  });
  $("#stKey").addEventListener("shown.bs.modal", () => $("#stKeyName").focus());
  $("#stKeyForm").addEventListener("submit", (e) => {
    e.preventDefault();
    if (madeKey) {
      copyText(madeKey, "Key copied");
      hide("stKey");
      return;
    }
    const name = $("#stKeyName").value.trim();
    $("#stKeyName").classList.toggle("is-invalid", !name);
    if (!name) {
      $("#stKeyName").focus();
      return;
    }
    const access = new FormData($("#stKeyForm")).get("access");
    madeKey = `nw_live_${rand(32, "abcdef0123456789")}`;
    render2($("#stKeyVal code"), madeKey);
    $("#stKeyAsk").hidden = true;
    $("#stKeyShow").hidden = false;
    render2($("#stKeyGo"), html2`${icon("copy")}Copy and close`);
    $("#stKeyCancel").hidden = true;
    $("#stKeys").prepend(
      html2`<li>
      <span class="set-li tone-3" data-shape="cookie" aria-hidden="true">${icon("key-round")}</span>
      <span class="set-lt"
        ><b>${name}</b
        ><small
          ><code>nw_live_••••••••${madeKey.slice(-4)}</code> · ${access} ·
          ${$("#stKeyEnds").value === "Never" ? "Never stops" : `Stops ${$("#stKeyEnds").value.toLowerCase()}`}</small
        ></span
      >
      <button type="button" class="btn btn-sm btn-outline-neutral" data-set="key-copy">Copy</button>
    </li>`
    );
    shapes.apply($("#stKeys"));
  });
  function exportAll() {
    const data = {
      store: "Northwind Home",
      made: (/* @__PURE__ */ new Date()).toISOString(),
      plan: { name: "Growth", price: 29, cancelled },
      team: $$("#stMembers .set-lt b").map((b) => b.firstChild.textContent.trim()),
      note: "Sample export from the Ombri admin template. Your app would add orders, products and customers."
    };
    const url = URL.createObjectURL(new Blob([`${JSON.stringify(data, null, 2)}
`], { type: "application/json" }));
    const a = Object.assign(document.createElement("a"), { href: url, download: "northwind-export.json" });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    toast("northwind-export.json saved");
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-set]");
    if (!b) return;
    const what = b.dataset.set;
    if (what === "codes") {
      newCodes();
      ask("stCodes");
    } else if (what === "cancel-plan") {
      if (!cancelled) ask("stPlanCancel");
      else {
        cancelled = false;
        planSay();
        b.textContent = "Cancel plan";
        toast("Your Growth plan carries on");
      }
    } else if (what === "card-add") openCard(null);
    else if (what === "card-edit") openCard(b.closest("li"));
    else if (what === "card-default") {
      const li = b.closest("ul.set-list > li");
      $$(".badge", cardList).forEach((x) => x.remove());
      $(".set-lt b", li).append(html2` <span class="badge badge-soft-neutral">Default</span>`);
      toast(`${$(".set-lt b", li).firstChild.textContent.trim()} is the default card now`);
    } else if (what === "card-remove") {
      const li = b.closest("ul.set-list > li");
      const next = li.nextElementSibling;
      const name = $(".set-lt b", li).firstChild.textContent.trim();
      li.remove();
      toast(`${name} removed`, { undo: () => cardList.insertBefore(li, next) });
    } else if (what === "receipt") {
      const tr = b.closest("tr");
      const [no, date, amount] = $$("td", tr).map((td) => td.textContent.trim());
      printSheets([receipt(no, date, amount)]);
    } else if (what === "reinvite") {
      toast(`Invite sent again to ${$(".set-lt b", b.closest("li")).textContent.trim()}`);
    } else if (what === "key-new") ask("stKey");
    else if (what === "key-copy") toast("Keys show in full only once, when they are made. Make a new key if this one is lost.");
    else if (what === "export") exportAll();
  });
})();
