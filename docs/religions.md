# Religions in Twin Turn

**English** · [Русский](ru/religions.md) · [Design guide](README.md)

[Core design](game-design.md#religions) sets the initial choices. Humans have many religions, the Others have two paths and Orcs share a single faith. The names and effects below are proposals. We haven’t settled on any bonuses.

**The main open question is whether learning the opponent’s faith is worth it.** The player needs a decision they can still change. We’ll test that by [replaying the same turn](playtests.md#scouting-an-opponent).

## Humans

Some religions could ask players to accept a restriction and find a way to turn it to their advantage. These six examples explore different approaches. The number of religions at launch is still open.

| Option | What you give up | How it might help |
| --- | --- | --- |
| Vow of Warning | An area strike lands a turn late. The opponent sees the danger zone once both plans are locked. | Mark a narrow passage. Next turn the opponent must take a risk or go around. |
| Sanctuary | You can’t target your own fighter directly with a skill. | Your opponent’s targeted skills can’t affect that fighter either. Area effects still work. |
| Stones of Remembrance | A fallen ally’s cell stays closed to everyone through the next turn, including your reinforcements. | A defender can keep a passage closed even after falling. |
| The Veil | Both players lose sight of a chosen area for one turn. | Automated units retain their own vision. Whose scripts will cope better without manual support? |
| Vow of Silence | A unit on guard gives up its attack. | It reacts the first time someone enters the guarded area that turn. You can cover a passage without guessing the final cell. |
| Mutual Aid | Two units spend their actions covering each other. | Both gain extra protection and may survive an expected area strike. |

Find two cases for each option. In one, the restriction should hurt. In the other, a player should choose it willingly. If an ordinary order can do the same thing for free, rethink the effect. Check that the player can still [predict how their Human squad will act](races.md#humans--predictable-behavior) after choosing a faith.

## The Others

The Others start with exactly two paths. **The Faithful** worship their god. **The Renegades** reject that god’s authority. For the first test, give them different reasons to take risks.

- **The Faithful.** One of the Others spends a turn undetected and doesn’t attack. It gains protection during its next attack. If its lifespan is limited, waiting is costly.
- **The Renegades.** One of the Others is harder to detect when alone. The player decides when sending help is worth the loss of stealth.

Test [limited lifespans and low health](races.md#ideas-to-test) separately so we can tell what influenced the choice of path.

## Orcs

Orcs share the [faith of the horde](races.md#faith-of-the-horde). Try tying the shared cry to a joint attack. Several units in the horde grow stronger when they strike the same target on the same turn. In this version, one Orc group on one cell gets one voice.

Compare the call and response with a version where standing together is enough. Change one order while holding positions fixed. Then restore the shared target but block one participant’s route. Should its voice still count? Check whether sound gives away hidden information.

## Open questions

When do Humans and the Others choose a religion? Does it cost part of the squad budget? Is the choice saved in a preset? If players choose before battle, what can they still change after scouting?
