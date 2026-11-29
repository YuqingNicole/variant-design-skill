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

- Local website unit suite passed before release metadata edits; targeted state, API and changelog tests passed afterward.
- Seven browser regressions pass: in-context picking and direct edits; optional properties and undo; browser persistence, image deduplication, stale-tab refusal and backup import; in-place structural previews, tuning, reload, accept/undo/redo/discard; late/out-of-scope model replies; Steer and browsing; shared light/dark styles and bounded phone controls.
- Fixed browser-test responses exercise contracts; they are not real model output. Real hosted-model verification is recorded below after the preview deployment.

The implementation covers the core Live iteration loop. It does not inject into arbitrary remote pages, run Impeccable's local agent protocol, or add voice input or drawn annotations.
