/**
 * Makes the land masks of the dotted maps (js/viz/small.js): one bit per cell of a longitude and latitude grid,
 * 1 where the cell is land, packed and written out as base64. The world map uses the 3-degree grid; the pin map
 * also uses the 1-degree grid once it is zoomed in far enough for the coarse dots to stop reading as land.
 *
 *   node tools/land-grid.mjs [step]      step in degrees, default 1; prints the mask and its size
 *
 * The land comes from Natural Earth's 1:50m land polygons (public domain, naturalearthdata.com), read from the
 * world-atlas package (ISC) and tested with d3-geo (ISC), which is not one of Ombri's dependencies: install it for the run only, for example
 * `npm i --no-save world-atlas@2 topojson-client@3 d3-geo@3`, or point OMBRI_NODE_MODULES at a folder that has all three.
 * A cell counts as land when any of nine points spread over it is on land, so thin coasts and islands keep a dot.
 */
import { createRequire } from 'node:module';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(join(process.env.OMBRI_NODE_MODULES || join(process.cwd(), 'node_modules'), 'x.js'));
const { feature } = require('topojson-client');
const topo = require('world-atlas/land-50m.json');

const STEP = Number(process.argv[2] || 1);
const LON0 = -180;
const LAT0 = 80;
const LAT1 = -60;
const cols = Math.round(360 / STEP);
const rows = Math.round((LAT0 - LAT1) / STEP);

// each land polygon on its own, with its box, so most points are ruled out without the sphere test; d3-geo's
// test works on the sphere, so polygons that cross the 180th meridian or reach a pole are handled
const { geoContains, geoBounds } = await import(pathToFileURL(require.resolve('d3-geo')).href);
const polys = [];
for (const f of feature(topo, topo.objects.land).features) {
  const list = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates;
  for (const coordinates of list) {
    const g = { type: 'Polygon', coordinates };
    const [[x0, y0], [x1, y1]] = geoBounds(g);
    polys.push({ g, x0, x1, y0, y1, wraps: x0 > x1 });
  }
}

function isLand(lon, lat) {
  for (const { g, x0, x1, y0, y1, wraps } of polys) {
    if (lat < y0 || lat > y1) continue;
    if (wraps ? lon < x0 && lon > x1 : lon < x0 || lon > x1) continue;
    if (geoContains(g, [lon, lat])) return true;
  }
  return false;
}

const bits = new Uint8Array(Math.ceil((cols * rows) / 8));
let count = 0;
for (let r = 0; r < rows; r++)
  for (let c = 0; c < cols; c++) {
    const lon = LON0 + c * STEP;
    const lat = LAT0 - r * STEP;
    let hit = false;
    for (const fy of [0.2, 0.5, 0.8]) {
      for (const fx of [0.2, 0.5, 0.8])
        if (isLand(lon + fx * STEP, lat - fy * STEP)) {
          hit = true;
          break;
        }
      if (hit) break;
    }
    if (hit) {
      const i = r * cols + c;
      bits[i >> 3] |= 1 << (7 - (i & 7));
      count++;
    }
  }

const b64 = Buffer.from(bits).toString('base64');
console.log(`// ${cols} columns from 180W by ${rows} rows from 80N, ${STEP}-degree cells, ${count} land cells`);
console.log(`{ cols: ${cols}, rows: ${rows}, lon0: ${LON0}, lat0: ${LAT0}, step: ${STEP} }`);
console.log(b64);
console.error(`${b64.length} characters`);
