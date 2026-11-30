// Canon voyage state. One run, four phases; every number the brief fixes lives
// here and nowhere else, so a screenshot preset and a live key run agree.
// Gold 1240 -> 1060 -> 2460 -> 2860. Heel 14 -> 20 -> 9. Ballast 44t -> 60t.
export function freshVoyage() {
  return {
    phase: 'sail', gold: 1240, cacao: 12, powder: 8, crew: 24, hull: 100,
    heel: 14, speed: 9.2, windDir: 'NW', windKt: 14, reload: 3.6, kills: 0,
    ports: 1, ballast: 44, ballastMax: 120, pick: 'cacao', bought: false,
    firedBefore: false, dumped: false, struck: false, enemyHull: 100,
  };
}

export function ballastPercent(voyage) {
  return Math.round((voyage.ballast / voyage.ballastMax) * 100);
}

// The four screenshot presets: exact post-action states, not fresh renders.
export function presetVoyage(shotNumber) {
  const voyage = freshVoyage();
  if (shotNumber === 2) {
    voyage.phase = 'port';
    return voyage;
  }
  if (shotNumber === 3) {
    voyage.phase = 'battle';
    voyage.gold = 2460;
    voyage.cacao = 18;
    voyage.powder = 6;
    voyage.hull = 31;
    voyage.heel = 9;
    voyage.speed = 8.4;
    voyage.windDir = 'W';
    voyage.windKt = 18;
    voyage.reload = 4.1;
    voyage.kills = 1;
    voyage.ports = 2;
    voyage.ballast = 60;
    voyage.bought = true;
    voyage.firedBefore = true;
    voyage.dumped = true;
    voyage.struck = true;
    voyage.enemyHull = 42;
    return voyage;
  }
  if (shotNumber === 4) {
    const battle = presetVoyage(3);
    battle.phase = 'tally';
    battle.gold = 2860;
    return battle;
  }
  return voyage;
}

// --- live-key transitions (the same numbers as the presets) ---

export function sailOnward(voyage) {
  if (voyage.phase === 'sail') voyage.phase = 'port';
  else if (voyage.phase === 'port' && voyage.bought) voyage.phase = 'battle';
  else if (voyage.phase === 'battle' && voyage.struck) voyage.phase = 'tally';
}

export function choosePick(voyage, pickName) {
  if (voyage.phase !== 'port') return;
  voyage.pick = pickName;
}

export function buyPick(voyage) {
  if (voyage.phase !== 'port' || voyage.bought) return;
  if (voyage.pick === 'cacao') {
    voyage.gold -= 180;
    voyage.cacao += 12;
    voyage.heel = 20;
    voyage.speed = 7.8;
  } else if (voyage.pick === 'powder') {
    voyage.gold -= 140;
    voyage.powder += 8;
    voyage.reload = 1.6;
    voyage.heel = 17;
  } else {
    voyage.gold -= 200;
    voyage.crew += 6;
    voyage.reload = 2.6;
    voyage.speed = 9.8;
  }
  voyage.bought = true;
}

export function fireCannon(voyage) {
  if (voyage.phase !== 'battle') return;
  if (!voyage.dumped) {
    voyage.firedBefore = true;
    voyage.hull = 31;
    return;
  }
  voyage.struck = true;
  voyage.kills = 1;
  voyage.enemyHull = 42;
  voyage.gold += 1400;
  voyage.reload = 4.1;
  voyage.ports = 2;
}

export function dumpBallast(voyage) {
  if (voyage.phase !== 'battle' || voyage.dumped) return;
  voyage.dumped = true;
  voyage.ballast = 60;
  voyage.cacao = Math.max(0, voyage.cacao - 6);
  voyage.powder = Math.max(0, voyage.powder - 2);
  voyage.heel = 9;
  voyage.speed = 8.4;
  voyage.windDir = 'W';
  voyage.windKt = 18;
}

export function settleTally(voyage) {
  if (voyage.phase !== 'battle' || !voyage.struck) return;
  voyage.phase = 'tally';
  voyage.gold = voyage.gold + 640 - 240;
}
