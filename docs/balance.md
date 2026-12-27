# Balance

**English** · [Русский](ru/balance.md) · [Design guide](README.md)

[Overview](game-design.md) · [Options](options.md) · [Simultaneous turns](turn.md) · [Races](races.md)

Use this page to tune values while keeping the rules of a playtest fixed. Record changes to how a mechanic works in [Options](options.md). The numbers are provisional.

## First battle values

The [recorded battle](first-battle.md#four-turns-to-replay) uses two fighters per side on a 5 × 5 board. The [browser match](bot.md) uses three per side on a 7 × 7 board to leave room for a flank. Both scenarios use the same combat values. Only the browser runs a planning clock.

| What | Test values |
| --- | --- |
| Durability | 3 health per unit, 4 per HQ |
| Movement | 1 or 2 steps |
| Attack | Range 1 or 2 cells, 2 damage |
| Defense | Absorb up to 2 damage per turn |
| Turn limit | 12 shared turns |
| [Browser timer](screen.md#browser-match) | 30 seconds to plan each turn, warning with 5 seconds left |

## Parameters for the [fog trial](fog.md)

| What | Test values |
| --- | --- |
| Vision | A 3 × 3 square centered on each friendly fighter and the friendly HQ |
| Orbital Scan | 1 free use per side per battle. The snapshot lasts for one planning phase. |

## Parameters to test

| Area | Values to vary | What to measure |
| --- | --- | --- |
| Budget | Minimum and maximum bids, bid and draw increments | Unspent tokens and number of affordable presets |
| Prices | Cost of each unit, skill, fortification and trap | Purchase frequency at different budgets |
| Planning | Time per turn for both players | Timeouts and manual units left without orders |
| [Match length](game-design.md#game-format) | [Turn limit](options.md#the-cost-of-waiting) at a fixed planning time | Time from setup to result, time spent preparing and share of matches that reach the limit without a capture |
| [Board size](playtests.md#tactics-on-a-phone) | [Three candidates](options.md#choosing-a-board) in portrait mode. Compare with the 7 × 7 trial and larger boards. | Routes players choose, time to plan, misread orders and missed taps |
| Movement | Cells per move, width of terrain revealed along the path | Turns to first contact and frequency of blocked paths |
| Combat | Unit health, HQ durability, attack damage, damage reduction | Turns to defeat a unit or destroy the HQ |
| Area skills | Range, number of affected cells, effect strength | Targets hit per use and total damage dealt |
| Automated units | Action token reserve and cost per action | Actions completed before tokens run out |
| [Scouting a route](playtests.md#scouting-a-route) | Action tokens per move | How often the player changes the next order and how much damage the squad takes, including the scout |
| Script vision | Maximum vision and how much it shrinks as script steps increase | When the unit first detects an opponent on the same route with different scripts |
| Orc horde | Strength gained per neighbor if testing that variant | How the same squad fares at different distances between units |
| Orc offspring | Offspring health and, if the rules delay spawning, the length of that delay | Squad size over time and how often offspring get to act |
| [Scouting an opponent](skills.md) | Price of information, analysis or the choice of effects, tested separately | How often players buy, use and act on information when it could change a decision |
| Unit skills | Number of available slots and price of each skill | How many different loadouts players actually use for the same unit type |
| Religions | Size and duration of the bonus for the chosen [variant](religions.md) | How often players change an order to earn the bonus and what they gain |
| Orc group | Starting group size and attack power lost as the group takes damage | Damage dealt at different health levels with the same units nearby |
| Vulnerabilities of the Others | Health and, in the limited lifespan variant, number of turns | How many of the Others live to strike and what removes the rest from play |
| Strikes by the Others | Detection range and, if a guaranteed hit takes time to prepare, the preparation time | How often the opponent gets a chance to respond |

## Two examples

**Budget increments.** If every price is a multiple of 5, a budget of 137 leaves at least 2 tokens unspent. With bids, draws and prices in increments of 5, nearby budgets would be 135 and 140. Check whether players can actually spend the difference.

**Full reconnaissance.** A price of 30 tokens takes 30% of a 100-token budget and 10% of a 300-token budget. Keep the price fixed and compare how often players buy the skill in large and small battles.

## Playtest record

| Scenario and rules version | Budget and squads | Parameter and values compared | Metric and results for each side | Next test |
| --- | --- | --- | --- | --- |
| — | — | — | — | — |

Change one value at a time. Repeat the same scenario with sides swapped.
