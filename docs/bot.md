# Playing against a bot

**English** · [Русский](ru/bot.md) · [Development stages](README.md#development-stages)

**Stages 2 and 3.** The bot plays one side of a local match. It gives orders to manual units. [Automated units](game-design.md#unit-control-and-fog-of-war) with individual scripts come later.

## First playable match

The [browser match](../src/scenarios/skirmish.ts) uses a **7 × 7 board with three fighters and an HQ per side**. You play South, the blue Humans at the bottom of the [screen](screen.md). The bot plays North, the red Orcs. Both squads use the same rules. Race affects appearance only.

| Side | HQ | Fighters |
| --- | --- | --- |
| North | D1 | B2, D3, F2 |
| South | D7 | B6, D5, F6 |

By default both sides see the whole board. In [fog of war](fog.md), the bot plans from its own view. In both modes it locks its plan before you start editing yours. It never sees your orders, drafts or time spent planning.

Use the [browser controls](screen.md#browser-match) to give orders. Both plans resolve together under the [same rules as the recorded battle](first-battle.md#one-turn).

### A predictable first opponent

The [bot](../src/bot/planner.ts) chooses the same orders given the same view. These priorities are provisional. Each unit takes the first applicable action. Distances follow the [attack rule](first-battle.md#one-turn).

1. Attack the opposing HQ if it is in range.
2. Otherwise attack a visible enemy in range. Prefer the one closest to the bot’s HQ. Break ties from left to right, then bottom to top on the bot’s own screen.
3. Otherwise take one step closer to the opposing HQ. Prefer forward, then left, then right, then back. Avoid cells the bot sees occupied. If no such step exists, defend.

**Trial rule for scouting.** The first time the bot starts planning with no enemy fighters in sight, it queues Orbital Scan. The snapshot can affect its next plan. It never targets a fighter based on an old sighting alone.

Units cannot reserve cells. If two allies choose the same cell, the ordinary [collision rules](conflicts.md#move-01) apply.

## Checks

**Open board · 7 × 7.** On the first turn, North advances B2 → B3 and F2 → F3 while D3 attacks D5. If South skips every turn, North eliminates the squad on turn 4. If all three southern units defend every turn, the match ends in a draw at the turn limit. [Match tests](../test/session.test.ts)

**Fog · 7 × 7.** We placed a southern fighter on D5 in one test and on D6 in another. The fighter was hidden in both positions. North chose the same orders in both tests, with the Orc on D3 advancing to D4. In the [scan example](fog.md), the new sightings change the next plan. [Fog tests](../test/fog-session.test.ts)

**Regression checks · 5 × 5.** The [first battle](first-battle.md) keeps two fighters per side. The [bot tests](../test/bot.test.ts) still use this smaller board to catch changes in how the bot chooses orders.

- **Sealed plans.** B2 attacks B4 and D2 attacks D4. Both attacks hit if South skips the turn. Editing or canceling South’s orders leaves North’s targets unchanged.
- **After a retreat.** South orders B4 → B5 and D4 → D5. Both attacks miss. On the next turn the bot advances B2 → B3 and D2 → D3.
- **A full game.** If South skips every turn, North eliminates the squad on turn 2. The bot also wins after rotating the board and swapping sides.

**When setup arrives.** Give the bot the same votes, budget and deployment limits. Check a full match from the first vote. It must choose without seeing a sealed bid, hidden race or private loadout.

## Can a player outthink the bot?

This [flank](tactics.md) starts from the **5 × 5 test position**. Only South’s orders are fixed. The bot chooses North’s plan on each turn.

| Turn | South | Expected result |
| --- | --- | --- |
| 1 | B4 → C4 → C3 and D4 → E4 → E3 | Both attacks miss. The bot now sees a threat in the center. |
| 2 | C3 attacks C1. E3 → E2 → E1. | Both defenders hit C3. That unit dies but takes 2 health off the HQ. Its ally reaches the flank untouched. |
| 3 | E1 attacks C1. | Only one defender can hit E1. The attacker survives with 1 health and destroys the HQ. South wins. |

The [flank test](../test/bot.test.ts) reproduces this win with the actual bot and turn resolver.
