/**
 * Checkout (Pages > Front pages > Checkout): the plan and billing period come from the address
 * (?plan=trade&cycle=yearly) or the choices in the summary; a promo code takes 10% off; VAT is added for UK
 * customers and for EU customers without a VAT number. The card number is grouped as it is typed, its brand is
 * named and it is checked with the Luhn sum; the expiry must be in the future. Sending the form checks every
 * field, moves to the first wrong one and, when all is well, shows the confirmation. Nothing is charged or sent.
 * Loads after js/ombri.min.js.
 *
 * Icons used here: i-arrow-left i-info i-lock i-shield-check i-rotate-ccw i-check i-tag i-x
 */
import { PLANS, plan as planOf, money0 } from '../apps/finance.js';
import { TODAY, param, when } from '../apps/shop.js';

const { dom, shapes } = window.Ombri;
const { $, $$, html, render, icon } = dom;

const CODES = { WELCOME10: 0.1 };
const EU = ['IE', 'NL', 'FR', 'DE', 'ES'];
const state = {
  plan: PLANS.some((p) => p.id === param('plan')) ? param('plan') : 'trade',
  cycle: param('cycle') === 'yearly' ? 'yearly' : 'monthly',
  code: '',
};
const trialEnd = new Date(TODAY.getFullYear(), TODAY.getMonth(), TODAY.getDate() + 14);

/* ---------- Summary ---------- */
render(
  $('#coPlans'),
  html`<legend class="visually-hidden">Plan</legend>
    ${PLANS.map(
      (p) =>
        html`<div class="co-plan" data-var-c="var(${p.color})">
          <input class="form-check-input" type="radio" name="coPlan" id="coPl-${p.id}" value="${p.id}" />
          <label for="coPl-${p.id}"
            ><span><b>${p.name}</b><small>${p.features[1]}</small></span
            ><span class="num co-plan-p" data-plan="${p.id}"></span
          ></label>
        </div>`,
    )}`,
);
function totals() {
  const p = planOf(state.plan);
  const months = state.cycle === 'yearly' ? 12 : 1;
  const base = (state.cycle === 'yearly' ? p.yearly : p.price) * months;
  const off = Math.round(base * (CODES[state.code] || 0));
  const country = $('#coCountry').value;
  const vatRate = country === 'GB' || (EU.includes(country) && !$('#coVat').value.trim()) ? 0.2 : 0;
  const vat = Math.round((base - off) * vatRate);
  return { p, base, off, vat, vatRate, total: base - off + vat, per: state.cycle === 'yearly' ? 'a year' : 'a month' };
}
function draw() {
  const t = totals();
  $(`#coPl-${state.plan}`).checked = true;
  $$('.co-plan-p').forEach((n) => {
    const p = planOf(n.dataset.plan);
    n.textContent = `${money0(state.cycle === 'yearly' ? p.yearly : p.price)}/mo`;
  });
  $$('.co-cycle [data-cycle]').forEach((b) => {
    b.classList.toggle('active', b.dataset.cycle === state.cycle);
    b.setAttribute('aria-pressed', String(b.dataset.cycle === state.cycle));
  });
  render(
    $('#coLines'),
    html`<div>
        <dt>${t.p.name}, billed ${state.cycle}</dt>
        <dd class="num">${money0(t.base)}</dd>
      </div>
      ${
        t.off
          ? html`<div class="co-off">
              <dt>${icon('tag')}${state.code}</dt>
              <dd class="num">−${money0(t.off)}</dd>
            </div>`
          : ''
      }
      <div>
        <dt>VAT${t.vatRate ? ' at 20%' : ''}</dt>
        <dd class="num">${t.vatRate ? money0(t.vat) : 'None'}</dd>
      </div>
      <div class="co-later">
        <dt>From ${when(trialEnd, true)}</dt>
        <dd class="num">${money0(t.total)} <small>${t.per}</small></dd>
      </div>
      <div class="co-today">
        <dt>Due today</dt>
        <dd class="num">$0</dd>
      </div>`,
  );
  const invoice = $('#coPayInv');
  invoice.disabled = state.plan === 'starter';
  if (invoice.disabled && invoice.checked) {
    $('#coPayCard').checked = true;
    payWay();
  }
}
$('#coPlans').addEventListener('change', (e) => {
  state.plan = e.target.value;
  draw();
});
$$('.co-cycle [data-cycle]').forEach((b) =>
  b.addEventListener('click', () => {
    state.cycle = b.dataset.cycle;
    draw();
  }),
);
['#coCountry', '#coVat'].forEach((s) => $(s).addEventListener('input', draw));

/* ---------- Promo code ---------- */
$('#coPromo').addEventListener('submit', (e) => {
  e.preventDefault();
  const input = $('#coCode');
  const code = input.value.trim().toUpperCase();
  const msg = $('#coCodeM');
  if (!code) {
    state.code = '';
    msg.textContent = '';
    input.classList.remove('is-invalid', 'is-valid');
  } else if (CODES[code]) {
    state.code = code;
    msg.textContent = `${code} takes ${CODES[code] * 100}% off.`;
    input.classList.remove('is-invalid');
    input.classList.add('is-valid');
  } else {
    state.code = '';
    msg.textContent = `${code} is not a code we know. Check the spelling.`;
    input.classList.remove('is-valid');
    input.classList.add('is-invalid');
  }
  msg.classList.toggle('is-bad', input.classList.contains('is-invalid'));
  draw();
});

/* ---------- Payment ---------- */
const cardFields = ['#coName', '#coNum', '#coExp', '#coCvc'];
function payWay() {
  const card = $('#coPayCard').checked;
  $('#coCard').hidden = !card;
  $('#coInv').hidden = card;
  cardFields.forEach((s) => {
    $(s).required = card;
  });
}
$$('input[name="coPay"]').forEach((r) => r.addEventListener('change', payWay));

const brandOf = (d) => (/^3[47]/.test(d) ? 'Amex' : /^4/.test(d) ? 'Visa' : /^(5[1-5]|2[2-7])/.test(d) ? 'Mastercard' : '');
const luhn = (d) =>
  [...d].reverse().reduce((s, c, i) => {
    let n = Number(c);
    if (i % 2) n = n * 2 > 9 ? n * 2 - 9 : n * 2;
    return s + n;
  }, 0) %
    10 ===
  0;
const num = $('#coNum');
num.addEventListener('input', () => {
  const d = num.value.replace(/\D/g, '').slice(0, 19);
  const amex = brandOf(d) === 'Amex';
  num.value = amex ? [d.slice(0, 4), d.slice(4, 10), d.slice(10, 15)].filter(Boolean).join(' ') : d.replace(/(\d{4})(?=\d)/g, '$1 ');
  $('#coBrand').textContent = brandOf(d);
  $('#coCvc').maxLength = amex ? 4 : 3;
});
const exp = $('#coExp');
exp.addEventListener('input', (e) => {
  const d = exp.value.replace(/\D/g, '').slice(0, 4);
  exp.value = d.length > 2 || (d.length === 2 && e.inputType !== 'deleteContentBackward') ? `${d.slice(0, 2)} / ${d.slice(2)}` : d;
});
$('#coCvc').addEventListener('input', (e) => {
  e.target.value = e.target.value.replace(/\D/g, '');
});

/* ---------- Checking and sending ---------- */
function own(input) {
  // checks the browser can't do by itself: the card's sum, the expiry date and the code's length
  let bad = '';
  if (input === num && num.required) {
    const d = num.value.replace(/\D/g, '');
    if (d.length < 13 || !luhn(d)) bad = 'Check the card number.';
  } else if (input === exp && exp.required) {
    const [mm, yy] = exp.value.split('/').map((s) => Number(s.trim()));
    const end = new Date(2000 + yy, mm, 1);
    if (!mm || mm > 12 || !yy || end <= TODAY) bad = 'Enter a date in the future, like 08 / 29.';
  } else if (input.id === 'coCvc' && input.required) {
    if (input.value.length !== input.maxLength) bad = 'Three digits, or four on Amex.';
  }
  input.setCustomValidity(bad);
}
const fields = () => $$('input, select', $('#coForm')).filter((f) => f.type !== 'radio');
function check(f) {
  own(f);
  const ok = f.checkValidity();
  f.classList.toggle('is-invalid', !ok);
  f.setAttribute('aria-invalid', String(!ok));
  return ok;
}
// a wrong field is checked again as it is typed in, so its message goes away before the person moves on (and
// the page does not shift under the pointer); a new mistake shows when the person leaves a field they filled in
fields().forEach((f) => {
  if (f.type === 'checkbox' || f.tagName === 'SELECT') {
    f.addEventListener('change', () => check(f));
    return;
  }
  f.addEventListener('input', () => {
    if (f.classList.contains('is-invalid')) check(f);
  });
  f.addEventListener('blur', () => {
    if (f.value) check(f);
  });
});
$('#coForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const bad = fields().filter((f) => !check(f));
  if (bad.length) {
    bad[0].focus();
    return;
  }
  const t = totals();
  $('#coBody').hidden = true;
  $('.co-h').hidden = true;
  const done = $('#coDone');
  done.hidden = false;
  $('#coDoneT').textContent =
    `Welcome to Northwind Trade, ${$('#coFirst').value.trim()}. We sent the details to ${$('#coMail').value.trim()}. Your trial of ${t.p.name} runs until ${when(trialEnd, true)}.`;
  render(
    $('#coDoneL'),
    html`<div>
        <dt>Business</dt>
        <dd>${$('#coCo').value.trim()}</dd>
      </div>
      <div>
        <dt>Plan</dt>
        <dd>${t.p.name}, billed ${state.cycle}</dd>
      </div>
      <div>
        <dt>Then</dt>
        <dd class="num">${money0(t.total)} ${t.per}</dd>
      </div>
      <div>
        <dt>Paying by</dt>
        <dd>
          ${$('#coPayCard').checked ? `${$('#coBrand').textContent || 'Card'} ending ${num.value.replace(/\D/g, '').slice(-4)}` : 'Monthly invoice'}
        </dd>
      </div>`,
  );
  shapes.apply(done);
  done.focus();
  window.scrollTo({ top: 0 });
});

payWay();
draw();
