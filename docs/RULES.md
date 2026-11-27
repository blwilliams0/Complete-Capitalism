# Complete Capitalism: Current Rules & Design Spec

*Living spec. This is the cache of every design decision in the playable prototype, updated each time the rules change. The original archive (`Complete_Capitalism_Game_Design_Archive.docx`) holds the earlier brainstorm and history. Where they differ, this file reflects what the prototype currently does.*

**Prototype (latest, private):** https://claude.ai/artifact/BmZumdkt7h9TjwuTs4wvdi · public v8: https://claude.ai/artifact/5ykudKuXLBYVtQiiaHTjkn
**Last updated:** November 24, 2026 (prototype version 10.1)

All numbers are placeholders tuned by automated AI-vs-AI test games. They have not yet been tuned by human playtesting.

---

## 1. Goal and victory

- **Megacorp line:** reach a **$1T market cap**. The goal never changes; only game speed does.
- **Market cap** = cash + asset value + stakes in Crook Companies + (earnings per round × multiple).
  - Multiple = 12 + 0.3 per brand point. Marketing firms get +4 ("investors buy the story").
  - So brand raises your valuation, not just your sales.
- **Buy the City:** own the Police Department, Hospital Network and Water Utility, then buy the **City Charter ($250B, fixed price)**. Holding it at the end of a round wins outright, before any other check.
- **Victory rule options** (chosen at setup; the archive's open question, kept testable):
  - *Shared megacorps:* everyone at or above $1T at round end wins together.
  - *Single megacorp:* richest firm past $1T wins alone.
  - *Last solvent:* survive; bankruptcy and buyouts decide it.
- **Round limit:** 40. At the limit, the highest market cap wins.

## 2. Game speed (3 settings)

| Speed | Asset returns | Typical rounds to $1T (AI test games) |
|---|---|---|
| Fast | ×1.3 | ~15 |
| Standard | ×1.0 | ~19 |
| Slow | ×0.7 | ~24 |

**Income ceiling:** a leading firm peaks around **$35–50B per round**. Nobody approaches $1T in income.

## 3. Setup

- You play one company against 3 AI firms.
- Each firm starts with **$80M cash**, a Corner Store Chain and a Warehouse District. Military firms also start with Security Contractors.
- Three Crook Companies start in the city, each with Might 1–2 and one desirable asset.

**Core Strengths** (the long-term vision is ~80):

| Strength | Start | Perks |
|---|---|---|
| Marketing | Brand 6, Ad power 2 | Brand adds 3.5% income per point (others get 1.5%). +4 market-cap multiple. Marketing assets 15% off. Charges other firms when its campaigns cut Unrest. |
| Military | Brand 3, Might 2, Detection 2 | Security assets 20% off, and they earn security-contract income (half the normal tier return). Take It costs 15% less Might. Can impose and sell martial law. |
| Commercial | Brand 4, Detection 1 | All income +5%. Technology 15% off. |

## 4. Turn structure

Each firm in turn: **Income → Acquisition → Negotiation → Execution**. Then for the whole table: **City Reaction → Upkeep**. First player rotates each round.

## 5. Economy

- **Asset returns by tier** (income per round as a share of cost, before modifiers): Local 70%, Regional 65%, Conglomerate 60%, Megacorp 50%.
- **Type factors:** Tech ×1.15, Energy ×1.1, Property ×1.0, Personnel ×0.9, Marketing ×0.6, Security ×0.5. Lower-earning types carry other powers.
- **Income modifiers:**
  - Brand.
  - Labor policy: Fair −10% and +1 brand per round; Exploit +35% with a growing exposé risk.
  - Boom/bust: ±15%, rolled each round.
  - Executive loss: −30% for 2 rounds.
  - UNREST round: income halved.
  - Game speed.
- **Upkeep** is never reduced. It covers security assets, reliable public services, and slots used over the cap.
- **Debt:** if cash goes negative, assets are liquidated at 50%, smallest first. A firm is out only when nothing is left.
- **Selling:** any asset sells for 60% of cost.
- **Scaled costs:** fixed fees (campaigns, bribes, fines, deals, crook prices) scale with the *weakest* firm's book value. That keeps a struggling firm from being crushed by the leader's economy.

### Building slots
Slots start at **9** and grow by **1 every other round**, to a maximum of **19**. When you are full, sell small holdings to trade up a tier.

### Brand cap
Brand cap starts at **10** and grows by 1 every other round to **20**. Brand assets raise it further, to an absolute maximum of **25**:
- +1: Media Holdings, Regional Media Group, Influencer Empire, Hospital Network, Shadow Government Liaison
- +2: Global Ad Network, Social Platform
- +3: Planetary Media Conglomerate

## 5b. How the math works (why these numbers)
- **Market cap growth ≈ asset return rate.** Reinvested income grows your book value, and each new asset also adds its income × the multiple. So cap grows at roughly the effective return per round.
- Start cap is ~$0.4B, so reaching $1T is a ~2,500× climb. At an effective ~45% per round that takes ~19 rounds (Standard).
- **Income at the finish self-limits.** At $1T, cap = book + multiple × income. With a ~18× multiple and ~50–60% returns, income works out to ≈ $1T × r ÷ (1 + 18r) ≈ **$45–52B**, whatever the speed. Faster speeds shorten the game without inflating income.
- **Might has a price.** Each tier's security assets set the market price of one point of Might: Local ~$6M, Regional ~$36M, Conglomerate ~$178M, Megacorp ~$5.7B. Take It, hiring guns, renting a crew's muscle and crew buyouts are all priced off this. Lost Might is rehired at the price of the tier where it was lost (Might lost seizing a Local asset costs ~$6M a point to replace, even after you grow), so Might is a currency that can't be used to skip saving.

## 6. Asset decks
Four decks. Each board shows 5 cards and refreshes as cards are bought or taken. **The 5th card on every board is always a security asset**, so military options always appear.

### Tier 1: Local (unlocks at start)

| Asset | Type | Cost | Income/round | Other effects | Flavor |
|---|---|---|---|---|---|
| Corner Store Chain | Property | $8M | $6M | — |  |
| Warehouse District | Property | $14M | $10M | — |  |
| Office Tower | Property | $24M | $17M | — |  |
| Skyline Mall | Property | $30M | $21M | — |  |
| Harbor Terminal | Property | $40M | $28M | — |  |
| Automation Suite | Technology | $20M | $16M | — | Fewer workers, more margin. |
| Predictive Pricing Engine | Technology | $32M | $26M | — | Charges each citizen what they will bear. |
| Ruthless CFO | Personnel | $10M | $6M | — | Finds money in places that were not money before. |
| PR Fixer | Personnel | $9M | $6M | Exposé shield 1 | Makes your scandals harder to prove. |
| Security Contractors | Security | $12M | — | Might +2, Detection +1, Upkeep $1M | Company logo on the vest. |
| Armed Response Battalion | Security | $24M | — | Might +4, Detection +1, Upkeep $2M | Light armor, heavy contracts. |
| Surveillance Grid | Security | $14M | — | Detection +3, Upkeep $1M | Raises Detection against assassins and saboteurs. |
| Ad Agency | Marketing | $10M | $4M | Ad power +1 | Each campaign dollar stretches further. |
| Influencer Network | Marketing | $18M | — | Ad power +2 | Ten thousand smiling strangers. |
| Media Holdings | Marketing | $30M | $13M | Ad power +2, Exposé shield 1, Brand cap +1 | You own the newsroom that covers you. |

### Tier 2: Regional (unlocks at $700M market cap)

| Asset | Type | Cost | Income/round | Other effects | Flavor |
|---|---|---|---|---|---|
| Strip Mall Portfolio | Property | $70M | $46M | — |  |
| Downtown Block | Property | $140M | $91M | — |  |
| Regional Logistics Hub | Property | $260M | $169M | — |  |
| Cloud Services Startup | Technology | $120M | $90M | — | Acquired, rebranded, squeezed. |
| Fintech Payments Platform | Technology | $220M | $164M | — | A toll booth on every transaction. |
| Lobbying Firm | Personnel | $90M | $53M | Exposé shield 1 | Makes scandals shorter and laws longer. |
| Chief Data Officer | Personnel | $110M | $64M | — | Knows what everyone wants before they do. |
| Private Security Firm | Security | $130M | — | Might +5, Detection +2, Upkeep $5M | Ex-army, on retainer. |
| Counter-Intel Bureau | Security | $120M | — | Detection +6, Upkeep $4M | Reads the mail before the assassins do. |
| Regional Media Group | Marketing | $140M | $55M | Ad power +3, Brand cap +1 | Three papers and a morning show. |
| Influencer Empire | Marketing | $200M | — | Ad power +4, Brand cap +1 | Every opinion is sponsored. |
| Drone Patrol Fleet | Security | $180M | — | Might +4, Detection +2, Upkeep $6M | Eyes on every rooftop. |

### Tier 3: Conglomerate (unlocks at $5B market cap)

| Asset | Type | Cost | Income/round | Other effects | Flavor |
|---|---|---|---|---|---|
| Entire Neighborhood | Property | $6B | $3.6B | — | Zoning, tenants and all. |
| Port Authority | Property | $1.2B | $720M | — | Every container pays rent. |
| Skyline District | Property | $9B | $5.4B | — | A skyline with your logo on it. |
| Semiconductor Fab | Technology | $1.4B | $966M | — | The chokepoint of the century. |
| Hyperscale Data Centers | Technology | $3B | $2.07B | — | Everyone's data, rented back to them. |
| Oil Refinery Complex | Energy | $900M | $594M | — | Smells like money. |
| Offshore Drilling Fleet | Energy | $4B | $2.64B | — | Beyond anyone's jurisdiction. |
| Arms Contractor | Security | $700M | $210M | Might +6, Detection +1, Upkeep $32M | Hardware that sells itself. |
| Missile Systems Division | Security | $2.5B | $750M | Might +10, Detection +2, Upkeep $125M | Defense is a growth industry. |
| Global Ad Network | Marketing | $600M | $216M | Ad power +5, Brand cap +2 | Targets the thought, not the person. |
| Social Platform | Marketing | $4B | $1.44B | Ad power +6, Exposé shield 1, Brand cap +2 | You own the conversation. |
| Regulatory Capture Team | Personnel | $450M | $243M | Exposé shield 1 | The regulators already work for you. |
| Private Army Brigade | Security | $1.5B | — | Might +9, Detection +1, Upkeep $110M | A standing army with a quarterly report. |

### Tier 4: Megacorp (unlocks at $80B market cap)

| Asset | Type | Cost | Income/round | Other effects | Flavor |
|---|---|---|---|---|---|
| Frontier AI Lab | Technology | $120B | $69B | — | Automates the people who automate the people. |
| Planetary Cloud | Technology | $60B | $34.5B | — | The internet, leased. |
| Global Oil Major | Energy | $250B | $138B | — | Governments are customers. Also shareholders. |
| Fusion Grid Holdings | Energy | $80B | $44B | — | The sun, on subscription. |
| City-State Real Estate Empire | Property | $160B | $80B | — | You do not rent a city. You own it. |
| Aerospace & Defense Prime | Security | $100B | $25B | Might +16, Detection +4, Upkeep $2B | The only customer is every government. |
| Autonomous Weapons Division | Security | $40B | $10B | Might +12, Detection +3, Upkeep $889M | Nobody to blame, nobody to bribe. |
| Planetary Media Conglomerate | Marketing | $55B | $16.5B | Ad power +8, Exposé shield 2, Brand cap +3 | The news is whatever you say it is. |
| Shadow Government Liaison | Personnel | $20B | $9B | Exposé shield 2, Brand cap +1 | A phone number that always gets answered. |
| Orbital Surveillance Network | Security | $60B | — | Might +8, Detection +8, Upkeep $1.4B | Nothing in the city happens unseen. |

### Black market (action cards; hand limit 5, at most 3 Assassins)
- **Assassin.** Targets a rival firm or a Crook boss. Roll d6 + 3 (+1 per tier you have reached) − target Detection.
  - Margin 4+: clean and secret.
  - Margin 1–3: kill, but it leaks (Unrest event).
  - Margin 0 or less: botched and public.
  - **A rolled 1 always fails.**
  - A kill cuts the target's income by 30% for 2 rounds and costs them 10% of their cash.
  - Against a Crook boss, the roll is against half the crew's Might. Success cuts their Might by 3.
- **Sabotage Crew.** Roll d6 + 2 (+1 per tier) − Detection.
  - Success knocks the target's best earner offline for 2 rounds. A narrow success gets traced.
  - Failure costs legal fees. **A rolled 1 always fails.**
- **Raid Order.** Attacker's d6 + Might vs defender's d6 + Detection + half their Might. Always adds Unrest (open military action).
  - Win by 3+: seize their biggest asset, or a cash haul.
  - Win by 1–2: take cash.
  - Lose: casualties cost money and brand.
  - **Each attacker may raid a given rival only once per round.**
- Buying a hand card opens a confirmation showing its full rules and how many you already hold.

### Privatization auction
| Service | Owner benefits | Risk |
|---|---|---|
| Police Department | Might +2, Detection +1, contract income | Fails 5% (reliable) / 40% (squeezed) per round |
| Hospital Network | +1 brand every round, brand cap +1, contract income | Failure cannot be buried |
| Water Utility | 25% cheaper to bury news, contract income | Failure cannot be buried |
| **City Charter** | **Win condition** (§1) | Requires all three above; $250B |

- **Contract income:** 0.5% of the owner's book value per round (1% if squeezed).
- **Fees:** every other firm pays the owner a scaled fee (doubled if squeezed).
- **Upkeep:** reliable services cost upkeep and build brand every other round.

## 7. Take It (seizing assets by force)
- Costs **no money, only Might**. One seizure per turn, and only from tiers you have unlocked.
- **Might lost** = ⌈0.6 × asset cost ÷ that tier's Might price⌉ (×0.85 for Military), minimum 1. A seizure is a 40% discount versus paying cash, not a free skip.
  - Examples: a $40M Harbor Terminal costs 4 Might; a $260M Logistics Hub costs 5; a $9B Skyline District costs 31.
- **The loss is permanent.** Those troops are gone until you **hire more guns** (Execution phase), at the Might price of the tier where you lost them. Cheapest losses are replaced first.
- You can only take assets worth up to **35% of your book value**, so a small firm can't grab a prize it could never have saved for.
- The seized site is **occupied** and earns nothing the next round.
- A seizure makes the news (Unrest event, can be bribed away), and every rival trusts you less.
- **Security assets can't be stormed.** If your Might is at least 2 × (their Might + Detection) + 2, their crews **defect**: you get the asset free, lose no Might, and pay its normal upkeep (their salaries).

## 8. Negotiation and deals
Any firm can deal with any other.
- **Sell or buy an asset:** AI pricing depends on trust. Attacking a firm lowers its trust in you; fair dealing raises it.
- **Joint venture:** each side puts in 4% of the smaller firm's market cap. Each side gets a stake worth that amount, returning **30% per round**, which takes a slot.
- **Protection:** for 3 rounds you **borrow Might** from the protector, plus Detection +2, and they won't attack you.
  - Might borrowed scales with your size: **1 / 3 / 8 / 20** (Local / Regional / Conglomerate / Megacorp).
  - The lender loses the same Might for those 3 rounds and must keep at least 2.
  - Price scales with your market cap, and is higher if they distrust you.
- **Hire martial law:** a firm with Might 6+ delays riots for 2 City Reactions. It fixes nothing.
- **Back-channel offers:** AIs proactively offer protection, JVs, asset buys and martial law.
- **Burying news:** the cost can be split with rivals during City Reaction.

## 9. Execution actions
- **Ad campaign:** gives brand +1 + ½ Ad power, and may cut Unrest by 1.
  - Campaigns from all firms combined can cut **at most 3 Unrest per round**.
  - When a **Marketing firm's** campaign cuts Unrest, every other firm pays it a fee. A firm that can't afford the fee pays half of whatever cash it has.
- **Martial law:** needs Might 6. Delays riots for 2 reactions, and you can sell it as a service.
- **Hire guns:** restores Might lost to Take It.
- **Crook Companies:**
  - **Partner:** half the crew's Might counts toward your Might while partnered, and you draw its cards. Price = a base fee + renting that muscle (30% of its Might price).
  - **Invest** in a partnered crew: its Might +1, and you collect 30% of your stake per round. The stake is lost if the crew is destroyed or bought out.
  - **Buy out:** you pay 90% of their assets' value + a premium per Might + 60% of the Might price for half their soldiers. You absorb their holdings, keep half their Might **permanently**, and the crew disappears (all investors' stakes are wiped).
  - Intimidate them for tribute, or use action cards on them.

## 10. The living city: Unrest
- The track runs 0–10. Reaching 10 triggers **UNREST**:
  - Every firm makes a Riot Check: brand adds dice (best die counts), Security + Might add to the roll. Damage runs 0–25% of property value.
  - The next round's income is **halved**.
  - Crook Companies resolve their severe card text.
- Afterward the track **drops by 2**, capped at 10.
- **Each event adds at most +1 Unrest.**
- **At most 3 Unrest can land in one round**, and the third is rare (about 35% chance).
- From round 8, two city cards are drawn per round.
- **Burying news:** advertising can cancel an event, at lower cost with Ad power or the Water Utility. Burying a *real* material problem only delays it: it resurfaces next round and can't be buried again.
- **Unrest drivers:**
  - Exploitation exposés.
  - Public assassinations, botched hits, traced sabotage.
  - Raids and seizures.
  - Service failures (worse when squeezed).
  - Crook heat.
  - City cards: strikes, price spikes, water mains, blackouts, ER overflow, spills, crackdowns, fires, bankruptcies, hoarding. A charity gala eases Unrest.

## 11. Crook Companies
- Dockside Syndicate, The Velvet Cartel and Redline Couriers each hold a desirable asset.
- **Might grows by 1 every round, up to 30**, so ignoring them gets dangerous.
- They have their own deck: normal effects for partners, severe effects during UNREST (looting the least-defended firm, capped at 30% of its cash).

## 12. AI behavior (prototype opponents)
- AIs choose labor policy and service modes by strategy and current Unrest.
- They buy by expected value with a strategy bias, and trade up when slots are full.
- Military AIs seize or absorb assets often. AIs rehire lost troops when cash allows.
- They buy hand cards, campaign when brand is low or Unrest is high, and impose martial law.
- They partner with, invest in and buy out crews, and pay to bury their own scandals.
- An AI holding all three services saves up to buy the City Charter.

## 13. Interface
- Glass war-room console over a painted night city: frosted indigo panels, rounded cards color-coded by asset type, teal/rose/amber accents, Oxanium + Barlow + JetBrains Mono type.
- **Faces of the city:** original 3D portraits rendered on the player's device (a built-in raymarching renderer: lit, shadowed busts with hair, visors, cyber-implants, masks and hoods) for every CEO (each firm has a named CEO), every crook boss, and a citizen witness on each city event.
- **Living skyline** (painted, layered city with neon signs, rain and flying cars) as the title hero and above the Unrest gauge: the sky reddens, rooftop fires and smoke appear as Unrest climbs, and searchlights sweep under martial law.
- **Autosave** after every action and when you leave: in your browser, plus a private cloud slot.

## 14. Known balance notes (from AI test games)
- 90 AI games per speed: winners split roughly Commercial 40%, Marketing 33%, Military 27%. That's close to each strategy's share of firms; AI heuristics are crude, so human play will differ.
- Buying the City is rare in AI games. It may need a lower price or a faster route.
- The Local → Regional jump can feel like a long save.
- Not yet tuned: the 80 Core Strengths, the physical board, card art.

## 15. Ideas backlog (not yet in the prototype)
- More Core Strengths: e.g. Data Broker (sells intel decks), Defense Prime (starts with Arms Contractor access), Energy Baron (oil/fusion discounts), Platform Monopolist (fees on every firm's sales).
- Media capture: owning the Social Platform or Planetary Media Conglomerate lets you bury *other* firms' news and charge them for it.
- Shadow Government Liaison ability: cancel one Unrest event per round, or block a martial-law contract.
- Aerospace & Defense Prime / Autonomous Weapons: unlock a once-per-game "decapitation strike" on a rival HQ.
- Community intel deck: reveals black-market weapon dealers and Crook weaknesses (from the original archive).
- District map: assets live in districts, and riots and martial law apply per district.
- Human multiplayer (pass-and-play or live rooms).

## 16. Change log
- **v10.1 (Nov 24, 2026):** playtest feedback survey at game end plus a Feedback button; answers saved to the artifact's database with game stats. Planned v11 changes are in docs/ROADMAP.md.
- **v10 (Nov 13, 2026):** 3D-rendered portraits; painted skyline; full visual redesign.
- **v9 (Nov 13, 2026):** hire-guns price follows the tier where Might was lost; brighter, lower-contrast palette; CEO, crook-boss and citizen portraits; reactive skyline.
- **v8 (Nov 12, 2026):**
  - Faster pace: returns 70/65/60/50% by tier, $80M starting cash, multiple 12 + 0.3/brand, speeds ×1.3/×1.0/×0.7, round limit 40.
  - Cheaper Conglomerate assets to close the Regional → Conglomerate gap; Regional unlocks at $700M.
  - Take It rebalanced around the market price of Might: capped at 35% of book value, seized sites idle a round.
  - Security board slot on every tier; new Drone Patrol Fleet, Private Army Brigade and Orbital Surveillance Network.
  - Military security-contract income; Commercial bonus cut to 5%.
  - Crook partners lend half their Might; buyouts keep half their Might permanently.
  - Marketing fee: firms that can't pay give half their cash.
  - Calmer, low-glare palette. Old saves are not compatible.
- **v7 (Nov 11, 2026):**
  - Market-cap goal with brand-based multiple; income rescaled (peak ~$50B/round); speeds now scale returns.
  - Slots grow 9→19; brand cap 10→20, assets raise it to 25.
  - JVs scale with size at 30% returns.
  - Take It cost scales with price, losses are permanent with a Hire Guns action, and security assets defect instead of being stormed.
  - Raid once per target per round; natural 1 always fails assassinations and sabotage.
  - Crook Might grows every round to 30; City Charter win condition.
  - Card explanations on purchase; cyberpunk UI.
  - Old saves are not compatible with this version.
- **v6:** crook investing, public-service owner income, max 3 Unrest per round, hand-card confirmation, protection lends Might (1/3/8/20), autosave.
- **v5:** Unrest +1 per event; fixed $1T goal with 3 speeds.
- **v4:** Take It; four asset tiers (Local → Megacorp); M/B/T money display.
- **v3:** UNREST halves income; brand cap 15; Unrest drops 2 after a riot, capped at 10; campaign cap 3/round; marketing fees; two city cards from round 8.
- **v2–v1:** first playable prototype from the archive.
