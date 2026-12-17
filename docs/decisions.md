# Project decisions

**English** · [Русский](ru/decisions.md) · [Design guide](README.md)

## What goes into Git

Record every design decision in the [design guide](README.md) in both languages. Write down what happens, when and why. Include an example when two readers might expect different outcomes. Someone reading the description should be able to reproduce the behavior without the original code or chat.

Keep the status beside the rule. Mark a choice made during implementation as **provisional** and say which version the prototype uses. When we **accept**, **replace** or **reject** it, record the reason and link to the relevant example. Keep the current wording in one place. Git preserves earlier versions.

The hierarchy can change too. If a detail has no clear home, two pages disagree or one change requires editing copies of a rule, fix the structure. Move the rule, repair the links and record why. Keep that move separate from a gameplay change.

## From an idea to a small diff

First agree on the [core ideas](game-design.md) and [how they fit together](questions.md#how-the-ideas-fit-together). Whoever builds the first playable version can choose how to fill the gaps. Those choices stay provisional. After playing, we agree on what to keep and which part to try again.

1. **Edit the description.** Give each rule one home in each language. Link to it from other pages. A wording or translation fix ends here.
2. **Change only what the new meaning affects.** Follow the rule to its [component](architecture.md#where-to-make-a-change) and the example that checks it. Keep working art, scripts and unrelated rules intact. If a shared interface must change, explain why and identify its affected users.
3. **Review the diff.** Rerun the example and one case that should stay the same. Check that each changed line serves the agreed change. Keep unrelated cleanup separate.

For example, a change to one Scout skill could fit on one line.

```diff
- The skill hits whoever occupies the cell at the end of movement.
+ The skill hits whoever occupies the cell at the start of movement.
```

If the game supports both timings, only this skill’s timing and its expected result change. Check an ordinary attack on the [same board](turn.md#area-effects). It still hits at the end. The Scout keeps its artwork. The screen reads the timing marker from the skill.

## Which page should change?

| Change | Where it belongs |
| --- | --- |
| Explore when a player might choose to sacrifice a wounded unit. | [Tactics](tactics.md). Link to the skills involved and [check them separately and together](playtests.md#the-wounded-scout) before tuning their values. |
| Give both players more time to plan. | [Balance](balance.md). Only the number of seconds changes. |
| Try a different outcome for a blocked move. | [Temporary rules](conflicts.md#temporary-rules) and a [repeatable scenario](playtests.md). |
| Try a different sequence for damage and movement. | [Turn resolution](turn.md). Check every affected permanent rule. |
| Give one player priority over the other. | [Core design](game-design.md). Explain where simultaneous turns fail and why tuning the values cannot fix the problem. |

## How a rule becomes permanent

Decide one question at a time. We can settle who enters C3 on the first step and still experiment with the next step.

1. **Describe the conflict.** Add a temporary rule with a stable ID in both languages. Write down when it applies and which outcome you expect. Link a scenario with starting positions and both plans.
2. **Compare alternatives.** Keep the board, orders, other rules and balance fixed. Change one rule. Record the observed outcome separately from the prediction. Say whether it came from a paper exercise, a model or the game.
3. **Check the consequences.** Swap sides, vary the processing order and replay related permanent cases. Check what each player sees. Can both explain the outcome without learning anything hidden? If a check fails, keep the proposal temporary and record the smallest failing example.
4. **Make a decision.** Link the chosen rule from the decision log below and record the evidence and the reason. A successful test or a merged prototype alone does not settle a design choice. If the results are inconclusive, name the next test. If we drop an option, record the reason beside it in Git.
5. **Move the rule once.** In the same change, move only the chosen rule into the permanent section in English and Russian. Keep its ID. Link the decision and the repeatable case. Remove the duplicate draft. Keep testing that case whenever the affected code changes.

**Example, still open.** Suppose players can explain why nobody entered C3. We could accept [MOVE-01](conflicts.md#move-01) for that step. This would leave [MOVE-10](conflicts.md#move-10) open. Either version of the fallback rule would still have to pass the first-step check.

**If a permanent rule fails.** First replay its saved case. If the implementation drifted, fix it and rerun the case. If the rule itself produces a bad result, keep it in force while testing a replacement under a new ID. When we adopt the replacement, link both decisions and keep the original case to show what changed.

## Decisions in effect

| Decision | Why | Evidence or check |
| --- | --- | --- |
| [Describe the game from the whole down to a single example.](README.md#from-the-whole-game-to-one-example) | Replacing an implementation must preserve design choices, including provisional ones. | Trace one rule from the core design to an example without reading code or chat. |
| Start with a [basic tactic](tactics.md). Test exceptions and possible responses before tuning the balance. | Familiar plans help newcomers get started. Combining exceptions and anticipating the opponent’s choices reward experience. | [Replay the same turn](tactics.md#how-to-check-a-combination) with each exception alone, then together. Check what each player could see and do to disrupt the other’s plan. |
| Play against another person or a [bot](bot.md). | A player can play a full match on their own. | Switch opponents and repeat the same orders. With identical starting positions and rules, the result must match. |
| Both players act simultaneously. | Players anticipate each other's choices. The first player to press Ready gains no advantage. | Reverse plan submission order. The outcome stays the same. |
| [Attacks use final positions](game-design.md#attack-timing) unless the unit or skill specifies starting positions. | Movement can change who takes a hit. Players can check their own attack’s timing before committing. | Compare the start and finish on the [same cell](turn.md#area-effects). |
| The script's vision is separate from the player's map. | Shorter scripts improve unit vision. This alone must not reveal terrain to the player. | Run different scripts along the same path. With other conditions equal, the player sees the same area. |
| Unit behavior, graphics and voting steps can change independently. | We want to try different rules and visuals without rewriting other parts of the game. | The [component checks](architecture.md) describe what should stay the same after a replacement. |
| Descriptions are available in English and Russian. | English is the primary language. Readers can follow the same rules in Russian. | Each page has a counterpart. Examples and decision status agree. |

## When a premise fails

Record a reproducible example, the expected result and the observed result. Explain why tuning the balance cannot fix it. Record the new decision and the check that will show whether it worked. Keep the existing premise until a decision is made. Git tracks dates and authors.
