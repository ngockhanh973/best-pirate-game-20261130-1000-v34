// TIDEDUSK — identity and token system for this entry.
// Dusk family, new name: tide-dark sea, plum dusk sky, ember horizon. One bold
// place only: the gold parabola in shot 3. Everything else stays quiet and
// disciplined so the chart, the arcs and the tally can be read at 300 px.
// Palette differs from the last entry (lunar cream on violet): the sky here is
// plum, the sea is ink-teal, data runs in a sans face, display in a serif face.
export const IDENTITY = 'TIDEDUSK';
export const SHIP_NAME = 'TIDE MERIDIAN';
export const ENEMY_NAME = 'CRIMSON SLOOP';

export const PALETTE = {
  seaDeep: '#0A2E33',
  seaGrid: 'rgba(242,227,194,0.07)',
  seaDash: 'rgba(120,190,180,0.28)',
  skyTop: '#2E1A4E',
  skyMid: '#6B2A52',
  skyHorizon: '#E07840',
  parchment: '#F2E3C2',
  panelCream: '#F2E3C2',
  panelEdge: '#8A6B3A',
  ink: '#241A10',
  inkSoft: '#4A3A26',
  gold: '#E8A93C',
  goldArc: '#F2B234',
  redArc: '#E04A38',
  redDeep: '#D63A2A',
  enemyDark: '#A02818',
  enemyBright: '#E85A4A',
  windTeal: '#2E7D6B',
  hullGreen: '#2E7D6B',
  chartEdge: '#8A3A2A',
  moon: '#F6EBCB',
  moonGlow: 'rgba(246,235,203,0.16)',
  beam: 'rgba(246,235,203,0.05)',
  bannerRed: '#C22E1E',
};

export const FONT_DISPLAY = 'Georgia, "Times New Roman", serif';
export const FONT_DATA = '"Trebuchet MS", Verdana, sans-serif';

export const VIEW_WIDTH = 1280;
export const VIEW_HEIGHT = 800;
export const SEA_TOP = 105;

export const PORT_NAMES = ['COPPERLAW', 'MARROW', 'GULLREST', 'SALTPIRE', 'WRECKBELL', 'BLACKTIDE'];
export const CHART_TITLE = 'CHART — 6 PORTS';
export const FOOTER_CHART = 'CHART OF THE SIX PORTS — TIDEDUSK';
export const HINT_LINE = 'WASD HELM · SPACE FIRE · C DUMP';

// Shared layout anchors (one source of truth; shots and measure agree on them).
export const LAYOUT = {
  shipStern: { x: 118, y: 548 },
  shipBow: { x: 524, y: 448 },
  ringsCenter: { x: 700, y: 355 },
  ringsRadii: [45, 85, 125],
  missMark: { x: 640, y: 120 },
  goldArcControls: { first: { x: 565, y: 260 }, second: { x: 705, y: 285 } },
  redArcControl: { x: 548, y: 235 },
  compassCenter: { x: 1030, y: 420 },
  compassRadius: 52,
  chartBox: { x: 830, y: 505, width: 430, height: 207 },
  tallyChartBox: { x: 128, y: 238, width: 484, height: 204 },
  moonSail: { x: 575, y: 60, radius: 46 },
  moonPort: { x: 75, y: 60, radius: 46 },
  moonTally: { x: 640, y: 30, radius: 40 },
  beamLeft: 748,
  beamRight: 782,
};
