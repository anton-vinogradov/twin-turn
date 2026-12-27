# Twin Turn v0.1.0 · Double flank

**English** · [Русский](ru/release-0.1.md) · [Design guide](README.md)

[Play the bot](https://anton-vinogradov.github.io/twin-turn/?lang=en) · [Watch the match](art/first-strike.gif) · [Controls](screen.md)

You command three Humans against three Orcs. Each side has a headquarters. The [bot](bot.md) commits before you touch a fighter. A shot hits the enemy that ends up in the chosen cell, so a good guess can beat a stronger position. Friendly units take no damage.

## What we’re testing

These choices are **provisional**. Keep or change each one separately after playing.

| Choice | What to look for |
| --- | --- |
| Three fighters on a [7 × 7 grid](balance.md). The center starts in range, the flanks have space to run. | Does the opening tempt you to split your squad? Try holding the center next time. |
| A menu beside the fighter, a preview and a separate confirmation. | Can you spot an idle fighter, change a route and tell which order will survive a timeout? |
| Both plans play out together. The log can replay a turn without spending planning time. | Can you explain why [two routes to the same cell](playtests.md) stopped at different places? |
| Humans and Orcs share the same rules. The horde and its mechanic appear in the artwork. | Can you tell the sides and both HQs apart on a phone? The [horde’s shared belief](races.md) and the tactics of the Others come later. |

## The first trailer

Two fighters leave the center to its fate. The Orcs commit to a shot. The targets have already moved. Now there’s a clear path to the red HQ.

| Turn | Give these orders using the suggested paths | What happens |
| --- | --- | --- |
| 1 | B6 → B4 and F6 → F4. Leave D5 idle. | The center takes a hit and survives with 1 HP. |
| 2 | B4 → C3 and F4 → E3. Leave D5 idle again. | Both flank attacks miss. The center falls. |
| 3 | C3 → C1 and E3 → E1. | All three Orcs miss. Two shots on the same empty cell share a miss marker. The log lists both. |
| 4 | Attack D1 from C1 and E1. | The two hits deal 4 damage together. The HQ falls. |

The [match test](../test/first-strike.test.ts) checks the outcome. The [capture script](../tools/trailer.cjs) plays the built game through its controls. It adds a tap marker and one caption per turn, then shortens the planning pauses. The game supplies every move, hit and result.

For the next trailer, keep this version with its release. Pick one new decision, show what the opponent does and let the viewer see the consequence. Record the orders and a check for the outcome. Changing one shot in the trailer shouldn’t require changing the game.

## Rebuild

With Node.js 24 and pnpm, run `pnpm install --frozen-lockfile`, `pnpm test`, `pnpm typecheck` and `pnpm build`. Open `dist/index.html` offline or serve `dist/site` for on-demand trailers. Use `?lang=ru` or `?lang=en` to choose a language and `#trailer` to open the recording.

The [touch controls check](../tools/check-browser.cjs) plays on a 390 × 844 viewport. It checks a win, a loss, pause, timeout, editing, replay and the trailer. With Playwright installed, run `node tools/check-browser.cjs chromium` or `node tools/check-browser.cjs webkit`. Append the site URL to check a deployed build.

Recording a new trailer needs Playwright and Sharp. We used Playwright 1.62.1 and Sharp 0.35.6. With both packages available to Node, run `node tools/trailer.cjs en` and `node tools/trailer.cjs ru`. Set `CHROME_PATH` to a local Chrome executable or use Playwright’s Chromium. These commands replace the two GIFs. Check both recordings, then build again.
