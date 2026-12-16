# Twin Turn's Starting Races

**English** · [Русский](ru/races.md)

[Overview](game-design.md) · [Balance](balance.md) · [Options](options.md) · [Simultaneous turns](turn.md)

## Design principles

Each player chooses a race for their own squad independently. The initial roster includes Orcs, Humans, and Phantoms, with room for more races later. Each race has its own skills alongside those available to everyone.

### Orcs · Growing the squad

Orcs reproduce during battle. Their offspring are weaker than adult Orcs but serve a distinct purpose in the squad. We’ll define that role when we design the units. The player decides when to act with the forces at hand and when to grow the squad.

### Humans · Fireteam strength

Each Human unit is a fireteam that acts on a single order. A full fireteam deals heavy damage. Each casualty reduces its attack power. The player decides when to risk losing fighters and when to keep them safe for the next turn.

### Phantoms · Timing the strike

Phantoms rely on stealth and strike with certainty. The player chooses when to strike. The conditions for a guaranteed hit and how the opponent can prevent it remain open questions.

## Ideas to test

- **Orcs.** See how players’ decisions change if growing the squad takes time and the opponent can interfere.
- **Humans.** Try moving fighters between fireteams while keeping the squad’s total headcount unchanged. Reinforcing one part of the battlefield would leave another weaker.
- **Phantoms.** Check the conditions for a guaranteed hit at a specific point in the turn without a random roll. Until then, the opponent can still disrupt the strike.
- **Control.** Test both manual and automated control for each race, regardless of its unique mechanics.

**Compare a fireteam with an individual fighter.** Pick two units that cost the same. The individual fighter keeps full attack power while alive. A full Human fireteam hits harder at first. After several casualties, the individual fighter hits harder. See whether this changes which unit players target early and late in the battle.

Timing matters for every race. When do offspring join the fight? When do casualties reduce a fireteam’s attack power? What happens to a guaranteed hit if the target moves? The [simultaneous turn options](turn.md) cover these questions.
