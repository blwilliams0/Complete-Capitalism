# Complete Capitalism: guide for Claude Code

A dark, satirical corporate strategy game. You run a mid-sized company in one lawless city and try to reach a $1T market cap (or buy the city) against three AI firms, while keeping the city from rioting. The owner is Blake, a business/accounting student who designs the game and knows a little Python and C++. Explain code changes in plain language.

## What's here

| Path | What it is |
|---|---|
| `index.html` | The whole game: HTML, CSS and JS in **one file**. This is what ships. |
| `docs/ROADMAP.md` | **Start here.** The decided v11 changes, in build order, with acceptance criteria. |
| `docs/RULES.md` | The rules as the current build (v10) implements them, plus every asset's numbers and the change log. |
| `docs/DESIGN_REVIEW.md` | The game-design review that led to v11, and which points Blake approved. |
| `tools/harness.js` | Loads `index.html`'s game script into Node with a stubbed DOM. |
| `tools/smoke.js` | Regression test (`npm test`). Run after every change. |
| `tools/sim.js` | Balance simulator (`npm run sim`). All-AI games; prints the metrics the roadmap targets. |
| `tools/qr.py` | Dependency-free QR encoder (byte mode, version 4-M) for flyers. |
| `tools/art/` | Standalone copies of the portrait renderer and skyline painter (also inlined in `index.html`). |
| `marketing/` | Flyer assets: QR code, skyline, portrait renders. |

## Hard constraints (the game is published as a claude.ai artifact)

- **Keep it one self-contained `index.html`.** No build step, no bundler, no npm runtime dependencies. Inline all JS and CSS.
- The page runs under a strict content security policy. Only Google Fonts (`fonts.googleapis.com` / `fonts.gstatic.com`) and pinned CDN scripts from `cdnjs.cloudflare.com` may load. **No fetch/XHR to other hosts, no remote images.** Images are generated in-page (canvas/WebGL) or are `data:` URIs.
- `alert`, `confirm`, `prompt`, `window.open` and downloads do not work. Build dialogs as in-page modals (see `modalView`).
- Optional platform features come from `await window.claude.use('db')` / `('user')`, which may resolve `null` (outside claude.ai, signed out, or in Node). Always branch on `null` and keep the game fully playable without them.
- Storage: `localStorage` autosave (key `complete-capitalism-save-v3`) plus a private cloud slot `data/users/<id>/cc-save-v3`. **Bump the version in both keys whenever the save shape or numbers change incompatibly.**
- Feedback survey answers go to the db at `feedback/<userId>` (field `entries`, last 20). The published artifact declares the db rules for this; don't rename the collection.

## How the code is organized (`index.html`, one `<script>`)

Sections are marked with `/* ---------- name ---------- */` comments:

1. **constants:** tunables (`MAXR`, `START_CASH`, `RATE`, `TIER`, `SPEED`, `CROOK_MAX`), the asset catalog `CAT`, decks, the strengths `STR`, city and crook decks.
2. **state:** the single game object `G`, `SETUP` (pre-game choices) and `UI` (modal, last message, open tab).
3. **derived stats:** pure functions: `might`, `security`, `adPower`, `bookValue`, `netWorth` (market cap), `incomeCalc`, `price`, `brandCap`, `SLOTS()`.
4. **setup, rounds and turns:** `startGame`, `beginRound`, `advance`, `endTurn`, `endOfTurns`.
5. **economy:** income, buying (`buyItem`), Take It (`takeItem`, `takeLoss`), selling.
6. **events, unrest:** `addEvent`, `bumpUnrest`, `startCity`, `processCity`, riots, crook cards, `finishCity`, `upkeep`, `checkVictory`.
7. **actions:** ad campaigns, martial law, `strike` (assassin/sabotage/raid), `crookDeal`.
8. **AI:** `aiTurn` plus helpers; offers to the player (`aiOffers`, `applyOffer`).
9. **player deals:** `evalDeal` (sell/buy/protect/jv/martial), protection loans.
10. **art:** WebGL raymarched 3D portraits (`Portraits`, `avatar`), canvas skyline (`paintSkyline`, `skyImg`), SVG fallbacks.
11. **views:** every screen is a function returning an HTML string; `render()` rebuilds `#app`.
12. **playtest feedback:** survey UI, `feedbackRecord`, `sendFeedback`.
13. **saving:** `persist`, `doSave`, `initCloud`.
14. **input:** one delegated click handler → `act(name, dataset)`. Buttons carry `data-act="..."`.
15. **debug hook:** `window.__cc` exposes `start`, `G`, `act`, `aiTurn`, `endTurn`, `render`, `SETUP` for tools. Keep it working; the tests depend on it.

Patterns to follow:
- Money is stored in **$M** (1000 = $1B). Format with `$m(n)`.
- Fixed fees scale with the economy through `K(n)` (= n × `G.U`). Use `K()` for any new flat fee.
- Log anything the player should see with `log(text, 'warn'|'bad'|'good')`. `UI.last` holds the latest feedback lines.
- AI and human share the same rule functions. A new rule must work for both, and the AI must use it.
- Escape user and AI text in views with `esc()`.

## Workflow

1. Read `docs/ROADMAP.md` and pick the next item. Do items in order unless Blake says otherwise.
2. Make the change in `index.html`.
3. Run `npm test`. It must pass.
4. If the change touches numbers, run `npm run sim` and compare against the targets in the roadmap. Tune until they're met, then record the before/after numbers in the roadmap item.
5. Update `docs/RULES.md` (the relevant section plus a change-log line). It is the source of truth for rules, so every rule change goes there.
6. Commit with a message saying what changed and why.

Preview locally with `npm run serve`, then open http://localhost:8080. WebGL portraits need a real browser. In Node the SVG fallback is used.

## Publishing

The live game is the claude.ai artifact https://claude.ai/artifact/BmZumdkt7h9TjwuTs4wvdi (private until Blake shares it). To update it, Blake gives the new `index.html` to Claude in the claude.ai Project "test" and asks to republish. That keeps the same link, so printed QR codes keep working. Never change the artifact's URL.

## Working with Blake

- He makes the design calls. You do the math and the balancing, and show him the numbers.
- Propose, don't surprise: for any rule change not in the roadmap, ask first.
- Keep explanations short and concrete. He reads diffs as an accountant, not as an engineer.
