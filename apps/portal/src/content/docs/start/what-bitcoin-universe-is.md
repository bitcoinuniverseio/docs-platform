---
title: What Bitcoin Universe is
description: The products, wallets, 3D worlds, protocols, and self-hosted infrastructure Bitcoin Universe builds and operates, and how this documentation is organized.
---

Bitcoin Universe builds self-custody products for exploring, creating, owning, trading, and verifying digital artifacts on Bitcoin, Dogecoin, and Zcash, and operates the nodes and indexers those products read from. Production blockchain data comes from first-party infrastructure rather than third-party explorers.

## The products

<div class="bu-table-wrap bu-table-compact" tabindex="0" role="region" aria-label="Bitcoin Universe products overview">
  <table>
    <thead>
      <tr>
        <th scope="col">Product</th>
        <th scope="col">What it does</th>
        <th scope="col">Live destination</th>
        <th scope="col">Documentation</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <th scope="row"><a href="/products/core/">Core</a></th>
        <td>Explorer, portfolio, and marketplace across supported Bitcoin and Dogecoin protocols</td>
        <td><a href="https://bitcoinuniverse.io/">bitcoinuniverse.io</a></td>
        <td><a href="https://bitcoinuniverseio.github.io/docs-core/">docs-core</a></td>
      </tr>
      <tr>
        <th scope="row"><a href="/products/wallet/">Universe Wallet</a></th>
        <td>Extension-free Web Wallet, Chrome MV3 extension, and separate Shielded Wallet custody mode</td>
        <td><a href="https://wallet.bitcoinuniverse.io/">wallet.bitcoinuniverse.io</a></td>
        <td><a href="/products/wallet/">Wallet guides</a></td>
      </tr>
      <tr>
        <th scope="row"><a href="/products/bitmap-universe/">Bitmap Universe</a></th>
        <td>Bitcoin district explorer, 3D land, Bitmap Worlds, local Blender Studio, and Bitmap Scout</td>
        <td><a href="https://bitmap.bitcoinuniverse.io/">bitmap.bitcoinuniverse.io</a></td>
        <td><a href="/products/bitmap-universe/">Bitmap guides</a></td>
      </tr>
      <tr>
        <th scope="row"><a href="/products/inscribe/">Inscribe</a></th>
        <td>Creation studio for inscriptions, tokens, names, and collections on Bitcoin and Dogecoin</td>
        <td><a href="https://inscribe.bitcoinuniverse.io/">inscribe.bitcoinuniverse.io</a></td>
        <td><a href="https://bitcoinuniverseio.github.io/docs-inscribe/">docs-inscribe</a></td>
      </tr>
      <tr>
        <th scope="row"><a href="/products/stampdex/">StampDEX</a></th>
        <td>Dedicated trading venue for Bitcoin Stamps and SRC-20 assets</td>
        <td><a href="https://stampdex.fun/">stampdex.fun</a></td>
        <td><a href="https://bitcoinuniverseio.github.io/docs-stampdex/">docs-stampdex</a></td>
      </tr>
      <tr>
        <th scope="row"><a href="/products/zordinals/">Zordinals</a></th>
        <td>Zcash digital artifacts, ZRunes, dual-reading ZRC-20, ZKMap, and ZordiScan explorer</td>
        <td><a href="https://zordinals.run/">zordinals.run</a></td>
        <td><a href="/products/zordinals/">Zordinals guides</a></td>
      </tr>
      <tr>
        <th scope="row"><a href="/products/forked-felines/">Forked Felines</a></th>
        <td>Bitcoin collection with on-chain artwork, traits, and provenance</td>
        <td><a href="https://forkedfelines.art/">forkedfelines.art</a></td>
        <td><a href="https://docs.forkedfelines.art/">docs.forkedfelines.art</a></td>
      </tr>
      <tr>
        <th scope="row"><a href="/products/drops/">Drops</a></th>
        <td>Permanent media and agreements built on the OP_DROP carrier</td>
        <td>Specification and indexers</td>
        <td><a href="https://bitcoinuniverseio.github.io/drops-protocol-docs/">drops-protocol-docs</a></td>
      </tr>
    </tbody>
  </table>
</div>

## The protocols

Universe products speak many UTXO protocols: inscription-based families (Ordinals, BRC-20, TAP, Bitmap, Zordinals, ZRC-20), OP_RETURN-based families (Runes, ZRunes, SRC-20, SRC-101, DUST-20), the OP_DROP carrier, and more. The [Protocol Atlas](/protocols/) holds one dossier per protocol with its carrier, origin, operations, reorg policy, and exact product support derived from code.

## How this documentation works

- **One shared ecosystem registry.** Product cards, catalog tables, protocol dossiers, `llms.txt`, `ecosystem.json`, and the read-only docs MCP read from the same committed data so pages stay consistent.
- **Claims trace to releases.** A capability appears as available only when release evidence backs it. Code existing in a repository is never treated as live production availability.
- **Status is explicit.** Availability uses fixed states (`healthy`, `delayed`, `stale`, `degraded`, `unavailable`, `unsupported`, `unknown`, `empty`). An unavailable indexer or service is never rendered as a zero balance or empty list. See [How to read our status](/status/).

## Where to go next

- New here: read [Safety in sixty seconds](/start/safety/), then [Choose your path](/start/choose-your-path/).
- Picking a wallet: start at [Universe Wallet](/products/wallet/).
- Exploring 3D Bitcoin districts: start at [Bitmap Universe](/products/bitmap-universe/).
- Building an integration: open [Developer overview](/developers/).
- Checking official channels: visit [Getting help and community](/support/) or the [Bitcoin Universe directory](https://bitcoinuniverse.io/links/).
