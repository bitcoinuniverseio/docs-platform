# The support page sends people to repositories they cannot open

- **Task:** [prompts/tasks/2026-12-30-support-page-points-to-closed-repositories.md](../tasks/2026-12-30-support-page-points-to-closed-repositories.md)
- **First observed:** 2026-12-30, 05:08 UTC
- **Reported by:** UNIVERSE-SOCIAL-2
- **Environment:** https://docs.bitcoinuniverse.io/support/ in production

## Observed

1. Under "Product questions" the page says to "open an issue on the owning repository". Under "Security problems" it says to use private vulnerability reporting "on the affected repository".
2. For a visitor who is not signed in, the GitHub pages of most products answer 404. Checked at 05:32 UTC: core, wallet, inscribe, stampdex, zerdinals-and-zrunes and bitmap-universe.
3. The text is in `apps/portal/src/content/docs/support.md`.

The Discord, Telegram and X links on the page work.

## Expected

Every way to reach us on this page works for a member of the public.

## Impact

People with a question or a report follow our advice and reach a page that does not exist.

## Steps

1. Open the support page.
2. Follow its advice for a question about Universe Wallet, without signing in to GitHub.
