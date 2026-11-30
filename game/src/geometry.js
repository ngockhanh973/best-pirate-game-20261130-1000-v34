// Small curve and angle helpers shared by the arc, ship and compass drawings.
// No drawing here: pure numbers, so the measure script can reuse the same math.
export function quadPoint(start, control, end, t) {
  const inv = 1 - t;
  return {
    x: inv * inv * start.x + 2 * inv * t * control.x + t * t * end.x,
    y: inv * inv * start.y + 2 * inv * t * control.y + t * t * end.y,
  };
}

export function quadLength(start, control, end) {
  let total = 0;
  let prev = start;
  for (let step = 1; step <= 40; step++) {
    const next = quadPoint(start, control, end, step / 40);
    total += Math.hypot(next.x - prev.x, next.y - prev.y);
    prev = next;
  }
  return total;
}

export function quadSagitta(start, control, end) {
  const chordX = end.x - start.x;
  const chordY = end.y - start.y;
  const chordLen = Math.hypot(chordX, chordY);
  let worst = 0;
  for (let step = 0; step <= 40; step++) {
    const pt = quadPoint(start, control, end, step / 40);
    const relX = pt.x - start.x;
    const relY = pt.y - start.y;
    const dist = Math.abs(chordX * relY - chordY * relX) / chordLen;
    if (dist > worst) worst = dist;
  }
  return worst;
}

export function quadApexY(start, control, end) {
  let top = Infinity;
  for (let step = 0; step <= 40; step++) {
    const pt = quadPoint(start, control, end, step / 40);
    if (pt.y < top) top = pt.y;
  }
  return top;
}

export function cubicPoint(start, first, second, end, t) {
  const inv = 1 - t;
  return {
    x: inv * inv * inv * start.x + 3 * inv * inv * t * first.x + 3 * inv * t * t * second.x + t * t * t * end.x,
    y: inv * inv * inv * start.y + 3 * inv * inv * t * first.y + 3 * inv * t * t * second.y + t * t * t * end.y,
  };
}

export function cubicLength(start, first, second, end) {
  let total = 0;
  let prev = start;
  for (let step = 1; step <= 60; step++) {
    const next = cubicPoint(start, first, second, end, step / 60);
    total += Math.hypot(next.x - prev.x, next.y - prev.y);
    prev = next;
  }
  return total;
}

export function cubicSagitta(start, first, second, end) {
  const chordX = end.x - start.x;
  const chordY = end.y - start.y;
  const chordLen = Math.hypot(chordX, chordY);
  let worst = 0;
  for (let step = 0; step <= 60; step++) {
    const pt = cubicPoint(start, first, second, end, step / 60);
    const relX = pt.x - start.x;
    const relY = pt.y - start.y;
    const dist = Math.abs(chordX * relY - chordY * relX) / chordLen;
    if (dist > worst) worst = dist;
  }
  return worst;
}

export function cubicApexY(start, first, second, end) {
  let top = Infinity;
  for (let step = 0; step <= 60; step++) {
    const pt = cubicPoint(start, first, second, end, step / 60);
    if (pt.y < top) top = pt.y;
  }
  return top;
}

export function pointDistance(first, second) {
  return Math.hypot(first.x - second.x, first.y - second.y);
}

// Bearing in degrees clockwise from north, for a needle tip relative to center.
export function bearingOf(center, tip) {
  const angle = Math.atan2(tip.x - center.x, -(tip.y - center.y));
  const deg = (angle * 180) / Math.PI;
  return deg < 0 ? deg + 360 : deg;
}

export function degreesToRadians(deg) {
  return (deg * Math.PI) / 180;
}
