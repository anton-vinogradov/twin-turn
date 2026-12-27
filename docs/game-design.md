# Twin Turn · Core design

**English** · [Русский](ru/game-design.md) · [Design guide](README.md)

Design revision 0.19 · Full game · [First browser release](release-0.1.md) · [Fog trial](fog.md)

Revisit a core premise only when we can explain what we got wrong and record the reason in the [decision log](decisions.md). Keep candidate rules in [design options](options.md) and tunable values in [balance](balance.md).

## Game format

Twin Turn is a tactical duel against another player or a [bot](bot.md). In either mode both sides plan and act together. A match should take **10–30 minutes** from setup to the result. All gameplay options are available from the first match. There is no grind. Players can save presets and scripts between matches.

**Easy to start, hard to master.** A newcomer should be able to play a full match with manual orders and no custom scripts or presets. Squad building, reading an opponent, tactical play, writing scripts and adapting during battle can each decide the outcome.

The [basic tactics](tactics.md) should make sense in the first match. With experience, players learn when to break from a familiar plan, how to combine exceptions to the rules and how to spot an opponent doing the same.

Both players start with the same budget. How you spend it determines what your squad can do and what you can learn about your opponent. Each turn, you use that knowledge to anticipate their plan while they anticipate yours. Both plans play out together. What you see changes your next decision.

The first mobile target is iPhone in portrait orientation. We test the mechanics in a browser and plan to share game logic to keep the Android port inexpensive. English is the primary project language. The first release supports both English and Russian.

## Match setup

Before bidding on the budget, players could [vote on revealing races](options.md#revealing-races) and then [choose a board](options.md#choosing-a-board).

For now, only the opening votes and bids involve chance. Once battle starts, the same state and orders give the same result. [Skills with a chance of success](options.md#agreeing-on-match-settings) remain an open question.

The starting budget in tokens is the first **numerical** setting. Each player bids their preferred value. For each numerical setting, the game flips a separate coin and randomly picks a value between the winner’s bid and the midpoint of the two bids. Matching bids give the agreed value. Both players get the same result and each spends their own budget.

## Races

The initial roster has three races with substantially different tactics. Each player chooses independently. The roster can grow while existing races and presets remain available. [Race identities](races.md) are separate from specific abilities and numbers.

## Religions

Humans can choose among many religions. The Others start with exactly two paths, worshipping their god or joining the Renegades. Orcs share [one faith across the horde](races.md#faith-of-the-horde). Some Human religions turn restrictions into tactical advantages. The individual [beliefs and bonuses](religions.md) are proposals.

## Squad building

Units, skills and information about the opponent draw on the same starting budget. Each player can build a squad from scratch or load a saved preset. Only presets the player can still afford appear. Players can spend the remaining tokens on additional purchases.

## Skills

Skills may be common to all races or specific to one. Units of the same type can carry different skills. Some skills are repeatable, others work once, and some trigger when the unit dies. A skill can activate another skill in its place. [Skill combinations](skills.md) and [area effects](turn.md#area-effects) illustrate the choices.

A race or skill can grant an [exception to a general rule](skills.md#exceptions-to-a-rule). Under the right conditions, even a weak unit can decide the battle.

## Information about the opponent

Players can inspect every possible ability. The opponent’s actual skills, religion and other private choices are hidden by default. Players can draw conclusions from visible events. Learning the opponent’s race alone leaves their skill choices hidden.

Players spend starting tokens on information directly or buy skills to obtain it. A purchase reveals only the information it covers. [Which information will players pay for?](playtests.md#scouting-an-opponent) That question remains open.

## Board and deployment

The board consists of square cells. Each player sees their side at the bottom and the opposing side at the top. After building a squad, players deploy their units on their own side. Deployment should be quick and comfortable on a phone. Fortifications and traps are separate purchases. Players can load a saved fortification layout.

## Unit control and fog of war

Fog of war covers the player’s map at the start of battle. Movement and skills reveal parts of the board.

Units of the same type can operate in either control mode. They keep the same rules for movement, attack and defense. The silhouette identifies the type. A distinct frame shape lets players recognize automated units even without color.

| Property | Manual control | Automated control |
| --- | --- | --- |
| Who chooses the order? | The player or bot | A script prepared before the match |
| Available information | Everything the player can see | Only the unit’s own vision, unaffected by fog of war |
| Actions | One action per shared turn | Each action costs action tokens |

An automated unit acts during the shared turn. It has no turn of its own and accepts no manual order for that turn. Whether it can spend tokens on more than one action in the same turn is [still open](options.md).

### Vision and actions

Fewer script steps give an automated unit wider vision, up to a maximum. Action tokens compensate for its limited perspective. The script keeps its view private. In either mode, movement reveals terrain to the player only along the path the unit actually takes.

[Scouting a route](playtests.md#scouting-a-route) should help the player decide what to do next. For example, a script can send a unit down a side passage. On the next turn, the player can use the terrain it uncovered to decide whether to send the rest of the squad that way.

## Simultaneous turns

Both players have the same time limit for planning. We’re considering [planning time as a second numerical setting](options.md#when-to-submit-bids).

Tap a friendly manual unit on the [battle screen](screen.md) to choose from the actions that appear beside it. Once assigned, the action’s icon stays on the unit. The board shows its route or target. Players can read the plan without opening a description. Units awaiting orders and automated units each have their own marker.

Players can change or cancel manual orders until their plan locks. When time runs out, each manual unit attempts its last assigned action or skips the turn if it has no order. An unfinished edit leaves the previous order in place. Canceling the order clears it. Automated units follow their scripts without waiting for input.

All actions on one side resolve together with all actions on the other. The outcome must be independent of submission order, player side and processing order. Players should understand why an action succeeded or failed within the limits of their information.

[Turn resolution](turn.md) shows how movement, hits and losses might interact. Check the [status of each conflict](conflicts.md) and compare outcomes on the [same board](playtests.md).

### Attack timing

By default, attacks check positions **at the end of movement**. An attack checks **starting positions** instead when the unit or the skill used says so. For a strike on a cell, this determines which occupant takes the hit.

We also want to explore **reactions to movement**. An enemy might cross a passage and leave it empty by the end of the turn. How a unit prepares to react is [still open](options.md#skipping-a-turn).

## Victory

Capture the opposing objective, provisionally called the HQ. Reaching it is insufficient. A player must destroy it or eliminate the entire opposing squad, which automatically captures its HQ. Simultaneous capture of both HQs is an open question.

The match has a limit on the number of [shared turns](turn.md). Both players see it from the start. Staying on defense for too long should carry a risk. Each turn you wait gives your opponent time to build up forces or take a stronger position. They still need enough turns to use that advantage.

We’ll [test the turn limit](options.md#the-cost-of-waiting) first. How to decide the result if both HQs still stand at the limit remains open.
