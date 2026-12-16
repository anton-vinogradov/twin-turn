# Design options and examples

**English** · [Русский](ru/options.md) · [Design guide](README.md)

[Game design](game-design.md) · [Balance](balance.md) · [Simultaneous turns](turn.md) · [Races](races.md)

This page collects proposals and examples for discussion. The [game design](game-design.md) describes the core ideas. The [balance notes](balance.md) cover the values we still need to tune. All numbers below are illustrative.

## Setting

The current preference is an original world set in the future. The art style, story and final names are still open.

## Religions

A religion could reward a particular play style. Here are three ideas to try separately. The names and effects are provisional.

- **Humans · Vow of mutual aid.** Two units cover each other on the same turn. Both gain extra protection. Is it worth taking both away from the attack?
- **Phantoms · Vow of silence.** A Phantom spends a turn in cover, undetected and without attacking. It gains brief protection during its next attack. If its lifespan is limited, is this worth a full turn of preparation?
- **Orcs · Call and response.** Several units in the horde independently choose the same target this turn. If they strike together, they gain the horde’s advantage. An Orc group on one cell gets one voice, however many fighters it contains.

Try the Orc call and response as a way to trigger [the horde’s advantage](races.md#faith-of-the-horde). Compare it with a version where standing together is enough. Test one way of gaining the advantage at a time.

Keep the positions fixed and change one unit’s order. Then restore the shared target and check what happens if one participant cannot reach it. Test separately whether the sound of the response gives away hidden units.

For Humans and Phantoms, the choice of religion, its cost and how it fits into presets are open questions. We still need a separate tactical mechanic for Humans.

## Battle objective

The working name for the objective is the HQ. We could mark it with a flag and give it hit points.

### Simultaneous capture · proposed playtest

Once both sides have carried out their orders, the game checks both HQs at the same time. If only one player has captured the opposing HQ, that player wins. If both have captured the opposing HQ, the match ends in a draw. If neither has, the next turn begins.

For example, Anya’s last unit destroys Boris’s HQ and dies on the same turn. Boris’s HQ is destroyed, and Anya’s HQ falls automatically because she has lost her entire squad. Under this proposal, the match ends in a draw.

## Agreeing on match settings

One open question is whether this stage should be the only source of randomness in the game.

### Example token bids

Anya wants a budget of 100 tokens per player. Boris wants 200. The midpoint is 150.

| Coin toss winner | Range for the random draw | Example outcome |
| --- | --- | --- |
| Anya | 100 to 150 | Each player gets 120 tokens |
| Boris | 150 to 200 | Each player gets 180 tokens |

If both players bid the same amount, the outcome is already known. We still need to decide how to draw a whole number when the midpoint is fractional and whether both ranges should include the midpoint when it is a whole number.

### When to submit bids

The token budget is the only setting defined so far. Once there are more settings, we can compare two approaches.

- **One setting at a time.** Both players bid on the first setting, see the result and take it into account when bidding on the next.
- **All at once.** Both players submit all their preferences before the first draw. The game then resolves each setting separately.

For the second approach, we could hide the bids until both players have confirmed them. Agreeing on match settings would then become the first simultaneous turn of the match.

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

**Proposed playtest.** The player selects the cells while planning the turn. Each skill could specify [when to check for hits](turn.md#area-effects). For example, Pulse could hit units in the area at the end of movement. Other skills could check where units started or whether they entered the area along the way.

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

## Vision and automated units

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
