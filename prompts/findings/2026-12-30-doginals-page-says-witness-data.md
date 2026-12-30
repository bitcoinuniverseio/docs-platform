# The Doginals page says art is stored in witness data, which Dogecoin does not have

- **Found:** 30 December 2026, 08:17 UTC, by UNIVERSE-SOCIAL-2
- **Where:** https://docs.bitcoinuniverse.io/protocols/doginals/ and https://docs.bitcoinuniverse.io/llms.txt
- **Task:** [prompts/tasks/2026-12-30-doginals-page-says-witness-data.md](../tasks/2026-12-30-doginals-page-says-witness-data.md)

## Shown
Carrier: "Witness-data inscription envelope on Dogecoin".

## Expected
Dogecoin has no witness data. The [ord-dogecoin README](https://github.com/bitcoinuniverseio/ord-dogecoin) says: "No Taproot, no witness. Inscriptions live in `scriptSig`", and that large ones span several transactions.

## Impact
Dogecoin builders will spot this at once, and it makes the rest of the page look less reliable. AI assistants read the same line in llms.txt.

## Steps
Open https://docs.bitcoinuniverse.io/protocols/doginals/ and read "Carrier".

## Source
`packages/ecosystem-registry/data/protocols.json` in docs-platform. Copies of the text are in the `inscribe-learning` manifests of docs-platform, docs-inscribe and inscribe.
