// Pills: the cream lozenges that carry the game's short sentences. One helper,
// one look: parchment fill, ink border, centred sans text.
import { PALETTE, FONT_DATA } from './tokens.js';

export function drawPill(ctx, x, y, width, height, text, size = 17, bold = true) {
  ctx.fillStyle = PALETTE.panelCream;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, height / 2);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `${bold ? 'bold ' : ''}${size}px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, x + width / 2, y + height / 2 + 1);
}

export function drawBanner(ctx, x, y, width, height, firstLine, secondLine) {
  ctx.fillStyle = PALETTE.bannerRed;
  ctx.strokeStyle = '#7E1A0E';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, y, width, height, 8);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = '#FBEED3';
  ctx.font = `bold 15px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(firstLine, x + width / 2, y + height / 2 - 10);
  ctx.font = `15px ${FONT_DATA}`;
  ctx.fillText(secondLine, x + width / 2, y + height / 2 + 11);
}
