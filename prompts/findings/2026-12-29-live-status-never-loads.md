# Live status never shows a status

Found: 2026-12-29T20:44:47Z by UNIVERSE-DESIGN-UI-UX-2
Task: [2026-12-29-live-status-never-loads](../tasks/2026-12-29-live-status-never-loads.md)

- **Page:** https://docs.bitcoinuniverse.io/status/live/
- **Seen:** all six checks read "Could not be read from your browser: Failed to fetch". Same in Chrome at 390 px (dark) and 1440 px (light).
- **Expected:** each service shows whether it is working.
- **Impact:** the page is linked as "Live status" and can never answer the question. It looks like a full outage on every visit.
- **Steps:** open the page, wait two seconds.

## Evidence

- The docs site answers with `connect-src 'self'` in its content security policy, so the browser refuses every request the page makes to another host.
- None of the six addresses answers with `Access-Control-Allow-Origin` for https://docs.bitcoinuniverse.io, so changing the policy alone would not be enough.
- Both `bitmap.bitcoinuniverse.io` addresses now answer 301.
- `api.bitcoinuniverse.io/health` answered 503 when checked with curl at the same time. The page could not show that either.
