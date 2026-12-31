// Auth and error pages: behaviour checks. NODE_PATH=/tmp/ombri-tools/node_modules BASE=' + BASE + ' node authtest.js
const { launch, BASE } = require('./lib.cjs');
let pass = 0,
  fail = 0;
const errs = [];
const ok = (c, m) => {
  if (c) pass++;
  else {
    fail++;
    console.log('FAIL', m);
  }
};
// leaving a page during its view transition makes the browser report the transition it dropped; not an error
const VT = /Transition was aborted/;
const CARDS = ['sign-in', 'register', 'forgot', 'reset', 'two-step', 'verify', 'signed-out'].map((n) => `auth-${n}-card.html`);

(async () => {
  const b = await launch();
  for (const scheme of ['slate', 'dark']) {
    const ctx = await b.newContext({ viewport: { width: 1280, height: 860 }, permissions: ['clipboard-read', 'clipboard-write'] });
    await ctx.addInitScript((s) => {
      if (!sessionStorage.x) {
        localStorage.setItem('ombri.settings', JSON.stringify({ version: 1, settings: { scheme: s } }));
        sessionStorage.x = 1;
      }
    }, scheme);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => VT.test(e.message) || errs.push(scheme + ' ' + p.url() + ': ' + e.message));
    p.on('console', (m) => {
      if (m.type() === 'error' && !VT.test(m.text())) errs.push(scheme + ' ' + p.url() + ': ' + m.text());
    });
    const go = async (f) => {
      await p.goto(BASE + f);
      await p.waitForTimeout(500);
    };
    const q = (f, a) => p.evaluate(f, a);
    const T = (m) => `${scheme} ${m}`;

    // sidebar links now open the pages
    await go('index.html');
    const links = await q(() =>
      [
        'auth-sign-in.html',
        'auth-register.html',
        'auth-forgot.html',
        'auth-reset.html',
        'auth-two-step.html',
        'auth-lock.html',
        'error-404.html',
        'error-403.html',
        'error-500.html',
        'maintenance.html',
        'coming-soon.html',
      ].map((h) => {
        const a = document.querySelector(`.side a[href="${h}"]`);
        return !!a && !a.hasAttribute('data-soon');
      }),
    );
    ok(links.every(Boolean), T('sidebar links all 11 pages, none marked coming soon ' + links));
    // every sign-in page in both designs sits in the sidebar, the two designs as Cover and Centred under it
    const pairs = await q(
      (cards) =>
        cards.map((c) => {
          const card = document.querySelector(`.side a[href="${c}"]`);
          const cover = document.querySelector(`.side a[href="${c.replace('-card', '')}"]`);
          const parent = card?.closest('.sub')?.closest('.ni');
          return !!card && !!cover && parent === cover.closest('.sub').closest('.ni') && parent.closest('.sub') !== null;
        }),
      CARDS,
    );
    ok(pairs.every(Boolean), T('sidebar: each centred page sits beside its cover page under one item ' + pairs));
    // open Auth, then one page, and follow its Centred link
    await p.locator('.side .ni > button:has(.lbl[data-i18n="nav.pg-auth"])').click();
    await p.waitForTimeout(350);
    await p.locator('.side .ni > button:has(.lbl[data-i18n="nav.pg-forgot"])').click();
    await p.waitForTimeout(350);
    const kids = await q(() => [...document.querySelectorAll('.side .ni.open .ni.open .sub a')].map((a) => a.textContent.trim()).join('|'));
    ok(kids === 'Cover|Centred', T(`sidebar: a sign-in page opens to its two designs (${kids})`));
    await p.locator('.side a[href="auth-forgot-card.html"]').click();
    await p.waitForURL(/auth-forgot-card\.html/);
    ok(/auth-forgot-card\.html$/.test(p.url()), T('sidebar: Centred opens the centred page'));
    // the brand panel in dark mode is a deep shade, so the form leads; in light mode it is the full colour
    await go('auth-sign-in.html');
    const lum = await q(() => {
      const bg = getComputedStyle(document.querySelector('.auth-stage')).backgroundColor;
      const c = document.createElement('canvas').getContext('2d');
      c.fillStyle = bg;
      c.fillRect(0, 0, 1, 1);
      const [r, g, b] = c.getImageData(0, 0, 1, 1).data;
      return (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
    });
    ok(scheme === 'dark' ? lum < 0.2 : lum > 0.2, T(`sign-in panel: ${scheme === 'dark' ? 'deep' : 'full colour'} (${lum.toFixed(2)})`));

    // in Arabic, an English sentence with a button in it keeps its question mark before the button
    // ("No email after a minute? Send it again", not "minute ?Send it again")
    await q(() => {
      const s = JSON.parse(localStorage.getItem('ombri.settings'));
      Object.assign(s.settings, { lang: 'ar', dir: 'rtl' });
      localStorage.setItem('ombri.settings', JSON.stringify(s));
    });
    for (const f of ['auth-verify.html', 'auth-two-step-card.html']) {
      await go(f);
      const order = await q(() => {
        const para = [...document.querySelectorAll('.auth-alt')].find((e) => e.querySelector('button'));
        const text = [...para.childNodes].find((n) => n.nodeType === 3 && n.textContent.includes('?'));
        const r = document.createRange();
        const at = text.textContent.indexOf('?');
        r.setStart(text, at);
        r.setEnd(text, at + 1);
        const mark = r.getBoundingClientRect();
        const word = document.createRange();
        word.setStart(text, 0);
        word.setEnd(text, 1);
        return [word.getBoundingClientRect().left < mark.left, mark.right <= para.querySelector('button').getBoundingClientRect().left + 1];
      });
      ok(order.every(Boolean), T(`${f} in Arabic: sentence, question mark, then the button ${order}`));
    }
    await q(() => {
      const s = JSON.parse(localStorage.getItem('ombri.settings'));
      Object.assign(s.settings, { lang: 'en', dir: 'ltr' });
      localStorage.setItem('ombri.settings', JSON.stringify(s));
    });

    // sign in: empty password shows the message and focuses the field; valid goes to the dashboard
    await go('auth-sign-in.html');
    ok(
      await q(() => !document.querySelector('.side') && !document.querySelector('dialog.cmd') && !!document.querySelector('dialog.cz')),
      T('blank layout: no sidebar or command palette, customizer present'),
    );
    await p.fill('#password', '');
    await p.click('.auth-go');
    await p.waitForTimeout(150);
    ok(
      await q(
        () =>
          document.querySelector('.auth-form').classList.contains('was-validated') &&
          document.activeElement.id === 'password' &&
          getComputedStyle(document.getElementById('passwordErr')).display === 'block',
      ),
      T('sign in: empty password flagged, focused, message shown'),
    );
    await p.click('[data-pw-toggle="password"]');
    ok(
      await q(
        () =>
          document.getElementById('password').type === 'text' &&
          document.querySelector('[data-pw-toggle]').getAttribute('aria-pressed') === 'true' &&
          document.querySelector('[data-pw-toggle] use').getAttribute('href') === '#i-eye-off',
      ),
      T('password shows, toggle pressed'),
    );
    await p.click('[data-pw-toggle="password"]');
    ok(await q(() => document.getElementById('password').type === 'password'), T('password hides again'));
    await p.fill('#password', 'ombri-demo');
    await p.click('.auth-go');
    await p.waitForTimeout(100);
    ok(
      await q(
        () =>
          document.querySelector('.auth-go').getAttribute('aria-busy') === 'true' &&
          /Signing in/.test(document.querySelector('.auth-go').textContent),
      ),
      T('sign in: button busy'),
    );
    await p.waitForURL('**/index.html', { timeout: 4000 }).catch(() => {});
    ok(p.url().endsWith('index.html'), T('sign in: goes to the dashboard'));

    // theme button on the blank layout
    await go('error-404.html');
    const before = await q(() => document.documentElement.dataset.bsTheme);
    await p.click('.blank-bar [data-theme-toggle]');
    await p.waitForTimeout(150);
    ok(
      await q(
        (b0) =>
          document.documentElement.dataset.bsTheme !== b0 &&
          /Switch to (light|dark) mode/.test(document.querySelector('[data-theme-toggle]').getAttribute('aria-label')),
        before,
      ),
      T('theme button flips the scheme and relabels'),
    );
    await p.click('.blank-bar [data-theme-toggle]');
    await p.waitForTimeout(150);
    ok(await q((b0) => document.documentElement.dataset.bsTheme === b0, before), T('theme button flips back'));
    // customizer from the tab
    await p.click('.cz-tab');
    await p.waitForTimeout(400);
    ok(await q(() => document.querySelector('dialog.cz').open), T('customizer opens from the tab'));
    await p.keyboard.press('Escape');
    await p.waitForTimeout(300);
    // 404 search: empty is flagged, filled shows a toast
    await p.click('.err-search .btn');
    await p.waitForTimeout(100);
    ok(
      await q(() => document.querySelector('.err-search').classList.contains('was-validated') && document.activeElement.id === 'q'),
      T('404: empty search flagged'),
    );
    await p.fill('#q', 'orders');
    await p.click('.err-search .btn');
    await p.waitForTimeout(1000);
    ok(
      await q(
        () => /Search is a sample/.test(document.querySelector('.toast-o')?.textContent || '') && document.getElementById('q').value === '',
      ),
      T('404: search shows the toast and clears'),
    );
    await p.click('[data-history-back]');
    await p.waitForURL('**/index.html', { timeout: 4000 }).catch(() => {});
    ok(p.url().endsWith('index.html'), T('404: Go back with no history opens the dashboard'));

    // register: strength meter
    await go('auth-register.html');
    const lv = [];
    for (const v of ['', 'abc', 'abcdefgh', 'abcdefghij12', 'Abcdefgh12!x']) {
      await p.fill('#newPassword', v);
      lv.push(await q(() => document.querySelector('[data-pw-meter]').dataset.level));
    }
    ok(lv.join() === '0,1,2,3,4', T('strength levels 0..4: ' + lv.join()));
    ok(await q(() => document.querySelector('.pw-say').textContent === 'Strong password.'), T('strength says Strong'));
    await p.click('.auth-go');
    await p.waitForTimeout(150);
    ok(
      await q(() => document.activeElement.id === 'firstName' && getComputedStyle(document.getElementById('termsErr')).display === 'block'),
      T('register: first empty field focused, terms message shown'),
    );
    ok(
      await q(() => document.querySelector('form[data-next]')?.dataset.next === 'auth-verify.html'),
      T('register: a valid form goes on to verify your email'),
    );

    // reset: mismatch, then match shows the done panel
    await go('auth-reset.html');
    await p.fill('#newPassword', 'Abcdefgh12!x');
    await p.fill('#confirmPassword', 'Abcdefgh12!y');
    await p.click('.auth-go');
    await p.waitForTimeout(150);
    ok(
      await q(
        () =>
          document.activeElement.id === 'confirmPassword' &&
          getComputedStyle(document.getElementById('confirmPasswordErr')).display === 'block',
      ),
      T('reset: mismatch flagged'),
    );
    await p.fill('#confirmPassword', 'Abcdefgh12!x');
    await p.click('.auth-go');
    await p.waitForTimeout(1000);
    ok(
      await q(
        () =>
          !document.getElementById('resetDone').hidden &&
          document.querySelector('.auth-box:not(.auth-done)').hidden &&
          document.activeElement === document.querySelector('#resetDone h1'),
      ),
      T('reset: done panel shown with focus on its heading'),
    );

    // forgot: echo and send again
    await go('auth-forgot.html');
    await p.fill('#email', 'mia@northwind.example');
    await p.click('.auth-go');
    await p.waitForTimeout(1000);
    ok(
      await q(
        () =>
          !document.getElementById('forgotDone').hidden && document.querySelector('[data-echo]').textContent === 'mia@northwind.example',
      ),
      T('forgot: done panel echoes the email'),
    );
    await p.click('[data-resend]');
    await p.waitForTimeout(200);
    ok(
      await q(() => {
        const r = document.querySelector('[data-resend]');
        return r.getAttribute('aria-disabled') === 'true' && /Send again in 0:(30|29)/.test(r.textContent);
      }),
      T('forgot: send again waits with a countdown'),
    );
    await p.waitForTimeout(1100);
    ok(await q(() => /0:(28|29)/.test(document.querySelector('[data-resend]').textContent)), T('forgot: countdown ticks'));

    // verify: send again waits; the way back keeps the design it is in
    await go('auth-verify.html');
    await p.click('[data-resend]');
    await p.waitForTimeout(200);
    ok(await q(() => document.querySelector('[data-resend]').getAttribute('aria-disabled') === 'true'), T('verify: send again waits'));
    ok(await q(() => !!document.querySelector('.auth-back[href="auth-register.html"]')), T('verify: back to register in the split design'));
    await go('auth-verify-card.html');
    ok(
      await q(() => !!document.querySelector('.auth-back[href="auth-register-card.html"]')),
      T('verify card: back to register in the card design'),
    );

    // the card design: the form centred in its card, the same form as the split page
    await go('auth-sign-in-card.html');
    ok(
      await q(() => {
        const c = document.querySelector('.auth-card').getBoundingClientRect();
        const centre = Math.abs(c.left + c.width / 2 - innerWidth / 2) < 2;
        return centre && !document.querySelector('.auth-stage') && !!document.querySelector('.auth-card form#signinForm, .auth-card form');
      }),
      T('sign-in card: one centred card, no showcase'),
    );
    ok(
      await q(() => !!document.querySelector('a[href="auth-register-card.html"]')),
      T('sign-in card: create an account stays in the card design'),
    );

    // signed out: comes from the account menu, and signs in again
    await go('index.html');
    ok(
      await q(() => !!document.querySelector('.pop-me a[href="auth-signed-out.html"], a.pop-danger[href="auth-signed-out.html"]')),
      T('account menu: Sign out leads to the signed-out page'),
    );
    await go('auth-signed-out.html');
    ok(await q(() => !!document.querySelector('.auth-who[href="auth-sign-in.html"]')), T('signed out: sign in again as the same person'));

    // two-step: typing moves on, backspace moves back, paste fills and submits
    await go('auth-two-step.html');
    await p.click('.otp-i >> nth=0');
    await p.keyboard.type('12');
    ok(
      await q(() => {
        const b = [...document.querySelectorAll('.otp-i')];
        return b[0].value === '1' && b[1].value === '2' && document.activeElement === b[2];
      }),
      T('otp: typing moves to the next box'),
    );
    await p.keyboard.press('Backspace');
    ok(
      await q(() => {
        const b = [...document.querySelectorAll('.otp-i')];
        return b[1].value === '' && document.activeElement === b[1];
      }),
      T('otp: Backspace in an empty box clears the one before'),
    );
    await p.click('.auth-go');
    await p.waitForTimeout(150);
    ok(
      await q(() => getComputedStyle(document.querySelector('.otp .invalid-feedback')).display === 'block'),
      T('otp: incomplete code flagged'),
    );
    await p.click('.otp-i >> nth=0');
    await p.evaluate(() => {
      const dt = new DataTransfer();
      dt.setData('text', '48 21 59');
      document.activeElement.dispatchEvent(new ClipboardEvent('paste', { clipboardData: dt, bubbles: true, cancelable: true }));
    });
    await p.waitForTimeout(100);
    ok(await q(() => [...document.querySelectorAll('.otp-i')].map((b) => b.value).join('') === '482159'), T('otp: paste fills every box'));
    await p.waitForURL('**/index.html', { timeout: 4000 }).catch(() => {});
    ok(p.url().endsWith('index.html'), T('otp: a full code submits'));

    // lock: clock and unlock
    await go('auth-lock.html');
    ok(
      await q(
        () =>
          /\d{1,2}:\d{2}/.test(document.querySelector('[data-clock="time"]').textContent) &&
          document.querySelector('[data-clock="date"]').textContent.length > 6,
      ),
      T('lock: clock shows the time and date'),
    );
    await p.click('.auth-go');
    await p.waitForURL('**/index.html', { timeout: 4000 }).catch(() => {});
    ok(p.url().endsWith('index.html'), T('lock: unlock goes to the dashboard'));

    // 500: copy the reference
    await go('error-500.html');
    await p.click('[data-copy]');
    await p.waitForTimeout(300);
    ok(await q(() => /Copied ERR-500-7F3A/.test(document.querySelector('.toast-o')?.textContent || '')), T('500: reference copied'));
    ok((await p.evaluate(() => navigator.clipboard.readText())) === 'ERR-500-7F3A', T('500: clipboard holds the reference'));

    // coming soon: the countdown runs
    await go('coming-soon.html');
    const s1 = await q(() => document.querySelector('[data-cd="s"]').textContent);
    await p.waitForTimeout(1200);
    const s2 = await q(() => document.querySelector('[data-cd="s"]').textContent);
    const d = await q(() => Number(document.querySelector('[data-cd="d"]').textContent));
    ok(s1 !== s2 && d >= 11 && d <= 12, T(`countdown ticks (${s1}→${s2}, ${d} days)`));
    await p.fill('#notifyEmail', 'me@example.com');
    await p.click('.err-notify .btn');
    await p.waitForTimeout(1000);
    ok(await q(() => /on the list/.test(document.querySelector('.toast-o')?.textContent || '')), T('coming soon: notify shows the toast'));

    // every new page: one h1, main landmark, skip link to #main, no sideways scroll
    for (const f of [
      'auth-sign-in.html',
      'auth-register.html',
      'auth-forgot.html',
      'auth-reset.html',
      'auth-two-step.html',
      'auth-lock.html',
      'auth-verify.html',
      'auth-signed-out.html',
      ...CARDS,
      'error-404.html',
      'error-403.html',
      'error-500.html',
      'maintenance.html',
      'coming-soon.html',
    ]) {
      await go(f);
      ok(
        await q(
          () =>
            document.querySelectorAll('h1').length - document.querySelectorAll('[hidden] h1').length === 1 &&
            document.querySelector('main#main') &&
            document.querySelector('.skip[href="#main"]') &&
            document.scrollingElement.scrollWidth <= innerWidth,
        ),
        T(f + ': one h1, main, skip link, no sideways scroll'),
      );
      await p.keyboard.press('Tab');
      ok(
        await q(() => document.activeElement.classList.contains('skip') && document.activeElement.getBoundingClientRect().top >= 0),
        T(f + ': skip link is first and shows on focus'),
      );
    }
    await ctx.close();
  }
  console.log(`${pass} pass, ${fail} fail`);
  console.log(errs.length ? 'ERRORS ' + [...new Set(errs)].join(' | ') : 'no console errors');
  await b.close();
})();
