# Horse Racing Game

An interactive horse racing simulation built with **Vue 3**, **TypeScript** and **Pinia**, made for the Insider One front-end case study.

20 horses with unique colors and condition scores race across a 6-round program. Rounds run one after another with an animated track, and the results appear as each round finishes.

## Features

- 20 horses, each with a unique color and a random condition score between 1 and 100
- **Generate Program** creates a 6-round schedule. Each round has 10 randomly picked horses, at 1200, 1400, 1600, 1800, 2000 and 2200 meters.
- **Start / Pause** runs the rounds one by one with an animated track, and can pause and resume at any time
- The current round is highlighted in the program, and results are added as each round ends

## Getting started

Requires **Node.js 22.18+ or 24.12+**. The exact version is in `.nvmrc`.

```sh
nvm use          # optional, picks the version from .nvmrc
npm install
npm run dev      # http://localhost:5173
```

### Scripts

| Command | Description |
|---|---|
| `npm run dev` | Start the dev server |
| `npm run build` | Type-check and build for production |
| `npm run preview` | Preview the production build |
| `npm run test:unit` | Run unit tests with Vitest |
| `npm run test:e2e` | Run end-to-end tests with Playwright |
| `npm run lint` | Lint with oxlint and ESLint |

Before running the E2E tests for the first time, install the browsers with `npx playwright install`.

## Architecture

The code is split into layers. Each layer only depends on the layers below it.

```
src/
├── constants/      Game rules as named constants (counts, distances, speed tuning)
├── types/          Domain types: Horse, Round, RoundResult, RaceStatus
├── utils/          Generic helpers: randomInt, Fisher–Yates shuffle, distinct HSL colors
├── services/       Game logic as pure functions, with no dependency on Vue
├── stores/         Pinia stores: horses and race state
├── composables/    useRaceLoop: the requestAnimationFrame game loop
└── components/     UI components
```

- **`services/raceEngine.ts`** generates horses and schedules and calculates how far a horse moves in a frame. These are pure functions, so they can be tested without Vue or Pinia.
- **`stores/horses.ts`** owns the horses and gives fast lookup by ID.
- **`stores/race.ts`** owns the race flow: status, schedule, positions, finish order and results. Rounds and results only store horse IDs, so the horses store stays the single source of truth.
- **`composables/useRaceLoop.ts`** owns the timing. On each animation frame it passes the elapsed time to the race store. The store never reads the clock itself, which keeps it easy to test.
- **Components:** the panels (`HorseList`, `ProgramPanel`, `ResultsPanel`, `RaceTrack`) read from the stores. `RoundTable` and `TrackLane` are presentational and only receive props. `RoundTable` is reused by both the program and the results panels.

### Race state machine

```
idle ──Generate──▶ ready ──Start──▶ running ──last round ends──▶ finished
                                     │   ▲
                               Pause │   │ Start
                                     ▼   │
                                    paused
```

A single `status` field (a TypeScript union type) replaces separate booleans, so impossible combinations such as "running and finished" can't happen. Each action checks the current status first:

- **Start** works only in `ready` or `paused`.
- **Generate** is disabled only while the race is `running`. It can be used to create a new program when the race is paused or finished.

### Race mechanics

On every frame, each horse moves forward by:

```
speed (m/s) = BASE_SPEED + condition × CONDITION_SPEED_FACTOR + random jitter (±SPEED_JITTER)
distance    = speed × elapsed time
```

Horses in better condition win more often, but the jitter keeps the outcome uncertain. The animation uses **delta time**, so the race runs at the same speed on 60 Hz and 120 Hz screens. Each frame's delta is capped by `MAX_FRAME_DELTA_MS`, so horses don't jump forward after the tab has been in the background.

All tuning values live in `src/constants/race.ts`.

## Testing

- **Unit tests (Vitest):** 25 tests for the random helpers, the race engine, and both stores.
  - The random helpers are tested by properties that must always hold: ranges, uniqueness and counts.
  - `calculateStep` takes the jitter as a parameter, so tests pass `0` to get deterministic results.
  - Store tests drive the race by calling `updateHorseRacePositions` with a large time value, so a round finishes instantly without waiting for real time.
- **E2E tests (Playwright):** `e2e/race.spec.ts` covers the initial state, program generation, pause/resume, and a full 6-round race with results in order.

## Assumptions

- The brief mentions both "1 to 20 horses" and "20 horses in total". I read it as: the game always has 20 horses. `generateHorses` takes the count as a parameter, so this can be changed in one constant.
- Horses and their conditions are created once when the app loads. Generate Program creates a new schedule with the same horses.

## Known limitations and next steps

- There is no pause between rounds. The next round starts as soon as the last horse finishes.
- When two horses cross the line in the same frame, their order follows the loop order instead of the exact crossing time.
- Horses are positioned with `left`. Moving them with `transform` would avoid layout work on every frame.
- The layout targets desktop screens and is not responsive yet.
- Visual regression tests are not added yet.

## Credits

Horse icon from [Font Awesome Free](https://fontawesome.com) 7.3.1, licensed under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
