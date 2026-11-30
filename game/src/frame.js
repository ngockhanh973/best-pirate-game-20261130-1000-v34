// Foreground depth: a soft vignette that darkens the frame's edges, so the
// middle of the sea — ship, arcs, rings — reads first. Drawn last, faint.
import { VIEW_WIDTH, VIEW_HEIGHT } from './tokens.js';

export function drawFrame(ctx) {
  const shade = ctx.createRadialGradient(
    VIEW_WIDTH / 2, VIEW_HEIGHT / 2, VIEW_HEIGHT * 0.42,
    VIEW_WIDTH / 2, VIEW_HEIGHT / 2, VIEW_WIDTH * 0.72,
  );
  shade.addColorStop(0, 'rgba(6,16,18,0)');
  shade.addColorStop(1, 'rgba(6,16,18,0.22)');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, VIEW_WIDTH, VIEW_HEIGHT);
}
