# Skills and scouting

**English** · [Русский](ru/skills.md) · [Design guide](README.md)

Players can inspect every ability a unit type could have. Scouting reveals which ones an opponent actually brought to this match. Two units that look alike can carry different skills.

**Open question — what information is worth paying for?** First check whether learning something about the opponent changes an order. Then compare three ways of getting that information [in the same situation](playtests.md#scouting-an-opponent).

## What players can inspect in battle

Players need time to understand both sides’ options before planning ends. They can inspect every skill, even when it’s unavailable. Here’s one way to handle that on the [planning screen](screen.md).

1. Tap one of your manual units. Icons for movement, attack, defense and skills appear beside it. Tapping an automated unit lets you inspect it without issuing orders.
2. Tap an ability to see its range and area on the board. The details panel shows the cost, remaining uses, conditions, timing and effect. It explains why an ability is unavailable and lets you preview alternatives. Inspection never issues an order or spends tokens.
3. Confirm an action. Its icon stays on the unit and the board shows the route or target. Closing the preview without confirming preserves the previous order.

An opponent’s panel shows the **possible** skills for that unit type. Scouting marks **confirmed** information separately and shows the turn it was learned. Never show an unknown skill as absent. The number of hidden skills, their readiness and remaining uses may also be private.

Open the same panel before a purchase or before loading a preset. A reference guide lists all options outside a match. Inspection works with taps alone, without a long press or hover.

## Exceptions to a rule

A race trait or a selected skill can change a general rule under a stated condition. The description tells players when the exception applies and what it changes. Knowing that a skill exists leaves room for scouting to reveal whether an opponent brought it.

A unit that is weak on most turns may still be expensive. When several conditions line up, it could defeat almost the entire opposing squad. The player has to create that opportunity and recognize when to act. A useful test is whether the opponent can spot the danger and disrupt the plan.

**Smaller example to test.** A skill can remove an enemy unit in one action if its health exceeds a threshold. At or below that threshold, the skill has no effect. Would scouting that skill change how the opponent builds a squad?

## Building different versions of one unit

A unit can carry repeatable, single-use and on-death skills. Several independent choices shape its loadout.

| Question | Options to test |
| --- | --- |
| Who has access? | All races or a specific race. Each unit type has a list of eligible skills. |
| Who uses it? | A unit or the player on behalf of the squad. |
| What triggers it? | An order, a condition or the owner’s death. |
| How often? | Whenever the conditions allow it or once per match. |
| What happens? | The skill produces its own effect or activates another eligible skill in its place. |
| What does the opponent learn? | Visible consequences on the board. Only a purchase or an analysis skill reveals the hidden details it covers. |

**Example to test.** A unit type offers three repeatable skills, two single-use skills triggered by an order and two on-death skills. Suppose players take one of each, every combination is valid and the budget covers each one. That gives 3 × 2 × 2 = 12 loadouts. We haven’t decided how many skills a unit can carry.

For example, one unit can protect an ally once on command. Another leaves protection behind for an ally when it dies. They share the same appearance. Is it worth finding out which one you face?

For the first test, change skills during squad building and save them in presets. Changing a loadout during battle remains open. Choosing an effect of a purchased skill is a separate decision.

## When to pay for information

Players can spend part of their starting budget on information directly or on a skill. Both leave fewer tokens for units. Shared match settings are free to see.

| Option | What the player buys | What can still change |
| --- | --- | --- |
| Before battle | An already locked choice such as religion. In this version both players commit to a faith first. | Squad composition and skills bought with the remaining budget. |
| Analysis skill | A chance to check a parameter or a particular unit’s loadout during battle. | Next turn’s orders. The result arrives after both plans resolve. |
| A choice of skills | The right to use one of several known skills, such as analysis or protection. | While planning, choose protection if the information is already known. |

Specify what each purchase reveals. A snapshot of enemy positions doesn’t automatically disclose [faith](religions.md), scripts or equipped skills. Analysis never shows pending orders. Itemized costs and the opponent’s unspent budget must not give away purchases.

## Testing replacements and deaths

This is a proposal for the first playtest. Values and timing remain open.

- **Replacement.** Lock the choice with the plan. A single-use skill called Reserve grants one use of analysis or protection. Only the chosen effect occurs. Spend one charge, with no extra action or chain of replacements. Players can’t read the analysis result and switch to protection in the same turn.
- **Repeated use.** If we let a repeatable skill invoke a separately purchased single-use skill, it still consumes that one charge. Calling it again cannot restore the charge.
- **Death.** Collect all on-death effects from units lost in the same phase. Resolve them together before checking victory. Each on-death skill triggers once per death of its owner.

[Playtest cases](playtests.md#hidden-skills) cover simultaneous deaths, skill replacement, inspection and replays.
