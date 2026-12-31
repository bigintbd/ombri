/**
 * Colours: each swatch shows its token's value in the scheme in use, as a hex code, and the contrast of the text
 * colour that goes on it (AA from 4.5 to 1, AAA from 7). The scheme buttons and the seed slider change the same
 * settings as Customize, and every value is read again when a setting changes, here or in Customize.
 */
const { dom, settings } = window.Ombri;
const { $, $$ } = dom;

const canvas = document.createElement('canvas');
canvas.width = canvas.height = 1;
const ctx = canvas.getContext('2d', { willReadFrequently: true });

/** A CSS colour as [r, g, b] in sRGB, through the canvas, which understands every colour the browser does */
function rgb(color) {
  ctx.clearRect(0, 0, 1, 1);
  ctx.fillStyle = '#000';
  ctx.fillStyle = color;
  ctx.fillRect(0, 0, 1, 1);
  const d = ctx.getImageData(0, 0, 1, 1).data;
  return [d[0], d[1], d[2]];
}

const hex = (c) =>
  '#' +
  c
    .map((v) => v.toString(16).padStart(2, '0'))
    .join('')
    .toUpperCase();

/** WCAG relative luminance of an sRGB colour */
function lum(c) {
  const [r, g, b] = c.map((v) => {
    const s = v / 255;
    return s <= 0.04045 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/** WCAG contrast ratio of two sRGB colours */
function ratio(a, b) {
  const [hi, lo] = [lum(a), lum(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const swatches = $$('.cl-sw');

/** Reads every swatch's value and contrast from the page as it is drawn now */
function read() {
  swatches.forEach((sw) => {
    const bg = rgb(getComputedStyle($('.cl-chip', sw)).backgroundColor);
    const value = hex(bg);
    $('[data-hex]', sw).textContent = value;
    if (sw.dataset.on) {
      const out = $('[data-ratio]', sw);
      const r = ratio(bg, rgb(getComputedStyle(out).color));
      const grade = r >= 7 ? 'AAA' : r >= 4.5 ? 'AA' : r >= 3 ? 'AA large' : '';
      out.textContent = `${grade ? grade + ' ' : ''}${r.toFixed(1)}`;
    }
  });
}

/* ---------- Scheme and seed ---------- */
const NAMES = { slate: 'Slate', white: 'White', warm: 'Warm', crimson: 'Crimson', dark: 'Dark' };
const seed = $('#clSeed');
const seedOut = $('#clSeedOut');
const radios = $$('[name="clScheme"]');

/** Puts the controls and the big labels in step with the settings */
function sync() {
  const scheme = settings.resolved().scheme;
  const hue = settings.get('seed');
  radios.forEach((r) => (r.checked = r.value === scheme));
  if (document.activeElement !== seed) seed.value = hue;
  seedOut.textContent = `${hue}°`;
  $('#clHueBig').textContent = `${hue}°`;
  $('#clSchemeBig').textContent = NAMES[scheme] || scheme;
}

radios.forEach((r) => r.addEventListener('change', () => r.checked && settings.set('scheme', r.value)));

let frame = 0;
seed.addEventListener('input', () => {
  seedOut.textContent = `${seed.value}°`;
  cancelAnimationFrame(frame);
  frame = requestAnimationFrame(() => settings.set('seed', Number(seed.value)));
});

// read the values again once the scheme has finished changing (colours can ease between schemes)
let later = 0;
document.addEventListener('ombri:settings', () => {
  sync();
  requestAnimationFrame(read);
  clearTimeout(later);
  later = setTimeout(read, 450);
});

sync();
read();
