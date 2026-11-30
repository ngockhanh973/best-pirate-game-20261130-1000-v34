// The four shots, drawn from one voyage state and one set of modules.
// Shot 1: sail, red arc only (MISS). Shot 2: port, pick 1 of 3.
// Shot 3: battle after the dump — gold arc on target, red arc before it.
// Shot 4: the tally. No shot draws a scene of its own.
import { LAYOUT } from './tokens.js';
import { drawSky, drawMoon, drawMoonbeam } from './sky.js';
import { drawSea, drawWake } from './sea.js';
import { drawIslands } from './islands.js';
import { drawShip, drawShipName, heelStern } from './ship.js';
import { drawSloop, drawSloopName } from './sloop.js';
import { drawRedArc, drawGoldArc, drawMissMark } from './arcs.js';
import { drawRings } from './rings.js';
import { drawChart, drawTallyChart } from './chart.js';
import { drawCompass } from './compass.js';
import { drawPill, drawBanner } from './pills.js';
import { drawShipPanel, drawHelmPanel } from './panels.js';
import { drawFooter } from './footer.js';
import { drawCrates } from './crates.js';
import { drawHullScar, drawShotPenalty, drawGullrestTag, drawEnemyRange } from './labels.js';
import { drawPortShot } from './cards.js';
import { drawTallyPanel } from './tally.js';
import { drawMiniCharts } from './minicharts.js';
import { drawFrame } from './frame.js';

function drawOpenSea(ctx, voyage, bearing, nameY) {
  drawSea(ctx);
  drawMoonbeam(ctx);
  drawIslands(ctx);
  drawWake(ctx, heelStern(voyage.heel).x, heelStern(voyage.heel).y);
  drawShip(ctx, voyage.heel);
  drawShipName(ctx, 320, nameY);
  drawSloop(ctx, 910, 258, 1);
  drawSloopName(ctx, 910, 308);
  drawCompass(ctx, bearing);
  drawChart(ctx);
  drawShipPanel(ctx, voyage);
  drawHelmPanel(ctx, voyage);
}

function drawSailShot(ctx, voyage) {
  drawSky(ctx);
  drawMoon(ctx, LAYOUT.moonSail);
  drawOpenSea(ctx, voyage, 315, 560);
  drawRings(ctx, false);
  drawRedArc(ctx);
  drawMissMark(ctx);
  drawGullrestTag(ctx);
  drawHullScar(ctx);
  drawPill(ctx, 195, 140, 355, 34, 'ARC BENDS WITH HEEL — MISS', 18);
  drawEnemyRange(ctx, 'ENEMY 2.1 nm');
  drawFooter(ctx, voyage, false);
  drawFrame(ctx);
}

function drawBattleShot(ctx, voyage) {
  drawSky(ctx);
  drawMoon(ctx, LAYOUT.moonSail);
  drawOpenSea(ctx, voyage, 270, 530);
  drawRings(ctx, true);
  drawRedArc(ctx);
  drawGoldArc(ctx);
  drawMissMark(ctx);
  drawGullrestTag(ctx);
  drawHullScar(ctx);
  drawShotPenalty(ctx);
  drawPill(ctx, 20, 168, 232, 36, 'BEFORE — HEEL 20° · WIDE', 15);
  drawBanner(ctx, 258, 140, 310, 52, 'DUMP CARGO TO LEVEL GUNS', 'HEEL 20° → 9° · SPEED 7.8 → 8.4 kn');
  drawPill(ctx, 195, 552, 365, 34, 'AFTER DUMP — HEEL 9° · ON TARGET', 17);
  drawEnemyRange(ctx, 'ENEMY HULL 42%');
  drawCrates(ctx);
  drawPill(ctx, 495, 652, 120, 34, '−29 ×2', 17);
  drawFooter(ctx, voyage, true);
  drawFrame(ctx);
}

function drawPortFrame(ctx, voyage) {
  drawSky(ctx);
  drawMoon(ctx, LAYOUT.moonPort);
  drawSea(ctx);
  drawPortShot(ctx, voyage);
  drawFooter(ctx, voyage, false);
  drawFrame(ctx);
}

function drawTallyFrame(ctx, voyage) {
  drawSky(ctx);
  drawMoon(ctx, LAYOUT.moonTally);
  drawSea(ctx);
  drawTallyPanel(ctx);
  drawTallyChart(ctx);
  drawMiniCharts(ctx);
  drawFooter(ctx, voyage, false);
  drawFrame(ctx);
}

export function drawShot(ctx, shotNumber, voyage) {
  if (shotNumber === 2) drawPortFrame(ctx, voyage);
  else if (shotNumber === 3) drawBattleShot(ctx, voyage);
  else if (shotNumber === 4) drawTallyFrame(ctx, voyage);
  else drawSailShot(ctx, voyage);
}
