# Twin Turn's Starting Races

**English** · [Русский](ru/races.md) · [Design guide](README.md)

[Overview](game-design.md) · [Balance](balance.md) · [Options](options.md) · [Simultaneous turns](turn.md)

## Design principles

Each player chooses a race for their own squad independently. The initial roster includes Orcs, Humans, and the Others, with room for more races later. Each race has its own skills alongside those available to everyone.

**First browser match.** Humans face Orcs with the same orders and stats. The horde’s belief belongs to a later playtest. The Others are still in design.

### Humans · Predictable behavior

Humans use familiar technology and follow straightforward rules. Predictability makes it easier to coordinate the squad. A player can work out how much health a unit would have left after a known amount of damage and trace the cells it would cross if the path were clear. Hidden obstacles and conflicting orders can still disrupt the plan.

### Orcs · Gather the horde

The horde brings together all sorts of Orcs, each stranger than the last. There’s a certain charm to their madness. Hand them two things that could never work together and they’re already arguing over what to name the third. Somehow, together they make it work. The same units are stronger as a horde than they are scattered across the board.

Some Orc units are groups of fighters. A group occupies one cell and acts on one order. Only these units lose attack power as they take damage. Several units together form a horde.

Orcs reproduce during battle. Their offspring are weaker than adults and have a role of their own. We still need to decide what that role is. A player who gathers everyone in one place gains strength there and leaves less of the board covered.

### The Others · Choose the moment

The Others can stay hidden and reach any cell on the board. Probes help their shooters find a target. An opponent may never see the shooter and still spoil the shot.

**Second Eye trial.** A probe lights up a small patch of ground. Both players see the boundary. The Others see the fighters inside. Their shooter can aim at a cell as usual or have the probe track one visible enemy. If that enemy finishes movement inside the beam, a [sniper shot](skills.md#three-ways-to-fire) follows them to their new position. If the enemy leaves the beam, the shot lands on the original cell. Someone else might have moved in.

For this trial, a probe must hold an HQ in its beam for a full turn before shooters can target it at long range. Otherwise the entire squad could fire at a known HQ from turn one. The defender has a turn to bring the probe down. Under simultaneous damage, destroying it in the same volley only prevents future tracking.

Try short lifespans and low health as vulnerabilities. How many turns can the shooter afford to wait for the perfect shot?

## Faith of the horde

When enough Orcs gather and believe the same thing, it becomes true. How many have to believe it, which beliefs count and what happens if the horde scatters are open questions.

All Orcs share one faith. An Orc player has no religion to select. The horde expresses its faith through a shared cry.

**One possible story.** Orcs believe the whole horde is one enormous Orc. He just couldn’t fit into one skin. Before battle, one Orc calls out.

> “How many are we?”
>
> “OOOONE!”

The [religion examples](religions.md#orcs) explore how that call and response might work with simultaneous orders.

### Start the engine!

**Orc trial.** A runt nails a steering wheel to the ground. The boss asks where the wheels are. The runt points at the four corners of the map. The horde believes the battlefield is a truck. The engine starts.

If the horde gathers around the wheel by the end of a turn, both players hear the engine. Next turn the driver can spend an order on a single sharp turn, secretly choosing the direction. After regular movement and before shots land, every fighter on the board slides one cell in that direction, Orcs included. HQs and defending fighters stay put. An edge or fixed obstacle stops a slide.

The driver swerves right to clear the way to the enemy HQ. The defender braces and stays put. Across the board, an enemy scout gets a free ride into firing range of the Orc HQ. Start with one wheel and one turn of the wheel per match. Leave the number of voices needed to start the engine and the handling of pileups for separate trials.

## How the races look

The [cover](art/twin-turn.png) is an early concept. When we design the units for each race, we’ll update the characters on the cover. For Humans, try asking players what each piece of equipment does just by looking at it.

Alongside the Orc chief and fighters is a mechanic in a red helmet and copper goggles. **An idea for later.** Let the mechanic wire a radio into the field kitchen. The chief calls the fighters to dinner. “On our way!” comes the chorus from the pot. That’s how the rumor started that Orcs eat each other.

## Ideas to test

- **Orcs.** Try the same squad together and spread out. Should nearby units boost one another or unlock a joint action? Does each unit keep its own orders in a horde? Should offspring count towards the size of the horde? Separately, see what happens if spawning takes time and an opponent can interrupt it.
- **Horde strength.** Compare two ways of counting the same squad. Does a group of five Orcs contribute one unit or five fighters to the horde? Counting fighters could make each loss weaken both the group and its neighbors.
- **Vulnerabilities of the Others.** Try limited lifespans first, then low health alone. A time limit makes waiting costly. Low health makes it dangerous to be spotted. Compare both together only after testing each separately.
- **Strikes by the Others.** Check the conditions for a guaranteed hit at a specific point in the turn without a random roll. Until then, the opponent can still disrupt the strike.
- **Control.** Test both manual and automated control for each race, regardless of its unique mechanics.

**Compare an Orc group with a single fighter.** Pick two units that cost the same. The individual fighter keeps full attack power while alive. In this example, a fresh Orc group hits harder. As it takes damage, the individual fighter gains the advantage. Compare them in isolation first. Then [repeat the test in a horde](playtests.md#orc-groups-and-hordes).

Timing matters for every race. When do offspring join the fight? When does damage reduce an Orc group’s attack power? What happens to a guaranteed hit if the target moves? The [simultaneous turn options](turn.md) cover these questions.
