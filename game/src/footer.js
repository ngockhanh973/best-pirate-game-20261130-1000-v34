// Footer: the key hint line, then the identity pill and the live ballast pill.
// The identity pill's text starts 16 px inside its left edge.
import { PALETTE, FONT_DATA, FOOTER_CHART, HINT_LINE } from './tokens.js';
import { drawBallastPill } from './ballast.js';

export function drawHintLine(ctx) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `15px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(HINT_LINE, 20, 730);
}

export function drawFooter(ctx, voyage, struck) {
  drawHintLine(ctx);
  ctx.fillStyle = PALETTE.panelCream;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(20, 740, 395, 38, 19);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 16px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  ctx.fillText(FOOTER_CHART, 36, 760);
  drawBallastPill(ctx, 430, 740, 440, 38, voyage);
  if (struck) {
    ctx.fillStyle = PALETTE.panelCream;
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(880, 740, 380, 38, 19);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 16px ${FONT_DATA}`;
    ctx.textAlign = 'center';
    ctx.fillText('STRUCK — PRIZE +1,400g', 1070, 760);
  }
}
