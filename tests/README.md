# Variant loop regression fixtures

From the repository root:

```bash
node --test scripts/variant-loop.test.mjs
cd tests
npm ci
npx playwright install chromium
npm test
npm run typecheck
```

The browser suite starts the bundled React preview on an available localhost port, renders all three generated TSX fixtures, checks working controls, brand font preservation, keyboard focus, a hero patch and undo, and the real coffee example under reduced motion (including a preference change). It leaves `.generated/` for the subsequent TypeScript check. The fixture is intentionally small and does not validate Next adapters, arbitrary plugins, or future model-generated product layouts.

If Google Chrome is already installed, use `PLAYWRIGHT_CHANNEL=chrome npm test` instead of downloading Chromium.

## Real landing-page production regression

After `npm ci --prefix website` and `npm run build --prefix website`, run `npm run test:landing` here. This suite starts the actual production server, loads all three real landing variants, checks viewport comparison and the integrated B export, then checks mobile navigation, language-switch retention, visible keyboard focus, and reduced motion. No provider calls are made. The `landing-browser` CI job builds and tests this path on every PR, in two halves (`--fully-parallel --shard=1/2`), so a test must not depend on the one before it.

`node slow-phone.mjs` (after the website build) prints LCP, when the page answers a tap, CLS and transferred bytes for six pages on a phone with slow 4G and a CPU slowed four times. It only reports; the `slow-phone` CI job puts the table in its summary. The script budgets that do fail a build are the "script budget" tests in `landing.spec.mjs`.

The loop suite also exercises confirmed-system adoption on a real HTML page: confirmation preserves its computed font and original token record, explicit prepared adoption changes the computed font while its counter works, and undo restores the original bytes/font/tokens/pending binding. The fixture uses local Georgia/Arial declarations; it does not establish availability of downloaded web fonts.

`premium-eval.spec.mjs` tests the host evidence path against the actual fixture and real history helpers. It checks a measured refinement, source restoration with one undo, and negative pages that hide books or change the light/blue brand into dark/gold. The manually authored test refinement verifies the harness only; it is not a real Agent outcome.
