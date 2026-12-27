# Simultaneous turns

**English** · [Русский](ru/turn.md) · [Design guide](README.md)

[Overview](game-design.md) · [Balance](balance.md) · [Options](options.md) · [Races](races.md)

**Agreed.** Both players plan in secret under the same time limit. The game resolves both plans together. The result is independent of the order in which the game receives or processes the plans. The default [attack timing](game-design.md#attack-timing) is the end of movement. A unit or skill can specify “At start”.

**For testing.** The [first battle sequence](#from-plan-to-outcome) uses temporary rules for collisions, damage and draws. We test scripts and special skills in separate scenarios.

## Orders and the timer

The [battle screen](screen.md) shows the status of each friendly unit. Players can change or cancel manual orders until their plan locks.

| Status | What happens when time runs out |
| --- | --- |
| **No order** | The manual unit skips the turn. This also applies if the player canceled its order and never assigned a replacement. |
| **Assigned** | The unit attempts the last action the player assigned. The usual rules for movement, collisions and effects apply. |
| **Auto** | The script chooses the order. The unit never waits for the player. |

Starting an edit leaves the current order in place. Suppose a unit on C4 has an order to move to C3. The player starts drawing a path to D4. If time runs out before they assign the new path, the unit still tries to move to C3. If they explicitly cancel the C3 order first, the unit has **No order** until they assign another one.

**Open questions.** Should players [bid on planning time](options.md#when-to-submit-bids) as well as the starting budget? How should [skipping a turn and choosing to wait](options.md#skipping-a-turn) differ?

## From plan to outcome

In the [first battle](first-battle.md), all units use manual control. Each gets one action per shared turn. Orders expire at the end of the turn. Skipping a turn gives no bonus.

1. **Planning.** Players choose orders on their own maps. Plan validation and targeting hints use only what each player knows.
2. **Lock-in.** Selecting Ready immediately locks that player’s plan. When both players are ready or time runs out, take the latest assigned orders from both sides. Test the option to undo Ready separately.
3. **Movement.** Resolve paths [step by step](#grid-movement). Record actual positions at the start of the turn and after each step. Units ordered to attack or defend stay put.
4. **Hits.** An ordinary attack on a cell checks who occupies it at the end of movement. If no eligible target is there, the attack misses. Determine all hits for both sides before deducting health.
5. **Damage.** For each target, add up the damage from all hits and apply defense once. Deduct health simultaneously and remove defeated units. Even a lethal hit leaves the target’s action for this turn intact.
6. **Outcome.** Check [both HQs](game-design.md#victory) together. An HQ falls if it is destroyed or its owner loses their entire squad. If one HQ falls, the player who captured it wins. If both fall, the match ends in a draw. If both stand, start the next turn or declare a draw at the [turn limit](options.md#the-cost-of-waiting). This test uses no points.

**Symmetry check.** Swap sides and rotate the board and both plans by 180°. After reversing that transformation, positions, damage, events visible to each player and the outcome must match.

## Grid movement

Use the [temporary movement rules](conflicts.md#temporary-rules). A move costs one action regardless of path length. On each step, all moving units try to advance one cell at the same time. A cell can be entered on the same step its occupant successfully leaves. A unit that finishes its path stays put. If nobody moves, starting and final positions are identical.

## Multi-unit collisions

In the [C3 scenario](playtests.md#c3), three units try to enter one cell on the same step. All three stay put. A fourth stops because one of the three failed to clear its path. A fifth moves elsewhere and succeeds.

In the first battle, those blocked units stop moving for the turn. Test [one fallback attempt](conflicts.md#move-10) separately. Do players have time to pick a fallback cell? Does it help them get through the blockage?

## Area effects

The player chooses a cell or area during planning. It stays fixed even if the opponent moves away. At the finish, use actual positions after all collisions. For attacks aimed at a specific unit, we still need to decide how they track a moving target.

**Separate test.** Add an “On entry” effect. Compare it with the start and finish timings on the same paths. In all three cases, timing determines who is hit. Apply damage at the end of the turn.

| Timing | Targets affected | Example use |
| --- | --- | --- |
| At start | Units that started the turn inside the area, even if they later left | Strike a known position |
| On entry | Units that crossed into the area from outside during movement | Cover a passage |
| At finish · default | Units that ended movement inside the area, including those forced to stop there | Anticipate where a unit will end up |

In this test, the effect can hit each eligible unit once. Entry requires a successful move from outside to inside. Moving within the area or failing to enter does not count. A unit that starts inside, leaves and returns triggers the effect on its return.

For comparison, try an [order to watch a cell](options.md#skipping-a-turn). It uses the unit’s only action. The unit attacks the first opponent to enter and makes no further attacks that turn. The timer alone never triggers this reaction.

### Test cases for cell C3

In each row, test the same effect on C3 with three different timings. Units from either side are eligible. Use the usual stop rule without a fallback.

| Orders from both sides | At start | On entry | At finish |
| --- | --- | --- | --- |
| Unit 1 moves C5 → C4 → C3, Unit 2 moves C3 → D3 → E3 | Unit 2 | Unit 1 | Unit 1 |
| Unit 1 moves C5 → C4 → C3 → C2, Unit 2 moves B3 → C3 → D3 → E3 | Neither | Both on different steps | Neither |
| Unit 1 moves C5 → C4 → C3, Unit 2 moves A3 → B3 → C3 | Neither | Neither | Neither. Both stopped short of C3. |
| Unit 1 moves C5 → C4 → C3, Unit 2 moves C2 → C3 → C4 | Neither | Unit 2 | Unit 2. The attempted swap failed. |

## What the player sees

The [browser match](screen.md#browser-match) keeps a log of completed turns. On the open board you see every action. In the [fog trial](fog.md), a scan at the end of a turn leaves earlier events hidden. The list below describes the goals for the full game.

- **Before resolution**, the [battle screen](screen.md) shows the timer, order icons, chosen paths and targets. A distinct frame marks automated units without revealing which order a script will choose. The game can highlight conflicts between known friendly orders. Hidden obstacles, opposing plans and the script’s private view do not affect these hints.
- **During resolution**, all visible units move together. Markers appear only for hits the player is allowed to see. When one of the player’s units stops, the rest of its path fades.
- **After the turn**, the player can see damage to visible targets, replay the turn step by step and select a unit for a short explanation. Examples include “Step 2. Two units tried to enter C3” and “You ended the turn on C4.” If the explanation would reveal hidden information, “Path interrupted” is enough. The replay uses the visibility each player had at the time of each event.

## Interaction tests

In scenarios with scripts, race traits or skills, keep the rest of the turn rules fixed. For [on-death skills](skills.md), collect all deaths during the damage phase and apply their effects together before checking victory.

| Case | Expected outcome for this scenario |
| --- | --- |
| Two units deal lethal damage to each other | Both attacks land. Both units die. |
| An Orc group attacks and takes damage | The attack uses the group’s strength before it took damage. The reduction takes effect next turn. |
| A moving unit takes a lethal hit on its starting cell | It completes its movement. The replay shows the hit at the start and the death at the end. |
| A script detects an opponent in the fog | The script chooses one order from its unit’s view at the start of the turn. It has no access to opposing orders. The player uncovers only the area along the actual path under the usual movement rules. |
| An automated unit scouts along C5 → C4 → C3 but stops on C4 | The player uncovers as much terrain as a manual unit of the same type would reveal by moving from C5 to C4. The planned step to C3 reveals nothing extra. |
| A player cancels one order, then runs out of time while editing another | The first unit skips the turn. The second attempts its previous action. Scripts run as usual. Selecting Ready earlier gives no priority. |

## Questions for future tests

- **Orcs.** Do we count the Orcs in a horde before or after movement? When do offspring appear relative to movement and damage? Can they save the HQ if the last adult Orc dies? What if a new Orc would appear in the same cell another unit tries to enter?
- **Orc groups.** If damage weakens a group, does it also affect the surrounding horde? Who counts if offspring appear nearby on the same step?
- **The Others.** If one of the Others has a limited lifespan, can it still strike on its last turn? When does it lock onto its target? How do movement, loss of sight and defense affect a guaranteed hit? What does the player learn about a hidden attacker?
- **Automated units.** Can a script spend tokens on several actions in one shared turn? If we try repeated actions, when does the unit refresh its view? When does it spend tokens and how much does a failed order cost?
- Diagonal movement, different speeds, forced movement and repeated collisions need separate examples.
- If a skill can interrupt an action, specify which unfinished actions it cancels and how to handle two actions that interrupt each other.
- Test how traps, defense, healing and the simultaneous destruction of fortifications interact. Compare targeting for area skills with [ordinary shots into the fog](fog.md).
- For online matches, define what happens if a player disconnects, a final edit arrives late or a plan is sent twice. The outcome should be reproducible from the initial state and both accepted plans.
