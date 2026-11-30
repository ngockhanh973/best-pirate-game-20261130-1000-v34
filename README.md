# TIDEDUSK — Chart of the Six Ports

[![make.fun](https://make.fun/badge/best-pirate-game-20261130-1000.svg)](https://make.fun/c/best-pirate-game-20261130-1000)
[![rank](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v34/rank.svg)](https://make.fun/c/best-pirate-game-20261130-1000)
[![reward](https://make.fun/badge/best-pirate-game-20261130-1000/ngockhanh973/best-pirate-game-20261130-1000-v34/reward.svg)](https://make.fun/c/best-pirate-game-20261130-1000)

A complete pirate game for the make.fun "Make the best pirate game" bounty.
Sail the **TIDE MERIDIAN** across a charted dusk sea, pick one cargo of three
at Copperlaw Reach, and settle it with cannon fire: the red arc bends wide
and misses, the gold arc bends with the heel and lands dead on the rings —
after you dump six crates overboard to level the guns.

## Play

- **WASD** — helm (trim heel, work the speed)
- **SPACE** — fire the cannon
- **C** — dump cargo to level the guns
- **1 / 2 / 3** — pick cacao, powder or crew at port
- **ENTER** — buy the pick, or settle the tally after a strike
- **D** — sail on to the next scene
- **R** — restart the voyage

The canon, in gold: 1,240 → 1,060 (−180 cacao) → 2,460 (+1,400 prize) →
2,860 (+640 cargo −240 wages). Heel 14° → 20° → 9°. Ballast 44t → 60t of
120t. One ship, one enemy sloop, six ports, one chart.

## Shots

1. **Sail** — the miss: only the red arc flies, the gold arc stays ashore.
2. **Port** — pick 1 of 3 at Copperlaw Reach.
3. **Battle** — before and after the dump: gold parabola on target.
4. **Tally** — the ledger, the chart of six ports, heel and wind.

## Run it

Serve `game/` with any static server and open `game/index.html`, or run
`node serve.ts` from the kit starter layout. `?shot=1..4` opens that shot's
preset directly. No network, no build step, no dependencies.

## Hand in

`main.ts` (Node 22, standard library only) copies `game/` and `screenshots/`
to the output directory and writes `dossier.json` with
`vendor/makefun-game.ts`, the kit library, unchanged.
