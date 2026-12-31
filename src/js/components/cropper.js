/**
 * Image cropper, switched on by data attributes:
 *
 *   <div class="crop" data-cropper data-crop-ratio="1" data-crop-out="#avatarOut">
 *     <div class="crop-stage"><img src="photo.jpg" alt="Your photo"></div>
 *   </div>
 *   <canvas id="avatarOut" width="160" height="160"></canvas>    optional: shows the crop as it changes
 *
 *   data-crop-ratio   width over height ("1", "1.5", "0.75"), or "free"; a <select data-crop-ratios> or buttons
 *                     with data-crop-ratio inside the cropper change it
 *   data-crop-out     a canvas that is drawn with the crop each time it changes; data-crop-size="240" on the
 *                     canvas gives it the frame's shape at that many pixels on its long side
 *
 * The frame moves by dragging it or with the arrow keys (Shift for bigger steps) and changes size by its corner
 * handles or with Alt and the arrow keys; it stays on the picture. [data-crop-reset] inside puts it back. Each
 * change fires "ombri:crop" on the cropper with detail { x, y, w, h } in the picture's own pixels. The picture
 * must come from the same site (or be picked by the user) for the canvas to draw it.
 * Ombri.crop(el) returns { area(), toBlob(type), setImage(src) }.
 */
import { $, $$, html } from '../core/dom.js';

const MIN = 24; // the smallest frame, in screen pixels

function cropper(root) {
  if (root.cropApi) return root.cropApi;
  const stage = $('.crop-stage', root);
  const img = $('img', stage);
  const out = root.dataset.cropOut ? document.querySelector(root.dataset.cropOut) : null;
  let ratio = parseRatio(root.dataset.cropRatio);
  // the frame, as fractions of the shown picture
  const f = { x: 0.1, y: 0.1, w: 0.8, h: 0.8 };

  const box = html`<div
      class="crop-box"
      tabindex="0"
      role="slider"
      aria-label="Crop frame"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-describedby="${`${root.id || 'crop'}-help`}"
    >
      ${['nw', 'ne', 'sw', 'se'].map((c) => html`<span class="crop-h crop-${c}" data-h="${c}" aria-hidden="true"></span>`)}
      <span class="crop-grid" aria-hidden="true"></span>
    </div>
    <p class="visually-hidden" id="${`${root.id || 'crop'}-help`}">
      Arrow keys move the frame, Shift with an arrow moves it further, Alt with an arrow changes its size.
    </p>`;
  stage.append(box);
  const frame = $('.crop-box', stage);

  function parseRatio(v) {
    if (!v || v === 'free') return 0;
    if (v.includes(':')) {
      const [a, b] = v.split(':').map(Number);
      return a / b;
    }
    return Number(v) || 0;
  }
  const size = () => ({ W: img.clientWidth, H: img.clientHeight });

  // keep the frame on the picture, at its ratio and at least MIN across
  function fit() {
    const { W, H } = size();
    if (!W || !H) return;
    const minW = MIN / W;
    const minH = MIN / H;
    f.w = Math.min(1, Math.max(minW, f.w));
    f.h = Math.min(1, Math.max(minH, f.h));
    if (ratio) {
      // ratio is in pixels: (f.w * W) / (f.h * H)
      f.h = (f.w * W) / ratio / H;
      if (f.h > 1) {
        f.h = 1;
        f.w = (ratio * H) / W;
      }
    }
    f.x = Math.min(1 - f.w, Math.max(0, f.x));
    f.y = Math.min(1 - f.h, Math.max(0, f.y));
  }

  function area() {
    const sx = img.naturalWidth || img.clientWidth;
    const sy = img.naturalHeight || img.clientHeight;
    return { x: Math.round(f.x * sx), y: Math.round(f.y * sy), w: Math.round(f.w * sx), h: Math.round(f.h * sy) };
  }

  function paint(announce = true) {
    fit();
    const { W, H } = size();
    // the frame sits over the picture, which may be centred in the stage
    const ox = img.offsetLeft;
    const oy = img.offsetTop;
    frame.style.setProperty('--x', `${ox + f.x * W}px`);
    frame.style.setProperty('--y', `${oy + f.y * H}px`);
    frame.style.setProperty('--w', `${f.w * W}px`);
    frame.style.setProperty('--hh', `${f.h * H}px`);
    const a = area();
    frame.setAttribute('aria-valuenow', String(Math.round(f.w * 100)));
    frame.setAttribute('aria-valuetext', `${a.w} by ${a.h} pixels, ${a.x} from the left, ${a.y} from the top`);
    if (out && img.complete && img.naturalWidth) {
      // with data-crop-size, the canvas takes the frame's shape at that many pixels on its long side
      const long = +out.dataset.cropSize;
      if (long && a.w && a.h) {
        const ow = a.w >= a.h ? long : Math.round((long * a.w) / a.h);
        const oh = a.h > a.w ? long : Math.round((long * a.h) / a.w);
        if (out.width !== ow) out.width = ow;
        if (out.height !== oh) out.height = oh;
      }
      const c = out.getContext('2d');
      c.clearRect(0, 0, out.width, out.height);
      try {
        c.drawImage(img, a.x, a.y, a.w, a.h, 0, 0, out.width, out.height);
      } catch {
        /* a picture from another site can't be drawn */
      }
    }
    if (announce) root.dispatchEvent(new CustomEvent('ombri:crop', { bubbles: true, detail: a }));
  }

  function reset() {
    const { W, H } = size();
    if (ratio && W && H) {
      // the largest frame at the ratio, a little in from the edges, centred
      let w = 0.86;
      let h = (w * W) / ratio / H;
      if (h > 0.86) {
        h = 0.86;
        w = (h * H * ratio) / W;
      }
      Object.assign(f, { w, h, x: (1 - w) / 2, y: (1 - h) / 2 });
    } else Object.assign(f, { x: 0.1, y: 0.1, w: 0.8, h: 0.8 });
    paint();
  }

  // pointer: drag the frame to move it, a handle to change its size
  let drag = null;
  frame.addEventListener('pointerdown', (e) => {
    if (e.button !== 0) return;
    e.preventDefault();
    frame.focus();
    drag = { h: e.target.dataset.h || '', x: e.clientX, y: e.clientY, f: { ...f } };
    frame.setPointerCapture(e.pointerId);
    root.classList.add('is-cropping');
  });
  frame.addEventListener('pointermove', (e) => {
    if (!drag) return;
    const { W, H } = size();
    const dx = (e.clientX - drag.x) / W;
    const dy = (e.clientY - drag.y) / H;
    const o = drag.f;
    if (!drag.h) {
      f.x = o.x + dx;
      f.y = o.y + dy;
    } else {
      const west = drag.h.includes('w');
      const north = drag.h.includes('n');
      let w = o.w + (west ? -dx : dx);
      let h = o.h + (north ? -dy : dy);
      if (ratio) h = (w * W) / ratio / H;
      w = Math.max(MIN / W, Math.min(west ? o.x + o.w : 1 - o.x, w));
      h = Math.max(MIN / H, Math.min(north ? o.y + o.h : 1 - o.y, h));
      if (ratio) w = Math.min(w, (h * H * ratio) / W);
      if (ratio) h = (w * W) / ratio / H;
      f.w = w;
      f.h = h;
      f.x = west ? o.x + o.w - w : o.x;
      f.y = north ? o.y + o.h - h : o.y;
    }
    paint(false);
  });
  const stop = () => {
    if (!drag) return;
    drag = null;
    root.classList.remove('is-cropping');
    paint();
  };
  frame.addEventListener('pointerup', stop);
  frame.addEventListener('pointercancel', stop);

  frame.addEventListener('keydown', (e) => {
    const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
    if (!(e.key in moves)) return;
    e.preventDefault();
    const [mx, my] = moves[e.key];
    const { W, H } = size();
    const step = e.shiftKey ? 20 : 4;
    if (e.altKey) {
      f.w += (mx * step) / W;
      f.h += ratio ? 0 : (my * step) / H;
      if (ratio && my) f.w += (-my * step) / W;
    } else {
      f.x += (mx * step) / W;
      f.y += (my * step) / H;
    }
    paint();
  });

  root.addEventListener('change', (e) => {
    if (e.target.matches('[data-crop-ratios]')) {
      ratio = parseRatio(e.target.value);
      reset();
    }
  });
  root.addEventListener('click', (e) => {
    const r = e.target.closest('[data-crop-ratio]:not([data-cropper])');
    if (r) {
      ratio = parseRatio(r.dataset.cropRatio);
      $$('[data-crop-ratio]:not([data-cropper])', root).forEach((b) => b.setAttribute('aria-pressed', String(b === r)));
      reset();
    }
    if (e.target.closest('[data-crop-reset]')) reset();
  });

  const ready = () => requestAnimationFrame(reset);
  if (img.complete && img.naturalWidth) ready();
  img.addEventListener('load', ready);
  new ResizeObserver(() => paint(false)).observe(stage);

  root.cropApi = {
    area,
    setImage(src) {
      img.src = src;
    },
    toBlob(type = 'image/png') {
      const a = area();
      const c = document.createElement('canvas');
      c.width = a.w;
      c.height = a.h;
      c.getContext('2d').drawImage(img, a.x, a.y, a.w, a.h, 0, 0, a.w, a.h);
      return new Promise((done) => c.toBlob(done, type));
    },
  };
  return root.cropApi;
}

export const crop = (el) => cropper(el);
/** Switches on every [data-cropper] inside scope */
export function initCroppers(scope = document) {
  $$('[data-cropper]', scope).forEach(cropper);
}
