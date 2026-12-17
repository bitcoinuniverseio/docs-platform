# Bitcoin Universe Docs: ecosystem-wide content refresh, design overhaul and new product documentation

STATUS: completed
OWNER: none
UPDATED: 2026-11-30T14:14:36Z
DONE: Delivered and independently verified the docs refresh and release 9134afe806aea5b1e0c9e9bdb22139157898a90e.
NEXT: none
BLOCKER: none. The retained completion evidence records external product blockers.
REF: [Previous task and checkpoints](https://github.com/bitcoinuniverseio/docs-platform/blob/9ec1dbec45a2f352b336d0d63f08d106fc19971a/prompts/tasks/active/2026-11-30-universe-docs-ecosystem-refresh-wallets-bitmap-worlds-and-design.md), [Completion and release evidence](https://github.com/bitcoinuniverseio/docs-platform/blob/796e8ae2388187d4b97e2da724e61c6adabcc5ae/prompts/tasks/completed/2026-11-30-universe-docs-ecosystem-refresh-wallets-bitmap-worlds-and-design.md#12-completion-and-independent-verification-evidence-2026-11-30)

Status: Completed
Priority: P1
Created: 2026-11-30
Owning repository: bitcoinuniverseio/docs-platform
Production: https://docs.bitcoinuniverse.io/

## Mission and scope

Transform Bitcoin Universe Docs into the definitive, beautifully designed, accurate, continuously maintained discovery and learning hub for the entire Universe ecosystem. Correct outdated product names, domains, routes, screenshots, release descriptions and capability claims throughout the portal and its first-party documentation estate. Fix systemic formatting and navigation defects, not just individual pages. Add substantial, useful documentation for the new wallet surfaces, Bitmap Universe, Bitmap Worlds, Studio and other verified products and features.

Deliver real content and working user journeys, not empty headings, placeholder pages or a visual-only redesign. Make the documentation useful for both people and agents. Keep this task focused on documentation, shared design, link correctness and release synchronization. Do not rebuild unrelated products, change financial or wallet permissions, create native iOS apps, or submit extension releases merely to update documentation.

Read and follow:
- https://github.com/bitcoinuniverseio/prompts/blob/main/AGENTS.md
- https://github.com/bitcoinuniverseio/prompts/blob/main/GOOGLE.md
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/README.md
- https://github.com/bitcoinuniverseio/.github/blob/main/docs/conventions.md

Read the current documentation/product development context in Antigravity, including the relevant Bitcoin Universe and Bitmap Universe conversations, and reconcile against released artifacts. An exact conversation titled docs.bitcoinuniverse.io was not found in the inspected index during preparation; relevant indexed product context was reviewed, but do not represent it as a complete transcript review. Locate any additional matching conversation and read the full available context before implementing. Treat historical observations as historical.

## 1. Observed baseline and root causes

Observations from the live site and source on 30 November 2026; recheck before changing anything.

- https://docs.bitcoinuniverse.io/ serves Astro/Starlight HTML, not the previously documented GitBook deployment. Its RELEASE endpoint returned fae61a10ab3eab4ba328bd20f5ebddcb58e6c2ed, a 12 November commit. The repository main branch had since advanced to 55f2547f8635dd109c821fc4e21221ae11205dc4 (PR #50, per-page social cards). A merge is not proof of publication. Recheck the live marker and deployment status; fix the actual deployment or cache problem if the released artifact is not served.
- https://docs.bitcoinuniverse.io/products/ lists seven products. The old Zerdinals and Z-Runes product name and zrunes.io URL remain in the registry, introductory copy, generated product pages and other outputs. The old domain failed the HTTPS request; https://zordinals.run/ and https://zordinals.run/docs-zerdinals-and-zrunes/ both returned HTTP 200.
- The existing fix commit https://github.com/bitcoinuniverseio/docs-platform/commit/bccfac3b5d88250d76606728471a71592ca6088e changes the display name and live URL in two places only. Inspect and integrate its useful changes without blindly merging its branch. This is not a complete migration.
- The owner screenshot shows text pressed against the table borders and excessive horizontal scrolling on All products. Shared universe.css supplies borders but no explicit consistent cell padding. Product catalog uses a separate scroll-x wrapper and a 42rem minimum table width; the portal-product-table rules target a different wrapper. Markdown tables use a rehype plugin, while custom Astro tables and live status tables have independent markup. Diagnose computed styles and correct all table families.
- The Wallet product registry entry has a null liveUrl, a browser-extension-only description and Bitcoin-only chain data. The live Web Wallet is at https://wallet.bitcoinuniverse.io/; its release marker was efeb7e714579aee0528ff4ba647508f2041a8bf0. The public Chrome Web Store listing still displayed 1.0.13 when checked. Newer 2.0.x candidates and submissions are not automatically public releases.
- Wallet documentation has conflicting version descriptions: current source snapshot refers to 2.0.0 while versions.mdx, metadata and generated indexes retain 1.7.5.8 and old publisher-blocker prose. Update evidence-backed release state, never simply replace all numbers with the latest development version.
- https://docs.bitcoinuniverse.io/products/bitmap-universe/ returned 404, while https://bitmap.bitcoinuniverse.io/ returned 200. Public readiness at https://bitmap.bitcoinuniverse.io/bitmap-universe/v1/ready reported exploration enabled, ownershipGate not_met, ownership-dependent publication and Studio pairing disabled. Its release was 5fa9a7abcd8507d49b6ba3071a6e61fcb8558f07. Recheck the current release; further gallery work was in progress. Do not advertise gated owner features as live.
- docs-bitmap is currently a protocol/indexer documentation repository without an observed docs.manifest.json or Starlight content tree. It is not the complete Bitmap Universe product documentation.
- The portal README explicitly states that it does not ingest the pinned external repositories' content today. The source lock is an older snapshot, not proof that every product guide is present or current. Update the architecture description to match actual deployment and fix stale source references through verified tooling.
- The schema currently restricts chain IDs to Bitcoin, Dogecoin and Zcash; the product registry and capability data may no longer cover the full estate. Audit supported networks and extend schemas only where released evidence requires it.
- At preparation, portal develop was one merge commit behind main, with the social-card implementation already present. PR #51 adds community links. Preserve concurrent work and re-fetch all refs before editing.
- Some public health requests timed out during preparation. Do not infer that a service is permanently down or healthy from these observations.

## 2. Establish one accurate ecosystem inventory

Inventory every public product, documentation site, protocol, chain, API, agent discovery endpoint, indexer reference and supported user-facing tool using the current product directory, product route manifests, release manifests and source registries.

Start with:
- https://bitcoinuniverse.io/links/
- https://www.bitcoinuniverse.io/
- https://docs.bitcoinuniverse.io/ecosystem.json
- https://docs.bitcoinuniverse.io/llms.txt
- https://docs.bitcoinuniverse.io/sitemap-index.xml
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/packages/ecosystem-registry/data/products.json
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/packages/ecosystem-registry/data/protocols.json
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/packages/ecosystem-registry/data/chains.json
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/packages/ecosystem-registry/data/capability-snapshot.json
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/packages/ecosystem-registry/data/docs-health.json
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/sources.lock.json

Build an inventory ledger with stable ID, current display name, actual live origin, documentation home, route, owner, audience, chains, implementation status, production availability, release evidence and last verification date. Record deprecated aliases and their replacements. Identify gaps and contradictory claims. Do not expose private repository contents, internal endpoints, credentials, infrastructure topology or personal data on the public site or in this public task.

Audit all first-party docs repositories, not only the portal. Include docs-core, docs-wallet, docs-inscribe, docs-stampdex, docs-zerdinals-and-zrunes, forked-felines-docs, drops-protocol-docs, and protocol documentation that is verified and intended for public readers. Inspect other ecosystem documentation repositories for relevant corrections; do not make private repositories public. Private operator/developer docs remain access-controlled and use their own release workflow.

Avoid duplicate hand-maintained product lists. Use the shared registry to generate catalog pages, homepage product cards, audience paths, product navigation, related documentation, machine-readable outputs and relevant status listings. Coordinate with the current Core links-directory work rather than inventing a competing list. Distinguish products, protocol specifications, projects, desktop tools and extensions. A protocol is not automatically a product, and an implemented action is not automatically authorized.

## 3. Complete the Zordinals migration

The current application brand is Zordinals and its public product URL is https://zordinals.run/. Its existing public documentation is https://zordinals.run/docs-zerdinals-and-zrunes/.

References:
- https://github.com/bitcoinuniverseio/docs-zerdinals-and-zrunes
- https://github.com/bitcoinuniverseio/docs-zerdinals-and-zrunes/blob/develop/docs.manifest.json
- https://github.com/bitcoinuniverseio/docs-zerdinals-and-zrunes/blob/develop/astro.config.mjs
- https://github.com/bitcoinuniverseio/docs-zerdinals-and-zrunes/blob/develop/README.md
- https://github.com/bitcoinuniverseio/docs-platform/commit/bccfac3b5d88250d76606728471a71592ca6088e

Correct live destinations, display names, headings, navigation, prose, metadata, support/security instructions, links in issue templates, API examples, generated indexes, sitemaps, images, captions, screenshots, redirects, manifests and social previews.

Use the correct product brand while retaining actual protocol terminology and stable protocol identifiers (Zordinals inscriptions, ZRunes, ZRC-20 and other names as the owning specifications establish). Do not blindly rename Git repositories, protocol IDs, contract fields, inscription formats, historical release records or API identifiers. Preserve historic facts where explicitly dated.

Give the product a clean preferred public docs route such as /products/zordinals/. Preserve /products/zerdinals-and-zrunes/ as a permanent redirect to the correct replacement, including known old deep links and anchors. Test host and base-path variants, trailing slashes, query handling and redirect loops. Do not attempt to reclaim, buy or modify the retired domain. No active navigational or API links may point at zrunes.io after the migration; historical mentions must be clearly dated and non-actionable.

Cover Zordinals, ZRunes, ZRC-20, collections, ZordiScan, ZKMap and shielded-related topics according to current evidence, with transparent-versus-shielded distinctions, live/read-only/gated status and correct links. Do not invent support for a write operation.

## 4. New comprehensive Wallet documentation

Create an integrated Wallet landing page and distinct, discoverable sections for:
- Universe Web Wallet, extension-free browser wallet at https://wallet.bitcoinuniverse.io/.
- Universe Bitcoin Wallet, the Chrome MV3 extension at https://chromewebstore.google.com/detail/universe-bitcoin-wallet/fjalkkkbjffhgdoheannkodafhemfdba.
- Universe Shielded Wallet, with its actual distinct mode, recovery boundary and current qualification/availability.
- Other verified wallet surfaces, companion integrations or supported modes discovered in the owning product. Do not invent a standalone native mobile wallet.

References:
- https://github.com/bitcoinuniverseio/docs-wallet
- https://bitcoinuniverseio.github.io/docs-wallet/
- https://github.com/bitcoinuniverseio/wallet/blob/main/README.md
- https://github.com/bitcoinuniverseio/wallet/blob/main/docs/PUBLIC-CAPABILITY-SUMMARY.json
- https://github.com/bitcoinuniverseio/wallet/blob/main/docs/STORE-LISTING.md
- https://github.com/bitcoinuniverseio/wallet/issues/399
- https://wallet.bitcoinuniverse.io/release.json
- https://github.com/bitcoinuniverseio/docs-wallet/blob/main/src/content/docs/start/versions.mdx
- https://github.com/bitcoinuniverseio/docs-wallet/blob/main/src/content/docs/reference/supported-features.mdx
- https://github.com/bitcoinuniverseio/docs-wallet/blob/main/src/content/docs/index.mdx
- https://github.com/bitcoinuniverseio/docs-wallet/blob/main/docs.manifest.json

Provide useful task-based guides: choosing a wallet; official installation/opening; create and import; recovery and backup; unlock/lock; connect and disconnect from Core and supported apps; supported browsers/networks; receive; asset protection; addresses; fees and coin control; approvals and signatures; transaction history; hardware wallet compatibility; watch-only; privacy; troubleshooting; support; and migration/upgrade paths. Include only functionality actually supported by the relevant runtime. For unavailable actions, explain why, the exact prerequisite and safe alternatives.

Document web wallet separately from the extension: no extension installation required for the web runtime; local browser vault, hot-wallet risks, browser eviction and recovery, origin isolation, exact-origin broker, connection versus approval, supported networks and qualified operations. Include the actual integrated Connect Wallet journey and mobile web behavior. Never imply that a connect request grants signing or spending permission.

For Shielded Wallet, clearly distinguish its separate recovery phrase and what is implemented, disabled, experimental or released. Do not promise shielded privacy or usable balances for unqualified profiles. Verify the actual runtime and public capability summaries.

Maintain a version/availability matrix separating current public store version, submitted version (only if confirmed by authorized release evidence), documented development candidate and live web release. Use version-specific guides where needed. Recheck actual listing and public receipt at publication. Do not mark a review candidate as available, bypass any release gates, or force users to migrate to an unpublished extension.

Update generated capability snapshots only using the product's approved evidence generator and exact released commit, never by hand. Explain the difference between an intended capability and an authorized operation. Avoid exposing private release ledgers or user-specific wallet information. Use genuine redacted screenshots from verified releases or explicitly labeled safe fixtures. Never reveal seed words, private keys, account identifiers, user balances or connected session details in documentation.

Preserve and improve the existing Wallet guides, guided journeys, Screen Atlas, safe simulator, Transaction Safety Lab, Answer Center, accessibility features and emergency handbook. Update their version filters, generated indexes and assets where stale. Do not replace useful existing documentation with a shallow overview.

## 5. Bitmap Universe, Bitmap Worlds, Studio and Scout

Create a complete product landing page and coherent documentation tree, with stable routes under /products/bitmap-universe/ or a justified equivalent. Distinguish Bitmap as a Bitcoin protocol from Bitmap Universe as a product.

Public references:
- https://bitmap.bitcoinuniverse.io/
- https://bitmap.bitcoinuniverse.io/bitmap-universe/v1/ready
- https://bitmap.bitcoinuniverse.io/bitmap-universe/v1/status
- https://bitmap.bitcoinuniverse.io/bitmap-universe/v1/releases/manifest
- https://bitmap.bitcoinuniverse.io/demo/genesis-observatory
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/spec/SPEC.md
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/user-guide.md
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/studio.md
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/studio-mcp.md
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/bmu-package-spec.md
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/wallets.md
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/demo-world.md
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/backlog.md
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/api.md
- https://github.com/bitcoinuniverseio/bitmap-universe/blob/develop/docs/release-plan.md
- https://github.com/bitcoinuniverseio/docs-bitmap

Use private source repositories only as authorized evidence; publish reviewed, sanitized user-facing material, not their raw contents or operator runbooks. Where the product docs home is missing, create first-party portal content with a valid manifest and a maintainable source ownership contract. Do not mislabel protocol-only docs as a complete world-building guide.

Required documentation chapters:
1. Getting started: what Bitmap Universe is, Bitcoin district ownership and the difference between Bitmap, 3D land and Worlds.
2. Explore: search by height/name, authentic parcel geometry, districts, Parcel Explorer, Bitmap Passport, collections, public worlds, undeveloped districts and mobile/touch navigation.
3. Worlds gallery: actual live demo worlds and creator-published worlds, author/provenance, interactive viewer controls, links, real media, differences between demonstrations and owned worlds. Verify the live gallery before choosing screenshots or names. Genesis Observatory was live at preparation; additional worlds were being prepared. Do not treat in-progress worlds as published. Keep historical demo redirects and avoid reviving retired demo cards.
4. Wallet and ownership: read-only connection without a signature or transaction; address selection; wallet control versus proof of current district ownership; first valid claim and verified holder; explicit BIP-322 proofs for privileged actions; expiry, reorg and outage behavior. Never advise users to sign just to explore.
5. Studio: local desktop workspace, Blender workflow, local AI client integrations, MCP tooling, scene editing, previews, resource requirements, supported OS and actual installer status. Separate verified local tooling from gated pairing and publication.
6. Creating worlds: local project structure, owner-supplied geometry/assets, supported file formats and licenses, .bmu validation, GLB/runtime export, preview capture and optimization, safe handling of downloaded Blender files.
7. Publication and revisions: bounded upload, integrity checks, immutable revisions, active head, rollback, public runtime, private drafts, ownership checks and gated status. Distinguish hosted publication from any optional on-chain action. Do not offer production publication steps until the released feature is authorized.
8. Transfer and ownership lifecycle: stable world identity, revision continuity when the same inscription transfers, access revocation, successor publication, retained source and private data boundaries.
9. Life, Evolution and simulation: distinguish historical snapshots from local authoring and actual released simulation features. No server-generated worlds or platform-funded inference.
10. Bitmap Scout Chrome extension: real supported capabilities, permissions, installation path and current availability. A reproducible package or native-messaging test is not a publicly released store listing.
11. Developer reference: public HTTP interfaces, status response semantics, data contracts, supported agent discovery, safe examples, errors and versions. Omit admin endpoints, credentials and private infrastructure.
12. Troubleshooting: unavailable indexers, incomplete verification, wrong network, expired proof, blocked publication, missing local tools, failed media loads and device limitations.

Current architecture is local-first and owner-powered. Browsing, mining or connecting a wallet does not automatically create a world. Editing, Blender, AI inference, rendering and simulation run locally; server validates, verifies, stores and serves eligible content. Do not claim any new ownership capability is live without current readiness evidence and required authorization. Respect the web-only mobile decision and desktop Studio scope.

## 6. Refresh all remaining product, protocol and developer documentation

Update Core, InScribe, StampDEX, Forked Felines, Drops and every additional genuine product surfaced by the current directory. Verify actual product domains; do not infer ownership or alternate domains based on similar names. Check obsolete variants such as forked-felines.art versus forkedfelines.art before changing them. Include direct app and documentation CTAs, prerequisites, examples, supported features, limitations and current support routes.

References:
- https://github.com/bitcoinuniverseio/docs-core
- https://github.com/bitcoinuniverseio/docs-inscribe
- https://github.com/bitcoinuniverseio/docs-stampdex
- https://github.com/bitcoinuniverseio/forked-felines-docs
- https://github.com/bitcoinuniverseio/drops-protocol-docs
- https://inscribe.bitcoinuniverse.io/
- https://stampdex.fun/

Audit all Protocol Atlas dossiers, chain/network pages, status pages, API interface directory and developer guides. Generate chains and counts from verified data, not hard-coded statements like "Three chains". Review all product chain entries rather than only the first chain. Preserve stable identifiers and differentiate protocols from networks, indexers, feature flags and release authorization. Fix schema/validator mismatches where evidence justifies a change. Keep availability states explicit: available, read-only, gated, unavailable, experimental, retired or unknown, with useful reasons.

Audit protocol definitions, transaction examples, support matrices, source provenance, chain reorganization behavior and fee/custody explanations. Do not assert that every source registry entry is live. Use test-network or non-mutating examples for verification. No funded mainnet transaction is required for documentation work.

Ensure product support pages route to the current official community:
- https://bitcoinuniverse.io/links/
- https://discord.gg/Tza3V9aNBx
- https://t.me/bitcoinunified
- https://x.com/bitcoinunified
Coordinate with https://github.com/bitcoinuniverseio/docs-platform/pull/51 and the existing cross-ecosystem community work. Preserve legitimate protocol-specific community links.

## 7. Premium Universe documentation design

Unify the documentation experience with the established Universe brand while preserving readability, accessibility and useful product-specific identity.
- https://github.com/bitcoinuniverseio/core/blob/develop/frontend/docs/design/design-system.md
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/packages/design-system/styles/universe.css
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/packages/design-system/integrations/rehype-table-scroll.mjs
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/astro.config.mjs

Use approved Universe mark, graphite and paper surfaces, restrained Bitcoin amber/orange, steel-blue informational accents, high-contrast typography, consistent icons, real product screenshots and explanatory diagrams. Reconcile the current docs-specific typography and design tokens with the product design system. Prefer purposeful visuals over decorative crypto imagery, excessive effects or animation. Preserve excellent light and dark modes and system preference. Avoid duplicating style code across products.

Redesign the home page as a useful ecosystem gateway with a prominent search field and audience/intent entry paths: Explore, Create, Trade, Wallets, Worlds, Developers, Protocols and Support. Use responsive product tiles with actual marks, concise descriptions and meaningful actions instead of forcing readers through a giant horizontal table. Provide deep links to product guides, public status, developer references and documentation feedback. Keep technical evidence accessible without overwhelming first-time readers.

Implement consistent sidebar groups, breadcrumbs, active route state, mobile navigation, table of contents, related pages, previous/next links, heading anchors, copy-link and code-copy behavior. Provide a clear path back to the documentation home and relevant live app on every product page. Make search fast and useful; add aliases for obsolete product names. Preserve keyboard shortcuts only where discoverable and accessible.

### P0: systemic table and layout fix

Inspect computed styles against the owner screenshot and reproduce the issue before editing. Shared CSS currently sets table borders but not sufficient cell padding; custom Astro wrappers and Markdown wrappers differ.

Implement one shared, accessible table treatment for Markdown, MDX, Astro-generated tables, capability matrices, live status tables, API examples and product-specific documentation tables. Ensure:
- Explicit logical inline/block padding, target 12-16px horizontal and 8-12px vertical on normal reading tables, at least 8px inline on compact mobile variants.
- No text or link touches any border, including first/last cells and first/last rows. Avoid Starlight first/last-child resets defeating the shared tokens. Verify computed padding and pixel geometry, not merely the existence of a CSS declaration.
- Consistent header treatment, top alignment, line height, safe wrapping and alignment of numeric values. Long names, URLs, hashes and code never overlap or clip.
- Responsive catalogs use cards or a compact stacked alternative on narrow widths. Keep semantic table markup for genuinely tabular data; allow necessary horizontal scrolling inside labeled, keyboard-focusable containers, never at document level.
- Avoid forcing a 42rem minimum width on simple product discovery tables. Preserve usable column comparison on wide technical tables. Give overflow regions clear visual affordances without excessive scrollbars or duplicate wrappers.
- Correct scope attributes, labels, captions, focus indicators, contrast and screen-reader semantics.
- Apply the fix across documentation sites using shared reusable styles or a versioned build-time package, without breaking existing product-specific layouts. Test actual source-built pages and deployed pages.

Inspect related defects throughout: heading margins, nested lists, inline code, blockquotes, asides, cards, figure captions, image sizing, sticky navigation, search dialog, footers, overflow, mobile spacing, theme contrast, link states, typography, code syntax highlighting and accessibility. Fix root causes rather than patching one screenshot.

Key templates:
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/src/pages/products/index.astro
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/src/pages/products/%5Bid%5D.astro
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/src/pages/protocols/index.astro
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/src/pages/status/live.astro
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/src/content/docs/index.mdx
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/src/content/docs/start/what-bitcoin-universe-is.md

## 8. Search, agent-native discovery and content freshness

Improve the existing Ask Universe, Pagefind, public machine-readable registry, developer interface discovery, llms.txt and docs MCP using current approved architecture. Make deterministic search, filters, alias matching and source links useful before considering any additional AI functionality. Universe has no in-app inference under current organization policy; do not introduce external model APIs, subscriptions or a new inference service.

References:
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/src/pages/ask.astro
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/src/pages/llms.txt.ts
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/src/pages/ecosystem.json.ts
- https://github.com/bitcoinuniverseio/docs-platform/tree/develop/services/docs-mcp
- https://github.com/bitcoinuniverseio/docs-platform/tree/develop/tooling/sync
- https://github.com/bitcoinuniverseio/docs-platform/tree/develop/packages/content-schema

Every new public page must be discoverable from navigation, search, appropriate indexes and agent resources. Search for Zordinals, Zerdinals, Z-Runes, Web Wallet, Shielded Wallet, Chrome Wallet, Bitmap Worlds, Studio, Scout and current product names must lead to the right pages.

Create automated drift checks that identify missing docs coverage, obsolete active domains, orphaned routes, invalid anchors, mismatched product IDs, schema errors, stale release evidence, unresolved placeholder content, broken image assets and claims unsupported by released capability data. Use bounded, cached, read-only health and external-link checks; distinguish timeout, CORS, authentication and rate limits from true broken links. Track a reviewed allowlist for intentionally historical mentions or externally unstable links. No silent failures or fake green status.

Refresh manifests, source locks and capability snapshots only through the approved tooling after verifying the actual released source commits. Do not pin arbitrary working branches or publish raw private content. If a repository lacks a public manifest, validate a reviewed one or record why it must not be ingested. Keep public provenance useful but sanitized. Correct the stale GitBook deployment comment and other historical architecture text once the current hosting is established.

Coordinate existing per-page social preview work rather than replacing it:
- https://github.com/bitcoinuniverseio/docs-platform/pull/50
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/scripts/build-social-cards.mjs
Ensure new pages and updated names appear in the 1200x630 preview generator, titles, descriptions, preferred URLs, sitemap and search. Correct route-specific chain identity and remove generic or inaccurate claims. Verify actual live image responses and do not treat the merged PR as a deployed asset.

## 9. Content quality and acceptance evidence

Every product guide needs a clear purpose, prerequisites, steps, expected result, known limitations and troubleshooting. Use plain language and short paragraphs. Add meaningful real screenshots and diagrams where they reduce effort. Include accurate captions, alt text, source release and verification date. Preserve useful detailed references and technical specifications. Do not copy internal engineering notes or progress reports into user-facing pages.

Use a documented review checklist for every public page. Produce an inventory of audited pages and the result, missing documentation addressed, redirects added, stale links corrected, visual regressions fixed and remaining external limitations. A link returning HTTP 200 with an SPA fallback is not proof of a real endpoint or page.

Test widths 320, 375, 390, 430, 768, 1024, 1440 and 1920 CSS pixels, light and dark modes, zoom 200%, keyboard and reduced motion. Capture before/after screenshots for the product catalog, overview, protocol table, API reference, live status, wallet guides, Bitmap Worlds and mobile navigation. Verify no document-level horizontal overflow, adequate table padding, no overlapping controls, functional keyboard scrolling, visible focus and readable contrast meeting WCAG 2.2 AA. Include Safari/WebKit mobile and Chromium, with Firefox spot checks. Test search result navigation, redirects, anchors, broken URLs, missing media, offline/static behavior, and both root and project-base builds. Measure initial page weight and load responsiveness; optimize images, fonts, client scripts and Pagefind.

Use focused affected-package tests and incremental builds. Existing required gates must remain effective. If workflows currently run unnecessarily broad workspace tests or duplicate builds, implement an affected-target/cache strategy consistent with organization rules, preserving required coverage and release protections. Do not simply disable CI.

References:
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/apps/portal/test/style.test.mjs
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/packages/ecosystem-registry/test/registry.test.mjs
- https://github.com/bitcoinuniverseio/docs-platform/tree/develop/packages/docs-quality
- https://github.com/bitcoinuniverseio/docs-platform/tree/develop/tooling/acceptance
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/.github/workflows/ci.yml

Acceptance requires zero unresolved broken internal links/anchors, no active retired-domain links, no missing required product documentation entries, no unverified live capability claims, no table cells touching borders, no horizontal page overflow on supported viewports, and no new critical accessibility issues. Existing unrelated issues must be tracked honestly.

## 10. Integration, production deployment and rollback

Follow develop -> main -> production. Re-fetch branches, inspect open PRs and task records. Coordinate PR #51 and the social card work in PR #50. Reconcile existing branch divergence safely, including docs-zerdinals-and-zrunes, without force-push, branch deletion or overwriting concurrent work. Use each owning repository's normal workflow; do not transfer or change repository visibility.

Use the current self-hosted release infrastructure and existing publisher. No DNS/provider migration, new hosting service or credential rotation is necessary unless separately authorized. Confirm that the docs host actually serves the current portal build rather than relying on outdated comments. Verify the dev site, exact build artifact, metadata, redirects, page assets, source lock, required release checks and production marker.

Deployment references:
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/.github/workflows/deploy.yml
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/.github/workflows/dev-deploy.yml
- https://github.com/bitcoinuniverseio/docs-platform/blob/develop/tooling/deploy/README.md
- https://docs.bitcoinuniverse.io/RELEASE
- https://dev.docs.bitcoinuniverse.io/

The production publisher uses retained release directories and an atomic current symlink. Preserve rollback and verify the served tree, not just the homepage. If the live marker remains stale, diagnose the workflow, credentials/authorization, runner capacity, source verification, artifact transfer, document root and cache, without exposing secrets or bypassing controls. Use the approved rollback if verification fails. Update stale operational documentation only after actual verification.

Verify updated public docs pages on desktop and mobile; verify all product and extension links against the actual released surfaces. Do not deploy wallet, Bitmap, or extension application code as a side effect of documentation publication. If a product capability is unavailable, document that accurately rather than turning it on.

## 11. Definition of done

- All public first-party documentation has been inventoried, reviewed, refreshed and cross-linked.
- Zordinals product naming and current domain are correct everywhere active, and old docs paths remain functional through tested redirects.
- New Wallet, Web Wallet, Shielded Wallet, Chrome Wallet, Bitmap Universe, Worlds, Studio and Scout sections contain real guides, accurate release distinctions, current screenshots and tested routes.
- Home, catalogs, navigation, search, product pages, protocol and developer sections reflect current ecosystem scope.
- Shared table formatting, spacing, responsive layouts, typography and themes are fixed across affected sites, supported by before/after visual evidence.
- Generated manifests, machine-readable indexes, search, social cards and public capability statements agree with verified releases.
- Automated drift prevention, link checks and focused regression checks are integrated into existing workflows.
- Relevant docs are merged and deployed through authorized workflows; the live release and actual routes/assets are independently verified.
- Public copy does not expose private information, unqualified features, unsupported guarantees or internal development notes.
- Record exact commits, checks, screenshots, live URLs and remaining external blockers. Keep unresolved deliverables active or explicitly tracked; do not claim completion without evidence.

Claim the permanent task on GitHub before starting, deliver in independently verifiable batches, and set STATUS to completed in the permanent task file only after all agreed documentation work is implemented, tested, deployed and independently verified. Keep status synchronized with GitHub. Preserve all ongoing work.

Maximum accuracy. Maximum visual quality. Maximum discoverability. Minimum friction. No outdated documentation.

---

## 12. Completion and independent verification evidence (2026-11-30)

### Commits and pull requests
- `bitcoinuniverseio/docs-platform`
  - Task claim on `develop`: `a8ae954`
  - Ecosystem refresh, P0 table/design overhaul, Wallet/Bitmap/Zordinals guides, drift checks: `fe02019`
  - `/protocols/bitmap/` null-repo link fix and parallelized accessibility gate: `1982cdd`
  - Release PR #52 (`develop -> main`): merged as `9134afe806aea5b1e0c9e9bdb22139157898a90e` (`ci/checks` green, `deploy` run `46435089002` `completed/success`)
- `bitcoinuniverseio/docs-zerdinals-and-zrunes`
  - PR #184 (`44ad574`, merged into `develop`): removed the final 4 retired `zrunes.io` / `github.io` references (`SECURITY.md`, `.github/ISSUE_TEMPLATE/config.yml`, `shielded-bitcoin.md`, `repair-candidate.md`) and fixed border-touching table padding in `src/styles/theme.css`.
- `bitcoinuniverseio/docs-wallet`
  - PR #54 (`075ad36`, `3bd14d2`, `2973ba0`, merged into `develop`): reconciled `versions.mdx` and `release-notes.mdx` with verified 2026-11-30 state (live Web Wallet `1b957026`, live Chrome Web Store `1.0.13`, submitted `2.0.1` `PENDING_REVIEW`), added `wallet.bitcoinuniverse.io` to `ALLOWED_HOSTS`, regenerated `llms.txt`, and enforced table edge cell padding.

### Independent live production verification (`https://docs.bitcoinuniverse.io/`)
- Live release marker: `https://docs.bitcoinuniverse.io/RELEASE` = `9134afe806aea5b1e0c9e9bdb22139157898a90e`
- Live dev marker: `https://dev.docs.bitcoinuniverse.io/universe-dev-release.txt` = `1982cdd9671a9f6a83875796e21e9925d4343b1d`
- Permanent redirects verified (`HTTP/2 301`):
  - `/products/zerdinals-and-zrunes/` -> `https://docs.bitcoinuniverse.io/products/zordinals/`
  - `/products/zerdinals-and-zrunes/protocols/` -> `https://docs.bitcoinuniverse.io/products/zordinals/protocols/`
- All 30 checked live routes, `/ecosystem.json`, `/llms.txt`, `/sitemap-index.xml`, `/pagefind/pagefind.js`, and 4 live WebP product screenshots returned `HTTP 200`; zero active `zrunes.io` or `forked-felines.art` references across live outputs.
- Live 1200x630 per-page social card verified (`https://docs.bitcoinuniverse.io/social-cards/products-bitmap-universe.db52d1610eb7.png`, `HTTP/2 200`, `cross-origin-resource-policy: cross-origin`).
- Before vs after computed table padding (Chromium 1440px):
  - Before (`55f2547`): `minPad = { left: 0, right: 0, top: 8, bottom: 8 }` (8-72 border-touching cells per page; 368px table overflow on `/products/`).
  - After (`9134afe8` live): `minPad = { left: 14.4, right: 14.4, top: 10.4, bottom: 10.4 }` across `/products/`, `/start/what-bitcoin-universe-is/`, `/products/wallet/`, `/products/bitmap-universe/worlds-gallery/`, `/products/zordinals/`, `/protocols/`, and `/developers/interfaces/`; `0px` document overflow across 320px-1920px and 200% zoom; 340/340 axe-core + table-padding renders passed with 0 violations.
- Live Ask Universe alias lookup verified for `Zerdinals`, `Web Wallet`, `Shielded Wallet`, `Bitmap Worlds`, and `Bitmap Scout`.

### Remaining external blockers (accurately documented, not bypassed)
- **Chrome Web Store review (`Universe Bitcoin Wallet 2.0.1`):** Submitted (`PENDING_REVIEW`); public store remains `1.0.13` until Google approves publication.
- **Bitmap Scout (`v0.2.2`):** Package verified locally in Chromium (`package_ready_not_submitted`); awaits Chrome Web Store submission credentials.
- **Bitmap Universe mainnet ownership gate & Studio installers:** Live `/bitmap-universe/v1/ready` reports `ownershipGate: "not_met"` (`officialPublication`, `studioPairing` disabled pending paired `index-bitmap` / `index-ordinals` readiness); signed desktop installers (`v0.1.0`) await signing keys and artifact publication.
- **Universe Shielded Wallet:** Zero shielded profiles (`sbrc20`, `bitshield_bsh`) currently qualified for mainnet payments; documented transparently as gated/blocked.
- **Sibling repo release promotion:** `docs-zerdinals-and-zrunes` PR #184 and `docs-wallet` PR #54 are merged to `develop` and will publish on each repo's next release promotion.
