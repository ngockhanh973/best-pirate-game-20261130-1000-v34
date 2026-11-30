// The two top panels: the ship's ledger on the left, the helm on the right.
// Both 122 tall, parchment, ink text. The crew line runs in one ink colour on
// every shot, so shot 1 and shot 3 match exactly.
import { PALETTE, FONT_DISPLAY, FONT_DATA, SHIP_NAME } from './tokens.js';

const PANEL_Y = 10;
const PANEL_H = 122;

function panelShell(ctx, x, width) {
  ctx.fillStyle = PALETTE.panelCream;
  ctx.strokeStyle = PALETTE.panelEdge;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.roundRect(x, PANEL_Y, width, PANEL_H, 10);
  ctx.fill();
  ctx.stroke();
}

function goldText(value) {
  return `GOLD ${value.toLocaleString('en-US')}`;
}

export function drawShipPanel(ctx, voyage) {
  panelShell(ctx, 20, 485);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 32px ${FONT_DISPLAY}`;
  ctx.fillText(SHIP_NAME, 40, 50);
  ctx.font = `bold 26px ${FONT_DISPLAY}`;
  ctx.fillText(goldText(voyage.gold), 40, 86);
  ctx.font = `14px ${FONT_DATA}`;
  ctx.fillText(`HULL ${voyage.hull}%`, 40, 114);
  const barX = 135;
  const barY = 100;
  const barW = 95;
  ctx.strokeStyle = PALETTE.ink;
  ctx.lineWidth = 1.5;
  ctx.strokeRect(barX, barY, barW, 14);
  ctx.fillStyle = voyage.hull > 50 ? PALETTE.hullGreen : PALETTE.redDeep;
  ctx.fillRect(barX + 1, barY + 1, (barW - 2) * (voyage.hull / 100), 12);
  ctx.fillStyle = PALETTE.ink;
  ctx.fillText(`CREW ${voyage.crew} · CACAO ${voyage.cacao} · POWDER ${voyage.powder}`, 265, 114);
}

export function drawHelmPanel(ctx, voyage) {
  panelShell(ctx, 830, 430);
  ctx.fillStyle = PALETTE.ink;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = `bold 24px ${FONT_DISPLAY}`;
  ctx.fillText(`HEEL ${voyage.heel}°`, 850, 42);
  ctx.fillText(`SPEED ${voyage.speed.toFixed(1)} kn`, 850, 72);
  ctx.fillText(`WIND ${voyage.windDir} ${voyage.windKt} kt`, 850, 102);
  ctx.font = `15px ${FONT_DATA}`;
  ctx.fillText(`Reload ${voyage.reload.toFixed(1)}s · Kills ${voyage.kills} · Ports ${voyage.ports}/6`, 850, 124);
}
