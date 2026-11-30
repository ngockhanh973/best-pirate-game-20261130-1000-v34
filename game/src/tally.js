// The tally shot: the voyage ledger. Gold reconciles to the canon:
// 1,240 start −180 cacao +1,400 prize +640 cargo −240 wages = 2,860.
import { PALETTE, FONT_DISPLAY, FONT_DATA } from './tokens.js';

const LEDGER_ROWS = [
  ['START GOLD', '1,240'],
  ['PORT: CACAO', '−180'],
  ['PRIZE', '+1,400'],
  ['CARGO SOLD 18 crates', '+640'],
  ['CREW WAGES 24 hands', '−240'],
];

const NEXT_VOYAGES = [
  '1 · SAIL NORTH — ICE & IVORY',
  '2 · SAIL EAST — SPICE & STORM',
  '3 · SAIL SOUTH — WRECK & GOLD',
];

export function drawTallyPanel(ctx) {
  ctx.fillStyle = PALETTE.panelCream;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.roundRect(90, 35, 1100, 670, 14);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 44px ${FONT_DISPLAY}`;
  ctx.fillText('THE TALLY', 640, 92);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `bold 32px ${FONT_DISPLAY}`;
  ctx.fillText('GOLD 2,860', 640, 140);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.font = `bold 22px ${FONT_DISPLAY}`;
  ctx.fillText('THE VOYAGE', 128, 205);
  ctx.fillText('LEDGER', 660, 205);
  ctx.font = `16px ${FONT_DATA}`;
  ctx.fillText('Copperlaw Reach → Gullrest → Saltpire', 128, 462);
  ctx.font = `20px ${FONT_DATA}`;
  LEDGER_ROWS.forEach((row, idx) => {
    const rowY = 250 + idx * 35;
    ctx.fillText(row[0], 660, rowY);
    ctx.textAlign = 'right';
    ctx.fillText(row[1], 1150, rowY);
    ctx.textAlign = 'left';
  });
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(660, 420);
  ctx.lineTo(1150, 420);
  ctx.stroke();
  ctx.font = `bold 24px ${FONT_DISPLAY}`;
  ctx.fillText('FINAL GOLD', 660, 465);
  ctx.textAlign = 'right';
  ctx.fillText('2,860', 1150, 465);
  ctx.textAlign = 'left';
  ctx.font = `bold 20px ${FONT_DATA}`;
  ctx.fillText('HULL 31% · HEEL 20° → 9° · WIND NW 14 → W 18', 660, 505);
  ctx.fillText('NEXT VOYAGE — PICK 1 OF 3', 660, 550);
  ctx.font = `17px ${FONT_DATA}`;
  NEXT_VOYAGES.forEach((line, idx) => {
    ctx.fillText(line, 660, 585 + idx * 30);
  });
  ctx.font = `bold 20px ${FONT_DATA}`;
  ctx.fillText('PORTS 2/6 · KILLS 1 · RELOAD 4.1s', 128, 585);
}
