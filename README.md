# Twin Turn

**English** · [Русский](README.ru.md)

**[Play with deployment](https://anton-vinogradov.github.io/twin-turn/?mode=deploy&lang=en)** · [Fog](https://anton-vinogradov.github.io/twin-turn/?mode=fog&lang=en) · [Open board](https://anton-vinogradov.github.io/twin-turn/?lang=en) · [Download v0.1.0](https://github.com/anton-vinogradov/twin-turn/releases/download/v0.1.0/Twin-Turn.html) · [Controls](docs/screen.md)

**Two players. One turn.** You send two fighters down the flanks, leaving one alone in the center. If the Orcs take the bait, you can reach their HQ. What if they’re already waiting for you on the wings?

[![A match against the bot. Two Humans slip past the Orcs and strike the HQ together.](docs/art/first-strike.gif)](https://anton-vinogradov.github.io/twin-turn/?lang=en)

In the [first release](docs/release-0.1.md), you lead three Humans against three Orcs. The bot has already picked its orders when you select your first fighter. Both squads act at once. Destroy the red HQ or wipe out the Orcs within 12 turns.

**[Hidden deployment](docs/screen.md#hidden-deployment)**

Cover the right flank or bring a fighter closer to the center? The Orcs have already taken their positions. A scan tells you where they are. Can you predict their next step? [Watch Lead the Shot](https://anton-vinogradov.github.io/twin-turn/?mode=deploy&lang=en#trailer).

**[Fog of war · playtest](docs/fog.md)**

An orbital scan shows three Orcs. Two are already in range. Fire now or raise your shields? If you fire, the fog will hide the result. [Watch the exchange](https://anton-vinogradov.github.io/twin-turn/?mode=fog&lang=en#trailer).

## What we have planned for the full game

You both start with the same budget. Every unit and skill is available from your first match. Save a squad you like, then adapt it to the next battle.

Give orders yourself or write scripts for some of your units before the match. In the fog of war, one of them might spot an opponent you can’t see yet. What would you trust it to do on its own?

- **Humans** rely on familiar technology. How will you use it to outsmart a stronger or stealthier opponent?
- **Orcs** multiply during battle. When enough of them gather and believe the same ridiculous idea, it comes true.
- **The Others** can shoot across the entire board. One of their probes has picked you up. Can you escape its beam before the shot lands?

## Inside Twin Turn

Follow a match from bidding to victory in the [core design](docs/game-design.md). The [development stages](docs/README.md#development-stages) show what we plan to build next and [what remains open](docs/questions.md).

| Explore | Go straight to |
| --- | --- |
| Before the battle | [Proposed race vote](docs/options.md#revealing-races) · [Budget](docs/options.md#example-token-bids) · [Squad presets and deployment](docs/options.md#deployment-and-presets) |
| Your squad | [Races](docs/races.md) · [Religions](docs/religions.md) · [Skills and scouting](docs/skills.md) · [Scripts and fog of war](docs/game-design.md#unit-control-and-fog-of-war) |
| On the board | [Basic tactics](docs/tactics.md) · [Planning screen](docs/screen.md) · [Simultaneous turns](docs/turn.md) · [Movement conflicts](docs/conflicts.md) · [Victory](docs/game-design.md#victory) |
| Rules under review | [Options](docs/options.md) · [Playtests](docs/playtests.md) · [Balance](docs/balance.md) · [Decisions](docs/decisions.md) |
| Building the game | [Component interfaces](docs/architecture.md) · [Bilingual glossary](docs/glossary.md) · [Full design guide](docs/README.md) |

## Follow development

[Stage 4A](docs/design-stages.md) asks whether moving a single Orc changes your opening plan. We plan to release on iPhone first, then Android. You can already try the browser version on your phone. We’re keeping the [first cover sketch](docs/art/twin-turn.png) for the next round of faction design.

[Build the game](docs/release-0.1.md#rebuild) · [Replay the first battle in a terminal](docs/first-battle.md) · [Trailer storyboard](docs/release-0.1.md#the-first-trailer)

[Suggest an idea](https://github.com/anton-vinogradov/twin-turn/issues/new/choose) · [Contribute](CONTRIBUTING.md)

You can study Twin Turn and contribute under the [project license](LICENSE.md) ([English translation](LICENSE.en.md)). Publishing your own build or reusing the project’s materials elsewhere requires separate permission.
