# Fog of war · first playtest

**English** · [Русский](ru/fog.md) · [Design guide](README.md)

[Play with fog](https://anton-vinogradov.github.io/twin-turn/?mode=fog&lang=en) · [Play on the open board](https://anton-vinogradov.github.io/twin-turn/?lang=en) · [Controls](screen.md)

**Stage 3, provisional.** Can a single look behind enemy lines change an order? Try the same [match](bot.md) with and without fog. The squads, turn clock, damage and victory rules stay the same.

## What you know

- Each fighter and your HQ can see the surrounding cells, including diagonals. Both HQ positions and their health are public. Seeing the other HQ gives no sight around it.
- Unknown ground lies under dense fog. Every step actually taken reveals new ground. Once your squad loses sight of a cell the ground stays on the map under lighter fog. You can no longer see who is there.
- A **?** marks an enemy’s last known position. Tap it for the turn of the sighting. A marker clears when you see that fighter again, witness its destruction or check that cell. The marker has no health bar, occupies no space and never changes a route or an attack preview.
- Both sides get one **Orbital Scan** in this test. Toggle it while planning. Ready or timeout spends a queued scan alongside your orders. It costs no fighter action. After movement, attacks and losses, you get a snapshot for the next plan. It reveals neither earlier movement nor future orders. Ordinary sight resumes when that plan starts to play. The [bot](bot.md) has its own scan.

## Shooting into fog

Aim at any cell in normal range. Your shot hits an enemy in that cell after movement, even in fog. If the target cell is still hidden when the shot lands, the log says the result is unknown. A hidden shooter can hurt your fighter without revealing its own position. Damage to your own squad and both HQs is always visible. Victory is public.

Both sides learn what they could see **at the time**. The map updates after each simultaneous step, before firing and after losses. When an Orc appears, the replay begins at the first visible cell. If an explanation would give away a hidden order, the log only says the path was interrupted. A later scan never changes an earlier replay.

## Try two openings

1. On turn 1 send B6 to B5 and D5 to D6. Leave the right flank alone. With ordinary sight the Orcs end the turn out of view.
2. Repeat with Scan queued. The picture now shows B3, D4 and F3. The first two are within range of your fighters. The Orcs have also taken their own snapshot.
3. On turn 2 fire back from B5 and D6, or defend both positions. Which plan keeps your squad intact? Replay the first turn and check when the enemy positions became known.

The fixed setup makes the opening repeatable. Once players know it by heart, try a different path. The next test will change deployment. Scan pricing, traps, scripts and private unit vision belong to later stages.

## Blind fire trailer

[Watch online](https://anton-vinogradov.github.io/twin-turn/?mode=fog&lang=en#trailer) · [GIF](art/blind-fire.gif) · [Check the result](playtests.md#blind-fire)

The [first trailer](release-0.1.md#the-first-trailer) followed a flank attack all the way to victory. This one asks a single question. Did we hit them? Take a snapshot, fire from two positions, then wait for the wounded Orcs to emerge on turn three. To [record it again](../tools/blind-fire.cjs), follow the [build instructions](release-0.1.md#rebuild), then run `node tools/trailer.cjs en fog` and `node tools/trailer.cjs ru fog`. Keep both versions and rebuild. The offline file `dist/fog.html` opens directly in fog mode.
