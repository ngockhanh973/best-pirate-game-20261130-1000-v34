// Keyboard play. WASD trims the helm, SPACE fires, C dumps ballast, 1/2/3
// pick a cargo, ENTER buys or settles, D sails on, R restarts the voyage.
// The canon route is D, 1, ENTER, D, SPACE, C, SPACE, ENTER.
import {
  sailOnward, choosePick, buyPick, fireCannon, dumpBallast, settleTally, freshVoyage,
} from './state.js';

export function bindKeys(voyageRef, redraw) {
  window.addEventListener('keydown', (event) => {
    const voyage = voyageRef.current;
    const key = event.key.toLowerCase();
    if (key === 'r') {
      voyageRef.current = freshVoyage();
    } else if (key === 'd') {
      sailOnward(voyage);
    } else if (key === ' ') {
      event.preventDefault();
      fireCannon(voyage);
    } else if (key === 'c') {
      dumpBallast(voyage);
    } else if (key === '1' || key === '2' || key === '3') {
      choosePick(voyage, key === '1' ? 'cacao' : key === '2' ? 'powder' : 'crew');
    } else if (key === 'enter') {
      if (voyage.phase === 'port') buyPick(voyage);
      else if (voyage.phase === 'battle') settleTally(voyage);
    } else if (key === 'a' || key === 'arrowleft') {
      voyage.heel = Math.max(4, voyage.heel - 1);
    } else if (key === 'w' || key === 'arrowup') {
      voyage.speed = Math.min(12, +(voyage.speed + 0.2).toFixed(1));
    } else if (key === 's' || key === 'arrowdown') {
      voyage.speed = Math.max(4, +(voyage.speed - 0.2).toFixed(1));
    }
    redraw();
  });
}
