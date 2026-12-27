# Skills and scouting

**English** · [Русский](ru/skills.md) · [Design guide](README.md)

Players can inspect every ability a unit type could have. Two units that look alike can carry different skills. Scouting can confirm which ones the opponent chose.

**Open question — what information is worth paying for?** First check whether learning something about the opponent changes an order. Then compare three ways of getting that information [in the same situation](playtests.md#scouting-an-opponent).

## What players can inspect in battle

On the [planning screen](screen.md), players can inspect even an unavailable skill. Here’s one way to do that.

1. Tap one of your manual units. Icons for movement, attack, defense and skills appear beside it. Tapping an automated unit lets you inspect it without issuing orders.
2. Tap an ability to see its range and area on the board. The details panel shows the cost, remaining uses, conditions, timing and effect. It explains why an ability is unavailable and lets you preview alternatives. Inspection never issues an order or spends tokens.
3. Confirm an action. Its icon stays on the unit and the board shows the route or target. Closing the preview without confirming preserves the previous order.

For an opposing unit, distinguish **possible** skills from **confirmed** ones. Show when the player learned each fact. Unknown means the skill might be present. Icon counts, availability, remaining uses and targeting hints must give nothing away. A replay uses only what the player knew at the time.

Open the same panel before a purchase or before loading a preset. A reference guide lists all options outside a match. Inspection works with taps alone, without a long press or hover.

## Three ways to fire

**Design sketch.** Each fighter carries one weapon shown on their card. The weapon determines which cells a shot covers. Set [attack timing](turn.md#area-effects) separately. For the first comparison each shot costs one order and lands after movement. Stage 4A still uses the ordinary attack.

| Weapon | Highlight when aiming | How to respond |
| --- | --- | --- |
| Short-range shotgun | A row of three cells immediately ahead in the chosen direction. Hits all enemies in that row. | Step back or come around the side. |
| Sniper rifle | A single distant cell. Fighters along the way are safe. | Change cells. Against [the Others](races.md#the-others--choose-the-moment), check the edge of the probe beam. |
| Piercing shot | Every cell in a straight row or column from the adjacent cell through the target, including allies and enemies. The shot ends at the target. | Leave the line or force the shooter to risk a friendly hit. |

**One position, three weapons.** The shooter at C5 faces up. An enemy leaves C3 for B4 and a second one steps into C3. A friendly unit holds C4. The shotgun covers B4, C4 and D4, hitting the first enemy. A sniper shot at C3 hits the second. A piercing shot to C3 also hits the ally on C4. Can the player see that risk before confirming?

## Exceptions to a rule

A race trait or a selected skill can change a general rule under a stated condition. The description tells players when the exception applies and what it changes. Knowing that a skill exists leaves room for scouting to reveal whether an opponent brought it.

A unit that is weak on most turns may still be expensive. When several conditions line up, it could defeat almost the entire opposing squad. The player has to create that opportunity and recognize when to act. A useful test is whether the opponent can spot the danger and disrupt the plan.

**Smaller example to test.** A skill can remove an enemy unit in one action if its health exceeds a threshold. At or below that threshold, the skill has no effect. Would a player still send their healthiest unit forward if analysis confirmed the skill last turn?

## Building different versions of one unit

Track a skill’s trigger and its number of uses separately. “On death” tells us when the skill triggers. “Once per battle” limits its uses.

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

For the skill test, choose skills during squad building and save them in presets. Changing a loadout during battle remains open. Choosing an effect of a purchased skill is a separate decision.

## When to pay for information

**Agreed.** Direct purchases and scouting skills draw from the same starting budget as units. Both players know the shared match settings for free. Buying a skill gives the player a way to gather information later.

**Purchase test.** Use [revealed races](options.md#revealing-races). Once both players have locked in their faith, compare three ways to learn about the opponent. Keep the option to spend nothing on scouting. Against Orcs, their shared faith is already known. Test interest in their skills instead.

| Purchase | When the player learns something | What can still change |
| --- | --- | --- |
| Information about faith | Immediately, before [building the squad](options.md#building-a-squad). The opponent’s skills haven’t been chosen yet. | Buy units and skills with the remaining tokens. The race and faith stay fixed. |
| Analysis skill | After both plans resolve on the turn the skill is used. Check one parameter or a particular unit’s equipped skills, as specified by the skill. | Give different orders next turn. |
| Reserve, a single-use skill | Choose analysis or protection during planning. Analysis gives its result after the turn. | If the answer is already known, choose protection. Once the plan locks, the choice is final. |

**What stays private?** Analysis reveals only the stated facts. If it confirms that a unit carries Reserve, it doesn’t reveal which effect the player picked. The opponent’s pending orders, purchase history and unspent tokens stay private. A [board scan](options.md#full-reconnaissance) shows positions at one moment.

**What if the race is hidden?** A [faith](religions.md) unique to one race gives that race away. For this test, skip the pre-battle sale of faith information for both players. The offers and prices must look the same whichever race the opponent picked. Whether to sell that information in such matches remains open.

## Testing replacements and deaths

These are proposals for testing skills. Values and timing remain open.

- **Replacement.** Reserve applies only the chosen effect. Spend one charge, with no extra action or chain of replacements. Check that the player cannot read the analysis result and switch to protection in the same turn.
- **Repeated use.** If we let a repeatable skill invoke a separately purchased single-use skill, it still consumes that one charge. Calling it again cannot restore the charge.
- **Death.** Collect all on-death effects from units lost in the same phase. Resolve them together before checking victory. Each on-death skill triggers once per death of its owner.

[Playtest cases](playtests.md#hidden-skills) cover simultaneous deaths, skill replacement, inspection and replays.
