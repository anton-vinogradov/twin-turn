# Twin Turn · Core design

**English** · [Русский](ru/game-design.md) · [Design guide](README.md)

Version 0.13 · Project foundations

Revisit a core premise only when we can explain what we got wrong and record the reason in the [decision log](decisions.md). Keep candidate rules in [design options](options.md) and tunable values in [balance](balance.md).

## Game format

Twin Turn is a session-based tactical game for two players. All gameplay options are available from the first match. There is no grind. Players can keep their work between matches, including presets and scripts.

The first target is iPhone in portrait orientation. We plan to test the mechanics in a browser and share game logic to keep the Android port inexpensive. English is the primary project language. The first release supports both English and Russian.

## Match setup

Each player proposes a preferred value for a match parameter. The first parameter is the starting budget in tokens. For each parameter, the game flips a separate coin and randomly picks a value between the winner’s bid and the midpoint of the two bids. Matching bids give the agreed value. Both players get the same result and each spends their own budget.

## Races

The initial roster has three races with substantially different tactics. Each player chooses independently. The roster can grow while existing races and presets remain available. [Race identities](races.md) are separate from specific abilities and numbers.

## Religions

Orcs share [one faith across the horde](races.md#faith-of-the-horde). For Humans and Phantoms, we’re considering religions that could give squads bonuses. The conditions and effects are [open for discussion](options.md#religions).

## Squad building

Once the budget is set, each player buys basic units and skills from their own budget. Each purchase has a price. Players can start from scratch or load a saved preset. Only presets at or below the budget appear. Players can spend the remaining tokens on additional purchases.

## Skills

Some skills are common to all races. Others belong to one race. Actions can affect an area. Full reconnaissance and an area strike are [examples under discussion](options.md). The skill roster is still open.

## Board and deployment

The board consists of square cells. Each player sees their side at the bottom and the opposing side at the top. After building a squad, players deploy their units on their own side. Deployment should be quick and comfortable on a phone. Fortifications and traps are separate purchases. Players can load a saved fortification layout.

## Unit control and fog of war

Fog of war covers the player's map at the start of battle. Movement and skills reveal areas of the map. Each unit has its own rules for movement, attack and defense.

| Property | Manual unit | Automated unit |
| --- | --- | --- |
| Decision | The player gives an order | Can follow a script written before the match |
| Available information | Everything the player can see | Only the unit's own vision, unaffected by fog of war |
| Actions | Acts once per shared turn | Spends action tokens, which may last several turns |

### Vision and actions

Fewer script steps give an automated unit wider vision, up to a maximum. Action tokens compensate for its limited perspective. The script does not share what it sees with the player. Movement reveals terrain to the player only along the actual path, under the same rules as for manual units.

## Simultaneous turns

Both players have the same limited time to plan. All actions on one side resolve together with all actions on the other. The outcome must be independent of submission order, player side and processing order. Players should understand why an action succeeded or failed within the limits of their information.

[Turn resolution](turn.md) shows how movement, hits and losses might interact. Check the [status of each conflict](conflicts.md) and compare outcomes on the [same board](playtests.md).

## Victory

Capture the opposing objective, provisionally called the HQ. Reaching it is insufficient. A player must destroy it or eliminate the entire opposing squad, which automatically captures its HQ. Simultaneous capture of both HQs is an open question.
