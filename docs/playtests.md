# First playtest and repeatable scenarios

**English** · [Русский](ru/playtests.md)

[Overview](game-design.md) · [Simultaneous turns](turn.md) · [Options](options.md) · [Balance](balance.md) · [Races](races.md)

**Status.** Proposed scope for the first playtest, written before implementation. The outcomes below are predictions. No game tests have run.

## One board, one turn

Use a 5 × 5 board with columns A–E from left to right and rows 1–5 from top to bottom. Reset it before each scenario. Each path starts on the unit’s initial cell. All other cells are empty. Leave matchmaking, squad purchases and visual polish for later.

Keep the starting state, both locked plans, the rule version and the expected outcome together. Record each step, the final board and what each player can see. Use the same coordinates for both plans.

## Invariants across rule changes

- **Symmetry.** Replay each turn with the plans submitted in reverse order, then shuffle the order in which units are processed. In a separate run, swap sides and rotate the board and plans 180°. After undoing that transformation, positions, damage and each player’s view must match the original.
- **Fog.** Player 1’s automated unit at C4 can see B2. Its script moves to D4 if B2 is occupied. Player 2’s unit waits at B2, hidden from player 1. Assume movement reveals only the cells traversed. The unit moves to D4. Player 1 sees the path, while B2 stays hidden even in the replay.
- **Saved presets.** Save a squad preset and a script for each starting race. Add a fourth race without changing existing costs. At the same budget, all three presets must still load with the original units, skills and scripts. The fourth race must also be selectable.

## Predictions under the proposed turn rules

Use the [movement and damage proposal](turn.md). For the [area test](turn.md#area-effects), mark C3 with an effect that can hit either side. Run each timing separately.

| Case | Player 1 plan | Player 2 plan | Expected outcome |
| --- | --- | --- | --- |
| Gridlock | C4 → C3 (fallback D4), C5 → C4 | B3 → C3, D3 → C3, A1 → A2 | Three units contest C3 and stop. C4 remains occupied, so the follower stays on C5. Only A1 → A2 succeeds. |
| Area timing | B3 → C3 → D3, C5 → C4 → C3 | C3 → D3 → E3 | At start, hit the unit from C3. On entry, hit the units from B3 and C5 on successive steps. At finish, hit only the unit from C5. |
| Damage exchange | Unit at C3 attacks D3 | Unit at D3 attacks C3 | Both attacks are lethal. Both land before losses are applied. Both units die. |

## Compare two collision rules

Replay the gridlock with the same plans. The baseline ignores fallback orders. In the alternative, blocked units may try a preselected free neighbor on the next step. The unit at C4 moves to D4, while the follower at C5 has no fallback and stays put. Compare the extra movement with the time needed to specify the fallback. Check symmetry under both rules.
