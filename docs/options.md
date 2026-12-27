# Design options and examples

**English** · [Русский](ru/options.md) · [Design guide](README.md)

[Game design](game-design.md) · [Balance](balance.md) · [Simultaneous turns](turn.md) · [Races](races.md)

This page collects proposals and examples for discussion. The [game design](game-design.md) describes the core ideas. The [balance notes](balance.md) cover the values we still need to tune. All numbers below are illustrative.

## Setting

The current preference is an original world set in the future. The art style, story and final names are still open.

## Religions

[Religions](religions.md) covers Human restrictions, the two paths of the Others and the Orc call and response. [Skills and scouting](skills.md) explores ways to learn the opponent’s choices.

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

The [starting budget](game-design.md#match-setup) is the first numerical setting. The race vote, board choice and planning time are proposals. Test setup separately from a battle with prepared squads. For now, only votes and bids involve chance. We could later test whether a skill with a stated chance of success gives players a worthwhile choice.

### Revealing races

**Proposed first vote.** Before bidding on the budget, both players privately answer “Should we reveal our races to each other?” Neither sees the other’s answer before both votes are in.

| Votes | Result for both players |
| --- | --- |
| No / No | Both races stay hidden. |
| Yes / No or No / Yes | Flip one fair coin. Heads reveals both races, tails keeps both hidden. |
| Yes / Yes | Reveal both races. This is an assumption for the test. |

**Reveal.** Both players choose their races in secret. Once both choices are locked, show the races together, then choose the board. The game reveals no skills or beliefs, though a player facing Orcs can infer their [shared faith](races.md#faith-of-the-horde).

**Keep hidden.** Choose the board without revealing either race. For this test, both players lock their races in private once the budget is known. The game keeps those choices hidden throughout setup.

### Choosing a board

**Proposed vote after the race vote and before budget bids.** Each player privately picks one of three boards or “Any”. Reveal both votes together. A shared choice wins. If one player has no preference, use the other’s choice. If neither cares, use Twin Flanks. If two different boards were requested, flip a fair coin between them and record the result. Both players get the same board. The starting budget is still the first numerical bid.

| Board | Reason to pick it |
| --- | --- |
| **Breakthrough · 7 × 10** | A short detour around the center lets a compact squad cover a flank quickly. Can you break up the horde before it gathers? |
| **Twin Flanks · 9 × 10** | Same depth, two extra columns. An attack on one wing can draw defenders away from the other. |
| **Deep Raid · 9 × 12** | Two extra rows buy time to scout. An early rush can still catch someone waiting for a second sighting. |

Use the same empty terrain first. On the [same phone](playtests.md#tactics-on-a-phone), check whether a player changes their bid or opening route after seeing the board. If everyone just accepts the default, skip the vote in quick matches. Recheck with probes and piercing weapons before adding larger boards.

### Example token bids

Anya wants a budget of 100 tokens per player. Boris wants 200. The midpoint is 150.

| Coin toss winner | Range for the random draw | Example outcome |
| --- | --- | --- |
| Anya | 100 to 150 | Each player gets 120 tokens |
| Boris | 150 to 200 | Each player gets 180 tokens |

If both players bid the same amount, the outcome is already known. We still need to decide how to draw a whole number when the midpoint is fractional and whether both ranges should include the midpoint when it is a whole number.

### When to submit bids

If we add planning time as the second numerical setting, compare two ways to collect bids. In both tests, keep each bid private until both players have confirmed it.

- **One at a time.** Both players bid on the budget, see the result and then bid on planning time.
- **Together.** Both players submit both numbers at once. The game resolves each setting separately.

### How players might choose their bids

Will players bid exactly what they want or deliberately shift the range? Suppose a player wants 150 tokens and expects the opponent to bid 100. Bidding 200 puts the desired 150 at the midpoint, but the final budget could be higher than the player wanted.

## Building a squad

**Setup test.** Once both players have a budget and a race, each locks in a faith where there’s a choice. In matches with revealed races, each player can then [buy information about the opponent’s faith](skills.md#when-to-pay-for-information) or pass. Both build their squads with the tokens they have left. Once both squads are locked, players deploy them.

### Example with a budget of 120 tokens

Assume the player has all 120 tokens left and each preset suits their race.

| Preset cost | What the player sees |
| --- | --- |
| 90 tokens | The preset is available and leaves 30 tokens to spend. |
| 120 tokens | The preset is available and uses the entire budget. |
| 130 tokens | The preset is hidden when building a squad for this match. |

The 90-token preset includes two units at 40 tokens each and one skill at 10. The remaining 30 could buy another unit for 30 or two skills for 10 and 20.

Now spend 10 on information first. With 110 tokens left, the 120-token preset disappears. The 90-token preset leaves 20. Loading a preset must preserve earlier purchases and locked choices.

### Ideas to test

- Show the remaining budget beside each preset so players can compare options before choosing.
- Apply extra purchases to the current squad only. Update the saved preset only if the player chooses to do so.
- Check the same squad built by hand and from a preset. What if the player spent everything on skills and has no units to deploy? The minimum requirements for a squad are still open.

## Skill examples

Both skills are still under discussion. We have yet to decide whether they should be available to all races or specific ones.

### Full reconnaissance

In the [browser trial](fog.md), each side can try Orbital Scan for free. We’ll test pricing when players can buy skills.

**Proposed skill for the full game.** Use “Orbital Scan” once per battle. After both sides have carried out their orders, the player receives a snapshot of all enemy units, the HQ, fortifications and traps. Mark the turn of the scan. Later movement in the fog stays hidden. Automated units keep their own vision.

In this test, the scan leaves faith, skills and scripts private. Should a more expensive scan also cover equipped skills or scripts? Compare it with [analysis of a single unit](skills.md#when-to-pay-for-information).

**Pricing options.** The scan could cost a fixed amount or a substantial share of the starting budget. With percentage pricing, recalculate preset costs after the draw. Check how often players buy the scan at different budgets.

### Area attack

A possible name for a futuristic setting is “Pulse”.

The player selects an area covering several cells. When the skill triggers, a burst deals damage within that area. The shape of the area, the damage and whether players can target cells in the fog of war are still open.

**Proposed skill test.** Pulse follows the [usual attack timing](game-design.md#attack-timing). It hits units inside the chosen area at the end of movement. Compare it with a skill marked “At start” on the [same paths](turn.md#area-effects).

### How the skills could work together

An end-of-turn scan reveals several enemy units close together. For this example, allow Pulse to target cells in the fog. On the next turn, should the player aim at the last known positions or predict where the squad will move? The scan tells them nothing about the opponent’s next orders.

## Deployment and presets

**Deployment test.** Each player places their squad on their own side in private. Check that the game highlights the same cells if the opponent moves a hidden unit or trap. Who chooses the terrain and HQ locations? What can players see before buying units?

### Phone controls · proposed playtest

Players should be able to place units quickly and fix mistakes before confirming deployment.

- Place a strip of available units below the board. The board can fill the screen width, and the strip leaves the bottom row visible.
- Tap a unit in the strip, then tap a highlighted cell. Offer drag and drop as well.
- During a drag, show the selected cell just above the player’s finger so it stays visible.
- To reposition a unit, select it on the board and tap another available cell. The “Undo” button restores the previous layout.

### Linking a layout to a squad · proposed playtest

Store the squad roster and fortification layout separately. A squad preset could link to a favorite layout so players can apply both with one tap. Multiple squads could share the same layout.

For example, the “Mobile Squad” preset links to the “Center” layout. The preset card shows a preview of the layout and the cost of each part. Tapping “Apply both” loads the squad and places the fortifications. The player can also switch layouts or use the squad alone.

If both purchases share a budget, check the combined cost against the tokens left after earlier purchases. If the squad alone fits, keep it on the list. Show how many more tokens the layout requires and let the player switch layouts or proceed without one.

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

At the start of the turn, a script can see a hidden enemy on the left. It takes the right path only when the left is occupied. Before resolution, the player’s hints must look the same whichever path the script will take. Afterward the player can infer why it turned right. The cell on the left stays hidden unless movement reveals it.

The reverse can also happen. A skill revealed a distant enemy last turn. The player can use that sighting to plan a manual order. If the cell lies outside the automated unit’s vision, its script cannot see the enemy.

### Scenarios to test

- Send the same unit along the same route with a short script and then a long one. With identical paths and no skills in use, the player should see the same area revealed even if the scripts saw different things.
- Check how accurately the player can infer a hidden enemy’s position from the direction the automated unit takes at the fork.
- Compare two scripts on the same unit with the same number of action tokens. With the first, the unit spots the enemy before the fork and can turn away. With the second, it spots the enemy later but can choose between attacking and defending. Test when it pays to drop a script step for extra vision.

### Ideas for testing scripts

- A small board preview in the script editor could show which cells the unit would lose sight of if the player added another step. Players could then weigh that trade-off before the match.
- If automated units can take several actions in a turn, test when their vision should update. With updates after every step, even a unit with limited vision might notice a change and react before the next manual order.

## Open questions

See the [questions for each stage](questions.md) for what to check next in fog, setup, skills and scripts.
