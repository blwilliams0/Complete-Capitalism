# Roadmap: v11 "Testable build"

Goal: a 60-minute digital game that strangers can pick up from a QR code and finish, so playtest feedback is about the design and not about confusion or length.

**Status of each item:** DECIDED = Blake approved it, build it. PROPOSED = Claude's suggestion, ask Blake before building. Each item lists acceptance criteria. When you finish one, tick it and paste the before/after `npm run sim` numbers under it.

Baseline (v10, `node tools/sim.js 6 standard`, Nov 24 2026): median 20 rounds; peak income $29.5B/round; **leader at round 4 wins 83%**; City Charter wins 0%; winner share Commercial 50%, Military 33%, Marketing 17%.

---

## Balance targets (Claude owns the math)

Blake: "The balancing math is your job. If it's not reachable, change it." Don't change the $1T goal. Everything else is tunable.

| Metric (from `tools/sim.js`) | Target | v10 |
|---|---|---|
| Rounds per game (Standard) | 10 (hard limit). $1T or the Charter reached before the limit in ≥ 60% of games | median 20 |
| Peak income per round | ≤ $50B | $29.5B |
| Leader at round 4 wins | ≤ 55% (runaway check) | 83% |
| Win share per strategy | each 25–42% | 17–50% |
| City Charter wins | 10–25% of games, or cut the Charter | 0% |
| Games with at least one riot | ≥ 50% | not tracked (add the metric) |
| Real time for one human game | ~60 min (check by playing, not sim) | ~2–3 h |

Run at least 60 games per speed before calling a number final. AI behavior is crude, so treat the sim as a sanity check, not proof.

---

## 1. Remove Joint Ventures · DECIDED
Delete JVs everywhere: `makeJV`, `jvCost`, the `jv` deal type in `evalDeal`/`openDeal`/`initDeal`/`modalView`, the AI `jv` offer in `aiOffers`/`applyOffer`, and the Negotiation button. Existing JV assets disappear with the save-key bump.
- [ ] No "joint venture" text left in `index.html` (grep).
- [ ] `npm test` passes.

## 2. Remove Hire Guns; Might recovers automatically · DECIDED
Might lost to Take It comes back on its own each round. The rate rises with your tier:

| Tier | Might recovered per round |
|---|---|
| Local | 1 |
| Regional | 2 |
| Conglomerate | 3 |
| Megacorp | 5 |

Remove `hireCost`, `hireOne`, `f.drainLog`, the `hire` action and button, and the AI rehire loop in `aiTurn` (`while(f.drain>0&&f.cash>hireCost(f)*4)…`). Update the Take It help text ("Lost troops come back on their own: 1/2/3/5 per round by tier").

```js
// constants section
const MIGHT_REGEN = {1: 1, 2: 2, 3: 3, 4: 5};

// in upkeep(), inside alive().forEach(f => { ... }), next to `f.took=false;`
if (f.drain > 0) f.drain = Math.max(0, f.drain - MIGHT_REGEN[tierOf(f)]);
```
- [ ] Taking a $40M asset at Local (4 Might) is fully recovered after 4 rounds; at Regional after 2.
- [ ] No "hire" text left in the UI.

## 3. Split-cost and joint operations · DECIDED
Blake: "Split costs on raid orders and players can team up to raid. They can team up in unique ways too, like an agreement where one player sends an assassin at the same time as the other player raids the company."

**Model.** A *joint operation* is a deal made in the Deals phase and resolved in the Actions phase:
```js
// G.ops: operations agreed this round
{ id, round, target: {kind: 'firm'|'crook', id},
  members: [ {firm: 0, card: 'raid', costShare: 0.5, lootShare: 0.5},
             {firm: 2, card: 'assassin', costShare: 0.5, lootShare: 0.5} ],
  status: 'agreed'|'resolved'|'broken' }
```
- **Split costs:** members chip in for the cards the op needs by `costShare`, paid when the op is agreed. A member can contribute money instead of a card ("I pay half your Raid Order").
- **Combined raid:** attack = one die + the members' raiding Might added together. Counts as one raid per member for the once-per-target-per-round rule.
- **Synergies** (resolve in this order, all in one Actions step):
  1. Sabotage first: on success, the target's Detection −2 for the rest of the op.
  2. Assassin next: +2 to the roll because the raid draws security away. On a kill, the raid gets +2 attack (chain of command broken).
  3. Raid last. Loot is split by `lootShare`.
- **Heat:** the whole op makes **one** Unrest event. Burying it is split by `costShare`, and the blame is shared (see item 6).
- **Betrayal:** a member can pull out any time before the op resolves. Money already paid is lost, and every member's trust in the deserter drops by 3. This is deliberate: it gives the Deals phase real tension.
- **AI:** an AI joins an op proposed by the player if the target is the market-cap leader or someone it distrusts (trust ≤ −2), and it isn't the target. An AI can also propose ops to the player through the back channel.
- **UI:** a "Plan a joint operation" deal in the Deals phase (pick partner, target, cards, splits). It then shows as a card in the Actions phase with a single "Launch" button and a step-by-step result log.
- [ ] A player and an AI can split one Raid Order 50/50 and win a combined raid neither could win alone.
- [ ] Assassin + raid on the same target applies both bonuses, shown in the log.
- [ ] Backing out costs the deposit and drops trust.
- [ ] One Unrest event per op.

## 4. Military: start with Might, soldiers produce · DECIDED
Military firms start with more Might (proposed 4, tune in sim), and **every point of Might earns income** ("security contracts"). This replaces the current "military security assets earn half return" bonus in `incomeCalc`.

```js
// constants
const SOLDIER_RATE = 0.25;  // income per Might per round, as a share of the tier's Might price. Tune.
// tier from book value. Do NOT call tierOf() here: tierOf -> netWorth -> incomeCalc would recurse forever.
const tierByBook = f => { let t = 1; for (let i = 2; i <= 4; i++) if (bookValue(f) >= TIER[i].unlock) t = i; return t; };

// in incomeCalc(f, steady), replace the military clause in `base` with:
const soldiers = f.str === 'military' ? Math.round(might(f) * MIGHTPRICE[tierByBook(f)] * SOLDIER_RATE) : 0;
// add `soldiers` to base and show it as its own row ("Security contracts").
```
- [ ] Income screen shows a "Security contracts" row for Military.
- [ ] Military win share within 25–42% after tuning.

## 5. 60-minute game: 10 rounds, 4 phases · DECIDED
- `MAXR = 10`. Retune the economy so $1T is reachable around rounds 8–10. Main levers: starting holdings (consider starting firms at ~$2–5B market cap so the Local tier is a short opening, not a third of the game), `RATE`, `capMult`, the `TIER` unlocks.
- **Four phases per turn:** 1. **Market** (income is collected automatically at the start, with the labor policy as a toggle on this screen; then buy, take or sell). 2. **Deals** (trades, protection, martial law, joint operations; back-channel offers appear here instead of as a separate end-of-round phase). 3. **Actions** (cards, campaigns, crook deals, launching ops). 4. **City** (automatic: events, riots, upkeep, then the round report).
- [ ] Median sim game ends at round 9–10 with ≥ 60% reaching the goal.
- [ ] A human test game takes ≤ 60 minutes. Blake times it.

**Speed setting · PROPOSED:** with a fixed 10 rounds, change the three speeds to game length: Quick 8 rounds, Standard 10, Long 12, each retuned so $1T lands near the end. Ask Blake.

## 6. Unrest bites, and the culprit pays · DECIDED
- Track **heat**: when an event with a culprit (`ev.cul`) adds Unrest, add those ticks to `G.heat[cul]`. Joint ops split the heat across members.
- At a riot, scale each firm's property damage by its share of the heat: a firm with ≥ 40% of the heat takes double damage and −2 brand, and a firm with none takes half. Reset heat after the riot.
- Show heat on the Unrest gauge ("Who the city blames"), so exploiting the city is a visible, readable choice.
- [ ] A sim firm that exploits labor and squeezes services takes the most riot damage in ≥ 70% of riots.

## 7. Catch-up pressure · DECIDED
Target: the leader at round 4 wins ≤ 55%. Candidate levers, in the order to try them:
1. **Target the leader:** strikes and joint ops against the market-cap leader get +1 to their rolls, and Raid Orders aimed at the leader cost 25% less.
2. **The leader draws heat:** at the end of each round the leader gains +1 heat ("the press loves a villain").
3. **Diminishing returns:** income from assets beyond your N-th most valuable earns 20% less.

Use the fewest levers that hit the target, and record which ones in RULES.md.

## 8. Tiers unlock actions, not just bigger numbers · DECIDED
Each tier opens a new verb:
- **Regional → Lobbying:** once per round, pay to cancel one Unrest event aimed at you, or to block one rival purchase from the contracts board.
- **Conglomerate → Media control:** bury other firms' news and charge them for it (they can refuse and eat the Unrest). Holding the Social Platform or Planetary Media Conglomerate makes it cheaper.
- **Megacorp → Decapitation strike** (once per game, a guaranteed executive kill on a rival) and the City Charter.

Show locked verbs greyed out with "Unlocks at Regional" so players see what they're climbing toward.
- [ ] Each tier's verb is used by the AI in sim games.

## 9. Fewer systems · DECIDED in principle (cut list: PROPOSED)
Blake approved "cut or merge a third of the systems." Items 1, 2 and 5 already cut JVs, Hire Guns and the separate offers phase. Further candidates. **Ask Blake before cutting each one:**
- Crook *investing* (overlaps with partnering; fold the payout into the partner deal).
- Growing slots and brand caps (replace with one fixed cap per tier).
- Two of the three victory rules (see item 11).
- Ad power as a separate stat (merge into brand).

## 10. Core Strengths that break a rule · DECIDED
Replace percentage perks with one memorable rule-break each. Keep the numbers small.
- **Marketing:** may bury news *after* seeing the Unrest roll; collects a fee when its campaigns calm the city (already in).
- **Military:** starts with Might, soldiers produce (item 4); may raid twice per round.
- **Commercial:** may buy from the next tier's board one tier early, once per round.

## 11. One victory rule · PROPOSED
Recommendation: **first firm at or above $1T market cap at the end of a round wins, or whoever holds the City Charter. At the end of round 10 the highest market cap wins.** Drop the Shared and Last-solvent modes from setup. Ask Blake.

## 12. Secret agendas · DECIDED
At setup each player draws one hidden agenda worth a market-cap bonus at game end (for example "Own two public services: +$50B", "Never be blamed for a riot: +$40B", "Bankrupt a crook company: +$30B"). Revealed at the end. AI firms get one too. This gives deals some bluffing.

## 13. Onboarding · DECIDED
- Round 1: only the Market phase is open (a one-line tip explains it). Round 2 adds Deals; round 3 adds Actions.
- A first-time "How to win" card (three lines) before round 1.
- Every number in a tooltip says where it comes from.

## 14. Playtest analytics · DONE in v10.1
- End-of-game survey plus a Feedback button in the top bar. Answers save to the artifact's db at `feedback/<userId>`, with game stats attached (strategy, speed, rounds, won, caps, real minutes). If the player can't save (signed out), they can copy their answers.
- To read results, ask Claude in the Project to "read the playtest feedback". It queries the `feedback` collection of artifact `573464d5-1e65-4ff8-bd23-5ff0dcc8ec25`.
- Next: log how long each phase takes, to find where the 60 minutes go.

---

## Open questions for Blake
1. Speed setting: round counts (8/10/12) or remove it? (item 5)
2. Victory rule: approve the single rule in item 11?
3. Which cuts from item 9?
4. The design archive also describes a physical board. Shelved since the game is going digital-first: confirm?
