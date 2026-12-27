# Repeatable scenarios

**English** · [Русский](ru/playtests.md) · [Design guide](README.md)

[Overview](game-design.md) · [Simultaneous turns](turn.md) · [Options](options.md) · [Balance](balance.md) · [Races](races.md)

The [first battle](first-battle.md), [movement tests](../test/movement.test.ts) and [bot checks](bot.md#checks) run in the engine. The examples below isolate individual rules and may use different values. Model results and player feedback are separate.

## Three plans against the bot

**Engine results at [36e487b](https://github.com/anton-vinogradov/twin-turn/tree/36e487be7402bd6a1c5e07cfe134eb305c1e2551).** Start a fresh match for each cell. Play South without scanning. Let the bot make its usual decisions, including when to scan.

| South’s plan | Open board | Fog |
| --- | --- | --- |
| Give no orders. | Squad lost on turn 4 | Squad lost on turn 5 |
| Defend with every survivor every turn. | Draw on turn 12 | HQ lost on turn 7 |
| Repeat the [first trailer](release-0.1.md#the-first-trailer) with the default routes. | Enemy HQ destroyed on turn 4 | Enemy HQ destroyed on turn 4 |

The bot sees different targets in the two modes. These results tell us which turns to revisit with players. They don’t establish the right price for a scan or the right strength for a shield.

## Reading a flank

**Two players on paper, still to try.** Stop after turn one of the [first trailer](release-0.1.md#the-first-trailer) on the open board. South has a wounded fighter in the center. Can North afford to let that fighter live to stop the rush?

- South leaves D5 idle and moves from F4 to E3. The fighter on B4 can rush through C4 to C3 or fire at B3.
- North fires from B3 at C3 and from F3 at F4. The fighter on D3 can join the volley on C3 or finish off the fighter on D5.

Write down one choice each and predict the opponent’s move before revealing either plan. **Engine check.** Two shots on C3 kill the rushing fighter. If South fires instead, both shots miss and the center survives. A shot at D5 always takes the center in this example but lets the flanker through with 1 HP if they rush.

Swap sides. Ask what the other player stood to gain and what you would change next turn. If both people just guessed, try a position with a clearer threat.

## Scouting the flank

**Stage 4A · [engine results](../test/deployment.test.ts).** Start with [deployment](screen.md#hidden-deployment). First compare vision without a scan. Leave B6 idle, retreat from D5 to D6 and move the right fighter two cells forward. With Flank the fighter reaches F4 and sees one Orc on F3. With Center they reach E4 and see two Orcs on D4 and F3.

Now pick Flank and repeat the [first trailer](release-0.1.md#the-first-trailer). Save the scan. By the end of turn one the fighter on B4 can see the left Orc. If it’s on B3, move from B4 through C4 to C3. If it’s on C3, move from B4 through B3 to B2. Keep the other orders from the trailer. On turn three either position puts C1 within reach. Pick the clear route and two hits destroy the HQ on turn four. Pick the other route and the Orc blocks the fighter. The strike from the other flank leaves the HQ with 2 HP.

## One Orc, two starts

**Browser check.** Open a [fresh match](https://anton-vinogradov.github.io/twin-turn/?mode=deploy&lang=en). Switch from Flank to Center and back. Tap Deploy. After two turns tap **New battle** without reloading the page and pick Flank again. Only [one Orc’s starting cell](bot.md#bot-starting-positions) changes.

On turn one move B6 → B5 and D5 → D6. Leave F6 idle. Queue a scan and tap Ready. The left Orc appears on C3 in the first match and B3 in the second. The others are on D4 and F3. Without a scan, the same orders give South identical positions and events in both matches.

On turn two defend D6 and leave F6 idle. The fighter on B5 has one shot. Where will the Orc be when it lands?

| Scan shows | What the bot does | Fire at B3 | Fire at C4 |
| --- | --- | --- | --- |
| B3 | Stays and fires back. | Hit | Miss |
| C3 | Advances to C4. | Miss | Hit |

**What South sees.** The table shows the engine’s result. At impact, B3 is back in fog. The log says “Result unknown” for either shot at that cell. South can see C4 and the result there. The scan showed the Orc’s position, leaving the player to predict its next move.

**With players, still to try.** Use two prepared views of the same turn. Ask where to aim from the ordinary view, then show the scan and ask again. Keep the bot’s order hidden. Show the outcome only after both answers. Vary which layout people see first. Record what they learned and whether that changed their plan. This checks how they use a snapshot. The [purchase trial](design-stages.md#stage-4-in-four-trials) asks what they would give up to get one.

### Lead the Shot trailer

[Watch on the site](https://anton-vinogradov.github.io/twin-turn/?mode=deploy&lang=en#trailer) · [GIF](art/lead-shot.gif) · [Recording script](../tools/lead-shot.cjs)

Reload the page and choose Center. Leave the right fighter on E6. Repeat the first turn with a scan. The snapshot shows an Orc on C3. Defend D6 and shoot from B5 at the empty cell C4. The Orc walks into the shot and survives with 1 HP.

To record after [building](release-0.1.md#rebuild), run `node tools/trailer.cjs ru deploy` and `node tools/trailer.cjs en deploy`. Rebuild with both recordings. Open `dist/deploy.html` to start at deployment offline.

## Blind fire

Try [both openings](fog.md#try-two-openings). On turn two compare defending with firing back at B3 and D4. On turn three stay in place.

**[Test result](../test/fog-session.test.ts).** Both Humans kept 3 HP behind shields. Trading shots left them with 1 HP each. The log showed “Result unknown” twice. Only on turn three did two wounded Orcs emerge at B4 and D5 with 1 HP each. Replaying turn two still hides their health. What would a player do if they saved the scan for a later turn?

## Two paths to one cell

Start a [browser match](bot.md) in v0.1.0. Order D5 → C5 and B6 → B5 → C5. Leave the third fighter idle. Tap Ready. Start over and use [Other route](screen.md#browser-match) to send the second fighter through C6 instead.

**Expected and reproduced in the engine.** The first fighter reaches C5 on step one. The second stops on B5 or C6 on step two because C5 is already occupied. The bot’s attack on D5 misses in both runs. Check whether a player can explain the stop from the replay and distinguish it from [two fighters arriving together](conflicts.md#move-01).

## Editing at the deadline

On turn one, confirm defense on D5. Preview an attack on D3 and let the [clock](turn.md#orders-and-the-timer) run out. Start over and use **Clear** to remove defense before previewing that attack. On the third run, confirm the attack in time.

**Expected and reproduced in the engine.** The bot always attacks D5. With the shield still assigned, both fighters keep 3 health. After clearing it, D5 has 1 health and D3 has 3. After confirming the replacement, both have 1. Check that the icon on the fighter shows which order is in force while the player edits.

## Small board tests

Use a 5 × 5 board to isolate movement conflicts, area effects and scouting. Columns A–E run from left to right and rows 1–5 from top to bottom. Reset the board before each scenario. Each path starts on the unit’s initial cell. All other cells are empty.

Keep the starting state, both locked plans, the rule version and the expected outcome together. Record each step, the final board and what each player can see. Use the same coordinates for both plans.

## Tactics on a phone

**First choice to try · 9 × 10.** The current 7 × 7 match puts the center fighters in firing range on turn one. With ten rows they start five steps apart. Nine columns leave room to go around the sides. Keep 7 × 7 for the fixed comparisons in 4A.

**[Engine comparison](../tools/board-study.ts).** Run `node tools/board-study.ts`. Three fighters start on each side. The center is two rows ahead of the HQ. The wings are one row ahead and one column in from the edges. South moves straight ahead one or two steps per turn, firing at the nearest visible target when in range. South saves the scan. North uses the browser bot. Each pair below gives the turn South first sees an enemy fighter and the turn either side first takes damage.

| Board | One step | Two steps | Cell width on a 375 × 667 screen |
| --- | --- | --- | --- |
| 7 × 7 | 2 / 3 | 1 / 2 | 48 px |
| 7 × 10 | 2 / 3 | 2 / 3 | 38 px |
| 9 × 10 | 2 / 3 | 2 / 3 | 37 px |
| 9 × 11 | Neither by turn 12 | 2 / 3 | 34 px |
| 9 × 12 | 3 / 4 | 2 / 3 | 32 px |
| 9 × 14 | 4 / 5 | 3 / 4 | 27 px |
| 11 × 16 | 5 / 6 | 4 / 5 | 24 px |

On 9 × 11, one-step advances kept contesting the middle row in fog. A change of pace broke the pattern. These are two openings on empty terrain. The widths are rounded CSS pixels measured in a separate portrait browser prototype. They tell us how much space is available. We still need to measure missed taps on a phone.

**Next test with players.** Compare [three board choices](options.md#choosing-a-board) on the same phone with the same squads. Try cover on the two flanks in a separate pass. Does extra space open up a route while keeping the [plan](screen.md) readable?

1. Fit both halves on screen without scrolling. Show the player’s HQ at the bottom and the opposing HQ at the top if its location is known. Repeat with the opposing HQ hidden.
2. Assign a move to one unit and an attack to another. Mark each order with an icon on the unit and draw a line to its destination or target without text. Leave one manual unit without an order next to an automated unit of the same type.
3. Give the player one screenshot. Ask them to trace both orders, find the unit still waiting for input and pick a way around the center using cover. Then let them tap the route. Record decision time, mistaken targets and missed taps. Swap the order of the two boards for the next player.
4. Tap a manual unit at the edge of the board, then one surrounded by allies. The action menu should open beside the unit, stay on screen and leave both the selected figure and nearby orders visible.
5. Keep the player’s view and orders fixed. Move a hidden enemy and change its order. Check that the menu, enabled actions, icons and target highlights stay the same.

## Invariants across rule changes

- **Symmetry.** Replay each turn with the plans submitted in reverse order, then shuffle the order in which units are processed. In a separate run, swap sides and rotate the board and plans 180°. After undoing that transformation, positions, damage and each player’s view must match the original.
- **Fog.** Player 1’s automated unit at C4 can see B2. Its script moves to D4 if B2 is occupied. Player 2’s unit waits at B2, hidden from player 1. Assume movement reveals only the cells traversed. The unit moves to D4. Player 1 sees the path, while B2 stays hidden even in the replay.

## Predictions under the proposed turn rules

Use the [movement and damage proposal](turn.md). For the [area test](turn.md#area-effects), mark C3 with an effect that can hit either side. Run each timing separately.

| Case | Player 1 plan | Player 2 plan | Expected outcome |
| --- | --- | --- | --- |
| Gridlock | C4 → C3 (fallback D4), C5 → C4 | B3 → C3, D3 → C3, A1 → A2 | Three units contest C3 and stop. C4 remains occupied, so the follower stays on C5. Only A1 → A2 succeeds on the first step. |
| Area timing | B3 → C3 → D3, C5 → C4 → C3 | C3 → D3 → E3 | At start, hit the unit from C3. On entry, hit the units from B3 and C5 on successive steps. At finish, hit only the unit from C5. |
| Damage exchange | Unit at C3 attacks D3 | Unit at D3 attacks C3 | Both attacks are lethal. Both land before losses are applied. Both units die. |

## C3

**Question.** Does a fallback cell help a squad get through a blockage? Use the gridlock above. Keep the two plans and the first step identical. Change only [MOVE-10](conflicts.md#move-10).

| Check | Expected outcome |
| --- | --- |
| First step in both versions | Under [MOVE-01](conflicts.md#move-01), C3 stays empty. C5 cannot enter C4. A1 reaches A2. |
| A · Stop | No one else moves. |
| B · Free fallback | On step two, C4 moves to D4. C5 stays put because it has no fallback. |
| B · Two fallback orders | Give the unit at D3 the same fallback, D4. On step two both stop. D4 stays empty. Neither gets a third try. |
| B · Hidden occupant | Go back to one fallback. Put a stationary, hidden opponent on D4. The planning hints stay the same. The unit at C4 cannot enter D4. The replay must not reveal the opponent. |

**Movement model results.** A separate model reproduced the predicted positions for both options. When two units tried to enter D4 on the second step, both stayed put. When D4 was occupied, the attempt also failed. Swapping sides preserved the outcome. The model did not test planning hints, fog of war or replay clarity.

**Check the explanation.** Hide B3 and D3 from the first player. Their unit on C5 can see that its ally stayed on C4. Ask why C5 stopped. “C4 was still occupied” is enough. Showing the number or positions of the hidden units would reveal too much.

**Record the result.** For each version, record the positions after each step and what the players could explain. Also measure planning time and how often the same blockage recurs. We haven’t tested these choices with players yet.

## Scouting a route

Put two units of the same type at C4 and B4. On the [battle screen](screen.md), check that the player can tell which one follows a script and which one takes orders. Neither has a scouting skill.

1. **Turn 6.** The automated unit spends one action token to follow C4 → D4 → D3 as scripted. The unit at B4 waits. The opponent holds position. The automated unit acts during the shared turn and gets no separate turn.
2. **What the player learns.** In this test, movement reveals only the cells the unit crosses. A trap goes off on D4. The scout reaches D3 with 3 of 5 health and 2 action tokens left. The player sees where the trap went off. The script’s vision reveals no extra cells.
3. **Turn 7.** Before showing the result of turn 6, ask how the player plans to reach D5 from B4. Once they see the trap, do they switch from C4 → D4 → D5 to B5 → C5 → D5? Check that the screen shows when the trap went off. The cell is hidden again, so the player cannot tell if the trap is still armed.

Repeat with the automated unit waiting. Compare orders, action tokens spent and damage to the whole squad, including the scout.

## Scouting an opponent

**When would a player spend tokens on information instead of another unit or skill?** This is the main open question for [scouting](skills.md). We haven’t run the test yet.

Take two Human squads that look identical. One has [Sanctuary](religions.md#humans), the other doesn’t. An area strike works against the first. A targeted skill might be better against the second. The opponent doesn’t know which squad they face.

1. **Is the information useful?** Give the player both types of attack. Ask them to choose an order before showing the opponent’s faith. Reveal it and see whether they can improve their plan. Repeat with just one type of attack available.
2. **When is it useful?** With the same starting budget, compare buying information before building the squad, using analysis in battle and buying Reserve. Include the option to buy none of them. Record what the player would have bought instead.
3. **What did the player pay for?** Compare how often players buy scouting, use it and change a decision. If everyone spends Reserve on protection, its popularity tells us nothing about demand for analysis.

If free information changes nothing, reconsider what it reveals or when it arrives. If it helps but players won’t buy it, try a different price or include it with a map scan. If everyone buys it, check whether playing without it remains viable.

If a player already knows they face Orcs, they know their faith. Test demand for information about skills instead. When the race is hidden, the list of available purchases must not give it away.

## Hidden skills

Use the [proposed skill rules](skills.md) for these checks. Each row describes a prediction.

| Situation | What to check |
| --- | --- |
| Inspection on a phone | Tap a manual unit to see actions beside it. Tap an ability to inspect it, even if it’s unavailable. Closing the panel preserves the order icon, route or target and all tokens. |
| Two identical units with different skills | Before analysis, compare panels, icon counts, targeting hints, costs and replays. As long as visible events match, none should give away the loadout. |
| Only faith is confirmed | Possible skills are still listed. None is marked as confirmed. |
| Analysis and replacement on the same turn | For this test, analysis reveals the equipped Reserve skill. Only ordinary visible consequences hint at the chosen effect. Information arrives after the turn and never changes earlier replay frames. |
| Repeatable skill invokes a single-use skill | The spent charge stays unavailable on the next attempt. Only the owner sees why. |
| Both last units die together | Each on-death effect triggers once. Swapping sides preserves final positions, casualties and the outcome. |

## The wounded Scout

**Proposed test for [withdrawal or bait](tactics.md).** Anya attacks C3. A hit would kill Boris’s Scout. Boris orders it from C3 to the empty cell D3. Its only ally stays on E3. Both orders lock before either player sees the other’s plan.

Try one version of [protection on death](skills.md#building-different-versions-of-one-unit). When the Scout dies, an ally sharing an edge with its final cell gains protection for the next turn. Use the proposed [turn sequence](turn.md#from-plan-to-outcome) in all four cases.

| Anya’s attack on C3 | Scout without the skill | Scout with the skill |
| --- | --- | --- |
| At finish | C3 is empty. The Scout survives on D3. | Same result. No protection. |
| At start | The attack hits. The Scout reaches D3 and dies there. | The Scout dies on D3. Its ally on E3 gains protection for the next turn. |

Repeat the last case with the ally on E2 instead. The Scout still dies on D3. The ally is now diagonally across from it and gains no protection.

Put the ally back on E3 and let Anya choose her target again. In one match, she only knows the skill exists. In another, her scouting confirmed it on the previous turn. Is it worth leaving the Scout alive to deny its ally protection? What order would Boris give if he expected her to do that?

## Orc groups and hordes

Test how a unit’s health and the presence of other Orcs affect its attack. Keep the target, distance and order fixed. Run the same group through four cases.

| Group condition | Alone | In a horde |
| --- | --- | --- |
| Full health | Record the original attack power | Identify the advantage the horde gives the group |
| After taking damage | The group deals less damage than at full health | Check the loss of attack power with the same neighbors. Record separately whether their strength changed. |

If neighbors also lost strength, check how the game calculates [horde strength](races.md). Repeat with an individual fighter who lacks this trait under the same conditions.

## When preset storage is ready

- **Saved presets.** Save a squad preset and a script for each starting race. Add a fourth race without changing existing costs. At the same budget, all three presets must still load with the original units, skills and scripts. The fourth race must also be selectable.
