# Resolving conflicting orders

**English** · [Русский](ru/conflicts.md) · [Design guide](README.md)

[Both sides act at once](game-design.md#simultaneous-turns). That principle leaves several outcomes possible when orders conflict. We decide each case separately. The section containing a rule tells you its status.

## Permanent rules

We haven’t adopted a specific collision outcome yet. Once we do, its example will be a check for every change that could affect it.

## Temporary rules

These are predictions for the [first playtest](playtests.md). Use one cell per unit and one move to an adjacent cell per step. Cells must share an edge. Apply the same rules to both sides.

### MOVE-01

**Who gets a contested cell?** If two or more units try to enter it on the same step, none enters. Each stays where it started that step. This applies even when one side has more units.

Try C4 → C3 against B3 → C3. C3 stays empty. Then add a third contender, a follower and an unrelated move in the [C3 scenario](playtests.md#c3). Decide what happens on the next step separately under [MOVE-10](#move-10).

### Other movement cases

Each row covers one decision. A unit that stops in these examples stays in place for this step.

| ID | Situation | Expected outcome |
| --- | --- | --- |
| MOVE-02 | The unit ahead stays in place or cannot leave. | Its follower stops. The blockage travels back along the line. In the [C3 scenario](playtests.md#c3), C5 cannot enter C4. |
| MOVE-03 | A single unit tries to enter a free, passable cell. | It moves. A1 → A2 succeeds even during the [gridlock](playtests.md#c3). |
| MOVE-04 | Two units try to swap C3 and C4. | Both stop. |
| MOVE-05 | A unit leaves a cell. Exactly one other unit tries to enter it on the same step. | Both move unless they are swapping cells. For example, B3 → C3 and C3 → D3 both succeed. |
| MOVE-06 | A line of units ends at a free cell. No one else contests the cells. | The whole line advances. A3 → B3, B3 → C3 and C3 → D3 all succeed. |
| MOVE-07 | Units form a loop of four or more cells with no competing moves. | Everyone moves. Try four units moving one step around B2 → C2 → C3 → B3 → B2. |
| MOVE-08 | Two routes use the same cell on different steps. | Both pass if the cell clears in time. Try B3 → C3 → D3 against C5 → C4 → C3. |
| MOVE-09 | A unit tries to leave the board or enter an impassable cell. | It stops at the last valid cell. Try A1 moving north, then B1 → B2 with B2 blocked by terrain. |

### MOVE-10

**Can a blocked unit try a fallback cell?** Compare these choices on the [same two plans](playtests.md#c3). Both discard the rest of the blocked route.

- **A · Stop.** The unit stays put for the rest of the turn. Ignore any fallback in the test plan.
- **B · One more attempt.** During planning, the player may specify a fallback cell next to the cell the unit would leave. If that move fails, try the fallback on the next step, even if the original route ended. Resolve it alongside all other moves that step. A second failure ends the move. A unit without a fallback stops.

For B, use the player’s view when offering choices. Check the actual board when resolving the step. This keeps a hidden occupant from giving itself away during planning.

Compare how often a squad gets stuck and how long players spend planning. Ask each player to explain why their units stopped. [How to adopt one rule](decisions.md#how-a-rule-becomes-permanent)
