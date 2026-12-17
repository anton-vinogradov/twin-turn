# Twin Turn design guide

**English** · [Русский](ru/README.md) · [About the game](../README.md)

## From the whole game to one example

| Level | What belongs here | Example |
| --- | --- | --- |
| 1. Game | Principles that hold throughout a match | [Both players act together](game-design.md#simultaneous-turns) |
| 2. Mechanic | How one part of the game works across units | [Movement on the grid](turn.md#grid-movement) |
| 3. Specific rule | One unit, skill or situation. Describe only what the general rule leaves open. | [Two units want the same cell](conflicts.md#move-01) |
| 4. Example | Starting conditions, orders and an observable result | [A traffic jam on C3](playtests.md#c3) |

Start with the [core design](game-design.md). Follow links down to a specific case. A simple rule can fit in a paragraph. Give it a separate page when it needs to change independently.

Keep [balance values](balance.md) and [implementation details](architecture.md) separate. The [decision log](decisions.md) explains why we chose a rule. [Open questions](questions.md) show where ideas still need to fit together. See the [glossary](glossary.md) for terms in both languages.

## Try a rule

| Question | Read |
| --- | --- |
| When should I change my plan? How can abilities interact? | [Basic tactics](tactics.md) |
| How do Orcs, Humans and Phantoms play differently? | [Races](races.md) |
| How might two plans play out together? | [Simultaneous turns](turn.md) |
| Which conflicts have an agreed outcome? | [Permanent and temporary rules](conflicts.md) |
| How do we compare two outcomes on the same board? | [Playtests](playtests.md) |
| How can a restriction give a player an advantage? | [Religions and bonuses](religions.md) |
| Can I plan a turn from one screenshot? | [Planning screen](screen.md) |
| What can I inspect and what does scouting reveal? | [Skills and scouting](skills.md) |
| What else are we considering? | [Design options](options.md) |
| What can we tune without changing the rules? | [Balance](balance.md) |

## Develop the game

- [How we make decisions](decisions.md) covers proposing, testing and adopting one rule at a time.
- [Architecture](architecture.md) describes the proposed interfaces and what to check after a change.
- [Contributing](../CONTRIBUTING.md) covers issues, pull requests and the [project license](../LICENSE.en.md).

English is the primary project language. Each page links to its Russian counterpart. Update both in the same change.
