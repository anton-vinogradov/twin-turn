# Design options and examples

**English** · [Русский](ru/options.md) · [Design guide](README.md)

[Game design](game-design.md) · [Balance](balance.md) · [Simultaneous turns](turn.md) · [Races](races.md)

This page collects proposals and examples for discussion. The [game design](game-design.md) describes the core ideas. The [balance notes](balance.md) cover the values we still need to tune. All numbers below are illustrative.

## Setting

The current preference is an original world set in the future. The art style, story and final names are still open.

## Religions

[Religions](religions.md) covers Human restrictions, the two Phantom paths and the Orc call and response. [Skills and scouting](skills.md) explores ways to learn the opponent’s choices.

## Battle objective

The working name for the objective is the HQ. We could mark it with a flag and give it hit points.

### Simultaneous capture · proposed playtest

Once both sides have carried out their orders, the game checks both HQs at the same time. If only one player has captured the opposing HQ, that player wins regardless of the score, even on the last turn. If both have captured the opposing HQ, this test ends in a draw.

For example, Anya’s last unit destroys Boris’s HQ and dies on the same turn. Boris’s HQ is destroyed, and Anya’s HQ falls automatically because she has lost her entire squad. Under this proposal, the match ends in a draw.

### The cost of waiting

**First playtest proposal.** Play without points. For this test, call it a draw if both HQs still stand after the last turn. Watch for a short limit that makes it too easy to wait out the match.

For example, the Orcs are gathering into a horde. If you hold your ground for one more turn, can you still stop them from joining up? If they wait for more Orcs, will they have time to capture your HQ?

Start with the turns it takes to threaten an HQ on this map. Allow time for a detour and a response. Compare staying back with intervening early, then swap sides. Repeat with the same map and squads, changing only the turn limit.

### Winning on points

**For a later test.** If both HQs stand after the last turn, the higher score wins. Try a draw for equal scores. Compare two ways to award at most one point per turn, using the same squads and map in separate matches.

- **Control.** Mark a public zone near the center. A side earns a point if it alone occupies that zone after the turn resolves. An empty or contested zone scores nothing. Only control is public. The score reveals no unit count, identity or exact position.
- **Pressure on the HQ.** Give the point to the side that took a larger share of the opposing HQ’s maximum health that turn. Equal shares earn no points. Test this only where damage to HQs is public.

Points for control would give players a reason to advance even if the position itself has little tactical value. That would make it hard to tell why they moved in the first test. Counting defeated units could reward an opponent for every weak Orc offspring. If we try points, check whether the trailing player can still threaten the HQ and whether the leader can simply wait out the clock. [How the score appears](screen.md#score-and-turn-limit)

## Agreeing on match settings

The [first playtest](game-design.md#match-setup) limits chance to the opening votes and bids. A skill with a stated chance of success could be an exception later. Would that risk create a choice worth making before the turn?

### Revealing races

**Proposed first vote.** Before bidding on the budget, both players privately answer “Should we reveal our races to each other?” Neither sees the other’s answer before both votes are in.

| Votes | Result for both players |
| --- | --- |
| No / No | Both races stay hidden. |
| Yes / No or No / Yes | Flip one fair coin. Heads reveals both races, tails keeps both hidden. |
| Yes / Yes | Reveal both races. This is an assumption for the test. |

**If both races are revealed**, players choose their races in secret during the same step. Once both choices are locked, show them together. Only then do players bid on the budget. The game shows the races alone. It reveals no religion or skill choices, though knowing the opponent plays Orcs lets a player infer their [shared faith](races.md#faith-of-the-horde).

**If both races stay hidden**, go straight to the usual budget bids. Players choose their races independently as before.

### Example token bids

Anya wants a budget of 100 tokens per player. Boris wants 200. The midpoint is 150.

| Coin toss winner | Range for the random draw | Example outcome |
| --- | --- | --- |
| Anya | 100 to 150 | Each player gets 120 tokens |
| Boris | 150 to 200 | Each player gets 180 tokens |

If both players bid the same amount, the outcome is already known. We still need to decide how to draw a whole number when the midpoint is fractional and whether both ranges should include the midpoint when it is a whole number.

### When to submit bids

The token budget is the first numerical setting. Planning time could be the second. If we test both, compare two ways to collect the bids.

- **One at a time.** Both players bid on the budget, see the result and then bid on planning time.
- **Together.** Both players submit both numbers in private. Once both players confirm, the game resolves each setting separately.

In either test, the proposed race vote and any reveal happen before the numerical bids.

### How players might choose their bids

Will players bid exactly what they want or deliberately shift the range? Suppose a player wants 150 tokens and expects the opponent to bid 100. Bidding 200 puts the desired 150 at the midpoint, but the final budget could be higher than the player wanted.

## Building a squad

### Example with a budget of 120 tokens

| Preset cost | What the player sees |
| --- | --- |
| 90 tokens | The preset is available and leaves 30 tokens to spend. |
| 120 tokens | The preset is available and uses the entire budget. |
| 130 tokens | The preset is hidden when building a squad for this match. |

For example, the 90-token preset includes two units at 40 tokens each and one skill at 10. The remaining 30 could buy one more unit for 30 or two skills for 10 and 20. These prices are illustrative.

### Ideas to test

- Show the remaining budget beside each preset so players can compare options before choosing.
- Apply extra purchases to the current squad only. Update the saved preset only if the player chooses to do so.

## Skill examples

Both skills are still under discussion. We have yet to decide whether they should be available to all races or specific ones.

### Full reconnaissance

A possible name for a futuristic setting is “Orbital Scan”.

The idea is to reveal everything the opponent has at once. That much information could cost a substantial share of the budget. The exact price is open. We also need to decide whether the scan reveals the opponent’s purchased skills and scripts as well as objects on the board.

**Proposed playtest.** Once per battle, after both sides have carried out their orders, the player receives a snapshot of the board. It shows the opponent’s units, HQ, fortifications and traps. The snapshot records positions at the time of the scan. Subsequent movement in the fog of war stays hidden. Automated units still see only as far as their scripts allow.

**Pricing options.** The scan could cost a fixed amount or a share of the budget. With percentage pricing, the game would have to recalculate preset costs after the draw. Check how often players buy the scan at different budgets.

### Area attack

A possible name for a futuristic setting is “Pulse”.

The player selects an area covering several cells. When the skill triggers, a burst deals damage within that area. The shape of the area, the damage and whether players can target cells in the fog of war are still open.

**Proposed playtest.** Pulse follows the [usual attack timing](game-design.md#attack-timing). It hits units inside the chosen area at the end of movement. Compare it with a skill marked “At start” on the [same paths](turn.md#area-effects).

### How the skills could work together

At the end of the turn, a scan reveals several enemy units close together. On the next turn, the player must decide whether to target the cells in the snapshot or predict where the squad will move. This lets us test the value of full information in a game with simultaneous turns.

## Deployment and presets

### Phone controls · proposed playtest

Players should be able to deploy their squad quickly and fix mistakes easily before the match starts.

- Place a strip of available units below the board. The board can fill the screen width, and the strip leaves the bottom row visible.
- Tap a unit in the strip, then tap a highlighted cell. Offer drag and drop as well.
- During a drag, show the selected cell just above the player’s finger so it stays visible.
- To reposition a unit, select it on the board and tap another available cell. The “Undo” button restores the previous layout.

### Linking a layout to a squad · proposed playtest

Store the squad roster and fortification layout separately. A squad preset could link to a favorite layout so players can apply both with one tap. Multiple squads could share the same layout.

For example, the “Mobile Squad” preset links to the “Center” layout. The preset card shows a preview of the layout and the cost of each part. Tapping “Apply both” loads the squad and places the fortifications. The player can also switch layouts or use the squad alone.

If both purchases come from the same budget and the player can afford the squad alone but not the combined cost, the squad stays on the list. The game shows how many more tokens the layout would require and offers a choice of switching layouts or proceeding without one.

## Skipping a turn

Place a manual unit beside C3. One enemy enters C3 while another attacks the manual unit. Compare three rules for [orders and the timer](turn.md#orders-and-the-timer).

| Variant | What happens |
| --- | --- |
| No bonus | Time runs out with no order. The unit skips the turn. |
| Small bonus | Under the same conditions, the unit takes slightly less damage this turn. |
| Deliberate wait | The player assigns “Watch C3” before time runs out. The unit attacks once if an enemy enters C3. A timeout alone gives no benefit. |

In the last example the reaction uses the unit’s one action. Whether a reaction always requires an order or can be a passive skill remains open. Under the current [timer rule](turn.md#orders-and-the-timer), running out of time never assigns an attack.

In this test, a failed order, such as a blocked move, earns no bonus. Repeat with C3 empty. Does the bonus encourage players to leave units without orders?

## Vision and automated units

### Scouting a route

Can a squad find a safer route without buying a scouting skill? An automated unit can go ahead at the cost of action tokens and the risk of taking damage. Its script runs during the shared turn. The player learns only what moving along the actual path would reveal under manual control. The rest of the script’s view stays private.

In the [route test](playtests.md#scouting-a-route), a trap on the path might persuade the player to send the next unit around it. A route that was clear last turn may already be occupied.

### A fork in the path

An enemy stands beyond a fork on the left. The cell is hidden by the fog of war but lies within an automated unit’s vision. The script spots the enemy and takes the right path. The player sees the terrain revealed along that route. The enemy on the left stays hidden unless movement reveals its cell.

The reverse can also happen. A skill reveals an enemy in a distant cell to the player. The player can use that information when giving a manual order. If the cell lies outside an automated unit’s vision, its script cannot see the enemy.

### Scenarios to test

- Send the same unit along the same route with a short script and then a long one. With identical paths and no skills in use, the player should see the same area revealed even if the scripts saw different things.
- Check how accurately the player can infer a hidden enemy’s position from the direction the automated unit takes at the fork.
- Compare two scripts on the same unit with the same number of action tokens. With the first, the unit spots the enemy before the fork and can turn away. With the second, it spots the enemy later but can choose between attacking and defending. Test when it pays to drop a script step for extra vision.

### Ideas for testing scripts

- A small board preview in the script editor could show which cells the unit would lose sight of if the player added another step. Players could then weigh that trade-off before the match.
- If automated units can take several actions in a turn, test when their vision should update. With updates after every step, even a unit with limited vision might notice a change and react before the next manual order.

## Open questions

- Do fortifications and traps come out of the squad budget, or do they have a separate allowance?
- Should fortification layouts save trap positions? Should squad presets save units’ starting cells?
- Does the player use a skill directly, or does a specific unit use it? How often can it be used per battle?
- How should steps count in a script with branches? How should the step count affect the area a unit can see?
- Do automated units draw action tokens from the starting budget or receive them separately? When do units regain tokens?
- Can an automated unit take several actions in one turn, spend its tokens over several turns, or both?
- When a unit leaves a cell, does the terrain remain visible? Can the player still see what happens there?
- When do opponents first see each other’s squad composition and deployment?
- Can a player intervene after locking in a plan?
- Does capturing both HQs on the same turn always result in a draw?
- Does the HQ have a fixed cell, or does the player choose one during deployment?
