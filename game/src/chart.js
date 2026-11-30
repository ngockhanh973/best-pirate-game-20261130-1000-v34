// The chart: six ports on two routes, every label standing clear of its
// neighbour. Bottom row gaps are 56 and 58 px; top row 52 and 90 px.
// Route: COPPERLAW -> MARROW -> GULLREST -> SALTPIRE, and COPPERLAW ->
// WRECKBELL -> BLACKTIDE. MARROW is on the route, not beside it.
import { PALETTE, FONT_DATA, CHART_TITLE, LAYOUT } from './tokens.js';

const ROUTE_GOLD = '#E8A93C';
const LABEL_SIZE = 15;

// One port list, each name written once: the small chart (shots 1 and 3)
// and the tally chart (shot 4) place the same six ports at different spots.
// Label x positions are fixed by the gap rule: each label starts at least
// 40 px after the previous one ends.
const PORT_LABELS = [
  { text: 'MARROW', small: { x: 838, y: 598 }, tally: { x: 150, y: 340 } },
  { text: 'GULLREST', small: { x: 945, y: 562 }, tally: { x: 255, y: 306 } },
  { text: 'SALTPIRE', small: { x: 1105, y: 562 }, tally: { x: 490, y: 306 } },
  { text: 'COPPERLAW', small: { x: 838, y: 694 }, tally: { x: 140, y: 430 } },
  { text: 'WRECKBELL', small: { x: 975, y: 694 }, tally: { x: 330, y: 430 } },
  { text: 'BLACKTIDE', small: { x: 1115, y: 694 }, tally: { x: 480, y: 430 } },
];

const SMALL_ROUTE_UPPER = [
  { x: 862, y: 672 }, { x: 905, y: 612 }, { x: 985, y: 575 }, { x: 1185, y: 575 },
];
const SMALL_ROUTE_LOWER = [
  { x: 862, y: 672 }, { x: 1020, y: 672 }, { x: 1160, y: 672 },
];

// Big chart, shot 4 (the tally). Same gap rule, roomier box.
const TALLY_ROUTE_UPPER = [
  { x: 160, y: 412 }, { x: 215, y: 355 }, { x: 300, y: 320 }, { x: 560, y: 320 },
];
const TALLY_ROUTE_LOWER = [
  { x: 160, y: 412 }, { x: 385, y: 412 }, { x: 520, y: 412 },
];

function drawRoute(ctx, points) {
  ctx.strokeStyle = ROUTE_GOLD;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let idx = 1; idx < points.length; idx++) ctx.lineTo(points[idx].x, points[idx].y);
  ctx.stroke();
  ctx.fillStyle = ROUTE_GOLD;
  for (const pt of points) {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

function drawChartLabels(ctx, placement) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `${LABEL_SIZE}px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  for (const label of PORT_LABELS) ctx.fillText(label.text, label[placement].x, label[placement].y);
}

export function drawChart(ctx) {
  const box = LAYOUT.chartBox;
  ctx.fillStyle = '#0D3438';
  ctx.fillRect(box.x, box.y, box.width, box.height);
  ctx.strokeStyle = PALETTE.chartEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.width, box.height);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold 20px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(CHART_TITLE, box.x + 18, box.y + 28);
  drawRoute(ctx, SMALL_ROUTE_UPPER);
  drawRoute(ctx, SMALL_ROUTE_LOWER);
  drawChartLabels(ctx, 'small');
}

export function drawTallyChart(ctx) {
  const box = LAYOUT.tallyChartBox;
  ctx.fillStyle = '#0D3438';
  ctx.fillRect(box.x, box.y, box.width, box.height);
  ctx.strokeStyle = PALETTE.chartEdge;
  ctx.lineWidth = 2;
  ctx.strokeRect(box.x, box.y, box.width, box.height);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold 20px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(CHART_TITLE, box.x + 18, box.y + 28);
  drawRoute(ctx, TALLY_ROUTE_UPPER);
  drawRoute(ctx, TALLY_ROUTE_LOWER);
  drawChartLabels(ctx, 'tally');
}
