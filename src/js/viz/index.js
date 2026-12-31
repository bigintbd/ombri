/**
 * Ombri's chart set, exposed as Ombri.viz. Every chart takes the element to draw in and an options object,
 * redraws itself when that element changes size, and returns a function to redraw on demand. Each one also
 * remembers its options, so Ombri.viz.download(el, 'png' | 'svg' | 'csv') can save it (export.js).
 */
import { xy as xyChart, hbar as hbarChart } from './cartesian.js';
import { donut as donutChart, radialBars as radialChart, gauge as gaugeChart } from './radial.js';
import { radar as radarChart } from './radar.js';
import { bloom as bloomChart } from './bloom.js';
import { scatter as scatterChart } from './scatter.js';
import { heatmap as heatChart, calendar as calendarChart } from './heat.js';
import { treemap as treeChart } from './treemap.js';
import { spark as sparkChart, funnel as funnelChart, worldmap as worldChart } from './small.js';
import {
  candle as candleChart,
  boxplot as boxChart,
  range as rangeChart,
  gantt as ganttChart,
  polarArea as polarChart,
} from './finance.js';
import { pinmap as pinChart } from './map.js';
import { explore as exploreChart } from './explore.js';
import { live as liveChart } from './live.js';
import { remember } from './export.js';

const kept =
  (chart) =>
  (el, opts, ...rest) => {
    remember(el, opts);
    return chart(el, opts, ...rest);
  };

/**
 * The charts, each of the form chart(el, opts). Each one also remembers its options, so the chart’s menu can save it as PNG, SVG or CSV later (viz/export.js)
 */
export const xy = kept(xyChart);
export const hbar = kept(hbarChart);
export const donut = kept(donutChart);
export const radialBars = kept(radialChart);
export const gauge = kept(gaugeChart);
export const radar = kept(radarChart);
export const bloom = kept(bloomChart);
export const scatter = kept(scatterChart);
export const heatmap = kept(heatChart);
export const calendar = kept(calendarChart);
export const treemap = kept(treeChart);
export const funnel = kept(funnelChart);
export const worldmap = kept(worldChart);
export const candle = kept(candleChart);
export const boxplot = kept(boxChart);
export const range = kept(rangeChart);
export const gantt = kept(ganttChart);
export const polarArea = kept(polarChart);
export const pinmap = kept(pinChart);
export const explore = kept(exploreChart);
export const live = kept(liveChart);
/** A sparkline in el from a list of values; remembered for saving like the charts above */
export const spark = (el, values, opts = {}) => {
  remember(el, { ...opts, values });
  return sparkChart(el, values, opts);
};
export { inline, COUNTRIES } from './small.js';
export { download, table } from './export.js';
export { PALETTE, colorAt, short, full } from './base.js';
