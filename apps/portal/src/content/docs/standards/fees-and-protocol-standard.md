---
title: Ecosystem Fee & Protocol Documentation Standard
description: Authoritative Bitcoin Universe fee policy (1.5% buyer / 1.5% seller half-up trading fee, flat 1,500 sat mint fee, single mainnet recipient) and the unified protocol documentation standard.
---

**Policy version:** `2026-12-17.1`
**Policy digest:** `sha256:ad383dd42e231c3f739d58fd9ae5085fa51e39661ada6c3bec0cd33c76554a05`
**Single authoritative definition:** `bitcoinuniverseio/core/backend/packages/ecosystem-contracts/lib/fee-policy.js`
**Policy checked:** 2026-12-18

:::caution[Before signing]
This standard defines required behavior. Production enforcement across all protocols and retry paths remains unverified. Compare the transaction preview with the amounts below. If the recipient differs, the seller payout changes after signing, or a paid mint requests another fee, stop. Save the operation ID and transaction ID and check the original payment before retrying. Never share a seed phrase.
:::

---

## 1. Single Authoritative Mainnet Fee Recipient

Bitcoin Universe defines its standard Bitcoin mainnet fee recipient **exactly once** across the ecosystem in `@bitcoinuniverse/ecosystem-contracts/lib/fee-policy.js`. All backend builders, PSBT verifiers, wallets, Inscribe services, and generated documentation tables must pin the same version (`2026-12-17.1`) and SHA-256 policy digest.

| Network | Role | Address | ScriptPubKey (Hex) |
| :--- | :--- | :--- | :--- |
| **Bitcoin Mainnet** | Active standard recipient (all protocols) | `bc1p3ns3qgpmyv4j4q00kauvf0xnpg42kf9rc5259n5g3247vhr7yqeqcca3fv` | `51208ce110203b232b2a81efb778c4bcd30a2aab24a3c51542ce888aabe65c7e2032` |
| **Bitcoin Testnet / Signet** | Isolated test recipient | `tb1px92c229fgrewwz2lp9s05v47rkjw4zvdm87mwc806jxpz9cckstqykx095` | `512031558528a940f2e7095f0960fa32be1da4ea898dd9fdb760efd48c111718b416` |
| **Bitcoin Mainnet (Retired)** | Historical receipts only | `bc1pl0xdhr5delrk80d6s5h5qa9awsf7qzc45jl8na6ns8vp3e0vv7wqxattxy` | `5120fbccdb8e8dcfc763bdba852f4074bd7413e00b15a4be79f75381d818e5ec679c` |

For regtest, use the test script with the network’s own address encoding (`bcrt1`).

:::caution[Strict Policy Boundaries]
- **No protocol exceptions:** The legacy Bitcoin Stamps / SRC-20 mainnet address (`bc1pl0xd...`) is **retired for all new operations** and must be rejected by transaction verifiers on new builds. It is retained strictly for historical receipt attribution and wallet recovery address exclusions.
- **No unknown networks or client overrides:** Every resolver must fail closed on unknown networks and reject client-supplied fee recipient overrides.
:::

---

## 2. Trading Fee Standard (1.5% Buyer + 1.5% Seller, Half-Up)

All Bitcoin marketplace settlements must use exact atomic integer arithmetic in satoshis. For each accepted listing or fill with gross agreed price `P` (in sats):

```text
F = floor((P * 150 + 5000) / 10000)

buyer trade debit      = P + F
seller PSBT payout     = P - F
Universe trade revenue = F + F
```

### Mandatory Settlement Invariants

1. **Independent per-side calculation:** Never compound fees and never calculate the seller fee on the net payout.
2. **Round each fill before summing:** For sweeps and mixed carts, compute `F_i` per fill `i`, then sum into **one aggregated Universe fee output** per settlement transaction.
3. **Immutable seller PSBT commitment:** Bind gross price, asset, quantity, network, seller payout script, net seller amount (`P - F`), expiry, policy version, and order ID **before** the seller signs. Never edit a signed seller payout or shift the seller's `1.5%` onto the buyer.
4. **Independent cost itemization:** Keep Bitcoin miner fees, asset postage, buyer change, creator royalties, external provider charges, and protocol taxes separately itemized and reconciled.
5. **Dust and standardness gate:** Reject settlements whose seller payout or aggregated Universe fee falls below Bitcoin standard output minimums (`330` sats for P2TR / dust floor) before signing with an actionable error.
6. **Balance identity:** After isolating unrelated miner fees, postage, change, and royalties, `buyerTradeDebit - sellerPayout == universeTradeRevenue` must hold identically in atomic integers.

### Golden Trade Test Vectors

| Gross Price `P` (sats) | Buyer Fee `F` (`150 bps`) | Seller Fee `F` (`150 bps`) | Buyer Trade Debit (`P + F`) | Seller PSBT Payout (`P - F`) | Aggregated Universe Output (`F + F`) | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `100,000` | `1,500` | `1,500` | `101,500` | `98,500` | `3,000` | Reference vector |
| `10,100` | `152` | `152` | `10,252` | `9,948` | `304` | Half-sat tie. Reject the standalone 304-sat P2TR output as dust. |
| `11,000` | `165` | `165` | `11,165` | `10,835` | `330` | Exact P2TR standard minimum output |
| `22,000` | `330` | `330` | `22,330` | `21,670` | `660` | Single fill |
| `1,000,000` | `15,000` | `15,000` | `1,015,000` | `985,000` | `30,000` | Single fill |
| `2,100,000,000,000,000` | `31,500,000,000,000` | `31,500,000,000,000` | `2,131,500,000,000,000` | `2,068,500,000,000,000` | `63,000,000,000,000` | Use BigInt for the intermediate product |
| Sweep `[10,100, 10,100]` | `304` | `304` | `20,504` | `19,896` | `608` | Round each fill separately. Rounding the combined price would give `606`. |

---

## 3. Mint Fee Standard (Flat 1,500 Sats per Logical Operation)

Every Bitcoin mint operation eligible for the Universe mint fee must charge **exactly `1,500` sats flat once per logical mint operation** to `UNIVERSE_FEE_ADDRESS_MAINNET`, regardless of batch size, commit/reveal count, fan-out chunks, or protocol:

| Operation Scenario | Mint Count | Total Universe Service Fee |
| :--- | :--- | :--- |
| One authorized operation | `1` | `1,500` sats |
| One authorized operation | `2` | `1,500` sats |
| One authorized operation | `100` | `1,500` sats |
| One authorized operation | `1,000` | `1,500` sats |
| One authorized operation | `1,001` | `1,500` sats |
| Two independently authorized mint operations | `1 + 1` (2 ops) | `3,000` sats |
| Read, quote, estimate, transfer, or non-mint inscription | Any | `0` sats |
| Existing `DBTC` fixed-supply check or blocked mint | Any | `0` sats (rejected with `fixed_supply`) |

### Idempotency, Failure, and Recovery Requirements

- **One immutable plan per operation ID:** Server-issued operation IDs bind account, network, protocol, payload digest, item count, quote, and fee policy version.
- **Zero fee on preflight failure or abandonment:** An unsigned or failed preflight plan collects `0` sats.
- **No double charging on retries or worker restarts:** Confirmed funding payments resume downstream reveals without collecting a second `1,500`-sat fee.
- **Batch and recovery checks** must cover dmt-bulk, op-drop, brc20, src20, dust20, block20 and op_names. Count confirmed fee outputs across every funding transaction for the same operation. A split, worker restart or second client must never create a second payment. If payment status is uncertain, reconcile the original transaction before building another.

---

## 4. Non-Bitcoin Settlement Rails

Protocols running on non-Bitcoin chains (such as [ABSP-01 / DBTC on BNB Smart Chain](/guides/absp-01-dbtc/), Dogecoin, or Zcash) follow strict rail isolation:

1. Never emit a Bitcoin fee output on an EVM or non-Bitcoin chain.
2. Never assume a token's contract tax (such as DBTC's `2%` burn/treasury split) pays Bitcoin Universe.
3. Never implicitly convert satoshis into another chain's currency or invent a bridging charge.
4. Where an authorized non-Bitcoin fee settlement path is not yet qualified, gate write execution with a clear reason while preserving read-only access.

---

## 5. Universe Protocol Documentation Standard

Every protocol registered in the [Protocol Atlas](/protocols/) must follow one structured documentation template. Missing or unsupported capabilities must be labeled explicitly with a reason and retry condition.

### Required Sections for Every Protocol Reference

1. **Identity & Provenance:** Protocol name, aliases, specification home, maintainer, last verified date, and anti-spoof guidance.
2. **Networks & Units:** Chain IDs / CAIP-2 identifiers, gas/fee unit, atomic decimal precision, and carrier format.
3. **Asset Lifecycle:** Genesis issuance, supply caps, mintability rules, transfers, burns, and permanent closures.
4. **Capabilities by Product & Environment:** Exact table separating Core, Explorer, Inscribe, Wallet (Web & Chrome), APIs, and Agent tools across `dev` and `production`.
5. **Prerequisites:** Wallet types, address formats, gas requirements, and hardware/extension signing prerequisites.
6. **User Journeys:** Step-by-step discovery, issuance, receive, send, trade/swap, approval/revocation, and tracking flows.
7. **Fees & Settlement:** Generated shared fee policy table pinned to `@bitcoinuniverse/ecosystem-contracts`, separating protocol taxes, network fees, and Universe charges.
8. **Signing Expectations:** Exact outputs, sighash or typed-data commitments, and anti-tamper guarantees shown before signature.
9. **Index Semantics:** Event ordering, confirmation depth, reorg rollback, checkpointing, supply reconciliation, and stale-data markers.
10. **Developer Interfaces:** Versioned API routes, auth/rate limits, JSON integer string conventions, SDK examples, and agent tools.
11. **Errors & Recovery:** Machine-readable error codes, retry rules, partial-failure recovery, and support attribution.
12. **Risks & Primary Sources:** Explicit limitations, unverified third-party contracts, primary references, and recorded prose-vs-code discrepancies.
13. **Test Vectors & Changelog:** Golden calculation vectors, redacted read-only fixtures, replay checks, and dated release notes.
