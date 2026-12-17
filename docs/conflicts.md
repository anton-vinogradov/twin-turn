# Resolving conflicting orders

**English** · [Русский](ru/conflicts.md) · [Design guide](README.md)

[Both sides act at once](game-design.md#simultaneous-turns). That principle leaves several outcomes possible when orders conflict. We decide each case separately. The section containing a rule tells you its status.

## Permanent rules

We haven’t adopted a specific collision outcome yet. Once we do, its example will be a check for every change that could affect it.

## Temporary rules

For the [first battle](first-battle.md), use **MOVE-01 through MOVE-09 and option A of [MOVE-10](#move-10)**. The first failed step ends that unit’s move. Test option B separately on the [same board](playtests.md#c3).

**Before lock-in.** Reject paths through known barriers or off the board. A path can include an occupied cell. Whether its occupant leaves becomes clear during movement. In tests with fog, hidden obstacles must have no effect on planning hints.

**How to resolve one step.** Each unit occupies one cell. Adjacent cells share an edge. Apply the same rules to allies and opponents.

1. Use the board at the start of the step to collect the next move of every unit still following a path. All other units stay put.
2. Stop moves off the board or into impassable cells. From the original attempts to enter passable cells, identify all contested destinations and direct swaps. Stop every participant. If one also stops for another reason, the original contest still stands.
3. Stop any unit trying to enter the cell of a unit that is staying put. Repeat this check until no more units stop.
4. Apply all remaining moves together. Use [MOVE-10](#move-10) for blocked units. Start another step if any moves remain.

**Check after each step.** No cell holds more than one unit. Each unit either stayed put or entered the passable adjacent cell it chose for this step. Shuffling the orders leaves the positions and the set of blocked units unchanged.

When a unit is part of both a contest and a swap, report the contested cell as its reason for stopping. Both conflicts still block movement.

### MOVE-01

**Who gets a contested cell?** If two or more units try to enter it on the same step, none enters. Each stays where it started that step. Numbers give neither side priority. The occupant of the contested cell can still leave if its own move succeeds.

Try C4 → C3 against B3 → C3. C3 stays empty. Then add a third contender, a follower and an unrelated move in the [C3 scenario](playtests.md#c3). [MOVE-10](#move-10) determines whether a blocked unit can move again.

### Other movement cases

Each row describes one step except the example of paths crossing on different steps.

| ID | Situation | Expected outcome |
| --- | --- | --- |
| MOVE-02 | The unit ahead stays in place or cannot leave. | Its follower stops. The blockage travels back along the line. In the [C3 scenario](playtests.md#c3), C5 cannot enter C4. |
| MOVE-03 | A single unit tries to enter a free, passable cell. | It moves. A1 → A2 succeeds even during the [gridlock](playtests.md#c3). |
| MOVE-04 | Two units try to swap C3 and C4. | Both stop. |
| MOVE-05 | A unit successfully vacates a cell. Exactly one other unit tries to enter it on the same step. | The second unit enters the vacated cell. For example, B3 → C3 and C3 → D3 both succeed. |
| MOVE-06 | A line of units ends at a free cell. No one else contests the cells. | The whole line advances. A3 → B3, B3 → C3 and C3 → D3 all succeed. |
| MOVE-07 | Units form a loop of four or more cells with no competing moves. | Everyone moves. Try four units moving one step around B2 → C2 → C3 → B3 → B2. |
| MOVE-08 | Two routes use the same cell on different steps. | Both pass if the cell clears in time. Try B3 → C3 → D3 against C5 → C4 → C3. |
| MOVE-09 | An attempt to leave the board or enter an impassable cell reaches movement resolution. | The unit stops at the last valid cell. Test the step directly with A1 moving north, then B1 → B2 with B2 blocked by terrain. |

### MOVE-10

**Can a blocked unit try a fallback cell?** Compare these choices on the [same two plans](playtests.md#c3). Both discard the rest of the blocked route.

- **A · Stop.** After the first failed step, the unit stays put for the rest of the turn. Ignore any fallback in the test plan.
- **B · One more attempt.** The player can plan a fallback for a specific step. It must share an edge with the cell where that step starts. If that move fails, try the fallback on the next step, even if the original route ended. Resolve it alongside all other moves that step. That attempt ends the move whether it succeeds or fails. A unit without a fallback follows option A.

For B, use the player’s view when offering choices. Resolve the fallback on the actual board using the usual step rules. This keeps a hidden occupant from giving itself away during planning.

Compare how often a squad gets stuck and how long players spend planning. Ask each player to explain why their units stopped. [How to adopt one rule](decisions.md#how-a-rule-becomes-permanent)
