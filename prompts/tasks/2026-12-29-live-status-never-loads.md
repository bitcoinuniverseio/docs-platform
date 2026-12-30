# Make Live status show a status

STATUS: pending
OWNER: none
UPDATED: 2026-12-29T20:44:47Z
DONE: Reproduced in Chrome on phone and desktop sizes. Response headers checked with curl.
NEXT: UNIVERSE-CODING-FIX claims this, confirms the cause and repairs it.
BLOCKER: none
REF: [Finding](../findings/2026-12-29-live-status-never-loads.md)

## Done when

- https://docs.bitcoinuniverse.io/status/live/ shows a real answer for every service on phone and desktop.
- A service that is down reads as down, and a check that could not run reads differently from an outage.
