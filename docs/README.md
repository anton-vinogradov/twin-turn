# Twin Turn design guide

**English** · [Русский](ru/README.md) · [About the game](../README.md)

## Development stages

**Stage 4A · [Hidden deployment](screen.md#hidden-deployment).** [Choose a starting position](https://anton-vinogradov.github.io/twin-turn/?mode=deploy&lang=en) against the bot. The fixed [fog match](fog.md) and the default open board from [v0.1.0](release-0.1.md) remain available for comparison. Before pricing the scan, test with players how [moving one Orc](playtests.md#one-orc-two-starts) affects where they aim.

The [design stages](design-stages.md) explain what we still need to learn from players. The table below shows a proposed order of development. Keep earlier checks running as we work toward the [full game](game-design.md).

| Stage | What to add | How to tell it works |
| --- | --- | --- |
| 1. Battle rules | [Resolve](architecture.md#start-by-resolving-one-turn) two recorded plans without a screen. Start with fixed squads on an open board. | Replay the [four turns](first-battle.md#four-turns-to-replay), swap sides and check both kinds of draw. |
| 2. Play the bot | Connect the [bot](bot.md) and [portrait view](screen.md). Offer move, attack, defend, cancel and Ready in English and Russian. | Finish and restart a match in the browser. Edit an order just before timeout. The bot’s plan stays the same. |
| 3. [Fog and scouting](fog.md) | Give each side its own view of the same board. Filter plans, hints and replay. | Change a [hidden enemy](playtests.md#tactics-on-a-phone). Neither the screen nor the bot gives it away. Scouting can change the next plan. |
| 4. [Match setup](design-stages.md#stage-4-in-four-trials) | Test deployment, one purchase, budget bids and presets separately. | Both sides can field legal squads on the same budget. The starting layout and purchases influence how they play. |
| 5. Tactical choices | Add one [race trait](races.md), [faith](religions.md) or [skill](skills.md) at a time. | Check a [basic tactic](tactics.md), each exception, their combination and a possible response. Then tune [values](balance.md). |
| 6. Unit scripts | Run a script on a unit that also works under manual control. | Replay [route scouting](playtests.md#scouting-a-route). The script spends tokens and keeps its private view on either side. |
| 7. Two players online | Exchange plans, enforce a common deadline and handle [reconnection](questions.md#before-two-players-connect). | Both players finish the same turn once after a reconnect. Each can explain the result from their own view. |
| 8. Mobile releases | Test touch controls on iPhone during browser development. Package for iPhone first, then Android. | Replay the same match across platforms, change languages and resume after an interruption. Check the [full match length](balance.md) including setup. |

Before starting a stage, choose one example, resolve the [questions that affect it](questions.md) or mark a trial rule. Record the observed result with the example. Update the next step here when the checks pass. Use the [decision process](decisions.md) to adopt a rule.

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
| How do Orcs, Humans and the Others play differently? | [Races](races.md) |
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
- [Architecture](architecture.md) maps the current modules, planned interfaces and checks for each change.
- [Contributing](../CONTRIBUTING.md) covers issues, pull requests and the [project license](../LICENSE.en.md).

English is the primary project language. Each page links to its Russian counterpart. Update both in the same change.
