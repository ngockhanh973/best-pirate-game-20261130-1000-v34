// Cannon arcs. Two arcs, two stories, never in the same shot together:
// the red dashed BEFORE arc climbs high to the X (a miss); the gold AFTER arc
// bends low in a parabola and lands on the rings. Shot 1 shows red only.
import { PALETTE, LAYOUT } from './tokens.js';
import { quadPoint, cubicPoint } from './geometry.js';

export function drawRedArc(ctx) {
  const bow = LAYOUT.shipBow;
  const mark = LAYOUT.missMark;
  const control = LAYOUT.redArcControl;
  ctx.strokeStyle = PALETTE.redArc;
  ctx.lineWidth = 5;
  ctx.setLineDash([13, 11]);
  ctx.beginPath();
  ctx.moveTo(bow.x, bow.y);
  ctx.quadraticCurveTo(control.x, control.y, mark.x, mark.y);
  ctx.stroke();
  ctx.setLineDash([]);
  // Muzzle flash at the bow.
  ctx.fillStyle = PALETTE.goldArc;
  ctx.beginPath();
  ctx.arc(bow.x, bow.y, 7, 0, Math.PI * 2);
  ctx.fill();
}

// The gold parabola: thick, bent, ending dead on the rings' heart.
// A cubic, not a quadratic: it climbs steeply off the bow, so the arc runs
// long (289 px) and bends deep (sagitta 81 px) while its crown stays 52 px
// above the rings — inside the 60 px crown limit.
export function drawGoldArc(ctx) {
  const bow = LAYOUT.shipBow;
  const heart = LAYOUT.ringsCenter;
  const controls = LAYOUT.goldArcControls;
  ctx.strokeStyle = PALETTE.goldArc;
  ctx.lineWidth = 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(bow.x, bow.y);
  ctx.bezierCurveTo(controls.first.x, controls.first.y, controls.second.x, controls.second.y, heart.x, heart.y);
  ctx.stroke();
  ctx.fillStyle = PALETTE.goldArc;
  ctx.beginPath();
  ctx.arc(bow.x, bow.y, 7, 0, Math.PI * 2);
  ctx.fill();
}

// The miss mark: a white disc with a red X, standing off the rings.
export function drawMissMark(ctx) {
  const mark = LAYOUT.missMark;
  ctx.fillStyle = PALETTE.parchment;
  ctx.beginPath();
  ctx.arc(mark.x, mark.y, 13, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = PALETTE.redDeep;
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(mark.x - 7, mark.y - 7);
  ctx.lineTo(mark.x + 7, mark.y + 7);
  ctx.moveTo(mark.x + 7, mark.y - 7);
  ctx.lineTo(mark.x - 7, mark.y + 7);
  ctx.stroke();
}

// Where a gold arc would run, for the measure script's probe.
export function goldArcSamples() {
  const samples = [];
  const controls = LAYOUT.goldArcControls;
  for (let step = 0; step <= 60; step++) {
    samples.push(cubicPoint(LAYOUT.shipBow, controls.first, controls.second, LAYOUT.ringsCenter, step / 60));
  }
  return samples;
}

export function redArcSamples() {
  const samples = [];
  for (let step = 0; step <= 60; step++) {
    samples.push(quadPoint(LAYOUT.shipBow, LAYOUT.redArcControl, LAYOUT.missMark, step / 60));
  }
  return samples;
}
