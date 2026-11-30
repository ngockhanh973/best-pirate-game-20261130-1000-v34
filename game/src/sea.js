// The charted sea: deep ink-teal water, a faint chart grid and drifting dashes.
// Depth comes from three layers: the dark water, the grid, and pale wake dashes.
import { PALETTE, SEA_TOP, VIEW_WIDTH, VIEW_HEIGHT } from './tokens.js';

const GRID_STEP = 64;

// Deterministic dash field: fixed seeds, no Math.random at draw time.
const DASHES = [];
for (let row = 0; row < 11; row++) {
  for (let col = 0; col < 9; col++) {
    const seed = (row * 37 + col * 91) % 97;
    DASHES.push({
      x: 30 + col * 140 + ((seed * 13) % 70),
      y: SEA_TOP + 22 + row * 62 + ((seed * 7) % 26),
      len: 26 + (seed % 34),
    });
  }
}

export function drawSea(ctx) {
  ctx.fillStyle = PALETTE.seaDeep;
  ctx.fillRect(0, SEA_TOP, VIEW_WIDTH, VIEW_HEIGHT - SEA_TOP);
  ctx.strokeStyle = PALETTE.seaGrid;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let gx = GRID_STEP; gx < VIEW_WIDTH; gx += GRID_STEP) {
    ctx.moveTo(gx, SEA_TOP);
    ctx.lineTo(gx, VIEW_HEIGHT);
  }
  for (let gy = SEA_TOP + GRID_STEP; gy < VIEW_HEIGHT; gy += GRID_STEP) {
    ctx.moveTo(0, gy);
    ctx.lineTo(VIEW_WIDTH, gy);
  }
  ctx.stroke();
  ctx.strokeStyle = PALETTE.seaDash;
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  for (const dash of DASHES) {
    ctx.moveTo(dash.x, dash.y);
    ctx.lineTo(dash.x + dash.len, dash.y);
  }
  ctx.stroke();
}

// Pale churn trailing the stern: short strokes fanning out behind the hull.
export function drawWake(ctx, sternX, sternY) {
  ctx.strokeStyle = 'rgba(242,227,194,0.30)';
  ctx.lineWidth = 3;
  ctx.lineCap = 'round';
  ctx.beginPath();
  const offsets = [
    [-52, 22, 38], [-104, 28, 30], [-52, 46, 26],
    [0, 24, 40], [0, 38, 30],
  ];
  for (const [dx, dy, len] of offsets) {
    ctx.moveTo(sternX + dx, sternY + dy);
    ctx.lineTo(sternX + dx + len, sternY + dy);
  }
  ctx.stroke();
}
