# Simultaneous turns

**English** · [Русский](ru/turn.md)

[Overview](game-design.md) · [Balance](balance.md) · [Options](options.md) · [Races](races.md)

**Core rule.** Both players choose their actions within the same time limit. The game resolves both sides’ orders together. Neither side goes first.

**Status.** This document describes one way to resolve a turn. Every detail below is a proposal for discussion and testing, including whether units should stop in a multi-unit collision.

## Multi-unit collisions

One possibility is to stop units approaching a contested cell at the same distance from it. What matters is **when** each unit reaches the crossing. If their paths cross at different times and the cell is already clear, neither unit needs to stop.

Imagine five units. Three try to enter the central cell from different directions at the same time. A fourth follows the first. A fifth moves elsewhere. Under this proposal, the turn would play out as follows.

- All three contenders stop one step short of the center. Outnumbering the other side gives no priority over the contested cell.
- The fourth unit stops for a different reason. The first unit still occupies the cell it was supposed to leave. If more units are following, the blockage propagates down the line.
- The fifth unit continues along its path. If another unit had started in the center and could move out to the side, the contest over who enters would not prevent it from leaving.

**What to compare in playtests.** Stopping for the rest of the turn produces a clear outcome but can lead to gridlock. Repeating the same moves from the same positions will produce the same conflict. An alternative is to let players choose a fallback direction in advance. Test whether the extra mobility is worth the additional planning time.

## From plan to outcome

1. **Planning.** Both players see the same timer and their own view of the board. They can revise their orders. A path shows where a unit intends to go. Its final position is still uncertain. The game does not use hidden information to validate a player’s plan.
2. **Lock-in.** When both players select Ready or time expires, the game takes the latest plan it has acknowledged for each player. Units without orders stay in place. Opposing orders remain hidden until planning ends for everyone. Once a player selects Ready, they cannot revise their plan.
3. **Movement.** Each move order specifies a path. At each step, all moving units simultaneously attempt to advance one cell. A manually controlled unit can take several steps along a single path in one turn. After its last step, it stays in place.
4. **Hits.** For each effect, the game checks actual unit positions at the relevant moment to determine who is hit. Both sides get to carry out all valid actions for the turn, even if their units take lethal damage.
5. **Outcome.** The game adds up damage from all hits and applies it simultaneously. Only then does it reduce fireteam strength, remove defeated units and check the [victory conditions](game-design.md). For the first test, capturing both HQs in the same turn results in a draw.

These calculations give neither side priority. On screen, both sides move together. Swap the two sides, rotate the board and orders by 180°, then rotate the result back. The outcome should be the same.

## Grid movement

For the first test, each unit occupies one cell and moves to cells that share an edge with it. The same rules apply to allies and opponents. A unit that stops loses the rest of its path. It does not retry or reroute automatically during that turn.

| Situation | Proposed outcome for this step |
| --- | --- |
| One unit enters an empty cell | It moves into the cell. |
| Two or more units try to enter the same cell | All contenders stop in the last cells they reached. |
| Two units try to swap cells simultaneously | Both stop. |
| A unit enters a cell that another unit successfully leaves on the same step | Both move unless they are trying to swap cells. |
| The unit in front stays in place or is blocked | All units that depend on the cells ahead being vacated also stay in place. |
| A chain of moves ends at an empty cell | The whole chain advances if no other units contest those cells. |
| Four units move in a loop around a 2×2 square | All four move simultaneously. The same applies to longer cycles without conflicts. |
| Two paths cross the same cell on different steps | There is no conflict if the cell is vacated in time. |
| A unit tries to leave the board or enter an impassable cell | It stops short of the obstacle. |

**How to resolve a step.** Collect every unit’s intended move from the same board state. Flag moves into inaccessible cells, competing attempts to enter a cell and direct swaps. Then stop any unit trying to enter a cell whose occupant is staying put. Repeat until no new units have to stop. Apply all remaining moves to the board at once.

## Area effects

The player chooses an area during planning. The area stays fixed. Each skill has a timing label that determines **when to check whether a target is inside**. All damage is applied at the end of the turn.

| Timing | Targets affected | Example use |
| --- | --- | --- |
| At start | Units that started the turn inside the area, even if they later left | Strike a known position |
| On entry | Units that crossed into the area from outside during movement | Cover a passage |
| At finish | Units that ended the turn inside the area, including those forced to stop there | Anticipate where a unit will end up |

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

- **Before resolution**, the player sees the timer, their own paths with numbered steps, the selected areas and each skill’s timing label. The game can highlight conflicts between known friendly orders. Hidden obstacles and opposing plans do not affect these hints.
- **During resolution**, all visible units move together. Markers appear only for hits the player is allowed to see. When one of the player’s units stops, the rest of its path fades.
- **After the turn**, the player can see damage to visible targets, replay the turn step by step and select a unit for a short explanation. Examples include “Step 2. Two units tried to enter C3” and “You ended the turn on C4.” If the explanation would reveal hidden information, “Path interrupted” is enough. The replay uses the visibility each player had at the time of each event.

## Interaction tests

| Case | Expected outcome for the first test |
| --- | --- |
| Two units deal lethal damage to each other | Both attacks land. Both units die. |
| A fireteam attacks and loses some members | The attack uses its strength before casualties. The reduction takes effect next turn. |
| A moving unit takes a lethal hit on its starting cell | It completes its movement. The replay shows the hit at the start and the death at the end. |
| A script detects an opponent in the fog | The script receives its unit’s own view without opposing orders. The player uncovers only the area along the actual path under the usual movement rules. |
| Time runs out with orders missing for some units | The game keeps the orders it acknowledged. The remaining manually controlled units wait. Selecting Ready earlier gives no advantage. |

## Questions for future tests

- **Orcs.** When do offspring appear relative to movement and damage? Can they save the HQ if the last adult Orc dies? What if a new Orc would appear in the same cell another unit tries to enter?
- **Humans.** Does regrouping change fireteam strength before attack damage is calculated or only on the next turn? What happens if the fireteams also take losses?
- **Phantoms.** When does a Phantom lock onto its target? How do movement, loss of sight and defense affect a guaranteed hit? What does the player learn about a hidden attacker?
- For the first test, a script chooses one order based on the board at the start of the turn. If an automated unit can take multiple actions, decide which steps refresh its view, when it spends tokens and how much a failed order costs.
- Diagonal movement, different speeds, forced movement and repeated collisions need separate examples.
- If a skill can interrupt an action, specify which unfinished actions it cancels and how to handle two actions that interrupt each other.
- Test how traps, defense, healing, regrouping and the simultaneous destruction of fortifications interact. Decide separately how players select targets in the fog.
- For online matches, define what happens if a player disconnects, a final edit arrives late or a plan is sent twice. The outcome should be reproducible from the initial state and both accepted plans.
