// Boot: one 1280x800 canvas, one voyage, four shots.
// ?shot=1..4 renders that shot's preset for screenshots; with no query the
// game opens live on the sail shot and the keys drive the voyage.
// window.__tide exposes the live state for the probe (phase, gold, canon).
import { VIEW_WIDTH, VIEW_HEIGHT } from './tokens.js';
import { freshVoyage, presetVoyage } from './state.js';
import { drawShot } from './shots.js';
import { bindKeys } from './input.js';

const canvas = document.getElementById('sea');
canvas.width = VIEW_WIDTH;
canvas.height = VIEW_HEIGHT;
const ctx = canvas.getContext('2d');

const params = new URLSearchParams(window.location.search);
const shotParam = Number(params.get('shot') || 0);
const shotNumber = shotParam >= 1 && shotParam <= 4 ? shotParam : 1;
const voyageRef = { current: shotParam ? presetVoyage(shotNumber) : freshVoyage() };

function renderShot() {
  const voyage = voyageRef.current;
  const shown = voyage.phase === 'port' ? 2 : voyage.phase === 'battle' ? 3 : voyage.phase === 'tally' ? 4 : 1;
  drawShot(ctx, shown, voyage);
  window.__tide = {
    phase: voyage.phase,
    shot: shown,
    gold: voyage.gold,
    cacao: voyage.cacao,
    powder: voyage.powder,
    crew: voyage.crew,
    hull: voyage.hull,
    heel: voyage.heel,
    speed: voyage.speed,
    windDir: voyage.windDir,
    windKt: voyage.windKt,
    kills: voyage.kills,
    ports: voyage.ports,
    ballast: voyage.ballast,
    struck: voyage.struck,
    errors: window.__tideErrors || [],
  };
}

window.__tideErrors = [];
window.addEventListener('error', (event) => {
  window.__tideErrors.push(String(event.message || event.error));
});

bindKeys(voyageRef, renderShot);
renderShot();
