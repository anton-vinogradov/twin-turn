# Open questions by stage

**English** · [Русский](ru/questions.md) · [Design guide](README.md)

The [first battle](first-battle.md) and the [browser match against a bot](bot.md) share trial rules. The [fog trial](fog.md) also tests what each side can see and remember. Address the remaining questions at the [stage](README.md#development-stages) that needs each answer.

## What should decide a match?

The [core design](game-design.md#game-format) gives both preparation and play on the board a chance to decide a match. Can a player recover from a poor squad choice by reading the opponent and changing tactics?

- **A first match on a phone.** Can a newcomer finish a match within the target time using manual orders alone? Which choices can they learn as they play?
- **Reading the opponent.** What clues does everyone get for free? What can paid scouting confirm while there’s still time to act on it?
- **Initiative.** When does [waiting one more turn](options.md#the-cost-of-waiting) become risky? Can the defender spot the threat in time to respond through the fog of war?
- **Player control.** What should a player still decide during battle if they delegate most of their squad to scripts?
- **Races.** When does the [predictability of Humans](races.md#humans--predictable-behavior) give them an advantage over an Orc horde or one of the Others in hiding? Can players anticipate the [exceptions](skills.md#exceptions-to-a-rule) available to each side?

## How the ideas fit together

| Ideas | What to check together |
| --- | --- |
| [Budget](game-design.md#squad-building) and [scouting](skills.md) | Does learning a fact change a decision while the player can still afford to act on it? |
| [Races and religions](religions.md) and hidden choices | Once players know the opposing race, what is still worth scouting? Orcs share one faith, but their skills can vary. |
| [Scripts](game-design.md#unit-control-and-fog-of-war) and fog | Can a Scout help its owner choose a route without sharing its private vision? |
| [Planning screen](screen.md) and autonomy | Can players tell what they ordered and what a script will decide later, without seeing what only the script knows? |
| [Squad size](game-design.md#squad-building) and [time to plan](turn.md#orders-and-the-timer) | Can players still command a large squad in time? Does the timer make automation a necessity? |
| [Movement and attacks](game-design.md#attack-timing) | One of the Others leaves C3 and another enemy takes its place. An ordinary strike on C3 hits the newcomer. A strike marked “At start” hits the departing unit. Can players tell from the order icon whether they aimed at the cell or at a specific unit? |
| [Reactions](options.md#skipping-a-turn) and simultaneous turns | Can a unit react to a passing enemy within the shared turn while respecting its action limit and the rule for missing orders? |
| [Results](turn.md#what-the-player-sees) and hidden information | Can both players explain the outcome from their own view without learning the other side’s secrets? |

## Before the first full battle

For stage 4, start with [four small trials](design-stages.md#stage-4-in-four-trials). Save questions about faith, barriers and traps for the first test that includes them.

| Stage | What to try first | What remains open |
| --- | --- | --- |
| 1. [Outcome](turn.md#from-plan-to-outcome) | Compare a capture, simultaneous captures and a draw at the limit. | Keep both types of draw? Which turn limits make waiting too attractive? |
| 2. [Bot and timer](bot.md) | The player edits or cancels an order when the bot is ready. Check the last assigned action at timeout. | Does immediate lock-in on Ready work well? When does the bot get too predictable? |
| 3. [Fog](fog.md) | A Scout stays put. An enemy crosses an adjacent cell and disappears. Compare the map, the bot’s input and the replay. | Can players tell a last sighting from a current position? When does the scan change an order? How should traps appear once the area is out of sight? |
| 4. [Squad building](options.md#building-a-squad) | Check what remains after buying information and loading a preset. Try spending everything on skills. | What makes a squad legal? Can it lack a way to damage the HQ? Can we sell information about faith with races hidden? |
| 4. [Deployment](options.md#deployment-and-presets) | Both HQs are surrounded by barriers neither squad can break. | Who sets the map and HQs? What is public before shopping? Which layouts do we reject? Which budget covers fortifications and traps? What positions belong in presets? When can a trap stop movement? |

## When adding scripts and skills

- **Can movement send a message?** At a [fork](options.md#a-fork-in-the-path), the script turns right only if it sees a hidden enemy on B2. The owner knows the script. Its movement gives away the answer even if B2 stays dark. Decide what players may infer from real actions and check that previews reveal nothing before those actions occur.
- **How does a script resolve a tie?** Place two equally good targets at the same distance. Reverse the order of the unit list, then rotate the board and swap sides. What should decide the target? What happens when no instruction applies or there are too few tokens?
- **Who spends an action?** A [squad skill](skills.md) can substitute for another skill. Can its owner also order every manual unit? Decide when to spend a charge if the target disappears.
- **When does the last unit count as dead?** An Orc dies, produces offspring and triggers a skill that defeats the last enemy. Can a second death trigger more effects? Resolve this case before checking both HQs. [Related turn examples](turn.md#interaction-tests)
- **Script complexity.** How do we count steps in a branch? How does that change vision? [Script options](options.md#vision-and-automated-units)
- **Action tokens.** Where do automated units get tokens, when do they replenish and how many actions can a unit take per turn? When only spent automated units remain, should the match end early or run to the limit? What about repeated positions in the full game?

## Before two players connect

1. **Joining and waiting.** Can a phone and a browser share a match? What happens if a player leaves during the [race vote](options.md#revealing-races), shopping or deployment? Can the other player leave without recording a defeat?
2. **The last order.** A call interrupts a player just after they tap to replace an order. The connection returns after the deadline. Which order was accepted? How does the player find out? Repeat with a duplicate submission and an explicit cancellation. [Local timer rules](turn.md#orders-and-the-timer) cover only the orders already accepted.
3. **The next turn.** One player skips the animation, the other watches the replay. When does the shared clock start? What can a returning player review without pausing the opponent?
4. **Leaving and reviewing.** How does the game distinguish surrender from a dropped connection? Which secrets survive the end of the match? Check that a player using English and one using Russian can each explain the result from their side of the board.

## Before the mobile releases

Play one match on iPhone and in the browser, then repeat on Android. Which board lets players edit orders one-handed? What persists when a solo match goes into the background, and what continues online? Compare board sizes and planning time in the [phone test](playtests.md#tactics-on-a-phone).

## Where the answers go

Put competing answers in [options](options.md) and give them a [repeatable example](playtests.md). Once we decide, link to the [decision](decisions.md) here and keep the rule in its own section. Prices, distances and durations belong in [balance](balance.md).
