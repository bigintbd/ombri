# Changelog

## 1.0.0 (2026-12-31): the first stable release: twelve more pages, a video player and sliders, a faster sidebar, Arabic that reads right, linked charts, chart downloads, arranging dashboards, filled hearts, ready for contributors, fuller docs, Ombri's own pickers and menus everywhere, narrow phones and real-browser fixes

- **Twelve more pages, from a look at eight leading templates.** Sign-in pages now come in a second design, a centred card without the showcase, for all seven (`auth-*-card.html`); each form is one shared block (`partials/auth-box-*.html`), so both designs stay the same. New pages: **Verify your email** (sign-up now leads there, then on to the welcome steps) and **Signed out** (where Sign out in the account menu now goes), each in both designs with its own showcase; **Typography** (Ombri's heading scale, display headings, inline text, quotes, long-form `.prose`, figures and a tester for Roboto Flex's weight and width); **Colours** (every token live in the scheme and seed in use, its value and its text contrast, with the scheme and seed switchable on the page); **Images and video** (responsive pictures, Ombri's shapes, figures, fit, ratios, an overlay card, hover zoom and loading); **Carousel** (a hero with captions, a crossfade and a pause button, a gallery with thumbnails, a product slider and testimonials); **Shopping cart** (quantities that update every total, remove with undo, save for later, a free-delivery meter, a discount code and delivery choices); **Categories** (a tree of categories and subcategories with counts and a visibility switch, and a side panel to add or edit one with its web address and search listing); and **User details** (one person's profile, month and work, their role with permissions changed for them alone, two-step sign-in, devices, sign-ins and activity; the names on the Users page open it). 108 pages in all.
- **New shared parts.** A video player with Ombri's controls and keys (`data-player`, `components/player.js`); a slider that shows several cards at once, with arrows, dots and an optional pace with a pause button (`data-slider`, `components/slider.js`); a shimmer until a picture arrives (`.img-load`, `components/imgload.js`); long-form text (`.prose`); and Ombri's look for `.h1` to `.h6`, display headings, `.lead`, `kbd`, `mark`, `.blockquote` and `hr` (`skin/_type.scss`). Their words come in all six languages. The sample pictures and the sample video are drawn by Ombri (`tools/sample-media.py`), about 110 KB together, so the template ships nothing it doesn't own and the strict security policy still loads nothing from elsewhere.
- **Every sign-in page in the sidebar, in both designs.** Only Sign in showed its centred card in the sidebar; the other six could be reached only from links on other pages. Each sign-in page now appears once under Auth, with Cover and Centred under it (six languages). The sidebar takes a third level for this: the build opens every parent above the current page, the collapsed rail's flyout opens it in place, the top menu shows each page as one row with two small links, and the command palette lists them as "Sign in · Centred". `menu.json` items can name their translation key with `"i18n"`.
- **A permissions tree on the Roles page.** A Grid and Tree switch above the permissions: the tree shows one role at a time as modules, the pages in each and the actions on each page (view, create, edit, delete, export, approve). A module's or page's tick turns everything under it on or off, and shows half-ticked when only some of it is on; ticking an action ticks View, and clearing View clears the rest of that page. It has find, expand and collapse all, and arrow keys on the module buttons. The grid and the tree share one set of permissions: the grid's level follows the ticks, choosing a level sets the ticks, and a cell set page by page carries a dot that opens it in the tree. Discard and Save cover both.
- **A quieter sign-in panel in dark mode.** The brand panel beside the sign-in forms kept its full colour in dark mode and outshone the form. In dark mode it is now a deep shade of the same colour with a hairline edge, in every scheme, Crimson's wine included. The panel's list now says five colour schemes, and the sign-up showcase shows Crimson among the looks and five dashboards.
- **Fixes from a test in real Chrome, Edge, Firefox and Safari's engine.** The colour key on the Charts page's world map (and every heatmap key) was squeezed in Firefox and Safari until its figures stood one character a line, because every element in Ombri may shrink in a flex row (`min-width: 0`): the key and its figures now keep their width, and a card header moves its tools under the title when the row has no room. In Arabic, the English descriptions on the Projects and Kanban cards lost their "…" past the card's edge; each now takes its own direction (`dir="auto"`), so it reads left to right and shows where it is cut. Keyboard keys (`kbd`) never go under 11px. Every page has a favicon in the Ombri mark (`img/favicon.svg`, a 32px PNG and a home screen icon), so the browser no longer asks for a missing `favicon.ico`. The README and the install docs say to serve `dist/` (for example `npx serve dist`) to see it as built in Safari, which won't load the font file for a page opened from the disk.
- **Narrow phones, from a test on a Galaxy S23 Ultra.** A phone with a large text setting gives the page less than 360px, and nine things showed there. Button labels never break onto two lines (`.btn` keeps its label on one line, the row wraps whole buttons); a table's bar keeps row height, Columns and Export together at its end (`.dt-acts`), and in a narrow bar Columns and Export show as icons. Any box that scrolls sideways (a table, a row of chips or tabs) fades out at the edge with more behind it, in place of the shade, which cells with a background of their own covered (`core/scrollhint.js`, `base/_scrollhint.scss`); a picked chip scrolls clear of the fade, and a table whose first columns stay put snaps the next column to their edge on a phone. A tap no longer opens a tooltip that then stays (a mouse and the keyboard still show them). Long search hints are now short ("Search orders"), the card number fields show the whole example number, the FAQ search keeps its width for the words, and the product's web address drops the shop's domain on a phone. Selects, the table's status filter among them, open Ombri's list on phones and tablets too, with rows tall enough for a finger. The old price sits under the new one in a table. The orders and deals boards show one column per screen and stop at each column, and the team cards sit two to a row. A new check (`tools/checks/narrow.cjs`) looks at every page at 340 and 320px wide.
- **A page-by-page review, as a first-time buyer would see it, and eight fixes.** In dark mode every surface in a hero colour (the dashboard hero cards, the lock screen, the sign-in panel and the landing page's closing band) now takes the same deep shade as the sign-in panel, one rule in `components/_hero.scss` (`--hero-fill`). The sign-in pages share one panel colour per scheme; `is-alt` and `is-ink` stay as options. On phones the stat strips keep two columns with a smaller figure, so a list page's list starts on the first screen; data table cells keep to one line (a name no longer breaks into three) and any table that scrolls sideways shows a soft shade at the edge with more columns. In right-to-left pages, typed text lays out in its own direction, so an English sentence keeps its full stop at its end. The footer stays at the bottom of a short page. Zoomed in, the pin map draws land on a one-degree grid from Natural Earth's public-domain coasts (`tools/land-grid.mjs`) and can name its pins (`labels: true`); the Maps page opens on Europe. The eight layout pages each open with what to try and show content that proves the layout: a wide table, a task board, a long activity list or Arabic text. A new check (`tools/checks/review.cjs`) covers all eight.
- **Question marks in the right place in Arabic.** In a right-to-left page, an English sentence with a button or a badge in it sent its punctuation to the wrong side ("No email after a minute ?Send it again"). `core/bidi.js` now lays such a sentence out left to right (`.bidi-run`), which fixes 32 sentences across 21 pages, from the sign-in pages' resend links to badges in headings and keys in hints.
- **A README with pictures, and a home for the docs.** The README now opens with what Ombri is and why, 22 screenshots of the built template (five dashboards in five schemes, the apps, sign-in, charts, tables, colours, widgets, the customizer, Arabic, the docs and three phones), what's inside by group, the schemes, languages and standards, quick start, download and contact. `npm run screenshots` (`tools/screenshots.mjs`) retakes the pictures into `.github/screenshots/`, and the release ZIP carries them. Documentation links (the README, the footer's Docs link, the Maps page's buttons, the issue form and `llms.txt`) go to `https://documentation.bigintbd.com/ombri/`, named under `documentation` in `package.json`; `npm run release` also writes `ombri-<version>-docs.zip`, the docs pages at the top of a folder for that site, with links to the template's pages going to the live demo.
- **Small layout fixes found by the full-size sweep.** Lists of terms and descriptions (`dl`) in Arabic sat 40px off the edge, because Bootstrap clears only the left margin of `dd`; `base/_base.scss` now clears the margin at the start of the line. Subscripts and superscripts never go under 11px. The video player sizes its bar to its own width, not the screen's: in a narrow player the volume slider and speed button make way first, then mute and picture in picture.
- **Checked against the standards, page by page.** All 92 pages and 27 docs pages pass the W3C HTML checker with no errors or warnings, every page and docs page runs under a strict Content Security Policy with nothing blocked (new check `tools/checks/csp.cjs`; the policy and how to send it are in `SECURITY.md`), and every page passes WCAG 2.2 AA in all five schemes on a desktop and a phone. Every exported function now has its own comment.
- **No more page jumps.** The search, widgets and landing pages keep room for what their scripts draw, and the font is preloaded so text doesn't reflow when it arrives: the worst layout shift is now 0.04, down from 0.26.
- **A lighter font.** Roboto Flex is cut to the optical sizes, widths and weights Ombri uses: 175 KB to 97 KB, with no visible change. Text lighter than 400 (for example Bootstrap's `fw-light`) now shows at 400; `tools/fonts.md` has the steps to bring thin weights back.
- **Bigger tap targets.** Contact links on the ticket page are at least 24px tall.
- **The top bar has its own band.** In every scheme, light and dark, and every layout, the top bar sits on a full-width band in the card colour with a hairline under it, so it reads apart from the page; the search field is a soft well inside it. A sticky bar keeps the band, slightly see-through, and adds a soft shadow once the page scrolls. The detached layout keeps its floating panel and glass keeps its glass.
- **Every top-bar menu matches the notifications panel.** Language and account now use the same panel as messages and notifications, each as wide as its rows need (language 280px, account 312px, messages and notifications 380px): a header with its chip, rows with a shaped tile, a title and a line under it, and a footer. Each language shows its code on the tile, its own name and its name in the language in use; the account rows say what each one is for, with Sign out in the footer. All four stay 12px clear of a phone's edges and open above the page, its cards and charts, and the Customize tab in every layout (new check `tools/checks/overlays.cjs` opens every menu, popover, tooltip, picker, dialog and drawer on every page and confirms it is on top).
- **Panels open under their field, from their field.** The date, time and colour pickers and the suggestion lists flew in from a corner of the window: their entrance animation moved `transform`, which is where Popper places a panel. The entrance now fades in and moves only `translate`, so every menu and picker eases 4px into place under its control (up into place when it opens above). All field panels share one placement rule (`core/popup.js`): under the field, lined up with its start edge, over it only when there is no room below, never to a side. The searchable select opens over its field when there is no room under it too.
- **The chosen item sits in the middle of the list.** Selects in Firefox and Safari now open Ombri's list (`components/selectlist.js`) in place of the system's, which scrolled the chosen option to the top: under the field, the chosen option in the middle and ticked, groups named, with the system's keys. Chrome and Edge already did this with their own styled list. The searchable select showed only the picked choice when opened again; it now shows every choice with the picked one in the middle. Time lists centre the chosen time without moving the page.
- **The sidebar keeps its place.** Opening a page from low in the sidebar left the new page's sidebar scrolled back to the top. The sidebar's scroll position is now kept for the tab and put back before the page is drawn, so there is no jump; a page opened from its address brings its own item into sight.
- **Loading more rows shows a spinner.** A table with `infinite` shows Ombri's spinner and "Loading 25 more…" (six languages) where its Load more button was while a batch loads; a server table's first load and the autosave line use the same spinner (`Ombri.dom.spinner()`). The old loader icon never turned.
- **Menus are as wide as their rows.** The shared panel behind the top-bar menus also made a table's Columns and Export menus and a chart's Export menu 380px wide for three short rows. It now takes the width its rows need, from 220px to 380px; `.pop-wide` keeps 380px for lists of messages and notifications.
- **Advance Table.** The data table page is now called Advance Table in the sidebar, its title and heading, the components page and the docs, in all six languages.
- **Ombri's own date and time pickers.** Every date, time, date-and-time, month and week field opens Ombri's calendar or time list in place of the browser's, by mouse, keys and touch, in six languages and right to left; the fields keep their standard values (`Ombri.picker`).
- **Ombri's own colour picker and suggestion lists.** Colour fields open a shade square, hue strip, hex field and Ombri's colours (`Ombri.colorPicker`); fields with a datalist show Ombri's suggestion list.
- **No more browser-default looks.** Select lists open as Ombri menus in Chrome and Edge, validation messages replace the grey bubbles, titles show as Ombri tooltips, and number arrows and the search cross follow Ombri's look.
- **The sidebar opens and closes without stalling.** In 0.17 every chart and table redrew on every frame of the move, the whole page was laid out again each frame, and every setting change restyled every element on the page more than once, so a dashboard could freeze for most of a second. Now the page is laid out once at its new width and slides into place with a transform while the sidebar grows or shrinks over it, their edges meeting on every frame; charts and tables keep the size they were drawn at until the move settles and then redraw, a few each frame (`Ombri.dom.onResize`, `html.is-moving`); and the move takes 0.24s. Words still fade before the rail appears, icons hold still, and nothing overshoots. Measured with the processor slowed four times: two to four times as many frames during the move on the dashboards and the data table page.
- **Every setting change is lighter.** Settings write only the attributes that changed (writing `dir` or `lang` again restyled the whole page), the rail's rules no longer wrap their selectors in `:is()`, and the 0.6s colour transition on every element of the app is gone (scheme switches were already instant).
- **Arrows point the right way in Arabic.** One rule in `base/_base.scss` now turns every pointing icon round by name (arrows, chevrons, reply, forward, send, undo, redo, the panel toggle), in place of twelve rules in separate components that missed the pager, breadcrumbs, tree, expand buttons, the top bar's sidebar toggle and the calendar. It uses `scale`, so an icon's own rotation adds to it. `.flip-rtl` turns any other element round; trend arrows and a chart's earlier and later buttons keep their way.
- **English sample text reads right in Arabic.** The demo pages' text is English, and in a right-to-left page its full stops and question marks showed at the start of the line, phone numbers read backwards and dates read in the wrong order. `data-content-lang="en"` on the layouts' `<main>` (and `<body>` on blank pages) now marks that content, and `core/bidi.js` gives each English element `.bidi-ltr` (its words read left to right, still lined up the page's way) and each phone number `.bidi-num`, also for rows and messages added later. It runs only in a right-to-left page; take the attribute off once your own content is in Arabic or Hebrew. See Languages, English text in a right-to-left page.
- **Linked charts.** Charts given the same `sync` name follow one another: pointing at a month in one shows the hover line, band and dots at that month in the others, matched by label, so a zoomed-in chart or one over fewer months still lines up. Works on `xy`, `explore`, `live`, `candle`, `boxplot` and `range`. The Charts page has a Linked charts card tied to Zoom in and export, and `tools/checks/linked-charts.cjs` checks it in both directions.
- **Save any chart.** Every chart saves as a PNG picture, an SVG drawing or CSV data: `Ombri.viz.download(el, format)` and `Ombri.viz.table(el)`, or a button with `data-chart-save` (the `chart-save` partial draws the menu). Each card on the Charts page has the menu, and so do six dashboard charts (sessions and conversion, average order value, sessions by channel, deal velocity, cash position, recurring revenue). The zoomable chart's Export uses the same code. `tools/checks/chart-save.cjs` saves every card's CSV and checks the pictures.
- **Arrange any dashboard.** The Analytics page's Arrange is now a shared component (`components/arrange.js`, `data-arrange`) on all five dashboards: a grip on each card to drag or move with the arrow keys, Done or Escape to finish, the order kept in the browser and Reset layout to go back. Its words come in all six languages. The Analytics page's own code and styles for it are gone, and its saved order starts afresh under the new key. `tools/checks/arrange.cjs` checks every dashboard in both directions.
- **Liked hearts fill in.** Icons could only be outlines, so a liked heart changed colour alone. The sprite's shapes now take `--ico-fill`: `.ico-fill` fills any icon, and a pressed heart, star or bookmark button fills its icon by itself (gallery favourites, activity likes and saves, starred mail). The gallery's fill rule that did nothing is gone.
- **Ready for contributors.** `CONTRIBUTING.md` (setting up, the code's rules, the checks to run, translations), `SECURITY.md` (how to report a problem privately and what is covered), `CODE_OF_CONDUCT.md`, issue forms for bugs and ideas, and a pull request template with the checks to tick.
- **Fuller docs.** New pages: Every page (all 92 pages in the sidebar's groups with a line on each, written by the build from `menu.json` and each page's front matter, so it never falls behind; a page's optional `"about"` sets its line), Dashboards and widgets (the page header, bento grid, card headers, KPI tiles, stat cards, hero card, charts and arranging), Sign-in and public pages (the sign-in blocks and form helpers, error and status pages, welcome steps, landing, checkout and help centre) and Upgrading (what to change in your own pages, version by version). Business apps is now Apps, covering the store, email, chat, calendar, kanban, files, gallery, activity, users and roles as well, with every shared data module. Languages explains the pointing icons and English text in right to left.

## 0.17.0 (2026-12-28): business apps, finance and maps, front pages, smoother sidebar, Crimson

Phases 3 and 5 of the feature gap study, the sidebar motion rebuilt and a fifth colour scheme.

### Sidebar motion and the Crimson scheme

- **Sidebar open and close, rebuilt.** The icon rail used to switch on at the first frame, so the icons showed while the sidebar was still wide, and the motion curve overshot (the rail dipped below its width and the full sidebar past its own). Now the rail is the full sidebar with its words faded and its rows narrowed to squares: words fade out fast and back in once there is room, rows and group headings change size with the column, open submenus fold and unfold in step, and the icons stay where they are throughout. One 0.32s curve with no overshoot drives all of it, in every layout (sidebar, detached, glass), in right-to-left languages and for the hover rail, which now waits 80ms before it opens. Reduced motion still turns it all off, and the open and closed sidebars look exactly as before at rest.
- **Crimson**, a fifth colour scheme built on `#840021` (with `#850023` and `#84001a`): a crimson sidebar, accent and hero on a rose-white page with wine-brown ink, gold as the second accent, and a chart palette built round them. Its accent stays crimson whatever the seed. With Crimson as the light scheme, dark mode keeps its accents on wine-black surfaces (`<html data-light="crimson">`). In the customizer, the Settings page and the welcome steps, in all six languages, with contrast checked.

### Premium polish (front pages, finance, maps, subscriptions, activity feed)

Phase 5 of the gap study.

- **Finance dashboard** (`dashboard-finance.html`): cash and runway, four figures, revenue with a forecast range, spending as a polar area, weekly cash as candlesticks with volume, days to get paid as box plots, profit and loss with operating profit, a finance calendar, recurring revenue moves and payments due.
- **Five new charts** in `Ombri.viz`: `candle` (open, high, low, close, with volume), `boxplot` (quartiles, whiskers and outliers), `range` (a band from low to high with a line through it), `polarArea` (equal slices sized by value) and `gantt` (dated bars with the share done and a today line). Each follows the scheme, redraws on resize, has a tooltip and a text version, and has typings.
- **Map with markers**: `Ombri.viz.pinmap` places pins by latitude and longitude with routes between them, zooms and pans with buttons, Ctrl and the wheel, dragging and the keyboard, and makes each pin a button. Land dots get finer as you zoom.
- **Maps page** (`maps.html`): stores, warehouses and partners with kind chips and a list that zooms to a place, trade customers sized by spend, orders by country, and a street-map recipe with Leaflet.
- **Subscriptions** (`subscriptions.html`): recurring revenue figures, the three trade plans with subscribers and share, a subscriptions table with status chips, plan and billing filters, bulk reminders and cancel, a plan change form that shows the price difference, pause, resume and cancel with Undo, recurring revenue over the year and renewals in the next 30 days. Shared data in `js/apps/finance.js`.
- **Activity feed** (`activity.html`): a team social feed with a composer (who sees it, photos, a poll, characters left), likes, comments, shares and saves, a poll to vote in, topics that filter the feed, people to follow and dates coming up.
- **Front pages** on the blank layout with a shared top bar and footer (`partials/front-nav.html`, `partials/front-foot.html`, `components/_front.scss`): a SaaS landing page (`landing.html`) with a product preview, logos, features, steps, figures that count up, customer stories, pricing with a monthly or yearly switch and questions; a checkout (`checkout.html`) with account, business and card or invoice details, card grouping, brand and Luhn check, expiry check, a plan summary with billing switch, promo code, VAT and the total after the trial, and a confirmation; and a public help centre (`help.html`) with live search that marks matches, the slash key to search, topics, popular articles and a reader with a was-this-helpful vote.
- **Charts page**: a Finance and planning section and a map with markers, each with data, code and new sample data. Docs: the Charts page covers the new charts and maps.
- Sidebar: Finance under Dashboards, Subscriptions under Apps, Activity feed and a Front pages group under Pages, Maps under UI, in all six languages.

### Business apps (projects and tasks, CRM records, support tickets)

Phase 3 of the gap study: the three apps paid templates lead with.

- **Projects dashboard** (`dashboard-projects.html`): tasks finished on time, live projects by health, work done against the plan, tasks by status, a project health table, deadlines in the next two weeks, planned hours per person and recent activity.
- **Projects** (`projects.html`, `project.html`, `tasks.html`): projects as cards or a table with health, kind, sort and only mine; a project page with a progress gauge, burn-up chart, milestones to tick, a task board that drags between columns (or Alt with an arrow key) or a task list, activity, team, budget and files; and every task grouped by due date with tick to finish, quick add, folding groups and a shared side sheet that changes a task's status, person, priority, date and checklist and holds its comments.
- **CRM** (`contacts.html`, `contact.html`, `companies.html`, `deals.html`, `leads.html`): contacts with stage chips, scores, bulk email, owner change and delete with Undo; a contact page with a log form for notes, calls, emails and meetings, history by kind, tags and their deals; companies as cards or a table with a side sheet of people and deals; a deals pipeline that drags between stages, with each stage's value and weighted value, a table view, a new deal form, the forecast by month, the stage funnel and the deals won and lost; and leads with scores, statuses, bulk assign and a convert form that makes a contact, a company and a deal.
- **Support** (`tickets.html`, `ticket.html`): a ticket inbox with saved views and groups with live counts, priority, status, the first-reply clock and agent, bulk assign, priority and solve, a new ticket form, channels, busy hours and the latest ratings; and a ticket page with the conversation, a composer for replies or internal notes with saved replies, a file and send-and-set status, properties and tags, the customer with their order and other tickets, suggested help answers and the customer's rating.
- Shared parts in `components/_apps.scss`: boards (`.board`), record cards (`.rcards`), the score bar (`.score`), priority flags (`.pri`), the reply clock (`.sla`) and the task side sheet (`.tp`); sample data in `js/apps/work.js`, `crm.js` and `desk.js`.
- Sidebar: a Projects dashboard, and Projects, CRM and Support groups under Apps, in all six languages.
- Docs: a new Business apps page.
- `.flip-rtl` turns an icon that points along the reading direction (back, next) round in right-to-left languages.
- Company marks in the CRM keep their initials instead of turning into drawn faces.

## 0.16.0 (2026-12-27): installable, six languages, standard pages, widgets, export and emails

The first two phases of the feature gap study: Ombri can be installed like a library, and it has what the best free templates have.

### Installable
- **npm and CDN ready**: `package.json` names the entry files (`main`, `style`, `sass`, `types`, `exports`, `jsdelivr`, `unpkg`) and the files a package carries. It stays `private` until a name and registry are chosen.
- **`npm run release`** builds, checks the package (name, version, licence, entry files, that every page's files exist) and writes `releases/ombri-<version>.zip` with the built template, the licence and the changelog. A small ZIP writer in `tools/lib/zip.mjs`, with no dependency.
- **Owner and links**: the MIT licence is held by Big Integer; `package.json` names the author, the demo (`https://preview.bigintbd.com/ombri/`), the GitHub repository and where to report problems; the footer links to GitHub; `llms.txt` links the docs in full.
- **Two zips per release**: `ombri-<version>.zip` (the built template, readme, changelog and licence) and `ombri-<version>-site.zip`, the built site alone, ready to unzip into a folder on any web server. Every link and file is relative, so the demo and docs work from a sub-folder such as `/ombri/`.
- **Types** for `window.Ombri` in `dist/types/ombri.d.ts`, so editors complete the API.
- **Help for AI coding tools**: `AGENTS.md`, `skills/ombri/SKILL.md` (how to build pages the Ombri way) and `dist/llms.txt`, written by the build from the docs.
- **Libraries you already use**: `css/ombri-vendors.min.css` gives DataTables, Tom Select, FullCalendar, Leaflet and Quill Ombri's look in all four schemes. Docs pages for it and for moving from AdminLTE.

### Six languages and right to left
- English, Spanish, French, German, Arabic and Bangla for the whole shell: sidebar, top bar, footer, customizer, command palette, toasts and every data table. A Language menu in the top bar; the choice is saved and the words load before the menus draw. Arabic turns the layout right to left.
- `data-i18n` and `data-i18n-attr` in markup, `Ombri.i18n.t()` and `num()` in scripts, an `ombri:lang` event, and `.one` forms for counts of one. Each language is one JSON file in `src/i18n/`; the build stops on a key English lacks and lists the words still in English.
- The data add-on uses the shell's words instead of its own copy, so a table follows the language at once.
- Long labels fit: the customizer's tab row scrolls sideways when a language's labels outrun a narrow panel, and its hint takes two lines instead of being cut.
- `npm run test:responsive` sweeps right to left in Arabic and adds a German round (the longest words); `--variants=rtl,german` runs those alone.

### Standard pages
- **Search results** (Pages > Search): pages, orders, customers, products and help in one search, with kinds and counts, sort, time filter, highlighted matches, paging and the query in the address. The command palette's last row opens it.
- **Notifications** (Pages > Notifications): grouped by day, filters, read and unread, dismiss with Undo, mark all read, and delivery settings with quiet hours. The bell's View all opens it.
- **Activity timeline**, **Gallery** (albums, grid and mosaic, favourites, picture viewer), **Sign-up in steps** and **Welcome steps** (a checklist that sets the look and adds a first product).
- **Error 400** and **Error 401** beside the other error pages.
- The bell's spoken name keeps its unread count in every language, and the welcome steps' look buttons say which one is on.

### Widgets (UI > Widgets)
- 62 ready cards in seven groups: numbers, goals, charts (gauge, radial bars, donut, funnel, heat map, radar, scatter, world map), lists, people, money and actions (to-do, currency converter, survey score, star rating).

### Export from data tables
- `export` puts an Export menu on a table: CSV, an Excel workbook (bold frozen header with a filter, numbers kept as numbers), a PDF (A4, sideways for wide tables, page numbers) and a print view. Written in the browser with no library. Fires `ombri:export`. On Tables > Data tables: Orders.

### Email templates
- Eight HTML emails: welcome, sign-in code, password reset, team invite, order confirmation, shipping update, invoice and weekly report, in `dist/emails/`. The build copies each style rule onto its tags for mail apps, keeps the phone and dark-mode rules in the head, and stops on a selector mail apps can't use.

### Docs
- New pages: Languages and right to left, Email templates. Install and build covers the release file, npm and the CDN; Tables covers export; JavaScript and Customize cover `Ombri.i18n` and the `lang` setting.

## 0.15.0 (2026-12-27): the missing examples, a docs site, more layouts, Firefox and Safari fixes

Every page was held against the feature lists of the best-selling paid admin templates and the well-known grid and UI libraries. The missing examples are now there, built on Ombri's own components.

### The last missing pieces
- **Skip to content** on every page: the first Tab stop, shown only while focused, jumps past the sidebar and the top bar (`#content` on dashboard pages, `#docBody` in the docs, `#main` on sign-in and error pages). The style moved to `layout/_skip.scss`, shared by every layout.
- **Cell keys and copying** in data tables (`cells: true`): the table becomes a grid with one Tab stop; arrows, Home, End, Page Up and Page Down move between cells, Shift or a drag picks a block, Control or Command with C copies it as tab-separated text for a spreadsheet, Enter or F2 uses a cell, typing on an editable cell starts editing. Works in the 50,000-row virtual table (Tables > Data tables: Inline editing, Virtual scrolling, Pinned columns).
- **Server paging** in data tables (`server(query)`): each page, sort, search and filter is asked of a function, with the last page dimmed while the next loads, aborted stale requests, picks kept across pages, and a failed request's message with Try again. A sample server of 2,480 accounts on Tables > Data tables, with a button that fails the next request.
- **Saved views** in data tables (`views`): a View menu that keeps the search, filters, sorts, columns, widths, row height and rows per page under a name, with presets, rename, delete, an Edited mark and the last view opened again (Tables > Data tables: Orders).
- **Autosave** for forms (`data-autosave`): a draft kept as you type, restored with a note and Discard draft, cleared on send (Forms > Advanced inputs: Autosave a draft). `data-validate` forms now fire `ombri:sent` on every pass.
- **Live charts** (`viz.live`): a reading each beat, the oldest let go, with Pause and Resume, a Live dot, the latest figures, and no ticking while the page or chart is out of sight (Charts: Live data).
- The docs cover each one, with live examples, and the Accessibility page no longer lists the skip link as missing.

### File manager (Apps > File manager)
- Folders to any depth, in a tree and a path; a grid of pictures or a list with owner, date and size; search across the whole drive, filters by kind and sorting either way.
- Pick one or many as a desktop file manager does (click, Control or Command, Shift), with the round check on touch screens and the same moves from the keyboard (arrows, Space, Shift, Control and A, Enter, F2, Delete, Backspace).
- Drag files onto a folder, a tree folder or the path to move them; drag files in from the computer to upload, with a progress list. Pictures show as themselves.
- New folder and rename (names checked), star, copy, share link, move dialog, download, a right-click menu, a preview with next and previous, a details panel with who can open it and its history, a trash with restore and delete for good, storage by kind, and Undo on every move, rename and delete.

### More missing pieces
- **Virtual scrolling** in data tables (`virtual: true`): only the rows in sight are drawn, so 50,000 rows search, sort and scroll quickly (Tables > Data tables).
- **Rows in a tree** in data tables (`tree: true`): branches that open and close, sorted per level, with searches that keep the path to each match (Tables > Data tables).
- **Picture viewer** (`data-lightbox`): sets, arrows and arrow keys, swipe, thumbnails, zoom and drag (UI > Modals and menus).
- **Tabs that close and open** (`data-tabs-closable`): close buttons, Delete, Undo and new tabs from a template (UI > Tabs and navigation).
- **Guided tour** (`data-tour`, `Ombri.tour`): the Analytics dashboard has a six-step tour.
- **Arrange the dashboard:** Analytics' cards drag into an order of your own, by grip or keyboard, kept in the browser, with Reset layout.
- **Image cropper** (`data-cropper`): shapes, drag and keyboard, a live result and saving as PNG (Forms > Advanced inputs).
- **Chart zoom and export** (`viz.explore`): zoom, move, show all, drag to zoom, and export as PNG, SVG or CSV (Charts).
- The docs cover each one, with live examples.

### Layouts (Pages > Layouts)
- A **Layout** setting with three choices in the customizer: Sidebar, **Top menu** and **Detached**.
- **Top menu:** the sidebar's groups become a menu bar under the top bar. Each group opens a panel of its pages (two columns for long groups), the group holding the current page is marked, and it works by keyboard (arrows along the bar, Down into a panel, Escape back). The bar is built from the sidebar's markup, so `menu.json` stays the one place the menu is defined.
- **Detached:** the sidebar and the top bar float as rounded panels with a gap round them; works with the icon rail and the sticky top bar.
- Eight pages, one per look: sidebar, top menu, detached, icon rail, opens on hover, boxed, sticky top bar and right to left. Each says what the layout does and how to turn it on.
- **Settings a page keeps:** `"fixed"` in a page's front matter holds settings on that page whatever the user saved, without saving them. `Ombri.settings.fixed` holds them and the customizer says so under the control.
- Every layout uses the same drawer below 992px.

### Docs site (dist/docs/)
- 18 pages: introduction, install and build, layout and pages, customizing (with buttons that change the settings live), colours and helpers, buttons and badges, avatars, icons and drawings, alerts and progress, cards and lists, tabs and navigation, modals and menus, form controls, advanced inputs, tables, charts, the JavaScript API, accessibility and this changelog.
- Over a hundred live examples, each with its markup shown as highlighted code and a Copy button. Script examples print a named region of the docs' own scripts, so the code shown is the code that runs.
- The docs use the template's own shell, settings and customizer, with a sidebar of their own, an "On this page" list that follows the reading position, previous and next links, and the command palette as search.
- Built from `src/html/docs/` with `layout-docs.html`, `docs-menu.json`, `scss/docs.scss` and `js/docs.js`; the markers are handled in `tools/docs.mjs`. The docs pages go through html-validate with the rest (`npm run lint:html`).
- The template's footer links to the docs.

### Data tables (Tables > Data tables)
- **Resize columns:** drag a column's edge, or focus it and use the arrow keys (Shift for bigger steps); double-click fits the column. The handle reads out its width.
- **Move columns:** drag a heading to a new place, or Alt with an arrow key on the heading.
- **Sort by more than one column:** Shift-click a second heading; each heading shows its place in the order.
- **Drag rows into order:** a grip on each row, by pointer or the up and down arrows, with `onRowMove` getting the new order. The grips switch off while a search, filter, sort or group is on, since the order shown then is not the saved one.
- **Infinite scrolling:** a thousand-row ledger loads 25 rows at a time as it scrolls, with a Load more button for the keyboard and a line that says how many are showing.
- **Pinned columns and totals:** the first column and the actions stay in view while the rest scroll sideways, and a totals row (sum, average, count or your own) stays at the bottom.
- **Inline editing** has its own section, with Add product (the new row opens for editing) and Delete with Undo; names are checked for duplicates.

### Lists (UI > Lists and accordions)
- Drag into order, drag between two lists (To pack and Packed, with counts), a tree view with folders and a tree with tick boxes.

### Cards (UI > Cards)
- Card actions (fold, refresh, full screen, remove with Undo) and a grid of dashboard tiles that drag into place, with Reset layout.

### Forms (Forms > Advanced inputs)
- Repeating fields: up to six contacts, each numbered, movable and removable, with the ids, labels and names numbered again after every change.
- A signature pad, with Undo, Clear and Type instead.

### Dialogs and overlays (UI > Overlays)
- A right-click menu on a grid of files, with Shift+F10 and the menu key, arrow keys, Escape and Undo after Move to trash.

### New components
- `components/sortable.js`, `tree.js`, `cards.js`, `context.js`, `repeater.js` and `signature.js`, each switched on by data attributes on any page (see the README), with their styles in `components/_sortable.scss`, `_tree.scss`, `_context-menu.scss`, `_repeater.scss`, `_signature.scss` and `_card.scss`.

### Changed
- `data-copy` takes `data-copy-say`, the toast's words after copying, for long text (it read "Copied" and then the whole text).
- The top bar's script no longer needs the notifications button, so a layout without one (the docs) works.
- `tools/classes.mjs` no longer reads the commas inside `:not(…)` and `:is(…)` as the ends of selectors.
- `tools/responsive.mjs` knows the docs' top bar, which has no messages, notifications or account menu.

### Firefox and Safari
- The build adds the vendor prefixes for the browsers in `browserslist` (new in `package.json`): Safari now gets `-webkit-backdrop-filter`, so the glass navigation, the frosted top bar and dialog backdrops blur there too, and `-webkit-user-select` on areas that shouldn't select while dragging.
- Full-height parts (the sidebar, its flyouts, the glass and detached layouts, the docs menu, the page shell) use `dvh`, so on an iPhone their bottom edge stays above Safari's toolbar instead of sliding under it.
- On touch screens text fields, selects, text areas and the editor are never under 16px, so iPhone and iPad no longer zoom the page in when one is tapped (`src/scss/base/_touch.scss`).
- New `npm run test:browsers` (`tools/browsers.mjs`): the same checks in Chromium, Firefox and WebKit. `tools/visual.mjs` takes `--browser=` with a saved set per engine. The server and browser start-up the three tools share moved to `tools/lib/harness.mjs`.

### Fixed
- File manager on a phone: picking a place while the places drawer was still sliding in left the drawer open. It now closes either way.
- E-commerce dashboard: the Activity card had shrunk to a 32px column since the card action buttons arrived, because it still carried an old `c-act` class that the new buttons use. The stray class is gone.
- The responsive check rested the pointer at the window's corner, so a sidebar that opens on hover was always open in its page checks; the check now moves the pointer away first, and opens each top-menu panel in the top-menu layout.
- With the sidebar folded to the icon rail, its links and buttons had no names for screen readers. The names are now hidden from sight only.
- Code blocks on a right-to-left page read right to left; code now always reads left to right.
- The E-commerce hero's figure pills had a comment inside a rule that the style linter rejects.
- Lists page: the "Across" figures broke over two lines on a phone held sideways. The row now starts at large screens (`.list-group-horizontal-lg`) and the figures keep to one line.
- On touch screens a table column's edge is 24px wide, so a finger can catch it.
- A data table wider than its box could widen the whole page on a phone: the hidden labels of its edit buttons and its column handles were placed against the page, not the table's scrolling box. The box now holds them.
- A heading inside a hero card took the page's ink colour instead of the hero's text colour.

## 0.14.0 (2026-12-24): the second red-team pass

### First screen
- **E-commerce:** the bloom is the middle of the hero card, with the month's four figures set round it at the corners instead of in tiles. The card takes each scheme's own hero colour: the seed in Slate, ink in White, terracotta in Warm and a deep seed in Dark.
- **Bloom:** the sample store's day stands at 3 PM, so the chart reads the same whenever the page is opened (it followed the visitor's clock). The chart takes focus and the arrow keys (Home, End and Escape too) read each hour out; a table of its numbers is there for screen readers. New options `slot` and `measure` name the table's columns.

### Pictures
- People are redrawn in the product drawings' style: flat shapes, a shade under each colour, solid ink eyes and smile.
- **Scenes:** seven new drawings (a map, a lock, a pulled plug, a toolbox, a sprout, an empty box, a magnifier) on the 404, 403, 500, maintenance and coming-soon pages, the starter page and 15 empty states. `Ombri.scenes`, `data-scene="name"`, and `states.empty` draws one by default.
- The drawing roles moved from `components/_apps.scss` to their own `components/_pic.scss`, since every page draws people.

### Colour names
- Every page and script uses the role names (`accent`, `neutral`, `positive`, `note`, `caution`, `critical`, `ink`): about 470 classes in 75 files, the app pages and the progress page included. Status tags drawn by scripts are `.badge-soft-*`.
- New role names for Bootstrap's colour helpers: `.bg-*` (progress bars too), `.text-*` and `.text-*-emphasis`.

### Lighter
- `css/bootstrap-slim.min.css`: only the Bootstrap rules the pages use, 18 KB compressed against 32 KB. The pages link it; the full `css/bootstrap.min.css` is still built.
- Bootstrap's modals, offcanvas, tabs, toasts, dismissible alerts, toggle buttons, carousels and scrollspy moved to `js/ombri-bs.min.js`, loaded only by the 30 pages that use them. It reuses Bootstrap's shared parts from `js/ombri.min.js`, so they load once.

### Motion
- Page-to-page crossfade with the sidebar and top bar held still, tab panels that rise in, list items that come in one after another when a list is redrawn (`.v-list`), and the bloom growing round the clock. All off with the Motion setting or the system's reduced motion.

### Checks
- The first saved screenshot set is in `tests/visual/baseline/`, and `npm run check` runs the screenshot check with the build, linters, class check and HTML check.

## 0.13.0 (2026-12-23): the red-team fixes

### Look
- **E-commerce first screen:** one ink card holds the year's revenue, today's orders as a bloom (one petal per hour, the hours still to come as an outline, the current hour in the spark colour) and the month's four figures. The bloom is a new chart, `viz.bloom`.
- **Pictures:** 24 product drawings in Ombri's own style replace the icon tiles on product cards, the product page, orders, chat and card media; avatars with initials show illustrated people; the profile cover has a shelf of products.
- **Colour roles:** a second accent (`--spark`), three hero colours (the seed, ink and a deep spark: Analytics is ink, CRM is the deep spark), White is now ink and paper, and Warm has a terracotta hero and clay accents. Chart colours 2 and 4 swapped so neighbouring series differ more.
- **Sign-in pages:** each has its own showcase and hero colour (sign-in: the dashboard; create account: a new workspace; forgot password: the reset email; reset: a strong password and the other devices signing out; two-step: the phone with the code). Phones and tablets show a short brand band above the form.
- **Light schemes:** tinted page backgrounds under white cards, a soft drop under each card, darker labels and heavier key figures.
- **Phones:** no Customize tab on the screen edge. It is in the account menu, and a button beside the theme button on sign-in and error pages.
- **Colour names:** variant classes answer to role names (`accent`, `neutral`, `positive`, `note`, `caution`, `critical`, `ink`) as well as Bootstrap's. The UI pages use the role names. New `.badge-soft-*`.

### Fixed
- Dashboard figures could break over two lines ("1 , 284") because the UI kit's `.kv` list also matched the figure class. The list is now `dl.dlist`.
- `.ie-form` (invoice editor) and `.rate` (E-commerce) clashed with classes of the same name elsewhere; they are now `.ive-form` and `.ec-rate`.

### Lighter
- Charts, stat cards and data tables moved to `js/ombri-data.min.js`, loaded only by the 13 pages that use them: 16 KB less (compressed) on the other 43.
- Roboto Flex cut to the widths and weights Ombri uses: 195 KB to 175 KB.
- Bootstrap's CSS and scripts stay whole, so any Bootstrap markup keeps working.

### Code
- `fold`, `words` and `crumb` in `src/js/apps/ui.js` replace ten copies of a search helper and five of a breadcrumb helper.
- Dead classes removed; the Products row view's styles moved to `products.scss`. `.alert-accent` is now `.alert-bar`.
- New checks: `tools/visual.mjs` (screenshot comparison), `tools/classes.mjs` (a class defined in two Sass files) and a split-figure check in the responsive check.

## 0.12.0 (2026-12-23): charts, icons and every app action working

### New pages
- **Charts:** 22 charts in six groups (lines and areas, bars, round charts, relations and density, flows and places, small charts). Each card has style variants (for example grouped or stacked, donut, thin or pie, sorted by value or name), new sample data, its numbers as a table with CSV export, and the code that draws it. A playground sets the chart type, series, points, number format, height, stacking, a target line, a right axis, the legend and the colours, and writes the code. A "How charts work" guide.
- **Icons:** the icons in Ombri's sprite and all 2,151 Lucide icons on demand. Search by name or meaning, 15 categories, five sizes, line weight, six colours, four tile styles, grid or list with search words, arrow keys between tiles. A panel with the icon at five sizes, its search words, HTML, script or SVG code to copy, an SVG to download, icons that look alike, and a star; starred and recently copied icons are kept in the browser. Icons in buttons, a field, badges and a list follow the settings. A "How icons work" guide.
- **Terms and privacy:** sample terms, privacy policy and cookies, a summary, a data table, cookie choices kept in the browser, a contents list that marks the section being read, and print.
- **Starter page:** an empty page in the shell to copy for a new screen.
- UI > Charts and UI > Icons now open their pages, and Pages has Terms and privacy and Starter page. No sidebar item is a placeholder any more.

### App pages: every button does its job
- **Chat:** voice and video calls with ringing, a timer, mute, camera, screen sharing, a raised hand and hang up; no answer from people who are offline; the call is logged in the conversation. Files open in a preview.
- **Email:** mail settings (signature added to new mail, an away reply with dates and a notice in the list, time to undo a send, the address to send from, reply to all by default), kept in the browser. Files open in a preview. `email.html?to=address` opens a new message.
- **Kanban:** new boards from four templates, rename, copy and delete a board (with Undo); `kanban.html?board=ops` opens a board.
- **Users:** a panel for each person with role, team and place to change (with Undo), two-step sign-in, password reset, the devices they are signed in on (sign out with Undo), their recent activity, Email and Message, suspend and remove.
- **Customer:** merge two accounts (orders, spending and tags move across), download the customer's data as JSON, and delete with Undo from the customer list.
- **Product:** put it on sale (percent or amount, dates, the old price crossed out, with Undo), a preview of how shoppers see it, and Duplicate, which opens the editor with a copy.
- **Products:** new collections from a rule (category, price, tag or on sale), open and delete a collection, the import template and the price list as CSV.
- **Orders and invoices:** packing slips and invoices print, one per page, from the list (selected rows) or the order.
- **Settings:** new backup codes (copy or download), cancel and keep the plan, add or update a card, make default, remove with Undo, print plan receipts, invites that add a row, new API keys shown once, and an export.

### Dashboards and links
- E-commerce: export of recent orders, product export, the products table's actions, and the links to orders.
- Analytics: export of the audience figures, all 12 top pages, and the sources table's actions.
- CRM: a new-deal dialog, Closing soon opens the deal in All deals, All deals rows move a stage, win, lose or delete (with Undo), and older activity.
- The top bar's notifications and messages open the right page; the account menu opens Profile, Settings, Help and Sign in; the footer links to Help, Terms and Privacy. Sign-in and blank pages link to the new legal page and the help centre.
- Profile opens a tab from the address (`profile.html#activity`), and its Message buttons open Chat.

### Shared
- `src/js/apps/print.js` (`printSheets`), `slip.js` (packing slips) and `files.js` (attachment previews and sample downloads).
- `.code` blocks with a copy row, and `.seg-sm` for small segmented controls.
- `--ico-sw` sets the line weight of sprite icons.
- `data-tip="…"` on any element now shows a tooltip.
- Horizontal bars size their value column to the longest figure, and `total: false` hides it.

## 0.11.0 (2026-12-23): the app pages

### New pages
- **Products:** stats, category chips, search, filters in a side panel (price range, stock, rating, vendors, tags, on sale) with chips for what is in use; a table with price and status edited in place, a grid and rows; bulk actions, export, running-low stock with reorder, sales by category, collections and an import dialog.
- **Product:** a gallery that follows the colour, colour and size pickers that switch the variant, stock in three places, tabs for details, variants, inventory, reviews (filter and reply), analytics and orders; related products; adjust stock and archive dialogs.
- **Add or change a product:** a checked form with an error summary, a text editor, pictures, a pricing calculator, inventory, shipping, a variant builder and a search preview, beside status, channels, organising and a live card; a save bar and a discard dialog.
- **Orders:** a date range, stats, status chips and filters; a table with detail rows and bulk actions, and a board by fulfilment with moves and Undo; orders by day, by country and the ones that need attention.
- **Order:** a step tracker, items, payment, a timeline with notes, the customer, addresses, delivery and a fraud check; fulfil, refund (per line) and cancel dialogs; print.
- **Create an order:** product search, variants and quantities, custom items, postage, discount codes, payment and a customer, with a running summary.
- **Customers, customer and add or change a customer:** segments, a table and cards, a map and top spenders; a profile with spending, orders, activity and notes; a form that follows the country.
- **Invoices:** stats, status chips, terms filter, a table with balances and due dates, reminders, payments (whole or part), duplicate and delete with Undo, money in by month, how late and who owes most.
- **Invoice:** a printable invoice with bank details, the balance with send, remind and record payment, payment history, the client and a history.
- **Invoice editor:** client and dates (the due date follows the terms), lines with product suggestions and trade prices, quick lines, discount, VAT and notes beside a live preview; three layouts.
- **Email:** nine folders and five labels with counts, search, filter chips, sorting, paging, bulk archive, delete, read, label and spam with Undo; conversations with earlier messages and files; quick replies; a compose window you can shrink or enlarge, with Cc, files, templates and send later; keyboard shortcuts.
- **Chat:** channels and people with presence and unread counts, messages grouped by day and person, a "new messages" line, replies, reactions, pinning, editing (Up arrow) and deleting with Undo, files and pictures, an emoji picker, search inside a conversation, a details panel, typing and answers from whoever is online, your own status, new chats and channels.
- **Calendar:** month, week, day and list views, a mini calendar, five calendars to show or hide, search, coming up, drag and drop, and a form to add, change, copy and delete events; keys for views and moving; export as `.ics`.
- **Kanban:** three boards, a summary, filters by text, person, label and due date, columns you can rename, limit, sort, collapse, clear, delete and add; cards with labels, people, priority, due dates, checklists, comments and files; drag and drop or Alt with an arrow key; a list view and a card editor.
- **Users and roles:** the team with status chips, a table and cards, role changes, invites, seats, two-step sign-in and an audit log; role cards and a permission grid with a save bar.
- Every Apps item in the sidebar now opens its page, and the messages menu in the top bar opens Chat.

### Shared
- `Ombri.enhance(scope)` switches on the field helpers in markup a page adds later.
- `src/js/apps/` holds the sample store, team and invoices the app pages share.
- Shared styles for app pages: split panes, file lists, label colours, people lists, invoices as paper, art tiles, toolbars and save bars.
- A print stylesheet keeps the sidebar, top bar, footer and customizer tab off paper.

### Fixes
- Customer names no longer repeat the team's names.
- Dialogs now carry their role from the start, so validators accept them before Bootstrap opens them.

## 0.10.0 (2026-12-23): profile, settings, pricing and help centre

### New pages
- **Profile:** a cover in the seed's colours, avatar with presence, details, Follow, Message and a menu; five figures; tabs for overview (about, completion meter with next steps, skills, badges, recent activity, projects), activity (filter by orders, products or team), projects, team and connections (follow and unfollow).
- **Settings:** a side menu that marks the section in view (a scrolling row of chips below desktop). Account (photo, names, username, email, phone, bio with a counter, language, time zone, date format), security (password with strength meter, two-step sign-in and its method, devices with sign out, recent sign-ins), notifications (a grid of email, push and text with tick-all per column, summary email, quiet hours), appearance (scheme tiles, reduced motion and right to left, all wired to the real settings), billing (plan and usage, cards, invoices), team (invite, roles, remove with Undo, pending invite), connected apps, API keys and webhooks, and a danger zone whose delete asks for the store's name.
- **Pricing:** monthly or yearly billing in dollars, pounds or euros; three plan cards with the popular one raised, an enterprise strip, plans as a radio list, a calculator that picks the cheapest plan that fits, a comparison table in groups, add-ons with a running total, reviews and questions.
- **Help centre:** a search that filters as you type and opens the matching answers, popular words, seven topic tiles, quick answers, six sections of answers with "Was this helpful?", ways to get help, popular guides and service status.
- The sidebar's Profile, Settings, Pricing and FAQ items now open these pages.

### Fixes
- With Reduce motion on in the customizer, in-page links still scrolled smoothly (Bootstrap only checks the system setting). They now jump.

## 0.9.0 (2026-12-23): richer forms, tables and UI pages

### Components, split into eight pages
- **Overview** (`components.html`): a card for each page with a small live preview, and links to the form and table pages.
- **Buttons:** solid, outline and soft in every colour; three sizes; icons before, after and alone; pills and full width; disabled, busy, pressed and link states; groups, stacked groups and toolbars; radio and checkbox toggles; menu, split and side-opening buttons.
- **Badges and avatars:** solid, soft, outline and icon badges, badges in headings and buttons; status dots (one pulses), also inside badges and sentences; counts on corners; avatars in six sizes with initials or icons, shapes, presence and stacks; filter chips and removable chips.
- **Alerts and toasts:** soft, icon-and-title, solid, accent-edge and outline alerts; alerts with actions; callouts; toasts in three styles, the page toast with Undo, and toasts in any of six corners.
- **Cards:** headers and footers, lists, centred cards; picture cards (top, behind the text, beside it); stat cards; profile, pricing and review cards; tinted, solid and coloured-edge cards; tabs and menus in card headers; a carousel.
- **Tabs and navigation:** underline tabs with icons, counts and a locked tab; pills; segmented tabs; side tabs; five breadcrumb styles; pagination in three sizes; a step tracker.
- **Modals and menus:** dialogs in five sizes, confirm, form, scrolling and locked dialogs; side sheets from each edge; menus with headers, icons, shortcuts and directions; menus with checks, a small form and a profile header; popovers and tooltips on each side; still previews of an open dialog, side sheet, menu and popover.
- **Lists and accordions:** link, rich, tick, numbered, coloured and horizontal lists, rows with actions; accordions one-open, flush and several-open with icons; show more; a timeline; key and value details.
- **Progress and loading:** bars in every colour, size and label style, striped, animated and stacked; ring meters; spinners and a dot loader, in buttons and on a refreshing panel; skeleton rows that swap for content; empty states; an upload list.

### Forms
- **Form elements:** 14 sections; adds coloured, sized and tick-all checkboxes, switch styles, a locked select option, auto-growing text areas, picture and logo previews, and file fields in every size.
- **Advanced inputs:** adds formatted fields (card with brand, expiry, security code, phone, date, time, money), click to edit, a transfer list, linked selects and a small text editor.
- **Form layouts:** adds floating labels, fields with icons, three columns, a checkout with an order summary, a collapsible form, sections with notes and a form in a dialog.
- **Validation** (new page): every field type, states side by side, tooltip messages, common rules, a live availability check and errors returned by a server.
- **Wizard:** adds a side-stepper wizard with icons and a tabs wizard, beside the numbered one.

### Tables
- **Basic tables:** 14 sections; adds striped rows and columns, header styles, row and cell colours, row heights, rich cells with tick-all, alignment, a nested table, a fixed header that scrolls and rows that become cards on phones.
- **Data tables:** an inventory table with row heights, a filter under each heading and editing in place (price, stock, status, each checked); support tickets in folding groups; payouts with loading and empty states.

### Fixes
- The navbar search box had a heavy, uneven edge; it now has a soft hairline ring that firms up on hover and focus, with neat key hints, in all four schemes.
- Dialogs, side sheets, toasts, popovers and Bootstrap's shadow helpers had lost their shadows: the shadow colour was written into CSS variables as an unprocessed Sass call, which the browser threw away. They cast their shadows again.
- Solid badges (`.text-bg-*`) all showed the accent colour; each now shows its own.
- Text on solid and tinted cards took the normal text colour from Bootstrap's card body; it now takes the card's own on-colour. Code chips on coloured cards and table rows take their colour too.
- Stacked button groups no longer bulge at the ends when buttons are pills, and groups placed straight in a card keep their own width.
- Pagination numbers use the text font with even-width digits, so words like Previous match.

## 0.8.0 (2026-12-22): form and table pages

### New pages
- **Form elements:** text fields with icons, hints and counters, choice tiles, checkboxes, radios and switches, sliders with live values and ticks, colour swatches, a star rating, segmented controls, selects and a file drop area.
- **Advanced inputs:** tag input with suggestions, searchable selects, a password strength meter, number steppers, a two-thumb price range and the date-range picker.
- **Form layouts:** a settings page in sections with a sticky save bar, a form that checks fields as you go and lists what to fix at the top, a horizontal form and an inline filter row.
- **Wizard:** a four-step store setup (account, store, plan, review) that checks each step, shows progress and ends on a done panel.
- **Basic tables:** invoices with totals, products with stock levels, a team list with switches and row menus, a compact bordered table, grouped rows and a wide table with a sticky first column.
- **Data tables:** 64 orders with search, status filter, sorting, column chooser, rows per page, row selection with bulk Ship and Delete (with Undo), Export to CSV and a detail row per order; plus a simpler customer table.
- The sidebar's Forms and Tables items now open these pages, in all four schemes, in dark mode and right to left.

### Building blocks
- New shared scripts, all switched on by data attributes: `components/fields.js` (counters, slider outputs, two-thumb ranges, steppers, drop areas), `components/tags.js`, `components/combo.js`, `components/wizard.js`; `forms.js` adds `data-live` and `data-summary`.
- `Ombri.table` adds rows per page, a column chooser, CSV export, bulk actions and expandable rows.
- New styles: `_fields.scss`, `_tags.scss`, `_combo.scss`, `_wizard.scss`, `_form-layout.scss`, `_showcase.scss` (the section index and demo rows shared by the Components and form pages), and table extras in `_table.scss` (stock levels, grouped rows, sticky first column).
- The Components page's slider uses the shared `data-range-out` helper; its own script and style for it are gone.

### Fixes
- The page toast's Undo button could not be clicked with a mouse (the toast ignored all pointer events) and had no style of its own. The toast still never blocks the page, but its Undo button now takes clicks and matches the customizer's.
- On Form layouts, fields that took keyboard focus could sit behind the sticky save bar on phones and short screens. The page now keeps focus at least the bar's height above the bottom edge (WCAG 2.4.11).

### Checks
- The responsive sweep covers all 21 pages; it treats the sticky save bar as its own layer, like the top bar.

## 0.7.0 (2026-12-22): sign-in and error pages

### New pages
- **Sign-in pages:** sign in, create an account, forgot password (with a "check your email" panel), reset password (with a done panel), two-step code and lock screen. On desktop a showcase panel in the hero colour sits beside the form: sample cards that float gently, a headline for each page and the template's key facts; below the desktop layout the form stands alone.
- **Error and status pages:** 404, 403 and 500 show their code with a turning bloom for the middle digit, a plain message and the next step (search, request access, try again); 404 lists popular pages, 403 shows who is signed in, 500 shows service status and a reference to copy. Maintenance shows upgrade progress; coming soon counts down and takes an email.
- The sidebar's Auth and Errors items now open these pages, and every page works in all four schemes, in dark mode and right to left.

### Building blocks
- `layout-blank.html`: a layout without the sidebar, top bar and command palette, with a skip link, the shared stylesheet, the settings and the customizer tab. A page picks it with `"layout": "blank"` in its front matter.
- `<!-- @include name {...} -->` pulls a shared block from `src/html/partials/` into a page or layout, with values filled in.
- `components/forms.js`: form checks with Bootstrap's messages, show or hide password, a strength meter, matching fields, a one-time code over six boxes (type, Backspace, paste), "send again" with a wait, and busy buttons. `components/actions.js`: go back, reload and copy. Both switch on by data attributes.
- New styles: `layout/_blank.scss`, `layout/_auth.scss`, `components/_password.scss`, `components/_otp.scss`; page-only styles for the lock screen, 500, maintenance and coming soon.
- Every `[data-theme-toggle]` button now relabels itself (Switch to dark or light mode), so the theme button works off the top bar too. The customizer tab's pulse takes its colour from `--cz-ring`, so it shows on the hero-coloured lock screen.

### Checks
- The responsive sweep covers all 15 pages and takes `--pages=` to run some of them; on blank-layout pages it opens only the customizer.

## 0.6.1 (2026-12-22): instant switches and a clearer customizer tab

- **Instant setting switches:** changing the scheme, shade, seed colour, density, radius or any other customizer setting used to start a 0.6s colour fade on every element in the shell, and charts redrew half a second later, so a scheme swap took 1.9 to 2.8 seconds to settle. Now `ombri-settings.js` sets `data-switching` on `<html>` for two frames while it applies a change, and `base/_motion.scss` turns every transition off during that time. Charts redraw on the next frame. Only the sidebar and navigation-layout changes keep their animation.
- Measured in headless Chromium on the E-commerce page (time until the page stops changing): scheme 1.9 to 2.8s → 0.13 to 0.18s; seed 1.2 to 1.6s → 0.18 to 0.2s; shade 1.0s → 0.14s; density 1.7s → 0.22 to 0.35s; radius 0.6s → 0.15 to 0.18s. The slowest frame in a scheme swap fell from about 500ms to under 100ms.
- **Customizer tab:** back to a clearly visible 32px tab (26px below the desktop layout) with an upright "Customize" label and the gear, always shown. Its pulse is quicker and clearer: a ring every 1.6s, off while the panel is open, on hover and with reduced motion.
- The main area reserves an end gutter as wide as the tab, so the tab never covers a card; the top bar reaches across that gutter, so the account menu stays at the end of the navbar (the start in RTL).
- Tests: the tab checks expect 22 to 36px; the responsive sweep uses the same range.

## 0.6.0 (2026-12-22): fine-tune pass

The look and its direction stay the same; these tidy up details across every page and all four schemes.

- **KPI tiles:** the four tiles share one calm tint of the seed colour with a hairline edge; each tile's own colour now sits in its icon shape, taken from the chart palette.
- **Customizer tab:** a slim 16px handle (20px below the desktop layout) that fits inside the page's end gutter, so it never covers content; it still pulses, and widens to show its label on hover or keyboard focus. Below the desktop layout the page keeps a 20px end gutter for it.
- **Chart colours:** `--ch-1` to `--ch-6` are the seed hue and five more at 60-degree steps, at one lightness and chroma. Every chart now draws only from them (the near-black slice in the Channels and Traffic sources donuts is gone); gauges and ratings use `--warn` for the middle band.
- **Headline amounts:** the big revenue, pipeline and visitors figures use the text face with even-width digits, and the cents share its face and weight, so the figure reads as one number in either figures setting.
- **Page header and rhythm:** the date picker and Export button are centred against the title block, and the space under the header now matches the 12px gap between card rows (8px compact, 16px comfortable).
- Tests: the customizer-tab suite checks that the tab covers no card, tile or header control.

## 0.5.1 (2026-12-22): sidebar without the New order button

- The New order button is gone from the top of the shared sidebar on every page; the Dashboards group now sits right under the logo, in the full sidebar, the icon rail and the phone drawer.
- Its styles are removed; the sidebar shade token that coloured it and the logo is renamed `--nav-logo` (and `--nav-logo-ink`), and the customizer's shade previews show the logo mark instead of the button.

## 0.5.0 (2026-12-21): pressable buttons and a warm scheme

### Buttons
- Every `.btn` variant has a pressable depth: a light edge along the top, a darker edge along the bottom and a two-layer drop shadow tinted with the button's own colour. Hover deepens the shadow; pressing removes it, adds a small inner shadow and moves the button down 1px. Toggled-on buttons and open dropdown toggles stay pressed in.
- The depth is built from custom properties (`--btn-tone`, `--btn-edge`, `--btn-drop`, `--btn-sunk`), so variants, groups and focus reuse it. Button groups cast one shadow for the whole group. Dark mode uses a fainter top edge and darker shadows. Link and disabled buttons stay flat.

### Warm scheme
- A fourth colour scheme, Warm: cream page and cards, warm borders, brown ink and a light sidebar. It is in the customizer beside Slate, White and Dark, and can be the light scheme used by Auto and the moon button. Slate stays the default.
- New `--shadow-c` token: every shadow is mixed from it (black in Slate, White and Dark; brown in Warm) through the new Sass function `shadow()`.

### Checks
- Contrast, axe, the customizer suite and the responsive sweep now cover all four schemes.

## 0.4.0 (2026-12-21): Bootstrap components in Ombri's look

Ombri now ships all of Bootstrap 5.3, so normal Bootstrap markup and scripts work, with every component redrawn from Ombri's tokens.

### Bootstrap
- `vendor/bootstrap.scss` builds every Bootstrap component, helper and utility from Bootstrap's own Sass.
- Colour utilities read Bootstrap's colour variables directly (`color-mix()` over `var(--bs-*)`), so `.text-*`, `.bg-*`, `.border-*` and their opacity steps follow the seed and the scheme.
- Bootstrap's scripts are bundled in `js/ombri.min.js` and exposed as `window.bootstrap`; `Ombri.initTips()` starts tooltips and popovers.

### Ombri's look (`src/scss/skin/`)
- Twelve skin files restyle buttons, forms, tables, navs and tabs, accordion, list groups, breadcrumbs, pagination, badges, alerts, progress, spinners, placeholders, close buttons, modals, offcanvas, toasts, tooltips, popovers, card parts, dropdowns, navbar and carousel.
- New button variants `.btn-soft-primary`, `-success`, `-info`, `-warning` and `-danger`, a busy state with `aria-busy`, and the `--r-btn` radius token (pill, or 6px with the sharp radius setting).
- Bootstrap's global variables (`--bs-body-*`, `--bs-primary`, `--bs-*-bg-subtle`, `--bs-border-*`, focus ring, form validation colours) come from Ombri's tokens in `skin/_theme.scss`.

### Pages
- New UI > Components page showing every component: buttons, badges, alerts, form controls, checks and switches, input groups, validation, tables, tabs and pills, accordion, modal, offcanvas, toast, tooltips, popovers, dropdowns, list group, breadcrumb, pagination, progress, spinners, placeholders, cards and carousel.

### Changed
- Ombri's own `.btn1` and `.btn2` buttons are replaced by Bootstrap's `.btn btn-primary` and `.btn btn-secondary btn-sm`.
- The data table uses Bootstrap's `.table`, `.form-check-input` and `.pagination` markup.
- The responsive sweep tests every built page instead of a fixed list, and skips inputs that take no pointer events (Bootstrap's `.btn-check`), which are pressed through their labels.
- html-validate allows `role="progressbar"` (Bootstrap's progress markup) and `role="region"` on scrolling table wrappers.

## 0.3.0 (2026-12-20): feature-rich dashboards

Each dashboard keeps its first rows and gains about twenty more cards, built from one shared chart set and shared components.

### Chart set (`Ombri.viz`)
- One SVG chart library, no third-party chart code: line, area, stacked area, grouped and stacked bars, mixed bar and line with a second axis, horizontal bars, donut, pie, progress rings, gauge, radar, scatter, bubble, heatmap, calendar heatmap, treemap, funnel, dotted world map, sparklines and table sparklines.
- Colours are tokens (`--ch-1` to `--ch-6`, turned from the seed colour), so charts follow the scheme, the seed and dark mode with no redraw.
- Hover tooltips, legend toggles, slice and legend highlight, and redraw on resize. Charts are labelled images for screen readers, with a title on every mark. Labels stay left to right in RTL.

### Components
- Data table (`Ombri.table`): search, filter, sortable columns, row selection with select-all, a menu of row actions, paging, a sticky header and an empty state.
- Date-range picker (`Ombri.dateRange`): eight quick ranges and a two-month calendar (one month on phones). It drives the stats and the main chart on each dashboard.
- Stat cards with change and sparkline (`Ombri.stats`), goal bars, ranked lists, timeline, loading shimmer and empty state (`Ombri.states`).

### Dashboards
- E-commerce: store health stats, sessions and conversion, checkout funnel, customer satisfaction, orders by hour, top products table, monthly goals, sales by category and country, revenue by channel, returns, low stock, order tracking, average order value and an empty-state demo.
- Analytics: engagement stats, sessions by channel (area or bars), new and returning, engagement radar, a year of daily visitors, content performance, Core Web Vitals, top referrers table, goals, top events, engagement time and site search.
- CRM: pipeline health stats, pipeline by owner, win rate, lead sources, quota attainment, lost reasons, an all-deals table, deal velocity, revenue by industry, team activity and upcoming meetings.

### Fixes
- Customizer tabs no longer render an empty `aria-selected` before the first click; the tab panels are plain `div`s.
- The Top pages sparkline on Analytics uses the shared table sparkline.

## 0.2.0 (2026-12-20): code cleanup

The dashboards look the same as in 0.1; this release rebuilds the code underneath.

### Structure
- Sass source split into tokens, base, layout, components and per-page partials. The shared stylesheet is `css/ombri.min.css`; each page's own styles are in `css/pages/<page>.min.css`.
- JavaScript split into ES modules (core helpers, components, layout, one script per page), bundled with esbuild into `js/ombri.min.js` and `js/pages/<page>.min.js`. Pages still open straight from the file system.
- Bootstrap compiled from its own Sass with only the parts Ombri uses (grid, reboot, dropdown, card, helpers, utilities). The dashboards now use Bootstrap's grid. The `xl` breakpoint is 1280px to match Ombri's layout.
- One build script (`tools/build.mjs`) for pages, Sass, scripts, icons and fonts. `package.json` scripts for build, lint, format and test.
- Old prototype code (the earlier Arcline shell and the flat 0.1 files) archived.

### Standards
- No inline styles, `<style>` blocks or inline scripts. Computed values reach the stylesheet as CSS custom properties.
- Every button has an explicit `type`. html-validate reports 0 problems (150 in 0.1).
- The W3C Nu validator reports no errors and no warnings. Elements that are not real sections or articles (the grid wrapper, the hero, the KPI tiles) are now plain `div`s; the message and notification panels are titled with real headings.
- Markup is built with escaping template helpers; `innerHTML` is used in one helper only (42 uses in 0.1).
- `!important` only in the reduced-motion rule (6 uses in 0.1). Colours come from tokens.
- ESLint, Stylelint (standard SCSS config) and Prettier configured and clean.

### Accessibility
- The content column is a `<main>` landmark.
- The retention cohort is a real `<table>` (it was an ARIA table with missing row roles).
- Icon-only buttons on narrow screens keep their text for screen readers.
- The search and account buttons are named by their visible text.
- Completed CRM tasks are no longer faded below the contrast minimum.
- axe-core reports 0 violations across all pages, schemes and both widths (7 rules failed in 0.1).

### Assets
- Fonts bundled (Roboto Flex and Geist Mono, latin subsets); no Google Fonts request.
- The icon sprite holds only the 82 icons in use and loads from `js/icons.min.js` instead of being pasted into every page.

### Responsive
- New `tools/responsive.mjs` (`npm run test:responsive`): every page at 30 device sizes plus 200% zoom, all schemes, RTL and large text, with every menu and panel opened.
- The message and notification panels now fit short screens, such as phones on their side; their list scrolls inside.
- The account menu scrolls inside on very short screens (a small phone on its side).
- Retention numbers on phones are 11px instead of 10px.
- Chart labels anchor left to right in RTL, so axis values no longer spill out of the plot.

### Removed
- The "One colour themes everything" seed swatches in the E-commerce page header. The seed colour stays in the customizer.
- The palette comparison extras (the Palette dock and the customizer's "Compare palettes" section), with the review build that added them and the customizer hook they used.

### Fixes
- The logo class is now `.logo-mark`, so it no longer collides with Bootstrap's `.mark` highlight style.
- The card style setting (outlined or raised) now changes the card's edge as intended; before, a scheme rule always won.
- The reduced-motion setting also stops the customizer backdrop's fade.

## 0.1.0 (2026-12-20)

First preview: E-commerce, Analytics and CRM dashboards, shared sidebar, top bar, command palette, notifications, customizer with saved settings, Slate, White and Dark schemes with six sidebar shades.
