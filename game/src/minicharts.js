// The tally's two mini charts: heel in red, wind in teal, each with its unit
// on its axis — "HEEL °" and "WIND kt".
import { PALETTE, FONT_DATA } from './tokens.js';

function miniBox(ctx, x, width) {
  ctx.fillStyle = '#F7EBC8';
  ctx.strokeStyle = PALETTE.inkSoft;
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.roundRect(x, 478, width, 72, 8);
  ctx.fill();
  ctx.stroke();
}

function miniLine(ctx, points, color) {
  ctx.strokeStyle = color;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(points[0].x, points[0].y);
  for (let idx = 1; idx < points.length; idx++) ctx.lineTo(points[idx].x, points[idx].y);
  ctx.stroke();
  ctx.fillStyle = color;
  for (const pt of points) {
    ctx.beginPath();
    ctx.arc(pt.x, pt.y, 4, 0, Math.PI * 2);
    ctx.fill();
  }
}

export function drawMiniCharts(ctx) {
  miniBox(ctx, 128, 232);
  miniBox(ctx, 385, 227);
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillStyle = PALETTE.redDeep;
  ctx.font = `bold 14px ${FONT_DATA}`;
  ctx.fillText('HEEL °', 138, 496);
  ctx.fillStyle = PALETTE.windTeal;
  ctx.fillText('WIND kt', 395, 496);
  miniLine(ctx, [{ x: 150, y: 514 }, { x: 244, y: 502 }, { x: 338, y: 524 }], PALETTE.redDeep);
  miniLine(ctx, [{ x: 400, y: 525 }, { x: 497, y: 525 }, { x: 590, y: 520 }], PALETTE.windTeal);
  ctx.font = `12px ${FONT_DATA}`;
  ctx.fillStyle = PALETTE.redDeep;
  ctx.fillText('14', 146, 536);
  ctx.fillText('9', 334, 544);
  ctx.fillStyle = PALETTE.windTeal;
  ctx.fillText('14', 396, 543);
  ctx.fillText('18', 584, 512);
}
