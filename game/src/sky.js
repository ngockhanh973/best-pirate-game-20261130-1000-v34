// Dusk sky: plum overhead falling to an ember horizon, fixed stars, the moon
// and its faint beam column. The beam stands clear of both cannon arcs.
import { PALETTE, SEA_TOP, VIEW_WIDTH, LAYOUT } from './tokens.js';

const STARS = [];
for (let idx = 0; idx < 46; idx++) {
  const seed = (idx * 53 + 11) % 89;
  STARS.push({
    x: (idx * 173 + seed * 7) % VIEW_WIDTH,
    y: 8 + ((idx * 29 + seed) % 82),
    radius: 1 + (seed % 2) * 0.7,
    alpha: 0.35 + ((seed % 5) / 10),
  });
}

export function drawSky(ctx) {
  const sky = ctx.createLinearGradient(0, 0, 0, SEA_TOP);
  sky.addColorStop(0, PALETTE.skyTop);
  sky.addColorStop(0.55, PALETTE.skyMid);
  sky.addColorStop(1, PALETTE.skyHorizon);
  ctx.fillStyle = sky;
  ctx.fillRect(0, 0, VIEW_WIDTH, SEA_TOP);
  for (const star of STARS) {
    ctx.globalAlpha = star.alpha;
    ctx.fillStyle = PALETTE.parchment;
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
}

export function drawMoon(ctx, moon) {
  const glow = ctx.createRadialGradient(moon.x, moon.y, moon.radius * 0.4, moon.x, moon.y, moon.radius * 2.1);
  glow.addColorStop(0, PALETTE.moonGlow);
  glow.addColorStop(1, 'rgba(246,235,203,0)');
  ctx.fillStyle = glow;
  ctx.fillRect(moon.x - moon.radius * 2.2, moon.y - moon.radius * 2.2, moon.radius * 4.4, moon.radius * 4.4);
  ctx.fillStyle = PALETTE.moon;
  ctx.beginPath();
  ctx.arc(moon.x, moon.y, moon.radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = 'rgba(138,107,58,0.35)';
  ctx.beginPath();
  ctx.moveTo(moon.x + 4, moon.y - 12);
  ctx.lineTo(moon.x + 18, moon.y + 2);
  ctx.lineTo(moon.x + 2, moon.y + 10);
  ctx.closePath();
  ctx.fill();
}

// Faint vertical light from the moon's side of the sky down the water.
// Kept at x 748-782: clear of the gold arc (ends x 700) and the red arc.
export function drawMoonbeam(ctx) {
  ctx.fillStyle = PALETTE.beam;
  ctx.fillRect(LAYOUT.beamLeft, SEA_TOP, LAYOUT.beamRight - LAYOUT.beamLeft, 400);
  ctx.fillStyle = 'rgba(246,235,203,0.04)';
  ctx.fillRect(LAYOUT.beamLeft + 10, SEA_TOP, 14, 400);
}
