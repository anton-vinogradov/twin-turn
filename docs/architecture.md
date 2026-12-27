# How to change one part of Twin Turn at a time

**English** · [Русский](ru/architecture.md) · [Design guide](README.md)

**Stage 4A.** The recorded battle and all browser modes share the same TypeScript turn resolver. The resolver, bot and match session all run without a screen.

[Development stages](README.md#development-stages) · [First battle](first-battle.md) · [Playing against a bot](bot.md)

## Where to make a change

| Change | Where to make it | What to preserve |
| --- | --- | --- |
| Unit behavior | Describe what a unit can attempt in `UnitBehavior`. A new type that behaves like an existing one only needs data. | Shared collision rules and rendering |
| Unit appearance | Replace a [piece](../src/web/art/pieces.webp) or the [Orc mechanic](../src/web/art/mechanic.webp) and adjust the [board styles](../src/web/styles/board.css). | Turn outcome and information available to the player |
| How the opponent chooses orders | Change the priorities in [`planBot`](../src/bot/planner.ts). | What the side can see, its limits and order validation |
| [Fog and scouting](fog.md) | Change how [vision](../src/match/vision.ts) builds each side’s view. | The actual turn outcome, earlier observations and open mode |
| Suggested route | Reorder legal paths in [`routesFor`](../src/match/paths.ts). | All legal options and the route the player confirmed |
| Preview and confirmation | Update the [editor](../src/web/planning.ts) and [markers on the board](../src/web/board.ts). | The last confirmed order until explicitly replaced or cleared |
| [Hidden deployment](screen.md#hidden-deployment) | Change the [starting cells](../src/scenarios/skirmish.ts), [how choices lock](../src/match/deployment.ts) or the [preview controls](../src/web/deployment.ts). | Original start, privacy of the opponent’s choice and combat rules |
| Locking orders and ending planning | Update [`MatchSession`](../src/match/session.ts). | North’s locked plan and a single resolution per turn |
| Showing a turn | Change [playback](../src/web/playback.ts) or [sound](../src/web/sound.ts). | Recorded events, clock and live plan during replay |
| Contested cell | Change `CollisionRule` for one step. `resolveTurn` controls the sequence of steps and when damage applies. | Movement away from the conflict |
| New vote | Add a `VoteStep` to the sequence. Reuse existing controls for familiar inputs. | Rules for the other votes |
| Price or damage | Update [balance values](balance.md). | Unit behavior for the same values |

As we add implementations, the application will connect them by ID and give each component only the dependencies it uses. For example, collision rules know nothing about art, translations or presets.

## Start by resolving one turn

[`resolveTurn`](../src/battle/resolve.ts) takes a battle snapshot, two locked plans and the rules and balance values selected for the match. It returns **the new state, events by step and the outcome**. If the battle continues, the next turn starts from this state.

[Types](../src/battle/types.ts) describe the inputs and result. Inputs stay unchanged. Two scenarios share the same combat rules.

- [First battle](../src/scenarios/first-battle.ts) keeps the 5 × 5 board, two fighters per side and recorded orders for [regression tests](first-battle.md).
- [Browser match](../src/scenarios/skirmish.ts) starts with three fighters per side on a 7 × 7 board. The player and bot supply new orders each turn.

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

In deployment mode `Deployment` holds the bot’s sealed choice. It builds the preview from both HQs and South’s fighters. Only on confirmation does `lock()` pass both layouts to `MatchSession` so the bot can plan its first turn. Repeated confirmation returns the same match. Without deployment, the original start still applies.

`MatchSession` owns the current board, plans, outcome and [planning timer](balance.md#first-battle-values). The [browser](screen.md) keeps unfinished edits separate. The choice of artwork for Humans and Orcs has no effect on resolution.

By default both sides see the whole board. With `new MatchSession('fog')`, the session keeps the full board private. [`initialView`](../src/match/vision.ts) builds a separate `PlayerView` for each side at deployment. After resolution, the session calls `observeTurn` once for each side using the same result. Each `PlayerTurn` contains only the positions and events that side could observe at the time.

1. **Planning.** Before South can edit, `planBot(view, side, rules)` returns North’s locked plan from North’s view at the start of the turn. The bot sees no timer or human orders. The session exposes only South’s orders. `assign` checks an order with `orderIssue` and saves a copy. A rejected edit leaves the previous order intact. `cancel` removes it. In fog, `toggleScan()` changes South’s scan request independently of unit orders. `scanStatus` reports its status.
2. **Resolving.** `ready()` locks South’s plan and calls `resolveTurn` once. When the timer expires, `elapse(ms)` calls the same method. The new state and outcome are already available during playback. Repeated taps and clock updates have no effect.
3. **After playback.** `finishResolution()` clears South’s orders. If the battle continues, the bot plans again and the timer resets. Otherwise the session enters `finished`. A rematch starts a new session.

The [browser entry point](../src/web/main.ts) connects taps and elapsed planning time to the session. For each completed turn it keeps South’s starting view, South’s turn record and whether time ran out. [Playback](../src/web/playback.ts) reads those events for both the animation and the explanations in the [battle log](../src/web/dialogs.ts). A replay never calls the bot or resolver again.

After installing dependencies, run `pnpm build`. The [build script](../tools/build.ts) packages the game, artwork, fonts and trailers in `dist/index.html`. Open the file directly or serve it from a static site. The battle runs locally.

## What to add as the game grows

**Proposal for [stage 4B](design-stages.md#stage-4-in-four-trials).** Let the [squad display](../src/web/hud.ts) read the starting count from the squad instead of assuming three. Keep hidden enemy totals out of the player’s view.

| Stage | What to connect to the existing battle |
| --- | --- |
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
- **Local match.** [Bot tests](../test/bot.test.ts) cover priorities, collisions, side swaps and the flank. [Session tests](../test/session.test.ts) cover private orders, edits at the deadline, playback, the turn limit and a fresh start. [Route tests](../test/paths.test.ts) check that every legal path is selectable. Compare [two routes in the browser](playtests.md#two-paths-to-one-cell).
- **Fog.** [Vision tests](../test/vision.test.ts) compare observations at each step. [Session tests in fog](../test/fog-session.test.ts) cover the bot’s view, scan timing and what the player can learn from a replay.
- **Deployment.** [Check all four combinations](../test/deployment.test.ts). Repeat [two openings in the browser](playtests.md#one-orc-two-starts).
- **Display.** Render one record with both versions of the artwork and compare with the result without graphics. Change hidden information while keeping the [player’s view](playtests.md#tactics-on-a-phone) the same. Menus, highlights and explanations must give nothing away.
- **Setup.** Check equal bids and a replay with a recorded draw. For the [vote on revealing races](options.md#revealing-races), check every pair of votes, both outcomes of a split vote and when the races become visible. Disable the step and check the previous sequence.
- **Skills and scripts.** Check [skill replacement and simultaneous deaths](skills.md). Compare one route in both modes. The script’s view stays private and the automated unit rejects manual orders.
- **Shared interface.** Identify all callers and check every implementation, the previous scenario and loading old presets. Keep tests alongside the rule and check for circular dependencies between modules.
