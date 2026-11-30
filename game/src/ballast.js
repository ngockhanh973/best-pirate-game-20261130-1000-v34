// Ballast pill: the footer lozenge that tracks the ship's trim. Its numbers
// are live — the same ballast and heel the voyage holds, on every shot.
import { PALETTE, FONT_DATA } from './tokens.js';
import { ballastPercent } from './state.js';

export function drawBallastPill(ctx, x, y, width, height, voyage) {
  ctx.fillStyle = PALETTE.panelCream;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, height / 2);
  ctx.fill();
  ctx.stroke();
  const label = `BALLAST ${voyage.ballast}t / ${voyage.ballastMax}t · HEEL ${voyage.heel}°`;
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 16px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(label, x + 16, y + height / 2 + 1);
  const textW = ctx.measureText(label).width;
  const barX = x + 16 + textW + 22;
  const barY = y + height / 2 - 7;
  const barW = 90;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(barX, barY, barW, 14);
  ctx.fillStyle = PALETTE.gold;
  ctx.fillRect(barX + 1, barY + 1, (barW - 2) * (ballastPercent(voyage) / 100), 12);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(`${ballastPercent(voyage)}%`, barX + barW + 10, y + height / 2 + 1);
}
