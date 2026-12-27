# Planning a turn on a phone

**English** · [Русский](ru/screen.md) · [Design guide](README.md)

A player should be able to read the plan from a screenshot. Both halves of the board fit in portrait view, with the opponent at the top. An icon on each friendly unit shows its order. Tap the unit to see its actions right beside it.

## Hidden deployment

**Stage 4A · trial.** [Play with deployment](https://anton-vinogradov.github.io/twin-turn/?mode=deploy&lang=en) or tap **Deployment** at the bottom of the screen on turn one in either fixed match. If the clock has started or a scan is queued, confirm the switch. Each side has three fighters and an HQ. The [bot](bot.md) has already chosen its positions in secret. You can see your squad and both HQs while you choose. The clock is stopped.

1. Tap **Flank** or cell F6. Your right fighter can reach F4 on the first turn.
2. Try **Center** or cell E6. Now the fighter can reach E4 but falls one step short of F4. The others stay put. Switch as often as you like.
3. Tap **Deploy** to lock both layouts. The Ready button ignores a second tap for 350 ms to prevent skipping turn one. The [fog rules](fog.md) apply. Selecting your first fighter starts the clock.

**New battle** takes you back to deployment. To play from the original positions, tap **Open board** or **Fixed fog battle** at the bottom of that screen.

## Browser match

**v0.1.0 · provisional controls.** In the [match against the bot](bot.md), you command the blue fighters. Tap an Orc or either HQ to inspect it. You can study the board before the [planning clock](balance.md#first-battle-values) starts.

1. Select a blue fighter to start the first countdown. **Orders** cycles through fighters marked **!** who still need an order. Once all have orders, it cycles through the whole squad.
2. Choose **Move**, **Attack** or **Defend** beside the fighter. Follow the hint below the board. Tap a highlighted cell to preview a route or an attack. Defense needs no target.
3. If several routes reach the same cell, use **Other route** to cycle through them. To step out and back, choose the fighter’s own cell.
4. Tap the target again or tap **Confirm** beside it or below the board. The order icon changes on the fighter. To replace the order, select that fighter again. **Cancel** discards the preview. **Clear** removes the confirmed order.

**Ready** or the deadline [locks the plan](turn.md#orders-and-the-timer). Both squads move together, then attacks land. **Skip** ends playback early. Each new countdown starts after playback. Opening a dialog, watching a replay or hiding the tab pauses the planning clock in this local match.

**Battle log** lists completed turns, newest first. Check why a fighter stopped, which attacks missed and how much damage a shield absorbed. Replay a turn without changing the current plan. **New battle** starts a fresh match and clears the log after confirmation. The top bar offers help, pause, sound, language and the trailer. During planning, Esc closes the selection or pauses the match if nothing is selected.

**[Fog playtest](fog.md).** The Fog switch below the board on phones or above New battle on desktop starts a fresh match. Switching asks for confirmation if you have deployed, started the timer or queued a scan. Tap Scan independently of fighter orders. A check mark confirms the choice. Tap again to cancel. After scanning, the button shows the turn of the snapshot. In sight counts only visible Orcs. Tap the fog or a ? marker to inspect what you know about that cell.

**Route order.** Prefer paths with a free first step. Break ties by stepping forward, then sideways toward the center, sideways away, then back. In the center column, left precedes right. An occupied cell may clear during the turn. [Compare two paths to one cell](playtests.md#two-paths-to-one-cell).

## Mockup for later stages

Here’s one layout to try on turn seven. The board has 9 × 14 cells. In this example both HQ locations are known. The opponent’s HQ is on E2 and yours is on E13. Fog still hides parts of both halves. A hidden HQ should leave no marker.

| Scout | What the player sees | What it means |
| --- | --- | --- |
| B10 | Arrow on the unit and a solid route through B9 and C9 to C8 | The Scout will try to follow that route. |
| G9 | Crosshair on the unit and a line to the corners marked around G6 | Attack that cell at the end of movement. One of the Others is there now and can move away. |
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

### Change an order

1. Tap a manual Scout. For this example, movement, attack, defense and analysis appear in an arc beside the Scout. The current action is highlighted. A separate control clears the order. The menu opens toward free space near the edge of the board.
2. Tap an action to see [its limits and effects](skills.md). Choose a destination or target if needed. A dashed preview shows the change. The icon on the unit still shows the assigned order.
3. Confirm beside the target, or beside the Scout for defense. The icon and route update together. Going back discards the preview. Clearing an order leaves the Scout free.

**Timer test.** Start replacing the shield on D11 with analysis. Let time expire before confirming. D11 still defends, F12 skips and E7 follows its script. Repeat after explicitly clearing the shield. Now D11 also skips. [Orders and the timer](turn.md#orders-and-the-timer)

### What the player knows

The opponent is playing as the Others. Analysis confirmed the Faithful on turn six. The unit on G6 has 3 of 4 health. Its skills are unknown. Tapping the figure shows possible skills and marks only those confirmed by scouting.

The dashed marker on H4 records a sighting on turn five. The warning on E8 records a trap that triggered on turn six as the automated Scout moved from D8 through E8 to E7. Neither marker confirms what’s there now. Tap the Scout to see its script, remaining tokens and effects on death.

The player learns about terrain along the actual path. The script’s private view must never change route hints, target counts, sounds or replay explanations. [Test route scouting on a small board](playtests.md#scouting-a-route)

### Screenshot test

Hide the descriptions and ask someone to trace the move and attack, find the defender and identify the Scout waiting for orders. Can they tell what happened on H4 and E8 and what’s still unknown?

Repeat in grayscale, in both languages and with a larger squad. Open the menu near an edge and in a cluster. Check that the selected unit, neighboring orders and target remain readable. The arc, symbols and board size are proposals. [Compare two board sizes on the same phone](playtests.md#tactics-on-a-phone)
