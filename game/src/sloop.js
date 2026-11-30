// The enemy: a sloop with two red sails you can tell apart at a glance —
// dark red aft, bright red fore, split by the mast. Drawn at full size on the
// sail and battle shots, small on the port shot.
import { PALETTE, FONT_DISPLAY, ENEMY_NAME } from './tokens.js';

export function drawSloop(ctx, centerX, centerY, scale = 1) {
  ctx.save();
  ctx.translate(centerX, centerY);
  ctx.scale(scale, scale);
  // Aft sail, dark red.
  ctx.fillStyle = PALETTE.enemyDark;
  ctx.beginPath();
  ctx.moveTo(-14, -118);
  ctx.lineTo(-96, 6);
  ctx.lineTo(-6, 2);
  ctx.closePath();
  ctx.fill();
  // Fore sail, bright red.
  ctx.fillStyle = PALETTE.enemyBright;
  ctx.beginPath();
  ctx.moveTo(14, -118);
  ctx.lineTo(96, 6);
  ctx.lineTo(6, 2);
  ctx.closePath();
  ctx.fill();
  // Mast between the two sails.
  ctx.strokeStyle = '#3A1408';
  ctx.lineWidth = 5;
  ctx.beginPath();
  ctx.moveTo(0, 4);
  ctx.lineTo(0, -118);
  ctx.stroke();
  // Low dark hull, slightly heeled.
  ctx.fillStyle = '#33200F';
  ctx.beginPath();
  ctx.moveTo(-104, 8);
  ctx.lineTo(108, -8);
  ctx.lineTo(100, 12);
  ctx.lineTo(-96, 26);
  ctx.closePath();
  ctx.fill();
  ctx.restore();
}

export function drawSloopName(ctx, x, y, size = 19) {
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `${size}px ${FONT_DISPLAY}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText(ENEMY_NAME, x, y);
}
