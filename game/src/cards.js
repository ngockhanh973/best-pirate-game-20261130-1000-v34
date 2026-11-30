// The port shot: pick one of three cargoes. The header names the port and the
// gold on hand; each card states its price and what it does to the ship.
// CACAO starts picked, as the voyage's canon route buys cacao.
import { PALETTE, FONT_DISPLAY, FONT_DATA } from './tokens.js';
import { drawPill } from './pills.js';
import { drawShip, drawShipName } from './ship.js';
import { drawSloop, drawSloopName } from './sloop.js';

const CARDS = [
  {
    key: 'cacao', title: 'CACAO', bonus: '+12 crates', price: '−180g', x: 140,
    lines: ['HEEL 14° → 20°', 'SPEED 9.2 → 7.8 kn', 'GOLD → 1,060'],
  },
  {
    key: 'powder', title: 'POWDER', bonus: '+8 kegs', price: '−140g', x: 505,
    lines: ['RELOAD 3.6s → 1.6s', 'HEEL 14° → 17°', 'AMMO FOR 8 VOLLEYS'],
  },
  {
    key: 'crew', title: 'CREW', bonus: '+6 hands', price: '−200g', x: 870,
    lines: ['RELOAD 3.6s → 2.6s', 'SPEED 9.2 → 9.8 kn', 'WAGES +60g A VOYAGE'],
  },
];

const CARD_Y = 205;
const CARD_W = 270;
const CARD_H = 365;

function drawPickCard(ctx, card, picked, numberKey) {
  ctx.fillStyle = PALETTE.panelCream;
  ctx.strokeStyle = picked ? PALETTE.gold : PALETTE.panelEdge;
  ctx.lineWidth = picked ? 4 : 2;
  ctx.beginPath();
  ctx.roundRect(card.x, CARD_Y, CARD_W, CARD_H, 12);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 30px ${FONT_DISPLAY}`;
  ctx.fillText(card.title, card.x + CARD_W / 2, CARD_Y + 62);
  ctx.fillStyle = PALETTE.redDeep;
  ctx.font = `16px ${FONT_DATA}`;
  ctx.fillText(card.bonus, card.x + CARD_W / 2, CARD_Y + 96);
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 44px ${FONT_DISPLAY}`;
  ctx.fillText(card.price, card.x + CARD_W / 2, CARD_Y + 156);
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(card.x + 30, CARD_Y + 190);
  ctx.lineTo(card.x + CARD_W - 30, CARD_Y + 190);
  ctx.stroke();
  ctx.font = `16px ${FONT_DATA}`;
  card.lines.forEach((line, idx) => {
    ctx.fillText(line, card.x + CARD_W / 2, CARD_Y + 222 + idx * 30);
  });
  ctx.font = `14px ${FONT_DATA}`;
  ctx.fillText(`Press ${numberKey} · ENTER to buy`, card.x + CARD_W / 2, CARD_Y + 336);
  if (picked) {
    ctx.fillStyle = PALETTE.gold;
    ctx.strokeStyle = PALETTE.panelEdge;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.roundRect(card.x + 75, CARD_Y - 27, 120, 28, 14);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = PALETTE.ink;
    ctx.font = `bold 14px ${FONT_DATA}`;
    ctx.textBaseline = 'middle';
    ctx.fillText('✓ PICKED', card.x + CARD_W / 2, CARD_Y - 12);
    ctx.textBaseline = 'alphabetic';
  }
}

export function drawPortShot(ctx, voyage) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold 54px ${FONT_DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('COPPERLAW REACH', 640, 78);
  ctx.fillStyle = PALETTE.gold;
  ctx.font = `italic 20px ${FONT_DISPLAY}`;
  ctx.fillText('Cheap cacao — load deep, sell far.', 640, 112);
  ctx.font = `bold 24px ${FONT_DATA}`;
  ctx.fillText(`PICK 1 OF 3 — GOLD ${voyage.gold.toLocaleString('en-US')}`, 640, 148);
  drawPill(ctx, 890, 165, 190, 36, 'ENEMY 4.5 nm', 17);
  CARDS.forEach((card, idx) => {
    drawPickCard(ctx, card, voyage.pick === card.key, String(idx + 1));
  });
  drawShip(ctx, voyage.heel, 0.32, 138, 502);
  drawShipName(ctx, 240, 712, 20);
  drawSloop(ctx, 975, 635, 0.6);
  drawSloopName(ctx, 975, 700, 20);
  // Hold pill: the heel the pick costs, and what the hold already carries.
  ctx.fillStyle = PALETTE.panelCream;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(395, 640, 490, 58, 29);
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.ink;
  ctx.font = `bold 18px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  ctx.fillText('HEEL 14° → 20°', 640, 664);
  ctx.font = `14px ${FONT_DATA}`;
  ctx.fillText('HOLD NOW — CACAO 12 · POWDER 8 · CREW 24', 640, 688);
  drawPill(ctx, 880, 718, 180, 40, 'SAIL ON', 18);
}
