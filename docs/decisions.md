# Project decisions

**English** · [Русский](ru/decisions.md) · [Design guide](../README.md)

Record decisions that define the game or affect several components here. Keep undecided alternatives in [design options](options.md).

## Which page should change?

| Proposed change | Where it belongs |
| --- | --- |
| Give both players more seconds to plan. | [Balance](balance.md). Only the value changes. |
| Stop units that contest a cell or allow a fallback move. | [Turn resolution](turn.md). Compare both rules using the [same scenarios](playtests.md). |
| Let one player act before the other. | [Core design](game-design.md). Explain where simultaneous turns fail and why tuning the values cannot fix the problem. |

## Decisions in effect

| Decision | Why | How to check it |
| --- | --- | --- |
| Both players act simultaneously. | Players anticipate each other's choices. The first player to press Ready gains no advantage. | Reverse plan submission order. The outcome stays the same. |
| The script's vision is separate from the player's map. | Shorter scripts improve unit vision. This alone must not reveal terrain to the player. | Run different scripts along the same path. With other conditions equal, the player sees the same area. |
| Unit behavior, graphics and voting steps can change independently. | We want to try different rules and visuals without rewriting other parts of the game. | The [component checks](architecture.md) describe what should stay the same after a replacement. |
| Descriptions are available in English and Russian. | English is the primary language. Readers can follow the same rules in Russian. | Each page has a counterpart. Examples and decision status agree. |

## When a premise fails

Record a reproducible example, the expected result and the observed result. Explain why tuning the balance cannot fix it. Record the new decision and the check that will show whether it worked. Keep the existing premise until a decision is made. Git tracks dates and authors.
