// Floating labels on the sail and battle shots: the hull scar, the shot
// penalty, the port name by the miss mark, and the enemy range pill.
import { PALETTE, FONT_DISPLAY, FONT_DATA } from './tokens.js';
import { drawPill } from './pills.js';

export function drawHullScar(ctx) {
  ctx.fillStyle = PALETTE.redDeep;
  ctx.font = `bold 20px ${FONT_DISPLAY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('−69', 95, 318);
}

export function drawShotPenalty(ctx) {
  ctx.fillStyle = PALETTE.redDeep;
  ctx.font = `bold 20px ${FONT_DISPLAY}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('−29', 688, 462);
}

export function drawGullrestTag(ctx) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `16px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('GULLREST', 545, 120);
}

export function drawEnemyRange(ctx, text) {
  drawPill(ctx, 640, 552, 200, 34, text, 17);
}
