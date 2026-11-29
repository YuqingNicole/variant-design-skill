# Online Live canvas refactor — 2026-11-29

The maintainer rejected the previous property-panel / comparison-modal workflow and asked to follow Impeccable Live Mode. Existing requirements remain: hosted editing without a user-run server, site-funded DeepSeek, browser autosave and portable backups, and the main site's design system.

## Reference evidence

Read the public [Live Mode page](https://impeccable.style/live-mode) and [iteration tutorial](https://impeccable.style/tutorials/iterate-live), including its selection / comparison screenshots, in Ego Browser on this date. The earlier shipped-package REA investigation is retained outside this repository in this task's workspace; the public-source mechanism was also recorded in [the November 15 note](2026-11-15-impeccable-live-mode.md). This task does not claim a new runtime trace of Impeccable's local helper.

The defining interaction is selection on the page, a nearby request field, three alternatives swapped in context, optional coarse tuning, and explicit accept/discard. The reference writes accepted changes to local source. Our hosted adaptation writes accepted structured-document changes to IndexedDB and exports standalone HTML, so the user does not need a local process or coding agent.

## Implementation

- Projects open on the active page, with a compact bottom dock. Layers and properties are optional drawers; the original A/B/C page comparison remains an explicit action.
- A contextual request bar has parent breadcrumbs and design actions. Browsing disables selection and inline editing. Steer selects the page root and uses explicit preview/accept for page-wide changes.
- All alternatives, including Original, use the same sandboxed iframe and device/zoom controls. Preview cannot edit the document. Closing review leaves the saved draft accessible.
- Structured `replace-node` commands permit actual subtree reorganization. Validation retains the selected root identity and original IDs, rejects collisions and newly broken structure/anchors, and restores uploaded image sources from the browser's original document. Model requests omit embedded image bytes. One failed set gets one bounded model repair, then full revalidation.
- Tuning changes only the draft. Sliders preview before persistence; repeated keyboard increments are coalesced. Draft versions reject unseen changes from another tab. Acceptance writes one undo snapshot and preserves the explicitly selected delivery winner; A/C are unchanged by a B edit.
- Backups now optionally carry the active direction, in the existing version-1 format. Older backups still import. Pending variants and tuning survive reload/import; history still does not travel in backups.
- The main site palette, typography and outlined controls are reused in both color schemes. Selection outlines are a functional amber highlight inside the authored page.

## Verification

- Website unit suite: 232 passed. Targeted state, API and changelog tests: 21 passed after the final behavior changes.
- Seven browser regressions pass: in-context picking and direct edits; optional properties and undo; browser persistence, image deduplication, stale-tab refusal and backup import; in-place structural previews, tuning, reload, accept/undo/redo/discard; late/out-of-scope model replies; Steer and browsing; shared light/dark styles and bounded phone controls.
- Fixed browser-test responses exercise contracts; they are not real model output. Real hosted-model verification is recorded below.

The implementation covers the core Live iteration loop. It does not inject into arbitrary remote pages, run Impeccable's local agent protocol, or add voice input or drawn annotations.

## Hosted model evidence

On the PR preview, `/api/status?scope=canvas` reported `deepseek` / `deepseek-flash`. A real layout request for a saved Chinese book-note hero produced three structural replacements. Stored-document SHA-256 hashes and revision stayed unchanged during generation and tuning. A tuned second candidate survived refresh and backup download. Accepting it changed B only, advanced revision 1 → 2, added exactly one undo snapshot and retained the explicit B delivery selection. Undo advanced to revision 3 and restored all three document hashes exactly. The raw request/result and hash evidence are retained in the task workspace; no credential is in the repository.

An additional from-scratch brief exposed the old one/two-value padding grammar: generation and its one repair were still rejected for padding. This refactor now accepts one to four validated pixel values (standard CSS shorthand), while continuing to reject arbitrary CSS and oversized/unsafe values. Validation errors include the offending style value to make the single bounded repair actionable. The retry on the corrected preview succeeded: DeepSeek produced three validated custom directions for the same Chinese book-note brief, saved as a model-origin project. No template fallback was used.

A manual screenshot pass covered 1440, 390 and 320 CSS pixels, both interface languages and both color schemes. All six combinations kept the live dock and review controls inside the viewport. The review explanation can expand on demand so long model descriptions do not dominate the page. This is Chrome emulation, not physical-device, Safari or Firefox coverage.

The Impeccable 4.12.0 detector was also run on the unchanged main-site homepage at the local production build. It returned two warnings: italic serif display and cream palette. Both describe deliberate existing main-site design decisions; this canvas refactor preserves that system instead of changing the homepage to silence them.

A Linux CI run exposed one interaction missed by the first macOS pass: closing the image properties drawer could reopen the previous contextual request bar over a different text target. Closing properties now dismisses that bar until a fresh canvas pick; inline text editing also hides it while the caret is active. The browser regression explicitly checks this transition.
