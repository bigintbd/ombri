/**
 * Pin map: the dotted world from the world map chart, with places pinned by latitude and longitude, routes drawn
 * between places, and zoom and pan.
 *
 *   pinmap(el, opts)  opts: { pins: [{ id, name, lat, lon, color, size (1-3), note }], routes: [{ from: id, to: id, color }],
 *                     label, zoom: true (buttons, wheel, drag and keys), onPick(pin), center: [lon, lat], scale (1-8),
 *                     cluster: true (pins too close to tell apart join into one numbered button that zooms in),
 *                     labels: false (each pin shows its name beside it once the map is zoomed in) }
 *
 * Zoomed in, the coarse land dots give way to a finer grid (1 degree) so coasts and islands read as such.
 *
 * Returns { redraw, focus(id), zoomTo(scale, [lon, lat]), reset() }. A pin is a button, so it is reached with Tab
 * and picked with Enter or Space; the arrow keys pan and + and - zoom while the map has focus.
 */
import { $, $$, svg, html, render } from '../core/dom.js';
import { frame, tooltip, mount, tok, colorAt } from './base.js';
import { MAP, landCells, MAP_FINE, fineCells } from './small.js';

const MIN = 1;
const MAX = 8;
const NEAR = 36; // pins (or groups) closer than this many pixels join one cluster
const FINE_AT = 2; // from this scale the land is drawn on the 1-degree grid

export function pinmap(el, opts) {
  const view = { k: opts.scale || 1, cx: opts.center ? opts.center[0] : 10, cy: opts.center ? opts.center[1] : 20 };
  const home = { ...view };
  let picked = null;
  let geo = null;

  const draw = () => {
    const f = frame(el, opts.label || 'Map', 'viz-pinmap');
    if (!f) return;
    const { s, W, H } = f;
    // the whole world fits the box at scale 1; the view is a longitude and latitude at the centre and a scale
    const size0 = Math.min(W / MAP.cols, H / MAP.rows);
    const worldW = size0 * MAP.cols;
    const worldH = size0 * MAP.rows;
    const ox = (W - worldW) / 2;
    const oy = (H - worldH) / 2;
    const base = (lon, lat) => [ox + ((lon - MAP.lon0) / MAP.step) * size0, oy + ((MAP.lat0 - lat) / MAP.step) * size0];
    geo = { W, H, base, size0 };
    const dots = landCells().map(
      ([c, r]) => svg`<circle class="vland" cx="${ox + (c + 0.5) * size0}" cy="${oy + (r + 0.5) * size0}" r="${size0 * 0.34}"></circle>`,
    );
    const byId = Object.fromEntries(opts.pins.map((p) => [p.id, p]));
    const routes = (opts.routes || []).map((r) => {
      const a = byId[r.from];
      const b = byId[r.to];
      if (!a || !b) return '';
      const [x1, y1] = base(a.lon, a.lat);
      const [x2, y2] = base(b.lon, b.lat);
      // a gentle arc, bowed away from the equator
      const mx = (x1 + x2) / 2;
      const my = (y1 + y2) / 2 - Math.hypot(x2 - x1, y2 - y1) * 0.22;
      return svg`<path class="vroute" data-var-c="${tok(r.color || '--ch-2')}" d="M${x1},${y1} Q${mx},${my} ${x2},${y2}"></path>`;
    });
    // the fine land is one path of zero-length strokes with round ends, so 16,000 dots cost one element
    const half = MAP_FINE.step / 2;
    const fineD = fineCells()
      .map(([c, r]) => {
        const [x, y] = base(MAP_FINE.lon0 + c * MAP_FINE.step + half, MAP_FINE.lat0 - r * MAP_FINE.step - half);
        return `M${x.toFixed(1)} ${y.toFixed(1)}h0`;
      })
      .join('');
    s.append(
      svg`<g class="vworld"><g class="vlands">${dots}</g><path class="vland-fine" d="${fineD}"></path>${routes}<g class="vpins"></g></g>`,
    );
    // pins are HTML buttons over the map, so they stay round and keyboard reachable at every zoom
    let layer = $(':scope > .vpin-layer', el);
    if (!layer) {
      layer = document.createElement('div');
      layer.className = 'vpin-layer';
      el.append(layer);
    }
    render(
      layer,
      html`${opts.pins.map(
        (p, i) =>
          html`<button
            type="button"
            class="vpn vpn-${p.size || 1}${picked === p.id ? ' on' : ''}"
            data-id="${p.id}"
            data-var-c="${tok(p.color || colorAt(i))}"
            data-var-d="${i * 30}ms"
            aria-label="${p.name}${p.note ? `, ${p.note}` : ''}"
            aria-pressed="${String(picked === p.id)}"
          >
            ${opts.labels ? html`<span class="vpn-t" aria-hidden="true">${p.name}</span>` : ''}
          </button>`,
      )}`,
    );
    place();
    if (opts.zoom !== false) controls();
  };

  // position the world group and the pin buttons for the current view
  function place() {
    if (!geo) return;
    const { W, H, base } = geo;
    const [vx, vy] = base(view.cx, view.cy);
    const tx = W / 2 - vx * view.k;
    const ty = H / 2 - vy * view.k;
    const world = $('.vworld', el);
    if (world) world.setAttribute('transform', `translate(${tx} ${ty}) scale(${view.k})`);
    // land dots shrink as the map zooms in, so a closer view reads as finer, not as bigger dots
    const lands = $('.vlands', el);
    if (lands && lands.dataset.k !== String(view.k)) {
      const r = (geo.size0 * 0.34) / Math.sqrt(view.k);
      lands.querySelectorAll('circle').forEach((c) => c.setAttribute('r', r));
      lands.dataset.k = String(view.k);
    }
    // close in, the finer land takes over from the coarse dots, which shrink the same way as they zoom
    const isFine = view.k >= FINE_AT;
    const fineLand = $('.vland-fine', el);
    if (fineLand) fineLand.setAttribute('stroke-width', ((geo.size0 * MAP_FINE.step) / MAP.step) * Math.min(0.7, 1.3 / Math.sqrt(view.k)));
    el.classList.toggle('is-fine', isFine);
    el.classList.toggle('is-named', !!opts.labels && view.k >= FINE_AT);
    const sx = el.clientWidth / W;
    const sy = el.clientHeight / H;
    const shown = [];
    $$('.vpn', el).forEach((b) => {
      const p = opts.pins.find((x) => x.id === b.dataset.id);
      const [x, y] = base(p.lon, p.lat);
      const px = (tx + x * view.k) * sx;
      const py = (ty + y * view.k) * sy;
      b.style.setProperty('--x', `${px}px`);
      b.style.setProperty('--y', `${py}px`);
      b.hidden = px < -10 || py < -10 || px > el.clientWidth + 10 || py > el.clientHeight + 10;
      if (!b.hidden) shown.push({ b, p, px, py });
    });
    clusters(shown);
    if (opts.labels) names();
    const z = $('.vzoom-k', el);
    if (z) z.textContent = `${Math.round(view.k * 10) / 10}×`;
  }

  // pins too close to tell apart (or to tap) become one numbered button; picking it zooms in on them
  function clusters(shown) {
    const layer = $(':scope > .vpin-layer', el);
    let box = $(':scope > .vcl-layer', layer);
    if (!box) {
      box = document.createElement('div');
      box.className = 'vcl-layer';
      layer.append(box);
    }
    const groups = [];
    if (opts.cluster !== false && view.k < MAX) {
      // the biggest pins anchor a group, so a warehouse keeps its place and shops join it
      [...shown]
        .sort((a, b) => (b.p.size || 1) - (a.p.size || 1))
        .forEach((pt) => {
          const g = groups.find((x) => Math.hypot(x.px - pt.px, x.py - pt.py) < NEAR);
          if (g) g.pts.push(pt);
          else groups.push({ px: pt.px, py: pt.py, pts: [pt] });
        });
    }
    const many = groups.filter((g) => g.pts.length > 1);
    many.forEach((g) => g.pts.forEach((pt) => (pt.b.hidden = true)));
    render(
      box,
      html`${many.map((g) => {
        const lon = g.pts.reduce((sum, pt) => sum + pt.p.lon, 0) / g.pts.length;
        const lat = g.pts.reduce((sum, pt) => sum + pt.p.lat, 0) / g.pts.length;
        return html`<button
          type="button"
          class="vcl"
          data-cl="${lon},${lat}"
          data-ids="${g.pts.map((pt) => pt.p.id).join(' ')}"
          data-var-c="${tok(g.pts[0].p.color || '--ch-1')}"
          aria-label="${g.pts.length} places: ${g.pts.map((pt) => pt.p.name).join(', ')}. Zoom in"
        >
          ${g.pts.length}
        </button>`;
      })}`,
    );
    // the position changes with every pan and zoom, so it is set here rather than as markup
    $$('.vcl', box).forEach((c, i) => {
      c.style.setProperty('--x', `${many[i].px}px`);
      c.style.setProperty('--y', `${many[i].py}px`);
    });
  }

  // names beside pins never cover each other, a cluster or the zoom buttons: the biggest pins name first, and a
  // name that would land on one already shown, or run out of the box, is left off (the pin still has its label)
  function names() {
    const box = el.getBoundingClientRect();
    const taken = $$('.vcl, .vzoom', el).map((n) => n.getBoundingClientRect());
    const pins = $$('.vpn', el)
      .filter((b) => !b.hidden)
      .map((b) => [b, opts.pins.find((x) => x.id === b.dataset.id)?.size || 1])
      .sort((a, b) => b[1] - a[1])
      .map(([b]) => b);
    const tags = pins.map((b) => $('.vpn-t', b)).filter(Boolean);
    tags.forEach((t) => t.classList.remove('is-off'));
    const rects = tags.map((t) => t.getBoundingClientRect());
    // every other pin's dot is in the way too (its inner 10px, not the whole tap area)
    const dots = pins.map((b) => {
      const d = b.getBoundingClientRect();
      return { b, left: d.left + 7, right: d.right - 7, top: d.top + 7, bottom: d.bottom - 7 };
    });
    tags.forEach((t, i) => {
      const r = rects[i];
      const hits = (o) => r.left < o.right && r.right > o.left && r.top < o.bottom && r.bottom > o.top;
      if (dots.some((d) => d.b !== t.parentElement && hits(d))) {
        t.classList.add('is-off');
        return;
      }
      const out = r.left < box.left || r.right > box.right || r.top < box.top || r.bottom > box.bottom;
      if (out || taken.some(hits)) t.classList.add('is-off');
      else taken.push(r);
    });
  }

  // clamp so the world never leaves the box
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
    if ($(':scope > .vzoom', el)) return;
    const bar = html`<div class="vzoom" role="group" aria-label="Zoom">
      <button type="button" class="vzoom-b" data-z="in" aria-label="Zoom in">+</button>
      <span class="vzoom-k" aria-live="polite">1×</span>
      <button type="button" class="vzoom-b" data-z="out" aria-label="Zoom out">−</button>
      <button type="button" class="vzoom-b vzoom-r" data-z="reset" aria-label="Back to the first view">↺</button>
    </div>`;
    el.append(bar);
    place();
  }

  /* ---------- Input ---------- */
  const tip = tooltip(el);
  el.addEventListener('click', (e) => {
    const z = e.target.closest('[data-z]');
    if (z) {
      if (z.dataset.z === 'reset') Object.assign(view, home);
      else view.k *= z.dataset.z === 'in' ? 1.6 : 1 / 1.6;
      clamp();
      place();
      return;
    }
    const cl = e.target.closest('.vcl');
    if (cl) {
      const ids = cl.dataset.ids.split(' ');
      zoomTo(Math.min(MAX, view.k * 2), cl.dataset.cl.split(',').map(Number));
      // keep the keyboard where it was: on the first of the places, or on the group they still form
      const next = ids.map((id) => $(`.vpn[data-id="${id}"]`, el)).find((x) => x && !x.hidden) || $('.vcl', el) || el;
      next.focus({ preventScroll: true });
      return;
    }
    const b = e.target.closest('.vpn');
    if (b) pick(b.dataset.id);
  });
  function pick(id) {
    picked = id;
    $$('.vpn', el).forEach((x) => {
      x.classList.toggle('on', x.dataset.id === id);
      x.setAttribute('aria-pressed', String(x.dataset.id === id));
    });
    opts.onPick?.(opts.pins.find((p) => p.id === id));
  }
  el.addEventListener('pointerover', (e) => {
    const b = e.target.closest('.vpn, .vcl');
    if (!b) return;
    const box = el.getBoundingClientRect();
    const r = b.getBoundingClientRect();
    const x = r.left - box.left + r.width / 2;
    if (b.classList.contains('vcl')) {
      const ps = b.dataset.ids.split(' ').map((id) => opts.pins.find((pin) => pin.id === id));
      tip.show(
        x,
        r.top - box.top,
        `${ps.length} places`,
        ps.map((pin) => ({ value: pin.name, color: pin.color })),
      );
      return;
    }
    const p = opts.pins.find((pin) => pin.id === b.dataset.id);
    tip.show(x, r.top - box.top, p.name, p.note ? [{ value: p.note, color: p.color }] : []);
  });
  el.addEventListener('pointerout', (e) => {
    if (e.target.closest('.vpn, .vcl')) tip.hide();
  });
  if (opts.zoom !== false) {
    el.addEventListener(
      'wheel',
      (e) => {
        if (!e.ctrlKey && !e.metaKey && !el.matches(':focus-within')) return; // a plain scroll still scrolls the page
        e.preventDefault();
        view.k *= e.deltaY < 0 ? 1.25 : 0.8;
        clamp();
        place();
      },
      { passive: false },
    );
    let drag = null;
    el.addEventListener('pointerdown', (e) => {
      if (e.target.closest('button') || view.k <= 1) return;
      drag = { x: e.clientX, y: e.clientY, cx: view.cx, cy: view.cy };
      el.setPointerCapture(e.pointerId);
      el.classList.add('dragging');
    });
    el.addEventListener('pointermove', (e) => {
      if (!drag || !geo) return;
      const perPx = (MAP.step / geo.size0 / view.k) * (geo.W / el.clientWidth);
      view.cx = drag.cx - (e.clientX - drag.x) * perPx;
      view.cy = drag.cy + (e.clientY - drag.y) * perPx;
      clamp();
      place();
    });
    const end = () => {
      drag = null;
      el.classList.remove('dragging');
    };
    el.addEventListener('pointerup', end);
    el.addEventListener('pointercancel', end);
    el.addEventListener('keydown', (e) => {
      if (e.target.closest('.vzoom')) return;
      const step = 20 / view.k;
      const keys = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, step], ArrowDown: [0, -step] };
      if (keys[e.key] && e.target === el) {
        view.cx += keys[e.key][0];
        view.cy += keys[e.key][1];
      } else if (e.key === '+' || e.key === '=') view.k *= 1.6;
      else if (e.key === '-') view.k /= 1.6;
      else return;
      e.preventDefault();
      clamp();
      place();
    });
  }

  const redraw = mount(el, draw);
  return {
    redraw,
    zoomTo,
    reset: () => zoomTo(home.k, [home.cx, home.cy]),
    /** zoom in on a pin and mark it picked */
    focus(id) {
      const p = opts.pins.find((x) => x.id === id);
      if (!p) return;
      zoomTo(Math.max(view.k, 3), [p.lon, p.lat]);
      // zoom further while the pin still sits in a cluster, so it can be seen and picked
      while ($(`.vpn[data-id="${id}"]`, el)?.hidden && view.k < MAX) zoomTo(Math.min(MAX, view.k * 1.6));
      pick(id);
    },
  };
}
