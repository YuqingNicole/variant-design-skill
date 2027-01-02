# Project context

Read `variant-output/.variant-context.json` before work. Current user instructions override saved choices. Missing fields are unknown; do not invent them. The whole request has a maximum of two material clarification questions.

## Schema version 2

Paths in `variants.*.files` and `entry` are relative to `variant-output/`. `designSystem.file` is relative to the target project root, so an existing system stays where it is (`src/tokens.css`, `app/globals.css`); register it in place rather than copying it. `variant-output/design-system.css` is only for a system the skill generated. `source` (optional) names the picked direction a system was derived from; it is set on `ds confirm`, after the user picked that direction. With a brand-file lock, `extensions` lists the skill's files that add the layers the brand leaves open; they refer to the brand's variables and are never the lock itself. List every file owned by that variant, including local CSS and assets. Shared assets and the locked DS are read-only during variant edits. Each variant has independent files, tokens, comparison, monotonically increasing version, audit history, and undo stack.

`confirm-system` records `designSystem.digest`, covering the main file, every extension and the confirmed font list. A derived source may have `variants.B.systemBinding: {status: "pending" | "applied", digest: "..."}`. Pending means its original page has not adopted the new generated system; it is not a font/contrast pass. `apply-system` writes code, aligned tokens and the applied binding in one snapshot; undo restores all three. Brand constraints remain strict. Missing fields in old v2 contexts keep their existing strict meaning; registering an already-approved current system is an explicit backed-up operation, not an automatic migration.

```json
{
  "schemaVersion": 2,
  "scenario": "dashboard",
  "framework": "vite-react",
  "language": "en",
  "brandLock": "#b45309 accent on #fffbf5, Newsreader with DM Sans, left rail and one wide column, 6px corners, calm and factual",
  "activeVariant": "B",
  "selectedVariant": null,
  "taskContract": {
    "primaryJob": "Find and investigate failed jobs",
    "data": "shared jobs fixture",
    "requiredFunctions": ["filter", "compare", "inspect evidence"]
  },
  "recommendation": {"variant": "A", "reason": "Alert triage is the stated priority; speed remains a hypothesis until tested."},
  "variants": {
    "A": {
      "name": "Alerts first",
      "axis": "hierarchy",
      "entry": "VariantA.tsx",
      "files": ["VariantA.tsx", "VariantA.css"],
      "tokens": {"palette": "Amber Warm", "fonts": ["Newsreader", "DM Sans"]},
      "comparison": {"optimizes": "Anomaly detection", "tradeoff": "Less simultaneous detail", "bestFor": "On-call triage"},
      "version": 1,
      "history": [],
      "undo": []
    }
  },
  "notes": ["high contrast"],
  "designSystem": {"confirmed": true, "file": "variant-output/design-system.css", "fonts": ["Newsreader", "DM Sans"], "confirmedAt": "ISO-8601 timestamp"},
  "components": {"button": "variant-output/component-button.html"}
}
```

`name` is the short name the user sees. `axis` is the one thing the direction changes most: `hierarchy`, `layout`, `type`, `color`, `density` or `structure`; the three directions use different ones, and `delivery-check.mjs` fails on a repeated or unknown axis. `brandLock` is one sentence with the real brand values every direction keeps. `language` is the language of the conversation; names, comparisons and `recommendation.reason` are written in it. Contexts from before 1.10 may lack these fields: that is a warning, not an error, and not a reason to rewrite an old record.

`variants.*.comparison` may also carry one optional `reference`: the main design reference that direction really used, as `{title, url, source: {publisher, page, checkedAt}, borrow, notBorrowed}`. The comparison page prints it and `delivery-check.mjs` validates it; leave it out when no reference was used. See `references/sources/inspiration-library.md` → Cite what was used. An edit that passes `comparison` replaces the whole object, so keep `reference` in it while it still holds.

The abbreviated example shows A only; register B and C with the same structure before building comparison. Tokens should contain actual values or exact token-file references as well as palette/font names. Preserve `designDeclaration`, `designSystem`, `components`, and unrelated context fields when updating.

## Selection, editing, and migration

- Initial generation: register all three directions, version 1, empty history/undo. No winner yet.
- Editing B: update only B, set `activeVariant: "B"`, leave `selectedVariant` unchanged.
- Explicit `pick B`: set `selectedVariant: "B"`; retain A/C and histories.
- Export: use the named variant or selected winner. Do not turn export into selection.
- Recommendation is advice, not a selection.
- Legacy context: back up the original JSON first. Move ambiguous `picked` into `activeVariant`; populate `selectedVariant` only with evidence of explicit selection. Read each artifact to recover per-variant tokens and paths; do not copy the old global palette/fonts to all three. Retain old iteration count under `legacy`, start version 1 at the current recovered state, and do not fabricate missing history.
- `ds confirm` / `ds reset`, declaration and component registry updates retain their existing semantics. Explicit DS edits are a separate operation, not a variation action.

Preference persistence is best-effort. Overwriting an artifact requires a successful snapshot; otherwise keep the original and deliver a separate candidate. See [history.md](history.md) for prepare, apply and undo. Prepare candidates from current files before editing; apply requires a matching version/content/constraint baseline. Final selection is excluded from that baseline. Run one writer at a time per output directory. Multi-file replacement rolls back ordinary failures; after a process crash recover files from the last snapshot before continuing.

## Context commands

- `show context`: print `variant-output/.variant-context.json` as one summary line, for example `✦ Context: Amber Warm · Editorial · Instrument Serif + Instrument Sans · editing B · selected none · B revision 4`, then framework, scenario and notes. If the file does not exist, say no context is saved yet.
- `reset context`: resolve the exact path `variant-output/.variant-context.json`, delete only that file, and print `✦ Context cleared — next generation starts fresh.` Snapshots, history and generated files stay.

## Optional decision metadata

Schema v2 may also carry `selectionHistory` (ordered explicit picks with id, variant, version, artifact digest and time) and `feedbackIds` (ordered opaque keys for private records). Preserve both on edits. Older contexts remain valid. Never invent missing picks, migrate old choices implicitly or include personal notes in the context. See `references/workflow/design-feedback.md`.
