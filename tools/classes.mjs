/**
 * Ombri class check: every class is defined on its own (a bare `.name { … }` rule) in one Sass file only.
 * Two files that both define the same bare class fight over it, and the one that loads later wins on every page
 * that uses either: that is how the dashboard figures (`.kpi .kv`) once picked up the UI kit's two-column `.kv`.
 *
 *   node tools/classes.mjs      lists clashes and exits with 1 when there are any
 *
 * Allowed: Bootstrap's own classes restyled in more than one file under skin/ (each file owns one concern),
 * and a scheme token block in tokens/ beside the component it themes.
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SCSS = join(ROOT, 'src', 'scss');

const files = (dir) =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : p.endsWith('.scss') ? [p] : [];
  });

const owners = new Map();
for (const file of files(SCSS)) {
  const rel = relative(SCSS, file).replaceAll('\\', '/');
  if (rel.startsWith('vendor/') || rel.startsWith('abstracts/')) continue;
  const text = readFileSync(file, 'utf8')
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/\/\/.*$/gm, '');
  // top-level rules only: a selector list that starts at the beginning of a line
  for (const m of text.matchAll(/^([^\s@}{][^{]*)\{/gm)) {
    // split the list at its own commas, not at the commas inside :not(…), :is(…) and the like
    for (const sel of m[1].split(/,(?![^(]*\))/)) {
      const bare = sel.trim().match(/^\.([a-z][a-z0-9-]*)$/);
      if (!bare) continue;
      if (!owners.has(bare[1])) owners.set(bare[1], new Set());
      owners.get(bare[1]).add(rel);
    }
  }
}

const clashes = [...owners]
  .filter(([, set]) => set.size > 1)
  .filter(([, set]) => ![...set].every((f) => f.startsWith('skin/') || f.startsWith('tokens/')))
  .filter(([, set]) => ![...set].some((f) => f.startsWith('tokens/')));

// classes Ombri restyles on top of Bootstrap in a component file as well as its skin file, on purpose
const LAYERED = new Set(['card', 'btn-group', 'btn-group-vertical']);
const real = clashes.filter(([name]) => !LAYERED.has(name));

if (real.length) {
  console.log(`${real.length} classes are defined in more than one file:`);
  for (const [name, set] of real) console.log(`  .${name}: ${[...set].join(', ')}`);
  process.exitCode = 1;
} else console.log(`${owners.size} classes, each defined in one file`);
