# Design stages

**English** · [Русский](ru/design-stages.md) · [Design guide](README.md)

**Proposal after reviewing stage 3.** Can I read a rival’s plan, make a better move with the right information and still win if I guessed wrong? Start with one turn. We can test that turn before building a shop or connecting two phones.

## What we know so far

The [development stages](README.md#development-stages) track what we can build and run. Here’s what we still need to learn from players.

| Working today | Question for a player | How to check |
| --- | --- | --- |
| 1. Two plans resolve together. | Can I explain why a shot missed and see a way to punish the same move next time? | [Play one turn on paper](playtests.md#reading-a-flank) with two people. Write down orders privately, reveal them together, then swap sides. |
| 2. A full match against the bot. | Can I tell when waiting puts my HQ at risk? | [Compare three plans](playtests.md#three-plans-against-the-bot). Pause before the threat lands and ask what the defender could still change. |
| 3. Each side gets a private view. | Which fact would make me change an order? | [Move one hidden Orc](playtests.md#one-orc-two-starts). Ask for an order before showing the scan and again afterwards. |

The same two-flank rush beat the bot in four turns with and without fog. A player can memorize this opening. With [different starting positions](playtests.md#scouting-the-flank), the second turn calls for a choice of routes.

## How to test one idea

1. **Name the choice.** What does the player see, what can they do and how could the opponent answer? Start with a [basic tactic](tactics.md).
2. **Compare two outcomes.** Keep a familiar position as a reference. Change one thing. Calculate both outcomes and say which information each side may see.
3. **Watch someone play.** Ask for a prediction before the turn and an explanation after it. Record the order, the clue and the consequence in [playtests](playtests.md). Keep calculations and observations separate.
4. **Review together.** If the result surprises players, check the replay and the rule separately. If the choice never matters, try a different position. If the choice works but one option always pays more, try [tuning the numbers](balance.md). [Record the decision](decisions.md) to keep, revise, drop or defer the idea in both languages.

Keep one example that changes and one that should stay the same. A change to a shot can leave the artwork, controls and other units alone.

## Stage 4 in four trials

**Start with deployment.** In a match you buy the squad before placing it. To design the purchases, first find out what the same three fighters can do from different positions.

| Trial | Smallest useful comparison | What would justify the next step? |
| --- | --- | --- |
| [4A · Hidden deployment](screen.md#hidden-deployment) | The browser offers two layouts per side. Compare them with the same squad in its original positions. | Players can point to a threat that changed their route or target. A hidden change stays private until something reveals it. If everyone repeats the opening, revisit the positions. |
| 4B · One purchase | Give both sides the same fixed budget. Try three fighters with one scan against four without a scan. Swap sides. Keep the free scan in the existing fog match. | A player can explain when to buy the scan and when to take a fourth fighter. Try to recover from a poor purchase on the board. If that proves impossible, revisit the trade before adding bids. |
| 4C · Budget bids | First find two budgets that allow different purchases. Compare matching and different [bids](options.md). Check both coin outcomes and rounding at the midpoint. Replay the recorded draw. | At every possible total, both sides get the same budget and can field a legal squad. Players can name a different plan they would use at a different budget. Otherwise keep a fixed budget for now. |
| 4D · Presets | [Build the same squad](options.md#building-a-squad) by hand and from a preset after an earlier purchase. Try an exact fit, a shortfall and a surplus. | The same legal squad reaches deployment faster. Earlier purchases survive, unaffordable presets stay hidden and spare tokens can still be spent. Recheck positions on the current map. |

We checked the turn outcomes for 4A. We still need to see how players use the information. Trials 4B–4D remain proposals. The proposed [race vote](options.md#revealing-races) would still come before bidding in a full match. Test that vote once players can choose different races. Leave faith, traps and fortifications out of the first comparison.

## What comes later

- **5 · Faction tactics.** Try a familiar Human defense against Orcs who gain strength together. Can the defender spot the threat and split the horde in time? Try a single exception before combining skills. The Others can wait.
- **6 · Scripts.** Replay a [scouting route](playtests.md#scouting-a-route) manually and on autopilot. Can the owner use the route without seeing the script’s private observations?
- **7 · Online play.** Repeat the two-person turn after a disconnect. Check that the outcome and each player’s knowledge match the uninterrupted turn.
- **8 · Mobile releases.** Start portrait iPhone checks with each browser trial. Can a newcomer change an order with one thumb and finish without scripts? Repeat on Android when packaged.

Time the whole match from setup to result. Record setup, planning and playback separately. The current [12 turns at 30 seconds](balance.md) allow at most six minutes of timed planning for both sides together. The [10–30 minute goal](game-design.md#game-format) covers the whole game. We still need a timed session with players.
