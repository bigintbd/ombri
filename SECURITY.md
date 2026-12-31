# Security

## Reporting a problem

If you find a security problem in Ombri, please write to **info@bigintbd.com** instead of opening a public issue, so
it can be fixed before it is widely known. Include:

- the version (the footer of any page, or `package.json`), and the page or file
- what an attacker could do, and the steps or a small page that shows it
- the browser, if it matters

You'll get a reply once the report has been read. When a fix is released, the changelog credits you if you'd like it
to.

## What is covered

Ombri is a front-end template: HTML, CSS and JavaScript that run in the browser. It has no server code and sends
nothing anywhere; its sample pages use made-up data. Reports are welcome for:

- script injection through any component that shows text it is given (tables, toasts, the command palette, charts,
  the editor, file names), for example text that ends up as markup
- anything in the template that loads or runs code from outside the page
- the build tools in `tools/` doing something unsafe with the files they read

Not covered: how your own application stores data, signs people in or checks permissions. The sign-in, two-step and
reset pages are layouts for your server to back; they check nothing themselves.

## Running under a strict Content Security Policy

Ombri has no inline scripts, no inline styles, no `style` attributes, no `onclick`-style handlers and no `eval`, so a
site built from it can send a strict policy. This is the one Ombri is tested with (`tools/checks/csp.cjs` opens every
page and docs page under it and fails on anything it blocks):

```text
Content-Security-Policy: default-src 'self'; script-src 'self'; style-src 'self'; img-src 'self' data: blob:;
  font-src 'self'; connect-src 'self'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'
```

Send it as one line. What each part is for:

- `script-src 'self'` and `style-src 'self'`: only Ombri's own files run and style the page; injected markup can't.
- `img-src data: blob:`: the icons and the field indicators are small SVG pictures written into the CSS, and a chart
  saved as PNG or SVG is made in the browser as a blob before it downloads.
- `connect-src 'self'`: the language files load from the site itself. Add your API's address here.
- `frame-ancestors 'none'`: no other site can show your pages in a frame. Use `'self'` if you frame them yourself.

With nginx: `add_header Content-Security-Policy "default-src 'self'; script-src 'self'; ..." always;`. With
Apache: `Header always set Content-Security-Policy "default-src 'self'; script-src 'self'; ..."`.

The eight email templates in `dist/emails/` are the one exception: email apps only read inline styles, so they carry
them. They are files you send, not pages your site serves.

## Supported versions

Fixes go into the latest release. Before 1.0, update to the newest version to get them.
