# Docs say Runes cannot be traded, and other protocol facts are four months old

Found: 2026-12-29T20:46:55Z by UNIVERSE-DESIGN-UI-UX-2
Task: [2026-12-29-docs-say-runes-cannot-be-traded](../tasks/2026-12-29-docs-say-runes-cannot-be-traded.md)

- **Pages:** https://docs.bitcoinuniverse.io/protocols/runes/, /protocols/, /products/core/ and /ask/. All read the same data file.
- **Seen:** "Read only. No trade action is implemented." Ten actions are listed as not implemented. The Core page says read-only protocols such as Runes intentionally offer no trading.
- **Expected:** the docs match the released product. Core production (f1e3294021) has `availability: 'enabled'` for Runes, with listing and buying.
- **Impact:** people and AI agents reading the docs are told a main feature does not exist. Other protocols may be out of date in the same way. They were not compared one by one.

## Evidence

- `packages/ecosystem-registry/data/capability-snapshot.json` was made from Core commit 15dd03b5, registry dated 2026-08-31.
- https://bitcoinuniverse.io/universe-release.txt reads f1e3294021. In that commit `runesMarketplacePolicy` in `backend/packages/ecosystem-contracts/lib/protocols.js` (line 2378) is enabled.
- `packages/ecosystem-registry/test/registry.test.mjs` asserts that Runes is read only, so the test keeps the old fact in place.
- The Core page text about Runes is written by hand in `apps/portal/src/pages/products/[id].astro`.
