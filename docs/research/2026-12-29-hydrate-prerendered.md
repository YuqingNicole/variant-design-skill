# Taking over the prerendered page instead of drawing it again (audit item M4)

2026-12-29, Chrome on one Mac. Lab figures, not what readers experience.

## What changed

- The home, section and reference pages are hydrated (`website/src/main.tsx`, rules in `website/src/hydration.ts`). An address that carries a filter, sort, search or page number is still drawn from scratch, because its HTML was made without them. All other pages still use `createRoot`.
- The language offer and version pill, and the feedback and quick-jump buttons, are React roots of their own beside `#root`. The full list of references under the home stands after `#root`.
- The feed's first picture loads at once with high priority.

## Phone figures

Method of the audit: 390 × 844, 150 ms, 1.6 Mbps, CPU slowed four times, a local HTTP/2 server with gzip, five interleaved runs, medians. "Ready" is when the first render's listeners are in place (the bottom tab bar appears). Before is master at `0accc80`, which already has the smaller covers of #564. Both sides were measured before #565 (the new reference page) was merged; they were not repeated on it.

| Page | LCP before → after | FCP before → after | Ready before → after | CLS before → after |
|---|---|---|---|---|
| `/` | 3.42 → 1.72 s | 1.75 → 1.54 s | 2.96 → 2.85 s | 0.002 → 0.007 |
| `/zh` | 2.81 → 1.72 s | 1.51 → 1.57 s | 2.70 → 2.84 s | 0 → 0 |
| `/browse/web` | 2.68 → 2.03 s | 1.26 → 1.40 s | 3.78 → 4.00 s | 0.069 → 0.069 |
| `/browse/design-motion` | 2.34 → 1.49 s | 1.32 → 1.39 s | 4.28 → 4.26 s | 0 → 0 |
| `/inspiration/linear` | 1.24 → 1.24 s | 1.24 → 1.24 s | 3.27 → 3.29 s | 0 → 0 |

- **The cost.** The first picture shares the connection with the script and the fonts, so on three of the four feeds the first text is 0.06 to 0.15 s later, and `/zh` and `/browse/web` respond 0.14 and 0.2 s later. This makes the page visible sooner, not usable sooner. The English home reads better on every figure, but its "before" runs were the noisiest (LCP 3.06 to 3.48 s).
- **A reference page gains nothing measurable** when opened by its address: its large picture already loaded early and was counted once.
- **It depended on #564.** On the master before it (`b685235`) the same change left the home's LCP at 4.28 s (4.08 before): browsers fetched the poster of every video in the HTML first, about 220 KB, and the picture waited behind them. #564 made those posters lazy images and gave the first picture a smaller file.
- The local server does not rank responses by priority, so another host may share the connection differently.

## Checked

- `tests/hydration.spec.mjs` renders the pages with the real SSR entry and React's development build, accounts on, signed out and as the owner, and fails on any difference in text or attributes; it also breaks a page on purpose in each way and expects the report.
- Once, with the development build on the merged code (2026-12-30, after #565): all 1,008 home, section and reference addresses in both languages, signed out, no difference or error reported.
- Not checked: Safari, Firefox, real phones, or the figures on the deployed site.
