# Contributing to Twin Turn

**English** · [Русский](CONTRIBUTING.ru.md)

You can suggest a rule change, report a bug, or contribute code and game assets. Before you start, read the [Twin Turn license](LICENSE.md) in Russian. An [English reference translation](LICENSE.en.md) is available.

## Suggestions and bug reports

[Open an issue](https://github.com/anton-vinogradov/twin-turn/issues/new). For feedback on game balance, include the budget, starting positions, both players’ orders, and the outcome of the turn. This helps others reproduce the situation.

## Proposing a rule

Use the [rule proposal](https://github.com/anton-vinogradov/twin-turn/issues/new?template=rule.md) for a single question. Write in English or Russian. An untested idea is welcome.

For example, [MOVE-10](docs/conflicts.md#move-10) asks what a unit can do after it stops. Link the [C3 scenario](docs/playtests.md#c3) and explain which outcome you want to compare. For a pull request, [choose the right page](docs/decisions.md#which-page-should-change) and keep the rule temporary until we [record a decision](docs/decisions.md#how-a-rule-becomes-permanent).

## Run the battle tests

Use Node.js 24 from the repository root. Run `node --test` for the whole suite or `node --test test/movement.test.ts` for the collision rules alone. The tests and [text replay](docs/first-battle.md#replay-the-battle) use no installed packages.

For strict TypeScript checks, run `pnpm install --frozen-lockfile` and `pnpm typecheck`. If you change the recorded plans, update both language versions in the same change. The tests compare the orders and starting positions with the documents.

## Scope and checks

Keep each pull request focused on one goal. Use the [architecture guide](docs/architecture.md) to identify affected modules and their public contracts.

- **Documentation.** Keep the English and Russian versions in sync. For a wording fix, checking both versions and any edited links is enough. Skip the module fields.
- **Game behavior.** Describe changes to established rules, rule variants under consideration, and balance parameters separately, where applicable.
- **Compatibility.** Flag any public contract changes and their impact on existing consumers. Include a regression scenario with the expected outcome and note what you checked outside the changed module.

## Submitting a pull request

1. Fork the repository on GitHub and create a branch for your change.
2. Make your changes and test them locally. Keep all author credits and license notices intact. Do not publish builds or host public game servers from your fork.
3. Open a pull request against the `main` branch of the original repository. Describe what you changed and how you tested it.
4. List any third-party materials and dependencies, with links to their sources and licenses. If your employer or someone else holds the rights, obtain the necessary permissions before submitting.
5. Confirm that you accept [Section 4 of the license](LICENSE.md#4-вклад-в-twin-turn) in the pull request template. If several authors contributed, each must confirm acceptance for their own contribution in the pull request discussion using their own account.

You retain the rights to your work. The project owner may modify and release it as part of Twin Turn and its versions, including commercial releases, without paying you compensation. See the license for the full terms.

## Before merging

The reviewer checks that every author has confirmed acceptance in the pull request and reviews the terms for third-party materials. If any confirmation is missing, the list of authors has changed, or the rights are unclear, resolve the issue in the discussion before merging. The confirmations must cover the final version of the changes.
