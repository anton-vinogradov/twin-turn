# First battle

**English** · [Русский](ru/first-battle.md) · [Development stages](README.md#development-stages)

**Stage 1 · recorded battle.** The [recorded plans](../src/scenarios/first-battle.ts) still check the rules below. The [browser match against a bot](bot.md) uses the same rules with a larger board and squads. This small case does not measure the length or balance of a full match.

## Replay the battle

From the repository root with Node.js 24, run `node tools/replay.ts` for English or `node tools/replay.ts --ru` for Russian. Each board shows IDs and remaining health. A cross marks an attempted step that failed. Use `node tools/replay.ts --json` to export the scenario version, initial board, rules, both locked plans and results by turn. The replay shows both sides of this open test board.

## Starting position

Use the [small board](playtests.md#small-board-tests) and the [first battle values](balance.md#first-battle-values). Coordinates stay fixed when the view rotates. North and South each have two identical manual units. The HQs stay put and block movement. All other cells are open.

| Side | HQ | Units |
| --- | --- | --- |
| North | C1 | B2, D2 |
| South | C5 | B4, D4 |

Both players see the board and health totals. Orders stay secret. The fixed squads and open board let us isolate the turn rules. The [full game](game-design.md) adds setup, fog and special abilities in later stages.

## One turn

Each surviving unit can receive one order. Apply the [timer and cancellation rules](turn.md#orders-and-the-timer). Ready locks the plan immediately. A missing order gives no bonus.

| Order | What the player selects | What to resolve |
| --- | --- | --- |
| Move | A path of cells sharing an edge, starting at the unit. Count transitions. Other units may move out of the way. | Apply the [temporary movement rules](conflicts.md#temporary-rules) with [MOVE-10 A](conflicts.md#move-10). No fallback. |
| Attack | A different cell within range. Add horizontal and vertical distance. Empty cells are legal. Intervening pieces do not block the attack. | Hit an opposing unit or HQ on that cell at the end of movement. Otherwise miss. |
| Defend | The acting unit itself. | Subtract defense once from all damage to the unit this turn, down to zero. Defense expires at the end of the turn. |

Reject paths off the board or through an HQ and orders outside the limits before confirmation. Keep the last confirmed order. A valid path can still fail during movement. Stepping out and back is legal and costs both steps.

Follow the [turn sequence](turn.md#from-plan-to-outcome) through the outcome. It covers simultaneous losses, capture and what to do on the last turn. Repeating a position does not end this test early.

## Four turns to replay

Reset once at the start. The table identifies each unit by its cell at the start of that turn. In the game the unit keeps its own ID. Each row gives two hidden plans for one shared turn. The [replay test](../test/first-battle.test.ts) checks these results.

| Turn | South | North | Expected after resolution |
| --- | --- | --- | --- |
| 1 | B4 → B3. D4 → C4 → C3. | B2 → B3. D2 defends. | Both contenders stop before B3. The other move reaches C3. |
| 2 | B4 attacks B2. C3 defends. | B2 and D2 both attack C3. | B2 and C3 each have 1 health. Defense absorbs 2 of the 4 damage on C3. |
| 3 | B4 attacks B2. C3 attacks C1. | B2 attacks B4. D2 attacks C3. | B2 and C3 die. Both defeated units still land their attacks. B4 has 1 health and the HQ on C1 has 2. |
| 4 | B4 → C4 → C3. | D2 attacks C3. | South loses its last unit on C3. North wins even though the HQ on C5 took no damage. |

## When the test passes

- Replay all four turns and compare positions, health, reasons for stops, hits and the result. Repeat the [symmetry checks](playtests.md#invariants-across-rule-changes).
- Start a separate final turn with both HQs intact and two units per side. South holds B2 and D2, North holds B4 and D4. All four attack the opposing HQ. Both fall and the result is a draw. Repeat with North defending instead. South wins on the last turn.
- Let both sides skip every turn from the starting position. Both HQs stand at the limit. The result is a draw. Starting over clears orders, damage and the result.

**Observed in the engine.** North won on turn four with 2 HQ health left. The [last-turn and draw tests](../test/outcome.test.ts) passed. The [documentation check](../test/spec.test.ts) compares both language versions of the deployment and orders with the recording. The results match the earlier model. The rules remain provisional until playtesting.
