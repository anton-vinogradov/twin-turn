# Twin Turn

**English** · [Русский](README.ru.md)

**Two players. One turn.** Both players build squads on equal budgets, plan against the same clock, then watch their orders play out together. A move can fail because another unit reached the same square at the same time. The player should be able to tell why.

The game is in design. There is no playable build yet. We plan to test the rules in a browser, target iPhone first and share game logic with Android. English and Russian are both planned for the first release.

## Design guide

| What are you looking for? | English | Русский |
| --- | --- | --- |
| What defines Twin Turn? | [Core design](docs/game-design.md) | [Вводные](docs/ru/game-design.md) |
| Where should I change the code? | [Architecture and interfaces](docs/architecture.md) | [Архитектура и интерфейсы](docs/ru/architecture.md) |
| What do the terms mean? | [Glossary](docs/glossary.md) | [Словарь](docs/ru/glossary.md) |
| How do the three races play? | [Races](docs/races.md) | [Расы](docs/ru/races.md) |
| How might simultaneous orders interact? | [Turn resolution](docs/turn.md) | [Одновременный ход](docs/ru/turn.md) |
| Which rules are still open? | [Design options](docs/options.md) | [Открытые решения](docs/ru/options.md) |
| Which values can we tune? | [Balance](docs/balance.md) | [Баланс](docs/ru/balance.md) |
| What should the first prototype test? | [Playtests](docs/playtests.md) | [Сценарии проверки](docs/ru/playtests.md) |
| Why did we choose a rule? | [Decision log](docs/decisions.md) | [История решений](docs/ru/decisions.md) |

## Working on the project

English is the primary project language. Each design page links to its Russian counterpart. Update both together. Keep open questions and balance changes separate from changes to the core design.

Twin Turn is available for study and contribution under a [limited license](LICENSE.md) with an [English reference translation](LICENSE.en.md). You may fork the project on GitHub and prepare and test proposed changes locally. Independent releases, redistribution and reuse in other projects require separate permission. See [Contributing](CONTRIBUTING.md) for the terms covering contributions to official releases.
