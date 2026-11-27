# Complete Capitalism

[![Smoke tests](../../actions/workflows/test.yml/badge.svg)](../../actions/workflows/test.yml)

A dark, satirical corporate strategy game that runs in the browser. You run a mid-sized company in a city with no regulators and race three AI rivals to a **$1T market cap**: buy the city's assets, own its police, bribe its press, and keep the city from rioting just long enough to profit.

![Gameplay: the acquisition phase, with the city unrest meter, contracts board and company dashboard](docs/screenshots/gameplay.png)

## Play it

Open `index.html` in any modern browser. There is no install and no build step. You can also serve it locally:

```
npm run serve   # then open http://localhost:8080
```

## Highlights

- **The whole game is one self-contained HTML file** (~1,900 lines of HTML, CSS and vanilla JS, no dependencies). It was built to run as a sandboxed web artifact under a strict content security policy: no network requests, no remote images, no `alert`/`confirm`. All art is generated in the page.
- **Procedural 3D portraits in a WebGL fragment shader.** Every CEO and crime boss is a raymarched signed-distance-field model (smooth-union heads, hair styles, masks, hoods, lighting) seeded per character, with an SVG fallback when WebGL isn't available.
- **Procedural skyline** drawn on a canvas, which shifts color and catches fire as city unrest rises.
- **AI opponents** use the same rule functions as the human player: buying, attacking, making deals, and sending trade offers to the player.
- **Headless test harness.** `tools/harness.js` loads the game's script into Node with a stubbed DOM and drives it through a debug hook (`window.__cc`). That makes two things possible:
  - `npm test`: a smoke test that renders every screen and plays nine complete games (3 victory modes × 3 strategies).
  - `npm run sim`: a balance simulator that plays many all-AI games and reports the metrics the design targets: game length, runaway-leader rate, win share per strategy.
- **Data-driven balancing.** The design review and roadmap ([docs/DESIGN_REVIEW.md](docs/DESIGN_REVIEW.md), [docs/ROADMAP.md](docs/ROADMAP.md)) set measurable targets from simulator output. One example: the round-4 leader wins 83% of games, and the target is ≤ 55%.
- **Save system.** A versioned `localStorage` autosave, plus an optional cloud save and in-game playtest survey when the hosting platform provides storage. Without it, the game falls back cleanly and stays fully playable.
- **A QR encoder written from scratch** in Python ([tools/qr.py](tools/qr.py)): Reed-Solomon error correction over GF(256), data placement and mask scoring, used to make playtest flyers.

![Title screen with the generated skyline and portraits](docs/screenshots/title.png)

## How it plays

Each round runs through **Income → Acquisition → Negotiation → Execution → City Reaction → Upkeep**. You pick a core strength (Marketing, Military or Commercial), buy assets from a tiered contracts board or seize them by force with **Take It**, make deals with rivals and crime syndicates, and run ad campaigns, sabotage or martial law. Every move that exploits the city raises **Unrest**. If it maxes out, the city riots, and everyone pays. Full rules: [docs/RULES.md](docs/RULES.md).

## Project layout

| Path | Contents |
|---|---|
| `index.html` | The entire game. The script is split into labeled sections: constants, state, derived stats, turn flow, economy, events, AI, deals, art, views, saving, input. |
| `tools/harness.js` | Loads the game into Node with a stubbed DOM. |
| `tools/smoke.js` | Regression test (`npm test`). |
| `tools/sim.js` | Balance simulator (`npm run sim`, `npm run sim:quick`). |
| `tools/qr.py` | QR code generator for playtest flyers (`python3 tools/qr.py "<url>"`; Pillow is needed only for the PNG output). |
| `tools/art/` | Standalone copies of the portrait shader and skyline painter. |
| `docs/` | Rules spec, design review, roadmap, screenshots. |
| `marketing/` | Flyer assets rendered from the game's art code. |

Node 18+ is required for the tools. The game itself needs only a browser.

## Development process

I designed the game and directed the implementation, using Claude Code (an AI coding agent) as a pair programmer. [CLAUDE.md](CLAUDE.md) is the working guide I wrote for the agent: architecture, hard constraints, code conventions, and a test-before-commit workflow. The design docs show the loop the project runs on: write a rule spec, set measurable balance targets, simulate, review, decide, build.

**Status:** playable prototype (v10.1). The next version, a 60-minute "testable build" for human playtests, is planned in [docs/ROADMAP.md](docs/ROADMAP.md).
