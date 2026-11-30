// The target: three concentric rings on the water. A red heart means the shot
// fell short; a gold heart means the AFTER arc landed dead on.
import { PALETTE, LAYOUT } from './tokens.js';

export function drawRings(ctx, hit) {
  const heart = LAYOUT.ringsCenter;
  ctx.strokeStyle = PALETTE.parchment;
  ctx.lineWidth = 2;
  for (const radius of LAYOUT.ringsRadii) {
    ctx.beginPath();
    ctx.arc(heart.x, heart.y, radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.fillStyle = hit ? PALETTE.goldArc : PALETTE.redDeep;
  ctx.beginPath();
  ctx.arc(heart.x, heart.y, 8, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.parchment;
  ctx.lineWidth = 2;
  ctx.stroke();
}
