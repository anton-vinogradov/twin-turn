# What’s missing from a complete match?

**English** · [Русский](ru/questions.md) · [Design guide](README.md)

Start with the [core design](game-design.md). The first questions concern how the ideas fit together. The examples below can wait until we try each part of a match.

## How the ideas fit together

| Ideas | What to check together |
| --- | --- |
| [Budget](game-design.md#squad-building) and [scouting](skills.md) | Does learning a fact change a decision while the player can still afford to act on it? |
| [Races and religions](religions.md) and hidden choices | Once players know the opposing race, what is still worth scouting? Orcs share one faith, but their skills can vary. |
| [Scripts](game-design.md#unit-control-and-fog-of-war) and fog | Can a Scout help its owner choose a route without sharing its private vision? |
| [Movement and attacks](game-design.md#attack-timing) | A Phantom leaves C3 and another enemy takes its place. An ordinary strike on C3 hits the newcomer. A strike marked “At start” hits the Phantom. Can players tell from the order icon whether they aimed at the cell or at a specific unit? |
| [Reactions](options.md#skipping-a-turn) and simultaneous turns | Can a unit react to a passing enemy within the shared turn while respecting its action limit and the rule for missing orders? |
| [Results](turn.md#what-the-player-sees) and hidden information | Can both players explain the outcome from their own view without learning the other side’s secrets? |

## Before the first full battle

| Situation | Decision we need |
| --- | --- |
| [Choosing a squad](options.md#building-a-squad) | One player spends the entire budget on skills. Can a squad start empty or without a way to damage the HQ? When do players commit to a hidden race and faith relative to buying information? |
| [Deploying](options.md#deployment-and-presets) | Both players surround their HQs with obstacles neither squad can break. Is that a legal setup? Who chooses the terrain and HQ locations, and what does each player know before buying a squad? |
| [Watching a passage](game-design.md#unit-control-and-fog-of-war) | A stationary Scout watches an enemy cross an adjacent cell and disappear. What did the Scout see? Which parts of the terrain, units and traps remain on the map or in the replay next turn? |
| [Executing orders](turn.md) | Two attacks hit a defending unit. Does defense apply once to the total or to each hit? If a trap blocks a route, can a unit still finish moving? |
| [Ending the battle](game-design.md#victory) | Both HQs stand and both squads survive, but the only units left are automated and out of tokens with no way to regain them. Can either side still win? How does the match end if the same position keeps recurring? |

A useful first milestone is a small match with two legal starting positions, one ordinary attack, movement and defense. Play it from deployment through a result, then swap sides. Keeping the same numbers makes it easier to tell which rule changed the outcome.

## When adding scripts and skills

- **Can movement send a message?** At a [fork](options.md#a-fork-in-the-path), the script turns right only if it sees a hidden enemy on B2. The owner knows the script. Its movement gives away the answer even if B2 stays dark. Decide what players may infer from real actions and check that previews reveal nothing before those actions occur.
- **How does a script resolve a tie?** Place two equally good targets at the same distance. Reverse the order of the unit list, then rotate the board and swap sides. What should decide the target? What happens when no instruction applies or there are too few tokens?
- **Who spends an action?** A [squad skill](skills.md) can substitute for another skill. Can its owner also order every manual unit? Decide when to spend a charge if the target disappears.
- **When does the last unit count as dead?** An Orc dies, produces offspring and triggers a skill that defeats the last enemy. Can a second death trigger more effects? Resolve this case before checking both HQs. [Related turn examples](turn.md#interaction-tests)

## Before two players connect

1. **Joining and waiting.** Can a phone and a browser share a match? What happens if a player leaves during the [race vote](options.md#revealing-races), shopping or deployment? Can the other player leave without recording a defeat?
2. **The last order.** A call interrupts a player just after they tap to replace an order. The connection returns after the deadline. Which order was accepted? How does the player find out? Repeat with a duplicate submission and an explicit cancellation. [Local timer rules](turn.md#orders-and-the-timer) cover only the orders already accepted.
3. **The next turn.** One player skips the animation, the other watches the replay. When does the shared clock start? What can a returning player review without pausing the opponent?
4. **Leaving and reviewing.** How does the game distinguish surrender from a dropped connection? Which secrets survive the end of the match? Check that a player using English and one using Russian can each explain the result from their side of the board.

## Where the answers go

Put competing answers in [options](options.md) and give them a [repeatable example](playtests.md). Once we decide, link to the [decision](decisions.md) here and keep the rule in its own section. Prices, distances and durations belong in [balance](balance.md).
