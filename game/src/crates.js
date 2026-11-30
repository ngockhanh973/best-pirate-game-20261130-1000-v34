// The dumped cargo: six crossed crates floating off the stern, and the line
// that names them. The line stands 32 px below the crates' bottom edge.
import { PALETTE, FONT_DATA } from './tokens.js';

const CRATE_Y = 648;
const CRATE_SIZE = 34;

export function drawCrates(ctx) {
  for (let idx = 0; idx < 6; idx++) {
    const crateX = 195 + idx * 48;
    ctx.fillStyle = '#7A4A22';
    ctx.strokeStyle = '#4A2A10';
    ctx.lineWidth = 2;
    ctx.fillRect(crateX, CRATE_Y, CRATE_SIZE, CRATE_SIZE);
    ctx.strokeRect(crateX, CRATE_Y, CRATE_SIZE, CRATE_SIZE);
    ctx.beginPath();
    ctx.moveTo(crateX + 3, CRATE_Y + 3);
    ctx.lineTo(crateX + CRATE_SIZE - 3, CRATE_Y + CRATE_SIZE - 3);
    ctx.moveTo(crateX + CRATE_SIZE - 3, CRATE_Y + 3);
    ctx.lineTo(crateX + 3, CRATE_Y + CRATE_SIZE - 3);
    ctx.stroke();
  }
  ctx.fillStyle = PALETTE.parchment;
  ctx.font = `17px ${FONT_DATA}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.fillText('WRECKBELL SOUND — 6 CRATES OVERBOARD', 140, 714);
}
