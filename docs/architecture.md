# How to change one part of Twin Turn at a time

**English** · [Русский](ru/architecture.md) · [Design guide](README.md)

**Proposal for the first implementation.** Split the code along the lines of what we want to change independently. For example, we could change who controls an Orc, how it fights or how it looks. We haven’t written the game code yet.

## Where to make a change

**Add a unit.** Give the unit an ID, set its parameters and choose its skills. If the unit follows familiar rules, reuse an existing implementation of `UnitBehavior`. For new behavior, write another implementation of the same interface. Test it on the board with graphics turned off.

**Change how a unit looks.** An artist can replace the image. If the drawing method changes too, a developer can plug in a different `UnitRenderer`. Replay the same turn with both versions. Positions, casualties and the outcome of the battle should match even with animations off.

**Add a voting step.** Implement `VoteStep` and choose where it belongs in the list of steps. The new step checks both bids and returns a single result for both players. It tells the screen which input fields to show. Reuse an existing input control when it fits.

An interface defines what a component receives and what it returns. That lets us swap implementations and test them against the same examples. All components can run in one application.

## What to build first

1. **One turn without graphics.** Start with the [gridlock at C3](playtests.md#c3). Give `TurnResolver` a fixed board and two plans. Use the same orders to compare stopping for the rest of the turn with trying a fallback cell on the next step.
2. **One unit type with two ways to control it.** Connect `UnitBehavior` to two implementations of `OrderSource`. Give the player and the script different views through `PlayerView` and `UnitVision`. Given the same valid order, the unit should follow the same path.
3. **A browser replay.** Give `BoardRenderer` and `UnitRenderer` a recording of the turn from one player’s perspective. Can the player tell why the unit on C5 stopped even though it never tried to enter C3?

Add voting, purchases, deployment and preset storage when we start testing match setup. Until then, we can supply the starting positions and plans by hand.

## Proposed interfaces

The directory and interface names below are open for discussion. We’ll create each module when we write the code that uses it.

| Directory | Interface | Inputs and responsibilities |
| --- | --- | --- |
| `setup/votes` | `VoteStep` | Defines valid input and checks each bid separately. Uses the two valid bids and the recorded draw result to calculate one match setting. |
| `setup/squads` | `SquadRule` | Checks squad composition, race, purchases and remaining budget. Applies the same checks to a squad built by hand or loaded from a preset. |
| `setup/deployment` | `DeploymentRule` | Checks starting positions against the squad and the available cells. Lists any violations. |
| `units` | `UnitBehavior` | Takes the unit’s state and an order. Describes the action the unit can take and how it works. It cannot move nearby units or deduct health on its own. |
| `control` | `OrderSource` | Takes a player’s choice or runs a script. Returns an order in the same format either way. |
| `turn/actions` | `ActionRule` | Checks whether the unit can act again. Uses the order and its outcome to determine how many actions or tokens to spend. |
| `vision/unit` | `UnitVision` | Uses position and script complexity to determine what an automated unit can see. Keeps this information from the player. |
| `vision/player` | `PlayerView` | Uses board state, events and fog rules to build the player’s view. Applies the same filters to replays and explanations of why units stopped. |
| `turn` | `TurnResolver` | Takes the board state and both plans. Returns the new state and turn events. Only this component sets the starting state for the next turn. |
| `turn/movement` | `CollisionRule` | Takes the starting positions and all attempted moves for one step. Returns the moves that succeed and the reasons other units stop. |
| `skills` | `SkillRule` | Checks the target selection and describes the effect. Common and race-specific skills use the same interface. |
| `turn/effects` | `EffectResolver` | Checks effects against actual paths and positions. Returns the combined outcome of hits, defense, losses and the arrival of new units. |
| `turn/victory` | `VictoryRule` | Checks both HQs and squads at the end of the turn. Determines who wins, whether the game is a draw or whether play continues. |
| `view/units` | `UnitRenderer` | Draws a unit from its visible state and events. Receives no hidden information. |
| `view/board` | `BoardRenderer` | Draws cells, paths, fog and effects. Converts board coordinates to screen coordinates for each player. |
| `view/votes` | `VoteInput` | Displays the available voting fields and returns the player’s choice. A new input method would need its own implementation. |
| `storage` | `PresetStore` | Saves and loads squad compositions, layouts and script references. After loading, the game checks each preset against the current rules. |

## What the interfaces could look like

This TypeScript sketch uses short names for the data types. All state snapshots are read-only.

```ts
interface UnitBehavior {
  plan(unit: UnitSnapshot, order: Order, rules: UnitRules): Validation<Intent>
}

interface CollisionRule {
  resolve(board: BoardSnapshot, moves: readonly MoveIntent[]): StepResult
}

interface UnitRenderer {
  draw(unit: VisibleUnit, frame: VisibleFrame): void
}

interface VoteStep<Bid, Result> {
  readonly input: InputSpec
  validate(value: unknown): Validation<Bid>
  resolve(bids: readonly [Bid, Bid], draw: RecordedDraw | null): Result
}
```

The unit on C4 can try to move to C3. Its `plan` method returns that intent or explains why the order is invalid. The `resolve` method in `CollisionRule` considers all attempts to enter C3 together. The renderer needs only the visible part of the result. If a hidden opponent blocked the path, its coordinates stay out of `VisibleFrame`.

For the budget vote, `RecordedDraw` records who won the coin toss and the draw within the interval. A replay uses that record. Matching bids can skip the draw. If we decide to collect all bids at once, we can change when match setup calls each step and keep the budget formula.

## What to store as data

Each Orc type has a stable ID that links it to its behavior, renderer, skills and translation key. Two Orcs on the same board have different instance IDs so the game knows which one received an order.

- Keep cost, damage and maximum vision in the [balance settings](balance.md). A price change does not require a new unit type.
- List the races, available skills and voting sequence in the match definition. A fourth race can reuse existing components.
- Set the timing for each skill in its definition. The proposed choices are “At start”, “On entry” and “At finish”. A new way to find targets would need a separate rule.
- Store text by key in the `en` and `ru` directories. Save IDs in presets so changing the language or replacing an image leaves the squad intact.

## How the components work together

A single module in `app` connects IDs to implementations. It checks for duplicate IDs and missing dependencies before the match starts. Each component receives only the dependencies it uses. For example, the collision rule knows nothing about artwork, translations or saved games.

1. The app records the rules version, balance settings and voting results for the match. The timer determines when to stop accepting plans. The turn resolver never reads the clock.
2. The player sees their map. A script sees only what its unit can see. Orders from both sources go through the same unit and skill checks.
3. The game collects all intended actions from the same board state. The collision rule evaluates the moves together. Updating the shared board one unit at a time would favor whichever unit the game processes first.
4. The game resolves the effects and checks for victory. Events record a reason and board coordinates. They contain no display text or pixel positions. Each player receives only the events they are allowed to see.
5. The interface displays the result in the selected language. Skipping the replay or changing the graphics does not trigger a new calculation.

Changing the order of movement and damage affects the whole turn. For that experiment, replace `TurnResolver`.

`CollisionRule` resolves the contest for C3 on the current step ([MOVE-01](conflicts.md#move-01)). Whether the unit on C4 can try its fallback cell D4 on the next step is a separate decision ([MOVE-10](conflicts.md#move-10)). To test that option, the order must specify the fallback cell and `TurnResolver` must account for it when resolving the next step. Test both variants with all other rules unchanged.

For example, we could add an Orc spawning rule in `units/orc` and draw the offspring in `view/units/orc`. If a spawn and a move can claim the same cell, both need a shared rule. We would update the step interface and add a test for that conflict. The shared code can resolve the conflict without checking whether the unit is an Orc.

## Checks before merging a change

Keep each rule, its implementation and its examples together. Other modules use only the public interface. Keep shared code limited to the data that modules exchange. Circular imports make it harder to remove a module, so add an automated check for them when coding begins.

| Change | Check |
| --- | --- |
| New unit | Accept a valid order and reject an impossible one. Replay an earlier turn without the new unit and compare the outcome. |
| Different graphics | Replay the same recorded turn with both renderers and with graphics off. Check that the outcome matches and that no hidden events reach the player. |
| Additional voting step | Test matching bids, swap sides and replay the recorded draw. Remove the step and check the original sequence. |
| Different collision rule | Repeat the [gridlock scenario](playtests.md#c3) with the same orders. Reverse the order in which the game processes the sides. The unit outside the blockage should move in both runs. |
| Interface change | Find every component that uses the interface and update them together. Run the same checks on each implementation. Verify that older presets still load. |

Before a risky replacement, save the original example and expected outcome. If the new version changes an unrelated scenario, restore the previous implementation and investigate the difference.

## When to choose the tools

For the first test, we propose writing the turn resolver in TypeScript and running it outside the browser. We can test the interface in a browser on an iPhone. Then we can compare the options on the device. How fast do they draw the board? How easy are the touch controls to use? How well does the app resume from the background?

[Capacitor](https://capacitorjs.com/docs) is one option for iOS and Android builds. We haven’t chosen a graphics library or a mobile wrapper yet.
