# How to change one part of Twin Turn at a time

**English** · [Русский](ru/architecture.md) · [Design guide](README.md)

**Stage 1 runs in TypeScript.** The turn resolver works without a screen. A browser and later an online match can call the same function. The links below point to the working parts. The interface, bot and later stages are plans.

[Development stages](README.md#development-stages) · [First battle](first-battle.md) · [Playing against a bot](bot.md)

## Where to make a change

| Change | Where to make it | What to preserve |
| --- | --- | --- |
| Unit behavior | Describe what a unit can attempt in `UnitBehavior`. A new type that behaves like an existing one only needs data. | Shared collision rules and rendering |
| Unit appearance | Replace the image or change how `UnitRenderer` draws it. | Turn outcome and information available to the player |
| How the opponent chooses orders | Change how `BotPlanner` builds a plan. | What the side can see, its limits and order validation |
| Contested cell | Change `CollisionRule` for one step. `resolveTurn` controls the sequence of steps and when damage applies. | Movement away from the conflict |
| New vote | Add a `VoteStep` to the sequence. Reuse existing controls for familiar inputs. | Rules for the other votes |
| Price or damage | Update [balance values](balance.md). | Unit behavior for the same values |

As we add implementations, the application will connect them by ID and give each component only the dependencies it uses. For example, collision rules know nothing about art, translations or presets.

## Start by resolving one turn

[`resolveTurn`](../src/battle/resolve.ts) takes a battle snapshot, two locked plans and the rules and balance values selected for the match. It returns **the new state, events by step and the outcome**. If the battle continues, the next turn starts from this state. The [first battle](first-battle.md) starts with two squads already in position.

[Types](../src/battle/types.ts) describe the inputs and result. Inputs stay unchanged. The [scenario](../src/scenarios/first-battle.ts) supplies the initial pieces, parameters and orders.

```ts
function resolveTurn(
  state: BattleSnapshot,
  plans: readonly [LockedPlan, LockedPlan],
  rules: MatchRules,
): TurnResult
```

The snapshot counts completed turns. The first plans belong to turn 1. Each plan names its side and turn and addresses units by stable IDs. Use `orderIssue` to check a single order before lock-in. An invalid locked order, a second order for the same unit, a wrong turn number or a turn after the battle ends rejects the entire call. It throws and leaves the input state intact.

The event log groups movement by step, then lists actions and total damage per target. IDs sort each group for replay comparisons and give no priority. Zero remaining health in a damage event marks a loss. The piece disappears from the next snapshot.

| Part of the calculation | Input | Output |
| --- | --- | --- |
| `UnitBehavior` · [`orderIssue`](../src/battle/orders.ts) | Unit, its rules, the order and information available during planning | A reason for rejection or `null` if the order is legal. |
| `CollisionRule` · [`resolveStep`](../src/battle/movement.ts) | Board at the start of a step and all attempted moves for that step | Successful moves and reasons for stops |
| `EffectResolver` · [`resolveEffects`](../src/battle/effects.ts) | Actions and actual positions at the [time of attack](game-design.md#attack-timing) | Hits, damage after defense and losses for both sides together |
| `VictoryRule` · [`outcomeOf`](../src/battle/victory.ts) | Both HQs, surviving units, turn number and turn limit | A win for one side, a draw or another turn under the selected scenario rules |

Both sides act from the same starting state. The order in which plans arrive or units are processed has no effect. Events carry the step, identifiers, cells and reasons. The calculation runs independently of the clock, language, screen coordinates and animation.

For example, [MOVE-01](conflicts.md#move-01) resolves the contest for [C3](playtests.md#c3) on the current step. Testing a [fallback cell](conflicts.md#move-10) later will require a field in the order and another attempt on the next step. The first step should stay the same.

## Connect the browser and the bot

The local application holds the battle state, collects plans and resolves each turn once. It keeps an assigned order separate from unfinished edits. It handles confirmation and timeouts under the [turn rules](turn.md). Each side’s plan stays private even on a fully visible board.

- **`PlayerView`** gives each side the board and events it can see. Players see their own orders separately. Planning hints use only information available to that player.
- **`BoardRenderer` and `UnitRenderer`** draw the [board and orders](screen.md). Both sides share cell coordinates. The display puts the player’s side at the bottom and maps touches back to board cells. A replay uses the events already calculated.
- **`BotPlanner`** gets the same view at the start of the turn as a human playing the [bot’s side](bot.md). It builds a plan for its side by issuing orders to manual units. It has no access to the opponent’s orders or hidden state. Both participants follow the same action rules and time limit. Once purchases are available, the same budget limits apply to the bot. A unit script comes later and makes decisions for that unit alone.

## What to add as the game grows

| Stage | What to connect to the existing battle |
| --- | --- |
| Fog of war | Filter the board and events in `PlayerView` by visibility at each step. Apply the same restrictions to the bot, hints, explanations and replay. |
| Match settings | `VoteInput` presents the specified fields and returns a player’s choice. `VoteStep` validates each vote and combines the two votes with any recorded draw into one result. For unequal budget bids, record the coin toss winner and the value drawn. Replays use that record. |
| Squad building and deployment | `SquadRule` checks race, purchases and remaining budget. `DeploymentRule` checks cells and returns a deployment or errors. Together they produce a starting position in the same format as the first battle. Squads and layouts loaded from `PresetStore` pass the same checks as manual choices. |
| Races and skills | `SkillRule` checks the owner, trigger, remaining uses and target. It passes the effect to the shared calculation. [Scouting](skills.md) requests only the permitted information. Learning the opponent’s religion alone reveals no skills. |
| Automated units | `OrderSource` selects one source of orders per unit. `UnitVision` gives a script only its unit’s view, based on position and script complexity, regardless of fog. `ActionRule` checks the action limit or token cost. Both modes use the same order format and reveal terrain to the player along the actual path. |
| Online play | Move plan collection, timing and resolution to a trusted part of the application. Return the existing events for repeated requests for the same turn’s result. Send each client only what its side may see. |
| Phones | Reuse the battle calculation. Check touch controls, rendering speed and resuming from the background on iPhone, then repeat on Android. [Capacitor](https://capacitorjs.com/docs) is one option for both platforms. The technology stack remains open. |

## What to keep as data

A unit type links to behavior, available skills, artwork and a translation key. Each individual unit has its own identifier, control mode and selected skills. Orders refer to that individual. Presets store identifiers, including script references. Switching between `en` and `ru` or replacing artwork leaves the squad intact.

The match specifies the available races, voting sequence and versions of the rules and balance values. Check for duplicate identifiers and missing links when wiring up the application. For example, if a newborn Orc and a moving unit can claim the same cell, define a shared rule for the conflict and add a test. How Orcs reproduce stays in the Orc rules.

## How to verify a change

For a [repeatable scenario](playtests.md), save the starting position, plans, rules, parameters and expected result. Compare state, events and what each side sees. Add checks as each mechanic arrives.

- **Resolution.** Check a legal and an impossible order. Reverse the order of processing the plans, then swap sides and rotate the board. In the C3 example the unrelated unit still reaches A2.
- **Display.** Render one record with both versions of the artwork and compare with the result without graphics. Change hidden information while keeping the [player’s view](playtests.md#tactics-on-a-phone) the same. Menus, highlights and explanations must give nothing away.
- **Setup.** Check equal bids and a replay with a recorded draw. For the [vote on revealing races](options.md#revealing-races), check every pair of votes, both outcomes of a split vote and when the races become visible. Disable the step and check the previous sequence.
- **Skills and scripts.** Check [skill replacement and simultaneous deaths](skills.md). Compare one route in both modes. The script’s view stays private and the automated unit rejects manual orders.
- **Shared interface.** Identify all callers and check every implementation, the previous scenario and loading old presets. Keep tests alongside the rule and check for circular dependencies between modules.
