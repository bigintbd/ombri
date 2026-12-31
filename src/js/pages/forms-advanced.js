/**
 * Advanced inputs page. The tag field, searchable selects, steppers, range, rating, segments, password and
 * code fields, formatted fields, click-to-edit, transfer list and editor all switch on from their data
 * attributes in js/ombri.min.js; this file adds the date-range picker and the sample data for the linked
 * selects, keeps the signature's status line in step with its pad (components/signature.js) and adds the
 * cropper's size read-out, its own picture and saving (components/cropper.js).
 */
const { dateRange, dom, toast } = window.Ombri;

const TODAY = new Date(2026, 11, 20);
dateRange(dom.$('#faRange'), {
  from: new Date(2026, 11, 7),
  to: TODAY,
  today: TODAY,
  onChange: ({ label }) => toast(`Report period: ${label}`),
});

/* Linked selects: country, then region, then city */
const PLACES = {
  'United Kingdom': { England: ['Leeds', 'London', 'Manchester'], Scotland: ['Edinburgh', 'Glasgow'], Wales: ['Cardiff', 'Swansea'] },
  Netherlands: { 'North Holland': ['Amsterdam', 'Haarlem'], 'South Holland': ['Rotterdam', 'The Hague', 'Leiden'] },
  'United States': { 'New Jersey': ['Newark', 'Jersey City'], California: ['Los Angeles', 'San Francisco', 'San Diego'] },
  Australia: { 'New South Wales': ['Sydney', 'Newcastle'], Victoria: ['Melbourne', 'Geelong'] },
};

const country = dom.$('#csCountry');
const region = dom.$('#csRegion');
const city = dom.$('#csCity');
const out = dom.$('#csOut');

if (country && region && city) {
  const fill = (select, items, empty) => {
    select.replaceChildren(new Option(empty, ''), ...items.map((v) => new Option(v, v)));
    select.disabled = items.length === 0;
  };
  const say = () => {
    const parts = [city.value, region.value, country.value].filter(Boolean);
    out.textContent = `Ships to: ${parts.length ? parts.join(', ') : 'nowhere yet'}.`;
  };
  fill(country, Object.keys(PLACES), 'Choose a country');
  country.disabled = false;
  country.addEventListener('change', () => {
    const regions = country.value ? Object.keys(PLACES[country.value]) : [];
    fill(region, regions, country.value ? 'Choose a region' : 'Choose a country first');
    fill(city, [], 'Choose a region first');
    say();
  });
  region.addEventListener('change', () => {
    const cities = region.value ? PLACES[country.value][region.value] : [];
    fill(city, cities, region.value ? 'Choose a city' : 'Choose a region first');
    say();
  });
  city.addEventListener('change', say);
}

/* ---------- Signature: say whether there is one, and how it was given ---------- */
const sigState = dom.$('#sigState');
dom.$('[data-signature]').addEventListener('ombri:signature', (e) => {
  const { empty, typed } = e.detail;
  sigState.textContent = empty ? 'Not signed yet' : typed ? 'Signed by typing' : 'Signed';
  sigState.classList.toggle('text-positive', !empty);
});

/* ---------- Image cropper: the size read-out, a picture of the user's own, and saving the crop ---------- */
const cropBox = dom.$('#faCrop');
const cropSize = dom.$('#faCropSize');
cropBox.addEventListener('ombri:crop', (e) => {
  const { w, h } = e.detail;
  cropSize.textContent = `${w} × ${h} pixels from the original`;
});
let pickedUrl = '';
dom.$('#faCropFile').addEventListener('change', (e) => {
  const f = e.target.files[0];
  if (!f) return;
  if (!f.type.startsWith('image/')) {
    toast('That isn’t a picture');
    return;
  }
  if (pickedUrl) URL.revokeObjectURL(pickedUrl);
  pickedUrl = URL.createObjectURL(f);
  window.Ombri.crop(cropBox).setImage(pickedUrl);
  toast(`${f.name} is ready to crop`);
});
dom.$('#faCropSave').addEventListener('click', async () => {
  const blob = await window.Ombri.crop(cropBox).toBlob();
  if (!blob) return;
  const url = URL.createObjectURL(blob);
  const a = Object.assign(document.createElement('a'), { href: url, download: 'cropped.png' });
  document.body.append(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  toast('cropped.png saved');
});
