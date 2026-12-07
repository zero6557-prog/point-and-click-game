[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/zero6557-prog/point-and-click-game/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/zero6557-prog/point-and-click-game/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

# The Lighthouse Keeper's Last Night

A complete, original point-and-click game in static files — no network
requests, no external images. Mara, a lighthouse keeper, stands on a
stormy cliff at dusk. The storm is coming, and no ship will find the
shore unless she lights the lamp before dark.

## How to play

- **1 — Brass Key** (on the desk): pick up the key to the lighthouse door.
- **2 — Oil Lamp** (on the shelf): take the lamp that has to outshine the storm.
- **3 — Logbook** (on the table): read what the last keeper wrote.
- **L — Lighthouse Door** (or click the door): open it and light the lamp —
  but only once you hold the key and the lamp and have read the logbook.
  Try it early and Mara will tell you what is still missing.
- **R — Restart** the night from the beginning.

Win when the beam sweeps out over the sea and the banner reads
**THE LIGHT IS LIT**. Mara's dialogue changes with everything you find.

## How to run it

Serve the `game/` folder with any static server and open it in desktop
Chrome, for example:

```sh
cd game
python3 -m http.server 8000
```

Then open http://localhost:8000 — or simply open `game/index.html` directly.

## How to hand it in (make.fun)

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

This copies `game/` and `screenshots/` into `out/` and writes
`dossier.json` there via the kit's `buildDossier`. Running it twice
produces a byte-identical `dossier.json`.

## Files

- `main.ts` — hand-in script (Node 22)
- `game/index.html` — the painted scene (inline SVG), dialogue bar, inventory
- `game/src/config.js` — tuning, dialogue lines, hotspot definitions
- `game/src/state.js` — game state and actions
- `game/src/render.js` — renders scene, dialogue and inventory from state
- `game/src/input.js` — mouse clicks and keyboard (1/2/3, L, R)
- `game/src/shots.js` — stages the three screenshot states
- `game/src/main.js` — wires everything together
- `game/src/style.css` — layout for scene, dialogue bar and inventory
- `screenshots/` — 1-start.jpg, 2-play.jpg, 3-win.jpg (1280×480)

## License

MIT — see `LICENSE`.
