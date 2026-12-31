(() => {
  var __defProp = Object.defineProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };

  // src/js/viz/index.js
  var viz_exports = {};
  __export(viz_exports, {
    COUNTRIES: () => COUNTRIES,
    PALETTE: () => PALETTE,
    bloom: () => bloom2,
    boxplot: () => boxplot2,
    calendar: () => calendar2,
    candle: () => candle2,
    colorAt: () => colorAt,
    donut: () => donut2,
    download: () => download,
    explore: () => explore2,
    full: () => full,
    funnel: () => funnel2,
    gantt: () => gantt2,
    gauge: () => gauge2,
    hbar: () => hbar2,
    heatmap: () => heatmap2,
    inline: () => inline,
    live: () => live2,
    pinmap: () => pinmap2,
    polarArea: () => polarArea2,
    radar: () => radar2,
    radialBars: () => radialBars2,
    range: () => range2,
    scatter: () => scatter2,
    short: () => short,
    spark: () => spark2,
    table: () => table,
    treemap: () => treemap2,
    worldmap: () => worldmap2,
    xy: () => xy2
  });

  // src/js/core/dom.js
  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  var RAW = /* @__PURE__ */ Symbol("ombri.raw");
  var $ = (selector, root = document) => root.querySelector(selector);
  var $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  var esc = (text) => String(text).replace(/[&<>"']/g, (c) => ESC[c]);
  var raw = (markup) => ({ [RAW]: String(markup) });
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
  var svg = (strings, ...values) => build(strings, values, true);
  var render = (el, ...content) => el.replaceChildren(...content);
  var spinner = () => html`<span class="spinner-border spinner-border-sm" aria-hidden="true"></span>`;
  var icon = (name, size = "sm") => html`<svg class="${size ? `ico-${size}` : "ico"}" aria-hidden="true"><use href="#i-${name}"></use></svg>`;
  var fmt = (n, decimals = 0) => Number(n).toLocaleString("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals });
  var tone = (i) => `tone-${i % 5 + 1}`;
  var reducedMotion = () => document.documentElement.dataset.motion === "reduced";
  var layoutMoving = () => document.documentElement.classList.contains("is-moving");
  var redraws = /* @__PURE__ */ new Set();
  var redrawRaf = 0;
  function redraw() {
    redrawRaf = 0;
    if (layoutMoving()) return;
    const until = performance.now() + 8;
    for (const fn of redraws) {
      redraws.delete(fn);
      fn();
      if (performance.now() > until) break;
    }
    if (redraws.size) redrawRaf = requestAnimationFrame(redraw);
  }
  function onResize(el, fn) {
    const ask = () => {
      redraws.add(fn);
      redrawRaf || (redrawRaf = requestAnimationFrame(redraw));
    };
    new ResizeObserver(ask).observe(el);
    document.addEventListener("ombri:relayout", ask);
    return ask;
  }

  // src/js/viz/base.js
  var PALETTE = ["--ch-1", "--ch-2", "--ch-3", "--ch-4", "--ch-5", "--ch-6"];
  var tok = (t2) => `var(${t2 || "--ch-1"})`;
  var colorAt = (i) => PALETTE[i % PALETTE.length];
  var uid = 0;
  var nextId = () => `v${++uid}`;
  var linkGroups = /* @__PURE__ */ new Map();
  function linked(el, name) {
    const peer = { at() {
    }, clear() {
    } };
    if (!name) return { peer, send() {
    }, end() {
    } };
    if (!linkGroups.has(name)) linkGroups.set(name, /* @__PURE__ */ new Map());
    const group = linkGroups.get(name);
    group.set(el, peer);
    const others = (fn) => group.forEach((p, box) => {
      if (!box.isConnected) group.delete(box);
      else if (p !== peer) fn(p);
    });
    return { peer, send: (label) => others((p) => p.at(label)), end: () => others((p) => p.clear()) };
  }
  function niceScale(maxValue, ticks = 4, minValue = 0) {
    const span = Math.max(maxValue - minValue, 1e-9);
    const raw2 = span * 1.06 / ticks;
    const mag = 10 ** Math.floor(Math.log10(raw2));
    const f = raw2 / mag;
    const step = mag * (f <= 1 ? 1 : f <= 2 ? 2 : f <= 2.5 ? 2.5 : f <= 5 ? 5 : 10);
    const min = Math.floor(minValue / step) * step;
    const n = Math.min(ticks, Math.max(2, Math.ceil((maxValue * 1.02 - min) / step)));
    return { min, max: min + step * n, step, ticks: Array.from({ length: n + 1 }, (_, i) => min + step * i) };
  }
  function short(v, o = {}) {
    const a = Math.abs(v);
    const n = a >= 1e6 ? `${+(v / 1e6).toFixed(1)}M` : a >= 1e3 ? `${+(v / 1e3).toFixed(1)}k` : fmt(v, o.decimals || 0);
    return `${o.money ? "$" : ""}${n}${o.pct ? "%" : o.unit || ""}`;
  }
  function full(v, o = {}) {
    return `${o.money ? "$" : ""}${fmt(v, o.decimals || 0)}${o.pct ? "%" : o.unit || ""}`;
  }
  function frame(el, label, cls = "") {
    const W = Math.round(el.clientWidth);
    const H = Math.round(el.clientHeight);
    if (!W || !H) return null;
    $(":scope > svg", el)?.remove();
    const f = html`<svg class="viz${cls ? ` ${cls}` : ""}" viewBox="0 0 ${W} ${H}" role="img" aria-label="${label}"></svg>`;
    const s = f.firstElementChild;
    el.prepend(f);
    return { s, W, H };
  }
  function tooltip(el) {
    const tip = $(":scope > .vtip", el) || el.appendChild(Object.assign(document.createElement("div"), { className: "vtip" }));
    tip.setAttribute("aria-hidden", "true");
    return {
      show(x, y, title, rows = []) {
        render(
          tip,
          html`${title ? html`<b class="vt-t">${title}</b>` : ""}${rows.map(
            (r) => html`<span class="vt-r" data-var-c="${tok(r.color)}"
              ><i></i>${r.name ? html`<span>${r.name}</span>` : ""}<b>${r.value}</b></span
            >`
          )}`
        );
        const W = el.clientWidth;
        const w = tip.offsetWidth;
        const h = tip.offsetHeight;
        const left = Math.min(Math.max(x - w / 2, 0), Math.max(W - w, 0));
        const top = y - h - 12 < 0 ? y + 16 : y - h - 12;
        tip.style.setProperty("--tx", `${left}px`);
        tip.style.setProperty("--ty", `${top}px`);
        tip.classList.add("show");
      },
      hide() {
        tip.classList.remove("show");
      }
    };
  }
  function legend(el, items, hidden, onChange, toggle = true) {
    if (!el) return;
    render(
      el,
      html`${items.map(
        (it) => toggle ? html`<button
            type="button"
            class="vl-i"
            data-var-c="${tok(it.color)}"
            aria-pressed="${String(!hidden.has(it.name))}"
            data-name="${it.name}"
          >
            <i class="${it.dashed ? "dash" : ""}"></i>${it.name}
          </button>` : html`<span class="vl-i" data-var-c="${tok(it.color)}"><i class="${it.dashed ? "dash" : ""}"></i>${it.name}</span>`
      )}`
    );
    if (!toggle || el.dataset.bound) return;
    el.dataset.bound = "1";
    el.addEventListener("click", (e) => {
      const b = e.target.closest(".vl-i");
      if (!b) return;
      const name = b.dataset.name;
      const on = hidden.has(name);
      if (!on && el.querySelectorAll('.vl-i[aria-pressed="true"]').length === 1) return;
      if (on) hidden.delete(name);
      else hidden.add(name);
      b.setAttribute("aria-pressed", String(on));
      onChange();
    });
  }
  function mount(el, draw) {
    let last = "";
    const run = (force) => {
      const key = `${el.clientWidth}x${el.clientHeight}`;
      if (!force && key === last) return;
      last = key;
      draw();
    };
    onResize(el, () => run(false));
    run(true);
    return () => run(true);
  }
  function barPath(x, y, w, h, r, horizontal = false) {
    if (w <= 0 || h <= 0) return "";
    if (horizontal) {
      const rr2 = Math.min(r, h / 2, w);
      return `M${x},${y} H${x + w - rr2} Q${x + w},${y} ${x + w},${y + rr2} V${y + h - rr2} Q${x + w},${y + h} ${x + w - rr2},${y + h} H${x} Z`;
    }
    const rr = Math.min(r, w / 2, h);
    return `M${x},${y + h} V${y + rr} Q${x},${y} ${x + rr},${y} H${x + w - rr} Q${x + w},${y} ${x + w},${y + rr} V${y + h} Z`;
  }
  function smooth(pts) {
    const n = pts.length;
    if (n < 2) return n ? `M${pts[0][0]},${pts[0][1]}` : "";
    const dx = [];
    const m = [];
    const t2 = [];
    for (let i = 0; i < n - 1; i++) {
      dx[i] = pts[i + 1][0] - pts[i][0];
      m[i] = (pts[i + 1][1] - pts[i][1]) / dx[i];
    }
    t2[0] = m[0];
    t2[n - 1] = m[n - 2];
    for (let i = 1; i < n - 1; i++) t2[i] = m[i - 1] * m[i] <= 0 ? 0 : (m[i - 1] + m[i]) / 2;
    for (let i = 0; i < n - 1; i++) {
      if (!m[i]) {
        t2[i] = 0;
        t2[i + 1] = 0;
        continue;
      }
      const a = t2[i] / m[i];
      const b = t2[i + 1] / m[i];
      const q = a * a + b * b;
      if (q > 9) {
        const k = 3 / Math.sqrt(q);
        t2[i] = k * a * m[i];
        t2[i + 1] = k * b * m[i];
      }
    }
    let d = `M${pts[0][0]},${pts[0][1]}`;
    for (let i = 0; i < n - 1; i++) {
      const h3 = dx[i] / 3;
      d += ` C${pts[i][0] + h3},${pts[i][1] + t2[i] * h3} ${pts[i + 1][0] - h3},${pts[i + 1][1] - t2[i + 1] * h3} ${pts[i + 1][0]},${pts[i + 1][1]}`;
    }
    return d;
  }
  function polar(cx, cy, r, deg) {
    const a = (deg - 90) * Math.PI / 180;
    return [cx + r * Math.cos(a), cy + r * Math.sin(a)];
  }
  function arcPath(cx, cy, R, r, a0, a1) {
    const sweep = Math.min(a1 - a0, 359.99);
    const large = sweep > 180 ? 1 : 0;
    const [x0, y0] = polar(cx, cy, R, a0);
    const [x1, y1] = polar(cx, cy, R, a0 + sweep);
    if (r <= 0) return `M${cx},${cy} L${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} Z`;
    const [x2, y2] = polar(cx, cy, r, a0 + sweep);
    const [x3, y3] = polar(cx, cy, r, a0);
    return `M${x0},${y0} A${R},${R} 0 ${large} 1 ${x1},${y1} L${x2},${y2} A${r},${r} 0 ${large} 0 ${x3},${y3} Z`;
  }
  function colorKey(el, color, min, max, opts = {}) {
    if (!el) return;
    render(
      el,
      html`<span class="tn">${full(min, opts)}</span><i class="vkey" data-var-c="${tok(color)}"></i
      ><span class="tn">${full(max, opts)}</span>`
    );
  }

  // src/js/viz/cartesian.js
  var PAD_T = 14;
  var PAD_B = 28;
  function xy(el, opts) {
    const hidden = new Set(opts.hidden || []);
    const id = nextId();
    const link = linked(el, opts.sync);
    const draw = () => {
      const f = frame(el, opts.label || "Chart", "viz-xy");
      if (!f) return;
      const { s, W, H } = f;
      const series = opts.series.filter((se) => !hidden.has(se.name));
      const n = opts.labels.length;
      const left = series.filter((se) => se.axis !== "right");
      const right = series.filter((se) => se.axis === "right");
      const hasBars = series.some((se) => se.type === "bar");
      const stackMax = (list, type) => {
        const st = list.filter((se) => se.type === type);
        return st.length ? Math.max(...opts.labels.map((_, i) => st.reduce((a, se) => a + se.values[i], 0))) : 0;
      };
      const maxOf = (list) => Math.max(
        1,
        ...opts.stacked ? [stackMax(list, "bar"), stackMax(list, "area"), ...list.filter((se) => se.type === "line").flatMap((se) => se.values)] : list.flatMap((se) => se.values)
      );
      const few = H < 170 ? 2 : 4;
      const L = niceScale(maxOf(left), few);
      const R = right.length ? niceScale(maxOf(right), few) : null;
      const gl = 44;
      const gr = R ? 44 : 8;
      const cw = W - gl - gr;
      const ch = H - PAD_T - PAD_B;
      const slot = cw / n;
      const x = (i) => hasBars ? gl + slot * (i + 0.5) : gl + (n === 1 ? cw / 2 : i / (n - 1) * cw);
      const yL = (v) => PAD_T + ch - (v - L.min) / (L.max - L.min) * ch;
      const yR = (v) => PAD_T + ch - (v - R.min) / (R.max - R.min) * ch;
      const yOf = (se) => se.axis === "right" ? yR : yL;
      const base = PAD_T + ch;
      const grid = L.ticks.slice(1).map((t2) => svg`<line class="vg" x1="${gl}" x2="${W - gr}" y1="${yL(t2)}" y2="${yL(t2)}"></line>`);
      const axisL = L.ticks.slice(1).map((t2) => svg`<text class="va" x="${gl - 8}" y="${yL(t2) + 4}" text-anchor="end">${short(t2, opts)}</text>`);
      const axisR = R ? R.ticks.slice(1).map((t2) => svg`<text class="va" x="${W - gr + 8}" y="${yR(t2) + 4}">${short(t2, opts.rightFormat || {})}</text>`) : [];
      const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(cw / 56))));
      const xl = opts.labels.map(
        (l, i) => i % every === 0 ? svg`<text class="vx" x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>` : ""
      );
      const barSeries = series.filter((se) => se.type === "bar");
      const marks = [];
      if (barSeries.length) {
        const groups = opts.stacked ? 1 : barSeries.length;
        const bw = Math.max(3, Math.min(22, slot * 0.68 / groups));
        opts.labels.forEach((lab, i) => {
          let acc = 0;
          barSeries.forEach((se, j) => {
            const v = se.values[i];
            const y = yOf(se);
            let x0;
            let top;
            let h;
            if (opts.stacked) {
              x0 = x(i) - bw / 2;
              top = y(acc + v);
              h = y(acc) - top;
              acc += v;
            } else {
              x0 = x(i) - (groups * bw + (groups - 1) * 3) / 2 + j * (bw + 3);
              top = y(v);
              h = base - top;
            }
            const isTop = !opts.stacked || j === barSeries.length - 1;
            marks.push(
              svg`<path class="vb" data-var-c="${tok(se.color)}" data-var-d="${i * 22}ms" d="${isTop ? barPath(x0, top, bw, h, 5) : `M${x0},${top}h${bw}v${h}h${-bw}Z`}"><title>${lab}, ${se.name}: ${full(v, se.axis === "right" ? opts.rightFormat || {} : opts)}</title></path>`
            );
          });
        });
      }
      const lower = opts.labels.map(() => 0);
      const pts = {};
      series.filter((se) => se.type === "area").forEach((se) => {
        const y = yOf(se);
        const upper = se.values.map((v, i) => opts.stacked ? lower[i] + v : v);
        const top = upper.map((v, i) => [x(i), y(v)]);
        const bottom = opts.stacked ? lower.map((v, i) => [x(i), y(v)]).reverse() : [
          [x(n - 1), base],
          [x(0), base]
        ];
        const line = smooth(top);
        const fill = opts.stacked ? `${line} L${bottom.map((p) => p.join(",")).join(" L")} Z` : `${line} L${x(n - 1)},${base} L${x(0)},${base} Z`;
        marks.push(svg`<path class="var${opts.stacked ? " stack" : ""}" data-var-c="${tok(se.color)}" d="${fill}" fill="url(#${id}-${se.color.slice(2)})"></path>
          <path class="vln" data-var-c="${tok(se.color)}" d="${line}"></path>`);
        pts[se.name] = top;
        if (opts.stacked) upper.forEach((v, i) => lower[i] = v);
      });
      series.filter((se) => se.type === "line").forEach((se) => {
        const y = yOf(se);
        const P = se.values.map((v, i) => [x(i), y(v)]);
        marks.push(svg`<path class="vln${se.dashed ? " dash" : ""}" data-var-c="${tok(se.color)}" d="${smooth(P)}"></path>`);
        pts[se.name] = P;
      });
      const grads = series.filter((se) => se.type === "area").map(
        (se) => svg`<linearGradient id="${id}-${se.color.slice(2)}" x1="0" x2="0" y1="0" y2="1" data-var-c="${tok(se.color)}"><stop class="vgs" offset="0"></stop><stop class="vgs end" offset="1"></stop></linearGradient>`
      );
      s.append(svg`<defs>${grads}</defs>${grid}${xl}<rect class="vband" y="${PAD_T}" height="${ch}" width="${hasBars ? slot : 0}"></rect>
      ${marks}${axisL}${axisR}<line class="vguide" y1="${PAD_T}" y2="${base}"></line>
      ${series.filter((se) => pts[se.name]).map((se) => svg`<circle class="vdot" r="4.5" data-name="${se.name}" data-var-c="${tok(se.color)}"></circle>`)}
      <rect class="vhit" x="${gl}" width="${cw}" height="${H}"></rect>`);
      const tip = tooltip(el);
      const band = $(".vband", s);
      const guide = $(".vguide", s);
      const hit = $(".vhit", s);
      const place = (i) => {
        const cx = x(i);
        band.setAttribute("x", cx - slot / 2);
        guide.setAttribute("x1", cx);
        guide.setAttribute("x2", cx);
        s.querySelectorAll(".vdot").forEach((d) => {
          const p = pts[d.dataset.name][i];
          d.setAttribute("cx", p[0]);
          d.setAttribute("cy", p[1]);
        });
        s.classList.add("hover");
        return cx;
      };
      link.peer.at = (label) => {
        const i = opts.labels.indexOf(label);
        if (i < 0) s.classList.remove("hover");
        else place(i);
      };
      link.peer.clear = () => s.classList.remove("hover");
      hit.onpointermove = (e) => {
        const box = s.getBoundingClientRect();
        const px = (e.clientX - box.left) / box.width * W - gl;
        const i = Math.max(0, Math.min(n - 1, hasBars ? Math.floor(px / slot) : Math.round(px / cw * (n - 1))));
        const cx = place(i);
        const ys = Object.values(pts).map((p) => p[i][1]);
        tip.show(
          cx / W * el.clientWidth,
          (ys.length ? Math.min(...ys) : PAD_T + 20) / H * el.clientHeight,
          opts.labels[i],
          series.map((se) => ({
            name: se.name,
            value: full(se.values[i], se.axis === "right" ? opts.rightFormat || {} : opts),
            color: se.color
          }))
        );
        link.send(opts.labels[i]);
      };
      hit.onpointerleave = () => {
        s.classList.remove("hover");
        tip.hide();
        link.end();
      };
    };
    const redraw2 = mount(el, draw);
    legend(opts.legend, opts.series, hidden, redraw2, opts.toggle !== false);
    return redraw2;
  }
  function hbar(el, opts) {
    const hidden = /* @__PURE__ */ new Set();
    const draw = () => {
      const f = frame(el, opts.label || "Bar chart", "viz-h");
      if (!f) return;
      const { s, W, H } = f;
      const series = opts.series.filter((se) => !hidden.has(se.name));
      const n = opts.labels.length;
      const nameW = Math.min(opts.nameWidth || 112, W * 0.38);
      const row = H / n;
      const totals = opts.labels.map((_, i) => series.reduce((a, se) => a + se.values[i], 0));
      const shown = opts.labels.map((_, i) => opts.stacked ? totals[i] : series[0] ? series[0].values[i] : 0);
      const valW = opts.total === false ? 8 : Math.max(44, Math.max(...shown.map((v) => short(v, opts).length)) * 7.4 + 12);
      const cw = W - nameW - valW;
      const max = opts.max || (opts.stacked ? Math.max(...totals) : Math.max(...series.flatMap((se) => se.values)));
      const k = opts.stacked ? 1 : series.length;
      const bh = Math.max(6, Math.min(16, row * 0.62 / k));
      const rows = opts.labels.map((lab, i) => {
        const cy = row * (i + 0.5);
        let acc = 0;
        const marks = series.map((se, j) => {
          const v = se.values[i];
          const w = v / max * cw;
          const x0 = nameW + (opts.stacked ? acc / max * cw : 0);
          const y0 = opts.stacked ? cy - bh / 2 : cy - (k * bh + (k - 1) * 3) / 2 + j * (bh + 3);
          acc += v;
          const last = !opts.stacked || j === series.length - 1;
          return svg`<path class="vb h" data-var-c="${tok(se.color)}" data-var-d="${i * 30}ms" d="${last ? barPath(x0, y0, w, bh, 5, true) : `M${x0},${y0}h${w}v${bh}h${-w}Z`}"><title>${lab}, ${se.name}: ${full(v, opts)}</title></path>`;
        });
        const value = shown[i];
        return svg`<rect class="vtrack" x="${nameW}" y="${cy - (opts.stacked ? bh : k * bh + (k - 1) * 3) / 2}" width="${cw}" height="${opts.stacked ? bh : k * bh + (k - 1) * 3}" rx="5"></rect>
        <text class="vn" x="0" y="${cy + 4}">${lab}</text>${marks}
        ${opts.total === false ? "" : svg`<text class="vv" x="${W}" y="${cy + 4}" text-anchor="end">${short(value, opts)}</text>`}`;
      });
      s.append(svg`${rows}`);
    };
    const redraw2 = mount(el, draw);
    legend(opts.legend, opts.series, hidden, redraw2, opts.series.length > 1 && opts.toggle !== false);
    return redraw2;
  }

  // src/js/viz/radial.js
  function donut(el, opts) {
    const draw = () => {
      const f = frame(el, opts.label || "Donut chart", "viz-donut");
      if (!f) return;
      const { s, W, H } = f;
      const total = opts.items.reduce((a2, it) => a2 + it.value, 0) || 1;
      const R = Math.min(W, H) / 2 - 6;
      const r = opts.pie ? 0 : R * (opts.thickness || 0.64);
      const cx = W / 2;
      const cy = H / 2;
      const gap = opts.items.length > 1 ? opts.pie ? 1.2 : 2.4 : 0;
      let a = 0;
      const segs = opts.items.map((it, i) => {
        const sweep = it.value / total * 360;
        const a0 = a + gap / 2;
        const a1 = a + Math.max(sweep - gap / 2, a0 - a + 0.1);
        const mid = a + sweep / 2;
        a += sweep;
        const [ox, oy] = polar(0, 0, 6, mid);
        return svg`<path class="vseg" data-i="${i}" data-var-c="${tok(it.color)}" data-var-ox="${ox}px" data-var-oy="${oy}px" data-var-d="${i * 70}ms" d="${arcPath(cx, cy, R, r, a0, a1)}"><title>${it.name}: ${full(it.value, opts)} (${Math.round(it.value / total * 100)}%)</title></path>`;
      });
      s.append(svg`${segs}`);
      if (opts.center && !opts.pie) {
        s.append(svg`<text class="vc-v" x="${cx}" y="${cy + 2}" text-anchor="middle">${opts.center.value}</text>
        <text class="vc-l" x="${cx}" y="${cy + 20}" text-anchor="middle">${opts.center.label}</text>`);
      }
      const tip = tooltip(el);
      s.onpointerover = (e) => {
        const p = e.target.closest(".vseg");
        if (!p) return;
        const it = opts.items[p.dataset.i];
        lift(+p.dataset.i);
        const box = el.getBoundingClientRect();
        tip.show(e.clientX - box.left, e.clientY - box.top, it.name, [
          { value: `${full(it.value, opts)} \xB7 ${Math.round(it.value / total * 100)}%`, color: it.color }
        ]);
      };
      s.onpointerleave = () => {
        lift(-1);
        tip.hide();
      };
    };
    const lift = (i) => {
      $$(".vseg", el).forEach((p) => p.classList.toggle("up", +p.dataset.i === i));
      if (opts.legend) $$("li", opts.legend).forEach((li, j) => li.classList.toggle("up", j === i));
    };
    if (opts.legend) {
      const total = opts.items.reduce((a, it) => a + it.value, 0) || 1;
      render(
        opts.legend,
        html`${opts.items.map(
          (it) => html`<li data-var-c="${tok(it.color)}">
            <i></i><span>${it.name}</span><b class="tn">${short(it.value, opts)}</b
            ><small class="tn">${Math.round(it.value / total * 100)}%</small>
          </li>`
        )}`
      );
      $$("li", opts.legend).forEach((li, i) => {
        li.addEventListener("pointerenter", () => lift(i));
        li.addEventListener("pointerleave", () => lift(-1));
      });
    }
    return mount(el, draw);
  }
  function radialBars(el, opts) {
    const draw = () => {
      const f = frame(el, opts.label || "Progress rings", "viz-radial");
      if (!f) return;
      const { s, W, H } = f;
      const cx = W / 2;
      const cy = H / 2;
      const n = opts.items.length;
      const R = Math.min(W, H) / 2 - 4;
      const inner = R * (opts.inner || 0.38);
      const band = (R - inner) / n;
      const sw = Math.max(5, band - 5);
      const rings = opts.items.map((it, i) => {
        const r = R - band * i - band / 2;
        const C = 2 * Math.PI * r;
        const len = Math.min(it.value, 100) / 100 * C;
        return svg`<circle class="vring-t" cx="${cx}" cy="${cy}" r="${r}" stroke-width="${sw}"></circle>
        <circle class="vring" cx="${cx}" cy="${cy}" r="${r}" stroke-width="${sw}" data-var-c="${tok(it.color)}" data-var-d="${i * 90}ms"
          stroke-dasharray="${reducedMotion() ? len : 0} ${C}" data-len="${len}" data-circ="${C}" transform="rotate(-90 ${cx} ${cy})"
          ><title>${it.name}: ${Math.round(it.value)}%</title></circle>`;
      });
      s.append(svg`${rings}`);
      if (opts.center) {
        s.append(svg`<text class="vc-v" x="${cx}" y="${cy + 2}" text-anchor="middle">${opts.center.value}</text>
        <text class="vc-l" x="${cx}" y="${cy + 19}" text-anchor="middle">${opts.center.label}</text>`);
      }
      requestAnimationFrame(
        () => requestAnimationFrame(() => $$(".vring", s).forEach((c) => c.setAttribute("stroke-dasharray", `${c.dataset.len} ${c.dataset.circ}`)))
      );
    };
    if (opts.legend) {
      render(
        opts.legend,
        html`${opts.items.map(
          (it) => html`<li data-var-c="${tok(it.color)}"><i></i><span>${it.name}</span><b class="tn">${Math.round(it.value)}%</b></li>`
        )}`
      );
    }
    return mount(el, draw);
  }
  function gauge(el, opts) {
    const draw = () => {
      const f = frame(el, opts.label || "Gauge", "viz-gauge");
      if (!f) return;
      const { s, W, H } = f;
      const min = opts.min || 0;
      const max = opts.max ?? 100;
      const cx = W / 2;
      const R = Math.min(W / 2 - 4, H - 60, 150);
      const cy = (H - 54 - R) / 2 + R + 4;
      const r = R * 0.76;
      const at = (v) => -90 + (Math.min(Math.max(v, min), max) - min) / (max - min) * 180;
      let from = min;
      const bands = (opts.bands || [{ to: max, color: "--ch-1" }]).map((b) => {
        const p = svg`<path class="vgb" data-var-c="${tok(b.color)}" d="${arcPath(cx, cy, R, r, at(from) + 0.8, at(b.to) - 0.8)}"></path>`;
        from = b.to;
        return p;
      });
      const band = (opts.bands || []).find((b) => opts.value <= b.to) || { color: "--ch-1" };
      const [nx, ny] = polar(cx, cy, r - 10, at(opts.value));
      s.append(svg`${bands}
      <path class="vgv" data-var-c="${tok(band.color)}" d="${arcPath(cx, cy, R + 2, r - 2, -90, Math.max(at(opts.value), -89.5))}"></path>
      <line class="vneedle" x1="${cx}" y1="${cy}" x2="${nx}" y2="${ny}"></line><circle class="vhub" cx="${cx}" cy="${cy}" r="6"></circle>
      ${R >= 72 ? svg`<text class="vg-min" x="${cx - (R + r) / 2}" y="${cy + 20}" text-anchor="middle">${short(min, opts)}</text>
            <text class="vg-max" x="${cx + (R + r) / 2}" y="${cy + 20}" text-anchor="middle">${short(max, opts)}</text>` : ""}
      <text class="vc-v" x="${cx}" y="${cy + 38}" text-anchor="middle">${full(opts.value, opts)}</text>
      ${opts.caption ? svg`<text class="vc-l" x="${cx}" y="${cy + 54}" text-anchor="middle">${opts.caption}</text>` : ""}`);
      s.setAttribute("aria-label", `${opts.label || "Gauge"}: ${full(opts.value, opts)}`);
    };
    return mount(el, draw);
  }

  // src/js/viz/radar.js
  function radar(el, opts) {
    const hidden = /* @__PURE__ */ new Set();
    const draw = () => {
      const f = frame(el, opts.label || "Radar chart", "viz-radar");
      if (!f) return;
      const { s, W, H } = f;
      const n = opts.axes.length;
      const cx = W / 2;
      const cy = H / 2 + 4;
      const R = Math.min(W / 2 - 64, H / 2 - 24);
      const max = opts.max || niceScale(Math.max(...opts.series.flatMap((se) => se.values))).max;
      const step = 360 / n;
      const rings = [0.25, 0.5, 0.75, 1].map(
        (k) => svg`<polygon class="vrg" points="${opts.axes.map((_, i) => polar(cx, cy, R * k, i * step).join(",")).join(" ")}"></polygon>`
      );
      const spokes = opts.axes.map((a, i) => {
        const [x, y] = polar(cx, cy, R, i * step);
        const [tx, ty] = polar(cx, cy, R + 16, i * step);
        const anchor = Math.abs(tx - cx) < 6 ? "middle" : tx > cx ? "start" : "end";
        return svg`<line class="vrs" x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"></line><text class="vra" x="${tx}" y="${ty + 4}" text-anchor="${anchor}">${a}</text>`;
      });
      const shapes = opts.series.filter((se) => !hidden.has(se.name)).map((se, j) => {
        const pts = se.values.map((v, i) => polar(cx, cy, Math.min(v, max) / max * R, i * step));
        return svg`<g class="vrp" data-var-c="${tok(se.color)}" data-var-d="${j * 120}ms"><polygon points="${pts.map((p) => p.join(",")).join(" ")}"><title>${se.name}</title></polygon>
          ${pts.map((p, i) => svg`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" data-i="${i}" data-s="${se.name}"><title>${se.name}, ${opts.axes[i]}: ${se.values[i]}</title></circle>`)}</g>`;
      });
      s.append(svg`${rings}${spokes}${shapes}`);
      const tip = tooltip(el);
      s.onpointerover = (e) => {
        const c = e.target.closest("circle[data-i]");
        if (!c) return;
        const i = +c.dataset.i;
        const box = el.getBoundingClientRect();
        tip.show(
          e.clientX - box.left,
          e.clientY - box.top,
          opts.axes[i],
          opts.series.filter((se) => !hidden.has(se.name)).map((se) => ({ name: se.name, value: String(se.values[i]), color: se.color }))
        );
      };
      s.onpointerleave = () => tip.hide();
    };
    const redraw2 = mount(el, draw);
    legend(opts.legend, opts.series, hidden, redraw2);
    return redraw2;
  }

  // src/js/viz/bloom.js
  function petal(cx, cy, r0, r1, angle, half) {
    const mid = r0 + (r1 - r0) * 0.55;
    const [bx, by] = polar(cx, cy, r0, angle);
    const [lx, ly] = polar(cx, cy, mid, angle - half);
    const [rx, ry] = polar(cx, cy, mid, angle + half);
    const [tx, ty] = polar(cx, cy, r1, angle);
    const [tlx, tly] = polar(cx, cy, r1, angle - half * 0.6);
    const [trx, try_] = polar(cx, cy, r1, angle + half * 0.6);
    return `M${bx},${by} Q${lx},${ly} ${tlx},${tly} Q${tx},${ty} ${trx},${try_} Q${rx},${ry} ${bx},${by} Z`;
  }
  function bloom(el, opts) {
    const tip = tooltip(el);
    const n = opts.values.length;
    const label = opts.label || "Bloom chart";
    const later = (i) => i > (opts.now ?? n - 1);
    const value = (i) => `${full(opts.values[i], opts)}${later(i) ? ` ${opts.later || "expected"}` : ""}`;
    el.classList.add("vb-host");
    el.tabIndex = 0;
    el.setAttribute("role", "group");
    el.setAttribute("aria-label", `${label}. Use the arrow keys to read each petal.`);
    if (!$(":scope > .vb-say", el)) {
      el.append(
        html`<p class="visually-hidden vb-say" aria-live="polite"></p>
        <table class="visually-hidden vb-table">
          <caption>
            ${label}
          </caption>
          <thead>
            <tr>
              <th scope="col">${opts.slot || "Time"}</th>
              <th scope="col">${opts.measure || "Value"}</th>
            </tr>
          </thead>
          <tbody>
            ${opts.values.map(
          (_, i) => html`<tr>
                  <th scope="row">${opts.labels[i]}</th>
                  <td>${value(i)}</td>
                </tr>`
        )}
          </tbody>
        </table>`
      );
    }
    const say2 = $(":scope > .vb-say", el);
    const draw = () => {
      const f = frame(el, label, "viz-bloom");
      if (!f) return;
      const { s, W, H } = f;
      const cx = W / 2;
      const cy = H / 2;
      const R = Math.min(W, H) / 2 - 16;
      const r0 = R * 0.3;
      const max = Math.max(...opts.values) || 1;
      const step = 360 / n;
      const half = Math.min(step * 0.42, 12);
      const now = opts.now ?? n - 1;
      const ticks = opts.ticks || [0, n / 4, n / 2, 3 * n / 4].map(Math.round);
      const peak = opts.values.indexOf(max);
      const petals = opts.values.map((v, i) => {
        const r1 = r0 + Math.max(0.08, v / max) * (R - r0);
        const cls = i > now ? "vb-p is-later" : i === now ? "vb-p is-now" : i === peak ? "vb-p is-peak" : "vb-p";
        return svg`<path class="${cls}" data-i="${i}" data-var-d="${i * 34}ms" d="${petal(cx, cy, r0, r1, i * step, half)}"
        ><title>${opts.labels[i]}: ${value(i)}</title></path>`;
      });
      const rim = ticks.map((i) => {
        const [x, y] = polar(cx, cy, R + 10, i * step);
        return svg`<text class="vb-t" x="${x}" y="${y + 4}" text-anchor="middle">${opts.labels[i]}</text>`;
      });
      s.append(svg`<circle class="vb-ring" cx="${cx}" cy="${cy}" r="${r0 - 4}"></circle><g class="vb-ps">${petals}</g>${rim}`);
    };
    const box = () => el.getBoundingClientRect();
    const show = (i, x, y) => {
      $$(".vb-p", el).forEach((q) => q.classList.toggle("up", +q.dataset.i === i));
      tip.show(x, y, opts.labels[i], [{ value: value(i), color: "--ch-1" }]);
      opts.onPick?.(i);
    };
    const clear = () => {
      $$(".vb-p", el).forEach((q) => q.classList.remove("up"));
      tip.hide();
      opts.onPick?.(-1);
    };
    el.addEventListener("pointerover", (e) => {
      const p = e.target.closest(".vb-p");
      if (p) show(+p.dataset.i, e.clientX - box().left, e.clientY - box().top);
    });
    el.addEventListener("pointerleave", clear);
    let cur = -1;
    const go = (i) => {
      cur = (i + n) % n;
      const p = $(`.vb-p[data-i="${cur}"]`, el);
      if (!p) return;
      const r = p.getBoundingClientRect();
      show(cur, r.left + r.width / 2 - box().left, r.top - box().top);
      render(say2, `${opts.labels[cur]}: ${value(cur)}`);
    };
    const MOVES = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 };
    el.addEventListener("keydown", (e) => {
      let to = null;
      if (e.key in MOVES) to = cur < 0 ? opts.now ?? 0 : cur + MOVES[e.key];
      else if (e.key === "Home") to = 0;
      else if (e.key === "End") to = n - 1;
      else if (e.key === "Escape" && cur >= 0) {
        cur = -1;
        clear();
        e.preventDefault();
        return;
      }
      if (to === null) return;
      e.preventDefault();
      go(to);
    });
    el.addEventListener("blur", () => {
      cur = -1;
      clear();
    });
    return mount(el, draw);
  }

  // src/js/viz/scatter.js
  function scatter(el, opts) {
    const hidden = /* @__PURE__ */ new Set();
    const draw = () => {
      const f = frame(el, opts.label || "Scatter chart", "viz-scatter");
      if (!f) return;
      const { s, W, H } = f;
      const series = opts.series.filter((se) => !hidden.has(se.name));
      const all = opts.series.flatMap((se) => se.points);
      const X = niceScale(Math.max(...all.map((p) => p.x)), 4, opts.x.min || 0);
      const Y = niceScale(Math.max(...all.map((p) => p.y)), 4, opts.y.min || 0);
      const rMax = Math.max(...all.map((p) => p.r || 1));
      const gl = opts.y.label ? 64 : 48;
      const gb = 40;
      const cw = W - gl - 14;
      const ch = H - gb - 12;
      const px = (v) => gl + (v - X.min) / (X.max - X.min) * cw;
      const py = (v) => 12 + ch - (v - Y.min) / (Y.max - Y.min) * ch;
      const grid = [
        ...Y.ticks.map(
          (t2) => svg`<line class="vg" x1="${gl}" x2="${W - 14}" y1="${py(t2)}" y2="${py(t2)}"></line>
        <text class="va" x="${gl - 8}" y="${py(t2) + 4}" text-anchor="end">${short(t2, opts.y)}</text>`
        ),
        ...X.ticks.map((t2) => svg`<text class="vx" x="${px(t2)}" y="${12 + ch + 18}" text-anchor="middle">${short(t2, opts.x)}</text>`)
      ];
      const titles = svg`<text class="vat" x="${gl + cw / 2}" y="${H - 4}" text-anchor="middle">${opts.x.label}</text>
      <text class="vat" x="${-(12 + ch / 2)}" y="12" transform="rotate(-90)" text-anchor="middle">${opts.y.label}</text>`;
      const dots = series.flatMap(
        (se, j) => se.points.map((p, i) => {
          const r = opts.bubble ? 4 + Math.sqrt((p.r || 1) / rMax) * 13 : 5;
          return svg`<circle class="vpt" cx="${px(p.x)}" cy="${py(p.y)}" r="${r}" data-var-c="${tok(se.color)}" data-var-d="${(j * se.points.length + i) * 18}ms"
          data-s="${opts.series.indexOf(se)}" data-i="${i}"><title>${p.label || se.name}: ${full(p.x, opts.x)}, ${full(p.y, opts.y)}</title></circle>`;
        })
      );
      s.append(svg`${grid}${titles}${dots}`);
      const tip = tooltip(el);
      s.onpointerover = (e) => {
        const c = e.target.closest(".vpt");
        if (!c) return;
        const se = opts.series[c.dataset.s];
        const p = se.points[c.dataset.i];
        const rows = [
          { name: opts.x.label, value: full(p.x, opts.x), color: se.color },
          { name: opts.y.label, value: full(p.y, opts.y), color: se.color }
        ];
        if (opts.bubble && opts.r) rows.push({ name: opts.r.label, value: full(p.r, opts.r), color: se.color });
        const box = el.getBoundingClientRect();
        tip.show(e.clientX - box.left, e.clientY - box.top, p.label || se.name, rows);
      };
      s.onpointerleave = () => tip.hide();
    };
    const redraw2 = mount(el, draw);
    legend(opts.legend, opts.series, hidden, redraw2, opts.series.length > 1);
    return redraw2;
  }

  // src/js/viz/heat.js
  var DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  function heatmap(el, opts) {
    const flat = opts.values.flat();
    const min = Math.min(...flat);
    const max = Math.max(...flat);
    const draw = () => {
      const f = frame(el, opts.label || "Heatmap", "viz-heat");
      if (!f) return;
      const { s, W, H } = f;
      const gl = opts.rowWidth || 40;
      const gb = 22;
      const nr = opts.rows.length;
      const nc = opts.cols.length;
      const cw = (W - gl) / nc;
      const chh = (H - gb) / nr;
      const pad = Math.min(cw, chh) > 14 ? 2 : 1;
      const every = opts.colEvery || Math.max(1, Math.ceil(nc / Math.floor((W - gl) / 30)));
      const cells = opts.values.flatMap(
        (row, r) => row.map((v, c) => {
          const k = max === min ? 1 : (v - min) / (max - min);
          return svg`<rect class="vh" x="${gl + c * cw + pad}" y="${r * chh + pad}" width="${Math.max(cw - pad * 2, 1)}" height="${Math.max(chh - pad * 2, 1)}"
          rx="${Math.min(4, cw / 4)}" data-var-v="${Math.round(8 + k * 92)}%" data-r="${r}" data-c="${c}"><title>${opts.rows[r]} ${opts.cols[c]}: ${full(v, opts)}</title></rect>`;
        })
      );
      const rl = opts.rows.map((l, r) => svg`<text class="va" x="0" y="${r * chh + chh / 2 + 4}">${l}</text>`);
      const cl = opts.cols.map(
        (l, c) => c % every === 0 ? svg`<text class="vx" x="${gl + c * cw + cw / 2}" y="${H - 6}" text-anchor="middle">${l}</text>` : ""
      );
      s.style.setProperty("--c", tok(opts.color));
      s.append(svg`${cells}${rl}${cl}`);
      const tip = tooltip(el);
      s.onpointerover = (e) => {
        const c = e.target.closest(".vh");
        if (!c) return;
        const box = el.getBoundingClientRect();
        tip.show(e.clientX - box.left, e.clientY - box.top, `${opts.rows[c.dataset.r]}, ${opts.cols[c.dataset.c]}`, [
          { value: full(opts.values[c.dataset.r][c.dataset.c], opts), color: opts.color }
        ]);
      };
      s.onpointerleave = () => tip.hide();
    };
    colorKey(opts.scale, opts.color, min, max, opts);
    return mount(el, draw);
  }
  function calendar(el, opts) {
    const min = Math.min(...opts.values);
    const max = Math.max(...opts.values);
    const draw = () => {
      const f = frame(el, opts.label || "Calendar heatmap", "viz-cal");
      if (!f) return;
      const { s, W, H } = f;
      const weeks = Math.ceil(opts.values.length / 7);
      const gl = 30;
      const gt = 18;
      const size = Math.max(4, Math.min((W - gl) / weeks, (H - gt) / 7));
      const gap = size > 10 ? 3 : 2;
      const day = (i) => new Date(opts.start.getFullYear(), opts.start.getMonth(), opts.start.getDate() + i);
      const cells = opts.values.map((v, i) => {
        const w = Math.floor(i / 7);
        const d = i % 7;
        const k = max === min ? 1 : (v - min) / (max - min);
        const dt = day(i);
        return svg`<rect class="vh" x="${gl + w * size}" y="${gt + d * size}" width="${size - gap}" height="${size - gap}" rx="${Math.min(3, size / 4)}"
        data-var-v="${Math.round(6 + k * 94)}%" data-i="${i}"><title>${dt.toDateString()}: ${full(v, opts)}</title></rect>`;
      });
      const months = [];
      for (let w = 0; w < weeks; w++) {
        const dt = day(w * 7);
        if (dt.getDate() <= 7 && W - gl > weeks * 8)
          months.push(svg`<text class="vx" x="${gl + w * size}" y="12">${MONTHS[dt.getMonth()]}</text>`);
      }
      const days = [0, 2, 4].map((d) => svg`<text class="va" x="0" y="${gt + d * size + size / 2 + 2}">${DAYS[d]}</text>`);
      s.style.setProperty("--c", tok(opts.color));
      s.append(svg`${cells}${months}${days}`);
      const tip = tooltip(el);
      s.onpointerover = (e) => {
        const c = e.target.closest(".vh");
        if (!c) return;
        const box = el.getBoundingClientRect();
        tip.show(e.clientX - box.left, e.clientY - box.top, day(+c.dataset.i).toDateString(), [
          { value: full(opts.values[c.dataset.i], opts), color: opts.color }
        ]);
      };
      s.onpointerleave = () => tip.hide();
    };
    colorKey(opts.scale, opts.color, min, max, opts);
    return mount(el, draw);
  }

  // src/js/viz/treemap.js
  function squarify(items, x, y, w, h) {
    const out = [];
    const total = items.reduce((a, it) => a + it.value, 0);
    const scale = w * h / total;
    const rest = items.map((it) => ({ ...it, area: it.value * scale }));
    const worst = (row2, side) => {
      const sum = row2.reduce((a, r) => a + r.area, 0);
      const mx = Math.max(...row2.map((r) => r.area));
      const mn = Math.min(...row2.map((r) => r.area));
      return Math.max(side * side * mx / (sum * sum), sum * sum / (side * side * mn));
    };
    let row = [];
    const place = () => {
      const sum = row.reduce((a, r) => a + r.area, 0);
      if (w >= h) {
        const cw = sum / h;
        let yy = y;
        row.forEach((r) => {
          const rh = r.area / cw;
          out.push({ ...r, x, y: yy, w: cw, h: rh });
          yy += rh;
        });
        x += cw;
        w -= cw;
      } else {
        const rh = sum / w;
        let xx = x;
        row.forEach((r) => {
          const rw = r.area / rh;
          out.push({ ...r, x: xx, y, w: rw, h: rh });
          xx += rw;
        });
        y += rh;
        h -= rh;
      }
      row = [];
    };
    while (rest.length) {
      const side = Math.min(w, h);
      const next = rest[0];
      if (!row.length || worst([...row, next], side) <= worst(row, side)) row.push(rest.shift());
      else place();
    }
    if (row.length) place();
    return out;
  }
  function treemap(el, opts) {
    const items = [...opts.items].sort((a, b) => b.value - a.value).map((it, i) => ({ ...it, color: it.color || colorAt(i) }));
    const total = items.reduce((a, it) => a + it.value, 0);
    const draw = () => {
      const f = frame(el, opts.label || "Treemap", "viz-tree");
      if (!f) return;
      const { s, W, H } = f;
      const tiles = squarify(items, 0, 0, W, H).map((t2, i) => {
        const fits = t2.w > t2.name.length * 7.4 + 22 && t2.h > 40;
        const big = fits && t2.w > 112 && t2.h > 62;
        return svg`<g class="vt" data-var-c="${tok(t2.color)}" data-var-d="${i * 40}ms" data-i="${i}">
        <rect x="${t2.x + 2}" y="${t2.y + 2}" width="${Math.max(t2.w - 4, 1)}" height="${Math.max(t2.h - 4, 1)}" rx="8"><title>${t2.name}: ${full(t2.value, opts)}</title></rect>
        ${fits ? svg`<text class="vt-n" x="${t2.x + 12}" y="${t2.y + 24}">${t2.name}</text>` : ""}
        ${big ? svg`<text class="vt-v" x="${t2.x + 12}" y="${t2.y + 44}">${short(t2.value, opts)} · ${Math.round(t2.value / total * 100)}%</text>` : ""}
      </g>`;
      });
      s.append(svg`${tiles}`);
      const tip = tooltip(el);
      s.onpointerover = (e) => {
        const g = e.target.closest(".vt");
        if (!g) return;
        const it = items[g.dataset.i];
        const box = el.getBoundingClientRect();
        tip.show(e.clientX - box.left, e.clientY - box.top, it.name, [
          { value: `${full(it.value, opts)} \xB7 ${Math.round(it.value / total * 100)}%`, color: it.color }
        ]);
      };
      s.onpointerleave = () => tip.hide();
    };
    return mount(el, draw);
  }

  // src/js/viz/small.js
  function spark(el, values, opts = {}) {
    const draw = () => {
      const f = frame(el, opts.label || "Trend", "viz-spark");
      if (!f) return;
      const { s, W, H } = f;
      const min = Math.min(...values);
      const max = Math.max(...values);
      const span = max - min || 1;
      const n = values.length;
      s.style.setProperty("--c", tok(opts.color));
      if (opts.type === "bar") {
        const bw = W / n;
        s.append(
          svg`${values.map((v, i) => {
            const h = Math.max(2, (v - min) / span * (H - 2) + 2);
            return svg`<path class="vs-b${i === n - 1 ? " last" : ""}" d="${barPath(i * bw + 1, H - h, Math.max(bw - 2, 1), h, 2)}"></path>`;
          })}`
        );
        return;
      }
      const P = values.map((v, i) => [2 + i / (n - 1) * (W - 4), 3 + (1 - (v - min) / span) * (H - 6)]);
      const line = smooth(P);
      s.append(svg`${opts.type === "area" ? svg`<path class="vs-a" d="${line} L${W - 2},${H} L2,${H} Z"></path>` : ""}
      <path class="vs-l" d="${line}"></path><circle class="vs-d" cx="${P[n - 1][0]}" cy="${P[n - 1][1]}" r="2.5"></circle>`);
    };
    return mount(el, draw);
  }
  function inline(values, opts = {}) {
    const W = opts.width || 88;
    const H = opts.height || 28;
    const min = Math.min(...values);
    const span = Math.max(...values) - min || 1;
    const n = values.length;
    const P = values.map((v, i) => [2 + i / (n - 1) * (W - 4), 3 + (1 - (v - min) / span) * (H - 6)]);
    const line = smooth(P);
    return html`<svg
    class="viz viz-inline"
    width="${W}"
    height="${H}"
    viewBox="0 0 ${W} ${H}"
    role="img"
    aria-label="${opts.label || "Trend"}"
    data-var-c="${tok(opts.color)}"
  >
    ${svg`<path class="vs-a" d="${line} L${W - 2},${H} L2,${H} Z"></path><path class="vs-l" d="${line}"></path>`}
  </svg>`;
  }
  function funnel(el, opts) {
    const draw = () => {
      const f = frame(el, opts.label || "Funnel", "viz-funnel");
      if (!f) return;
      const { s, W, H } = f;
      const n = opts.steps.length;
      const top = opts.steps[0].value;
      const nameW = Math.min(118, W * 0.34);
      const valW = 64;
      const cw = W - nameW - valW;
      const row = H / n;
      const bh = Math.min(30, row * 0.62);
      const cx = nameW + cw / 2;
      const width = (v) => (0.2 + 0.8 * Math.sqrt(v / top)) * cw;
      const parts = opts.steps.map((st, i) => {
        const w = width(st.value);
        const y = row * i + (row - bh) / 2;
        const next = opts.steps[i + 1];
        const conn = next ? svg`<polygon class="vf-c" points="${cx - w / 2},${y + bh} ${cx + w / 2},${y + bh} ${cx + width(next.value) / 2},${y + row} ${cx - width(next.value) / 2},${y + row}"></polygon>` : "";
        const pct = i ? `${(st.value / opts.steps[i - 1].value * 100).toFixed(1)}%` : "100%";
        return svg`${conn}<rect class="vf-b" x="${cx - w / 2}" y="${y}" width="${w}" height="${bh}" rx="7" data-var-o="${1 - i * (0.5 / n)}" data-var-d="${i * 80}ms"><title>${st.name}: ${full(st.value, opts)}</title></rect>
        <text class="vn" x="0" y="${y + bh / 2 + 4}">${st.name}</text>
        <text class="vv" x="${W}" y="${y + bh / 2 - 2}" text-anchor="end">${short(st.value, opts)}</text>
        <text class="vf-p" x="${W}" y="${y + bh / 2 + 12}" text-anchor="end">${pct}</text>`;
      });
      s.style.setProperty("--c", tok(opts.color));
      s.append(svg`${parts}`);
    };
    return mount(el, draw);
  }
  var COUNTRIES = {
    US: ["United States", -98, 39],
    CA: ["Canada", -106, 56],
    MX: ["Mexico", -102, 23],
    CO: ["Colombia", -74, 4],
    PE: ["Peru", -75, -10],
    BR: ["Brazil", -51, -10],
    CL: ["Chile", -71, -35],
    AR: ["Argentina", -64, -34],
    IS: ["Iceland", -19, 65],
    IE: ["Ireland", -8, 53],
    GB: ["United Kingdom", -2, 54],
    PT: ["Portugal", -8, 39.5],
    ES: ["Spain", -4, 40],
    FR: ["France", 2, 46],
    BE: ["Belgium", 4, 50.5],
    NL: ["Netherlands", 5, 52],
    DE: ["Germany", 10, 51],
    CH: ["Switzerland", 8, 47],
    IT: ["Italy", 12, 42.8],
    AT: ["Austria", 14, 47.5],
    DK: ["Denmark", 10, 56],
    NO: ["Norway", 9, 61],
    SE: ["Sweden", 15, 62],
    FI: ["Finland", 26, 64],
    PL: ["Poland", 19, 52],
    CZ: ["Czechia", 15, 49.8],
    RO: ["Romania", 25, 46],
    GR: ["Greece", 22, 39],
    UA: ["Ukraine", 31, 49],
    TR: ["Turkey", 35, 39],
    RU: ["Russia", 60, 60],
    MA: ["Morocco", -7, 32],
    EG: ["Egypt", 30, 27],
    NG: ["Nigeria", 8, 9],
    KE: ["Kenya", 38, 0],
    ZA: ["South Africa", 25, -29],
    IL: ["Israel", 35, 31],
    SA: ["Saudi Arabia", 45, 24],
    AE: ["United Arab Emirates", 54, 24],
    PK: ["Pakistan", 70, 30],
    IN: ["India", 79, 22],
    BD: ["Bangladesh", 90, 24],
    CN: ["China", 104, 35],
    KR: ["South Korea", 128, 36],
    JP: ["Japan", 138, 37],
    TH: ["Thailand", 101, 15],
    VN: ["Vietnam", 106, 16],
    PH: ["Philippines", 122, 12],
    MY: ["Malaysia", 102, 4],
    SG: ["Singapore", 104, 1.3],
    ID: ["Indonesia", 117, -2],
    AU: ["Australia", 134, -25],
    NZ: ["New Zealand", 172, -41]
  };
  var MASK = "AAAAX+///ADwAAAOAAAAAAAfP4T//AAAAcB/wDAAAAA/v+B/+AAABh///jwAB///3/w/8AA/AP//////7////74/jgD/////////B////7wcBgP/////////B///+DgMAAff//////94AYH//D8AACPf/////+DgAAD///+AAHP//////+DAAAB////AAH////////CAAAA///7AAB////////AAAAA///8AAB//9////9AAAAA///gAAH39d////5AAAAAf/+AAAHB/+////iAAAAAf/+AAAH8X////+mAAAAAP/8AAAH8B////8cAAAAAH/4AAAH//////+AAAAAAD8MAAAf//////8AAAAAAB8AAAAf///7//+AAAAAAAcmAAA////x//wAAAAAAAfhgAA///vg8fiAAAAAAAHwAAA////A4PCAAAAAAAAwAAA///4AYHjAAAAAAAAf8AAf//+AYBBAAAAAAAAD/AAP//+AAEBAAAAAAAAD/gAAH/8AAOcAAAAAAAAH/wAAH/4AAG+gAAAAAAAH/+AAH/wAACeOAAAAAAAH//AAD/gAADCDoAAAAAAH//gAD/gAAAwDwAAAAAAD//AAD/wAAAAJAAAAAAAD/+AAD/yAAAA9AAAAAAAA/+AAD/uAAAB/gAAAAAAA/+AAD/MAAAH/wAAAAAAA/8AAB/MAAAP/4AAAAAAA/wAAB+AAAAP/4AAAAAAA/wAAB+AAAAP/4AAAAAAA/gAAA8AAAAPv4AAAAAAA+AAAAAAAAAADwAAAAAAB+AAAAAAAAAABwCAAAAAB4AAAAAAAAAAAwEAAAAABwAAAAAAAAAAAAIAAAAABwAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAABwAAAAAAAAAAAAA";
  var MAP = { cols: 120, rows: 45, lon0: -180, lat0: 80, step: 3 };
  var land = null;
  function landCells() {
    if (land) return land;
    const bytes = atob(MASK);
    land = [];
    for (let i = 0; i < MAP.cols * MAP.rows; i++)
      if (bytes.charCodeAt(i >> 3) >> 7 - (i & 7) & 1) land.push([i % MAP.cols, Math.floor(i / MAP.cols)]);
    return land;
  }
  var MASK_FINE = "AAAAAAAAAAAAON////g////////gAAAD//4AAAAAAADAAf9gAAAAAAAAAAAAAAAAAAAAAAAeH/v//5////////+AAAAD//IAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAA98Ng5P/Af////////gAAAAPngAAAAAAAAABAh8AAAAAAAAAAAAAAAAAAAAAH9zH////AP///////9AAAAACAAAAAAAf4AAABv//AAAAAAAAAAAAAAAAAAAAAf/////+AAAf//////AAAAAAAAAAAAP+AAAD////AAAF/vAAAAAAAAAAAAAAf48AC7/8AAAH/////+AAAAAAQAAAAAfgAAAv///+AAAE4DAAAAAAAAAAAAAAf/A8+/f/wAAD/////8AAAAAAAAAAAB8ADGP/////+H4APAAAAAAAAAAAAAAA///5/8//4AAD/////wAAAAAAAAAAADwAPt////////8Af/AAAAA4AABAAAAAff/8P4///gAD/////4AAAAAAAAAAAH4Af/////////8///wAAABAAA//4AACAP//h+///+AB/////4AAAAAAf/gAAA/Afv/////////////8AAAAAD////P//3//n/j5//AB/////gAAAAAF///AA4B/f//////////////////4Af/////////8X/34f/AAf///8AAAAAAf///4e//////////////////////+AH/////////////4//4A///8AAAAAAAP////N////v//////////////////8P/////////////wH/+A///wAQYAAAA/////////////////////////////8//////////////g/+8A///AB/+AAAA///+H///////////////////////Bwf/////////////4//gAP/wAA/8AAAD/9//////////////////////////APH////////////H8x/wAP/wAAHgAAAP////////////////////////////AAP///////////8Ay+fwAH/AAAAABAB//H//////////////////////////AAP///////////4AG/gwAD/AAAAABAB//H///////////////////////v/AAA////////////wAA/4QAB/AAAAAADB/////////////////////////C/8AAAQ/7gH///////wAA/44AAAAAAAAAEB//h/////////////////////+D4AAAAAv8AA///////4AB//4AAAAAAAAB4B9/D///////////////////8AAPwAAAEAH8AAf///////ACf/+AAAAAAAAB+AH+n///////////////////4AA/wAAAAAeAAAH///////4Df/+AAAAAAAAA8AO+H///////////////////gAB/wAAAABwAAAD////////g///gAAAAAAAD+AP4H//////////////////+AAB/CAAAAOAAAABf///////z///4AAAAAAAP/AP3////////////////////yAB/DAAABQAAAAB////////5///8AAAAAAAPPh///////////////////////AA8AAABAAAAAAAn///////9///+AAAAAAAffz///////////////////////AA4ACAMAAAAAAAD///////////+AAAAAAAcf////////////////////////AAwAAAAAAAAAAAH///////////sAAAAAAAA////////////////////////7ABAAAAAAAAAAAAB//////////+PgAAAAAAAH///////////////////////7gCAAAAAAAAAAAAAf/////////wfgAAAAAAAf///////////////////////6AAAAAAAAAAAAAAAf/////////g/wAAAAAAAP///////////////////////yAAAAAAAAAAAAAAAP//////////EgAAAAAAAD//////v/5//////////////jAwAAAAAAAAAAAAAP//////////AAAAAAAAAB/////P//n//////////////GDAAAAAAAAAAAAAAP/////////8AAAAAAAAAD//n//Gf/P/////////////+HUAAAAAAAAAAAAAAf////////4gAAAAAAAAH//z3/+AH/H/////////////8P4AAAAAAAAAAAAAAf////////wAAAAAAAAAH/4P4/8AB/j/////////////QfAAAAAAAAAAAAAAAf////////wAAAAAAAAAH/4M+f/fh/i////////////8AIAAAAAAAAAAAAAAAf////////AAAAAAAAAAH/gMP/////z///////////v8AMAAAAAAAAAAAAAAAP///////8AAAAAACAAAP/MMGfP///x///////////fwAMAAAAAAAAAAAAAAAP///////4AAAAAAAQAAP/AAGPv///g//////////8R4AcAAAAAAAAAAAAAAAH///////4AAAAAAACAAH/AE8Pv///4//////////+58C4AAAAAAAAAAAAAAAD///////wAAAAAAAAAAB8/+ICX///////////////w8D4AAAAAAAAAAAAAAAD///////4AAAAAAAAAAA7/+AB8G//////////////A8/4AAAAAAAAAAAAAAAB///////wAAAAAAAAAAB//+AAAN//////////////g1/gAAAAAAAAAAAAAAAAf//////AAAAAAAAAAAH///AAAB//////////////gn8AAAAAAAAAAAAAAAAAP/////+AAAAAAAAAAgP///8PAB//////////////wHgAAAAAAAAAAAAAAAAAH/////4AAAAAAAAAAAP///+P8z//////////////wDAAAAAAAAAAAAAAAAAADf////4AAAAAAAAAAAP/////////////////////wAAAAAAAAAAAAAAAAAAAD////j4AAAAAAAAAACf/////////v///////////wAAAAAAAAAAAAAAAAAAAD///gAcAAAAAAAAAA0//////////n///////////wAAAAAAAAAAAAAAAAAAAB3/+AAcAAAAAAAAAAL//////////z///////////gAAAAAAAAAAAAAAAAAAAA7/+AAMgAAAAAAAAAH///////+//5///////////AAAAAAAAAAAAAAAAAAAAAL/+AAMAAAAAAAAAAH///////+//8f//////////QAAAAAAAAAAAAAAAAAAAAc/+AABwAAAAAAAAAP////////f/94Af///////+wAAAAAAAAAAAAAAAAAAAAGf+AAAIAAAAAAAAAP////////P//+AP///////8wAAAAAAAAAAAAIAAAAAAAAP+AB/AAAAAAAAAAf////////n///AH///////wgAAAAAAAAAAAAWAAAAAAAAP+A4TwgAAAAAAAAf////////n///AH///P//+AAAAAAAAAAAAAABgAAAAAAAP/B8A8AAAAAAAAAf////////3//+AC//4P/+YAAAAAAAAAAAAAAAgAAAAAAAP/B4AD4AAAAAAAAf////////z//8AA//wH/84AAAAAAAAAAAAAAAAAAAAAAAD//4A39gAAAAAAAP////////5//4AAf/gD/+4A4AAAAAAAAAAAAAAAAAAAAAA//4AggAAAAAAAAf////////4//wAAf/AD/+AA4AAAAAAAAAAAAAAAAAAAAAAP/wAAAAAAAAAAQf////////9//AAAf+AD//AB4AAAAAAAAAAAAAAAAAAAAAABP/gAAAAAAAAAgf////////8/+AAAf4AAf/gAwAAAAAAAAAAAAAAAAAAAAAAAH/gAACAAAAAAA//////////fwAAAPwAAP/wA4AAAAAAAAAAAAAAAAAAAAAAAB/gAACgAAAAAAf//////////AAAAP4AAP/wA+AAAgAAAAAAAAAAAAAAAAAAAAPgAgAAAAAAAAf/////////4BgAAH4AIN/wA3AAAAAAAAAAAAAAAAAAAAAAAAHgH8BAAAAAAAP/////////w8AAAHwAAMfgBLAAAAAAAAAAAAAAAAAAAAAAAADgP/+AAAAAAAH//////////8AAADwAIMfABOAAAAAAAAAAAAAAAAAAAAAAAADzP//AAAAAAAD//////////4AAADoAIMGACPAAAAAAAAAAAAAAAAAAAAAAAAA////gAAAAAAD//////////4AAADMAEOEAEHgAAAAAAAAAAAAAAAAAAAAAAAAN///wAAAAAAB//////////wAAAAcAEGAAEPgAAAAAAAAAAAAAAAAAAAAAAAAA///4AAAAAAA//////////wAAAAMAADgAMLgAAAAIAAAAAAAAAAAAAAAAAAAA////wAAAAAAP/h///////gAAAAAABzwAfhAAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAHAB///////AAAAQAAB7wA+AgAAAAAAAAAAAAAAAAAAAAAAAAA////4AAAAAAAAAP//////AAAAAAAA9wB8AgAAAAAAAAAAAAAAAAAAAAAAAAB////8AAAAAAAAAH/////+AAAAAAAB/4H8AIAAAAAAAAAAAAAAAAAAAAAAAAB////8AAAAAAAAAH/////4AAAAAAAAf4f+TYAAAAAAAAAAAAAAAAAAAAAAAAD////+AAAAAAAAAn/////wAAAAAAAAXwf8+YAAAAAAAAAAAAAAAAAAAAAADAH/////wAAAAAAAAP/////gAAAAAAAAL4f9MT0AAAAAAgAAAAAAAAAAAAAAAAH/////8AAAAAAAAH/////AAAAAAAAAL8f5/T7gAAAAAAAAAAAAAAAAAAAAAAH//////gAAAAAAAH////+AAAAAAAAAD/v5wE78AgAAAAAAAAAAAAAAAAAAAAH//////8AAAAAAAD////8AAAAAAAAAB8D54+//AYAAAAAAAAAAAAAAAAAAAAP//////+AAAAAAAB////8AAAAAAAAAA8AB4AP/wYAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////8AAAAAAAAAAMABoAp//yAAAAAAAAAAAAAAAAAAAAH///////gAAAAAAA////8AAAAAAAAAAHsAgAI/9hgAAAAAAAAAAAAAAAAAAAD///////gAAAAAAAf///8AAAAAAAAAAD/gAhA/8AYAAAAAAAAAEAAAAAAAAAB///////gAAAAAAAf///8AAAAAAAAAAAH//wBvOAeAABAAAAAAAAAAAAAAAAB///////gAAAAAAAf///8AAAAAAAAAAAABnAAGHgHAAAAAAAAAAAAAAAAAAAA///////AAAAAAAAf///+AAAAAAAAAAAAAkAACDgBkAAAAAAAAAAAAAAAAAAA//////+AAAAAAAAf///+AAAAAAAAAAAAAADwCAECAAAAAAAAAAAAAAAAAAAAf/////+AAAAAAAAf///+MQAAAAAAAAAAAAD+HAAAAAAAQAAAAAAAAAAAAAAAf/////4AAAAAAAA////+AwAAAAAAAAAAAAn+HAAABAAAAAAAAAAAAAAAAAAAf/////4AAAAAAAA////+B4AAAAAAAAAAAB/+HgAABAAAAAAAAAAAAAAAAAAAP/////4AAAAAAAA////+D4AAAAAAAAAAAD/+HwAACgAAAAAAAAAAAAAAAAAAD/////4AAAAAAAB////8PwAAAAAAAAAAAP//3wAABgDAAAAAgAAAAAAAAAAAA/////4AAAAAAAB////4PwAAAAAAAAAAAP///wAAAgGQAAAAAAAAAAAAAAAAAf////4AAAAAAAA////gPwAAAAAAAAAAAf///4AAAQGAAAAAAAAAAAAAAAAAAf////4AAAAAAAA////APgAAAAAAAAAAA////8AAAAAAAAAAAAAAAAAAAAAAAP////wAAAAAAAAf//+APgEAAAAAAAAAP////+AANQACAAIAAAAAAAAAAAAAAP////gAAAAAAAAf///AfgQAAAAAAAAA//////AAGAAAAAAAAAAAAAAAAAAAAf////gAAAAAAAAP///AfAAAAAAAAAAB//////gACAAAAAAAAAAAAAAAAAAAAf///8AAAAAAAAAP///AfAAAAAAAAAAB//////gAAAAAAAAAAAAAAAAAAAAAAf///wAAAAAAAAAP///AfAAAAAAAAAAB//////8AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//8AOAAAAAAAAAAB//////8AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAB//////4AAAAAAAAAAAAAAAAAAAAAAf///AAAAAAAAAAH//4AAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAA////AAAAAAAAAAD//4AAAAAAAAAAAAA//////8AAAAAAAAAAAAAAAAAAAAAA///+AAAAAAAAAAB//wAAAAAAAAAAAAAf/////8AAAAAAAAAAAAAAAAAAAAAA///8AAAAAAAAAAB//gAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///4AAAAAAAAAAA//AAAAAAAAAAAAAAf/////4AAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAA/+AAAAAAAAAAAAAAf/wf//4AAAAAAAAAAAAAAAAAAAAAA///wAAAAAAAAAAA/8AAAAAAAAAAAAAAf8AP//wAAAAAAAAAAAAAAAAAAAAAA///gAAAAAAAAAAAcAAAAAAAAAAAAAAAfAAH//gAACAAAAAAAAAAAAAAAAAAB//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD//gAABgAAAAAAAAAAAAAAAAAB//8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAAwAAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAf/AAAA+AAAAAAAAAAAAAAAAAD//4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AAAA+AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB4AAAAAAAAAAAAAAAAAD/8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAyAAACYAAAAAAAAAAAAAAAAAD/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA+AAAHwAAAAAAAAAAAAAAAAAD/4AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAHAEAAAAAAAAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAcAAAeAAAAAAAAAAAAAAAAAAH/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAB8AAAAAAAAAAAAAAAAAAH/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4AAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAADwAAAAAAAAAAAAAAAAAAP/gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP/AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP+AAAAAAAAAAAAAAAAAAAAAAGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAP8AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAACAAAAAAAAAAAAAAAAAAAP4BwAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH8AgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD+AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA/wAAADAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAPAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA";
  var MAP_FINE = { cols: 360, rows: 140, lon0: -180, lat0: 80, step: 1 };
  var fine = null;
  function fineCells() {
    if (fine) return fine;
    const bytes = atob(MASK_FINE);
    fine = [];
    for (let i = 0; i < MAP_FINE.cols * MAP_FINE.rows; i++)
      if (bytes.charCodeAt(i >> 3) >> 7 - (i & 7) & 1) fine.push([i % MAP_FINE.cols, Math.floor(i / MAP_FINE.cols)]);
    return fine;
  }
  function worldmap(el, opts) {
    const vals = opts.items.map((it) => it.value);
    const max = Math.max(...vals);
    const draw = () => {
      const f = frame(el, opts.label || "World map", "viz-map");
      if (!f) return;
      const { s, W, H } = f;
      const size = Math.min(W / MAP.cols, H / MAP.rows);
      const ox = (W - size * MAP.cols) / 2;
      const oy = (H - size * MAP.rows) / 2;
      const at = (lon, lat) => [ox + (lon - MAP.lon0) / MAP.step * size, oy + (MAP.lat0 - lat) / MAP.step * size];
      const dots = landCells().map(
        ([c, r]) => svg`<circle class="vland" cx="${ox + (c + 0.5) * size}" cy="${oy + (r + 0.5) * size}" r="${size * 0.34}"></circle>`
      );
      const pins = [...opts.items].sort((a, b) => b.value - a.value).map((it, i) => {
        const [, lon, lat] = COUNTRIES[it.code];
        const [x, y] = at(lon, lat);
        const k = Math.sqrt(it.value / max);
        return svg`<g class="vpin${i < 3 ? " top" : ""}" data-code="${it.code}" data-var-v="${Math.round(35 + k * 65)}%" data-var-d="${i * 40}ms">
          <circle cx="${x}" cy="${y}" r="${Math.max(2.5, size * (0.8 + k * 3.2))}"><title>${COUNTRIES[it.code][0]}: ${full(it.value, opts)}</title></circle>
        </g>`;
      });
      s.style.setProperty("--c", tok(opts.color));
      s.append(svg`<g class="vlands">${dots}</g>${pins}`);
      const tip = tooltip(el);
      s.onpointerover = (e) => {
        const g = e.target.closest(".vpin");
        if (!g) return;
        const it = opts.items.find((x) => x.code === g.dataset.code);
        const box = el.getBoundingClientRect();
        tip.show(e.clientX - box.left, e.clientY - box.top, COUNTRIES[it.code][0], [{ value: full(it.value, opts), color: opts.color }]);
      };
      s.onpointerleave = () => tip.hide();
    };
    colorKey(opts.scale, opts.color, Math.min(...vals), max, opts);
    return mount(el, draw);
  }

  // src/js/viz/finance.js
  var PAD_T2 = 14;
  var PAD_B2 = 28;
  var DAY = 864e5;
  function axes(s, W, H, labels, lo, hi, opts, plotBottom = H - PAD_B2) {
    const few = H < 170 ? 2 : 4;
    const S = niceScale(hi, few, lo);
    const gl = 48;
    const cw = W - gl - 8;
    const ch = plotBottom - PAD_T2;
    const n = labels.length;
    const slot = cw / n;
    const x = (i) => gl + slot * (i + 0.5);
    const y = (v) => PAD_T2 + ch - (v - S.min) / (S.max - S.min) * ch;
    const every = Math.max(1, Math.ceil(n / Math.max(2, Math.floor(cw / 56))));
    s.append(svg`${S.ticks.map((t2) => svg`<line class="vg" x1="${gl}" x2="${W - 8}" y1="${y(t2)}" y2="${y(t2)}"></line>`)}
    ${S.ticks.map((t2) => svg`<text class="va" x="${gl - 8}" y="${y(t2) + 4}" text-anchor="end">${short(t2, opts)}</text>`)}
    ${labels.map((l, i) => i % every === 0 ? svg`<text class="vx" x="${x(i)}" y="${H - 8}" text-anchor="middle">${l}</text>` : "")}
    <rect class="vband" y="${PAD_T2}" height="${H - PAD_B2 - PAD_T2}" width="${slot}"></rect>`);
    return { gl, cw, ch, slot, x, y, S };
  }
  function hover(el, s, W, H, a, labels, link, show) {
    s.append(svg`<rect class="vhit" x="${a.gl}" width="${a.cw}" height="${H}"></rect>`);
    const tip = tooltip(el);
    const band = $(".vband", s);
    const hit = $(".vhit", s);
    const n = labels.length;
    const place = (i) => {
      band.setAttribute("x", a.x(i) - a.slot / 2);
      s.classList.add("hover");
    };
    link.peer.at = (label) => {
      const i = labels.indexOf(label);
      if (i < 0) s.classList.remove("hover");
      else place(i);
    };
    link.peer.clear = () => s.classList.remove("hover");
    hit.onpointermove = (e) => {
      const box = s.getBoundingClientRect();
      const px = (e.clientX - box.left) / box.width * W - a.gl;
      const i = Math.max(0, Math.min(n - 1, Math.floor(px / a.slot)));
      place(i);
      show(tip, i, a.x(i) / W * el.clientWidth);
      link.send(labels[i]);
    };
    hit.onpointerleave = () => {
      s.classList.remove("hover");
      tip.hide();
      link.end();
    };
  }
  function candle(el, opts) {
    const up = opts.up || "--ok";
    const down = opts.down || "--bad";
    const link = linked(el, opts.sync);
    const draw = () => {
      const f = frame(el, opts.label || "Candlestick chart", "viz-candle");
      if (!f) return;
      const { s, W, H } = f;
      const items = opts.items;
      const n = items.length;
      const volH = opts.volume ? Math.round((H - PAD_T2 - PAD_B2) * 0.22) : 0;
      const priceBottom = H - PAD_B2 - (volH ? volH + 8 : 0);
      const lo = Math.min(...items.map((d) => d.l));
      const hi = Math.max(...items.map((d) => d.h));
      const a = axes(s, W, H, opts.labels, lo - (hi - lo) * 0.04, hi, opts, priceBottom);
      const bw = Math.max(3, Math.min(14, a.slot * 0.62));
      const vmax = opts.volume ? Math.max(...opts.volume) : 1;
      const marks = items.map((d, i) => {
        const rise = d.c >= d.o;
        const cx = a.x(i);
        const top = a.y(Math.max(d.o, d.c));
        const h = Math.max(1, Math.abs(a.y(d.o) - a.y(d.c)));
        const vol = opts.volume ? svg`<rect class="vvol" data-var-c="${tok(rise ? up : down)}" x="${cx - bw / 2}" y="${H - PAD_B2 - opts.volume[i] / vmax * volH}" width="${bw}" height="${opts.volume[i] / vmax * volH}" rx="2"></rect>` : "";
        return svg`<g class="vcd ${rise ? "up" : "down"}" data-var-c="${tok(rise ? up : down)}" data-var-d="${i * 14}ms">
        <line class="vwick" x1="${cx}" x2="${cx}" y1="${a.y(d.h)}" y2="${a.y(d.l)}"></line>
        <rect class="vbody" x="${cx - bw / 2}" y="${top}" width="${bw}" height="${h}" rx="1.5"></rect>
      </g>${vol}`;
      });
      s.append(svg`${marks}`);
      hover(el, s, W, H, a, opts.labels, link, (tip, i, px) => {
        const d = items[i];
        const o = { ...opts, decimals: opts.decimals ?? 2 };
        tip.show(px, a.y(d.h) / H * el.clientHeight, opts.labels[i], [
          { name: "Open", value: full(d.o, o), color: d.c >= d.o ? up : down },
          { name: "High", value: full(d.h, o), color: d.c >= d.o ? up : down },
          { name: "Low", value: full(d.l, o), color: d.c >= d.o ? up : down },
          { name: "Close", value: full(d.c, o), color: d.c >= d.o ? up : down },
          ...opts.volume ? [{ name: "Volume", value: short(opts.volume[i]), color: "--muted" }] : []
        ]);
      });
      const last = items[n - 1];
      s.setAttribute(
        "aria-label",
        `${opts.label || "Candlestick chart"}: last close ${full(last.c, { ...opts, decimals: opts.decimals ?? 2 })}`
      );
    };
    return mount(el, draw);
  }
  function boxplot(el, opts) {
    const color = opts.color || "--ch-1";
    const link = linked(el, opts.sync);
    const draw = () => {
      const f = frame(el, opts.label || "Box plot", "viz-box");
      if (!f) return;
      const { s, W, H } = f;
      const items = opts.items;
      const lo = Math.min(...items.map((d) => Math.min(d.min, ...d.out || [])));
      const hi = Math.max(...items.map((d) => Math.max(d.max, ...d.out || [])));
      const a = axes(s, W, H, opts.labels, Math.max(0, lo - (hi - lo) * 0.1), hi, opts);
      const bw = Math.max(8, Math.min(40, a.slot * 0.5));
      const marks = items.map((d, i) => {
        const cx = a.x(i);
        return svg`<g class="vbx" data-var-c="${tok(d.color || color)}" data-var-d="${i * 40}ms">
        <line class="vwhisk" x1="${cx}" x2="${cx}" y1="${a.y(d.max)}" y2="${a.y(d.q3)}"></line>
        <line class="vwhisk" x1="${cx}" x2="${cx}" y1="${a.y(d.q1)}" y2="${a.y(d.min)}"></line>
        <line class="vwhisk" x1="${cx - bw / 4}" x2="${cx + bw / 4}" y1="${a.y(d.max)}" y2="${a.y(d.max)}"></line>
        <line class="vwhisk" x1="${cx - bw / 4}" x2="${cx + bw / 4}" y1="${a.y(d.min)}" y2="${a.y(d.min)}"></line>
        <rect class="vbxb" x="${cx - bw / 2}" y="${a.y(d.q3)}" width="${bw}" height="${Math.max(1, a.y(d.q1) - a.y(d.q3))}" rx="4"></rect>
        <line class="vmed" x1="${cx - bw / 2}" x2="${cx + bw / 2}" y1="${a.y(d.median)}" y2="${a.y(d.median)}"></line>
        ${(d.out || []).map((v) => svg`<circle class="vout" cx="${cx}" cy="${a.y(v)}" r="3"></circle>`)}
      </g>`;
      });
      s.append(svg`${marks}`);
      hover(el, s, W, H, a, opts.labels, link, (tip, i, px) => {
        const d = items[i];
        const c = d.color || color;
        tip.show(px, a.y(d.max) / H * el.clientHeight, opts.labels[i], [
          { name: "Highest", value: full(d.max, opts), color: c },
          { name: "Upper quarter", value: full(d.q3, opts), color: c },
          { name: "Median", value: full(d.median, opts), color: c },
          { name: "Lower quarter", value: full(d.q1, opts), color: c },
          { name: "Lowest", value: full(d.min, opts), color: c },
          ...d.out?.length ? [{ name: "Outliers", value: d.out.map((v) => short(v, opts)).join(", "), color: "--muted" }] : []
        ]);
      });
    };
    return mount(el, draw);
  }
  function range(el, opts) {
    const color = opts.color || "--ch-1";
    const midColor = opts.midColor || color;
    const names = { band: "Range", mid: "Value", ...opts.names };
    const link = linked(el, opts.sync);
    const draw = () => {
      const f = frame(el, opts.label || "Range chart", "viz-range");
      if (!f) return;
      const { s, W, H } = f;
      const lo = Math.min(...opts.low);
      const hi = Math.max(...opts.high);
      const a = axes(s, W, H, opts.labels, Math.max(0, lo - (hi - lo) * 0.15), hi, opts);
      const top = opts.high.map((v, i) => [a.x(i), a.y(v)]);
      const bottom = opts.low.map((v, i) => [a.x(i), a.y(v)]);
      const upper = smooth(top);
      const lower = smooth(bottom.slice().reverse());
      const band = `${upper} L${lower.slice(1)} Z`;
      const mid = opts.mid ? opts.mid.map((v, i) => [a.x(i), a.y(v)]) : null;
      s.append(svg`<path class="vrng" data-var-c="${tok(color)}" d="${band}"></path>
      <path class="vrng-e" data-var-c="${tok(color)}" d="${upper}"></path>
      <path class="vrng-e" data-var-c="${tok(color)}" d="${smooth(bottom)}"></path>
      ${mid ? svg`<path class="vln" data-var-c="${tok(midColor)}" d="${smooth(mid)}"></path>` : ""}
      ${mid ? svg`<circle class="vdot" r="4.5" data-var-c="${tok(midColor)}"></circle>` : ""}`);
      hover(el, s, W, H, a, opts.labels, link, (tip, i, px) => {
        const dot = $(".vdot", s);
        if (dot && mid) {
          dot.setAttribute("cx", mid[i][0]);
          dot.setAttribute("cy", mid[i][1]);
        }
        tip.show(px, a.y(opts.high[i]) / H * el.clientHeight, opts.labels[i], [
          ...opts.mid ? [{ name: names.mid, value: full(opts.mid[i], opts), color: midColor }] : [],
          { name: names.band, value: `${short(opts.low[i], opts)} to ${short(opts.high[i], opts)}`, color }
        ]);
      });
    };
    const redraw2 = mount(el, draw);
    legend(opts.legend, [{ name: names.band, color }, ...opts.mid ? [{ name: names.mid, color: midColor }] : []], /* @__PURE__ */ new Set(), redraw2, false);
    return redraw2;
  }
  function gantt(el, opts) {
    const fmtDay = (d) => d.toLocaleString("en", { month: "short", day: "numeric" });
    const draw = () => {
      const f = frame(el, opts.label || "Timeline", "viz-gantt");
      if (!f) return;
      const { s, W, H } = f;
      const rows = opts.rows;
      const from = +opts.from;
      const to = +opts.to;
      const nameW = Math.min(opts.nameWidth || 140, W * 0.36);
      const cw = W - nameW - 8;
      const rowH = (H - PAD_B2) / rows.length;
      const bh = Math.max(8, Math.min(18, rowH * 0.56));
      const x = (d) => nameW + (Math.min(Math.max(+d, from), to) - from) / (to - from) * cw;
      const ticks = [];
      for (let t2 = from; t2 <= to; t2 += 7 * DAY) ticks.push(t2);
      const every = Math.max(1, Math.ceil(ticks.length / Math.max(2, Math.floor(cw / 64))));
      const grid = ticks.map(
        (t2, i) => svg`<line class="vg" x1="${x(t2)}" x2="${x(t2)}" y1="0" y2="${H - PAD_B2}"></line>
        ${i % every === 0 ? svg`<text class="vx" x="${x(t2)}" y="${H - 8}" text-anchor="middle">${fmtDay(new Date(t2))}</text>` : ""}`
      );
      const bars = rows.map((r, i) => {
        const cy = rowH * (i + 0.5);
        const x0 = x(r.start);
        const w = Math.max(4, x(r.end) - x0);
        const c = r.color || colorAt(i);
        const done = Math.max(0, Math.min(100, r.done ?? 0));
        return svg`<text class="vn" x="0" y="${cy + 4}">${r.name}</text>
        <g class="vgt" data-i="${i}" data-var-c="${tok(c)}" data-var-d="${i * 40}ms">
          <rect class="vgt-b" x="${x0}" y="${cy - bh / 2}" width="${w}" height="${bh}" rx="${bh / 2}"></rect>
          <rect class="vgt-d" x="${x0}" y="${cy - bh / 2}" width="${w * done / 100}" height="${bh}" rx="${bh / 2}"></rect>
          <title>${r.name}: ${fmtDay(r.start)} to ${fmtDay(r.end)}, ${done}% done</title>
        </g>`;
      });
      const today = opts.today && +opts.today >= from && +opts.today <= to ? x(opts.today) : null;
      s.append(svg`${grid}${bars}
      ${today === null ? "" : svg`<line class="vtoday" x1="${today}" x2="${today}" y1="0" y2="${H - PAD_B2}"></line><text class="vtoday-t" x="${today + 4}" y="10">Today</text>`}`);
      const tip = tooltip(el);
      s.onpointerover = (e) => {
        const g = e.target.closest(".vgt");
        if (!g) return;
        const r = rows[g.dataset.i];
        const box = el.getBoundingClientRect();
        tip.show(e.clientX - box.left, e.clientY - box.top, r.name, [
          { name: "From", value: fmtDay(r.start), color: r.color || colorAt(+g.dataset.i) },
          { name: "To", value: fmtDay(r.end), color: r.color || colorAt(+g.dataset.i) },
          { name: "Done", value: `${r.done ?? 0}%`, color: r.color || colorAt(+g.dataset.i) }
        ]);
      };
      s.onpointerleave = () => tip.hide();
    };
    return mount(el, draw);
  }
  function polarArea(el, opts) {
    const draw = () => {
      const f = frame(el, opts.label || "Polar area chart", "viz-polar");
      if (!f) return;
      const { s, W, H } = f;
      const items = opts.items;
      const max = Math.max(...items.map((it) => it.value)) || 1;
      const R = Math.min(W, H) / 2 - 8;
      const cx = W / 2;
      const cy = H / 2;
      const sweep = 360 / items.length;
      const rOf = (v) => R * Math.sqrt(v / max);
      const rings = [0.25, 0.5, 0.75, 1].map((k) => svg`<circle class="vpr" cx="${cx}" cy="${cy}" r="${R * Math.sqrt(k)}"></circle>`);
      const segs = items.map(
        (it, i) => svg`<path class="vseg vpa" data-i="${i}" data-var-c="${tok(it.color || colorAt(i))}" data-var-d="${i * 60}ms" d="${arcPath(cx, cy, rOf(it.value), 0, i * sweep + 1, (i + 1) * sweep - 1)}"><title>${it.name}: ${full(it.value, opts)}</title></path>`
      );
      const spokes = items.map((_, i) => {
        const [px, py] = polar(cx, cy, R, i * sweep);
        return svg`<line class="vpr" x1="${cx}" y1="${cy}" x2="${px}" y2="${py}"></line>`;
      });
      s.append(svg`${rings}${spokes}${segs}`);
      const tip = tooltip(el);
      s.onpointerover = (e) => {
        const p = e.target.closest(".vpa");
        if (!p) return;
        lift(+p.dataset.i);
        const it = items[p.dataset.i];
        const box = el.getBoundingClientRect();
        tip.show(e.clientX - box.left, e.clientY - box.top, it.name, [
          { value: full(it.value, opts), color: it.color || colorAt(+p.dataset.i) }
        ]);
      };
      s.onpointerleave = () => {
        lift(-1);
        tip.hide();
      };
    };
    const lift = (i) => {
      $$(".vpa", el).forEach((p) => p.classList.toggle("up", +p.dataset.i === i));
      if (opts.legend) $$("li", opts.legend).forEach((li, j) => li.classList.toggle("up", j === i));
    };
    if (opts.legend) {
      const total = opts.items.reduce((a, it) => a + it.value, 0) || 1;
      render(
        opts.legend,
        html`${opts.items.map(
          (it, i) => html`<li data-var-c="${tok(it.color || colorAt(i))}">
            <i></i><span>${it.name}</span><b class="tn">${short(it.value, opts)}</b
            ><small class="tn">${Math.round(it.value / total * 100)}%</small>
          </li>`
        )}`
      );
      $$("li", opts.legend).forEach((li, i) => {
        li.addEventListener("pointerenter", () => lift(i));
        li.addEventListener("pointerleave", () => lift(-1));
      });
    }
    return mount(el, draw);
  }

  // src/js/viz/map.js
  var MIN = 1;
  var MAX = 8;
  var NEAR = 36;
  var FINE_AT = 2;
  function pinmap(el, opts) {
    const view = { k: opts.scale || 1, cx: opts.center ? opts.center[0] : 10, cy: opts.center ? opts.center[1] : 20 };
    const home = { ...view };
    let picked = null;
    let geo = null;
    const draw = () => {
      const f = frame(el, opts.label || "Map", "viz-pinmap");
      if (!f) return;
      const { s, W, H } = f;
      const size0 = Math.min(W / MAP.cols, H / MAP.rows);
      const worldW = size0 * MAP.cols;
      const worldH = size0 * MAP.rows;
      const ox = (W - worldW) / 2;
      const oy = (H - worldH) / 2;
      const base = (lon, lat) => [ox + (lon - MAP.lon0) / MAP.step * size0, oy + (MAP.lat0 - lat) / MAP.step * size0];
      geo = { W, H, base, size0 };
      const dots = landCells().map(
        ([c, r]) => svg`<circle class="vland" cx="${ox + (c + 0.5) * size0}" cy="${oy + (r + 0.5) * size0}" r="${size0 * 0.34}"></circle>`
      );
      const byId = Object.fromEntries(opts.pins.map((p) => [p.id, p]));
      const routes = (opts.routes || []).map((r) => {
        const a = byId[r.from];
        const b = byId[r.to];
        if (!a || !b) return "";
        const [x1, y1] = base(a.lon, a.lat);
        const [x2, y2] = base(b.lon, b.lat);
        const mx = (x1 + x2) / 2;
        const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.22;
        return svg`<path class="vroute" data-var-c="${tok(r.color || "--ch-2")}" d="M${x1},${y1} Q${mx},${my} ${x2},${y2}"></path>`;
      });
      const half = MAP_FINE.step / 2;
      const fineD = fineCells().map(([c, r]) => {
        const [x, y] = base(MAP_FINE.lon0 + c * MAP_FINE.step + half, MAP_FINE.lat0 - r * MAP_FINE.step - half);
        return `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
      }).join("");
      s.append(
        svg`<g class="vworld"><g class="vlands">${dots}</g><path class="vland-fine" d="${fineD}"></path>${routes}<g class="vpins"></g></g>`
      );
      let layer = $(":scope > .vpin-layer", el);
      if (!layer) {
        layer = document.createElement("div");
        layer.className = "vpin-layer";
        el.append(layer);
      }
      render(
        layer,
        html`${opts.pins.map(
          (p, i) => html`<button
            type="button"
            class="vpn vpn-${p.size || 1}${picked === p.id ? " on" : ""}"
            data-id="${p.id}"
            data-var-c="${tok(p.color || colorAt(i))}"
            data-var-d="${i * 30}ms"
            aria-label="${p.name}${p.note ? `, ${p.note}` : ""}"
            aria-pressed="${String(picked === p.id)}"
          >
            ${opts.labels ? html`<span class="vpn-t" aria-hidden="true">${p.name}</span>` : ""}
          </button>`
        )}`
      );
      place();
      if (opts.zoom !== false) controls();
    };
    function place() {
      if (!geo) return;
      const { W, H, base } = geo;
      const [vx, vy] = base(view.cx, view.cy);
      const tx = W / 2 - vx * view.k;
      const ty = H / 2 - vy * view.k;
      const world = $(".vworld", el);
      if (world) world.setAttribute("transform", `translate(${tx} ${ty}) scale(${view.k})`);
      const lands = $(".vlands", el);
      if (lands && lands.dataset.k !== String(view.k)) {
        const r = geo.size0 * 0.34 / Math.sqrt(view.k);
        lands.querySelectorAll("circle").forEach((c) => c.setAttribute("r", r));
        lands.dataset.k = String(view.k);
      }
      const isFine = view.k >= FINE_AT;
      const fineLand = $(".vland-fine", el);
      if (fineLand) fineLand.setAttribute("stroke-width", geo.size0 * MAP_FINE.step / MAP.step * Math.min(0.7, 1.3 / Math.sqrt(view.k)));
      el.classList.toggle("is-fine", isFine);
      el.classList.toggle("is-named", !!opts.labels && view.k >= FINE_AT);
      const sx = el.clientWidth / W;
      const sy = el.clientHeight / H;
      const shown = [];
      $$(".vpn", el).forEach((b) => {
        const p = opts.pins.find((x2) => x2.id === b.dataset.id);
        const [x, y] = base(p.lon, p.lat);
        const px = (tx + x * view.k) * sx;
        const py = (ty + y * view.k) * sy;
        b.style.setProperty("--x", `${px}px`);
        b.style.setProperty("--y", `${py}px`);
        b.hidden = px < -10 || py < -10 || px > el.clientWidth + 10 || py > el.clientHeight + 10;
        if (!b.hidden) shown.push({ b, p, px, py });
      });
      clusters(shown);
      if (opts.labels) names();
      const z = $(".vzoom-k", el);
      if (z) z.textContent = `${Math.round(view.k * 10) / 10}\xD7`;
    }
    function clusters(shown) {
      const layer = $(":scope > .vpin-layer", el);
      let box = $(":scope > .vcl-layer", layer);
      if (!box) {
        box = document.createElement("div");
        box.className = "vcl-layer";
        layer.append(box);
      }
      const groups = [];
      if (opts.cluster !== false && view.k < MAX) {
        [...shown].sort((a, b) => (b.p.size || 1) - (a.p.size || 1)).forEach((pt) => {
          const g = groups.find((x) => Math.hypot(x.px - pt.px, x.py - pt.py) < NEAR);
          if (g) g.pts.push(pt);
          else groups.push({ px: pt.px, py: pt.py, pts: [pt] });
        });
      }
      const many = groups.filter((g) => g.pts.length > 1);
      many.forEach((g) => g.pts.forEach((pt) => pt.b.hidden = true));
      render(
        box,
        html`${many.map((g) => {
          const lon = g.pts.reduce((sum, pt) => sum + pt.p.lon, 0) / g.pts.length;
          const lat = g.pts.reduce((sum, pt) => sum + pt.p.lat, 0) / g.pts.length;
          return html`<button
          type="button"
          class="vcl"
          data-cl="${lon},${lat}"
          data-ids="${g.pts.map((pt) => pt.p.id).join(" ")}"
          data-var-c="${tok(g.pts[0].p.color || "--ch-1")}"
          aria-label="${g.pts.length} places: ${g.pts.map((pt) => pt.p.name).join(", ")}. Zoom in"
        >
          ${g.pts.length}
        </button>`;
        })}`
      );
      $$(".vcl", box).forEach((c, i) => {
        c.style.setProperty("--x", `${many[i].px}px`);
        c.style.setProperty("--y", `${many[i].py}px`);
      });
    }
    function names() {
      const box = el.getBoundingClientRect();
      const taken = $$(".vcl, .vzoom", el).map((n) => n.getBoundingClientRect());
      const pins = $$(".vpn", el).filter((b) => !b.hidden).map((b) => [b, opts.pins.find((x) => x.id === b.dataset.id)?.size || 1]).sort((a, b) => b[1] - a[1]).map(([b]) => b);
      const tags = pins.map((b) => $(".vpn-t", b)).filter(Boolean);
      tags.forEach((t2) => t2.classList.remove("is-off"));
      const rects = tags.map((t2) => t2.getBoundingClientRect());
      const dots = pins.map((b) => {
        const d = b.getBoundingClientRect();
        return { b, left: d.left + 7, right: d.right - 7, top: d.top + 7, bottom: d.bottom - 7 };
      });
      tags.forEach((t2, i) => {
        const r = rects[i];
        const hits = (o) => r.left < o.right && r.right > o.left && r.top < o.bottom && r.bottom > o.top;
        if (dots.some((d) => d.b !== t2.parentElement && hits(d))) {
          t2.classList.add("is-off");
          return;
        }
        const out = r.left < box.left || r.right > box.right || r.top < box.top || r.bottom > box.bottom;
        if (out || taken.some(hits)) t2.classList.add("is-off");
        else taken.push(r);
      });
    }
    function clamp() {
      view.k = Math.min(MAX, Math.max(MIN, view.k));
      const spanLon = 180 / view.k;
      const spanLat = 65 / view.k;
      view.cx = Math.min(180 - spanLon, Math.max(-180 + spanLon, view.cx));
      view.cy = Math.min(80 - spanLat * 0.6, Math.max(-55 + spanLat * 0.6, view.cy));
    }
    function zoomTo(k, at) {
      view.k = k;
      if (at) [view.cx, view.cy] = at;
      clamp();
      place();
    }
    function controls() {
      if ($(":scope > .vzoom", el)) return;
      const bar = html`<div class="vzoom" role="group" aria-label="Zoom">
      <button type="button" class="vzoom-b" data-z="in" aria-label="Zoom in">+</button>
      <span class="vzoom-k" aria-live="polite">1×</span>
      <button type="button" class="vzoom-b" data-z="out" aria-label="Zoom out">−</button>
      <button type="button" class="vzoom-b vzoom-r" data-z="reset" aria-label="Back to the first view">↺</button>
    </div>`;
      el.append(bar);
      place();
    }
    const tip = tooltip(el);
    el.addEventListener("click", (e) => {
      const z = e.target.closest("[data-z]");
      if (z) {
        if (z.dataset.z === "reset") Object.assign(view, home);
        else view.k *= z.dataset.z === "in" ? 1.6 : 1 / 1.6;
        clamp();
        place();
        return;
      }
      const cl = e.target.closest(".vcl");
      if (cl) {
        const ids = cl.dataset.ids.split(" ");
        zoomTo(Math.min(MAX, view.k * 2), cl.dataset.cl.split(",").map(Number));
        const next = ids.map((id) => $(`.vpn[data-id="${id}"]`, el)).find((x) => x && !x.hidden) || $(".vcl", el) || el;
        next.focus({ preventScroll: true });
        return;
      }
      const b = e.target.closest(".vpn");
      if (b) pick(b.dataset.id);
    });
    function pick(id) {
      picked = id;
      $$(".vpn", el).forEach((x) => {
        x.classList.toggle("on", x.dataset.id === id);
        x.setAttribute("aria-pressed", String(x.dataset.id === id));
      });
      opts.onPick?.(opts.pins.find((p) => p.id === id));
    }
    el.addEventListener("pointerover", (e) => {
      const b = e.target.closest(".vpn, .vcl");
      if (!b) return;
      const box = el.getBoundingClientRect();
      const r = b.getBoundingClientRect();
      const x = r.left - box.left + r.width / 2;
      if (b.classList.contains("vcl")) {
        const ps = b.dataset.ids.split(" ").map((id) => opts.pins.find((pin) => pin.id === id));
        tip.show(
          x,
          r.top - box.top,
          `${ps.length} places`,
          ps.map((pin) => ({ value: pin.name, color: pin.color }))
        );
        return;
      }
      const p = opts.pins.find((pin) => pin.id === b.dataset.id);
      tip.show(x, r.top - box.top, p.name, p.note ? [{ value: p.note, color: p.color }] : []);
    });
    el.addEventListener("pointerout", (e) => {
      if (e.target.closest(".vpn, .vcl")) tip.hide();
    });
    if (opts.zoom !== false) {
      el.addEventListener(
        "wheel",
        (e) => {
          if (!e.ctrlKey && !e.metaKey && !el.matches(":focus-within")) return;
          e.preventDefault();
          view.k *= e.deltaY < 0 ? 1.25 : 0.8;
          clamp();
          place();
        },
        { passive: false }
      );
      let drag = null;
      el.addEventListener("pointerdown", (e) => {
        if (e.target.closest("button") || view.k <= 1) return;
        drag = { x: e.clientX, y: e.clientY, cx: view.cx, cy: view.cy };
        el.setPointerCapture(e.pointerId);
        el.classList.add("dragging");
      });
      el.addEventListener("pointermove", (e) => {
        if (!drag || !geo) return;
        const perPx = MAP.step / geo.size0 / view.k * (geo.W / el.clientWidth);
        view.cx = drag.cx - (e.clientX - drag.x) * perPx;
        view.cy = drag.cy + (e.clientY - drag.y) * perPx;
        clamp();
        place();
      });
      const end = () => {
        drag = null;
        el.classList.remove("dragging");
      };
      el.addEventListener("pointerup", end);
      el.addEventListener("pointercancel", end);
      el.addEventListener("keydown", (e) => {
        if (e.target.closest(".vzoom")) return;
        const step = 20 / view.k;
        const keys = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
        if (keys[e.key] && e.target === el) {
          view.cx += keys[e.key][0];
          view.cy += keys[e.key][1];
        } else if (e.key === "+" || e.key === "=") view.k *= 1.6;
        else if (e.key === "-") view.k /= 1.6;
        else return;
        e.preventDefault();
        clamp();
        place();
      });
    }
    const redraw2 = mount(el, draw);
    return {
      redraw: redraw2,
      zoomTo,
      reset: () => zoomTo(home.k, [home.cx, home.cy]),
      /** zoom in on a pin and mark it picked */
      focus(id) {
        const p = opts.pins.find((x) => x.id === id);
        if (!p) return;
        zoomTo(Math.max(view.k, 3), [p.lon, p.lat]);
        while ($(`.vpn[data-id="${id}"]`, el)?.hidden && view.k < MAX) zoomTo(Math.min(MAX, view.k * 1.6));
        pick(id);
      }
    };
  }

  // src/js/viz/export.js
  var sources = /* @__PURE__ */ new WeakMap();
  function remember(el, opts) {
    if (el && opts) sources.set(el, opts);
  }
  var fmtDate = (d) => d instanceof Date ? d.toISOString().slice(0, 10) : d;
  var named = (list, key = "name") => list.map((it, i) => it[key] ?? `Item ${i + 1}`);
  function rowsOf(o) {
    if (!o) return null;
    if (Array.isArray(o.labels) && Array.isArray(o.series))
      return [["Label", ...named(o.series)], ...o.labels.map((l, i) => [l, ...o.series.map((s) => s.values[i])])];
    if (Array.isArray(o.axes) && Array.isArray(o.series))
      return [["Axis", ...named(o.series)], ...o.axes.map((a, i) => [a, ...o.series.map((s) => s.values[i])])];
    if (Array.isArray(o.labels) && Array.isArray(o.items) && o.items[0] && "o" in o.items[0])
      return [
        ["Label", "Open", "High", "Low", "Close", ...o.volume ? ["Volume"] : []],
        ...o.items.map((d, i) => [o.labels[i], d.o, d.h, d.l, d.c, ...o.volume ? [o.volume[i]] : []])
      ];
    if (Array.isArray(o.labels) && Array.isArray(o.items) && o.items[0] && "median" in o.items[0])
      return [
        ["Label", "Lowest", "Lower quarter", "Median", "Upper quarter", "Highest", "Outliers"],
        ...o.items.map((d, i) => [o.labels[i], d.min, d.q1, d.median, d.q3, d.max, (d.out || []).join(" ")])
      ];
    if (Array.isArray(o.labels) && Array.isArray(o.low) && Array.isArray(o.high)) {
      const names = { band: "Range", mid: "Value", ...o.names };
      return [
        ["Label", `${names.band} low`, `${names.band} high`, ...o.mid ? [names.mid] : []],
        ...o.labels.map((l, i) => [l, o.low[i], o.high[i], ...o.mid ? [o.mid[i]] : []])
      ];
    }
    if (Array.isArray(o.rows) && Array.isArray(o.cols) && Array.isArray(o.values))
      return [["", ...o.cols], ...o.rows.map((r, i) => [r, ...o.values[i]])];
    if (Array.isArray(o.rows) && o.rows[0] && "start" in o.rows[0])
      return [["Name", "Start", "End", "Done (%)"], ...o.rows.map((r) => [r.name, fmtDate(r.start), fmtDate(r.end), r.done ?? ""])];
    if (o.start instanceof Date && Array.isArray(o.values))
      return [
        ["Date", "Value"],
        ...o.values.map((v, i) => [fmtDate(new Date(o.start.getFullYear(), o.start.getMonth(), o.start.getDate() + i)), v])
      ];
    if (Array.isArray(o.series) && o.series[0] && Array.isArray(o.series[0].points))
      return [
        ["Series", "Label", o.x?.label || "X", o.y?.label || "Y", "Size"],
        ...o.series.flatMap((s) => s.points.map((p) => [s.name, p.label ?? "", p.x, p.y, p.r ?? ""]))
      ];
    if (Array.isArray(o.steps)) return [["Step", "Value"], ...o.steps.map((s) => [s.name, s.value])];
    if (Array.isArray(o.pins)) return [["Name", "Latitude", "Longitude", "Note"], ...o.pins.map((p) => [p.name, p.lat, p.lon, p.note ?? ""])];
    if (Array.isArray(o.items) && o.items[0] && "code" in o.items[0])
      return [["Country", "Value"], ...o.items.map((it) => [it.code, it.value])];
    if (Array.isArray(o.items)) return [["Name", "Value"], ...o.items.map((it, i) => [it.name ?? `Item ${i + 1}`, it.value])];
    if (Array.isArray(o.values)) return [["Label", "Value"], ...o.values.map((v, i) => [o.labels?.[i] ?? String(i + 1), v])];
    if (typeof o.value === "number") return [["Value"], [o.value]];
    return null;
  }
  function table(el) {
    return rowsOf(sources.get(el));
  }
  function csv(rows) {
    const q = (v) => {
      const s = v === null || v === void 0 ? "" : String(v);
      return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    return `${rows.map((r) => r.map(q).join(",")).join("\n")}
`;
  }
  var PROPS = [
    "fill",
    "fill-opacity",
    "stroke",
    "stroke-width",
    "stroke-opacity",
    "stroke-dasharray",
    "stroke-linecap",
    "stroke-linejoin",
    "opacity",
    "font-family",
    "font-size",
    "font-weight",
    "display",
    "visibility"
  ];
  function snapshot(el) {
    const src = $(":scope > svg", el);
    if (!src) return null;
    const box = src.getBoundingClientRect();
    const copy = src.cloneNode(true);
    const a = [src, ...src.querySelectorAll("*")];
    const b = [copy, ...copy.querySelectorAll("*")];
    a.forEach((s, i) => {
      const cs = getComputedStyle(s);
      const d = b[i];
      PROPS.forEach((p) => d.style.setProperty(p, cs.getPropertyValue(p)));
      d.removeAttribute("class");
    });
    copy.querySelectorAll(".vhit").forEach((n) => n.remove());
    copy.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    copy.setAttribute("width", String(Math.round(box.width)));
    copy.setAttribute("height", String(Math.round(box.height)));
    const bg = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    bg.setAttribute("width", "100%");
    bg.setAttribute("height", "100%");
    bg.setAttribute("fill", getComputedStyle(el.closest(".card") || document.body).backgroundColor);
    copy.prepend(bg);
    return { text: new XMLSerializer().serializeToString(copy), w: box.width, h: box.height };
  }
  function save(name, blob) {
    const url = URL.createObjectURL(blob);
    const link = Object.assign(document.createElement("a"), { href: url, download: name });
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
    window.Ombri?.toast?.(`${name} saved`);
  }
  var say = (text) => window.Ombri?.toast?.(text);
  function download(el, format = "png", { file } = {}) {
    const name = file || el?.id || "chart";
    if (!el) return Promise.resolve(false);
    if (format === "csv") {
      const rows = table(el);
      if (!rows) {
        say("This chart has no figures to save");
        return Promise.resolve(false);
      }
      save(`${name}.csv`, new Blob(["\uFEFF", csv(rows)], { type: "text/csv;charset=utf-8" }));
      return Promise.resolve(true);
    }
    const shot = snapshot(el);
    if (!shot) {
      say("This chart has nothing drawn yet");
      return Promise.resolve(false);
    }
    if (format === "svg") {
      save(`${name}.svg`, new Blob([shot.text], { type: "image/svg+xml" }));
      return Promise.resolve(true);
    }
    return new Promise((done) => {
      const img = new Image();
      img.onload = () => {
        const c = document.createElement("canvas");
        c.width = Math.round(shot.w * 2);
        c.height = Math.round(shot.h * 2);
        const g = c.getContext("2d");
        g.scale(2, 2);
        g.drawImage(img, 0, 0, shot.w, shot.h);
        c.toBlob((blob) => {
          save(`${name}.png`, blob);
          done(true);
        }, "image/png");
      };
      img.onerror = () => done(false);
      img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(shot.text)}`;
    });
  }
  var wired = false;
  function initChartSave() {
    if (wired) return;
    wired = true;
    document.addEventListener("click", (e) => {
      const btn = e.target.closest("[data-chart-save]");
      if (!btn) return;
      const box = btn.dataset.chart ? document.querySelector(btn.dataset.chart) : [...(btn.closest(".card, [data-chart-host]") || document).querySelectorAll(".vbox, .vx-box")].find((b) => sources.has(b));
      download(box, btn.dataset.chartSave, { file: btn.dataset.file });
    });
  }

  // src/js/viz/explore.js
  var n0 = 0;
  function explore(el, opts) {
    const id = `vx${++n0}`;
    const N = opts.labels.length;
    const min = Math.max(2, opts.minSpan || 4);
    const st = { a: 0, b: N - 1 };
    const view = { ...opts, labels: opts.labels.slice(), series: opts.series.map((s) => ({ ...s, values: s.values.slice() })) };
    remember(el, view);
    const hasBars = opts.series.some((s) => s.type === "bar");
    const hasRight = opts.series.some((s) => s.axis === "right");
    const bar = html`<div class="vx-bar" role="toolbar" aria-label="${`${opts.label || "Chart"} tools`}" aria-controls="${id}">
    <div class="vx-g">
      <button type="button" class="btn btn-light btn-icon btn-sm" data-vx="in" aria-label="Zoom in" data-tip="Zoom in">
        ${icon("zoom-in")}
      </button>
      <button type="button" class="btn btn-light btn-icon btn-sm" data-vx="out" aria-label="Zoom out" data-tip="Zoom out">
        ${icon("zoom-out")}
      </button>
      <button type="button" class="btn btn-light btn-icon btn-sm vx-dir" data-vx="back" aria-label="Move earlier" data-tip="Earlier">
        ${icon("chevron-left")}
      </button>
      <button type="button" class="btn btn-light btn-icon btn-sm vx-dir" data-vx="fwd" aria-label="Move later" data-tip="Later">
        ${icon("chevron-right")}
      </button>
      <button type="button" class="btn btn-light btn-sm" data-vx="all">${icon("maximize-2")}Show all</button>
    </div>
    <span class="vx-range" aria-live="polite"></span>
    <div class="dropdown">
      <button type="button" class="btn btn-neutral btn-sm" data-bs-toggle="dropdown" aria-expanded="false">
        ${icon("download")}Export
      </button>
      <div class="dropdown-menu dropdown-menu-end pop">
        <button type="button" class="dropdown-item" data-vx="png">${icon("image")}PNG picture</button>
        <button type="button" class="dropdown-item" data-vx="svg">${icon("file-code")}SVG drawing</button>
        <button type="button" class="dropdown-item" data-vx="csv">${icon("file-spreadsheet")}CSV data</button>
      </div>
    </div>
  </div>`.firstElementChild;
    el.before(bar);
    el.id = el.id || id;
    bar.setAttribute("aria-controls", el.id);
    el.classList.add("vx-box");
    const brush = Object.assign(document.createElement("div"), { className: "vx-brush" });
    brush.setAttribute("aria-hidden", "true");
    el.append(brush);
    if (window.Ombri?.initTips) window.Ombri.initTips(bar);
    const redraw2 = xy(el, view);
    function apply() {
      view.labels = opts.labels.slice(st.a, st.b + 1);
      opts.series.forEach((s, i) => {
        view.series[i].values = s.values.slice(st.a, st.b + 1);
      });
      redraw2();
      const all = st.a === 0 && st.b === N - 1;
      $(".vx-range", bar).textContent = all ? `All ${N}: ${opts.labels[0]} to ${opts.labels[N - 1]}` : `${opts.labels[st.a]} to ${opts.labels[st.b]}, ${st.b - st.a + 1} of ${N}`;
      $('[data-vx="all"]', bar).disabled = all;
      $('[data-vx="out"]', bar).disabled = all;
      $('[data-vx="in"]', bar).disabled = st.b - st.a + 1 <= min;
      $('[data-vx="back"]', bar).disabled = st.a === 0;
      $('[data-vx="fwd"]', bar).disabled = st.b === N - 1;
    }
    function range3(a, b) {
      let lo = Math.max(0, Math.min(a, b));
      let hi = Math.min(N - 1, Math.max(a, b));
      if (hi - lo + 1 < min) {
        const mid = (lo + hi) / 2;
        lo = Math.max(0, Math.round(mid - min / 2));
        hi = Math.min(N - 1, lo + min - 1);
        lo = Math.max(0, hi - min + 1);
      }
      st.a = lo;
      st.b = hi;
      apply();
    }
    bar.addEventListener("click", (e) => {
      const b = e.target.closest("[data-vx]");
      if (!b) return;
      const span = st.b - st.a + 1;
      const k = b.dataset.vx;
      if (k === "in") range3(st.a + Math.floor(span / 4), st.b - Math.floor(span / 4));
      else if (k === "out") range3(st.a - Math.ceil(span / 2), st.b + Math.ceil(span / 2));
      else if (k === "back") {
        const by = Math.min(st.a, Math.max(1, Math.floor(span / 2)));
        range3(st.a - by, st.b - by);
      } else if (k === "fwd") {
        const by = Math.min(N - 1 - st.b, Math.max(1, Math.floor(span / 2)));
        range3(st.a + by, st.b + by);
      } else if (k === "all") range3(0, N - 1);
      else if (k === "csv" || k === "svg" || k === "png") download(el, k, { file: opts.file || "chart" });
    });
    const indexAt = (clientX) => {
      const svgEl = $(":scope > svg", el);
      const r = svgEl.getBoundingClientRect();
      const W = r.width;
      const gl = 44;
      const gr = hasRight ? 44 : 8;
      const cw = W - gl - gr;
      const n = st.b - st.a + 1;
      const px = clientX - r.left - gl;
      const i = hasBars ? Math.floor(px / cw * n) : Math.round(px / cw * (n - 1));
      return st.a + Math.max(0, Math.min(n - 1, i));
    };
    let drag = null;
    el.addEventListener("pointerdown", (e) => {
      if (e.button !== 0 || e.pointerType === "touch" || e.target.closest("button, a, .vtip")) return;
      const r = el.getBoundingClientRect();
      drag = { x: e.clientX, left: r.left };
      el.setPointerCapture(e.pointerId);
    });
    el.addEventListener("pointermove", (e) => {
      if (!drag) return;
      const x1 = Math.min(drag.x, e.clientX) - drag.left;
      const x2 = Math.max(drag.x, e.clientX) - drag.left;
      brush.style.setProperty("--bx", `${x1}px`);
      brush.style.setProperty("--bw", `${x2 - x1}px`);
      brush.classList.toggle("on", x2 - x1 > 6);
    });
    const stop = (e) => {
      if (!drag) return;
      const moved = Math.abs(e.clientX - drag.x) > 12;
      brush.classList.remove("on");
      if (moved) range3(indexAt(drag.x), indexAt(e.clientX));
      drag = null;
    };
    el.addEventListener("pointerup", stop);
    el.addEventListener("pointercancel", () => {
      drag = null;
      brush.classList.remove("on");
    });
    apply();
    return { redraw: redraw2, range: range3, reset: () => range3(0, N - 1) };
  }

  // src/js/viz/live.js
  var n02 = 0;
  var hms = (d) => d.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
  function live(el, opts) {
    const id = `vl${++n02}`;
    const points = Math.max(4, opts.points || 60);
    const every = Math.max(200, opts.every || 1e3);
    const time = opts.time || hms;
    const format = opts.format || ((v, s) => full(v, s.axis === "right" ? opts.rightFormat || {} : opts));
    const view = {
      ...opts,
      labels: (opts.labels || []).slice(-points),
      series: opts.series.map((s) => ({ ...s, values: (s.values || []).slice(-points) }))
    };
    remember(el, view);
    const bar = html`<div class="vlv-bar" role="group" aria-label="${`${opts.label || "Live chart"}: controls`}">
    <button type="button" class="btn btn-light btn-sm vlv-toggle">${icon("pause")}Pause</button>
    <span class="vlv-state"><i aria-hidden="true"></i><span>Live</span></span>
    <dl class="vlv-now"></dl>
    <p class="visually-hidden vlv-say" aria-live="polite"></p>
  </div>`.firstElementChild;
    el.before(bar);
    el.id = el.id || id;
    bar.setAttribute("aria-controls", el.id);
    el.classList.add("vlv-box");
    const redraw2 = xy(el, view);
    let wanted = true;
    let seen = true;
    let timer = 0;
    let busy = false;
    const running = () => wanted && seen;
    function readout() {
      const shown = view.series.filter((s) => s.values.length);
      render(
        $(".vlv-now", bar),
        html`${shown.map(
          (s) => html`<div class="vlv-fig" data-var-c="${tok(s.color)}">
            <dt><i aria-hidden="true"></i>${s.name}</dt>
            <dd class="tn">${format(s.values[s.values.length - 1], s)}</dd>
          </div>`
        )}`
      );
    }
    function push(values, label) {
      view.labels.push(label ?? time(/* @__PURE__ */ new Date()));
      view.series.forEach((s, i) => s.values.push(Number(values[i]) || 0));
      if (view.labels.length > points) {
        view.labels.splice(0, view.labels.length - points);
        view.series.forEach((s) => s.values.splice(0, s.values.length - points));
      }
      redraw2();
      readout();
    }
    async function beat() {
      if (!running() || busy || !opts.next) return;
      busy = true;
      try {
        const now = /* @__PURE__ */ new Date();
        push(await opts.next(now), time(now));
      } finally {
        busy = false;
      }
    }
    function schedule() {
      clearInterval(timer);
      timer = 0;
      if (running() && opts.next) timer = setInterval(beat, every);
      const on = running();
      el.classList.toggle("is-paused", !on);
      bar.classList.toggle("is-paused", !on);
      render($(".vlv-state span", bar), on ? "Live" : wanted ? "Paused while out of sight" : "Paused");
    }
    function setWanted(on) {
      wanted = on;
      const btn = $(".vlv-toggle", bar);
      render(btn, on ? html`${icon("pause")}Pause` : html`${icon("play")}Resume`);
      schedule();
      render(
        $(".vlv-say", bar),
        on ? "Live again" : `Paused. Latest: ${view.series.filter((s) => s.values.length).map((s) => `${s.name} ${format(s.values[s.values.length - 1], s)}`).join(", ")}`
      );
      el.dispatchEvent(new CustomEvent("ombri:live", { bubbles: true, detail: { running: running() } }));
    }
    $(".vlv-toggle", bar).addEventListener("click", () => setWanted(!wanted));
    const look = () => {
      const before = seen;
      seen = !document.hidden && inView;
      if (before !== seen) schedule();
    };
    let inView = true;
    if ("IntersectionObserver" in window)
      new IntersectionObserver((e) => {
        inView = e.some((x) => x.isIntersecting);
        look();
      }).observe(el);
    document.addEventListener("visibilitychange", look);
    readout();
    schedule();
    return {
      redraw: redraw2,
      push,
      pause: () => setWanted(false),
      resume: () => setWanted(true),
      running
    };
  }

  // src/js/viz/index.js
  var kept = (chart) => (el, opts, ...rest) => {
    remember(el, opts);
    return chart(el, opts, ...rest);
  };
  var xy2 = kept(xy);
  var hbar2 = kept(hbar);
  var donut2 = kept(donut);
  var radialBars2 = kept(radialBars);
  var gauge2 = kept(gauge);
  var radar2 = kept(radar);
  var bloom2 = kept(bloom);
  var scatter2 = kept(scatter);
  var heatmap2 = kept(heatmap);
  var calendar2 = kept(calendar);
  var treemap2 = kept(treemap);
  var funnel2 = kept(funnel);
  var worldmap2 = kept(worldmap);
  var candle2 = kept(candle);
  var boxplot2 = kept(boxplot);
  var range2 = kept(range);
  var gantt2 = kept(gantt);
  var polarArea2 = kept(polarArea);
  var pinmap2 = kept(pinmap);
  var explore2 = kept(explore);
  var live2 = kept(live);
  var spark2 = (el, values, opts = {}) => {
    remember(el, { ...opts, values });
    return spark(el, values, opts);
  };

  // ombri-i18n:i18n
  var t = (...a) => window.Ombri.i18n.t(...a);
  var num = (...a) => window.Ombri.i18n.num(...a);

  // src/js/core/shapes.js
  var SHAPES = {
    cookie: (t2) => 1 + 0.075 * Math.cos(9 * t2),
    flower: (t2) => 1 + 0.15 * Math.cos(5 * t2),
    clover: (t2) => 1 + 0.17 * Math.cos(4 * t2),
    soft: (t2) => 1 + 0.045 * Math.cos(4 * t2 + Math.PI / 4)
  };
  function shapeData(kind, w, h) {
    const f = SHAPES[kind] || SHAPES.soft;
    const N = 120;
    const cx = w / 2;
    const cy = h / 2;
    let max = 0;
    for (let i = 0; i < N; i++) max = Math.max(max, f(i / N * Math.PI * 2));
    const R = Math.min(w, h) / 2 / max;
    let d = "";
    for (let i = 0; i < N; i++) {
      const t2 = i / N * Math.PI * 2;
      const r = f(t2) * R;
      d += `${i ? "L" : "M"}${(cx + r * Math.cos(t2)).toFixed(2)},${(cy + r * Math.sin(t2)).toFixed(2)}`;
    }
    return `${d}Z`;
  }
  var shapePath = (kind, w, h) => `path('${shapeData(kind, w, h)}')`;
  function applyShapes(scope = document) {
    $$("[data-shape]", scope).forEach((el) => {
      const { width: w, height: h } = el.getBoundingClientRect();
      if (!w) return;
      el.style.clipPath = shapePath(el.dataset.shape, w, h);
      if (el.dataset.hover && !el.dataset.bound) {
        const host = el.closest(".kpi, .brand, li") || el;
        host.addEventListener("pointerenter", () => {
          el.style.clipPath = shapePath(el.dataset.hover, w, h);
        });
        host.addEventListener("pointerleave", () => {
          el.style.clipPath = shapePath(el.dataset.shape, w, h);
        });
        el.dataset.bound = "1";
      }
    });
  }

  // src/js/components/datatable-cells.js
  var CONTROL = "button, input, select, textarea, a[href], [tabindex]:not(td, th)";
  var PAGE = 10;
  function cellGrid(ctx) {
    const { host, table: table2, head, body, scroller } = ctx;
    table2.setAttribute("role", "grid");
    table2.setAttribute("aria-multiselectable", "true");
    table2.classList.add("dt-cells");
    let at = null;
    let anchor = null;
    let wantFocus = false;
    let dragging = false;
    const shown = (cell) => !cell.classList.contains("dt-off") && cell.offsetParent !== null;
    const navRows = () => [
      ...[...head.rows],
      ...[...body.rows].filter((tr) => tr.dataset.k !== void 0 || tr.matches(".dt-group, .dt-empty"))
    ];
    const cellsOf = (tr) => [...tr.cells].filter(shown);
    const $all = (sel) => [...table2.querySelectorAll(sel)];
    const idOf = (tr) => {
      if (tr.parentElement === head) return `h${tr.sectionRowIndex}`;
      if (tr.dataset.k !== void 0) return `k:${tr.dataset.k}`;
      const g = tr.querySelector(".dt-gbtn");
      return g ? `g:${g.dataset.g}` : "empty";
    };
    const rowById = (id) => navRows().find((tr) => idOf(tr) === id);
    const cellAt = (pos) => {
      const tr = pos && rowById(pos.r);
      if (!tr) return null;
      const cells = cellsOf(tr);
      return cells[Math.min(pos.c, cells.length - 1)] || null;
    };
    const posOf = (cell) => {
      const tr = cell.parentElement;
      return { r: idOf(tr), c: cellsOf(tr).indexOf(cell) };
    };
    const gridCell = (el) => {
      const cell = el?.closest?.("td, th");
      return cell && table2.contains(cell) && cell.closest("table") === table2 ? cell : null;
    };
    const keys = () => ctx.view().map(ctx.key);
    const rowIndex = (id) => id.startsWith("k:") ? keys().indexOf(id.slice(2)) : -1;
    function sync() {
      $all("td, th").forEach((cell2) => {
        cell2.tabIndex = -1;
        cell2.classList.remove("dt-insel");
        cell2.removeAttribute("aria-selected");
      });
      $all(CONTROL).filter((el) => gridCell(el)).forEach((el) => {
        el.tabIndex = -1;
      });
      let cell = cellAt(at);
      if (!cell) {
        const first = navRows().find((tr) => tr.parentElement === body) || head.rows[0];
        cell = first && cellsOf(first)[0];
        at = cell ? posOf(cell) : null;
      }
      if (cell) cell.tabIndex = 0;
      paint();
      if (wantFocus && cell) {
        wantFocus = false;
        cell.focus({ preventScroll: Boolean(ctx.virt) });
      }
    }
    function blockRows() {
      if (!anchor || !at) return [];
      const order = (id) => id.startsWith("h") ? -10 + Number(id.slice(1)) : rowIndex(id);
      const ids = [anchor.r, at.r];
      if (ids.some((id) => !id.startsWith("h") && !id.startsWith("k:"))) return [at.r];
      const [lo, hi] = ids.map(order).sort((a, b) => a - b);
      const out = [];
      for (let h = 0; h < head.rows.length; h++) if (-10 + h >= lo && -10 + h <= hi) out.push(`h${h}`);
      const all = keys();
      for (let i = Math.max(0, lo); i <= hi && i < all.length; i++) out.push(`k:${all[i]}`);
      return out;
    }
    const blockCols = () => {
      const a = anchor ? anchor.c : at.c;
      return [Math.min(a, at.c), Math.max(a, at.c)];
    };
    function paint() {
      if (!anchor || !at || anchor.r === at.r && anchor.c === at.c) return;
      const [c0, c1] = blockCols();
      const ids = new Set(blockRows());
      navRows().forEach((tr) => {
        if (!ids.has(idOf(tr))) return;
        cellsOf(tr).forEach((cell, c) => {
          if (c < c0 || c > c1) return;
          cell.classList.add("dt-insel");
          cell.setAttribute("aria-selected", "true");
        });
      });
    }
    function go(pos, extend) {
      if (!extend) anchor = null;
      else if (!anchor) anchor = { ...at };
      at = pos;
      let cell = cellAt(at);
      if (!cell && ctx.virt && pos.r.startsWith("k:")) {
        showRow(rowIndex(pos.r));
        cell = cellAt(at);
      }
      if (!cell) return;
      at = posOf(cell);
      sync();
      cell.focus({ preventScroll: Boolean(ctx.virt) });
      if (ctx.virt) cell.scrollIntoView({ block: "nearest", inline: "nearest" });
    }
    function showRow(i) {
      if (i < 0) return;
      const h = ctx.state.rowH || 44;
      const headH = head.getBoundingClientRect().height;
      const top = i * h;
      if (top < scroller.scrollTop) scroller.scrollTop = top;
      else if (top + h > scroller.scrollTop + scroller.clientHeight - headH) scroller.scrollTop = top + h - scroller.clientHeight + headH;
      ctx.draw();
    }
    function rowStep(id, by) {
      const rows = navRows().map(idOf);
      if (ctx.virt && (id.startsWith("k:") || by > 0)) {
        const all = keys();
        const headIds = rows.filter((x) => x.startsWith("h"));
        if (id.startsWith("h")) {
          const hAt = headIds.indexOf(id) + by;
          if (hAt < headIds.length) return headIds[Math.max(0, hAt)];
          return all.length ? `k:${all[Math.min(all.length - 1, hAt - headIds.length)]}` : id;
        }
        const i2 = all.indexOf(id.slice(2)) + by;
        if (i2 < 0) return headIds[Math.max(0, headIds.length + i2)] || headIds[0];
        return all.length ? `k:${all[Math.min(all.length - 1, i2)]}` : id;
      }
      const i = rows.indexOf(id);
      return rows[Math.max(0, Math.min(rows.length - 1, i + by))];
    }
    const lastCol = (id) => {
      const tr = rowById(id);
      return tr ? cellsOf(tr).length - 1 : 0;
    };
    const rtl = () => getComputedStyle(host).direction === "rtl";
    function use(cell, e) {
      const edit = cell.querySelector(".dt-editbtn");
      if (edit) {
        wantFocus = false;
        edit.click();
        return;
      }
      const controls = [...cell.querySelectorAll(CONTROL)].filter((el) => !el.disabled && el.offsetParent !== null);
      if (!controls.length) return;
      const one = controls[0];
      if (controls.length === 1 && one.matches("button:not([data-bs-toggle])") && e.key === "Enter") {
        wantFocus = true;
        one.click();
        if (!cell.contains(document.activeElement) || document.activeElement === one) cellAt(at)?.focus();
        wantFocus = false;
        return;
      }
      one.focus();
      if (one.matches('[data-bs-toggle="dropdown"]')) one.click();
    }
    const tsv = (v) => {
      const s = String(v ?? "");
      return /[\t\n\r"]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    function copyText() {
      const ids = anchor ? blockRows() : [at.r];
      const [c0, c1] = anchor ? blockCols() : [at.c, at.c];
      const sample = rowById(at.r) || head.rows[0];
      const colsIn = cellsOf(sample).slice(c0, c1 + 1).map((cell) => cell.dataset.col).filter((x) => x !== void 0).map(Number);
      if (!colsIn.length) return { text: "", count: 0 };
      const lines = ids.map((id) => {
        if (id.startsWith("h")) return colsIn.map((i) => tsv(id === "h0" ? ctx.cols[i].label : "")).join("	");
        const r = ctx.rowOf(id.slice(2));
        return colsIn.map((i) => tsv(r ? ctx.plain(r, ctx.cols[i]) : "")).join("	");
      });
      return { text: lines.join("\r\n"), count: lines.length * colsIn.length };
    }
    host.addEventListener("copy", (e) => {
      if (!at || !gridCell(document.activeElement) || document.activeElement !== cellAt(at)) return;
      const { text, count } = copyText();
      if (!count) return;
      e.clipboardData.setData("text/plain", text);
      e.preventDefault();
      ctx.say(t("dt.copied", { n: count }));
      host.dispatchEvent(new CustomEvent("ombri:copy", { bubbles: true, detail: { cells: count, text } }));
    });
    table2.addEventListener("keydown", (e) => {
      const cell = gridCell(e.target);
      if (!cell) return;
      if (e.target !== cell) {
        const menuOpen = e.target.closest(".dropdown-menu") || e.target.getAttribute("aria-expanded") === "true";
        if (e.key === "Escape" && !e.defaultPrevented && !menuOpen) {
          e.preventDefault();
          at = posOf(cell);
          anchor = null;
          sync();
          cell.focus();
        }
        return;
      }
      const mod = e.ctrlKey || e.metaKey;
      const back = rtl() ? "ArrowRight" : "ArrowLeft";
      const fwd = rtl() ? "ArrowLeft" : "ArrowRight";
      let to = null;
      if (e.key === "ArrowDown") to = { r: rowStep(at.r, 1), c: at.c };
      else if (e.key === "ArrowUp") to = { r: rowStep(at.r, -1), c: at.c };
      else if (e.key === fwd) to = { r: at.r, c: Math.min(at.c + 1, lastCol(at.r)) };
      else if (e.key === back) to = { r: at.r, c: Math.max(at.c - 1, 0) };
      else if (e.key === "PageDown") to = { r: rowStep(at.r, PAGE), c: at.c };
      else if (e.key === "PageUp") to = { r: rowStep(at.r, -PAGE), c: at.c };
      else if (e.key === "Home") to = mod ? { r: rowStep(at.r, -1e9), c: 0 } : { r: at.r, c: 0 };
      else if (e.key === "End") {
        const r = mod ? rowStep(at.r, 1e9) : at.r;
        to = { r, c: mod ? 1e3 : lastCol(at.r) };
      }
      if (to) {
        e.preventDefault();
        go(to, e.shiftKey);
        return;
      }
      if (mod && e.key.toLowerCase() === "a") {
        e.preventDefault();
        anchor = { r: "h0", c: 0 };
        const all = keys();
        at = { r: all.length ? `k:${all[all.length - 1]}` : "h0", c: lastCol("h0") };
        const last = cellAt(at);
        sync();
        (last || cellAt({ r: "h0", c: 0 }))?.focus({ preventScroll: true });
        ctx.say(`${all.length + 1} rows picked`);
        return;
      }
      if (e.key === "Escape" && anchor) {
        anchor = null;
        sync();
        return;
      }
      if (e.key === "Enter" || e.key === "F2") {
        e.preventDefault();
        use(cell, e);
        return;
      }
      if (e.key === " ") {
        const box = cell.querySelector('input[type="checkbox"]');
        if (box) {
          e.preventDefault();
          wantFocus = true;
          box.click();
        }
        return;
      }
      if (e.key.length === 1 && !mod && !e.altKey && cell.querySelector(".dt-editbtn")) {
        e.preventDefault();
        cell.querySelector(".dt-editbtn").click();
        const input = body.querySelector(".dt-editin");
        if (input && input.tagName === "INPUT") input.value = e.key;
      }
    });
    table2.addEventListener("focusin", (e) => {
      const cell = gridCell(e.target);
      if (!cell) return;
      const pos = posOf(cell);
      if (at && pos.r === at.r && pos.c === at.c) return;
      at = pos;
      if (!dragging) anchor = null;
      sync();
    });
    table2.addEventListener("pointerdown", (e) => {
      const cell = gridCell(e.target);
      if (!cell || e.button !== 0 || e.target.closest(CONTROL)) return;
      if (e.shiftKey && at) {
        e.preventDefault();
        if (!anchor) anchor = { ...at };
        at = posOf(cell);
        sync();
        cell.focus({ preventScroll: true });
        return;
      }
      dragging = true;
      anchor = posOf(cell);
      at = posOf(cell);
      host.classList.add("dt-picking");
      const move = (ev) => {
        const over = gridCell(document.elementFromPoint(ev.clientX, ev.clientY));
        if (!over) return;
        const pos = posOf(over);
        if (pos.r === at.r && pos.c === at.c) return;
        at = pos;
        sync();
      };
      const up = () => {
        dragging = false;
        host.classList.remove("dt-picking");
        document.removeEventListener("pointermove", move);
        if (anchor && at && anchor.r === at.r && anchor.c === at.c) anchor = null;
        sync();
        cellAt(at)?.focus({ preventScroll: true });
      };
      document.addEventListener("pointermove", move);
      document.addEventListener("pointerup", up, { once: true });
    });
    const help = document.createElement("p");
    help.className = "visually-hidden";
    help.id = `dt${ctx.n}-keys`;
    help.setAttribute("data-i18n", "dt.cellsHelp");
    help.textContent = t("dt.cellsHelp");
    host.append(help);
    table2.setAttribute("aria-describedby", help.id);
    return {
      sync,
      // for the table's own redraws (a virtual table scrolling): does a cell hold focus, and give it back
      owns: (el) => Boolean(gridCell(el)),
      refocus: () => cellAt(at)?.focus({ preventScroll: true })
    };
  }

  // src/js/components/datatable-server.js
  function serverSource(fetchRows, redraw2) {
    let asked = null;
    let ctrl = null;
    let last = { rows: [], total: 0 };
    let status = "loading";
    let error = "";
    function load(query, json) {
      ctrl?.abort();
      ctrl = new AbortController();
      const mine = ctrl;
      asked = json;
      status = "loading";
      error = "";
      Promise.resolve().then(() => fetchRows({ ...query, signal: mine.signal })).then(
        (res) => {
          if (mine !== ctrl) return;
          last = { rows: res.rows || [], total: Number(res.total) || 0 };
          status = "done";
          redraw2();
        },
        (err) => {
          if (mine !== ctrl || err?.name === "AbortError") return;
          status = "error";
          error = err?.message || t("dt.serverError");
          redraw2();
        }
      );
    }
    return {
      want(query) {
        const json = JSON.stringify(query);
        if (json !== asked) load(query, json);
        return { ...last, status, error };
      },
      // ask again for the same rows (after an error, or when the data changed on the server)
      retry(query) {
        load(query, JSON.stringify(query));
      }
    };
  }

  // src/js/components/datatable-views.js
  function savedViews(ctx) {
    const { host, bar, opts, say: say2 } = ctx;
    const store = `ombri.views.${opts.key}`;
    const base = ctx.snapshot();
    const presets = [
      { id: "default", name: "Default", state: {}, fixed: true },
      ...(opts.presets || []).map((p, i) => ({ id: `preset-${i}`, name: p.name, state: p.state, fixed: true }))
    ];
    let saved = [];
    let current = "default";
    try {
      const kept2 = JSON.parse(localStorage.getItem(store) || "null");
      if (kept2) {
        saved = (kept2.saved || []).filter((v) => v && v.name && v.state);
        current = kept2.current || "default";
      }
    } catch {
    }
    const all = () => [...presets, ...saved];
    const vn = (v) => v.id === "default" ? t("dtv.default") : v.name;
    const byId = (id) => all().find((v) => v.id === id) || presets[0];
    const full2 = (v) => ({ ...base, ...v.state });
    const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
    const keep = () => {
      try {
        localStorage.setItem(store, JSON.stringify({ saved, current }));
      } catch {
      }
    };
    const menuId = `dt${ctx.id}-views`;
    const box = document.createElement("div");
    box.className = "dropdown dt-views";
    bar.insertBefore(box, $(".dt-picked", bar));
    render(
      box,
      html`<button
        type="button"
        class="btn btn-sm btn-outline-neutral dt-vbtn"
        data-bs-toggle="dropdown"
        data-bs-auto-close="outside"
        aria-expanded="false"
        aria-controls="${menuId}"
      >
        ${icon("bookmark")}<span class="dt-vname"></span><span class="dt-vedit"></span>${icon("chevron-down")}
      </button>
      <div class="dropdown-menu pop dt-vmenu" id="${menuId}">
        <p class="dt-vhead" id="${menuId}-h" data-i18n="dtv.views">${t("dtv.views")}</p>
        <div class="dt-vlist" role="group" aria-labelledby="${menuId}-h"></div>
        <hr class="dropdown-divider" />
        <div class="dt-vacts"></div>
        <form class="dt-vform" hidden novalidate>
          <label class="form-label" for="${menuId}-n"></label>
          <div class="dt-vrow">
            <input class="form-control form-control-sm" id="${menuId}-n" maxlength="40" autocomplete="off" required />
            <button type="submit" class="btn btn-sm btn-accent" data-i18n="dtv.save">${t("dtv.save")}</button>
          </div>
          <p class="invalid-feedback" id="${menuId}-e"></p>
        </form>
      </div>`
    );
    const btn = $(".dt-vbtn", box);
    const list = $(".dt-vlist", box);
    const acts = $(".dt-vacts", box);
    const form = $(".dt-vform", box);
    const input = $("input", form);
    const err = $(".invalid-feedback", form);
    let naming = null;
    function sync() {
      const v = byId(current);
      const edited = !same(ctx.snapshot(), full2(v));
      render($(".dt-vname", box), vn(v));
      render($(".dt-vedit", box), edited ? html`<span class="badge rounded-pill badge-soft-caution">${t("dtv.edited")}</span>` : "");
      btn.setAttribute("aria-label", t(edited ? "dtv.btnEdited" : "dtv.btn", { name: vn(v) }));
      render(
        list,
        html`${all().map(
          (x) => html`<button type="button" class="dropdown-item dt-vpick" aria-pressed="${String(x.id === current)}" data-view="${x.id}">
            ${icon("check")}<span>${vn(x)}</span>${x.fixed && x.id !== "default" ? html`<small>${t("dtv.preset")}</small>` : ""}
          </button>`
        )}`
      );
      render(
        acts,
        html`${edited && !v.fixed ? html`<button type="button" class="dropdown-item" data-vdo="update">
                ${icon("save")}${t("dtv.saveTo", { name: vn(v) })}
              </button>` : ""}
        <button type="button" class="dropdown-item" data-vdo="new">${icon("plus")}${t("dtv.saveNew")}</button>
        ${v.fixed ? "" : html`<button type="button" class="dropdown-item" data-vdo="rename">
                  ${icon("pencil")}${t("dtv.rename", { name: vn(v) })}</button
                ><button type="button" class="dropdown-item danger" data-vdo="delete">
                  ${icon("trash-2")}${t("dtv.delete", { name: vn(v) })}
                </button>`}
        ${edited ? html`<button type="button" class="dropdown-item" data-vdo="reset">${icon("rotate-ccw")}${t("dtv.undo")}</button>` : ""}`
      );
    }
    function pick(id, quiet) {
      current = byId(id).id;
      ctx.apply(full2(byId(current)));
      keep();
      sync();
      if (!quiet) {
        say2(t("dtv.sayView", { name: vn(byId(current)) }));
        host.dispatchEvent(new CustomEvent("ombri:view", { bubbles: true, detail: { name: byId(current).name, saved: false } }));
      }
    }
    function ask(kind) {
      naming = kind;
      form.hidden = false;
      acts.hidden = true;
      render($("label", form), kind === "new" ? t("dtv.nameNew") : t("dtv.newName", { name: vn(byId(current)) }));
      input.value = kind === "rename" ? byId(current).name : "";
      input.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      input.focus();
    }
    function done() {
      naming = null;
      form.hidden = true;
      acts.hidden = false;
    }
    box.addEventListener("click", (e) => {
      const p = e.target.closest(".dt-vpick");
      if (p) {
        done();
        pick(p.dataset.view);
        window.bootstrap?.Dropdown.getInstance(btn)?.hide();
        btn.focus();
        return;
      }
      const d = e.target.closest("[data-vdo]");
      if (!d) return;
      const v = byId(current);
      if (d.dataset.vdo === "update") {
        v.state = ctx.snapshot();
        keep();
        sync();
        say2(t("dtv.saySaved", { name: vn(v) }));
        host.dispatchEvent(new CustomEvent("ombri:view", { bubbles: true, detail: { name: v.name, saved: true } }));
        $('.dt-vpick[aria-pressed="true"]', box)?.focus();
      } else if (d.dataset.vdo === "reset") {
        pick(current, true);
        say2(t("dtv.sayBack", { name: vn(v) }));
        $('.dt-vpick[aria-pressed="true"]', box)?.focus();
      } else if (d.dataset.vdo === "delete") {
        saved = saved.filter((x) => x.id !== v.id);
        current = "default";
        keep();
        sync();
        say2(t("dtv.sayDeleted", { name: vn(v) }));
        $(".dt-vpick", box)?.focus();
      } else ask(d.dataset.vdo);
    });
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const name = input.value.trim().replace(/\s+/g, " ");
      const clash = all().find((x) => x.name.toLowerCase() === name.toLowerCase() && !(naming === "rename" && x.id === current));
      const problem = !name ? t("dtv.needName") : clash ? t("dtv.clash", { name: vn(clash) }) : "";
      if (problem) {
        render(err, problem);
        input.classList.add("is-invalid");
        input.setAttribute("aria-invalid", "true");
        input.setAttribute("aria-describedby", err.id);
        input.focus();
        return;
      }
      if (naming === "rename") byId(current).name = name;
      else {
        const id = `v${Date.now().toString(36)}`;
        saved.push({ id, name, state: ctx.snapshot() });
        current = id;
      }
      keep();
      done();
      sync();
      say2(t("dtv.sayNew", { name }));
      host.dispatchEvent(new CustomEvent("ombri:view", { bubbles: true, detail: { name, saved: true } }));
      $('.dt-vpick[aria-pressed="true"]', box)?.focus();
    });
    box.addEventListener("hidden.bs.dropdown", done);
    if (current !== "default" && all().some((v) => v.id === current)) pick(current, true);
    else current = "default";
    sync();
    return { sync };
  }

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

  // src/js/components/datatable-export.js
  var FORMATS = ["csv", "xlsx", "pdf", "print"];
  function save2(name, blob) {
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = name;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  var asText = (v) => v === null || v === void 0 ? "" : String(v);
  var isNum = (v) => typeof v === "number" && Number.isFinite(v);
  function csv2(tab) {
    const cell = (v) => {
      const s = asText(v);
      return /[",\r\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
    };
    const text = [tab.columns.map((c) => cell(c.label)), ...tab.rows.map((r) => r.map(cell))].map((l) => l.join(",")).join("\r\n");
    return new Blob([`\uFEFF${text}`], { type: "text/csv;charset=utf-8" });
  }
  var CRC = (() => {
    const tab = new Uint32Array(256);
    for (let n = 0; n < 256; n++) {
      let c = n;
      for (let k = 0; k < 8; k++) c = c & 1 ? 3988292384 ^ c >>> 1 : c >>> 1;
      tab[n] = c >>> 0;
    }
    return tab;
  })();
  var crc32 = (bytes) => {
    let c = 4294967295;
    for (let i = 0; i < bytes.length; i++) c = CRC[(c ^ bytes[i]) & 255] ^ c >>> 8;
    return (c ^ 4294967295) >>> 0;
  };
  function zip(files) {
    const enc = new TextEncoder();
    const now = /* @__PURE__ */ new Date();
    const dosTime = now.getHours() << 11 | now.getMinutes() << 5 | now.getSeconds() >> 1;
    const dosDate = now.getFullYear() - 1980 << 9 | now.getMonth() + 1 << 5 | now.getDate();
    const parts = [];
    const central = [];
    let offset = 0;
    for (const [name, text] of files) {
      const nameB = enc.encode(name);
      const data = enc.encode(text);
      const crc = crc32(data);
      const head = new DataView(new ArrayBuffer(30));
      head.setUint32(0, 67324752, true);
      head.setUint16(4, 20, true);
      head.setUint16(6, 2048, true);
      head.setUint16(8, 0, true);
      head.setUint16(10, dosTime, true);
      head.setUint16(12, dosDate, true);
      head.setUint32(14, crc, true);
      head.setUint32(18, data.length, true);
      head.setUint32(22, data.length, true);
      head.setUint16(26, nameB.length, true);
      parts.push(new Uint8Array(head.buffer), nameB, data);
      const dir = new DataView(new ArrayBuffer(46));
      dir.setUint32(0, 33639248, true);
      dir.setUint16(4, 20, true);
      dir.setUint16(6, 20, true);
      dir.setUint16(8, 2048, true);
      dir.setUint16(10, 0, true);
      dir.setUint16(12, dosTime, true);
      dir.setUint16(14, dosDate, true);
      dir.setUint32(16, crc, true);
      dir.setUint32(20, data.length, true);
      dir.setUint32(24, data.length, true);
      dir.setUint16(28, nameB.length, true);
      dir.setUint32(42, offset, true);
      central.push(new Uint8Array(dir.buffer), nameB);
      offset += 30 + nameB.length + data.length;
    }
    const size = central.reduce((s, b) => s + b.length, 0);
    const end = new DataView(new ArrayBuffer(22));
    end.setUint32(0, 101010256, true);
    end.setUint16(8, files.length, true);
    end.setUint16(10, files.length, true);
    end.setUint32(12, size, true);
    end.setUint32(16, offset, true);
    return new Blob([...parts, ...central, new Uint8Array(end.buffer)], {
      type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    });
  }
  var xml = (v) => [...asText(v)].filter((c) => {
    const n = c.charCodeAt(0);
    return n > 31 || n === 9 || n === 10 || n === 13;
  }).join("").replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
  var colName = (i) => {
    let s = "";
    for (let n = i + 1; n > 0; n = Math.floor((n - 1) / 26)) s = String.fromCharCode(65 + (n - 1) % 26) + s;
    return s;
  };
  function xlsx(tab) {
    const NS = "http://schemas.openxmlformats.org";
    const cell = (v0, r, c, bold) => {
      const ref = `${colName(c)}${r}`;
      const v = !bold && typeof v0 === "string" && /^-?\d+(\.\d+)?$/.test(v0) ? Number(v0) : v0;
      if (isNum(v)) return `<c r="${ref}"${bold ? ' s="1"' : ""}><v>${v}</v></c>`;
      return `<c r="${ref}" t="inlineStr"${bold ? ' s="1"' : ""}><is><t xml:space="preserve">${xml(v)}</t></is></c>`;
    };
    const all = [tab.columns.map((c) => c.label), ...tab.rows];
    const widths = tab.columns.map((_, c) => Math.min(60, Math.max(8, ...all.map((r) => asText(r[c]).length + 2))));
    const sheet = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="${NS}/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><cols>${widths.map((w, i) => `<col min="${i + 1}" max="${i + 1}" width="${w}" customWidth="1"/>`).join("")}</cols><sheetData>${all.map((row, r) => `<row r="${r + 1}">${row.map((v, c) => cell(v, r + 1, c, r === 0)).join("")}</row>`).join("")}</sheetData><autoFilter ref="A1:${colName(tab.columns.length - 1)}${all.length}"/></worksheet>`;
    const sheetName = xml((tab.title || "Sheet").replace(/[:\\/?*[\]]/g, " ").slice(0, 31));
    return zip([
      [
        "[Content_Types].xml",
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="${NS}/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>`
      ],
      [
        "_rels/.rels",
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${NS}/package/2006/relationships"><Relationship Id="rId1" Type="${NS}/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>`
      ],
      [
        "xl/workbook.xml",
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="${NS}/spreadsheetml/2006/main" xmlns:r="${NS}/officeDocument/2006/relationships"><sheets><sheet name="${sheetName}" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">'${sheetName.replace(/'/g, "''")}'!$A$1:$${colName(tab.columns.length - 1)}$${all.length}</definedName></definedNames></workbook>`
      ],
      [
        "xl/_rels/workbook.xml.rels",
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="${NS}/package/2006/relationships"><Relationship Id="rId1" Type="${NS}/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="${NS}/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>`
      ],
      [
        "xl/styles.xml",
        `<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="${NS}/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="2"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="2"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="0" borderId="0" xfId="0" applyFont="1"/></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>`
      ],
      ["xl/worksheets/sheet1.xml", sheet]
    ]);
  }
  var WIN = {
    "\u20AC": 128,
    "\u201A": 130,
    "\u201E": 132,
    "\u2026": 133,
    "\u2018": 145,
    "\u2019": 146,
    "\u201C": 147,
    "\u201D": 148,
    "\u2022": 149,
    "\u2013": 150,
    "\u2014": 151,
    "\u2122": 153,
    "\u2212": 45,
    "\xB7": 183
  };
  var winCode = (ch) => {
    if (WIN[ch]) return WIN[ch];
    const c = ch.codePointAt(0);
    return c >= 32 && c <= 255 && !(c >= 127 && c <= 159) ? c : -1;
  };
  var writable = (s) => [...s].every((ch) => winCode(ch) > 0);
  var pdfText = (s) => `(${[...asText(s)].map((ch) => {
    const c = winCode(ch);
    if (c < 0) return "?";
    if (ch === "(" || ch === ")" || ch === "\\") return `\\${ch}`;
    return c > 126 ? `\\${c.toString(8).padStart(3, "0")}` : ch;
  }).join("")})`;
  var widthOf = (s, size, bold) => [...asText(s)].reduce(
    (w, ch) => w + (/[iljt.,:;'!|]/.test(ch) ? 0.28 : /[mwMW@]/.test(ch) ? 0.85 : /[A-Z0-9]/.test(ch) ? 0.64 : 0.52),
    0
  ) * size * (bold ? 1.06 : 1);
  function fit(s, room, size, bold) {
    const text = asText(s);
    if (widthOf(text, size, bold) <= room) return text;
    let out = text;
    while (out.length > 1 && widthOf(`${out}\u2026`, size, bold) > room) out = out.slice(0, -1);
    return `${out}\u2026`;
  }
  function pdf(tab, when) {
    const wide = tab.columns.length > 5;
    const [W, H] = wide ? [842, 595] : [595, 842];
    const M = 36;
    const ROW = 18;
    const SIZE = 8.5;
    const room = W - M * 2;
    const want = tab.columns.map(
      (c, i) => Math.min(220, Math.max(40, ...[c.label, ...tab.rows.slice(0, 200).map((r) => r[i])].map((v) => widthOf(asText(v), SIZE) + 12)))
    );
    const scale = room / want.reduce((a, b) => a + b, 0);
    const widths = want.map((w) => w * scale);
    const xs = widths.reduce((acc, w, i) => [...acc, acc[i] + w], [M]);
    const top = H - M - 44;
    const perPage = Math.max(1, Math.floor((top - M - 24) / ROW) - 1);
    const pages = [];
    for (let i = 0; i < Math.max(1, tab.rows.length); i += perPage) pages.push(tab.rows.slice(i, i + perPage));
    const say2 = (key, vars, plain) => {
      const s = t(key, vars);
      return writable(s) ? s : plain;
    };
    const cellAt = (v, i, y, bold) => {
      const size = SIZE;
      const pad = 6;
      const s = fit(v, widths[i] - pad * 2, size, bold);
      const x = tab.columns[i].end ? xs[i] + widths[i] - pad - widthOf(s, size, bold) : xs[i] + pad;
      return `BT /${bold ? "F2" : "F1"} ${size} Tf ${x.toFixed(2)} ${y.toFixed(2)} Td ${pdfText(s)} Tj ET`;
    };
    const streams = pages.map((rows, p) => {
      const out2 = [];
      out2.push(`0.13 0.15 0.18 rg BT /F2 15 Tf ${M} ${H - M - 14} Td ${pdfText(writable(tab.title) ? tab.title : tab.file)} Tj ET`);
      out2.push(
        `0.42 0.45 0.5 rg BT /F1 8.5 Tf ${M} ${H - M - 30} Td ${pdfText(
          `${say2("dt.printedOn", { date: when }, when)} \xB7 ${say2("dt.rows", { n: num(tab.rows.length) }, String(tab.rows.length))}`
        )} Tj ET`
      );
      out2.push(`0.93 0.94 0.95 rg ${M} ${top - 6} ${room} ${ROW} re f`);
      out2.push("0.13 0.15 0.18 rg");
      tab.columns.forEach((c, i) => out2.push(cellAt(c.label, i, top, true)));
      rows.forEach((r, k) => {
        const y = top - ROW * (k + 1);
        out2.push("0.13 0.15 0.18 rg");
        r.forEach((v, i) => out2.push(cellAt(v, i, y, false)));
        out2.push(`0.86 0.87 0.89 RG 0.5 w ${M} ${y - 6} m ${M + room} ${y - 6} l S`);
      });
      const foot = say2("dt.pageOf", { n: p + 1, total: pages.length }, `${p + 1} / ${pages.length}`);
      out2.push(`0.42 0.45 0.5 rg BT /F1 8 Tf ${(W / 2 - widthOf(foot, 8) / 2).toFixed(2)} ${M - 12} Td ${pdfText(foot)} Tj ET`);
      return out2.join("\n");
    });
    const objs = [];
    objs[1] = "<< /Type /Catalog /Pages 2 0 R >>";
    objs[2] = `<< /Type /Pages /Kids [${pages.map((_, i) => `${5 + i * 2} 0 R`).join(" ")}] /Count ${pages.length} >>`;
    objs[3] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica /Encoding /WinAnsiEncoding >>";
    objs[4] = "<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold /Encoding /WinAnsiEncoding >>";
    streams.forEach((s, i) => {
      objs[5 + i * 2] = `<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${W} ${H}] /Resources << /Font << /F1 3 0 R /F2 4 0 R >> >> /Contents ${6 + i * 2} 0 R >>`;
      objs[6 + i * 2] = `<< /Length ${s.length} >>
stream
${s}
endstream`;
    });
    let out = "%PDF-1.4\n";
    const at = [];
    for (let i = 1; i < objs.length; i++) {
      at[i] = out.length;
      out += `${i} 0 obj
${objs[i]}
endobj
`;
    }
    const xref = out.length;
    out += `xref
0 ${objs.length}
0000000000 65535 f 
${at.slice(1).map((o) => `${String(o).padStart(10, "0")} 00000 n 
`).join("")}`;
    out += `trailer
<< /Size ${objs.length} /Root 1 0 R >>
startxref
${xref}
%%EOF
`;
    return new Blob([out], { type: "application/pdf" });
  }
  function printView(tab, when) {
    printSheets([
      html`<div class="dt-print">
      <h1>${tab.title}</h1>
      <p>${t("dt.printedOn", { date: when })} · ${t("dt.rows", { n: num(tab.rows.length) })}</p>
      <table>
        <thead>
          <tr>
            ${tab.columns.map((c) => html`<th scope="col" class="${c.end ? "end" : ""}">${c.label}</th>`)}
          </tr>
        </thead>
        <tbody>
          ${tab.rows.map(
        (r) => html`<tr>
                ${r.map((v, i) => html`<td class="${tab.columns[i].end ? "end" : ""}">${asText(v)}</td>`)}
              </tr>`
      )}
        </tbody>
      </table>
    </div>`
    ]);
  }
  function exportTable(format, tab) {
    const when = (/* @__PURE__ */ new Date()).toLocaleDateString(document.documentElement.lang || "en", { year: "numeric", month: "short", day: "numeric" });
    const base = (tab.file || tab.title || "table").replace(/\.(csv|xlsx|pdf)$/i, "");
    if (format === "print") {
      printView(tab, when);
      return "";
    }
    const file = `${base}.${format}`;
    if (format === "csv") save2(file, csv2(tab));
    else if (format === "xlsx") save2(file, xlsx(tab));
    else if (format === "pdf") save2(file, pdf(tab, when));
    return file;
  }

  // src/js/components/datatable.js
  var EXP_ICON = { csv: "file-text", xlsx: "file-spreadsheet", pdf: "file-type", print: "printer" };
  var tables = 0;
  var MIN_W = 56;
  var MAX_W = 640;
  function dataTable(host, opts) {
    const n = ++tables;
    const cols = opts.columns;
    const inf = opts.infinite ? { batch: 20, delay: 450, ...opts.infinite === true ? {} : opts.infinite } : null;
    const tree = opts.tree && !opts.groupBy && !opts.rowDrag && !inf ? { children: "children", ...opts.tree === true ? {} : opts.tree } : null;
    const virt = opts.virtual && !inf && !opts.groupBy && !opts.expand && !opts.rowDrag ? { overscan: 8, ...opts.virtual === true ? {} : opts.virtual } : null;
    const exp = opts.export ? {
      file: typeof opts.export === "string" ? opts.export : opts.export.file || opts.label,
      title: opts.export.title || opts.label,
      formats: (opts.export.formats || FORMATS).filter((f) => FORMATS.includes(f))
    } : null;
    const srv = opts.server && !tree && !virt && !inf && !opts.groupBy && !opts.rowDrag ? serverSource(opts.server, () => draw()) : null;
    const seen = /* @__PURE__ */ new Map();
    const state = {
      q: "",
      filter: opts.filter ? opts.filter.options[0] : "",
      sorts: [],
      // [{ i, dir }], the first one leads
      page: 1,
      picked: /* @__PURE__ */ new Set(),
      open: /* @__PURE__ */ new Set(),
      closed: /* @__PURE__ */ new Set(),
      cf: {},
      editing: null,
      density: "default",
      off: new Set(cols.map((c, i) => c.hidden ? i : -1).filter((i) => i >= 0)),
      order: cols.map((c, i) => i),
      // the columns in the order they show
      w: {},
      // widths in px, once a column has been resized
      loaded: inf ? inf.batch : 0,
      rowH: 0,
      // a row's height, measured once rows are drawn
      tOpen: new Set(tree?.open || []),
      // branches open in a tree
      tMeta: /* @__PURE__ */ new Map(),
      // per row key in a tree: { level, n (rows under it on show), open }
      vFrom: -1,
      loading: false
    };
    let rows = opts.rows;
    let size = opts.pageSize || opts.pageSizes && opts.pageSizes[0] || 6;
    const key = (r) => String(r[opts.rowKey || "id"]);
    const hideCls = (c) => [c.hide ? `dt-hide-${c.hide}` : "", state.off.has(cols.indexOf(c)) ? "dt-off" : ""].join(" ").trim();
    const lead = (opts.expand ? 1 : 0) + (opts.rowDrag ? 1 : 0);
    const ordered = () => state.order.map((i) => [cols[i], i]);
    const hasTotals = cols.some((c) => c.total);
    const name = (r) => r[cols[0].key];
    render(
      host,
      html`<div class="dt${opts.pin ? " dt-pinned" : ""}">
      <div class="dt-bar">
        ${opts.search ? html`<label class="dt-search"
                >${icon("search")}<span class="visually-hidden dt-search-l">${t("dt.searchIn", { label: opts.label })}</span
                ><input type="search" placeholder="${opts.search.placeholder || t("dt.search")}" autocomplete="off"
              /></label>` : ""}
        ${opts.filter ? html`<label class="dt-filter"
                ><span class="visually-hidden">${opts.filter.label}</span
                ><select>
                  ${opts.filter.options.map((o) => html`<option>${o}</option>`)}</select
                >${icon("chevron-down")}</label
              >` : ""}
        <span class="dt-picked" aria-live="polite"></span>
        ${opts.server ? html`<p class="dt-srverr" role="alert" hidden>
                <span></span><button type="button" class="btn btn-link btn-sm dt-retry" data-i18n="dt.retry">${t("dt.retry")}</button>
              </p>` : ""}
        <div class="dt-acts">
          ${opts.density ? html`<div class="dt-dens" role="group" aria-label="${t("dt.rowHeight")}" data-i18n-attr="aria-label:dt.rowHeight">
                  ${[
        ["compact", "rows-4"],
        ["default", "rows-3"],
        ["roomy", "rows-2"]
      ].map(
        ([v, ic]) => html`<button
                        type="button"
                        data-dens="${v}"
                        aria-pressed="${String(v === "default")}"
                        aria-label="${t(`dt.dens.${v}Rows`)}"
                        title="${t(`dt.dens.${v}`)}"
                        data-i18n-attr="aria-label:dt.dens.${v}Rows;title:dt.dens.${v}"
                      >
                        ${icon(ic)}
                      </button>`
      )}
                </div>` : ""}
          ${opts.columnsMenu ? html`<div class="dropdown dt-cols">
                  <button
                    type="button"
                    class="btn btn-sm btn-outline-neutral"
                    data-bs-toggle="dropdown"
                    data-bs-auto-close="outside"
                    aria-expanded="false"
                  >
                    ${icon("columns-3")}<span data-i18n="dt.columns">${t("dt.columns")}</span>
                  </button>
                  <div class="dropdown-menu dropdown-menu-end pop dt-colmenu">
                    ${cols.map(
        (c, i) => c.toggle === false ? "" : html`<label class="dropdown-item dt-colopt"
                            ><input
                              type="checkbox"
                              class="form-check-input"
                              data-col="${i}"
                              ${raw(state.off.has(i) ? "" : "checked")}
                            />${c.label}</label
                          >`
      )}
                  </div>
                </div>` : ""}
          ${opts.csv && !exp ? html`<button type="button" class="btn btn-sm btn-outline-neutral dt-csv">${icon("download")}<span data-i18n="dt.export">${t("dt.export")}</span></button>` : ""}
          ${exp ? html`<div class="dropdown dt-exp">
                  <button type="button" class="btn btn-sm btn-outline-neutral" data-bs-toggle="dropdown" aria-expanded="false">
                    ${icon("download")}<span data-i18n="dt.export">${t("dt.export")}</span>
                  </button>
                  <div class="dropdown-menu dropdown-menu-end pop dt-expmenu">
                    <p class="dt-vhead" data-i18n="dt.exportAs">${t("dt.exportAs")}</p>
                    ${exp.formats.map(
        (f) => html`<button type="button" class="dropdown-item" data-exp="${f}">
                          ${icon(EXP_ICON[f])}<span data-i18n="dt.fmt.${f}">${t(`dt.fmt.${f}`)}</span>
                        </button>`
      )}
                  </div>
                </div>` : ""}
        </div>
      </div>
      <div class="dt-scroll${inf ? " dt-inf" : ""}${virt ? " dt-virt" : ""}">
        <table class="table dt-t">
          <caption class="visually-hidden">
            ${opts.label}
          </caption>
          <thead></thead>
          <tbody class="v-list"></tbody>
          ${hasTotals ? html`<tfoot class="dt-totals"></tfoot>` : ""}
        </table>
        ${inf ? html`<div class="dt-loadmore">
                <button type="button" class="btn btn-sm btn-soft-neutral dt-more-btn">${t("dt.loadMore", { n: inf.batch })}</button>
                <p class="dt-more-wait" hidden></p>
              </div>` : ""}
      </div>
      <div class="dt-foot">
        <span class="dt-count tn"></span>
        ${opts.pageSizes && !inf && !virt ? html`<label class="dt-size"
                ><span data-i18n="dt.rowsPerPage">${t("dt.rowsPerPage")}</span
                ><select class="form-select form-select-sm">
                  ${opts.pageSizes.map((p) => html`<option ${raw(p === size ? "selected" : "")}>${p}</option>`)}
                </select></label
              >` : ""}
        ${inf || virt ? "" : html`<nav class="dt-pager" aria-label="${t("dt.pages", { label: opts.label })}"></nav>`}
      </div>
      <p class="visually-hidden dt-say" aria-live="polite"></p>
      ${opts.rowDrag ? html`<p class="visually-hidden" id="dt${n}-grip" data-i18n="dt.gripHelp">${t("dt.gripHelp")}</p>` : ""}
      ${opts.resizable || opts.reorder ? html`<p class="visually-hidden" id="dt${n}-col">
              ${opts.resizable ? t("dt.resizeHelp") : ""}${opts.resizable && opts.reorder ? " " : ""}${opts.reorder ? t("dt.reorderHelp") : ""}
            </p>` : ""}
    </div>`
    );
    const head = $("thead", host);
    const body = $("tbody", host);
    const foot = $("tfoot", host);
    const table2 = $(".dt-t", host);
    const scroller = $(".dt-scroll", host);
    const say2 = (text) => render($(".dt-say", host), text);
    let all = null;
    let grid = null;
    let views = null;
    function drawHead() {
      const fixed = Object.keys(state.w).length > 0;
      table2.classList.toggle("dt-fixed", fixed);
      if (fixed) table2.style.setProperty("--dt-tw", `${tableWidth()}px`);
      render(
        head,
        html`<tr>
          ${opts.rowDrag ? html`<th class="dt-drag" scope="col"><span class="visually-hidden">${t("dt.move")}</span></th>` : ""}
          ${opts.expand ? html`<th class="dt-x" scope="col"><span class="visually-hidden">${t("dt.details")}</span></th>` : ""}
          ${opts.select ? html`<th class="dt-ck" scope="col">
                  <input type="checkbox" class="form-check-input dt-all" aria-label="${t("dt.selectPage")}" />
                </th>` : ""}
          ${ordered().map(
          ([c, i]) => html`<th
                scope="col"
                class="${[c.align === "end" ? "end" : "", hideCls(c), opts.reorder ? "dt-movable" : ""].join(" ").trim()}"
                data-col="${i}"
                ${raw(c.sort ? 'aria-sort="none"' : "")}
                ${raw(opts.reorder ? 'draggable="true"' : "")}
                ${raw(state.w[i] ? `data-var-dt-w="${state.w[i]}px"` : "")}
              >
                ${c.sort ? html`<button
                        type="button"
                        class="dt-sort"
                        data-i="${i}"
                        ${raw(opts.reorder && !opts.resizable ? `aria-describedby="dt${n}-col"` : "")}
                      >
                        ${c.label}${icon("chevrons-up-down")}<span class="dt-rank tn" hidden></span>
                      </button>` : html`<span class="dt-thl">${c.label}</span>`}
                ${opts.resizable ? html`<span
                        class="dt-rz"
                        role="separator"
                        tabindex="0"
                        aria-orientation="vertical"
                        aria-label="${t("dt.colWidth", { label: c.label })}"
                        aria-describedby="dt${n}-col"
                        aria-valuemin="${MIN_W}"
                        aria-valuemax="${MAX_W}"
                        aria-valuenow="${Math.round(state.w[i] || 0)}"
                        data-rz="${i}"
                      ></span>` : ""}
              </th>`
        )}
          ${opts.actions ? html`<th class="dt-act" scope="col"><span class="visually-hidden">${t("dt.actions")}</span></th>` : ""}
        </tr>
        ${opts.columnFilters ? html`<tr class="dt-cf">
                ${opts.rowDrag ? html`<td class="dt-drag"></td>` : ""} ${opts.expand ? html`<td class="dt-x"></td>` : ""}
                ${opts.select ? html`<td class="dt-ck"></td>` : ""}
                ${ordered().map(
          ([c, i]) => html`<td class="${hideCls(c)}" data-col="${i}">
                      ${c.filter === "select" ? html`<select
                              class="form-select form-select-sm"
                              data-cf="${i}"
                              aria-label="${t("dt.filterCol", { label: c.label })}"
                            >
                              <option value="">${t("dt.all")}</option>
                              ${(c.options || [...new Set(rows.map((r) => r[c.key]))].sort()).map(
            (o) => html`<option ${raw(String(state.cf[i] ?? "") === String(o) ? "selected" : "")}>${o}</option>`
          )}
                            </select>` : c.filter === "text" ? html`<input
                                type="search"
                                class="form-control form-control-sm"
                                data-cf="${i}"
                                placeholder="Filter"
                                aria-label="${t("dt.filterCol", { label: c.label })}"
                                autocomplete="off"
                                value="${state.cf[i] || ""}"
                              />` : ""}
                    </td>`
        )}
                ${opts.actions ? html`<td class="dt-act"></td>` : ""}
              </tr>` : ""}`
      );
      all = $(".dt-all", host);
      grid?.sync();
    }
    const matches = (r, q) => (!opts.filter || state.filter === opts.filter.options[0] || String(r[opts.filter.key]) === state.filter) && (!q || (opts.search.keys || cols.map((c) => c.key)).some((k) => String(r[k]).toLowerCase().includes(q))) && Object.entries(state.cf).every(([i, v]) => {
      if (!v) return true;
      const c = cols[i];
      const cell = String(r[c.key] ?? "");
      return c.filter === "select" ? cell === v : cell.toLowerCase().includes(v.toLowerCase());
    });
    const sortList = (list) => {
      if (!state.sorts.length) return list;
      const by = state.sorts.map(({ i, dir }) => [cols[i].sortValue || ((r) => r[cols[i].key]), dir]);
      return [...list].sort((a, b) => {
        for (const [val, dir] of by) {
          const x = val(a);
          const y = val(b);
          const d = typeof x === "number" && typeof y === "number" ? x - y : String(x).localeCompare(String(y));
          if (d) return d * dir;
        }
        return 0;
      });
    };
    const flatTree = (q) => {
      const filtering = Boolean(q) || opts.filter && state.filter !== opts.filter.options[0] || Object.values(state.cf).some(Boolean);
      const kidsOf = (r) => r[tree.children] || [];
      const has = (r) => matches(r, q) || kidsOf(r).some(has);
      const out = [];
      state.tMeta = /* @__PURE__ */ new Map();
      const walk = (list, level) => sortList(filtering ? list.filter(has) : list).forEach((r) => {
        const kids = filtering ? kidsOf(r).filter(has) : kidsOf(r);
        const open = kids.length > 0 && (filtering || state.tOpen.has(key(r)));
        state.tMeta.set(key(r), { level, n: kids.length, open });
        out.push(r);
        if (open) walk(kids, level + 1);
      });
      walk(rows, 1);
      return out;
    };
    const flatAll = (list) => list.flatMap((r) => [r, ...flatAll(r[tree.children] || [])]);
    const allRows = () => tree ? flatAll(rows) : srv ? [...seen.values()] : rows;
    const rowOf = (k) => allRows().find((x) => key(x) === k);
    const query = () => ({
      page: state.page,
      size,
      sort: state.sorts.map(({ i, dir }) => ({ key: cols[i].key, dir: dir > 0 ? "asc" : "desc" })),
      q: state.q.trim(),
      filter: opts.filter && state.filter !== opts.filter.options[0] ? state.filter : "",
      filters: Object.fromEntries(
        Object.entries(state.cf).filter(([, v]) => v).map(([i, v]) => [cols[i].key, v])
      )
    });
    let answer = null;
    const view = () => {
      if (srv) return answer ? answer.rows : [];
      const q = state.q.trim().toLowerCase();
      if (tree) return flatTree(q);
      let list = sortList(rows.filter((r) => matches(r, q)));
      if (opts.groupBy) {
        const seen2 = [...new Set(list.map((r) => String(r[opts.groupBy])))];
        const order = opts.groupOrder ? [...opts.groupOrder.filter((g) => seen2.includes(g)), ...seen2.filter((g) => !opts.groupOrder.includes(g))] : seen2;
        list = order.flatMap((g) => list.filter((r) => String(r[opts.groupBy]) === g));
      }
      return list;
    };
    const canMove = () => !state.q.trim() && !state.sorts.length && !opts.groupBy && (!opts.filter || state.filter === opts.filter.options[0]) && !Object.values(state.cf).some(Boolean);
    const shownText = (r, c) => c.cell ? c.cell(r) : r[c.key];
    const plain = (r, c) => String((c.copy ? c.copy(r) : c.csv ? c.csv(r) : r[c.key]) ?? "");
    function cellOf(r, c, i, k) {
      if (!c.edit || !opts.onEdit) return shownText(r, c);
      const editing = state.editing && state.editing.k === k && state.editing.i === i;
      if (!editing)
        return html`<button type="button" class="dt-editbtn" data-ed="${i}">
        <span>${shownText(r, c)}</span
        ><span class="visually-hidden">${t("dt.editCell", { label: c.label, name: name(r) })}</span>${icon("pencil")}
      </button>`;
      const err = state.editing.err || "";
      return html`<span class="dt-editbox">
      ${c.edit === "select" ? html`<select class="form-select form-select-sm dt-editin" aria-label="${c.label} for ${name(r)}">
              ${c.options.map((o) => html`<option ${raw(String(o) === String(state.editing.v) ? "selected" : "")}>${o}</option>`)}
            </select>` : html`<input
              class="form-control form-control-sm dt-editin${err ? " is-invalid" : ""}"
              type="${c.edit === "number" ? "number" : "text"}"
              value="${state.editing.v}"
              aria-label="${c.label} for ${name(r)}"
              ${raw(err ? `aria-invalid="true" aria-describedby="dt${n}-err"` : "")}
            />`}
      ${err ? html`<span class="dt-editerr" id="dt${n}-err">${err}</span>` : ""}
    </span>`;
    }
    const totalOf = (c, list) => {
      if (typeof c.total === "function") return c.total(list);
      const nums = list.map((r) => Number(c.sortValue ? c.sortValue(r) : r[c.key])).filter((v2) => !Number.isNaN(v2));
      const v = c.total === "count" ? list.length : c.total === "avg" ? nums.reduce((s, x) => s + x, 0) / (nums.length || 1) : nums.reduce((s, x) => s + x, 0);
      return c.totalFormat ? c.totalFormat(v) : String(v);
    };
    function branch(r, k, content) {
      const m = state.tMeta.get(k) || { level: 1, n: 0, open: false };
      const under = (r[tree.children] || []).length;
      return html`<span class="dt-tree" data-var-l="${m.level - 1}"
      >${under ? html`<button
              type="button"
              class="dt-tbtn"
              data-tk="${k}"
              aria-expanded="${String(m.open)}"
              aria-label="${t(m.open ? "dt.treeHide" : "dt.treeShow", { n: under, name: name(r) })}"
            >
              ${icon("chevron-right")}
            </button>` : html`<span class="dt-tsp" aria-hidden="true"></span>`}<span class="dt-tc">${content}</span></span
    >`;
    }
    function draw() {
      if (srv) {
        answer = srv.want(query());
        answer.rows.forEach((r) => seen.set(key(r), r));
        table2.setAttribute("aria-busy", String(answer.status === "loading"));
        host.classList.toggle("dt-loading", answer.status === "loading");
      }
      const list = view();
      let shown;
      let from = 0;
      let after = 0;
      if (srv) {
        const pages = Math.max(1, Math.ceil(answer.total / size));
        if (answer.status === "done" && state.page > pages) {
          state.page = pages;
          draw();
          return;
        }
        from = (state.page - 1) * size;
        shown = list;
      } else if (inf) {
        shown = list.slice(0, state.loaded);
      } else if (virt) {
        const h = state.rowH || 44;
        const sight = Math.ceil((scroller.clientHeight || 480) / h);
        from = Math.max(0, Math.min(Math.floor(scroller.scrollTop / h) - virt.overscan, list.length - sight - virt.overscan));
        from = Math.max(0, from);
        shown = list.slice(from, from + sight + virt.overscan * 2);
        after = list.length - from - shown.length;
        state.vFrom = from;
        table2.setAttribute("aria-rowcount", String(list.length + 1));
      } else {
        const pages = Math.max(1, Math.ceil(list.length / size));
        state.page = Math.min(state.page, pages);
        from = (state.page - 1) * size;
        shown = list.slice(from, from + size);
      }
      const span = cols.length - state.off.size + lead + (opts.select ? 1 : 0) + (opts.actions ? 1 : 0);
      const movable = opts.rowDrag && canMove();
      host.classList.toggle("dt-nomove", Boolean(opts.rowDrag) && !movable);
      let lastGroup = null;
      const groupRow = (r) => {
        if (!opts.groupBy) return "";
        const g = String(r[opts.groupBy]);
        if (g === lastGroup) return "";
        lastGroup = g;
        const closed = state.closed.has(g);
        const count = list.filter((x) => String(x[opts.groupBy]) === g).length;
        return html`<tr class="dt-group">
        <th colspan="${span}" scope="colgroup">
          <button type="button" class="dt-gbtn" data-g="${g}" aria-expanded="${String(!closed)}">
            ${icon("chevron-down")}<b>${opts.groupLabel ? opts.groupLabel(g) : g}</b
            ><span class="dt-gn">${t("dt.rows", { n: num(count) })}</span>
          </button>
        </th>
      </tr>`;
      };
      const gap = (rowsOut, end) => virt && rowsOut > 0 ? html`<tr class="dt-gap" aria-hidden="true" data-gap="${end}">
            <td colspan="${span}" data-var-h="${`${rowsOut * (state.rowH || 44)}px`}"></td>
          </tr>` : "";
      render(
        body,
        shown.length ? html`${gap(from, "top")}${shown.map((r, at) => {
          const groupHead = groupRow(r);
          if (opts.groupBy && state.closed.has(String(r[opts.groupBy]))) return groupHead;
          const k = key(r);
          const on = state.picked.has(k);
          const open = state.open.has(k);
          return html`${groupHead}
              <tr
                class="${[on ? "on" : "", open ? "open" : ""].join(" ").trim()}"
                data-k="${k}"
                ${raw(virt ? `aria-rowindex="${from + at + 2}"` : "")}
              >
                ${opts.rowDrag ? html`<td class="dt-drag">
                        <button
                          type="button"
                          class="dt-grip"
                          aria-label="${t("dt.moveRow", { name: name(r) })}"
                          aria-describedby="dt${n}-grip"
                          ${raw(movable ? "" : "disabled")}
                        >
                          ${icon("grip-vertical")}
                        </button>
                      </td>` : ""}
                ${opts.expand ? html`<td class="dt-x">
                        <button
                          type="button"
                          class="dt-xbtn"
                          aria-expanded="${String(open)}"
                          aria-controls="dt${n}-d-${k}"
                          aria-label="${t("dt.detailsFor", { name: name(r) })}"
                        >
                          ${icon("chevron-right")}
                        </button>
                      </td>` : ""}
                ${opts.select ? html`<td class="dt-ck">
                        <input
                          type="checkbox"
                          class="form-check-input dt-one"
                          aria-label="${t("dt.selectRow", { name: name(r) })}"
                          ${raw(on ? "checked" : "")}
                        />
                      </td>` : ""}
                ${ordered().map(
            ([c, i], at2) => html`<td
                      class="${[c.align === "end" ? "end" : "", c.edit ? "dt-ed" : "", hideCls(c)].join(" ").trim()}"
                      data-col="${i}"
                    >
                      ${tree && at2 === 0 ? branch(r, k, cellOf(r, c, i, k)) : cellOf(r, c, i, k)}
                    </td>`
          )}
                ${opts.actions ? html`<td class="dt-act">
                        <div class="dropdown">
                          <button
                            type="button"
                            class="dt-more"
                            data-bs-toggle="dropdown"
                            data-bs-popper-config='{"strategy":"fixed"}'
                            aria-expanded="false"
                            aria-label="${t("dt.actionsFor", { name: name(r) })}"
                          >
                            ${icon("ellipsis")}
                          </button>
                          <div class="dropdown-menu dropdown-menu-end pop dt-menu">
                            ${opts.actions(r).map(
            (a) => html`<button type="button" class="dropdown-item${a.danger ? " danger" : ""}" data-act="${a.id}">
                                    ${icon(a.icon)}${a.label}
                                  </button>`
          )}
                          </div>
                        </div>
                      </td>` : ""}
              </tr>
              ${opts.expand ? html`<tr class="dt-detail" id="dt${n}-d-${k}" ${raw(open ? "" : "hidden")}>
                      <td colspan="${span}">${open ? opts.expand(r) : ""}</td>
                    </tr>` : ""}`;
        })}${gap(after, "end")}` : srv && answer.status !== "done" ? html`<tr class="dt-empty dt-wait">
              <td colspan="${span}">
                ${answer.status === "error" ? html`<div class="empty" role="alert">
                        <span class="empty-pic" data-scene="plug"></span><b>${t("dt.loadFailed")}</b>
                        <p>${answer.error}</p>
                        <button type="button" class="btn btn-neutral btn-sm dt-retry">${icon("refresh-cw")}${t("dt.retry")}</button>
                      </div>` : html`<div class="dt-waiting">${spinner()}${t("dt.loadingRows")}</div>`}
              </td>
            </tr>` : html`<tr class="dt-empty">
              <td colspan="${span}">
                <div class="empty">
                  <span class="empty-pic" data-scene="search"></span><b>${opts.empty && opts.empty.title || t("dt.emptyTitle")}</b>
                  <p>${opts.empty && opts.empty.text || t("dt.emptyText")}</p>
                  <button type="button" class="btn btn-neutral btn-sm dt-reset">${t("dt.clearAll")}</button>
                </div>
              </td>
            </tr>`
      );
      if (foot) {
        const firstShown = ordered().find(([c, i]) => !state.off.has(i));
        render(
          foot,
          html`<tr>
          ${opts.rowDrag ? html`<td class="dt-drag"></td>` : ""} ${opts.expand ? html`<td class="dt-x"></td>` : ""}
          ${opts.select ? html`<td class="dt-ck"></td>` : ""}
          ${ordered().map(
            ([c, i]) => c.total ? html`<td class="${[c.align === "end" ? "end" : "", "tn", hideCls(c)].join(" ").trim()}" data-col="${i}">
                  ${totalOf(c, list)}
                </td>` : firstShown && firstShown[1] === i ? html`<th scope="row" class="${hideCls(c)}" data-col="${i}">${t("dt.total", { n: num(list.length) })}</th>` : html`<td class="${hideCls(c)}" data-col="${i}"></td>`
          )}
          ${opts.actions ? html`<td class="dt-act"></td>` : ""}
        </tr>`
        );
      }
      if (inf) {
        const total = inf.fetch && inf.total ? Math.max(inf.total, list.length) : list.length;
        render($(".dt-count", host), list.length ? t("dt.ofShown", { a: num(shown.length), b: num(total) }) : t("dt.noResults"));
        const more = moreLeft(list);
        const box = $(".dt-loadmore", host);
        box.hidden = !more;
        const btn = $(".dt-more-btn", host);
        const wait = $(".dt-more-wait", host);
        btn.hidden = state.loading;
        wait.hidden = !state.loading;
        render(wait, state.loading ? html`${spinner()}<span>${t("dt.loadingMore", { n: num(inf.batch) })}</span>` : "");
      } else if (virt) {
        const top = Math.min(list.length, Math.floor(scroller.scrollTop / (state.rowH || 44)) + 1);
        render($(".dt-count", host), list.length ? t("dt.fromRow", { n: num(list.length), top: num(top) }) : t("dt.noResults"));
      } else {
        const total = srv ? answer.total : list.length;
        const pages = Math.max(1, Math.ceil(total / size));
        render(
          $(".dt-count", host),
          srv && answer.status === "error" && !shown.length ? "" : total ? t("dt.range", { a: num(from + 1), b: num(from + shown.length), total: num(total) }) : srv && answer.status === "loading" ? t("dt.loading") : t("dt.noResults")
        );
        const nums = [];
        for (let p = 1; p <= pages; p++) {
          if (p === 1 || p === pages || Math.abs(p - state.page) <= 1) nums.push(p);
          else if (nums[nums.length - 1] !== "\u2026") nums.push("\u2026");
        }
        render(
          $(".dt-pager", host),
          html`<ul class="pagination">
          <li class="page-item${state.page === 1 ? " disabled" : ""}">
            <button
              type="button"
              class="page-link"
              data-p="${state.page - 1}"
              aria-label="${t("dt.prev")}"
              ${raw(state.page === 1 ? "disabled" : "")}
            >
              ${icon("chevron-left")}
            </button>
          </li>
          ${nums.map(
            (p) => p === "\u2026" ? html`<li class="page-item disabled" aria-hidden="true"><span class="page-link">…</span></li>` : html`<li class="page-item${p === state.page ? " active" : ""}">
                  <button
                    type="button"
                    class="page-link"
                    data-p="${p}"
                    aria-label="${t("dt.page", { n: p })}"
                    ${raw(p === state.page ? 'aria-current="page"' : "")}
                  >
                    ${p}
                  </button>
                </li>`
          )}
          <li class="page-item${state.page === pages ? " disabled" : ""}">
            <button
              type="button"
              class="page-link"
              data-p="${state.page + 1}"
              aria-label="${t("dt.next")}"
              ${raw(state.page === pages ? "disabled" : "")}
            >
              ${icon("chevron-right")}
            </button>
          </li>
        </ul>`
        );
      }
      if (all) {
        const keys = (virt ? list : shown).map(key);
        const count = keys.filter((k) => state.picked.has(k)).length;
        all.checked = keys.length > 0 && count === keys.length;
        all.indeterminate = count > 0 && count < keys.length;
      }
      if (srv) {
        const note = $(".dt-srverr", host);
        note.hidden = !(answer.status === "error" && shown.length);
        if (!note.hidden) render($("span", note), answer.error);
      }
      const picked = $(".dt-picked", host);
      render(
        picked,
        state.picked.size ? html`<span class="tn">${t("dt.selected", { n: num(state.picked.size) })}</span>${(opts.bulk || []).map(
          (b) => html`<button
                  type="button"
                  class="btn btn-sm ${b.danger ? "btn-soft-critical" : "btn-soft-accent"} dt-bulk"
                  data-bulk="${b.id}"
                >
                  ${b.icon ? icon(b.icon) : ""}${b.label}
                </button>`
        )}<button type="button" class="dt-clear">${t("dt.clear")}</button>` : ""
      );
      if (!shown.length) applyShapes(body);
      const lead0 = state.sorts[0];
      $$("th[aria-sort]", head).forEach((th) => {
        const i = +th.dataset.col;
        th.setAttribute("aria-sort", lead0 && lead0.i === i ? lead0.dir > 0 ? "ascending" : "descending" : "none");
        const at = state.sorts.findIndex((s) => s.i === i);
        th.classList.toggle("dt-sorted", at >= 0);
        th.classList.toggle("dt-desc", at >= 0 && state.sorts[at].dir < 0);
        const rank = $(".dt-rank", th);
        rank.hidden = !(state.sorts.length > 1 && at >= 0);
        rank.textContent = at >= 0 ? String(at + 1) : "";
      });
      if (opts.pin) pinCells();
      grid?.sync();
      views?.sync();
    }
    function pinCells() {
      const gutters = lead + (opts.select ? 1 : 0);
      const visible = (tr) => [...tr.cells].filter((c) => !c.classList.contains("dt-off") && c.offsetParent !== null);
      const headCells = visible($("tr", head));
      const count = Math.min(headCells.length, gutters + opts.pin);
      const offsets = [];
      let x = 0;
      for (let k = 0; k < count; k++) {
        offsets.push(x);
        x += headCells[k].getBoundingClientRect().width;
      }
      $$("tr", table2).forEach((tr) => {
        if (tr.classList.contains("dt-detail") || tr.classList.contains("dt-group") || tr.classList.contains("dt-empty")) return;
        const cells = visible(tr);
        cells.forEach((cell, k) => {
          const pinned = k < count;
          cell.classList.toggle("dt-pin", pinned);
          cell.classList.toggle("dt-pin-last", pinned && k === count - 1);
          if (pinned) cell.style.setProperty("--pin-x", `${offsets[k]}px`);
          cell.classList.toggle("dt-pin-end", Boolean(opts.actions) && k === cells.length - 1 && cell.classList.contains("dt-act"));
        });
      });
    }
    if (opts.pin && "ResizeObserver" in window) onResize(table2, pinCells);
    if (opts.pin)
      scroller.addEventListener("scroll", () => host.classList.toggle("dt-scrolled", scroller.scrollLeft !== 0), { passive: true });
    function moreLeft(list = view()) {
      if (inf.fetch && inf.total && rows.length < inf.total) return true;
      return state.loaded < list.length;
    }
    async function loadMore() {
      if (state.loading || !moreLeft()) return;
      state.loading = true;
      draw();
      say2(t("dt.sayLoadingMore"));
      if (inf.fetch && inf.total && rows.length < inf.total) {
        const next = await inf.fetch(rows.length, Math.min(inf.batch, inf.total - rows.length));
        rows = rows.concat(next);
      } else if (!reducedMotion()) await new Promise((done) => setTimeout(done, inf.delay));
      state.loaded += inf.batch;
      state.loading = false;
      draw();
      const list = view();
      say2(t(moreLeft(list) ? "dt.sayShown" : "dt.sayAllShown", { n: num(Math.min(state.loaded, list.length)) }));
    }
    if (inf) {
      $(".dt-more-btn", host).addEventListener("click", () => {
        const before = $$("tr[data-k]", body).length;
        loadMore().then(() => {
          const first = $$("tr[data-k]", body)[before];
          ($("button, input, select, a", first || host) || $(".dt-more-btn", host))?.focus();
        });
      });
      if ("IntersectionObserver" in window)
        new IntersectionObserver((seen2) => seen2.some((s) => s.isIntersecting) && loadMore(), {
          root: scroller,
          rootMargin: "0px 0px 120px 0px"
        }).observe($(".dt-loadmore", host));
    }
    const visibleCols = () => state.order.filter((i) => !state.off.has(i));
    function tableWidth() {
      const gutters = $$("tr:first-child > th", head).filter((th) => !th.dataset.col);
      const g = gutters.length ? gutters.reduce((s, th) => s + th.getBoundingClientRect().width, 0) : 0;
      return Math.round(g + visibleCols().reduce((s, i) => s + (state.w[i] || 120), 0));
    }
    function freezeWidths() {
      if (Object.keys(state.w).length) return;
      $$("tr:first-child > th[data-col]", head).forEach((th) => {
        const w = Math.round(th.getBoundingClientRect().width);
        if (!w) return;
        state.w[th.dataset.col] = w;
        th.style.setProperty("--dt-w", `${w}px`);
      });
      table2.style.setProperty("--dt-tw", `${tableWidth()}px`);
      table2.classList.add("dt-fixed");
    }
    function setWidth(i, w) {
      state.w[i] = Math.max(MIN_W, Math.min(MAX_W, Math.round(w)));
      const th = $(`tr:first-child > th[data-col="${i}"]`, head);
      th.style.setProperty("--dt-w", `${state.w[i]}px`);
      $(".dt-rz", th)?.setAttribute("aria-valuenow", String(state.w[i]));
      views?.sync();
      table2.style.setProperty("--dt-tw", `${tableWidth()}px`);
      if (opts.pin) pinCells();
    }
    const fitWidth = (i) => {
      const cells = $$(`[data-col="${i}"]`, table2);
      return Math.max(...cells.map((c) => c.scrollWidth)) + 4;
    };
    const rtl = () => getComputedStyle(host).direction === "rtl";
    head.addEventListener("pointerdown", (e) => {
      const rz = e.target.closest(".dt-rz");
      if (!rz) return;
      e.preventDefault();
      freezeWidths();
      const i = rz.dataset.rz;
      const x0 = e.clientX;
      const w0 = state.w[i];
      state.resizing = true;
      host.classList.add("dt-resizing");
      rz.setPointerCapture(e.pointerId);
      const move = (ev) => setWidth(i, w0 + (ev.clientX - x0) * (rtl() ? -1 : 1));
      const up = () => {
        rz.removeEventListener("pointermove", move);
        state.resizing = false;
        host.classList.remove("dt-resizing");
        say2(t("dt.sayWidth", { label: cols[i].label, n: num(state.w[i]) }));
      };
      rz.addEventListener("pointermove", move);
      rz.addEventListener("pointerup", up, { once: true });
      rz.addEventListener("pointercancel", up, { once: true });
    });
    head.addEventListener("dblclick", (e) => {
      const rz = e.target.closest(".dt-rz");
      if (!rz) return;
      freezeWidths();
      setWidth(rz.dataset.rz, fitWidth(rz.dataset.rz));
      say2(t("dt.sayFit", { label: cols[rz.dataset.rz].label }));
    });
    function moveColumn(i, to) {
      const from = state.order.indexOf(Number(i));
      const at = Math.max(0, Math.min(state.order.length - 1, to));
      if (from === at) return;
      state.order.splice(from, 1);
      state.order.splice(at, 0, Number(i));
      drawHead();
      draw();
      const pos = visibleCols().indexOf(Number(i)) + 1;
      say2(t("dt.sayColMoved", { label: cols[i].label, pos, n: visibleCols().length }));
    }
    head.addEventListener("keydown", (e) => {
      const rz = e.target.closest(".dt-rz");
      const sortBtn = e.target.closest(".dt-sort");
      const i = rz ? rz.dataset.rz : sortBtn?.dataset.i;
      if (i === void 0 || !["ArrowLeft", "ArrowRight"].includes(e.key)) return;
      const step = e.key === "ArrowRight" !== rtl() ? 1 : -1;
      const grow = (e.key === "ArrowRight" ? 1 : -1) * (rtl() ? -1 : 1);
      if (e.altKey && opts.reorder) {
        e.preventDefault();
        const vis = visibleCols();
        const target = vis[vis.indexOf(Number(i)) + step];
        if (target === void 0) return;
        moveColumn(i, state.order.indexOf(target));
        $(`tr:first-child > th[data-col="${i}"] ${rz ? ".dt-rz" : ".dt-sort"}`, head)?.focus();
      } else if (rz && !e.altKey) {
        e.preventDefault();
        freezeWidths();
        setWidth(i, state.w[i] + grow * (e.shiftKey ? 48 : 16));
        say2(t("dt.sayPixels", { n: num(state.w[i]) }));
      }
    });
    if (opts.reorder) {
      let dragCol = null;
      const clearMarks = () => $$(".dt-drop-l, .dt-drop-r", head).forEach((th) => th.classList.remove("dt-drop-l", "dt-drop-r"));
      head.addEventListener("dragstart", (e) => {
        const th = e.target.closest("th[data-col]");
        if (!th || state.resizing) {
          e.preventDefault();
          return;
        }
        dragCol = th.dataset.col;
        e.dataTransfer.effectAllowed = "move";
        e.dataTransfer.setData("text/plain", cols[dragCol].label);
        th.classList.add("dt-dragging");
      });
      head.addEventListener("dragover", (e) => {
        const th = e.target.closest("th[data-col]");
        if (dragCol === null || !th) return;
        e.preventDefault();
        clearMarks();
        if (th.dataset.col === dragCol) return;
        const r = th.getBoundingClientRect();
        const after = e.clientX > r.left + r.width / 2 !== rtl();
        th.classList.add(after ? "dt-drop-r" : "dt-drop-l");
      });
      head.addEventListener("drop", (e) => {
        const th = e.target.closest("th[data-col]");
        if (dragCol === null || !th) return;
        e.preventDefault();
        const after = th.classList.contains("dt-drop-r");
        const fromAt = state.order.indexOf(Number(dragCol));
        let to = state.order.indexOf(Number(th.dataset.col)) + (after ? 1 : 0);
        if (fromAt < to) to -= 1;
        const col = dragCol;
        dragCol = null;
        moveColumn(col, to);
      });
      head.addEventListener("dragend", () => {
        dragCol = null;
        clearMarks();
        $$(".dt-dragging", head).forEach((th) => th.classList.remove("dt-dragging"));
      });
    }
    function moveRow(k, by) {
      const at = rows.findIndex((r2) => key(r2) === k);
      const to = Math.max(0, Math.min(rows.length - 1, at + by));
      if (at === to || at < 0) return false;
      const [r] = rows.splice(at, 1);
      rows.splice(to, 0, r);
      if (inf) state.loaded = Math.max(state.loaded, to + 1);
      else state.page = Math.floor(to / size) + 1;
      opts.onRowMove?.(rows);
      draw();
      say2(t("dt.sayRowMoved", { name: name(r), pos: to + 1, n: rows.length }));
      return true;
    }
    if (opts.rowDrag) {
      body.addEventListener("keydown", (e) => {
        const grip = e.target.closest(".dt-grip");
        if (!grip || !["ArrowUp", "ArrowDown"].includes(e.key)) return;
        e.preventDefault();
        const k = grip.closest("tr").dataset.k;
        if (moveRow(k, e.key === "ArrowUp" ? -1 : 1)) $(`tr[data-k="${CSS.escape(k)}"] .dt-grip`, body)?.focus();
      });
      body.addEventListener("pointerdown", (e) => {
        const grip = e.target.closest(".dt-grip");
        if (!grip || grip.disabled || e.button !== 0) return;
        e.preventDefault();
        const tr = grip.closest("tr");
        const k = tr.dataset.k;
        tr.classList.add("dt-lifted");
        host.classList.add("dt-rowdrag");
        grip.setPointerCapture(e.pointerId);
        let target = null;
        let after = false;
        const mark = () => $$("tr[data-k]", body).forEach((x) => {
          x.classList.toggle("dt-drop-t", x === target && !after);
          x.classList.toggle("dt-drop-b", x === target && after);
        });
        const move = (ev) => {
          const over = document.elementFromPoint(ev.clientX, ev.clientY)?.closest("tbody tr[data-k]");
          target = over && body.contains(over) && over !== tr ? over : null;
          if (target) {
            const r = target.getBoundingClientRect();
            after = ev.clientY > r.top + r.height / 2;
          }
          mark();
          const box = scroller.getBoundingClientRect();
          if (ev.clientY < box.top + 32) scroller.scrollTop -= 12;
          else if (ev.clientY > box.bottom - 32) scroller.scrollTop += 12;
        };
        const up = () => {
          grip.removeEventListener("pointermove", move);
          tr.classList.remove("dt-lifted");
          host.classList.remove("dt-rowdrag");
          const t2 = target;
          target = null;
          mark();
          if (!t2) return;
          const from = rows.findIndex((r) => key(r) === k);
          let to = rows.findIndex((r) => key(r) === t2.dataset.k) + (after ? 1 : 0);
          if (from < to) to -= 1;
          moveRow(k, to - from);
          $(`tr[data-k="${CSS.escape(k)}"] .dt-grip`, body)?.focus();
        };
        grip.addEventListener("pointermove", move);
        grip.addEventListener("pointerup", up, { once: true });
        grip.addEventListener("pointercancel", up, { once: true });
      });
    }
    const restart = () => {
      state.page = 1;
      if (inf) state.loaded = inf.batch;
      if (virt) scroller.scrollTop = 0;
    };
    let searchTimer = 0;
    $(".dt-search input", host)?.addEventListener("input", (e) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.q = e.target.value;
        restart();
        draw();
      }, 120);
    });
    $(".dt-filter select", host)?.addEventListener("change", (e) => {
      state.filter = e.target.value;
      restart();
      draw();
    });
    const csvText = () => {
      const shownCols = ordered().filter(([, i]) => !state.off.has(i));
      const cell = (v) => {
        const s = String(v ?? "");
        return /[",\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
      };
      return [shownCols.map(([c]) => cell(c.label)), ...view().map((r) => shownCols.map(([c]) => cell(c.csv ? c.csv(r) : r[c.key])))].map((line) => line.join(",")).join("\r\n");
    };
    head.addEventListener("input", (e) => {
      const f = e.target.closest("input[data-cf]");
      if (!f) return;
      state.cf[f.dataset.cf] = f.value;
      restart();
      draw();
    });
    head.addEventListener("change", (e) => {
      const f = e.target.closest("select[data-cf]");
      if (!f) return;
      state.cf[f.dataset.cf] = f.value;
      restart();
      draw();
    });
    $$("[data-dens]", host).forEach(
      (b) => b.addEventListener("click", () => {
        state.density = b.dataset.dens;
        table2.classList.toggle("dt-compact", state.density === "compact");
        table2.classList.toggle("dt-roomy", state.density === "roomy");
        if (virt) requestAnimationFrame(measure);
        $$("[data-dens]", host).forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        if (opts.pin) pinCells();
        views?.sync();
      })
    );
    const startEdit = (k, i) => {
      const r = rowOf(k);
      if (!r) return;
      state.editing = { k, i, v: r[cols[i].key], err: "" };
      draw();
      const input = $(".dt-editin", body);
      input?.focus();
      input?.select?.();
    };
    const endEdit = (save3) => {
      const ed = state.editing;
      if (!ed) return;
      const c = cols[ed.i];
      const r = rowOf(ed.k);
      const input = $(".dt-editin", body);
      if (save3 && input) {
        const raw0 = input.value.trim();
        const v = c.edit === "number" ? Number(raw0) : raw0;
        const err = (c.edit === "number" && (raw0 === "" || Number.isNaN(v)) ? t("dt.enterNumber") : "") || (c.validate ? c.validate(v, r) : "");
        if (err) {
          state.editing = { ...ed, v: raw0, err };
          draw();
          $(".dt-editin", body)?.focus();
          return;
        }
        if (v !== r[c.key]) {
          const before = r[c.key];
          r[c.key] = v;
          opts.onEdit(r, c.key, v, before);
        }
      }
      state.editing = null;
      draw();
      $(`tr[data-k="${CSS.escape(ed.k)}"] [data-ed="${ed.i}"]`, body)?.focus();
    };
    body.addEventListener("keydown", (e) => {
      if (!e.target.classList.contains("dt-editin")) return;
      if (e.key === "Enter") {
        e.preventDefault();
        endEdit(true);
      } else if (e.key === "Escape") {
        e.preventDefault();
        endEdit(false);
      }
    });
    body.addEventListener("focusout", (e) => {
      if (!e.target.classList.contains("dt-editin")) return;
      setTimeout(() => {
        if (state.editing && !document.activeElement?.classList.contains("dt-editin")) endEdit(true);
      });
    });
    $(".dt-size select", host)?.addEventListener("change", (e) => {
      size = Number(e.target.value);
      state.page = 1;
      draw();
    });
    $(".dt-colmenu", host)?.addEventListener("change", (e) => {
      const i = Number(e.target.dataset.col);
      if (e.target.checked) state.off.delete(i);
      else state.off.add(i);
      drawHead();
      draw();
    });
    host.addEventListener("click", (e) => {
      const expBtn = e.target.closest("[data-exp]");
      if (expBtn && exp) {
        const shownCols = ordered().filter(([, i]) => !state.off.has(i));
        const format = expBtn.dataset.exp;
        const file = exportTable(format, {
          title: exp.title,
          file: exp.file,
          columns: shownCols.map(([c]) => ({ label: c.label, end: c.align === "end" })),
          rows: view().map((r) => shownCols.map(([c]) => c.csv ? c.csv(r) : r[c.key]))
        });
        if (file) say2(t("dt.sayExported", { file }));
        host.dispatchEvent(new CustomEvent("ombri:export", { bubbles: true, detail: { rows: view().length, file, format } }));
        return;
      }
      if (e.target.closest(".dt-csv")) {
        const url = URL.createObjectURL(new Blob([`\uFEFF${csvText()}`], { type: "text/csv;charset=utf-8" }));
        const a = document.createElement("a");
        a.href = url;
        a.download = opts.csv;
        document.body.append(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 1e3);
        host.dispatchEvent(new CustomEvent("ombri:export", { bubbles: true, detail: { rows: view().length, file: opts.csv } }));
        return;
      }
      const eb = e.target.closest(".dt-editbtn");
      if (eb) {
        startEdit(eb.closest("tr").dataset.k, +eb.dataset.ed);
        return;
      }
      const gb = e.target.closest(".dt-gbtn");
      if (gb) {
        const g = gb.dataset.g;
        if (state.closed.has(g)) state.closed.delete(g);
        else state.closed.add(g);
        draw();
        $(`.dt-gbtn[data-g="${CSS.escape(g)}"]`, host)?.focus();
        return;
      }
      const xb = e.target.closest(".dt-xbtn");
      if (xb) {
        const k = xb.closest("tr").dataset.k;
        if (state.open.has(k)) state.open.delete(k);
        else state.open.add(k);
        draw();
        $(`tr[data-k="${CSS.escape(k)}"] .dt-xbtn`, host)?.focus();
        return;
      }
      const bulk = e.target.closest(".dt-bulk");
      if (bulk && opts.onBulk) {
        const chosen = allRows().filter((r) => state.picked.has(key(r)));
        state.picked.clear();
        opts.onBulk(bulk.dataset.bulk, chosen);
        draw();
        return;
      }
      const tb = e.target.closest(".dt-tbtn");
      if (tb) {
        const k = tb.dataset.tk;
        if (state.tOpen.has(k)) state.tOpen.delete(k);
        else state.tOpen.add(k);
        draw();
        $(`.dt-tbtn[data-tk="${CSS.escape(k)}"]`, body)?.focus();
        return;
      }
      const sort = e.target.closest(".dt-sort");
      if (sort) {
        const i = +sort.dataset.i;
        const at = state.sorts.findIndex((s) => s.i === i);
        if (opts.multiSort && e.shiftKey) {
          if (at >= 0) state.sorts[at].dir *= -1;
          else state.sorts.push({ i, dir: 1 });
        } else {
          state.sorts = [{ i, dir: at === 0 ? -state.sorts[0].dir : 1 }];
        }
        if (srv) state.page = 1;
        draw();
        if (state.sorts.length > 1)
          say2(
            t("dt.saySorted", {
              list: state.sorts.map((s) => t(s.dir > 0 ? "dt.asc" : "dt.desc", { label: cols[s.i].label })).join(t("dt.thenSep"))
            })
          );
        return;
      }
      const pg = e.target.closest(".page-link[data-p]");
      if (pg && !pg.disabled) {
        state.page = +pg.dataset.p;
        draw();
        $(".dt-pager .active .page-link", host)?.focus();
        return;
      }
      if (srv && e.target.closest(".dt-retry")) {
        const fromBody = body.contains(e.target);
        srv.retry(query());
        draw();
        if (fromBody) {
          scroller.tabIndex = -1;
          scroller.focus({ preventScroll: true });
        }
        return;
      }
      if (e.target.closest(".dt-clear")) {
        state.picked.clear();
        draw();
        return;
      }
      if (e.target.closest(".dt-reset")) {
        state.q = "";
        restart();
        const s = $(".dt-search input", host);
        if (s) s.value = "";
        const f = $(".dt-filter select", host);
        if (f) {
          f.selectedIndex = 0;
          state.filter = f.value;
        }
        state.cf = {};
        $$("[data-cf]", host).forEach((x) => {
          x.value = "";
        });
        draw();
        return;
      }
      const act = e.target.closest("[data-act]");
      if (act && opts.onAction) {
        const k = act.closest("tr").dataset.k;
        opts.onAction(act.dataset.act, rowOf(k));
      }
    });
    host.addEventListener("change", (e) => {
      if (e.target.classList.contains("dt-one")) {
        const k = e.target.closest("tr").dataset.k;
        if (e.target.checked) state.picked.add(k);
        else state.picked.delete(k);
        draw();
      } else if (e.target === all) {
        const keys = virt ? view().map(key) : $$("tbody tr[data-k]", host).map((tr) => tr.dataset.k);
        keys.forEach((k) => all.checked ? state.picked.add(k) : state.picked.delete(k));
        draw();
      }
    });
    function measure() {
      const tr = $("tr[data-k]", body);
      const h = tr ? tr.getBoundingClientRect().height : 0;
      if (h && Math.abs(h - state.rowH) > 0.5) {
        state.rowH = h;
        draw();
      }
    }
    if (virt) {
      let frame2 = 0;
      scroller.addEventListener(
        "scroll",
        () => {
          cancelAnimationFrame(frame2);
          frame2 = requestAnimationFrame(() => {
            const h = state.rowH || 44;
            const want = Math.max(0, Math.floor(scroller.scrollTop / h) - virt.overscan);
            if (Math.abs(want - state.vFrom) >= virt.overscan / 2 || scroller.scrollTop < h) {
              const had = document.activeElement && body.contains(document.activeElement) ? document.activeElement.closest("tr")?.dataset.k : null;
              const onCell = grid?.owns(document.activeElement) && document.activeElement.matches("td, th");
              draw();
              if (onCell) grid.refocus();
              else if (had) $(`tr[data-k="${CSS.escape(had)}"] :is(button, input, a)`, body)?.focus({ preventScroll: true });
            } else {
              const n03 = view().length;
              const top = Math.min(n03, Math.floor(scroller.scrollTop / h) + 1);
              render($(".dt-count", host), t("dt.fromRow", { n: num(n03), top: num(top) }));
            }
          });
        },
        { passive: true }
      );
      onResize(scroller, () => draw());
    }
    if (tree)
      host.addEventListener("keydown", (e) => {
        const tb = e.target.closest(".dt-tbtn");
        if (!tb || !["ArrowRight", "ArrowLeft"].includes(e.key)) return;
        const rtl2 = getComputedStyle(host).direction === "rtl";
        const open = e.key === "ArrowRight" !== rtl2;
        const k = tb.dataset.tk;
        if (open === state.tOpen.has(k)) return;
        e.preventDefault();
        if (open) state.tOpen.add(k);
        else state.tOpen.delete(k);
        draw();
        $(`.dt-tbtn[data-tk="${CSS.escape(k)}"]`, body)?.focus();
      });
    const keyOf = (i) => cols[i].key;
    const indexOf = (k) => cols.findIndex((c) => c.key === k);
    function snapshot2() {
      return {
        q: state.q.trim(),
        filter: state.filter,
        cf: Object.fromEntries(
          Object.entries(state.cf).filter(([, v]) => v).map(([i, v]) => [keyOf(i), v])
        ),
        sorts: state.sorts.map(({ i, dir }) => ({ key: keyOf(i), dir: dir > 0 ? "asc" : "desc" })),
        hidden: [...state.off].sort((a, b) => a - b).map(keyOf),
        order: state.order.map(keyOf),
        widths: Object.fromEntries(Object.entries(state.w).map(([i, w]) => [keyOf(i), w])),
        density: state.density,
        size
      };
    }
    function setState(v) {
      state.q = v.q || "";
      const search = $(".dt-search input", host);
      if (search) search.value = state.q;
      if (opts.filter) {
        state.filter = opts.filter.options.includes(v.filter) ? v.filter : opts.filter.options[0];
        $(".dt-filter select", host).value = state.filter;
      }
      state.cf = {};
      Object.entries(v.cf || {}).forEach(([k, val]) => {
        const i = indexOf(k);
        if (i >= 0) state.cf[i] = val;
      });
      state.sorts = (v.sorts || []).map((x) => ({ i: indexOf(x.key), dir: x.dir === "desc" ? -1 : 1 })).filter((x) => x.i >= 0 && cols[x.i].sort);
      state.off = new Set((v.hidden || []).map(indexOf).filter((i) => i >= 0 && cols[i].toggle !== false));
      const order = (v.order || []).map(indexOf).filter((i) => i >= 0);
      state.order = [.../* @__PURE__ */ new Set([...order, ...cols.map((c, i) => i)])];
      state.w = {};
      Object.entries(v.widths || {}).forEach(([k, w]) => {
        const i = indexOf(k);
        if (i >= 0) state.w[i] = w;
      });
      if (!Object.keys(state.w).length) table2.style.removeProperty("--dt-tw");
      if (opts.density) {
        state.density = ["compact", "default", "roomy"].includes(v.density) ? v.density : "default";
        table2.classList.toggle("dt-compact", state.density === "compact");
        table2.classList.toggle("dt-roomy", state.density === "roomy");
        $$("[data-dens]", host).forEach((x) => x.setAttribute("aria-pressed", String(x.dataset.dens === state.density)));
      }
      if (opts.pageSizes && opts.pageSizes.includes(Number(v.size))) {
        size = Number(v.size);
        const sel = $(".dt-size select", host);
        if (sel) sel.value = String(size);
      }
      $$(".dt-colmenu [data-col]", host).forEach((box) => {
        box.checked = !state.off.has(Number(box.dataset.col));
      });
      restart();
      drawHead();
      draw();
      if (virt) requestAnimationFrame(measure);
    }
    host.dataset.table = String(n);
    if (opts.cells) grid = cellGrid({ n, host, table: table2, head, body, scroller, cols, state, virt, view, rowOf, key, plain, say: say2, draw });
    drawHead();
    draw();
    if (virt) measure();
    if (opts.views) views = savedViews({ host, bar: $(".dt-bar", host), opts: opts.views, snapshot: snapshot2, apply: setState, say: say2, id: n });
    const relabel = () => {
      if (!host.isConnected) {
        document.removeEventListener("ombri:lang", relabel);
        return;
      }
      const search = $(".dt-search", host);
      if (search) {
        render($(".dt-search-l", search), t("dt.searchIn", { label: opts.label }));
        if (!opts.search.placeholder) $("input", search).placeholder = t("dt.search");
      }
      $(".dt-pager", host)?.setAttribute("aria-label", t("dt.pages", { label: opts.label }));
      const help = $(`#dt${n}-col`, host);
      if (help)
        render(
          help,
          `${opts.resizable ? t("dt.resizeHelp") : ""}${opts.resizable && opts.reorder ? " " : ""}${opts.reorder ? t("dt.reorderHelp") : ""}`
        );
      drawHead();
      draw();
    };
    document.addEventListener("ombri:lang", relabel);
    return {
      state: snapshot2,
      setState,
      setRows(next) {
        rows = next;
        state.picked.clear();
        state.open.clear();
        state.page = 1;
        draw();
      },
      refresh: draw,
      reload() {
        if (!srv) return draw();
        srv.retry(query());
        return draw();
      },
      picked: () => allRows().filter((r) => state.picked.has(key(r))),
      openAll(open = true) {
        if (!tree) return;
        state.tOpen = new Set(
          open ? allRows().filter((r) => (r[tree.children] || []).length).map(key) : []
        );
        draw();
      },
      csv: csvText,
      edit(k, colKey) {
        const i = cols.findIndex((c) => c.key === colKey);
        if (i < 0) return;
        const at = view().findIndex((r) => key(r) === String(k));
        if (at >= 0) {
          if (inf) state.loaded = Math.max(state.loaded, at + 1);
          else state.page = Math.floor(at / size) + 1;
        }
        startEdit(String(k), i);
      }
    };
  }

  // src/js/components/stat.js
  var ARROW = { up: "arrow-up-right", down: "arrow-down-right", flat: "minus" };
  var SHAPES2 = ["cookie", "flower", "clover", "soft"];
  function stats(host, items) {
    render(
      host,
      html`${items.map((s, i) => {
        const trend = s.trend || "up";
        const mood = trend === "flat" ? " flat" : s.good === false ? " down" : "";
        const said = trend === "flat" ? "no change" : s.good === false ? "worse" : "better";
        return html`<div class="stat">
        <div class="stat-h">
          <span class="stat-i ${s.tone || tone(i)}" data-shape="${s.shape || SHAPES2[i % SHAPES2.length]}"
            >${icon(s.icon || "activity")}</span
          >${s.label}
        </div>
        <div class="stat-v tn">${s.value}</div>
        <span class="delta${mood}"
          >${icon(ARROW[trend], "")}${s.change}<span class="visually-hidden">, ${said} than last period</span></span
        >
        ${s.spark ? html`<div class="stat-sp"></div>` : ""}${s.note ? html`<div class="stat-f">${s.note}</div>` : ""}
      </div>`;
      })}`
    );
    const boxes = $$(".stat", host);
    items.forEach((s, i) => {
      if (!s.spark) return;
      spark(boxes[i].querySelector(".stat-sp"), s.spark, {
        type: s.sparkType || "area",
        color: s.color || (s.good === false ? "--bad" : "--ch-1"),
        label: `${s.label}, last ${s.spark.length} periods`
      });
    });
    applyShapes(host);
  }

  // src/js/ombri-data.js
  /*!
   * Ombri admin template, data add-on (built to js/ombri-data.min.js).
   * Charts, stat cards and data tables, kept out of the shared script so pages without them load less.
   * The build adds it, after js/ombri.min.js, to every page whose script uses Ombri.viz, Ombri.stats or Ombri.table.
   * In your own pages, load it the same way: after js/ombri.min.js and before the page script.
   *
   * Adds to window.Ombri:
   *   viz        { xy, hbar, donut, radialBars, gauge, radar, bloom, scatter, heatmap, calendar, treemap, spark, inline, funnel, worldmap,
   *                candle, boxplot, range, gantt, polarArea (finance and planning charts), pinmap (places on a map with zoom),
   *                explore (an xy chart with zoom, pan and export), live (an xy chart that takes a reading each beat),
   *                download(el, 'png' | 'svg' | 'csv', { file }) and table(el) for any of them }
   *   stats(host, items)      stat cards: figure, change and sparkline
   *   table(host, opts)       data table with search, filter, sorting, selection, row actions and paging
   */
  Object.assign(window.Ombri = window.Ombri || {}, { viz: viz_exports, stats, table: dataTable });
  initChartSave();
})();
