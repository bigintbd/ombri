/*!
 * Ombri admin template, data add-on (built to js/ombri-data.min.js).
 * Charts, stat cards and data tables, kept out of the shared script so pages without them load less.
 * The build adds it, after js/ombri.min.js, to every page whose script uses Ombri.viz, Ombri.stats or Ombri.table.
 * In your own pages, load it the same way: after js/ombri.min.js and before the page script.
 *
 * Adds to window.Ombri:
 *   viz        { xy, hbar, donut, radialBars, gauge, radar, bloom, scatter, heatmap, calendar, treemap, spark, inline, funnel, worldmap,
 *                candle, boxplot, range, gantt, polarArea (finance and planning charts), pinmap (places on a map with zoom),
 *                explore (an xy chart with zoom, pan and export), live (an xy chart that takes a reading each beat),
 *                download(el, 'png' | 'svg' | 'csv', { file }) and table(el) for any of them }
 *   stats(host, items)      stat cards: figure, change and sparkline
 *   table(host, opts)       data table with search, filter, sorting, selection, row actions and paging
 */
import * as viz from './viz/index.js';
import { initChartSave } from './viz/export.js';
import { dataTable } from './components/datatable.js';
import { stats } from './components/stat.js';

Object.assign((window.Ombri = window.Ombri || {}), { viz, stats, table: dataTable });
// buttons with data-chart-save save the chart in their card as a picture, a drawing or CSV
initChartSave();
