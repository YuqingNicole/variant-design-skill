# Screening thresholds from the owner's decisions (2026-12-26)

The screening now rejects and accepts at lines set from what the owner actually decided. On past pipeline runs the new lines would have held 60 rows for review instead of 94. They apply to future screening only; no live entry changes.

| Rubric | Before: reject below / accept from | Now: reject below / accept from | Held for review now |
|---|---|---|---|
| Design, sites and posts (of 45) | 27 / 34 | **32** / 34 | 32–33 |
| Design, one still cover from a portfolio post | 27 / 34 | **30** / 34 | 30–33 |
| Product UI (of 45) | 27 / 34 | **33** / **36** | 33–35 |
| Video (of 40) | 24 / 30 | **29** / **32** | 29–31 |

## How it was measured

- **Benchmark run.** Every confirmed item the benchmark can open was screened again: 230 of 284 (131 design, 35 product, 64 video), all scored. The other 54 (Behance, Vimeo, Bilibili, Xiaohongshu) have no screening path in the benchmark.
- **Recorded decisions.** The total each item had when the owner decided it, from the inboxes and the benchmark's `basis` lines. This covers the 54 as well.
- **Entries published on their score alone.** 62 design and 28 video entries, and which of them the owner took down later.
- **Model calls.** 230 for the full pass, 125 for targeted reruns, 6 for set-up checks, and up to about 10 lost when two runs were stopped: about 370 in all.

Most benchmark items are ones the owner was asked about because they were borderline, so agreement here is lower than on everyday material. The lines were chosen on the same items they are measured on, and nothing was held out. The next month of decisions is the real test.

## Agreement

"Accept precision" is how often the owner agrees when the model accepts; "recall" is how much of what the owner accepted it accepts. The same for reject.

| | Accept precision | Accept recall | Reject precision | Reject recall | Same band |
|---|---|---|---|---|---|
| Design, before | 15/41 (37%) | 15/24 (63%) | 27/30 (90%) | 27/107 (25%) | 32% |
| Design, after | 15/41 (37%) | 15/24 (63%) | 58/58 (100%) | 58/109 (53%) | 55% |
| Product, before | 16/25 (64%) | 16/20 (80%) | 2/3 (67%) | 2/15 (13%) | 51% |
| Product, after | 12/13 (92%) | 12/20 (60%) | 5/6 (83%) | 5/15 (33%) | 49% |
| Video, before | 5/13 (38%) | 5/6 (83%) | 40/40 (100%) | 40/58 (69%) | 70% |
| Video, after | 1/1 (100%) | 1/6 (17%) | 50/50 (100%) | 50/58 (86%) | 80% |

"After" replaces the first result with the rerun where an item was run again, and includes the two sites rejected on 2026-12-26. For video that means the second rerun, on the final wording. The low video recall is by design: the owner's accepts at 30–31 go to review, not to rejection.

Confusion, owner's decision → model's band (accept / review / reject):

| | Before | After |
|---|---|---|
| Design accept | 15 / 6 / 3 | 15 / 9 / 0 |
| Design reject | 26 / 54 / 27 | 26 / 25 / 58 |
| Product accept | 16 / 3 / 1 | 12 / 7 / 1 |
| Product reject | 9 / 4 / 2 | 1 / 9 / 5 |
| Video accept | 5 / 1 / 0 | 1 / 5 / 0 |
| Video reject | 8 / 10 / 40 | 0 / 8 / 50 |

First-pass scores, owner accepted + rejected at each total (vetoed items have none):

- **Design:** 24: 0+1, 26: 1+2, 27: 0+1, 28: 0+2, 29: 0+8, 30: 0+5, 31: 1+18, 32: 2+10, 33: 3+12, 34: 3+12, 35: 6+6, 36: 5+2, 37: 0+6, 38: 1+0
- **Product:** 25: 1+0, 26: 0+2, 31: 0+1, 32: 0+1, 33: 3+2, 34: 1+1, 35: 2+7, 36: 5+1, 37: 3+0, 38: 1+0, 39: 4+0
- **Video:** 25: 0+1, 27: 0+1, 28: 0+6, 29: 1+2, 30: 1+2, 31: 3+6, 32: 1+0

The same item scored again lands about 2 points away on average (1.8 design, 2.3 product, 1.4 video), as wide as the review bands themselves. A single score near a line is therefore weak evidence.

## Why these lines

Owner accepts that each reject line would have lost:

- **Design, sites and posts, 32.** On recorded totals: Guronnimo (31). In the first pass: LORD (31) and Album Colors of the Year (26, a capture that never drew its covers; 35 on the rerun). In exchange 48 recorded rejects never reach the owner, against 0 under the old line. At 33 it would lose four.
- **Design, still covers, 30.** VÄLI (28) and AETHERIA (29). At 32 it would lose six, so covers keep a lower line. All the low accepts here come from one decision, on 2026-12-07, that took a whole batch of 16; the next batch's band was rejected whole. This line rests on the least evidence.
- **Product, 33.** Chatty and Snatch (both 32 when decided). Notion · First page scores 25, so it is lost under any line.
- **Video, 29.** None.

Accept lines:

- **Design stays at 34.** None of the 62 entries published on their score alone was taken down. The design takedowns were hand-added entries: filmed footage, which now has its own veto, or entries the library re-score put in the reject band.
- **Product, 36.** The owner agreed with 13 of 14 in the first pass and all 13 on recorded totals. At 35 it was 2 accepted against 7 rejected.
- **Video, 32.** At 30–31 the owner took down 5 of 16 published entries; from 32 up, 1 of 12, for being in Chinese, now a veto.

## Why the model and the owner disagree

1. **Neat but familiar.** The largest group. Consistency and hierarchy score the same for accepted and rejected design (gap 0.0), so tidy work collects points the owner does not count. The higher reject line absorbs most of it.
2. **Model showcases and tool campaigns.** Four misses: two design posts that were a boast plus a model name, and two videos crediting a tool company as partner. `promo` now quotes those posts, and all four are vetoed on the rerun.
3. **Serial episodes and trailers.** The owner rejects parts that do not stand alone; the model scored them as complete. The `completeness` wording now says so. A first version also marked down "Treasure of the Himalayas, Part One", which the owner accepted (30 → 24), so it now says an episode number alone is no fault; that short is back at 30.
4. **Filmed veto too strict once.** The BayCurrent lobby screen, kept by the owner, was vetoed. The veto now allows a steady shot of content made for a building's screen. Of the 15 filmed rejects run again, all are still vetoed.
5. **Facts the post does not show.** Shane Levine founded the studio he credits; images reused from another post; an idea copied from another creator; an ending the six frames miss. No wording fixes these.
6. **No reason given.** Many batch rejections have none, so there is nothing to teach the rubric.

## For the owner

- **Design accepts.** When asked about design work at 34–35, the owner rejected more than they accepted (9 to 18 in the first pass), yet never took down an entry published at those scores. The line follows the takedowns. Moving it to 36 would send 27 of the 62 past entries to review.
- **Low-scoring live videos.** The felt-look pirate short scores 28 in the prompt's own examples, now under the video line. It stays live, since nothing published is re-judged; its benchmark label is still a draft.

- **Four rows still waiting in the X inbox** were held under the old lines and would now be rejected: @byaiden_vu (25/40), @MiraMusic_AI (26/40), @MetacoGen (27/40) and @KarimBeyrouti (31/45). They are left for the owner to decide.

## Also in this change

- **Labels.** Seven owner rejections joined the benchmark: Híbrido, Filip Zrnzević, Tom Mussak, Greenlock and One. by Humanise Digital (#516, applied in #517), and SHIKI and Pierre, held after #517 and rejected in this change. The set has 324 items.
- **Benchmark script.** It reads media through the public fxtwitter API when X's embed endpoint answers 403, as it has for every post since 2026-12-21; screens photo posts; runs model calls side by side; and gains `--confirmed`, `--resume` and `--rescore`.
- **Not fixed here.** The daily X run (`x-publish.mjs`) reads videos from the same X endpoint, so its candidates stay pending while the 403s last.

The scores are in `2026-12-26-screening-thresholds/`. To recompute with today's lines and no model call: `node website/scripts/benchmark.mjs --rescore docs/research/2026-12-26-screening-thresholds/after.json --confirmed`.
