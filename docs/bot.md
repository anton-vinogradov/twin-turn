# Playing against a bot

**English** · [Русский](ru/bot.md) · [Development stages](README.md#development-stages)

**Game mode.** A player can play a complete match against the computer. The bot takes the other player’s seat. It issues orders to manual units. An [automated unit](game-design.md#unit-control-and-fog-of-war) on either side still follows its own script.

## First playable match

**Proposal.** Start a local match in a portrait browser with the [first battle](first-battle.md) already set up. The player starts as South with their squad at the bottom, gives or changes orders, then taps Ready or waits for the deadline. After each turn, show what moved, what stopped and why, hits and losses. At the end, explain the result and offer a rematch from a fresh board.

The bot plans from its own view at the start of the turn. It has the same legal orders, deadline and [limits](balance.md#first-battle-values) as the player. It gets no human orders, draft edits or time spent planning. It commits once. Resolve as soon as both plans lock. The ordinary timeout rule also covers a missing bot order.

### A predictable first opponent

Try one simple opponent so we can reproduce a bad decision. Each manual unit uses the first applicable choice below. Measure distances as in the [attack rule](first-battle.md#one-turn).

1. Attack the opposing HQ if it is in range.
2. Otherwise attack a visible enemy in range. Prefer the one closest to the bot’s HQ. Break ties from left to right, then bottom to top on the bot’s own screen.
3. Otherwise take one step closer to the opposing HQ. Prefer forward, then left, then right, then back. Avoid cells the bot sees occupied. If no such step exists, defend.

The HQ locations are public on this board. Use the ordinary collision rules even when two of the bot’s units choose the same cell. The bot has no special way to reserve a cell or undo an order.

## Checks

- **Sealed plans.** The bot plays North. B2 attacks B4 and D2 attacks D4. If South waits, both attacks hit. If South orders B4 → B5 and D4 → D5, the same attacks miss. The bot must commit to the same targets even if the player changes or cancels an order.
- **A full game.** Let South skip every turn. North should win by eliminating the squad on turn 2. Swap sides and rotate the board. The outcome should rotate with it.
- **After a retreat.** Start another match. If both attacks miss because South retreated as above, the bot should advance B2 → B3 and D2 → D3 on the next turn.
- **When fog arrives.** Hold the bot’s view and memory fixed. Move a hidden enemy and change its orders. The bot must still submit the same plan. A collision may change the result. Reveal the enemy through scouting and check that the bot can use the information in the next plan.
- **When setup arrives.** Give the bot the same votes, budget and deployment limits. Check a full match from the first vote. It must choose without seeing a sealed bid, hidden race or private loadout.

## Can a player outthink the bot?

Try a [flank](tactics.md) from the starting position. Give only South’s orders. Let the bot choose North’s plan on every turn.

| Turn | South | Expected result |
| --- | --- | --- |
| 1 | B4 → C4 → C3 and D4 → E4 → E3 | Both attacks miss. The bot now sees a threat in the center. |
| 2 | C3 attacks C1. E3 → E2 → E1. | Both defenders hit C3. That unit dies but takes 2 health off the HQ. Its ally reaches the flank untouched. |
| 3 | E1 attacks C1. | Only one defender can hit E1. The attacker survives with 1 health and destroys the HQ. South wins. |

**Model check.** A separate calculation reproduced this win, the opening, the retreat and the bot’s win against an idle opponent. This tests the proposed behavior. The bot and its access to information still need testing in the game.
