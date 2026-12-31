<div align="center">

# Ombri

**A free, open-source admin dashboard template on Bootstrap 5.3.**<br>
108 pages, 5 dashboards, 33 working app pages, 5 colour schemes with light and dark, 6 languages with right to left,<br>
and not a line of inline CSS or JavaScript.

[![MIT licence](https://img.shields.io/badge/licence-MIT-0b7a53)](LICENSE)
[![Version 1.0.0](https://img.shields.io/badge/version-1.0.0-0b7a53)](CHANGELOG.md)
[![Bootstrap 5.3](https://img.shields.io/badge/Bootstrap-5.3-0b7a53)](https://getbootstrap.com/docs/5.3/)
[![WCAG 2.2 AA](https://img.shields.io/badge/WCAG-2.2%20AA-0b7a53)](#standards)
[![W3C valid](https://img.shields.io/badge/W3C-valid-0b7a53)](#standards)
[![Strict CSP](https://img.shields.io/badge/CSP-strict-0b7a53)](SECURITY.md)

**[Live demo](https://preview.bigintbd.com/ombri/)** ·
**[Documentation](https://documentation.bigintbd.com/ombri/)** ·
**[Changelog](CHANGELOG.md)** ·
**[Report a problem](https://github.com/bigintbd/ombri/issues)**

<br>

<img src=".github/screenshots/ombri-hero.webp" alt="Ombri's E-commerce dashboard, half in the Slate scheme and half in Dark: a green revenue hero card with a round chart of orders by hour, a revenue chart and a channels ring" width="100%">

</div>

## Contents

- [Why Ombri](#why-ombri)
- [Screenshots](#screenshots)
- [What's inside](#whats-inside)
- [Colour schemes](#colour-schemes)
- [Languages and right to left](#languages-and-right-to-left)
- [Standards](#standards)
- [Quick start](#quick-start)
- [Download](#download)
- [Folders](#folders)
- [Documentation](#documentation)
- [How a page is put together](#how-a-page-is-put-together)
- [Rules the code follows](#rules-the-code-follows)
- [Customizing](#customizing)
- [JavaScript API](#javascript-api)
- [Browser support](#browser-support)
- [Checks](#checks)
- [Contributing](#contributing)
- [Licence and contact](#licence-and-contact)

## Why Ombri

- **Bootstrap underneath, not on the surface.** Every Bootstrap 5.3 class, data attribute and script works unchanged, so Bootstrap's own documentation still applies, but nothing looks like Bootstrap: each component is redrawn in Ombri's own shapes, spacing, colour and motion.
- **One seed colour themes everything.** Pick a hue and every accent, chart series, badge and hero card takes its tones from it, in five schemes, light and dark, with a live customizer that remembers the choice.
- **Real pages, not placeholders.** The apps share one sample store and team, so the same products, orders, customers and people show up everywhere, and every table sorts, every form checks what you type and every board drags.
- **Clean code you can keep.** No inline styles or scripts anywhere, shared code in shared files and each page's own code in that page's own file, colours only from tokens, and markup built with escaping helpers, never `innerHTML`.
- **Checked like a product.** W3C valid, a strict Content Security Policy on every page, WCAG 2.2 AA, and a sweep of every page at 30 device sizes, in every scheme, in Arabic and with large text.
- **Works offline.** Open `dist/index.html` straight from the disk: fonts, icons, pictures and sample data are all bundled, with no server, network or API key (in Safari, use a local server: see [Quick start](#quick-start)).

## Screenshots

Every picture is the first screen of a page in the template as built, taken by `npm run screenshots`.

### Dashboards

| | |
| :-: | :-: |
| <img src=".github/screenshots/dashboard-ecommerce.webp" alt="E-commerce dashboard in the Slate scheme"> | <img src=".github/screenshots/dashboard-analytics.webp" alt="Analytics dashboard in the White scheme"> |
| **E-commerce** · Slate | **Analytics** · White |
| <img src=".github/screenshots/dashboard-crm.webp" alt="CRM dashboard with the sales pipeline in the Warm scheme"> | <img src=".github/screenshots/dashboard-finance.webp" alt="Finance dashboard in the Crimson scheme"> |
| **CRM** · Warm | **Finance** · Crimson |
| <img src=".github/screenshots/dashboard-projects.webp" alt="Projects dashboard in the Dark scheme"> | <img src=".github/screenshots/customizer.webp" alt="The customizer open over the E-commerce dashboard, with scheme, sidebar shade and seed colour choices"> |
| **Projects** · Dark | **The customizer** |

### Apps

| | |
| :-: | :-: |
| <img src=".github/screenshots/app-products.webp" alt="Products list with filters, pictures and stock"> | <img src=".github/screenshots/app-kanban.webp" alt="Kanban board with cards in four columns, in the Dark scheme"> |
| **Products** | **Kanban** · Dark |
| <img src=".github/screenshots/app-email.webp" alt="Email app with folders, the inbox and an open conversation"> | <img src=".github/screenshots/app-calendar.webp" alt="Calendar in month view with events"> |
| **Email** · White | **Calendar** |
| <img src=".github/screenshots/app-chat.webp" alt="Chat with channels, a conversation and a details panel, in the Warm scheme"> | <img src=".github/screenshots/app-file-manager.webp" alt="File manager with a folder tree and files in a grid, in the Dark scheme"> |
| **Chat** · Warm | **File manager** · Dark |

### Sign-in, UI and docs

| | |
| :-: | :-: |
| <img src=".github/screenshots/auth-sign-in.webp" alt="Sign-in page with a form beside an illustrated showcase"> | <img src=".github/screenshots/auth-sign-in-card.webp" alt="Sign-in page as a centred card, in the Dark scheme"> |
| **Sign in**, with a showcase | **Sign in**, as a centred card · Dark |
| <img src=".github/screenshots/ui-charts.webp" alt="Charts page with line, bar and round charts"> | <img src=".github/screenshots/ui-tables.webp" alt="Advance Table page with search, filters and selectable rows"> |
| **Charts** | **Advance Table** · White |
| <img src=".github/screenshots/ui-colours.webp" alt="Colours page with every colour token and its contrast grade, in the Dark scheme"> | <img src=".github/screenshots/ui-widgets.webp" alt="Widgets page with figure cards and sparklines, in the Crimson scheme"> |
| **Colours** · Dark | **Widgets** · Crimson |
| <img src=".github/screenshots/rtl-arabic.webp" alt="E-commerce dashboard in Arabic, laid out right to left"> | <img src=".github/screenshots/docs.webp" alt="The documentation site's introduction page"> |
| **Arabic**, right to left | **Documentation** |

### On a phone

<p align="center"><img src=".github/screenshots/phones.webp" alt="Three phone screens: the E-commerce dashboard, the orders page in Dark, and the dashboard in Arabic" width="720"></p>

## What's inside

| Group | Pages | What you get |
| --- | :-: | --- |
| Dashboards | 5 | E-commerce, Analytics, CRM, Projects and Finance, on one shared sidebar |
| Apps | 33 | A store (products, orders, customers, categories, cart), invoices, subscriptions, projects and tasks, CRM, support tickets, email, chat, calendar, kanban, file manager, users, and roles as a grid or a permissions tree |
| Pages | 20 | Profile, settings, pricing, help centre, terms and privacy, activity feed, search, notifications, timeline, gallery, welcome steps, a starter page and eight layout demos |
| UI | 24 | Typography, colours, a components overview and ten component pages, five form pages, two table pages, charts, maps, 62 widgets and an icon browser |
| Sign-in | 16 | Sign in, create an account, verify email, sign up in steps, forgot and reset password, two-step code, lock screen and signed out, each with a showcase or as a centred card |
| Front pages | 3 | A SaaS landing page, a checkout and a public help centre |
| Errors and status | 7 | 400, 401, 403, 404, 500, maintenance and coming soon |
| **Total** | **108** | Plus 27 documentation pages and 8 HTML email templates |

Built in, with no third-party plugin to add:

- **A data table** (`Ombri.table`): search, filters, sorting by one or many columns, editing in place, grouping, totals, column resizing and reordering, pinned columns, drag to reorder rows, CSV export, saved views, server paging, tree rows and virtual scrolling for long lists.
- **A chart set** (`Ombri.viz`): line, area, bar, stacked, mixed and two-axis charts, donut, pie, radial bars, gauge, radar, scatter and bubble, heatmap, calendar, treemap, funnel, candlestick, box plot, range, polar area, Gantt, sparklines, a world map and a map with pins and routes. Charts follow the scheme and seed colour, link to one another and save as PNG, SVG or CSV.
- **Form parts**: Ombri's own date, time, month and week pickers, a date-range picker, a colour picker, tag fields, searchable selects, steppers, formatted fields, file drop, an image cropper, a text editor, password strength, one-time codes, autosave and three wizard styles.
- **Shell parts**: a sidebar with one branch open at a time, a hover flyout and an icon rail; a command palette (Ctrl K); notifications, messages, language and account menus; a guided tour; and eight layouts (vertical, horizontal, detached, rail, hover, boxed, sticky top bar, right to left).
- **Media parts**: a video player with Ombri's controls and keys, a slider that shows several cards at once, carousels and a picture placeholder that shimmers while a picture loads.
- **Drawings and icons**: illustrated people for avatars, product drawings, scenes for empty states and error pages, and [Lucide](https://lucide.dev) icons, with only the ones the pages use in the sprite (314) and all of Lucide on demand.

Every app page runs on shared sample data, so nothing needs a server. The sample forms check what you type and then go to the next page; they send nothing anywhere. The [Every page](https://documentation.bigintbd.com/ombri/every-page.html) list in the documentation has a line on each page.

<details>
<summary><b>Every page, by group</b></summary>

**Dashboards:** E-commerce (`index.html`), Analytics (`analytics.html`), CRM (`crm.html`), Projects (`dashboard-projects.html`) and Finance (`dashboard-finance.html`: cash and runway, a forecast range, spending as a polar area, weekly cash as candlesticks, days to get paid as box plots, profit and loss, a finance calendar and recurring revenue moves).

**Apps:**

- **E-commerce:** products as a table, a grid or rows, with filters, editing in place and bulk actions (`products.html`); a product with its variants, stock, reviews and sales (`product.html`); adding or changing a product (`product-edit.html`); orders as a table or a board (`orders.html`); an order with refunds, fulfilment and its timeline (`order.html`); creating an order (`order-edit.html`); customers (`customers.html`), a customer (`customer.html`) and adding or changing one (`customer-edit.html`); categories as a tree with a side panel to add or edit one (`categories.html`); and a shopping cart with live totals, save for later, a discount code and delivery choices (`cart.html`).
- **Invoices:** the list with balances, ageing and payments (`invoices.html`), an invoice ready to print (`invoice.html`) and an editor with a live preview (`invoice-edit.html`).
- **Subscriptions** (`subscriptions.html`): recurring revenue figures, plans with their subscribers, every subscription with status chips and filters, a plan change form that shows the price difference, pause, resume and cancel with Undo, and renewals in the next 30 days.
- **Projects:** every project as cards or a table (`projects.html`); a project with its burn-up chart, milestones, a task board, activity, team and budget (`project.html`); and every task grouped by due date, with quick add and a side sheet (`tasks.html`).
- **CRM:** contacts with a score and stage (`contacts.html`) and a contact with their history (`contact.html`); companies (`companies.html`); a sales pipeline that drags between stages, with weighted values and a forecast (`deals.html`); and leads that convert into a contact and a deal (`leads.html`).
- **Support:** a ticket inbox with saved views, priorities and a first-reply clock (`tickets.html`), and a ticket with its conversation, internal notes, saved replies and the customer's order (`ticket.html`).
- **Email** (`email.html`), **Chat** (`chat.html`), **Calendar** (`calendar.html`, with month, week, day and list views and `.ics` export), **Kanban** (`kanban.html`) and **File manager** (`file-manager.html`).
- **Users:** the team with roles, status, invites and an audit log (`users.html`), one person's page with their role, permissions changed for them alone, two-step sign-in, devices and activity (`user.html`), and roles with a permission grid and a tree of modules, pages and actions with ticks that fill or half-fill (`roles.html`).

**UI:**

- **Foundations:** typography, with a tester for the variable font (`ui-typography.html`), and colours, every token live with its value and contrast (`ui-colours.html`).
- **Components:** an overview (`components.html`) and ten pages: buttons (`ui-buttons.html`), badges and avatars (`ui-badges.html`), alerts and toasts (`ui-alerts.html`), cards (`ui-cards.html`), carousels and sliders (`ui-carousel.html`), tabs and navigation (`ui-navs.html`), modals and menus (`ui-overlays.html`), lists and accordions (`ui-lists.html`), progress and loading (`ui-progress.html`), and images and video (`ui-media.html`).
- **Forms:** elements (`forms-elements.html`), advanced inputs (`forms-advanced.html`), layouts (`forms-layouts.html`), validation (`forms-validation.html`) and wizards (`forms-wizard.html`).
- **Tables:** basic tables in many styles (`tables-basic.html`) and the Advance Table (`tables-data.html`).
- **Charts** (`charts.html`), **Maps** (`maps.html`), **Widgets** (`widgets.html`) and **Icons** (`icons.html`).

**Pages:** profile (`profile.html`), settings (`settings.html`), pricing (`pricing.html`), help centre (`faq.html`), terms and privacy (`legal.html`), activity feed (`activity.html`), search results (`search.html`), notifications (`notifications.html`), timeline (`timeline.html`), gallery (`gallery.html`), welcome steps (`onboarding.html`), a starter page to copy (`starter.html`) and eight layout demos (`layout-sidebar.html` to `layout-rtl.html`).

**Sign-in:** sign in (`auth-sign-in.html`), create an account (`auth-register.html`), verify your email (`auth-verify.html`), sign up in steps (`auth-register-steps.html`), forgot password (`auth-forgot.html`), reset password (`auth-reset.html`), two-step code (`auth-two-step.html`), lock screen (`auth-lock.html`) and signed out (`auth-signed-out.html`). Seven of them also come as a centred card without the showcase (`auth-sign-in-card.html` and the rest).

**Front pages:** a SaaS landing page (`landing.html`), a checkout (`checkout.html`) and a public help centre (`help.html`).

**Errors and status:** `error-400.html`, `error-401.html`, `error-403.html`, `error-404.html`, `error-500.html`, `maintenance.html` and `coming-soon.html`.

</details>

## Colour schemes

| Scheme | Look |
| --- | --- |
| **Slate** (default) | A cool grey page with a dark sidebar |
| **White** | Ink and paper: near-black actions and links, a light sidebar, the seed colour kept for charts and data |
| **Warm** | Cream surfaces, warm borders, brown ink, a terracotta hero and a light sidebar |
| **Crimson** | A deep crimson sidebar, accent and hero on a rose-white page, with gold as the second accent |
| **Dark** | A dark page for low light |
| **Auto** | Follows the device: your light scheme by day and Dark at night |

The customizer also sets the seed colour, sidebar shade, layout, sidebar style, width, density, corner radius, text size, card style, figures and motion. Every choice is saved in the browser and applied before the first paint, so pages never flash.

## Languages and right to left

The shell comes in **English, Spanish, French, German, Arabic and Bangla**, from the Language menu in the top bar; Arabic turns the whole layout right to left, and pointing icons turn round with it. Words live in `src/i18n/<code>.json`; markup names them with `data-i18n` and `data-i18n-attr`, scripts with `Ombri.i18n.t()`. `data-content-lang="en"` on `<main>` keeps the demo pages' English text reading left to right in an Arabic page; take it off once your content is in Arabic or Hebrew. See [Languages and right to left](https://documentation.bigintbd.com/ombri/languages.html).

## Standards

- **W3C valid:** every page and docs page passes the W3C HTML checker (Nu) with no errors or warnings, and html-validate.
- **Strict Content Security Policy:** no inline styles, `<style>` blocks or inline scripts anywhere, so every page runs under the policy in [`SECURITY.md`](SECURITY.md) with nothing blocked.
- **Accessible:** WCAG 2.2 AA with axe-core in all five schemes on a desktop and a phone, text contrast checked in every scheme, a skip link, full keyboard use, 24px touch targets and reduced motion. See [Accessibility](https://documentation.bigintbd.com/ombri/accessibility.html) for what was checked and what is left to check.
- **Responsive:** checked at 30 device sizes from a 320px phone to a 3440px ultrawide, portrait and landscape, plus 200% browser zoom.
- **Steady:** the worst layout shift on any page is 0.04, and the font is cut to the sizes and weights Ombri uses (97 KB).

## Quick start

The built template is in `dist/`. Open `dist/index.html` in a browser: it works straight from the file system, with no server and no network.

Safari won't load the font file for a page opened from the disk (a `file://` address), so it shows a fallback font there. To see the template as built in Safari, serve the folder and open the address it prints:

```sh
npx serve dist
```

To change the source and build again, you need Node 20 or newer:

```sh
npm install          # the build and check tools
npm run build        # writes dist/
npm run lint         # ESLint, Stylelint, the class check and html-validate
npm test             # build, then every lint and the formatting check
```

To start a new screen, copy `src/html/pages/starter.html`, add its item to `src/html/menu.json` and build. [How a page is put together](#how-a-page-is-put-together) has the details.

## Download

- **The release ZIP** has the full source, the built template in `dist/`, this README with its screenshots, the changelog and the licence. Unzip it and open `dist/index.html`, or run the commands above to build from the source.
- **GitHub:** the repository will be at [github.com/bigintbd/ombri](https://github.com/bigintbd/ombri), with each version's files under Releases.
- **npm and CDN:** an npm package is planned but not published yet, so `npm install @biginteger/ombri` and the jsDelivr and unpkg addresses don't work yet. `package.json` stays `private` until then.

`npm run release` writes the release files into `releases/`: `ombri-<version>.zip` (the built template with this README, the changelog and the licence), `ombri-<version>-site.zip` (the demo site alone, for a web server), `ombri-<version>-docs.zip` (the documentation site alone) and `ombri-<version>-source.zip` (the repository). [`RELEASING.md`](RELEASING.md) has the steps.

## Folders

```text
src/
  html/
    layout.html         the shell the dashboards share: sidebar, top bar, footer, customizer tab
    layout-blank.html   the blank layout for sign-in and error pages: no sidebar or top bar
    partials/*.html     shared blocks pulled into pages: logo, theme button, sign-in showcase, error links…
    menu.json           the sidebar menu, defined once
    pages/*.html        page content, each with a JSON front-matter comment
    layout-docs.html, docs-menu.json, docs/*.html   the documentation site (built to dist/docs/)
  scss/
    abstracts/          Sass config, breakpoints and mixins (no CSS output)
    tokens/             CSS custom properties: base tokens, the five schemes, the sidebar shades
    base/               fonts, element defaults, settings-driven rules, motion
    layout/             app frame, sidebar, top bar, footer, print, glass navigation, blank layout, sign-in pages
    skin/               Bootstrap's components in Ombri's look: buttons, forms, tables, navs, overlays…
    components/         cards, KPIs, charts, tables, status chips, dropdowns, customizer, toast…
    pages/*.scss        styles only one page uses, built to css/pages/<page>.min.css
    vendor/bootstrap.scss   all of Bootstrap 5.3, built from its own Sass
    ombri.scss          entry for the shared stylesheet
  js/
    ombri-settings.js   classic script for <head>: applies saved settings before the first paint
    ombri.js            entry for the shared script
    core/               DOM helpers, toast, shapes, charts, the fades on boxes that scroll sideways
    components/         command palette, customizer, Bootstrap's scripts, data table, date picker, form helpers…
    layout/             sidebar, top bar, shell
    apps/*.js           sample data and helpers several app pages share (store, team, invoices, printing, packing slips,
                        attachment previews), bundled into each page that imports them
    pages/*.js          scripts only one page uses, built to js/pages/<page>.min.js
  fonts/                Roboto Flex and Geist Mono (latin subsets) with their licences
  img/                  the favicon (the Ombri mark as SVG, a 32px PNG and a home screen icon) and sample pictures
tools/build.mjs         the build (tools/docs.mjs turns the docs' example and code markers into HTML)
tools/*.mjs             checks: classes.mjs (a class in one file only), responsive.mjs, visual.mjs (screenshots),
                        browsers.mjs (Chromium, Firefox, WebKit); lib/harness.mjs is what the checks share;
                        screenshots.mjs takes this README's pictures; release.mjs writes the release ZIPs
tools/checks/*.cjs      the page checks, one file per area
dist/                   the built template: pages, css/, js/, fonts/, img/, media/, emails/, docs/, types/, llms.txt
.github/screenshots/    the pictures in this README
.github/workflows/      the checks GitHub runs on every push and pull request
```

## Documentation

The documentation is at **[documentation.bigintbd.com/ombri](https://documentation.bigintbd.com/ombri/)**, and a copy comes with the template in `dist/docs/` for reading offline. It covers installing and building, how a page is put together, every page in the template, the apps and dashboards, the sign-in and public pages, customizing, colours, every component with a live example and its code to copy, form helpers, tables, charts, the JavaScript API, accessibility, moving from AdminLTE, upgrading and the changelog.

The docs come from `src/html/docs/*.html` in the same way the template's pages do, with their own layout (`src/html/layout-docs.html`), menu (`src/html/docs-menu.json`), stylesheet (`src/scss/docs.scss`) and script (`src/js/docs.js`). A docs page can mark live examples, whose markup is shown and then printed as highlighted code with a Copy button, and code blocks that print a named region of a docs script, so the code on the page is the code that runs:

```html
<!-- @example {"title": "Status dots", "wide": true} -->
<span class="badge-dot dot-positive">Online</span>
<!-- /@example -->

<!-- @code {"lang": "js", "from": "docs/tables.js", "region": "basic"} -->
<!-- /@code -->
```

A region is marked in the script with `// #region basic` and `// #endregion basic`. `<!-- @changelog -->` prints `CHANGELOG.md`. The build adds the page list's previous and next links, the "On this page" list from each `h2`, and `css/docs/<page>.min.css` and `js/docs/<page>.min.js` when those sources exist (`tools/docs.mjs`).

### Email templates

Eight HTML emails in Ombri's look (welcome, verify email, password reset, team invite, order confirmation, shipping update, invoice and weekly report) are built into `dist/emails/` from `src/emails/`, with styles inlined for mail apps. See [Email templates](https://documentation.bigintbd.com/ombri/emails.html).

### Other libraries and AI tools

`css/ombri-vendors.min.css` styles DataTables, Tom Select, FullCalendar, Leaflet and Quill to match, so you can keep them while you move to Ombri. `AGENTS.md`, `skills/ombri/SKILL.md` and `dist/llms.txt` tell AI coding tools how to build pages the Ombri way, and `dist/types/ombri.d.ts` types `window.Ombri`.

## How a page is put together

Each file in `src/html/pages/` starts with a front-matter comment:

```html
<!--page {"file": "crm.html", "title": "CRM dashboard · Ombri", "description": "…", "current": "dash-crm",
          "crumbs": [["Northwind", "index.html"], ["Dashboards", "index.html"], ["CRM", ""]]} -->
```

The build drops the page into `layout.html`, writes the sidebar from `menu.json` with the page's own item marked as current, and adds `css/pages/<page>.min.css` and `js/pages/<page>.min.js` when those sources exist. A menu item without an `href` becomes a marked placeholder ("coming in a later release"); this release has none left.

To add a page: create `src/html/pages/<name>.html`, add its item to `menu.json`, and add `src/scss/pages/<name>.scss` or `src/js/pages/<name>.js` only if the page needs its own styles or script.

`"layout": "blank"` in the front matter puts the page in `layout-blank.html` instead: no sidebar, top bar or command palette, but the same stylesheet, settings and customizer. A page or layout pulls in a shared block with `<!-- @include name {"key": "value"} -->`: the build inserts `src/html/partials/name.html` with each `{{key}}` replaced by its value, so the sign-in showcase is written once and each page gives it its own headline.

## Rules the code follows

- No inline styles, `<style>` blocks or inline scripts. Values a script computes, such as a bar's width, are set as CSS custom properties with `style.setProperty`, and the stylesheet reads them.
- Shared styles and scripts live in the shared files; anything one page uses lives in that page's own file.
- Scripts build markup with the `html` and `svg` tagged templates in `core/dom.js`, which escape every value. That file holds the template's only `innerHTML`.
- Colours come from tokens. Hex values appear only in the token files (including `skin/_theme.scss`, which maps Bootstrap's variables to them) and in three Sass constants (white, black, grey).
- `!important` appears in two rules only: reduced motion, which must override every component's animation, and the brief `data-switching` pause that stops every colour transition while a customizer setting changes, so switches apply in one frame.

## Customizing

### Settings

`ombri-settings.js` stores the customizer's choices in local storage under `ombri.settings` and writes them as `data-*` attributes on `<html>`: `data-scheme`, `data-shade`, `data-layout`, `data-sb` (sidebar), `data-nav`, `data-width`, `data-header`, `data-density`, `data-radius`, `data-text`, `data-cards`, `data-figures`, `data-motion`, plus `dir` and the seed hue in `--h`. Style against those attributes to make a component follow a setting.

### Layouts

`layout` is `vertical` (the sidebar, the default), `horizontal` (the sidebar's groups as a menu bar under the top bar, built by `src/js/layout/topnav.js` from the sidebar's own markup) or `detached` (sidebar and top bar as floating panels). The sidebar (`full`, `rail`, `hover`), width (`fluid`, `boxed`), top bar (`static`, `sticky`) and direction settings combine with each. Below 992px every layout uses the same drawer. Styles are in `src/scss/layout/_layouts.scss`; Pages > Layouts has a page for each of the eight looks.

A page can keep some settings whatever the user saved: `"fixed": {"layout": "horizontal"}` in its front matter. The build writes it on `<html>` as `data-fixed`, the settings script applies it over the saved choices without saving it, `Ombri.settings.fixed` holds it, and the customizer says the page keeps its own value.

### Colour

Change the default seed hue (`seed`) or any default in the schema at the top of `src/js/ombri-settings.js`. Scheme colours are in `src/scss/tokens/_schemes.scss`; the dark sidebar shades are in `_shades.scss`.

The schemes are Slate (the default: cool grey page, dark sidebar), White (ink and paper: near-black actions and links, light sidebar, the seed colour kept for charts and data), Warm (cream surfaces, warm borders, brown ink, a terracotta hero, light sidebar), Crimson (a deep crimson sidebar, accent and hero on a rose-white page, with gold as the second accent; dark mode keeps its accents when it is the light scheme) and Dark.

Colour roles, in `src/scss/tokens/_root.scss`: `--pri` (the seed, for actions and the current place), `--spark` with `--spark-c` and `--on-spark-c` (a second accent, the seed's opposite hue, for highlights such as the sidebar's New tag and a chart's current value), `--hero` (the main hero card), `--hero-ink` and `--hero-alt` (the other two hero colours; add `.hero-ink` or `.hero-alt` to a `.card.hero`), and `--ch-1` to `--ch-6` for chart series. Each one sets `--shadow-c`, the colour every shadow is mixed from, so Warm casts brown shadows; in Sass, write a shadow colour as `shadow(0.2)` (from `abstracts/_functions.scss`) rather than `rgba(0, 0, 0, 0.2)`.

### Bootstrap

All of Bootstrap 5.3 is compiled from its own Sass in `src/scss/vendor/bootstrap.scss` into `css/bootstrap.min.css`: grid, reboot, type, every component, the helpers and the full utility API. Its `xl` breakpoint is 1280px so Bootstrap and Ombri switch layouts at the same width.

The pages link `css/bootstrap-slim.min.css` instead: the same file with only the rules whose classes the pages and scripts use (18 KB compressed against 32 KB). The build makes it from whatever the pages hold, so a page you add is covered once you build again. Building pages another way, or adding Bootstrap markup that no page uses yet? Link `css/bootstrap.min.css` in `src/html/layout.html` and `layout-blank.html` and everything in Bootstrap is there.

Bootstrap's scripts are split the same way. Dropdowns, collapse, tooltips and popovers are in `js/ombri.min.js`, because the shell uses them on every page. Modals, offcanvas, tabs, toasts, dismissible alerts, toggle buttons, carousels and scrollspy are in `js/ombri-bs.min.js`, which the build adds (after `js/ombri.min.js`) to the pages whose markup or script uses them. Both fill the same `window.bootstrap`.

Normal Bootstrap 5 markup works unchanged: the class names, data attributes and scripts are Bootstrap's own. What changes is the look. `src/scss/skin/` (part of `css/ombri.min.css`, loaded after Bootstrap) sets Bootstrap's CSS variables from Ombri's tokens and restyles each component in Ombri's shapes, spacing and motion:

| Area | Ombri's take |
| --- | --- |
| Buttons | pills (square-cornered with the sharp radius setting) with a pressable depth: a light edge along the top, a darker edge along the bottom and a soft shadow in the button's own colour, which drops away as the button sinks 1px on press. Tonal secondary, outline as an inner ring, plus `.btn-soft-primary`, `-success`, `-info`, `-warning`, `-danger` and `aria-busy` |
| Forms | 40px fields with an inner ring, a focus halo in the seed colour, custom checks, radios, switch and select marks drawn per scheme, floating labels, validation as coloured rings without icons |
| Tables | a rounded header band, hairline rows, mono figures with `.num`, tonal row colours, a fade at the edge with more columns when a table scrolls sideways |
| Navs | tabs and underline navs with a sliding bar, pills as a segmented control |
| Accordion | separate rounded tiles with a turning chevron |
| Lists | list groups, breadcrumbs with chevrons, square pagination with mono numbers |
| Status | tonal badges and alerts without borders, thin progress bars, spinners with a track, placeholders |
| Overlays | round close button, modals and offcanvas with Ombri's radius, blur and spring, ink tooltips, popovers, toasts |
| Cards, dropdowns, carousel | Bootstrap's card parts inside Ombri's cards, dropdown headers and dividers, pill indicators and round controls |

Each colour variant also answers to Ombri's own name for its role: `accent` (primary), `neutral` (secondary), `positive` (success), `note` (info), `caution` (warning), `critical` (danger) and `ink` (dark). So `.btn-positive` is `.btn-success`, `.alert-caution` is `.alert-warning`, and the same goes for `.btn-outline-*`, `.btn-soft-*`, `.text-bg-*`, `.link-*`, `.alert-solid-*`, `.alert-line-*`, `.badge-outline-*`, `.badge-soft-*`, `.dot-*`, `.card-tint-*`, `.card-solid-*`, `.card-top-*`, `.list-group-item-*` and `.table-*`, and for the colour helpers `.bg-*` (a progress bar too), `.text-*` and `.text-*-emphasis`. Every page uses the role names; Bootstrap's names keep working. The pairs are set in `src/scss/abstracts/_roles.scss`.

Colour utilities (`.text-primary`, `.bg-success`, `.border-danger` and the rest) are rebuilt to read Bootstrap's colour variables directly, because Ombri's colours are `oklch()` values with no fixed RGB triplet; the opacity utilities still work. Every colour follows the seed, the scheme and dark mode.

`src/html/pages/components.html` (UI > Components in the menu) shows every component in Ombri's look.

The dashboards use Bootstrap's grid: each card sits in a `col-*` inside a `.row.bento`.

## JavaScript API

Every page exposes `window.Ombri`. `viz`, `table` and `stats` come from a second, smaller script, `js/ombri-data.min.js`, which the build adds (after `js/ombri.min.js`) only to the pages whose script uses them; load it the same way in a page of your own that needs them.

| Name | What it does |
| --- | --- |
| `settings` | `get`, `set`, `reset`, `toggleScheme`, `export`, `import`, `subscribe` |
| `customizer` | `open()`, `close()` |
| `command` | `open(query)`, `close()`, `register(items)` to add commands to the palette (`null` on blank-layout pages) |
| `toast(message, { undo, ms })` | a short status message, with an optional Undo |
| `charts` | `area`, `bars`, `ring`, `wave`, `countUp`, `tabs` (the hero and first-row charts) |
| `viz` | the chart set: `xy` (line, area, bar, stacked, mixed, two axes), `hbar`, `donut` (and pie), `radialBars`, `gauge`, `radar`, `bloom` (one petal per hour, day or month), `scatter` (and bubble), `heatmap`, `calendar`, `treemap`, `funnel`, `worldmap`, `pinmap` (pins and routes that zoom and pan), `candle`, `boxplot`, `range`, `polarArea`, `gantt`, `spark`, `inline` |
| `table(host, opts)` | data table: search, filter, sorting, row selection, row actions, paging, sticky header, empty state; options `pageSizes` (rows-per-page menu), `columnsMenu` (show or hide columns), `csv` (Export to CSV), `bulk` with `onBulk` (actions on the selected rows), `expand(row)` (a detail row under each row), `density` (compact, normal and roomy rows), `columnFilters` (a filter under each heading; a column's `filter` is `'text'` or `'select'`), editing in place (a column's `edit` is `'text'`, `'number'` or `'select'`, with `validate(value, row)`; `onEdit(row, key, value, before)` gets each change) and `groupBy` with `groupLabel` and `groupOrder` (rows in folding groups), `resizable` (drag a column's edge, or focus it and use the arrow keys; double-click fits the column), `reorder` (drag a heading, or Alt with an arrow), `multiSort` (Shift-click a second heading), `rowDrag` with `onRowMove(rows)` (drag rows into order by a grip, or its up and down arrows), `infinite` with `batch`, `total` and `fetch(from, count)` (more rows as the list scrolls), `pin` (keep the first columns and the actions in view), and a column's `total` (`'sum'`, `'avg'`, `'count'` or a function, with `totalFormat`) for a totals row. The handle it returns has `setRows`, `edit(rowKey, columnKey)` and the rest |
| `stats(host, items)` | stat cards: figure, change and sparkline |
| `dateRange(host, opts)` | date-range picker with quick ranges and a two-month calendar |
| `states` | `loading(el, ms)` shimmer and `empty(el, opts)` empty state |
| `data` | seeded sample-data helpers: `rng`, `series`, `pick`, `days`, `label` |
| `dom` | `$`, `$$`, `html`, `svg`, `raw`, `render`, `icon`, `fmt`, `initials`, `tone`, `esc` |
| `enhance(scope)` | switches on the field helpers (fields, tags, searchable selects, tooltips, shapes) inside markup a page adds later |
| `shapes` | the shape masks behind avatars, icons and the logo |
| `scenes` | `scene(name)` draws a scene for a moment with nothing else to show (`map`, `lock`, `plug`, `toolbox`, `sprout`, `box`, `search`); any element with `data-scene="name"` gets its drawing, on load and when a script adds it. The error, maintenance and coming-soon pages and the empty states use them |
| `faces` | `face(seed)` draws an illustrated person; `apply(scope)` turns avatars (`.av` holding one to three capital letters) into faces, which happens on its own for the page and for avatars added later. Add `.av-initials` to keep the letters |
| `initTips(scope)` | starts Bootstrap tooltips and popovers (`data-bs-toggle`) inside `scope`, and a short tooltip on any element with `data-tip="…"`; runs on load for the whole page |

### Form and page helpers

These work on any page through data attributes, with no script of your own:

| Attribute | What it does |
| --- | --- |
| `form[data-validate]` | checks the form with the browser's own rules on submit and shows Bootstrap's messages; a valid sample form then follows `data-next` (go to a page), `data-done` (swap in a done panel) or `data-done-toast` (show a toast), with `data-busy` as the button's label meanwhile |
| `data-pw-toggle="id"` | a button that shows or hides the password in field `id` |
| `data-pw-meter="id"` | rates the password in field `id` from 0 to 4 and says how to make it stronger |
| `data-match="id"` | the field must equal field `id` (a new password typed twice) |
| `data-otp` | a one-time code split over one box per digit: typing moves on, Backspace moves back, paste fills every box, a full code submits |
| `data-resend="30"` | a "send again" button that then waits that many seconds |
| `data-history-back`, `data-reload`, `data-copy="id"` | go back (or to the dashboard), reload, copy an element's text (`data-copy-say` sets the toast's words) |
| `form[data-live]` | marks each field valid or invalid as soon as you leave it, not only on submit |
| `form[data-summary="id"]` | on a failed submit fills the summary box `id` with a link to each field that needs fixing, and moves focus there |
| `data-count` | a character counter (the `.count` element named in `aria-describedby`); turns amber near `maxlength` and red over it |
| `data-range-out="id"` | shows a slider's value in output `id`, with `data-unit`, `data-prefix` or `data-labels="Low\|Mid\|High"`, and fills the track up to the thumb |
| `data-dual-range` | two thumbs on one track for a from and to value (`data-gap` keeps them apart); outputs `[data-low]` and `[data-high]` |
| `data-stepper` | a number field with minus and plus buttons that stop at `min` and `max` |
| `data-dropzone="listId"` | a drop area for files that lists each one with its size and a Remove button (`data-max-mb` caps the size) |
| `data-tags` | a tag input: Enter or comma adds, Backspace removes the last, with `data-max`, `data-suggest` and `data-required`; the tags go in a hidden field |
| `data-combo` | a searchable select (ARIA combobox): type to filter, arrow keys to move, Enter to pick, Escape to close; the pick goes in a hidden field |
| `form[data-wizard]` | steps with Back and Next that check each step before moving on, a progress bar, a review step (`data-review="name"`) and a done panel; the step bar comes in four looks (`.wz-v` down the side, `.wz-t` tabs, `.wz-dot` with icons, the default numbers) and `data-wz-fill="count"` fills the bar by step count |
| `data-autosize` | a text area that grows with its text (`data-max-rows` caps it) |
| `data-avatar="imgId"` | a file field that previews the chosen picture in `img#imgId` (`data-avatar-clear` puts the old one back; `data-max-mb` caps the size) |
| `data-color-sync="textId"` | keeps a colour picker and its hex text field in step; `[data-color-pick]` buttons inside `[data-color-for]` are presets |
| `data-mask="card\|expiry\|cvc\|phone\|date\|time\|money\|digits"` | formats as you type and sets the matching `pattern` and keyboard; `card` names the brand in `data-mask-brand` |
| `data-check-all="name"` | ticks or clears every checkbox with that name and shows a dash when only some are ticked |
| `data-meter="72"` | sets the value of a ring meter (`.cring`) or any piece drawn from a percentage |
| `data-inline-edit` | a value shown as text with an Edit button that swaps in a field with Save and Cancel |
| `data-transfer` | two lists of checkboxes with buttons to move items across, a search box and counts; the picks go in a hidden field |
| `data-editor` | a small text editor: a toolbar (bold, italic, lists, heading, quote, link, undo), paste as plain text, a word count and a hidden field. It uses the browser's `execCommand`, which every current browser runs but no longer develops; swap in a full editor for heavy use |
| `data-sortable` | a list whose items drag into order, by a `[data-sort-grip]` button or by the item itself; the grip's up and down arrows move the item too. Lists that share a name (`data-sortable="pack"`) pass items between them, with Alt and the left or right arrow from the keyboard. Each move is announced and fires `ombri:sort` with `{ item, from, to, index }` |
| `data-tree` | a tree view (ARIA tree) from nested `ul`s of `role="treeitem"` rows: arrow keys move, open and shut, with Home and End. `data-tree="check"` adds a tick box to each row; ticking a folder ticks what is in it, and a dash shows when only some are. Fires `ombri:tree` |
| `data-card="collapse\|refresh\|full\|remove"` | card header buttons that fold the card's `.card-fold`, show its loading shimmer, open it over the whole page (Escape closes) or take it away with Undo in the toast. Fires `ombri:card` |
| `data-context-menu="menuId"` | a right-click menu for the `[data-context-item]` elements inside, opened at the pointer or with Shift+F10 and the menu key; the menu (`.dropdown-menu.ctx-menu`, `role="menu"`) keeps to the window, takes the arrow keys and names the item in `.ctx-for`. A pick fires `ombri:context` with `{ action, item }` |
| `data-repeater` | groups of fields that repeat ("Add another"): a `<template>` whose ids, labels and names hold `__n__`, numbered again after every add, move and removal, with `data-repeater-min`, `data-repeater-max` and up, down and remove buttons. Fires `ombri:repeater` |
| `data-signature` | a signature pad for a mouse, pen or finger (a pen's pressure shapes the line), with Undo, Clear and Type instead (the typed name in a handwriting style); the drawing goes in a hidden field as a PNG. Fires `ombri:signature` |
| `data-lightbox="set"` | a link to a large picture, or a button holding one, that opens in a picture viewer stepping through every item of the same set: arrows, arrow keys, a swipe, thumbnails, zoom (double click, + and −) and drag while zoomed. `data-caption` names it; fires `ombri:lightbox` |
| `data-tabs-closable` | Bootstrap tabs that close (a `.tab-x` button after each tab, or Delete on the tab, with Undo) and open (`data-tab-add`, from a `<template data-tab-template>` with `{n}` as the number, named by `data-tab-name`); the last tab stays |
| `data-tour="name"` | a guided tour: parts with `data-tour-step`, `data-tour-title` and `data-tour-text`, started by a `data-tour-start="name"` button or `Ombri.tour(name)`; each step lights its part and puts a card beside it with Back, Next and End tour |
| `data-cropper` | an image cropper over the picture in its `.crop-stage`: drag or the arrow keys move the frame, its corners or Alt with the arrows change its size; `data-crop-ratio` (`1`, `4:3`, `free`, and buttons inside that set it), `data-crop-out` (a canvas that shows the crop; `data-crop-size` gives its long side). Fires `ombri:crop`; `Ombri.crop(el)` gives `area()`, `toBlob()` and `setImage(src)` |
| `data-autosave="name"` | keeps the form's draft in the browser as it is filled in and offers it back on the next visit, with Discard draft; `data-autosave-status` shows "Draft saved at 10:42", `data-autosave-note` holds the note, `data-autosave-skip` leaves a field out, `data-autosave-days` (7) drops old drafts; passwords, files and card fields are never kept; cleared on send or reset. `Ombri.autosave(form, { key })` does it from a script |
| `.chip-x` | a chip with a remove button; removing says so and moves focus to the next chip |
| `data-more-label` | on a Show more button, the label it shows while its section is open |

Bootstrap's own classes are on `window.bootstrap` (`Modal`, `Offcanvas`, `Toast`, `Tooltip`, `Popover`, `Collapse`, `Tab`, `Dropdown`, `Carousel`, `Alert`, `Button`, `ScrollSpy`), as in Bootstrap's bundle, so its documented JavaScript works as written.

### UI kit classes

Beyond Bootstrap's own classes (each restyled), `_ui-kit.scss` adds: `badge-outline-*`, `badge-dot` with `dot-*` and `is-live`, `count-pin` in `has-count`; avatars `av-xs` to `av-xxl`, `is-round`, `is-square`, `av-wrap` with `av-on`, `av-away`, `av-busy`, `av-off`, and stacks (`avs`, `av-more`); chips `chip-x` and `chip-pick`; alerts `alert-solid-*`, `alert-bar` (a coloured edge), `alert-line-*`, `alert-i` (with an icon) and `alert-acts`; `callout` (`-warning`, `-danger`); cards `card-media`, `card-over`, `card-h`, `card-tint-*`, `card-solid-*`, `card-top-*`; `tabs-v`, `nav-seg`; breadcrumbs `bc-slash`, `bc-dot`, `bc-arrow`, `bc-box`; `ol.steps` with `is-done` and `is-now`; `progress-xs`, `-sm`, `-lg`, `prog-row`; ring meters `cring` (`cring-sm`, `cring-lg`, `is-ok`, `is-warn`, `is-err`); the `dots` loader; and `dl.dlist`, a list of labels and values. `badge-soft-*` is a tinted badge, the same as Bootstrap's `bg-*-subtle` with `text-*-emphasis`. Product pictures are Ombri's own drawings, from `drawing(product)` in `src/js/apps/art.js` (24 of them, coloured by the product's swatch). `.modal-preview` shows a dialog in place in a page. Tables add `t-head-ink`, `t-head-pri`, `t-head-plain`, `t-lg`, `t-pick`, `t-wrap`, `t-nested`, `t-scroll` with `t-sticky-head`, and `t-stack` (rows become cards on phones, labelled by `data-label`).

Every settings change also fires an `ombri:settings` event on `document`.

Charts take colours as token names (`'--ch-1'` to `'--ch-6'`, `'--good'`, `'--warn'`, `'--bad'`), so they follow the scheme, the seed colour and dark mode with no redraw. The six chart colours are the seed hue and five more at 60-degree steps, all at one lightness, so no series stands out by weight; use them for categories and keep `--good`, `--warn` and `--bad` for meaning. Each chart redraws itself when its box changes size. A chart box is a `div` with the class `vbox` (`vbox-xs`, `vbox-sm`, `vbox-lg` for other heights; `fill` to take the card's spare height). For example:

```js
const { viz } = window.Ombri;
viz.xy(document.querySelector('#sales'), {
  label: 'Sales and conversion',
  labels: ['Jan', 'Feb', 'Mar'],
  series: [
    { name: 'Sales', values: [42, 48, 45], type: 'bar', color: '--ch-1' },
    { name: 'Conversion', values: [3.1, 3.4, 3.2], type: 'line', color: '--ch-2', axis: 'right' },
  ],
  rightFormat: { pct: true, decimals: 1 },
});
```

The world map's land comes from Natural Earth's 1:110m land polygons (public domain).

## Drawings

Products (`src/js/apps/art.js`), people (`src/js/core/faces.js`) and scenes (`src/js/core/scenes.js`) are drawn the same way: flat shapes with no outlines, one darker shade under each colour, small solid ink details, and a role class on every shape instead of a colour. `src/scss/components/_pic.scss` colours the roles, and the main colour is `--pic`, which the box sets (a product colour, an avatar's tone, the seed or a status colour), so a drawing follows the seed and the scheme.

## Motion

Moving between pages, the sidebar and the top bar stay still while the page crossfades and rises a little (the browser's view transitions, where it has them). A tab panel rises in as it opens, the bloom grows petal by petal round the clock, and lists that a script redraws (a search, a filter, a sort, the next page) bring their items in one after another: add `.v-list` to a list of your own for the same. The Motion setting in the customizer, or the system's reduced-motion setting, turns all of it off. Styles are in `src/scss/base/_motion.scss`.

## Icons

Icons are [Lucide](https://lucide.dev) (ISC licence). The build keeps only the icons the pages use and writes them to `js/icons.min.js`, which adds a hidden SVG sprite at the start of `<body>`. Use one with `<svg class="ico" aria-hidden="true"><use href="#i-name"/></svg>`, or `Ombri.dom.icon('name')` in a script. Any Lucide name works: the build adds it the first time a page names it, and reports any name Lucide doesn't have.

Set `--ico-sw` on an element to change the line weight of the icons inside it (Ombri uses 1.75). The Icons page browses the sprite and, from `js/icons-library.min.js` (every Lucide icon, loaded only when its "All of Lucide" tab opens), the rest of Lucide.

## Printing

`printSheets(papers)` in `src/js/apps/print.js` prints one or more papers, each on its own page, and keeps the rest of the page off paper. The invoice list prints the selected invoices, the orders list and the order page print packing slips, and Settings prints plan receipts.

## Fonts

Roboto Flex (text) and Geist Mono (figures), both under the SIL Open Font License 1.1, are bundled as latin subsets. `tools/fonts.md` explains how to add other scripts.

## Browser support

Built for the browsers listed under `browserslist` in `package.json`: the last two Chrome, Edge and Firefox versions, Firefox ESR, and Safari 16.4 or later on Mac, iPhone and iPad. The build reads that list and adds the `-webkit-` forms Safari still needs (the glass blur, areas you can't select). Every script and style feature has been checked against that list.

| Browser | Status |
| --- | --- |
| Chrome, Edge (Chromium) | tested: every check in this README runs in Chromium |
| Firefox | checked against Firefox's feature support; `npm run test:browsers` runs the cross-browser check in it |
| Safari (Mac) | checked against Safari's feature support; `npm run test:browsers` runs the cross-browser check in WebKit, Safari's engine |
| Safari (iPhone, iPad) | made for it (full-height panels follow the moving toolbar, text fields at 16px so the page doesn't zoom in); confirm on a real device |

What differs by design:
- On a touch screen, tooltips don't open for a tap (a mouse and the keyboard still show them), and select fields open Ombri's own list under the field, with rows tall enough for a finger, in place of the phone's picker.
- The liquid-glass lens on the glass navigation style draws only in Chromium browsers; Firefox and Safari show the plain frosted glass.
- Moving between pages crossfades in Chrome, Edge and Safari 18.2 or later; Firefox opens the next page without the fade.
- Scrollbars keep the system look in Safari on iPhone and iPad.

## Checks

Every change runs through the same checks before it ships. `npm run check` runs the build, the linters, the class and HTML checks and the screenshot check together.

### Screenshot check

`npm run test:visual` takes screenshots of each page in Slate and Dark at a desktop and a phone size, with a fixed clock and no motion, and compares them with the saved ones in `tests/visual/`; any page that differs by more than 0.3% of its pixels is reported with a picture of the difference. `npm run test:visual:update` saves new ones after a change you meant. The saved set for this version is in `tests/visual/baseline/`. `npm run check` runs the build, the linters, the class and HTML checks and the screenshot check together. `npm run lint:classes` reports a class defined in two Sass files, which is how one page's class can change another's look.

### Responsive check

`npm run test:responsive` opens every page at 30 device sizes (phones and tablets in both orientations, laptops up to a 3440px ultrawide) plus 200% browser zoom, in all five schemes, with RTL and large text at a subset of sizes. At each one it checks for sideways scrolling, anything past the screen edge, cut-off text, controls hidden under other elements, touch targets under 24px (WCAG 2.2), text under 11px and charts leaving their cards. It also flags a short figure split over two lines. It opens the sidebar (drawer, icon rail and flyouts), the command palette, the top bar menus and the customizer, and checks that each fits on screen (blank-layout pages have only the customizer to open). It covers every page; `--pages=a.html,b.html` limits it to some of them. The report and a contact sheet of screenshots go to `reports/responsive/`; `npm run test:responsive:quick` runs a few sizes only. It needs Playwright's Chromium (`npx playwright install chromium`); add `--browser=firefox` or `--browser=webkit` once those are installed.

### Page checks

`npm run test:pages` clicks through the built pages the way a person would and checks what happens, one file per area in `tools/checks/`: the sidebar (one branch open at a time, and the rail checked frame by frame in every layout and in right to left: the page's edge meets the sidebar's, the icons hold still, no words in a narrow sidebar), tables (sorting, filters, cells, server paging, saved views, tree rows, virtual scrolling, export), forms, the auth pages, the app pages, the file manager, live charts, the layouts, the skip link, the docs, accessibility rules (axe-core) in all five schemes on a desktop and a phone, text contrast in every scheme, every page under a strict Content Security Policy (the one in `SECURITY.md`), every menu, popover, tooltip, picker, dialog and drawer opening on top of the page in every layout, and every field's panel opening under its field and easing in from there, the chosen option in the middle of a select list, the sidebar keeping its scroll position from page to page, menus as wide as their rows and a spinner while rows load, and narrow phones: every page at 340 and 320px wide with no label broken onto two lines, no search hint longer than its field and no sideways scroll, the fades on tables and chip rows that scroll, the toolbar icons, the board columns and the team cards on a phone. `--only=sidebar,tables` runs some of them, `--browser=firefox` (or `webkit`) runs them in another engine, and `OMBRI_PAGES=all` widens the accessibility and contrast checks to every page. The report goes to `reports/checks-<browser>.md`. `npm run test:engines` runs the cross-browser check below and then the page checks in Firefox and WebKit.

On GitHub, `.github/workflows/checks.yml` runs the build, the linters, the cross-browser check and the page checks in Chromium, Firefox and WebKit on every push to main and every pull request, and keeps the reports with each run.

### Cross-browser check

`npm run test:browsers` runs the same checks in Chromium, Firefox and WebKit (Safari's engine). Install the engines once with `npx playwright install chromium firefox webkit`; one that is missing is skipped, with the command that installs it. It opens every page and docs page on a desktop screen and a touch phone (no script or console error, no sideways scroll, fonts loaded), switches the five schemes, and works the parts that lean on newer browser features: sidebar groups, menus, dialogs, the customizer, data table sorting and virtual scrolling, form checks, the combobox, the picture viewer, the tour, drag and drop, the file manager, the calendar, the top menu, the glass blur and the image cropper. On the phone it opens the drawer and checks that no text field is under 16px. The report goes to `reports/browsers.md`; `--browsers=firefox,webkit` picks engines and `--pages=a.html,b.html` limits the page sweep. `npm run test:visual -- --browser=webkit` (or `firefox`) takes the screenshot check in that engine, with its own saved set in `tests/visual-webkit/`.

WebKit in Playwright is Safari's engine, not Safari: it catches layout, script and style differences, but Safari's toolbars, the iPhone keyboard, touch gestures and focus zoom show only on a real device.

## Contributing

Fixes, pages, translations and docs are welcome. [`CONTRIBUTING.md`](CONTRIBUTING.md) says how to set up, the rules the code follows and the checks to run before a pull request; bugs and ideas have their own forms on GitHub. See [`CODE_OF_CONDUCT.md`](CODE_OF_CONDUCT.md) for how we work together.

**Security:** please report a security problem by email, as [`SECURITY.md`](SECURITY.md) says, not in a public issue.

## Licence and contact

Ombri is free for personal and commercial use under the [MIT licence](LICENSE), © 2026 [Big Integer](https://bigintbd.com).

- **Live demo:** [preview.bigintbd.com/ombri](https://preview.bigintbd.com/ombri/)
- **Documentation:** [documentation.bigintbd.com/ombri](https://documentation.bigintbd.com/ombri/)
- **Problems and ideas:** [GitHub issues](https://github.com/bigintbd/ombri/issues)
- **Email:** [info@bigintbd.com](mailto:info@bigintbd.com)

Fonts: Roboto Flex and Geist Mono, SIL Open Font License 1.1. Icons: [Lucide](https://lucide.dev), ISC licence. World map land: Natural Earth (public domain).
