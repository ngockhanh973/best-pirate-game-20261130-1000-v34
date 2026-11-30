// The compass: a dark face ringed in gold, cardinal letters outside it, and a
// two-tone needle — cream toward the wind, gold away. Shot 1 reads NW, shot 3 W.
import { PALETTE, FONT_DATA, LAYOUT } from './tokens.js';
import { degreesToRadians } from './geometry.js';

const LETTER_OFFSET = 66;

export function drawCompass(ctx, bearingDeg) {
  const center = LAYOUT.compassCenter;
  const radius = LAYOUT.compassRadius;
  ctx.fillStyle = '#1E1408';
  ctx.beginPath();
  ctx.arc(center.x, center.y, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.gold;
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.strokeStyle = 'rgba(242,227,194,0.35)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(center.x, center.y, radius - 12, 0, Math.PI * 2);
  ctx.stroke();
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `bold 18px ${FONT_DATA}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('N', center.x, center.y - LETTER_OFFSET);
  ctx.fillText('S', center.x, center.y + LETTER_OFFSET);
  ctx.fillText('W', center.x - LETTER_OFFSET, center.y);
  ctx.fillText('E', center.x + LETTER_OFFSET, center.y);
  const angle = degreesToRadians(bearingDeg - 90);
  const tip = {
    x: center.x + Math.cos(angle) * (radius - 14),
    y: center.y + Math.sin(angle) * (radius - 14),
  };
  const tail = {
    x: center.x - Math.cos(angle) * (radius - 14),
    y: center.y - Math.sin(angle) * (radius - 14),
  };
  const side = { x: -Math.sin(angle), y: Math.cos(angle) };
  const half = 8;
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath();
  ctx.moveTo(tip.x, tip.y);
  ctx.lineTo(center.x + side.x * half, center.y + side.y * half);
  ctx.lineTo(center.x - side.x * half, center.y - side.y * half);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.gold;
  ctx.beginPath();
  ctx.moveTo(tail.x, tail.y);
  ctx.lineTo(center.x + side.x * half, center.y + side.y * half);
  ctx.lineTo(center.x - side.x * half, center.y - side.y * half);
  ctx.closePath();
  ctx.fill();
  ctx.fillStyle = PALETTE.redDeep;
  ctx.beginPath();
  ctx.arc(center.x, center.y, 5, 0, Math.PI * 2);
  ctx.fill();
}

// Needle tip in canvas pixels, for the measure script's bearing check.
export function compassTip(bearingDeg) {
  const center = LAYOUT.compassCenter;
  const angle = degreesToRadians(bearingDeg - 90);
  return {
    x: center.x + Math.cos(angle) * (LAYOUT.compassRadius - 14),
    y: center.y + Math.sin(angle) * (LAYOUT.compassRadius - 14),
  };
}
