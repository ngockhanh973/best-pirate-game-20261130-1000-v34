// The player's ship: three big cream sails heeled with the wind, a dark hull
// with gold ports, and her name under the keel. Sails lean the same way as the
// deck, tops toward the bow, by exactly the voyage heel.
import { PALETTE, FONT_DISPLAY, LAYOUT, SHIP_NAME } from './tokens.js';
import { degreesToRadians } from './geometry.js';

const MASTS = [
  { frac: 0.18, height: 168 },
  { frac: 0.5, height: 190 },
  { frac: 0.82, height: 184 },
];

// The deck's slope IS the heel: the stern sits lower than the bow by
// tan(heel) over the hull's length, so a 14-degree heel and a 9-degree heel
// draw two different ships, not one ship with different sails.
export function heelStern(heelDeg) {
  const bow = LAYOUT.shipBow;
  return {
    x: LAYOUT.shipStern.x,
    y: bow.y + Math.tan(degreesToRadians(heelDeg)) * (bow.x - LAYOUT.shipStern.x),
  };
}

function deckPoint(frac, heelDeg) {
  const stern = heelStern(heelDeg);
  const bow = LAYOUT.shipBow;
  return {
    x: stern.x + (bow.x - stern.x) * frac,
    y: stern.y + (bow.y - stern.y) * frac,
  };
}

export function drawShip(ctx, heelDeg, scale = 1, originX = 0, originY = 0) {
  const heel = degreesToRadians(heelDeg);
  const leanX = Math.sin(heel);
  const leanY = Math.cos(heel);
  ctx.save();
  ctx.translate(originX, originY);
  ctx.scale(scale, scale);
  for (const mast of MASTS) {
    const base = deckPoint(mast.frac, heelDeg);
    const apex = { x: base.x + leanX * mast.height, y: base.y - leanY * mast.height };
    ctx.fillStyle = PALETTE.parchment;
    ctx.strokeStyle = PALETTE.inkSoft;
    ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(apex.x, apex.y);
    ctx.lineTo(base.x - 104, base.y - 6);
    ctx.lineTo(base.x + 12, base.y - 2);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.strokeStyle = '#5A3A22';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(base.x, base.y);
    ctx.lineTo(apex.x, apex.y);
    ctx.stroke();
  }
  // Red pennant on the middle mast.
  const midBase = deckPoint(0.5, heelDeg);
  const midApex = { x: midBase.x + leanX * 190, y: midBase.y - leanY * 190 };
  ctx.fillStyle = PALETTE.redDeep;
  ctx.beginPath();
  ctx.moveTo(midApex.x, midApex.y);
  ctx.lineTo(midApex.x + 26, midApex.y + 7);
  ctx.lineTo(midApex.x, midApex.y + 14);
  ctx.closePath();
  ctx.fill();
  // Hull: long tapered plank, stern low, bow high, following the heel.
  const stern = heelStern(heelDeg);
  const bow = LAYOUT.shipBow;
  ctx.fillStyle = '#4A2E1A';
  ctx.strokeStyle = '#2E1C0E';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(stern.x - 14, stern.y - 8);
  ctx.lineTo(bow.x + 12, bow.y - 6);
  ctx.lineTo(bow.x + 2, bow.y + 12);
  ctx.lineTo(stern.x - 6, stern.y + 16);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();
  ctx.fillStyle = PALETTE.gold;
  for (const frac of [0.22, 0.38, 0.54, 0.7, 0.86]) {
    const port = deckPoint(frac, heelDeg);
    ctx.beginPath();
    ctx.arc(port.x, port.y + 4, 4, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.restore();
}

export function drawShipName(ctx, x, y, size = 22) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold ${size}px ${FONT_DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(SHIP_NAME, x, y);
}
