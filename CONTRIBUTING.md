# Contributing to Ombri

Thank you for helping. Ombri is a free, MIT-licensed Bootstrap 5 admin template, and fixes, pages, translations and
docs are all welcome. This page says how to set up, what the code expects, and what to run before you open a pull
request.

By contributing you agree that your work is released under the project's [MIT licence](LICENSE), and that you will
follow the [code of conduct](CODE_OF_CONDUCT.md). Security problems go by email, not in an issue: see
[SECURITY.md](SECURITY.md).

## Before you start

- **A bug:** search the [issues](https://github.com/bigintbd/ombri/issues) first. If it isn't there, open one with the
  bug form: the page, the browser, the colour scheme, the language and direction, and the steps that show it.
- **A new page, component or chart:** open an issue with the feature form first, so we can agree on the shape before
  you build it. Small fixes and translations can go straight to a pull request.

## Setting up

You need Node.js 20 or later.

```sh
npm install
npm run build          # writes dist/
npx playwright install chromium firefox webkit   # once, for the browser checks
```

Open `dist/index.html` in a browser; it works straight from the file system. The checks serve `dist/` themselves.

## How the code is laid out

Read `README.md` (Folders, How a page is put together, Rules the code follows) and `skills/ombri/SKILL.md` before you
change a page. The short version:

- **No inline styles, `<style>` blocks or inline scripts.** Everything lives in files.
- **Shared code in shared files, a page's code in that page's own file.** A page's styles go in
  `src/scss/pages/<page>.scss` and its script in `src/js/pages/<page>.js`, never in the shared bundle.
- **Colours come from tokens** (`var(--pri)`, `var(--ink)`, `var(--ch-1)`), never hex values in a component, so the
  five colour schemes, dark mode and the seed colour keep working.
- **Logical properties** (`margin-inline-start`, `inset-inline-end`), never left and right, so right to left works.
- **Markup is built with `Ombri.dom.html`**; never assign `innerHTML`.
- **Ombri's own parts first** (data table, charts, inputs) before adding a library.
- **Bootstrap stays underneath.** Its class names keep working, but nothing should look like stock Bootstrap.
- **Valid, accessible HTML:** every control has a name, every image a text alternative, and keyboard use works.

## Translations

The shell and the components speak six languages. Words live in `src/i18n/<code>.json`, one flat file per language,
with English as the reference. To add a language, follow Languages, Adding a language in the docs
(`dist/docs/languages.html`): add its file and its line in `LANGUAGES`, then build. The build lists any keys still in
English.

## Before you open a pull request

Run these and make sure they pass:

```sh
npm test                 # build, lint (JS, SCSS, classes, HTML, emails) and formatting
npm run test:visual      # screenshots compared with the approved set
npm run test:pages       # click-through checks, tools/checks/ (or -- --only=<area> for the part you changed)
```

If you changed how something looks on purpose, run `npm run test:visual:update` and say so in the pull request. If
you changed layout, run `npm run test:responsive:quick` too. `npm run test:engines` runs the checks in Firefox and
WebKit; the GitHub workflow runs them for every pull request.

Then:

- Add a line to `CHANGELOG.md` under the top **Unreleased** heading, saying what changed for someone using Ombri.
- Update the docs page for anything you added or changed (`src/html/docs/`), and `src/types/ombri.d.ts` for a change
  to the JavaScript API.
- Keep a pull request to one change. Fill in the template: what someone saw before and what they see now.

## Writing

Docs, labels and messages use plain, everyday English in whole sentences: say what something does, not how it is
built. Name things the way someone using the dashboard would.

## Questions

Ask in an issue, or write to info@bigintbd.com.
