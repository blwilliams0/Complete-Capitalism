# Design review (Nov 13, 2026) and decisions (Nov 24, 2026)

A review of the v10 prototype against standard game-design practice, with Blake's responses. Implementation details are in ROADMAP.md.

## Strengths to protect
- A clear goal ($1T market cap) that is easy to track.
- No player elimination: firms decline gradually, so everyone keeps playing.
- Theme and mechanics agree: burying scandals, squeezing services and selling martial law all express the satire.
- Unrest is a shared threat that gives rivals a reason to cooperate.

## Findings and decisions

| # | Finding | Decision |
|---|---|---|
| 1 | The core tension has been softened: Unrest's penalties were cut repeatedly, so exploiting the city is nearly free. | Approved. Riots stay survivable, but the culprit pays most of the damage (ROADMAP 6). |
| 2 | The game is a compounding race with a runaway leader (the round-4 leader wins 83% of sim games). | Approved. Add catch-up pressure (ROADMAP 7), plus split-cost and joint operations so players can gang up on the leader (ROADMAP 3). |
| 3 | Tiers change the size of the numbers, not the decisions. | Approved. Each tier unlocks a new action (ROADMAP 8). |
| 4 | Too many systems for the fun they add. | Approved. Remove JVs and Hire Guns; Might recovers automatically by tier; keep joint raids and deals (ROADMAP 1, 2, 9). |
| 5 | Can't be played on a table: the math needs a computer. | Going digital. A physical board is shelved. |
| 6 | The prototype can't test negotiation, its main selling point, because the AI only picks from menus. | Acknowledged. The goal is a testable digital version; human playtests via a QR code and the feedback survey. |
| 7 | Too long (~19 rounds of 6 phases). | 60-minute game: 10 rounds, 4 phases. Cut whatever is needed (ROADMAP 5). |
| 8a | Three victory rules. | Proposed: one rule (ROADMAP 11). Awaiting Blake. |
| 8b | Buying the City almost never happens. | Claude to balance: make it reachable (10–25% of games) or cut it. |
| 8c | Core Strengths are percentage bonuses. | Approved. Each Strength breaks a rule (ROADMAP 10). Military: starts with Might, and soldiers produce income (ROADMAP 4). |
| 8d | No hidden information, so negotiation has no bluffing. | Approved. Secret agendas (ROADMAP 12). |
| 8e | New players see every system at once. | Approved. Systems unlock over the first rounds (ROADMAP 13). |

## Principles for future changes
- Every rule should be explainable in one sentence. If it isn't, simplify or cut it.
- Depth comes from interaction between players, not from bookkeeping.
- Freeze features and visuals until a human playtest has run; tune from what players actually do.
- Balance with the simulator, but verify with people. Bots don't bluff, hold grudges or form coalitions.
