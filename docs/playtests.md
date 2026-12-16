# First playtest and repeatable scenarios

**English** · [Русский](ru/playtests.md) · [Design guide](README.md)

[Overview](game-design.md) · [Simultaneous turns](turn.md) · [Options](options.md) · [Balance](balance.md) · [Races](races.md)

**Status.** Proposed scope for the first playtest, written before implementation. Predictions and model results are listed separately. No game tests have run.

## One board, one turn

Use a 5 × 5 board with columns A–E from left to right and rows 1–5 from top to bottom. Reset it before each scenario. Each path starts on the unit’s initial cell. All other cells are empty. Leave matchmaking, squad purchases and visual polish for later.

Keep the starting state, both locked plans, the rule version and the expected outcome together. Record each step, the final board and what each player can see. Use the same coordinates for both plans.

## Invariants across rule changes

- **Symmetry.** Replay each turn with the plans submitted in reverse order, then shuffle the order in which units are processed. In a separate run, swap sides and rotate the board and plans 180°. After undoing that transformation, positions, damage and each player’s view must match the original.
- **Fog.** Player 1’s automated unit at C4 can see B2. Its script moves to D4 if B2 is occupied. Player 2’s unit waits at B2, hidden from player 1. Assume movement reveals only the cells traversed. The unit moves to D4. Player 1 sees the path, while B2 stays hidden even in the replay.

## Predictions under the proposed turn rules

Use the [movement and damage proposal](turn.md). For the [area test](turn.md#area-effects), mark C3 with an effect that can hit either side. Run each timing separately.

| Case | Player 1 plan | Player 2 plan | Expected outcome |
| --- | --- | --- | --- |
| Gridlock | C4 → C3 (fallback D4), C5 → C4 | B3 → C3, D3 → C3, A1 → A2 | Three units contest C3 and stop. C4 remains occupied, so the follower stays on C5. Only A1 → A2 succeeds on the first step. |
| Area timing | B3 → C3 → D3, C5 → C4 → C3 | C3 → D3 → E3 | At start, hit the unit from C3. On entry, hit the units from B3 and C5 on successive steps. At finish, hit only the unit from C5. |
| Damage exchange | Unit at C3 attacks D3 | Unit at D3 attacks C3 | Both attacks are lethal. Both land before losses are applied. Both units die. |

## C3

**Question.** Does a fallback cell help a squad get through a blockage? Use the gridlock above. Keep the two plans and the first step identical. Change only [MOVE-10](conflicts.md#move-10).

| Check | Expected outcome |
| --- | --- |
| First step in both versions | Under [MOVE-01](conflicts.md#move-01), C3 stays empty. C5 cannot enter C4. A1 reaches A2. |
| A · Stop | No one else moves. |
| B · Free fallback | On step two, C4 moves to D4. C5 stays put because it has no fallback. |
| B · Two fallback orders | Give the unit at D3 the same fallback, D4. On step two both stop. D4 stays empty. Neither gets a third try. |
| B · Hidden occupant | Go back to one fallback. Put a stationary, hidden opponent on D4. The planning hints stay the same. The unit at C4 cannot enter D4. The replay must not reveal the opponent. |

**Movement model results.** A separate model reproduced the predicted positions for both options. When two units tried to enter D4 on the second step, both stayed put. When D4 was occupied, the attempt also failed. Swapping sides preserved the outcome. The model did not test planning hints, fog of war or replay clarity.

**Check the explanation.** Hide B3 and D3 from the first player. Their unit on C5 can see that its ally stayed on C4. Ask why C5 stopped. “C4 was still occupied” is enough. Showing the number or positions of the hidden units would reveal too much.

**Record the result.** For each version, record the positions after each step and what the players could explain. Also measure planning time and how often the same blockage recurs. We haven’t tested these choices with players yet.

## Orc groups and hordes

Test how a unit’s health and the presence of other Orcs affect its attack. Keep the target, distance and order fixed. Run the same group through four cases.

| Group condition | Alone | In a horde |
| --- | --- | --- |
| Full health | Record the original attack power | Identify the advantage the horde gives the group |
| After taking damage | The group deals less damage than at full health | Check the loss of attack power with the same neighbors. Record separately whether their strength changed. |

If neighbors also lost strength, check how the game calculates [horde strength](races.md). Repeat with an individual fighter who lacks this trait under the same conditions.

## When preset storage is ready

- **Saved presets.** Save a squad preset and a script for each starting race. Add a fourth race without changing existing costs. At the same budget, all three presets must still load with the original units, skills and scripts. The fourth race must also be selectable.
