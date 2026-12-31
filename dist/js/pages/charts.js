(() => {
  // src/js/pages/charts.js
  var { viz: V, data: D, dom, stats, toast, initTips } = window.Ombri;
  var { $, $$, html, render, fmt, icon } = dom;
  var MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  var DAYS7 = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  var TODAY = new Date(2026, 11, 20);
  var dayLabels = (n) => D.days(n, TODAY).map((d) => D.label(d));
  var weekLabels = (n) => Array.from({ length: n }, (_, i) => `W${i + 1}`);
  var between = (r, lo, hi) => Math.round(lo + r() * (hi - lo));
  var SPECS = {
    line: {
      fn: "xy",
      variants: [
        ["line", "Lines"],
        ["area", "Areas"]
      ],
      make: (seed, v) => ({
        label: "Revenue by month, 2026 against 2025 and the target",
        labels: MONTHS,
        money: true,
        series: [
          {
            name: "2026",
            values: D.series(12, { seed, base: 48e3, trend: 2600, noise: 3800, season: 4e3, period: 12 }),
            type: v,
            color: "--ch-1"
          },
          {
            name: "2025",
            values: D.series(12, { seed: seed + 9, base: 42e3, trend: 1900, noise: 3e3, season: 3600, period: 12 }),
            type: v,
            color: "--ch-2"
          },
          { name: "Target", values: MONTHS.map((_, i) => 5e4 + i * 2500), type: "line", dashed: true, color: "--ch-4" }
        ]
      })
    },
    area: {
      fn: "xy",
      variants: [
        ["area", "Area"],
        ["line", "Line"],
        ["bar", "Bars"]
      ],
      make: (seed, v) => ({
        label: "Daily sessions, last 30 days",
        labels: dayLabels(30),
        series: [
          {
            name: "Sessions",
            values: D.series(30, { seed, base: 1400, trend: 9, noise: 120, season: 160, period: 7 }),
            type: v,
            color: "--ch-1"
          }
        ]
      })
    },
    stack: {
      fn: "xy",
      variants: [
        ["stacked", "Stacked"],
        ["overlap", "Overlapping"]
      ],
      make: (seed, v) => ({
        label: "Weekly sessions by channel",
        labels: weekLabels(12),
        stacked: v === "stacked",
        series: [
          ["Organic", 4200, "--ch-1"],
          ["Paid", 2600, "--ch-2"],
          ["Social", 1700, "--ch-3"],
          ["Email", 900, "--ch-5"]
        ].map(([name, base, color], i) => ({
          name,
          values: D.series(12, { seed: seed + i, base, trend: base * 0.02, noise: base * 0.1 }),
          type: "area",
          color
        }))
      })
    },
    mixed: {
      fn: "xy",
      make: (seed) => ({
        label: "Orders by month, with the average order value",
        labels: MONTHS,
        rightFormat: { money: true },
        series: [
          { name: "Orders", values: D.series(12, { seed, base: 820, trend: 38, noise: 70 }), type: "bar", color: "--ch-1" },
          { name: "Returns", values: D.series(12, { seed: seed + 3, base: 60, trend: 2, noise: 14 }), type: "bar", color: "--ch-3" },
          {
            name: "Average order",
            values: D.series(12, { seed: seed + 5, base: 62, trend: 0.8, noise: 4, round: false }),
            type: "line",
            axis: "right",
            color: "--ch-4"
          }
        ]
      })
    },
    cols: {
      fn: "xy",
      variants: [
        ["grouped", "Grouped"],
        ["stacked", "Stacked"]
      ],
      make: (seed, v) => {
        const r = D.rng(seed);
        return {
          label: "Sales by channel and quarter",
          labels: ["Q1 25", "Q2 25", "Q3 25", "Q4 25", "Q1 26", "Q2 26", "Q3 26", "Q4 26"],
          money: true,
          stacked: v === "stacked",
          series: [
            ["Online", 12e4, "--ch-1"],
            ["Shops", 84e3, "--ch-2"],
            ["Wholesale", 52e3, "--ch-3"]
          ].map(([name, base, color], j) => ({
            name,
            type: "bar",
            color,
            values: Array.from({ length: 8 }, (_, i) => Math.round(base * (1 + i * 0.06 - j * 0.01) * (0.88 + r() * 0.24)))
          }))
        };
      }
    },
    hbar: {
      fn: "hbar",
      variants: [
        ["value", "By value"],
        ["name", "By name"]
      ],
      make: (seed, v) => {
        const r = D.rng(seed);
        const rows = ["Home", "Kitchen", "Apparel", "Lighting", "Furniture", "Books", "Garden", "Bath"].map((n) => [
          n,
          between(r, 3e4, 24e4)
        ]);
        rows.sort((a, b) => v === "name" ? a[0].localeCompare(b[0]) : b[1] - a[1]);
        return {
          label: "Revenue by category this year",
          money: true,
          labels: rows.map((x) => x[0]),
          series: [{ name: "Revenue", values: rows.map((x) => x[1]), color: "--ch-1" }]
        };
      }
    },
    hgroup: {
      fn: "hbar",
      make: (seed) => {
        const r = D.rng(seed);
        const regions = ["North", "Midlands", "London", "South west", "Scotland", "Wales"];
        return {
          label: "Orders by region, this year and last",
          labels: regions,
          series: [
            { name: "This year", values: regions.map(() => between(r, 900, 4200)), color: "--ch-1" },
            { name: "Last year", values: regions.map(() => between(r, 700, 3600)), color: "--ch-2" }
          ]
        };
      }
    },
    hstack: {
      fn: "hbar",
      make: (seed) => {
        const r = D.rng(seed);
        const qs = ["Easy to order", "Fast delivery", "Good packaging", "Fair prices", "Helpful support"];
        const rows = qs.map(() => {
          const a = between(r, 48, 78);
          const n = between(r, 8, 100 - a - 4);
          return [a, n, 100 - a - n];
        });
        return {
          label: "Survey answers, December",
          labels: qs,
          pct: true,
          stacked: true,
          max: 100,
          total: false,
          nameWidth: 128,
          series: [
            { name: "Agree", values: rows.map((x) => x[0]), color: "--good" },
            { name: "Not sure", values: rows.map((x) => x[1]), color: "--ch-5" },
            { name: "Disagree", values: rows.map((x) => x[2]), color: "--bad" }
          ]
        };
      }
    },
    donut: {
      fn: "donut",
      variants: [
        ["donut", "Donut"],
        ["thin", "Thin"],
        ["pie", "Pie"]
      ],
      make: (seed, v) => {
        const r = D.rng(seed);
        const items = [
          ["Desktop", "--ch-1"],
          ["Phone", "--ch-2"],
          ["Tablet", "--ch-3"],
          ["TV and other", "--ch-5"]
        ].map(([name, color], i) => ({ name, color, value: between(r, [9e3, 7e3, 1500, 300][i], [14e3, 12e3, 3e3, 900][i]) }));
        const total = items.reduce((a, it) => a + it.value, 0);
        return {
          label: "Sessions by device",
          pie: v === "pie",
          thickness: v === "thin" ? 0.84 : 0.64,
          center: v === "pie" ? void 0 : { value: V.short(total), label: "sessions" },
          items
        };
      }
    },
    radial: {
      fn: "radialBars",
      make: (seed) => {
        const r = D.rng(seed);
        const items = [
          ["New customers", "--ch-1"],
          ["Repeat orders", "--ch-2"],
          ["Reviews", "--ch-3"],
          ["Returns handled", "--ch-4"]
        ].map(([name, color]) => ({ name, color, value: between(r, 46, 98) }));
        return {
          label: "Goals against target this quarter",
          items,
          center: { value: `${Math.round(items.reduce((a, it) => a + it.value, 0) / items.length)}%`, label: "overall" }
        };
      }
    },
    scatter: {
      fn: "scatter",
      make: (seed) => ({
        label: "Price against units sold, by category",
        x: { label: "Price", money: true },
        y: { label: "Units sold" },
        series: [
          ["Kitchen", "--ch-1", 20],
          ["Lighting", "--ch-2", 70],
          ["Furniture", "--ch-3", 160]
        ].map(([name, color, price], j) => {
          const r = D.rng(seed + j * 7);
          return {
            name,
            color,
            points: Array.from({ length: 10 }, () => {
              const x = Math.round(price * (0.5 + r() * 1.2));
              return { x, y: Math.round(2600 / (x + 30) * 40 * (0.6 + r() * 0.8)) };
            })
          };
        })
      })
    },
    bubble: {
      fn: "scatter",
      make: (seed) => ({
        label: "Campaigns: cost against return, sized by reach",
        bubble: true,
        x: { label: "Cost", money: true },
        y: { label: "Return on spend", unit: "\xD7", decimals: 1 },
        series: [
          ["Search", "--ch-1"],
          ["Social", "--ch-2"],
          ["Email", "--ch-4"]
        ].map(([name, color], j) => {
          const r = D.rng(seed + j * 11);
          return {
            name,
            color,
            points: Array.from({ length: 6 }, (_, i) => ({
              x: Math.round(800 + r() * 9e3),
              y: +(1 + r() * (j === 2 ? 7 : 4)).toFixed(1),
              r: Math.round(2e3 + r() * 6e4),
              label: `${name} ${i + 1}`
            }))
          };
        })
      })
    },
    radar: {
      fn: "radar",
      make: (seed) => {
        const r = D.rng(seed);
        return {
          label: "Three couriers on six measures",
          axes: ["Speed", "Price", "Tracking", "Coverage", "Care", "Support"],
          max: 100,
          series: [
            ["Parcelway", "--ch-1"],
            ["Swift Post", "--ch-2"],
            ["Northline", "--ch-3"]
          ].map(([name, color]) => ({ name, color, values: Array.from({ length: 6 }, () => between(r, 42, 96)) }))
        };
      }
    },
    tree: {
      fn: "treemap",
      make: (seed) => {
        const r = D.rng(seed);
        return {
          label: "Storage used, by folder",
          unit: " GB",
          items: ["Product photos", "Videos", "Invoices", "Exports", "Backups", "Email files", "Logos", "Fonts", "Other"].map((name, i) => ({
            name,
            value: Math.round(140 / (i + 1.4) * (0.7 + r() * 0.6)),
            color: `--ch-${i % 6 + 1}`
          }))
        };
      }
    },
    heat: {
      fn: "heatmap",
      make: (seed) => {
        const r = D.rng(seed);
        const hours = Array.from({ length: 12 }, (_, i) => `${String(i * 2).padStart(2, "0")}:00`);
        const curve = (h) => Math.max(2, 40 * Math.exp(-(((h - 6.5) / 2.6) ** 2)) + 14 * Math.exp(-(((h - 10) / 1.2) ** 2)));
        return {
          label: "Orders by weekday and hour",
          rows: DAYS7,
          cols: hours,
          colEvery: 2,
          rowWidth: 44,
          unit: " orders",
          color: "--ch-1",
          values: DAYS7.map((_, d) => hours.map((__, h) => Math.round(curve(h) * (d >= 5 ? 1.3 : 1) * (0.75 + r() * 0.5))))
        };
      }
    },
    cal: {
      fn: "calendar",
      make: (seed) => {
        const start = new Date(2026, 5, 22);
        return {
          label: "Daily sign-ups, last 26 weeks",
          start,
          unit: " sign-ups",
          color: "--ch-2",
          values: D.series(182, { seed, base: 22, trend: 0.09, noise: 9, season: 6, period: 7 })
        };
      },
      facts: (o) => {
        const total = o.values.reduce((a, v) => a + v, 0);
        const best = o.values.indexOf(Math.max(...o.values));
        return [
          ["Sign-ups", fmt(total)],
          ["A day on average", fmt(total / o.values.length, 1)],
          ["Best day", `${D.label(new Date(o.start.getFullYear(), o.start.getMonth(), o.start.getDate() + best))} \xB7 ${o.values[best]}`]
        ];
      }
    },
    funnel: {
      fn: "funnel",
      make: (seed) => {
        const r = D.rng(seed);
        let v = between(r, 38e3, 46e3);
        return {
          label: "Sign-up steps this month",
          color: "--ch-1",
          steps: ["Saw the page", "Started sign-up", "Confirmed email", "Added a product", "Took a plan"].map((name, i) => {
            if (i) v = Math.round(v * (0.3 + r() * 0.45));
            return { name, value: v };
          })
        };
      }
    },
    map: {
      fn: "worldmap",
      make: (seed) => {
        const r = D.rng(seed);
        return {
          label: "Revenue by country this year",
          money: true,
          color: "--ch-1",
          items: ["GB", "US", "DE", "FR", "NL", "CA", "AU", "SE", "JP", "IE", "ES", "BD"].map((code, i) => ({
            code,
            value: Math.round(42e4 / (i + 1) * (0.7 + r() * 0.6))
          }))
        };
      }
    },
    pins: {
      fn: "pinmap",
      make: () => ({
        label: "Northwind warehouses, shops and this week\u2019s deliveries",
        center: [4, 52],
        scale: 3,
        pins: [
          { id: "rtm", name: "Rotterdam warehouse", lat: 51.92, lon: 4.48, color: "--ch-4", size: 3, note: "Ships to Europe" },
          { id: "lds", name: "Leeds warehouse", lat: 53.8, lon: -1.55, color: "--ch-4", size: 2, note: "Ships to the UK and Ireland" },
          { id: "dub", name: "Dublin shop", lat: 53.35, lon: -6.26, color: "--ch-1" },
          { id: "edi", name: "Edinburgh shop", lat: 55.95, lon: -3.19, color: "--ch-1" },
          { id: "lyo", name: "Lyon showroom", lat: 45.76, lon: 4.84, color: "--ch-1" },
          { id: "cph", name: "Nordhavn Living, Copenhagen", lat: 55.68, lon: 12.57, color: "--ch-2" },
          { id: "osl", name: "Oak Street Market, Oslo", lat: 59.91, lon: 10.75, color: "--ch-2" },
          { id: "mil", name: "Studio Verde, Milan", lat: 45.46, lon: 9.19, color: "--ch-2" }
        ],
        routes: [
          { from: "rtm", to: "cph", color: "--ch-4" },
          { from: "rtm", to: "osl", color: "--ch-4" },
          { from: "rtm", to: "lyo", color: "--ch-4" },
          { from: "rtm", to: "mil", color: "--ch-4" },
          { from: "lds", to: "dub", color: "--ch-4" },
          { from: "lds", to: "edi", color: "--ch-4" }
        ]
      })
    },
    candle: {
      fn: "candle",
      make: (seed) => {
        const r = D.rng(seed);
        let close = 38e4;
        const items = Array.from({ length: 16 }, () => {
          const o = close;
          const c = Math.round(o + (r() - 0.45) * 42e3);
          const h = Math.round(Math.max(o, c) + r() * 16e3);
          const l = Math.round(Math.min(o, c) - r() * 16e3);
          close = c;
          return { o, h, l, c };
        });
        return {
          label: "Weekly cash position",
          labels: weekLabels(16),
          items,
          volume: items.map(() => between(r, 60, 150)),
          money: true
        };
      }
    },
    polar: {
      fn: "polarArea",
      make: (seed) => {
        const r = D.rng(seed);
        return {
          label: "Spending this month by category",
          money: true,
          items: ["Stock", "Wages", "Delivery", "Rent", "Marketing", "Software"].map((name, i) => ({
            name,
            value: Math.round((68e3 - i * 10500) * (0.75 + r() * 0.5) / 100) * 100,
            color: `--ch-${i + 1}`
          }))
        };
      }
    },
    box: {
      fn: "boxplot",
      make: (seed) => {
        const r = D.rng(seed);
        return {
          label: "Days to get paid by customer tier",
          labels: ["Platinum", "Gold", "Silver", "Bronze"],
          unit: " days",
          items: [28, 24, 17, 11].map((m, i) => {
            const median = Math.round(m + (r() - 0.5) * 4);
            const q1 = median - between(r, 4, 8);
            const q3 = median + between(r, 4, 8);
            return {
              min: Math.max(1, q1 - between(r, 5, 9)),
              q1,
              median,
              q3,
              max: q3 + between(r, 6, 11),
              out: r() > 0.5 ? [q3 + between(r, 18, 26)] : [],
              color: ["--ch-1", "--ch-3", "--ch-5", "--ch-2"][i]
            };
          })
        };
      }
    },
    range: {
      fn: "range",
      make: (seed) => {
        const r = D.rng(seed);
        const actual = Array.from({ length: 12 }, (_, i) => Math.round(15e4 + i * 3200 + (r() - 0.5) * 14e3));
        const last = actual[11];
        const ahead = Array.from({ length: 6 }, (_, i) => Math.round(last + (i + 1) * 3800));
        return {
          label: "Revenue each month, with the likely range for the next six months",
          labels: [...MONTHS, "Jan \u201927", "Feb \u201927", "Mar \u201927", "Apr \u201927", "May \u201927", "Jun \u201927"],
          low: [...actual.map((v) => Math.round(v * 0.97)), ...ahead.map((v, i) => v - 6e3 - i * 4500)],
          high: [...actual.map((v) => Math.round(v * 1.03)), ...ahead.map((v, i) => v + 6e3 + i * 4500)],
          mid: [...actual, ...ahead],
          color: "--ch-2",
          midColor: "--ch-1",
          names: { band: "Likely range", mid: "Revenue" },
          money: true
        };
      }
    },
    gantt: {
      fn: "gantt",
      make: (seed) => {
        const r = D.rng(seed);
        const d = (m, day) => new Date(2026, m, day);
        const rows = [
          ["Choose the range", d(10, 16), d(11, 4)],
          ["Samples from makers", d(10, 30), d(11, 22)],
          ["Photo shoot", d(12, 14), d(12, 15)],
          ["Write product pages", d(11, 7), d(12, 20)],
          ["Stock arrives", d(12, 18), d(13, 2)],
          ["Launch email", d(13, 9), d(13, 10)]
        ].map(([name, start, end], i) => ({
          name,
          start,
          end,
          done: end < TODAY ? 100 : start < TODAY ? between(r, 20, 80) : 0,
          color: `--ch-${i % 6 + 1}`
        }));
        return { label: "Spring range launch", from: d(10, 16), to: d(13, 14), today: TODAY, nameWidth: 150, rows };
      }
    }
  };
  var GAUGES = [
    [
      "gauges-a",
      "Uptime",
      99.94,
      98,
      100,
      "%",
      2,
      [
        [99, "--bad"],
        [99.9, "--warn"],
        [100, "--good"]
      ]
    ],
    [
      "gauges-b",
      "Response time",
      184,
      0,
      600,
      " ms",
      0,
      [
        [250, "--good"],
        [400, "--warn"],
        [600, "--bad"]
      ]
    ],
    [
      "gauges-d",
      "Server load",
      62,
      0,
      100,
      "%",
      0,
      [
        [60, "--good"],
        [80, "--warn"],
        [100, "--bad"]
      ]
    ]
  ];
  var cards = {};
  function freshBox(id) {
    const old = $(`#${id}-c`);
    const box = old.cloneNode(false);
    old.replaceWith(box);
    const oldL = $(`#${id}-l`);
    if (oldL) {
      const leg = oldL.cloneNode(false);
      oldL.replaceWith(leg);
    }
    return box;
  }
  function draw(id) {
    const card = cards[id];
    const spec = SPECS[id];
    card.opts = spec.make(card.seed, card.variant);
    const box = freshBox(id);
    const leg = $(`#${id}-l`);
    const key = $(`#${id}-k`);
    const opts = { ...card.opts };
    if (leg) opts.legend = leg;
    if (key) opts.scale = key;
    V[spec.fn](box, opts);
    if (spec.facts)
      render($(`#${id}-f`), html`${spec.facts(card.opts).map(([k, v]) => html`<div><small>${k}</small><b class="tn">${v}</b></div>`)}`);
    if (!$(`#${id}-m`).hidden) more(id, card.panel);
  }
  function drawGauges(seed) {
    const r = D.rng(seed);
    GAUGES.forEach(([id, caption, base, min, max, unit, decimals, bands]) => {
      const old = $(`#${id}`);
      const box = old.cloneNode(false);
      old.replaceWith(box);
      const spread = (max - min) * 0.12;
      const value = seed === 1 ? base : +Math.min(max, Math.max(min, base + (r() - 0.5) * spread)).toFixed(decimals);
      V.gauge(box, {
        label: `${caption}: ${value}${unit}`,
        value,
        min,
        max,
        unit,
        decimals,
        caption,
        bands: bands.map(([to, color]) => ({ to, color }))
      });
    });
  }
  var CELL = (v, o = {}) => typeof v === "number" ? V.full(v, o) : v;
  function tableOf(fn, o) {
    switch (fn) {
      case "xy":
      case "hbar":
        return {
          head: ["", ...o.series.map((s) => s.name)],
          rows: o.labels.map((l, i) => [l, ...o.series.map((s) => CELL(s.values[i], s.axis === "right" ? o.rightFormat : o))])
        };
      case "donut":
      case "radialBars":
      case "treemap": {
        const total = o.items.reduce((a, it) => a + it.value, 0);
        return {
          head: ["", "Value", "Share"],
          rows: o.items.map((it) => [
            it.name,
            fn === "radialBars" ? `${it.value}%` : CELL(it.value, o),
            `${Math.round(it.value / total * 100)}%`
          ])
        };
      }
      case "radar":
        return { head: ["", ...o.series.map((s) => s.name)], rows: o.axes.map((a, i) => [a, ...o.series.map((s) => s.values[i])]) };
      case "scatter":
        return {
          head: ["Series", o.x.label, o.y.label, ...o.bubble ? ["Reach"] : []],
          rows: o.series.flatMap((s) => s.points.map((p) => [s.name, CELL(p.x, o.x), CELL(p.y, o.y), ...o.bubble ? [fmt(p.r)] : []]))
        };
      case "heatmap":
        return { head: ["", ...o.cols], rows: o.rows.map((r, i) => [r, ...o.values[i]]) };
      case "calendar": {
        const weeks = [];
        for (let i = 0; i < o.values.length; i += 7)
          weeks.push([
            `Week of ${D.label(new Date(o.start.getFullYear(), o.start.getMonth(), o.start.getDate() + i))}`,
            ...o.values.slice(i, i + 7)
          ]);
        return { head: ["", ...DAYS7], rows: weeks };
      }
      case "funnel":
        return {
          head: ["Step", "People", "Of the first step"],
          rows: o.steps.map((s) => [s.name, fmt(s.value), `${(s.value / o.steps[0].value * 100).toFixed(1)}%`])
        };
      case "worldmap":
        return {
          head: ["Country", "Revenue"],
          rows: [...o.items].sort((a, b) => b.value - a.value).map((it) => [V.COUNTRIES[it.code][0], CELL(it.value, o)])
        };
      case "candle":
        return {
          head: ["Week", "Open", "High", "Low", "Close", "Volume"],
          rows: o.labels.map((l, i) => [l, ...["o", "h", "l", "c"].map((k) => CELL(o.items[i][k], o)), o.volume[i]])
        };
      case "boxplot":
        return {
          head: ["", "Lowest", "First quarter", "Middle", "Third quarter", "Highest", "Outliers"],
          rows: o.labels.map((l, i) => {
            const b = o.items[i];
            return [l, b.min, b.q1, b.median, b.q3, b.max, (b.out || []).join(", ") || "None"];
          })
        };
      case "range":
        return {
          head: ["", "Low", "High", o.names.mid],
          rows: o.labels.map((l, i) => [l, CELL(o.low[i], o), CELL(o.high[i], o), CELL(o.mid[i], o)])
        };
      case "gantt":
        return {
          head: ["Step", "Starts", "Ends", "Done"],
          rows: o.rows.map((x) => [x.name, D.label(x.start), D.label(x.end), `${x.done}%`])
        };
      case "polarArea": {
        const total = o.items.reduce((a, it) => a + it.value, 0);
        return {
          head: ["", "Value", "Share"],
          rows: o.items.map((it) => [it.name, CELL(it.value, o), `${Math.round(it.value / total * 100)}%`])
        };
      }
      case "pinmap":
        return { head: ["Place", "Latitude", "Longitude", "Note"], rows: o.pins.map((p) => [p.name, p.lat, p.lon, p.note || ""]) };
      default:
        return { head: [], rows: [] };
    }
  }
  function pretty(v, pad = "") {
    const inner = `${pad}  `;
    if (v instanceof Date) return `new Date(${v.getFullYear()}, ${v.getMonth()}, ${v.getDate()})`;
    if (Array.isArray(v)) {
      if (v.every((x) => typeof x !== "object")) {
        const line = `[${v.map((x) => pretty(x)).join(", ")}]`;
        if (line.length < 96) return line;
        const rows = [];
        for (let i = 0; i < v.length; i += 12)
          rows.push(
            `${inner}${v.slice(i, i + 12).map((x) => pretty(x)).join(", ")},`
          );
        return `[
${rows.join("\n")}
${pad}]`;
      }
      return `[
${v.map((x) => `${inner}${pretty(x, inner)},`).join("\n")}
${pad}]`;
    }
    if (v && typeof v === "object") {
      const entries = Object.entries(v).filter(([, x]) => x !== void 0);
      const flat = entries.every(([, x]) => typeof x !== "object" || x === null);
      const line = `{ ${entries.map(([k, x]) => `${k}: ${pretty(x)}`).join(", ")} }`;
      if (flat && line.length < 96) return line;
      return `{
${entries.map(([k, x]) => `${inner}${k}: ${pretty(x, inner)},`).join("\n")}
${pad}}`;
    }
    if (typeof v === "string") return `'${v.replace(/'/g, "\\'")}'`;
    return String(v);
  }
  function codeOf(id) {
    const spec = SPECS[id];
    const o = { ...cards[id].opts };
    if ($(`#${id}-l`)) o.legend = "@@legend";
    if ($(`#${id}-k`)) o.scale = "@@scale";
    const text = pretty(o).replace("'@@legend'", `$('#${id}-l')`).replace("'@@scale'", `$('#${id}-k')`);
    return `const { viz, dom: { $ } } = window.Ombri;
viz.${spec.fn}($('#${id}-c'), ${text});`;
  }
  function gaugesCode() {
    return `const { viz, dom: { $ } } = window.Ombri;
${GAUGES.map(
      ([id, caption, value, min, max, unit, decimals, bands]) => `viz.gauge($('#${id}'), ${pretty({ label: caption, value, min, max, unit, decimals, caption, bands: bands.map(([to, color]) => ({ to, color })) })});`
    ).join("\n")}`;
  }
  function csvOf(t) {
    const q = (x) => /[",\n]/.test(String(x)) ? `"${String(x).replace(/"/g, '""')}"` : String(x);
    return `${[t.head, ...t.rows].map((r) => r.map(q).join(",")).join("\n")}
`;
  }
  function save(name, text, type) {
    const url = URL.createObjectURL(new Blob([text], { type }));
    const a = Object.assign(document.createElement("a"), { href: url, download: name });
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1e3);
  }
  var TITLE = (id) => $(`#h-${id}`).textContent;
  var slug = (t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  function more(id, panel) {
    const box = $(`#${id}-m`);
    const card = cards[id];
    card.panel = panel;
    if (panel === "code") {
      render(
        box,
        html`<pre
          class="code"
          role="region"
          tabindex="0"
          aria-label="Code for ${TITLE(id)}"
        ><code>${id === "gauges" ? gaugesCode() : codeOf(id)}</code></pre>
        <div class="code-acts">
          <button type="button" class="btn btn-light btn-sm" data-copy-code="${id}">${icon("copy")}Copy code</button>
        </div>`
      );
    } else {
      const t = id === "gauges" ? {
        head: ["Measure", "Value", "Range"],
        rows: GAUGES.map(([gid, caption, , min, max, unit, decimals]) => [
          caption,
          `${$(`#${gid} .viz`)?.getAttribute("aria-label").split(": ")[1] || ""}`,
          `${fmt(min, decimals)} to ${fmt(max, decimals)}${unit}`
        ])
      } : tableOf(SPECS[id].fn, card.opts);
      card.table = t;
      render(
        box,
        html`<div class="table-responsive cg-data" role="region" tabindex="0" aria-label="${TITLE(id)}: the numbers">
          <table class="table table-sm">
            <caption class="visually-hidden">
              ${TITLE(id)}: the numbers
            </caption>
            <thead>
              <tr>
                ${t.head.map((h, i) => html`<th scope="col" class="${i ? "text-end" : ""}">${h || html`<span class="visually-hidden">Label</span>`}</th>`)}
              </tr>
            </thead>
            <tbody>
              ${t.rows.map(
          (r) => html`<tr>
                    ${r.map((c, i) => i ? html`<td class="text-end tn">${typeof c === "number" ? fmt(c) : c}</td>` : html`<th scope="row">${c}</th>`)}
                  </tr>`
        )}
            </tbody>
          </table>
        </div>
        <div class="code-acts">
          <button type="button" class="btn btn-light btn-sm" data-csv="${id}">${icon("download")}Download CSV</button>
        </div>`
      );
    }
    box.hidden = false;
    $$(`[data-tools="${id}"] [data-panel]`).forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.panel === panel)));
  }
  function tools(id) {
    const spec = SPECS[id] || {};
    const host = $(`[data-tools="${id}"]`);
    host.append(
      html`${spec.variants ? html`<div class="seg seg-sm cg-var" role="radiogroup" aria-label="${TITLE(id)}: style">
              ${spec.variants.map(
        ([v, label], i) => html`<input type="radio" name="v-${id}" id="v-${id}-${v}" value="${v}" ${i === 0 ? dom.raw("checked") : ""} /><label
                      for="v-${id}-${v}"
                      >${label}</label
                    >`
      )}
            </div>` : ""}
      <div class="cg-btns">
        <button
          type="button"
          class="btn btn-light btn-icon btn-sm"
          data-panel="data"
          aria-pressed="false"
          aria-controls="${id}-m"
          aria-label="Show the numbers as a table"
          data-bs-toggle="tooltip"
          data-bs-title="Data"
        >
          ${icon("table-2")}
        </button>
        <button
          type="button"
          class="btn btn-light btn-icon btn-sm"
          data-panel="code"
          aria-pressed="false"
          aria-controls="${id}-m"
          aria-label="Show the code"
          data-bs-toggle="tooltip"
          data-bs-title="Code"
        >
          ${icon("code")}
        </button>
        <button
          type="button"
          class="btn btn-light btn-icon btn-sm"
          data-shuffle="${id}"
          aria-label="New sample data"
          data-bs-toggle="tooltip"
          data-bs-title="New data"
        >
          ${icon("refresh-cw")}
        </button>
        ${id === "gauges" ? "" : html`<div class="dropdown chart-save">
                <button
                  type="button"
                  class="btn btn-light btn-icon btn-sm"
                  data-bs-toggle="dropdown"
                  aria-expanded="false"
                  aria-label="${`Save the ${TITLE(id).toLowerCase()} chart`}"
                >
                  ${icon("download")}
                </button>
                <div class="dropdown-menu dropdown-menu-end">
                  ${[
        ["png", "image", "PNG picture"],
        ["svg", "file-code", "SVG drawing"],
        ["csv", "file-spreadsheet", "CSV data"]
      ].map(
        ([k, ic, label]) => html`<button type="button" class="dropdown-item" data-chart-save="${k}" data-chart="#${id}-c" data-file="${id}">
                        ${icon(ic)}${label}
                      </button>`
      )}
                </div>
              </div>`}
      </div>`
    );
  }
  var IDS = Object.keys(SPECS);
  IDS.forEach((id, i) => {
    cards[id] = { seed: 11 + i * 17, variant: SPECS[id].variants ? SPECS[id].variants[0][0] : null, panel: null };
    tools(id);
    draw(id);
  });
  cards.gauges = { seed: 1, panel: null };
  tools("gauges");
  drawGauges(1);
  document.addEventListener("change", (e) => {
    const v = e.target.closest(".cg-var input");
    if (!v) return;
    const id = v.name.slice(2);
    cards[id].variant = v.value;
    draw(id);
  });
  document.addEventListener("click", (e) => {
    const p = e.target.closest("[data-panel]");
    if (p) {
      const id = p.closest("[data-tools]").dataset.tools;
      const box = $(`#${id}-m`);
      if (!box.hidden && cards[id].panel === p.dataset.panel) {
        box.hidden = true;
        cards[id].panel = null;
        p.setAttribute("aria-pressed", "false");
      } else more(id, p.dataset.panel);
      return;
    }
    const s = e.target.closest("[data-shuffle]");
    if (s) {
      const id = s.dataset.shuffle;
      cards[id].seed += 101;
      if (id === "gauges") {
        drawGauges(cards[id].seed);
        if (!$("#gauges-m").hidden) more("gauges", cards.gauges.panel);
      } else draw(id);
      return;
    }
    const c = e.target.closest("[data-copy-code]");
    if (c) {
      const id = c.dataset.copyCode;
      copy(id === "gauges" ? gaugesCode() : codeOf(id), `Code for ${TITLE(id).toLowerCase()} copied`);
      return;
    }
    const csv = e.target.closest("[data-csv]");
    if (csv) {
      const id = csv.dataset.csv;
      save(`ombri-${slug(TITLE(id))}.csv`, csvOf(cards[id].table), "text/csv;charset=utf-8");
      toast(`ombri-${slug(TITLE(id))}.csv saved`);
    }
  });
  $("#cgShuffleAll").addEventListener("click", () => {
    IDS.forEach((id) => {
      cards[id].seed += 101;
      draw(id);
    });
    cards.gauges.seed += 101;
    drawGauges(cards.gauges.seed);
    drawSmall(cards.gauges.seed);
    toast("Every chart has new sample data");
  });
  async function copy(text, say) {
    try {
      await navigator.clipboard.writeText(text);
      toast(say);
    } catch {
      toast("Copying was blocked by the browser. Select the code and copy it by hand.");
    }
  }
  function drawSmall(seed) {
    const s = (o) => D.series(14, { seed: seed + o, base: 100, trend: o % 2 ? 3 : -1, noise: 14 });
    stats($("#cgStats"), [
      { label: "Revenue", value: "$84.2k", change: "+12.4%", icon: "banknote", spark: s(1), sparkType: "area", color: "--ch-1" },
      { label: "Orders", value: "1,284", change: "+6.1%", icon: "shopping-bag", spark: s(2), sparkType: "bar", color: "--ch-2" },
      {
        label: "Refunds",
        value: "$2.1k",
        change: "\u221218%",
        trend: "down",
        icon: "rotate-ccw",
        spark: s(3),
        sparkType: "line",
        color: "--ch-3"
      },
      { label: "Visitors", value: "48.6k", change: "0.0%", trend: "flat", icon: "users", spark: s(4), sparkType: "area", color: "--ch-4" }
    ]);
    const SP = [
      ["Line", "line", "--ch-1", "Signed in now"],
      ["Area", "area", "--ch-2", "Orders per hour"],
      ["Bars", "bar", "--ch-3", "Tickets closed"],
      ["Status colour", "area", "--good", "Healthy servers"]
    ];
    render(
      $("#cgSparks"),
      html`${SP.map(
        ([kind, , , label], i) => html`<div class="cg-spark">
          <div class="cg-spark-h"><span>${label}</span><b class="tn">${fmt(s(10 + i).at(-1))}</b></div>
          <div class="cg-spark-c" id="sp-${i}"></div>
          <small>${kind}</small>
        </div>`
      )}`
    );
    SP.forEach(([, type, color, label], i) => V.spark($(`#sp-${i}`), s(10 + i), { type, color, label: `${label}, last 14 days` }));
    const PRODUCTS = ["Linen tote", "Stoneware mug set", "Cedar candle", "Wool throw", "Brass desk lamp"];
    render(
      $("#cgInline"),
      html`${PRODUCTS.map((name, i) => {
        const v = D.series(14, { seed: seed + 30 + i, base: 40, trend: i % 2 ? 1.4 : -0.8, noise: 6 });
        const ch = (v.at(-1) - v[0]) / v[0] * 100;
        return html`<tr>
        <th scope="row">${name}</th>
        <td class="text-end tn">${fmt(v.reduce((a, x) => a + x, 0))}</td>
        <td class="text-end tn ${ch >= 0 ? "text-positive-emphasis" : "text-critical-emphasis"}">
          ${ch >= 0 ? "+" : "\u2212"}${Math.abs(ch).toFixed(1)}%
        </td>
        <td>${V.inline(v, { width: 96, height: 28, color: ch >= 0 ? "--good" : "--bad", label: `${name}, 14-day trend` })}</td>
      </tr>`;
      })}`
    );
  }
  drawSmall(1);
  var form = $("#pgForm");
  var PALETTES = {
    chart: ["--ch-1", "--ch-2", "--ch-3", "--ch-4", "--ch-5"],
    status: ["--good", "--warn", "--bad", "--ch-5", "--ch-6"],
    accent: ["--pri", "--ch-2", "--ch-3", "--ch-5", "--ch-6"]
  };
  var NAMES = ["Online", "Shops", "Wholesale", "Marketplace", "Events"];
  function pgOpts() {
    const f = {};
    $$("input, select", form).forEach((el) => {
      if (el.name && !((el.type === "radio" || el.type === "checkbox") && !el.checked)) f[el.name] = el.value;
    });
    const n = Number(f.points);
    const k = Math.min(5, Math.max(1, Number(f.series) || 1));
    const labels = n === 12 ? MONTHS : n === 52 ? weekLabels(52) : n === 7 ? DAYS7 : dayLabels(30);
    const pal = PALETTES[f.pal];
    const fmtOpt = f.format === "money" ? { money: true } : f.format === "pct" ? { pct: true } : f.format === "unit" ? { unit: " kg" } : {};
    const scale = f.format === "pct" ? 0.04 : f.format === "unit" ? 0.2 : 1;
    const series = Array.from({ length: k }, (_, i) => {
      const type = f.type === "mix" ? i === 0 ? "bar" : i === 1 ? "line" : "area" : f.type;
      return {
        name: NAMES[i],
        values: D.series(n, {
          seed: 400 + i * 13,
          base: (900 - i * 140) * scale,
          trend: 6 * scale,
          noise: 90 * scale,
          season: 60 * scale,
          period: n === 12 ? 12 : 7
        }),
        type,
        color: pal[i],
        ...f.right && k > 1 && i === k - 1 ? { axis: "right", type: "line" } : {}
      };
    });
    if (f.target)
      series.push({
        name: "Target",
        values: labels.map((_, i) => Math.round((1e3 + i * 4) * scale)),
        type: "line",
        dashed: true,
        color: "--muted"
      });
    return {
      height: Number(f.height),
      showLegend: Boolean(f.legend),
      opts: {
        label: "Playground chart",
        labels,
        ...fmtOpt,
        ...f.stacked ? { stacked: true } : {},
        ...f.right && k > 1 ? { rightFormat: fmtOpt } : {},
        series
      }
    };
  }
  function pgDraw() {
    const { opts, height, showLegend } = pgOpts();
    const old = $("#pgBox");
    const box = old.cloneNode(false);
    old.replaceWith(box);
    box.style.setProperty("--vbh", `${height}px`);
    const oldL = $("#pgL");
    const leg = oldL.cloneNode(false);
    oldL.replaceWith(leg);
    leg.hidden = !showLegend;
    V.xy(box, { ...opts, ...showLegend ? { legend: leg } : {} });
    const code = `<!-- in the page -->
${showLegend ? '<div class="vlegend" id="chartLegend"></div>\n' : ""}<div class="vbox" id="chart"></div>

// in the page script
const { viz, dom: { $ } } = window.Ombri;
viz.xy($('#chart'), ${pretty({ ...opts, ...showLegend ? { legend: "@@legend" } : {} }).replace("'@@legend'", "$('#chartLegend')")});`;
    render($("#pgCode code"), code);
    $("#pgStack").disabled = opts.series.every((s) => s.type === "line");
  }
  form.addEventListener("input", pgDraw);
  form.addEventListener("change", pgDraw);
  var PG_DEFAULTS = {
    type: "line",
    series: "2",
    points: "12",
    format: "money",
    height: "300",
    stacked: false,
    target: true,
    right: false,
    legend: true,
    pal: "chart"
  };
  $("#pgReset").addEventListener("click", () => {
    $$("input, select", form).forEach((el) => {
      const d = PG_DEFAULTS[el.name];
      if (el.type === "radio") el.checked = el.value === d;
      else if (el.type === "checkbox") el.checked = d;
      else el.value = d;
    });
    $("#pgHeightOut").value = "300px";
    form.querySelector("#pgSeries").dispatchEvent(new Event("input", { bubbles: true }));
    pgDraw();
  });
  $("#pgCopy").addEventListener("click", () => copy($("#pgCode code").textContent, "Playground code copied"));
  pgDraw();
  {
    const g = D.rng(91);
    let load = 420;
    const reading = () => {
      load = Math.max(180, Math.min(900, load + (g() - 0.5) * 60 + (g() < 0.06 ? 160 : 0) - (load - 420) * 0.08));
      return [Math.round(load), Math.round(4 + load / 900 * 18 + g() * 4)];
    };
    const start = Date.now() - 6e4;
    const first = Array.from({ length: 60 }, () => reading());
    const clock = (t) => new Date(t).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", second: "2-digit" });
    V.live($("#live-c"), {
      label: "Checkout requests a second and slow requests, last minute",
      labels: first.map((_, i) => clock(start + i * 1e3)),
      legend: $("#live-l"),
      rightFormat: {},
      points: 60,
      every: 1e3,
      series: [
        { name: "Requests a second", values: first.map((r) => r[0]), type: "area", color: "--ch-1" },
        { name: "Slow requests", values: first.map((r) => r[1]), type: "line", color: "--ch-4", axis: "right" }
      ],
      next: reading
    });
  }
  {
    const months = Array.from({ length: 24 }, (_, i) => `${MONTHS[i % 12]} ${i < 12 ? 2025 : 2026}`);
    const sync = "two-years";
    V.explore($("#explore-c"), {
      sync,
      label: "Revenue and orders by month, 2025 and 2026",
      file: "northwind-revenue",
      labels: months,
      money: true,
      legend: $("#explore-l"),
      rightFormat: {},
      series: [
        {
          name: "Revenue",
          values: D.series(24, { seed: 77, base: 42e3, trend: 1400, noise: 3600, season: 5200, period: 12 }),
          type: "bar",
          color: "--ch-1"
        },
        {
          name: "Orders",
          values: D.series(24, { seed: 78, base: 520, trend: 14, noise: 40, season: 60, period: 12 }),
          type: "line",
          color: "--ch-3",
          axis: "right"
        }
      ]
    });
    V.xy($("#lkCust"), {
      sync,
      label: "Customers by month, 2025 and 2026",
      labels: months,
      series: [
        {
          name: "Customers",
          values: D.series(24, { seed: 81, base: 1800, trend: 46, noise: 90, season: 160, period: 12 }),
          type: "area",
          color: "--ch-2"
        }
      ]
    });
    V.xy($("#lkAov"), {
      sync,
      label: "Average order by month, 2025 and 2026",
      labels: months,
      money: true,
      series: [
        {
          name: "Average order",
          values: D.series(24, { seed: 82, base: 74, trend: 0.6, noise: 3, season: 4, period: 12, round: false }),
          type: "line",
          color: "--ch-3"
        }
      ]
    });
    const mid = D.series(24, { seed: 77, base: 42e3, trend: 1400, noise: 1800, season: 5200, period: 12 });
    V.range($("#lkFc"), {
      sync,
      label: "Revenue forecast range by month, 2025 and 2026",
      labels: months,
      money: true,
      mid,
      low: mid.map((v, i) => Math.round(v * (0.94 - i * 3e-3))),
      high: mid.map((v, i) => Math.round(v * (1.06 + i * 3e-3))),
      names: { band: "Likely range", mid: "Forecast" },
      color: "--ch-1"
    });
  }
  initTips($(".main"));
})();
