# Twin Turn

**English** · [Русский](README.ru.md)

![A Human squad and three Phantoms face each other across a field of stone tiles.](docs/art/twin-turn.png)

**Two players. One turn.** Twin Turn is a tactical duel against another player or a [bot](docs/bot.md). You plan in secret, then both squads act at once.

You spot a gap in your opponent’s defenses. Do you send your best fighters straight for their HQ? By the time you find out whether it was a trap, your orders are already in motion.

## Build a squad around your plan

You both start with the same budget. Every unit and skill is available from your first match. Save a squad you like, then adapt it to the next battle.

Give orders yourself or write scripts for some of your units before the match. In the fog of war, one of them might spot an opponent you can’t see yet. What would you trust it to do on its own?

## Choose a side

- **Humans** rely on familiar technology. How will you use it to outsmart a stronger or stealthier opponent?
- **Orcs** multiply during battle. Once they gather into a horde, they grow stronger and their wildest ideas start to work.
- **Phantoms** use advanced technology to hide and strike with certainty. Their rivals must find the weakness behind that advantage.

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

The [first battle](docs/first-battle.md) runs in the terminal. With Node.js 24 you can replay four turns from the repository root without installing packages.

```sh
node tools/replay.ts
```

The next step is a browser match against a bot. We plan to release on iPhone first, then Android. The cover is concept art.

[Suggest an idea](https://github.com/anton-vinogradov/twin-turn/issues/new/choose) · [Contribute](CONTRIBUTING.md)

You can study Twin Turn and contribute under the [project license](LICENSE.md) ([English translation](LICENSE.en.md)). Publishing your own build or reusing the project’s materials elsewhere requires separate permission.
