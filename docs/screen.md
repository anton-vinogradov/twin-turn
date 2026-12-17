# Planning a turn on a phone

**English** · [Русский](ru/screen.md) · [Design guide](README.md)

A player should be able to read the plan from a screenshot. Both halves of the board fit in portrait view, with the opponent at the top. An icon on each friendly unit shows its order. Tap the unit to see its actions right beside it.

**First browser match.** Use the [small board and three orders](first-battle.md#one-turn). Show health, unassigned units, confirmed orders, routes or targets, time remaining and the turn count. Reuse the editing flow below. The larger example adds fog, scripts and skills for later tests.

## Read the board

Here’s one layout to try on turn seven. The board has 9 × 14 cells. In this example both HQ locations are known. The opponent’s HQ is on E2 and yours is on E13. Fog still hides parts of both halves. A hidden HQ should leave no marker.

| Scout | What the player sees | What it means |
| --- | --- | --- |
| B10 | Arrow on the unit and a solid route through B9 and C9 to C8 | The Scout will try to follow that route. |
| G9 | Crosshair on the unit and a line to the corners marked around G6 | Attack that cell at the end of movement. The Phantom there can move away. |
| D11 | Shield | Defend in place. |
| F12 | Exclamation mark | No order yet. |
| E7 | Same Scout silhouette, dashed frame, Auto and two action tokens | The script acts during the shared turn. No manual order. |

Each unit has a health bar. The header shows the timer and **3/4 orders**. Tap the count to select a manual unit that still needs an order. The automated Scout is outside that count. The opponent’s orders stay hidden.

### Score and turn limit

Keep the turn number, the limit and the planning timer visible from the start. For example, **Turn 7/12 · 00:28**. The numbers are illustrative.

If we [try points](options.md#winning-on-points), show both scores from the start. Update them together after resolution. Briefly show the reason beside the change, such as “+1 for control”. Tapping the score shows the public scoring events. Can players follow the score without learning what the fog conceals?

### Provisional choices in the mockup

We used one unit type with 5 health to see whether players can distinguish orders and control modes by their markers. The following choices apply only to this screen test.

- A Scout can move up to 3 steps around occupied cells and obstacles. Its attack targets a cell up to 4 steps away. Count horizontal and vertical steps for both.
- Defense reduces damage for the current turn. Each manual Scout can analyze a visible enemy once per match to learn its skills after the turn. The automated Scout in this example grants the nearest ally a shield on death.
- Tapping the timer simulates the deadline. Ready locks the plan immediately. Returning to the example lets us try another plan. The mockup stops before combat resolution.

## Change an order

1. Tap a manual Scout. For this example, movement, attack, defense and analysis appear in an arc beside the Scout. The current action is highlighted. A separate control clears the order. The menu opens toward free space near the edge of the board.
2. Tap an action to see [its limits and effects](skills.md). Choose a destination or target if needed. A dashed preview shows the change. The icon on the unit still shows the assigned order.
3. Confirm beside the target, or beside the Scout for defense. The icon and route update together. Going back discards the preview. Clearing an order leaves the Scout free.

**Timer test.** Start replacing the shield on D11 with analysis. Let time expire before confirming. D11 still defends, F12 skips and E7 follows its script. Repeat after explicitly clearing the shield. Now D11 also skips. [Orders and the timer](turn.md#orders-and-the-timer)

## What the player knows

The opponent is playing Phantoms. Analysis confirmed the Faithful on turn six. The Phantom on G6 has 3 of 4 health. Its skills are unknown. Tapping the figure shows possible skills and marks only those confirmed by scouting.

The dashed marker on H4 records a sighting on turn five. The warning on E8 records a trap that triggered on turn six as the automated Scout moved from D8 through E8 to E7. Neither marker confirms what’s there now. Tap the Scout to see its script, remaining tokens and effects on death.

The player learns about terrain along the actual path. The script’s private view must never change route hints, target counts, sounds or replay explanations. [Test route scouting on a small board](playtests.md#scouting-a-route)

## Screenshot test

Hide the descriptions and ask someone to trace the move and attack, find the defender and identify the Scout waiting for orders. Can they tell what happened on H4 and E8 and what’s still unknown?

Repeat in grayscale, in both languages and with a larger squad. Open the menu near an edge and in a cluster. Check that the selected unit, neighboring orders and target remain readable. The arc, symbols and board size are proposals. [Compare two board sizes on the same phone](playtests.md#tactics-on-a-phone)
