# Emberfall Vale

[![make.fun · best-open-world-game-20261224-0000](https://make.fun/badge/best-open-world-game-20261224-0000.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![rank](https://make.fun/badge/best-open-world-game-20261224-0000/lcs19920516/emberfall-vale/rank.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)
[![reward](https://make.fun/badge/best-open-world-game-20261224-0000/lcs19920516/emberfall-vale/reward.svg)](https://make.fun/bounty/best-open-world-game-20261224-0000?utm_source=github&utm_medium=readme&utm_campaign=best-open-world-game-20261224-0000)

![Emberfall Vale](screenshots/1-vale.jpg)

An original offline open-world errand adventure for the desktop browser.
The valley's five beacons have gone dark: cross meadows, pine woods, a
harbour and crystal hills on foot or by ember-scooter, run errands for six
villagers, gather 40 fallen embers, and relight every landmark — the Old
Windmill, Star Observatory, Harbour Lighthouse, Crystal Cave and Ember
Shrine — through a living day/night cycle with passing rain.

## Play

Open `game/index.html` in a desktop browser, or serve the folder:

```sh
python3 -m http.server -d game 8080
# then open http://localhost:8080
```

No network, no build step, no dependencies. Progress auto-saves to
localStorage.

## Controls

- **WASD / Arrow keys** — walk (or drive, when riding)
- **Shift** — sprint
- **E** — talk to villagers, accept/complete errands, ride/park the scooter
- **M** — big map · **P** — pause

Follow the golden ⭐ marker and the route roads between landmarks; the
minimap (top right) always shows where you are.

## The world

- A 3400×2600 valley: village, pine woods, harbour bay, crystal hills
- 5 landmarks, each with a beacon to relight, joined by dirt routes
- 6 named villagers and a 5-errand quest chain that tours the whole map
- Rideable ember-scooter parked by the shrine road
- Day/night cycle with stars, lighthouse beam at night, passing rain
- 40 collectible fallen embers, HUD quest tracker, distance marker

## Hand-in

`main.ts` (Node 22, standard library only) copies `game/` and
`screenshots/` into the output directory and writes `dossier.json` with
the vendored make.fun library in `vendor/makefun-game.ts`.

## License

MIT — see `LICENSE`. All art is drawn in code; all names are original.
