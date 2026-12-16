# Simultaneous turns

**English** · [Русский](ru/turn.md) · [Design guide](README.md)

[Overview](game-design.md) · [Balance](balance.md) · [Options](options.md) · [Races](races.md)

**Agreed rule.** Both players choose their actions within the same time limit. The game resolves both sides’ orders together. Neither side goes first.

Units of the same type can act under manual or automated control. An automated unit follows its script during the shared turn and spends action tokens. It has no separate turn and accepts no manual order for that turn.

## Orders and the timer

The [battle screen](screen.md) shows the status of each friendly unit. Players can change or cancel manual orders until their plan locks.

| Status | What happens when time runs out |
| --- | --- |
| **No order** | The manual unit skips the turn. This also applies if the player canceled its order and never assigned a replacement. |
| **Assigned** | The unit attempts the last action the player assigned. The usual rules for movement, collisions and effects apply. |
| **Auto** | The script chooses the order. The unit never waits for the player. |

Starting an edit leaves the current order in place. Suppose a unit on C4 has an order to move to C3. The player starts drawing a path to D4. If time runs out before they assign the new path, the unit still tries to move to C3. If they explicitly cancel the C3 order first, the unit has **No order** until they assign another one.

**Open questions.** Should players [bid on planning time](options.md#when-to-submit-bids) as well as the starting budget? How should [skipping a turn and choosing to wait](options.md#skipping-a-turn) differ?

**Ready button proposal.** In one version, selecting Ready locks that player’s plan immediately. In another, the player can undo that choice and keep editing until the opponent is also ready or time runs out.

**Still under review.** We have yet to decide how to resolve individual conflicts and in what order to run the calculations. The examples below illustrate one proposal.

## Multi-unit collisions

Suppose all units trying to enter the same cell on the same step stop just short of it. **Timing matters.** If their paths cross on different steps and the cell is already clear, neither unit needs to stop.

Imagine five units. Three try to enter the central cell from different directions at the same time. A fourth follows the first. A fifth moves elsewhere. Under this proposal, the turn would play out as follows.

- All three contenders stop one step short of the center. Outnumbering the other side gives no priority over the contested cell.
- The fourth unit stops for a different reason. The first unit still occupies the cell it was supposed to leave. If more units are following, the blockage propagates down the line.
- The fifth unit continues along its path. If another unit had started in the center and could move out to the side, the contest over who enters would not prevent it from leaving.

**What happens next?** If a unit fails to enter a contested cell on this step, we still have to decide whether it can move on a later step. In the [C3 scenario](playtests.md#c3), compare stopping for the rest of the turn with trying a [fallback cell](conflicts.md#move-10) chosen during planning. Does the extra movement justify the time spent choosing that cell?

## From plan to outcome

Here is one sequence to try.

1. **Planning.** Both players see the same timer and their own view of the board. They can revise orders for manual units. A path shows where a unit intends to go. Its final position is still uncertain. The game does not use hidden information to validate a player’s plan.
2. **Lock-in.** When both players select Ready or time expires, the game takes the assigned orders from both plans. Manual units without orders skip the turn. Each script chooses one order from what its unit could see at the start of the turn. Opposing orders remain hidden throughout planning.
3. **Movement.** Each move order specifies a path. At each step, all moving units simultaneously attempt to advance one cell. In either mode, one move can span several steps and still count as one action. After its last step, the unit stays in place.
4. **Hits.** For each effect, the game checks actual unit positions at the relevant moment to determine who is hit. Both sides get to carry out all valid actions for the turn, even if their units take lethal damage.
5. **Outcome.** The game adds up damage from all hits and applies it simultaneously. It then reduces the attack power of damaged Orc groups and removes defeated units. In tests with [on-death skills](skills.md), resolve those effects together before checking the [victory conditions](game-design.md). For the first test, capturing both HQs in the same turn results in a draw.

These calculations give neither side priority. On screen, both sides move together. Swap the two sides, rotate the board and orders by 180°, then rotate the result back. The outcome should be the same.

## Grid movement

For the first test, each unit occupies one cell and moves to cells that share an edge with it. The same rules apply to allies and opponents.

The [movement conflicts](conflicts.md) page lists the proposed outcomes for each case. The [C3 playtest](playtests.md#c3) puts several of them on the same board.

**One way to resolve a step.** Collect every unit’s intended move from the same board state. Block moves off the board or into impassable cells, competing attempts to enter a cell and direct swaps. Then stop any unit trying to enter a cell whose occupant is staying put. Repeat until no new units have to stop. Apply all remaining moves to the board at once.

## Area effects

The player chooses a fixed area during planning. The [attack timing rule](game-design.md#attack-timing) tells us when to check who is inside. For a hit at the finish, use the cell each unit actually reached after collisions.

“On entry” is a proposed reaction to movement. In this test, all damage takes effect together at the end of the turn, even when a hit was recorded earlier.

| Timing | Targets affected | Example use |
| --- | --- | --- |
| At start | Units that started the turn inside the area, even if they later left | Strike a known position |
| On entry | Units that crossed into the area from outside during movement | Cover a passage |
| At finish · default | Units that ended movement inside the area, including those forced to stop there | Anticipate where a unit will end up |

Each use of a skill can affect each eligible unit at most once. Moving within the area does not count as entering it. A unit that leaves and returns triggers the “On entry” effect. An attempt to enter that fails because of a collision does not count. The skill’s targeting rules separately determine whether it affects allies and structures.

### Test cases for cell C3

For these tests, the effect can hit any unit on C3. This isolates timing from friendly fire rules. Rows are numbered from top to bottom. Columns are lettered from left to right.

| Orders from both sides | At start | On entry | At finish |
| --- | --- | --- | --- |
| Unit 1 moves C5 → C4 → C3, Unit 2 moves C3 → D3 → E3 | Unit 2 | Unit 1 | Unit 1 |
| Unit 1 moves C5 → C4 → C3 → C2, Unit 2 moves B3 → C3 → D3 → E3 | Neither | Both on different steps | Neither |
| Unit 1 moves C5 → C4 → C3, Unit 2 moves A3 → B3 → C3 | Neither | Neither | Neither. Both stopped short of C3. |
| Unit 1 moves C5 → C4 → C3, Unit 2 moves C2 → C3 → C4 | Neither | Unit 2 | Unit 2. The attempted swap failed. |

## What the player sees

- **Before resolution**, the [battle screen](screen.md) marks automated units with a distinct frame and an Auto label. The player sees the timer, the paths they chose with numbered steps, the selected areas and each skill’s timing label. The game can highlight conflicts between known friendly orders. Hidden obstacles, opposing plans and the script’s private view do not affect these hints.
- **During resolution**, all visible units move together. Markers appear only for hits the player is allowed to see. When one of the player’s units stops, the rest of its path fades.
- **After the turn**, the player can see damage to visible targets, replay the turn step by step and select a unit for a short explanation. Examples include “Step 2. Two units tried to enter C3” and “You ended the turn on C4.” If the explanation would reveal hidden information, “Path interrupted” is enough. The replay uses the visibility each player had at the time of each event.

## Interaction tests

| Case | Expected outcome for the first test |
| --- | --- |
| Two units deal lethal damage to each other | Both attacks land. Both units die. |
| An Orc group attacks and takes damage | The attack uses the group’s strength before it took damage. The reduction takes effect next turn. |
| A moving unit takes a lethal hit on its starting cell | It completes its movement. The replay shows the hit at the start and the death at the end. |
| A script detects an opponent in the fog | The script receives its unit’s own view without opposing orders. The player uncovers only the area along the actual path under the usual movement rules. |
| An automated unit scouts along C5 → C4 → C3 but stops on C4 | The player uncovers as much terrain as a manual unit of the same type would reveal by moving from C5 to C4. The planned step to C3 reveals nothing extra. |
| A player cancels one order, then runs out of time while editing another | The first unit skips the turn. The second attempts its previous action. Scripts run as usual. Selecting Ready earlier gives no priority. |

## Questions for future tests

- **Orcs.** Do we count the Orcs in a horde before or after movement? When do offspring appear relative to movement and damage? Can they save the HQ if the last adult Orc dies? What if a new Orc would appear in the same cell another unit tries to enter?
- **Orc groups.** If damage weakens a group, does it also affect the surrounding horde? Who counts if offspring appear nearby on the same step?
- **Phantoms.** If a Phantom has a limited lifespan, can it still strike on its last turn? When does a Phantom lock onto its target? How do movement, loss of sight and defense affect a guaranteed hit? What does the player learn about a hidden attacker?
- **Automated units.** Can a script spend tokens on several actions in one shared turn? The first test allows one order. If we try repeated actions, when does the unit refresh its view? When does it spend tokens and how much does a failed order cost?
- Diagonal movement, different speeds, forced movement and repeated collisions need separate examples.
- If a skill can interrupt an action, specify which unfinished actions it cancels and how to handle two actions that interrupt each other.
- Test how traps, defense, healing and the simultaneous destruction of fortifications interact. Decide separately how players select targets in the fog.
- For online matches, define what happens if a player disconnects, a final edit arrives late or a plan is sent twice. The outcome should be reproducible from the initial state and both accepted plans.
