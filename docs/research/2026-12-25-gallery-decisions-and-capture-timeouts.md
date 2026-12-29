# Gallery decisions and capture timeouts (2026-12-25)

Site captures timed out because Chrome drew WebGL on the CPU. The scheduled Mac now draws it on its own GPU, every step has a time limit, and a stalled site gets one more try in a fresh browser. The PR also applies the owner's decisions on #516.

## Decisions applied

The owner rejected all five rows held in #516, with `review-queue.mjs reject`: Híbrido (33/45), Filip Zrnzević (33/45), Tom Mussak (32/45), Greenlock (29/45) and One. by Humanise Digital (28/45). They are not in `benchmark.json` yet: another branch was editing that file on the same day.

## Cause

The gallery job is a launchd job on the maintainer's Mac, not a GitHub workflow. Its log is `~/Library/Logs/variant-design/sites-weekly.log`, and it recorded only the overall limit ("capture ran past 135s"), not the step. So the old code was run again with every DevTools command timed.

- `site-capture.mjs` started Chrome with `--disable-gpu` and SwiftShader, which draws WebGL on the CPU. While a page was frozen, Chrome's GPU process used about 300–380% CPU.
- The page's main thread waits for that drawing. On Pierre it froze for 90 seconds right after loading. On SHIKI it froze when the third screen loaded a second WebGL page, for 18 seconds in a run that succeeded and over 70 in one that failed.
- Every command to the page waits with it. `Page.captureScreenshot` had no time limit, so it was the pending step in both failures when the 135-second limit ended the capture. SHIKI had already given two good screens, and they were lost.
- Navigation, network idle and the pop-up closer were not where it hung. Their waits were already limited.
- It depended on load: both sites were captured by the old code in a quieter moment (53 and 81 seconds).

The freeze was reproduced for SHIKI and Pierre only. The earlier timeouts (Meysam Motazedi, One. by Humanise Digital, Chambres d'Amis) could not be reproduced: the old code captured all three even with Chrome slowed down. Their cause is unproven; the time limits and the retry are what cover them.

## Fix

- **GPU.** On macOS Chrome draws WebGL through Metal (`graphics()`), with SwiftShader only as Chrome's fallback. Linux, so CI, still uses SwiftShader.
- **A limit on every step.** A DevTools command other than input fails after 30 seconds, and the error names it. A crashed page fails at once. An alert or confirm box is answered.
- **One retry.** After a stall the browser is killed and the site is tried once more in a fresh one. If that fails too, the row stays pending and the run goes on.
- **Stacking.** The site's page is closed before its screens are stacked, so a heavy scene cannot stall that step.
- **First screen.** With captures now faster, SHIKI's first screen landed in the middle of its intro (plain white, then a white bar). The first screen now waits up to 8 seconds until two looks in a row match and show more than one flat colour.

Slowing animation frames on the retry was tried and dropped: Pierre still timed out with software drawing.

Tests in `site-capture.test.mjs` cover a page that freezes once, one that freezes every time followed by a healthy site, an alert, the Metal renderer (on a Mac only) and an intro.

## Before and after

**Replay.** The 20 sites are the gallery's finds of 21, 24 and 25 December without Il Capo Production, plus Chambres d'Amis (6 December). "Before" is what the scheduled runs logged, so the machine's load was not the same.

| | Before (scheduled runs) | After (replay, three at a time) |
|---|---|---|
| Sites that timed out at least once | 5 of 20 | 0 of 20 |
| Needed the second try | no retry existed | 0 of 20 |
| Slowest capture | stopped at 135 s | 38 s |

**Same slowdown for both.** Chrome was confined to the efficiency cores (`taskpolicy -b`); other work was also running, so the load varied (about 8 to 64).

| Site | Old code | New code |
|---|---|---|
| SHIKI | timed out, 154 s | captured, 24 s |
| Pierre | timed out, 138 s | captured on the second try, 216 s |
| Meysam Motazedi | captured, 32 s | captured, 31 s |
| One. by Humanise Digital | captured, 36 s | captured, 48 s |
| Chambres d'Amis | captured, 19 s | captured, 20 s |

The "new code" column ran before two last changes: the first-screen wait covering moving intros, and closing the page before stacking. The 20-site replay used the final code.

A site that stalls twice can take over four minutes, so one bad site can lengthen a run but not stop it.

## Captured again

Both #516 timeouts ran through the normal `threads-publish.mjs` screening on a copy of the inbox holding only those rows, merged back afterwards. Both fall in the review band (27–33) and wait for the owner.

| Site | Score | Weakest |
|---|---|---|
| SHIKI (`csswinner-shiki-v2-4cs-ad-co-jp`) | 33/45 | hierarchy 2: no project is named, and the third screen is an empty gradient |
| Pierre (`siiimple-pierre-io`) | 29/45 | hierarchy 2: the shapes cover the headline on all three screens |

Il Capo Production stays pending: its server refuses browser-like user agents, which is not a timeout.

## Checks

- Website unit tests: 348 passed, plus 47 in `site-capture.test.mjs`, run in three parts at once. The build passed.
- Home script size (gzip): 115.4 KB in English, 116.1 KB in Chinese; the limit is 120 KB.
- The rest of the browser suites ran only in CI.
