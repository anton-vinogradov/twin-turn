# What’s missing from a complete match?

**English** · [Русский](ru/questions.md) · [Design guide](README.md)

The [core design](game-design.md) gives both players the same budget, keeps their plans secret and resolves them together. The questions below come from trying to play a full match under those rules. The order is a proposal for testing. None of the examples commits us to an outcome.

## Start with one attack

A Phantom stands on C3. A Scout targets it. During the same turn the Phantom moves to D3 and another unit enters C3. **What did the player aim at?**

- If the order targets a **cell**, an end-of-movement hit lands on the newcomer.
- If the order targets a **unit**, the game must decide whether the attack follows the Phantom to D3. What if the Phantom is now behind cover, outside range or hidden?
- If the hit is checked **at the start**, the original Phantom can take damage even after moving away.

We already have [three timings for area effects](turn.md#area-effects). We still need to distinguish the target of an ordinary attack from the time of the hit. Repeat the example with an ally protecting the newcomer. Which hit can the ally block? What if the newcomer is an ally?

**First test.** Ask both players to predict the result from the [order icons](screen.md) before running the turn. Then ask them to explain what happened from their own replay. A player should be able to tell whether they selected a figure or a cell before confirming.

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
