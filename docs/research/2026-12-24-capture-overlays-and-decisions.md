# Owner decisions and capture overlays (2026-12-24)

One PR applies the owner's decisions on six held rows, fixes two capture faults, and screens three sites again.

## Decisions applied

All six are confirmed benchmark labels under `owner 2026-12-24 (review band, #504, #508, #510 and #514)`. The set now has 317 items: design 177, product UI 54, video 86.

| Row | Score | Decision |
|---|---|---|
| `siiimple-thismanslife-co-uk` (This Man's Life /archive, #510) | 33/45 | accepted, published as `thismanslife-co` |
| `siiimple-meyers-dk` (Meyers, screened again in #504) | 33/45 | rejected |
| `minimalgallery-marioalcala-com` (Mario Alcalá, #510) | 27/45 | rejected |
| `csswinner-allhero-co-jp` (Stratejinji, #514) | 31/45 | rejected |
| X `2131690534293090616` (@hinoki_kikiki, 「勘違い」, #508) | 35/45 | rejected: same word and trick as the accepted @rasen1541R piece |
| X `2132058252347384242` (@michaelmicasso, Sanrok Sans, #508) | 34/45 | rejected: the maker marks it as work in progress |

## The quarter-size screens

Dā Art Lab, and screens 2 and 3 of Tree.Arecibo, were drawn at a quarter of their size in the top-left corner, with the rest black. The cause was `site-capture.mjs`, not the sites, `devicePixelRatio` or WebGL.

- Before a real screenshot, the capture takes small probes with `Page.captureScreenshot` and `scale: 0.25`, to see whether the page is loading or blank. While Chrome runs one, it paints the page at that scale.
- The capture stopped waiting for a probe after 5 seconds, but Chrome went on with it. On a busy machine the real screenshot then overlapped the probe and came out at its scale.
- **Reproduced.** With the probe and the full screenshot overlapping, 15 of 15 shots were wrong on a WebGL fixture, and all 15 on tree.arecibo.studio were black outside the top-left quarter. With each probe awaited, none were wrong (shots on the fixture and on both sites). The original #514 run was not observed directly; its symptom matches exactly.
- **Fix.** Screenshots of a page are queued. A real one waits until the one before has finished, and no new probe is requested while an abandoned one still runs. The test gives up on every probe after 1 ms and checks that all three screens fill the window.

## Pop-ups and sound choices

After the cookie step, after an entry gate, and around each scroll, the capture looks for a layer over the middle of the window. That is a dialog, or a window-sized fixed layer with a see-through backdrop or a pop-up name. It closes the layer with a real mouse click, in this order:

1. the silent option of a sound choice (in a choice of two where one offers sound, the other one);
2. a close word or ×, such as close, no thanks, skip, 閉じる or 关闭;
3. an icon with no text that is named close;
4. Escape, once, if there is no such control.

It never presses an option with sound, a link to another page or window, a form's submit button, or an age gate's "No". The older entry-gate step now also refuses links that open a new window; a new test caught it following one. A sound choice counts as the entry, so the entry gate is skipped after it. A pop-up that opens again on scroll is closed again. What was closed is returned as `closed`, and the screening prompt says it is not part of the design.

Limits: pop-ups in a cross-origin iframe, an unlabelled icon with no close-like name, and a pop-up away from the middle of the window are left as they are.

## Screened again

Each ran through the normal `threads-publish.mjs` screening on a one-row copy of the inbox, merged back afterwards. The capture images stay in the session scratchpad and are not committed.

| Site | Capture | Score | Outcome |
|---|---|---|---|
| Tree.Arecibo.Studio (`mindsparkle-tree-arecibo-studio`) | full size on all three screens; the page does not scroll | 38/45 (was 32, held) | published as `tree-arecibo` |
| Dā Art Lab Identity (`onepagelove-logo-daartlab-com`) | entered with "Just look", then scrolled | 34/45 (was vetoed) | published as `logo-daartlab` |
| Sullivan Street Bakery (`siiimple-sullivanstreetbakery-com`) | pop-up closed by its icon | 18/45 (was vetoed) | rejected on quality: a standard restaurant-builder layout |

## Il Capo Production

The site is up, but its server drops requests by how the client describes itself. `curl` with its own user agent gets HTTP 200. Any request with a `Mozilla/5.0 …` user agent that we tried, including ours, has its connection closed, which `fetch` reports as "fetch failed". This looks like bot filtering, so nothing was changed to get around it. The row stays pending.

## Checks

- Website unit tests: 348 passed, plus 44 in `site-capture.test.mjs` (two were added after review). The build passed.
- Landing suite, installed Chrome, split over three processes: 168 of 173 passed, and the lab budget was held back. The five that failed there passed when run alone, as did the budget test. One had failed because it expects the default port; the others are put down to the loaded machine, which was not proven.
- Home script size (gzip): 115.4 KB in English, 116.1 KB in Chinese; the limit is 120 KB.
