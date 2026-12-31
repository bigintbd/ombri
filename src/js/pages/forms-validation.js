/**
 * Validation page. Most checks come from data-validate and data-live in js/ombri.min.js; this file adds
 * the two examples that need a server: the live availability check and errors sent back after saving.
 * Both use sample answers in the browser; nothing is sent anywhere.
 */
const { dom, toast } = window.Ombri;
const { $ } = dom;

const TAKEN = ['northwind', 'ombri', 'admin', 'shop', 'store'];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------- Live availability check ---------- */
const slug = $('#lvSlug');
const said = $('#lvMsg');
if (slug && said) {
  let timer = 0;
  let asked = 0;
  const mark = (ok, text) => {
    slug.classList.toggle('is-valid', ok === true);
    slug.classList.toggle('is-invalid', ok === false);
    said.classList.toggle('is-ok', ok === true);
    said.classList.toggle('is-bad', ok === false);
    said.textContent = text;
  };
  slug.addEventListener('input', () => {
    clearTimeout(timer);
    slug.setCustomValidity('');
    const v = slug.value.trim().toLowerCase();
    if (!v) {
      mark(null, 'Try northwind (taken) or a name of your own.');
      return;
    }
    if (!slug.checkValidity()) {
      mark(false, 'Use 3 to 30 lower-case letters, numbers or dashes.');
      return;
    }
    mark(null, 'Checking…');
    const ticket = ++asked;
    timer = setTimeout(async () => {
      await wait(450);
      if (ticket !== asked) return;
      if (TAKEN.includes(v)) {
        slug.setCustomValidity('That address is taken');
        mark(false, `ombri.store/${v} is taken. Try ${v}-home or ${v}-shop.`);
      } else mark(true, `ombri.store/${v} is free.`);
    }, 350);
  });
}

/* ---------- Errors sent back by the server ---------- */
const form = $('#svForm');
if (form) {
  const box = $('#svSum');
  const btn = form.querySelector('[type="submit"]');
  const label = btn.textContent;
  const fields = [$('#svMail'), $('#svCoupon')];
  const clear = (f) => {
    f.setCustomValidity('');
    f.classList.remove('is-invalid');
  };
  fields.forEach((f) => f.addEventListener('input', () => clear(f)));

  // What the sample server says about each field
  const serverSays = (mail, coupon) => {
    const errs = [];
    if (mail.trim().toLowerCase() === 'alex@northwind.co')
      errs.push(['svMail', 'An account already uses this email. Sign in, or use another email.']);
    if (coupon.trim().toUpperCase() === 'SUMMER24') errs.push(['svCoupon', 'SUMMER24 ended on 31 August. Try WINTER25.']);
    return errs;
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    fields.forEach(clear);
    box.hidden = true;
    if (!form.checkValidity()) {
      form.classList.add('was-validated');
      form.querySelector(':invalid')?.focus();
      return;
    }
    form.classList.remove('was-validated');
    btn.disabled = true;
    btn.textContent = btn.dataset.busy || 'Saving…';
    await wait(700);
    btn.disabled = false;
    btn.textContent = label;

    const errs = serverSays(fields[0].value, fields[1].value);
    if (!errs.length) {
      toast('Saved. Nothing was sent from this sample page.');
      return;
    }
    const list = box.querySelector('ul');
    list.replaceChildren(
      ...errs.map(([id, msg]) => {
        const f = document.getElementById(id);
        f.setCustomValidity(msg);
        f.classList.add('is-invalid');
        document.getElementById(`${id}E`).textContent = msg;
        const li = document.createElement('li');
        const a = document.createElement('a');
        a.href = `#${id}`;
        a.textContent = `${form.querySelector(`label[for="${id}"]`).textContent}: ${msg}`;
        a.addEventListener('click', (ev) => {
          ev.preventDefault();
          f.focus();
        });
        li.append(a);
        return li;
      }),
    );
    box.hidden = false;
    box.focus();
  });
}
