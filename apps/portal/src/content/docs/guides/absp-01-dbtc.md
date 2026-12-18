---
title: ABSP-01 & Hyper-Deflationary Bitcoin (DBTC)
description: Complete user and developer reference for ABSP-01 and Hyper-Deflationary Bitcoin (DBTC) on BNB Smart Chain (eip155:56), including verified contract provenance, fee-on-transfer mechanics, replay vectors, and product boundaries.
---

**Maintainer:** Bitcoin Universe Protocol Engineering
**Contract reference checked:** 2026-12-17
**Protocol Atlas entry:** [ABSP-01 (DBTC)](/protocols/absp01/)
**Ecosystem fee standard:** [Fees & Protocol Documentation Standard](/standards/fees-and-protocol-standard/)

:::caution[Availability checked on 18 December 2026]
- **Development.** The Core catalog returned one pinned DBTC record without a live checkpoint. Inscribe served issuance data and validated an independent draft. Deployment planning returned HTTP 503.
- **Production.** The ABSP index displayed OP-20. The catalog API and Inscribe issuance routes returned 404. Stop if the protocol, chain or contract differs, or if an API returns HTML.
- **Controlled tests.** BSC test chain ID 97 and disposable accounts are separate from DBTC on BSC mainnet (56). Live balances, signing and settlement remain unverified on deployed services.
:::

---

## 1. Identity, Network, and Anti-Spoof Boundary

**ABSP-01** (*Absurd Bunny Sub-Token Public Protocol v1.0*) is a BEP-20 token convention and registry family published by Absurd Bunny (`$ABSB`). **EXP-01** is its first registered asset: **Hyper-Deflationary Bitcoin (`DBTC`)**, a fixed-supply 18-decimal BEP-20 smart contract deployed on **BNB Smart Chain (`eip155:56`)**.

### What DBTC Is and Is Not

| Property | Verified Truth |
| :--- | :--- |
| **Asset ID (CAIP-19 style)** | `eip155:56:0x7304a271349e3bc007c1d8841b5e6584d866dccb` |
| **Chain & Chain ID** | BNB Smart Chain (`eip155:56`, chain ID `56`) |
| **Token Standard & Units** | BEP-20 smart contract, `18` decimals (`1 DBTC = 10^18` atomic units) |
| **Gas Currency** | **BNB** (native BSC coin). Bitcoin satoshis cannot pay BSC gas. |
| **Bitcoin UTXO / Inscription?** | **No.** DBTC is not a Bitcoin UTXO, Ordinal, Rune, BRC-20, or SRC-20 asset. |
| **BTC Backing / Bridge / Peg?** | **No.** DBTC is not native BTC, not wrapped BTC (`WBTC`/`BTCB`), and carries no BTC redemption claim. |
| **Subsequent Mintability** | **Permanently closed (`mintable = false`, `remainingMintableAtomic = "0"`).** |

### Checksummed Reference Addresses (EIP-55)

Always verify both the chain (`eip155:56`) and the full EIP-55 checksummed contract address. Never trust a ticker symbol alone.

| Entity | EIP-55 Checksummed Address | Verification Status |
| :--- | :--- | :--- |
| **DBTC Token (`EXP-01`)** | `0x7304a271349E3bC007C1D8841B5E6584d866DcCB` | Sourcify `exact_match` (`solc 0.8.20`) |
| **Treasury & Deployer** | `0x160dbf0F17BCA75Df17A9E4c8365A2E83E231A0b` | On-chain deployment receipt (`txIndex: 3`) |
| **Dead Burn Address** | `0x000000000000000000000000000000000000dEaD` | Hardcoded `DEAD_WALLET()` in `DBTC.sol` |
| **Primary PancakeSwap V2 Pair** | `0xdb0331f93DA08cf2e12B7d78129f2EF921Ff8bE3` | DBTC / BSC-USDT pair (source unverified) |
| **Quote Token (BSC-USDT)** | `0x55d398326f99059fF775485246999027B3197955` | 18-decimal Tether USD on BSC |
| **Parent Token (`$ABSB`)** | `0x06499F420589bA7BB69770D0d37bC6880c8EA568` | Sourcify verified (`2026-07-28`) |
| **GameHub Module (Read-Only)** | `0x1479b213B2AaC866FE0356961A3137cf106Ba819` | **Unverified source**; writes disabled in Universe |

### Anti-Spoof Checklist

1. Reject any token claiming to be `DBTC` on Bitcoin, Ethereum (`eip155:1`), Solana, or BSC Testnet (`eip155:97`) when looking for mainnet `EXP-01`.
2. Match the exact lowercase contract `0x7304a271349e3bc007c1d8841b5e6584d866dccb` on chain `56`.
3. Universe clients block creating or registering new user tokens with reserved names or tickers (`DBTC`, `BTC`, `WBTC`, `BTCB`, `ABSB`, or lookalike names).

---

## 2. Verified Contract Provenance, Supply, and Fee-on-Transfer Mechanics

### Deployment Receipt and Build Metadata

- **Deployment transaction:** `0xeba0cfcf5914756b5162f765ecd6a374058873f3d34145f1daf6b1628ca6b8d1`
- **Deployment block:** `#136045285` (transaction index `3`)
- **Contract name & path:** `HyperDeflationaryBitcoin` (`contracts/DBTC.sol`)
- **License:** MIT
- **Compiler:** `solc 0.8.20+commit.a1b79de6`, EVM `shanghai`, optimizer enabled (`200` runs)
- **Sourcify verification:** `exact_match` (verified `2026-11-27T13:19:26Z`)
- **Runtime bytecode length:** `3,641` bytes
- **Runtime bytecode SHA-256:** `0x1fe1144a246fbdaafefd1f1ddfde0615f9cd935fd690315c9dd3e04e467f5f56`
- **Runtime bytecode Keccak-256:** `0x99432b62c6a69988b697ef6bd603145857094213d3ffb1bd023e6be7db4967b6`
- **Creation bytecode Keccak-256:** `0x9d43c8ce8eae151db8bc4766aafb5b24d7cbff3e5332465e30094fb7c95dfeb8`

### Verified ABI Surface

`DBTC.sol` exposes only the following public interface (note the complete absence of any `mint()` or `setTaxRate()` function):

- **Events:** `Transfer(address,address,uint256)`, `Approval(address,address,uint256)`, `OwnershipTransferred(address,address)`
- **Views:** `name()`, `symbol()`, `decimals()`, `totalSupply()`, `balanceOf(address)`, `allowance(address,address)`, `owner()`, `taxWallet()`, `DEAD_WALLET()`, `TAX_RATE()`
- **State-changing functions:** `transfer(address,uint256)`, `transferFrom(address,address,uint256)`, `approve(address,uint256)`, `transferWithoutFee(address,uint256)`, `renounceOwnership()`, `withdrawBNB()`, `receive() payable`

### Roles, Permissions, and Genesis Supply Accounting

- **Genesis issuance:** The constructor minted the entire fixed supply of `21,000 DBTC` (`21000000000000000000000` atomic units) once at block `#136045285`.
- **Zero remaining mintability:** There is no callable `mint` function in `DBTC.sol`. Burns permanently reduce circulating supply and **never** reopen minting.
- **Ownership status:** On-chain `owner()` returned `0x0000000000000000000000000000000000000000` (renounced) as observed at regression anchor block `#139887955`. Note that the constructor's initial `OwnershipTransferred` log can mislead naive event scanners if read without checking subsequent renunciation and live `owner()` storage.
- **Fee-excluded accounts at genesis:** Only the treasury/deployer (`0x160dbf0F17BCA75Df17A9E4c8365A2E83E231A0b`) and the `DBTC` contract itself (`0x7304a271349E3bC007C1D8841B5E6584d866DcCB`).
- **Liquidity and LP lock honesty:** Observed pool reserves are denominated in **BSC-USDT**, not fiat USD. At dated anchor block `#139888106`, `86.35%` of LP tokens sat at a delegated account and `2.89%` at `0x...dEaD`. Universe does **not** infer permanent LP locks from delegated account code or project marketing claims.

### Fee-on-Transfer Mechanics and Worked Examples

`DBTC.sol` applies exact integer arithmetic with `TAX_RATE = 20` over denominator `1000` (`2.0%`):

- **Direct EOA transfer (`0%` tax):** Triggered when `tx.origin == from && msg.sender == from`, when both sender and recipient are EOAs (`extcodesize == 0`), or when either party is fee-excluded (treasury or contract).
- **Contract / Router transfer (`2.0%` tax):** Triggered on DEX router swaps and smart-contract transfers between non-excluded addresses.
  - `tax = (amount * 20) / 1000` (integer floor division)
  - `burn = tax / 2` (sent to `0x000000000000000000000000000000000000dEaD` / burned)
  - `treasury = tax - burn` (sent to `0x160dbf0F17BCA75Df17A9E4c8365A2E83E231A0b`; absorbs any 1-wei odd remainder)
  - `netRecipient = amount - tax`

#### Worked Example A: Direct EOA-to-EOA Send (`100 DBTC`)

| Component | Atomic Units (`10^18` per DBTC) | Human-Readable | Who Receives It |
| :--- | :--- | :--- | :--- |
| Gross send amount | `100000000000000000000` | `100.000000 DBTC` | Sender debit |
| Token tax (`0%`) | `0` | `0 DBTC` | None |
| Net received | `100000000000000000000` | `100.000000 DBTC` | Recipient EOA |
| Network gas | Paid separately in BNB | Variable BNB | BSC validators |
| Universe fee | `0` | `0 sats / 0 DBTC` | None |

#### Worked Example B: Routed PancakeSwap V2 Swap (`100 DBTC` Gross Input)

| Component | Atomic Units (`10^18` per DBTC) | Human-Readable | Who Receives It |
| :--- | :--- | :--- | :--- |
| Gross input amount | `100000000000000000000` | `100.000000 DBTC` | Trader debit |
| Total `DBTC.sol` token tax (`2%`) | `2000000000000000000` | `2.000000 DBTC` | Split below |
| Permanent burn (`tax / 2`) | `1000000000000000000` | `1.000000 DBTC` | `0x...dEaD` |
| Project treasury (`tax - burn`) | `1000000000000000000` | `1.000000 DBTC` | `0x160dbf0F...1A0b` |
| Net entering AMM pool | `98000000000000000000` | `98.000000 DBTC` | PancakeSwap V2 pair |
| DEX LP swap fee (PancakeSwap V2) | `0.25%` of pool input | Variable | PancakeSwap V2 LPs |
| Network gas | Paid separately in BNB | Variable BNB | BSC validators |
| Universe service fee | `0` (not a Bitcoin L1 trade/mint) | `0 sats` | None (DBTC token tax never pays Universe) |

#### Worked Example C: Odd Atomic Unit Router Transfer (`51` Atomic Units)

- `tax = floor(51 * 20 / 1000) = 1` wei
- `burn = floor(1 / 2) = 0` wei
- `treasury = 1 - 0 = 1` wei (treasury receives the odd remainder)
- `netRecipient = 51 - 1 = 50` wei

---

## 3. Product Capabilities, User Journeys, and New Asset Rules

### Capability Matrix by Product & Environment

| Action | Core / Explorer | Inscribe | Wallet (Web / Chrome) | Current Status |
| :--- | :--- | :--- | :--- | :--- |
| Discover & verify DBTC contract | Dev Preview | Dev Preview | Registry pinned | Available on `dev` (pinned fixture) |
| Fee-on-transfer simulator | Dev Preview | Links to Core | Shared math module | Available on `dev` |
| Existing DBTC minting | Hard blocked (`fixed_supply`) | Hard blocked (`fixed_supply`) | Hard blocked (`fixed_supply`) | **Permanently disabled** (`0` fee) |
| Independent BEP-20 parameter validation | N/A | Dev Preview | N/A | Validation only; no on-chain deploy yet |
| Live BSC balances, holders, reserves | Blocked | N/A | Blocked | Requires self-hosted BSC node + `index-absp` |
| Send / swap / approve / revoke DBTC | Blocked | N/A | Blocked | Requires qualified EVM signer in Wallet |

### Step-by-Step User Journeys

1. **Discover & Verify DBTC (`Available in Dev Preview`)**
   - Open `dev.bitcoinuniverse.io/trade/absp` or `dev.bitcoinuniverse.io/index/absp`.
   - Confirm the badge reads **Verified** on **BNB Smart Chain (`eip155:56`)** and compare the full contract address `0x7304a271349E3bC007C1D8841B5E6584d866DcCB`.
2. **Check Issuance / Old Mint Links (`Permanently Closed, 0 Fee`)**
   - Open `dev.inscribe.bitcoinuniverse.io/absp` (or any legacy DBTC mint link).
   - Clients must check for `mintable: false` and zero remaining issuance and reject mint attempts with `fixed_supply` **before** any quote, approval, payment, or signature. Universe never charges a mint fee for DBTC.
3. **Receive, Send, Swap, and Approval Revocation (`Blocked Pending Qualified EVM Signer`)**
   - **Receive:** Requires a dedicated EVM (`0x...`) address on BNB Smart Chain (`eip155:56`). Never send DBTC to a `bc1...` Bitcoin address.
   - **Send:** Requires BNB for gas. Direct EOA-to-EOA sends incur `0%` token tax.
   - **Swap:** Requires an explicit exact-amount BEP-20 `approve(router, amount)` (Universe rejects unbounded `MAX_UINT256` default approvals) and a `SupportingFeeOnTransferTokens` router method with slippage accounting for the `2%` token tax plus DEX liquidity fee.
   - **Revoke:** Reset spender allowance to `0` (`approve(spender, 0)`) after swapping.
   - **Tracking:** Track confirmed BSC receipts by transaction hash on BNB Smart Chain (`eip155:56`) once live indexing is enabled.
4. **Creating an Independent User BEP-20 Asset (Separate from DBTC)**
   - In Inscribe (`Launch New Token`), users can validate parameters for a separate mint-once Solidity `0.8.20` BEP-20 contract.
   - Independent tokens must use an original name and 2-to-12-character ticker, must supply the creator's own deployer and receiving addresses (never the DBTC treasury), and never imply official ABSP-01 issuer status or DBTC affiliation.

### Troubleshooting

| Symptom | Cause | Fix |
| :--- | :--- | :--- |
| "Minting is permanently closed (`fixed_supply`)" | All 21,000 DBTC were minted at block `#136045285`; no `mint()` function exists. | Do not attempt to mint DBTC; acquire only on secondary markets or launch an independent token. |
| Swap reverts with `K` or `INSUFFICIENT_OUTPUT_AMOUNT` | The router may lack transfer-tax support or output may have fallen below the minimum. | Use a fee-on-transfer-compatible swap route and account for the `2%` DBTC tax + DEX fee. |
| "Insufficient BNB for gas" | Account holds DBTC or BTC but no native BNB on `eip155:56`. | Fund the BSC address with BNB before sending, approving, or revoking. |
| "Wrong network / checksum mismatch" | Address was copied for Bitcoin or had an invalid EIP-55 checksum. | Verify `eip155:56` and EIP-55 checksum before signing. |

---

## 4. Architecture, Index Semantics, API Reference, and Replay Vectors

### Architecture & Transaction Sequence

```text
+--------------------+     Read-only HTTP / Agent     +-------------------------+
| Core / Inscribe /  | -----------------------------> | Core ABSP Module        |
| Wallet / AI Agents |                                | - absp-registry.ts      |
+--------------------+                                | - absp-simulator.ts     |
         |                                            | - absp-issuance-guard   |
         | (Blocked until EVM keyring qualified)      +-------------------------+
         v                                               |                  |
+--------------------+                                   | Dev Preview      | Production Target
| Qualified BSC      |                                   v                  v
| EVM Signer         |                       +-------------------+  +--------------------+
| (eip155:56, BNB)   |                       | Pinned Sourcify   |  | Self-Hosted BSC    |
+--------------------+                       | Fixture (Dated)   |  | Node + index-absp  |
                                             +-------------------+  +--------------------+
```

```text
Client / Agent             Core API (/api/absp/*)             Policy & Verification Layer
      |                              |                                     |
      |-- GET /api/absp/dbtc ------->|                                     |
      |                              |-- Resolve eip155:56 + checksum ---->|
      |<-- 200 JSON (fixture tag) ---|<-- Verified metadata + provenance --|
      |                              |                                     |
      |-- POST /api/absp/dbtc/mint ->|                                     |
      |                              |-- Issuance guard check ------------>|
      |<-- 400 fixed_supply (0 fee) -|<-- Reject before quote/signature ---|
```

### Indexing, Finality, Reorgs, and Stale-Data Rules

- **Event ordering:** Index `Transfer(from, to, value)` logs strictly in `(blockNumber, transactionIndex, logIndex)` ascending order.
- **Finality & reorg rollback:** Maintain deterministic block checkpoints (`blockNumber`, `blockHash`, `parentHash`). On parent-hash mismatch before Parlia fast-finality, roll back ledger deltas to the common ancestor and replay forward.
- **Supply reconciliation:** At every indexed checkpoint, verify `sum(holderBalances) == totalSupply()` and `burnedSupply == balanceOf(0x...dEaD) + (genesisSupply - totalSupply)`.
- **Stale-data guard:** Check data mode, verification time and checkpoint before relying on a result. Missing provenance means freshness is unknown. Production UI and agent surfaces must never present fixture-backed data as live chain state.

### Read-Only API Endpoints & Agent Tools

All atomic token amounts are serialized as **base-10 JSON integer strings** (`18` decimals) to avoid IEEE-754 precision loss. On Core development staging, API routes are served under `/dev-api/absp/*` (never `/api/absp/*`, which resolves to the SPA shell).

| Method & Route (Core Gateway) | Purpose | Auth / Limits |
| :--- | :--- | :--- |
| `GET /dev-api/absp/assets` | Protocol-wide catalog with `view`, `search`, `interval` (`1h/24h/7d/30d`), `sort`, `dir`, `verification`, `mintable`, `priced`, `minHolders`, numeric ranges, `limit`, and opaque `cursor` | Public read-only, rate-limited |
| `GET /dev-api/absp/asset` | Verified contract metadata, provenance, and capabilities by `chain` + `address` | Public read-only |
| `GET /dev-api/absp/dbtc/issuance` | Issuance status (`mintable: false`, `remainingMintableAtomic: "0"`, `universeMintFeeSats: 0`) | Public read-only |
| `GET /dev-api/absp/capabilities` | Per-operation capability availability matrix and explicit reasons | Public read-only |
| `POST /dev-api/absp/simulate-transfer` | Exact `DBTC.sol` direct vs routed fee-on-transfer simulator | Public read-only |
| `POST /dev-api/absp/mint` (guarded) | Controller response when reachable is HTTP `400` JSON with `code: "fixed_supply"` and `0` fee | Hard-denied |

#### Check catalog freshness before using a result

On December 18, 2026 the Core development gateway returned the following fields for this request.

```bash
curl -fsS 'https://dev.bitcoinuniverse.io/dev-api/absp/assets?limit=1'
```

```json
{
  "schemaVersion": "universe.absp-catalog/1",
  "liveIndexed": false,
  "indexerStatus": "unconfigured",
  "checkpointHash": null,
  "indexedHeight": null,
  "dataMode": "pinned-verified-fixture",
  "totalMatches": 1,
  "hasMore": false,
  "nextCursor": null
}
```

One result here describes the pinned catalog only. It cannot establish how many tokens exist on BSC. Treat missing market prices, holders and balances as unknown. For a live scan, check the indexed height and lag, keep all filters and sorting unchanged, and pass the opaque `nextCursor` back as the URL-encoded `cursor` while `hasMore` is true. Restart from page one if the snapshot changes. Never combine pages from different snapshots.

On development Inscribe, GET `/api/absp/issuance` and `/api/absp/dbtc/issuance` returned fixed supply. Both mint routes rejected the request with HTTP 400 without a fee or signature request. Missing issuance data never permits a DBTC mint.

For an independent deployment, a validated draft is only the start. After a planning 503, retain the draft and check reservation status with the same authenticated account before retrying. Wait for persistent storage and the authenticated chain reader to be healthy. If a transaction may already have been sent, reconcile its receipt before signing again.

The proposed Core tools `inspect_absp_asset` and `check_absp_mint_eligibility` are read-only. Check tool availability in the target environment. A saved watchlist entry or a cached page cannot establish a current balance or executable price.

#### Sample Tested Request & Fixture-Labeled Response

```bash
curl -sS https://dev.bitcoinuniverse.io/dev-api/absp/dbtc/issuance
```

```json
{
  "schemaVersion": "universe.absp-api/1",
  "chain": "eip155:56",
  "chainId": 56,
  "liveIndexed": false,
  "dataMode": "pinned-verified-fixture",
  "address": "0x7304a271349E3bC007C1D8841B5E6584d866DcCB",
  "symbol": "DBTC",
  "decimals": 18,
  "genesisSupplyAtomic": "21000000000000000000000",
  "mintable": false,
  "remainingMintableAtomic": "0",
  "universeMintFeeSats": 0,
  "code": "fixed_supply"
}
```

#### Reproducible Replay Test Vectors

| Case | Route Type | Gross Input (Atomic) | Tax (Atomic) | Burn (Atomic) | Treasury (Atomic) | Net Recipient (Atomic) |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Direct EOA send | `direct_eoa` | `100000000000000000000` | `0` | `0` | `0` | `100000000000000000000` |
| Router swap (100 DBTC) | `router_swap` | `100000000000000000000` | `2000000000000000000` | `1000000000000000000` | `1000000000000000000` | `98000000000000000000` |
| Odd wei rounding | `router_swap` | `51` | `1` | `0` | `1` | `50` |
| Treasury-exempt transfer | `excluded_account` | `100000000000000000000` | `0` | `0` | `0` | `100000000000000000000` |

---

## 5. Primary Sources and Recorded Discrepancies (Verified 2026-12-17)

Project prose is treated as unverified claims until checked against deployed bytecode and on-chain receipts.

### Primary Sources

1. ABSP-01 English specification: [https://absurdbunny.com/en/absp-01-english](https://absurdbunny.com/en/absp-01-english)
2. DBTC Whitepaper: [https://dbtc.fun/whitepaper/](https://dbtc.fun/whitepaper/)
3. BscScan Token Page: [https://bscscan.com/token/0x7304a271349e3bc007c1d8841b5e6584d866dccb](https://bscscan.com/token/0x7304a271349e3bc007c1d8841b5e6584d866dccb)
4. BscScan Genesis Deployment Tx: [https://bscscan.com/tx/0xeba0cfcf5914756b5162f765ecd6a374058873f3d34145f1daf6b1628ca6b8d1](https://bscscan.com/tx/0xeba0cfcf5914756b5162f765ecd6a374058873f3d34145f1daf6b1628ca6b8d1)
5. Sourcify Exact Match Record: [https://sourcify.dev/server/v2/contract/56/0x7304a271349e3bc007c1d8841b5e6584d866dccb?fields=all](https://sourcify.dev/server/v2/contract/56/0x7304a271349e3bc007c1d8841b5e6584d866dccb?fields=all)

### Prose vs. On-Chain Discrepancies Recorded

| Topic | Project Prose Claim | Verified Code / On-Chain Evidence (2026-12-17) |
| :--- | :--- | :--- |
| **Ownership logs** | Some summaries cite initial constructor deployment logs as active ownership or permanent renunciation without checking state. | `DBTC.sol` emits an initial `OwnershipTransferred` constructor log; live `owner()` storage at block `#139887955` was `0x0000...0000`. Always read `owner()` directly rather than trusting a single event. |
| **LP lock claims** | Marketing materials describe liquidity as locked. | At block `#139888106`, `86.35%` of LP tokens were held by a delegated account and `2.89%` by `0x...dEaD`. Universe does not assert permanent LP locks without verified timelock bytecode. |
| **GameHub module** | Project site promotes game utility linked to `0x1479b213...`. | `GameHub` source code is **unverified** on Sourcify and has independent ownership from `DBTC.sol`. Universe keeps GameHub read-only with writes disabled. |
| **Price & return claims** | Promotional copy includes price or deflationary appreciation narratives. | Excluded from Universe docs. Observed AMM reserves are BSC-USDT only and never imply guaranteed valuation. |

### Release Changelog

- **2026-12-17:** Published complete ABSP-01 & DBTC worked reference, added `bsc` chain and `absp01` to the Ecosystem Registry and Protocol Atlas, verified zero Universe mint fee (`0 sats`) for DBTC, and cross-linked from Core, Inscribe, and Wallet.
