// The charted isles: pale oval cays with three soundings each, and their names
// lettered on the water. The lower cay's name sits beneath it: the ship's
// aftermost sail covers the water above the cay, so the name goes below.
import { PALETTE, FONT_DATA } from './tokens.js';

export const MARROW_ISLE = { x: 110, y: 253, rx: 105, ry: 15 };
export const COPPER_ISLE = { x: 110, y: 621, rx: 105, ry: 15 };

function drawIsle(ctx, isle) {
  ctx.fillStyle = '#E8D9B0';
  ctx.strokeStyle = '#8A6B3A';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.ellipse(isle.x, isle.y, isle.rx, isle.ry, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#241A10';
  ctx.beginPath();
  ctx.arc(isle.x - 62, isle.y, 4, 0, Math.PI * 2);
  ctx.arc(isle.x + 62, isle.y, 4, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.arc(isle.x, isle.y, 5, 0, Math.PI * 2);
  ctx.fill();
}

export function drawIslands(ctx) {
  drawIsle(ctx, MARROW_ISLE);
  drawIsle(ctx, COPPER_ISLE);
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `17px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('MARROW CAY', 5, 224);
  ctx.fillText('COPPERLAW REACH', 5, 665);
}
