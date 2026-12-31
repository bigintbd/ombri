/**
 * Stat cards, exposed as Ombri.stats(host, items): a label with an icon, a figure, its change against the
 * last period and a sparkline. Written into host (a .stats-row, or any grid).
 *
 * items: [{ label, value, change: '+9.2%', trend: 'up' | 'down' | 'flat', good: true, icon, shape, tone,
 *           spark: [values], sparkType: 'area' | 'line' | 'bar', color: '--ch-1', note }]
 * good says whether the change is welcome (fewer refunds is good news going down).
 *
 * Icons used here: i-arrow-up-right i-arrow-down-right i-minus i-activity
 */
import { $$, html, render, icon, tone as toneOf } from '../core/dom.js';
import { applyShapes } from '../core/shapes.js';
import { spark } from '../viz/small.js';

const ARROW = { up: 'arrow-up-right', down: 'arrow-down-right', flat: 'minus' };
const SHAPES = ['cookie', 'flower', 'clover', 'soft'];

export function stats(host, items) {
  render(
    host,
    html`${items.map((s, i) => {
      const trend = s.trend || 'up';
      const mood = trend === 'flat' ? ' flat' : s.good === false ? ' down' : '';
      const said = trend === 'flat' ? 'no change' : s.good === false ? 'worse' : 'better';
      return html`<div class="stat">
        <div class="stat-h">
          <span class="stat-i ${s.tone || toneOf(i)}" data-shape="${s.shape || SHAPES[i % SHAPES.length]}"
            >${icon(s.icon || 'activity')}</span
          >${s.label}
        </div>
        <div class="stat-v tn">${s.value}</div>
        <span class="delta${mood}"
          >${icon(ARROW[trend], '')}${s.change}<span class="visually-hidden">, ${said} than last period</span></span
        >
        ${s.spark ? html`<div class="stat-sp"></div>` : ''}${s.note ? html`<div class="stat-f">${s.note}</div>` : ''}
      </div>`;
    })}`,
  );
  const boxes = $$('.stat', host);
  items.forEach((s, i) => {
    if (!s.spark) return;
    spark(boxes[i].querySelector('.stat-sp'), s.spark, {
      type: s.sparkType || 'area',
      color: s.color || (s.good === false ? '--bad' : '--ch-1'),
      label: `${s.label}, last ${s.spark.length} periods`,
    });
  });
  applyShapes(host);
}
