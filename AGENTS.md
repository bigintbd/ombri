# Notes for coding agents

This is Ombri, a free Bootstrap 5 admin template (MIT). Before you add or change a page, read
`skills/ombri/SKILL.md`: it lists the rules the build enforces, the page skeleton, Ombri's colour names,
the data-attribute components and the JavaScript API. The full reference is the docs site in `dist/docs/`,
indexed for machines in `dist/llms.txt`, and the API's types are in `dist/types/ombri.d.ts`.

The short version:

- No inline styles, `<style>` blocks or inline scripts. Shared code in shared files, one page's code in that page's own file.
- Colours from tokens (`var(--pri)`, `var(--ink)`, `var(--ch-1)`…), never hex values in a component.
- Build markup with `Ombri.dom.html`; never assign `innerHTML`.
- Use Ombri's components (data table, charts, inputs) before adding a plugin.
- After a change: `npm run build`, `npm run lint`, `npm run test:visual`, and `npm run test:pages -- --only=<area>` for the area you changed (`tools/checks/`).
