---
title: Link to one asset in every app
description: Address patterns that open the same inscription, token, collection or bitmap in the Universe Explorer, Market, Inscribe, StampDEX, Zordinals and Bitmap World.
---

*Every example on this page was opened on a phone on 30 December 2026.*

You run a wallet, a bot, a collection site or a newsletter, and you want one tap to go from an asset to its history, its market or its mint form. No key or account is needed. Fill in the pattern and use it as a normal link.

A link only opens a page. Buying, minting and sending always wait for the visitor to confirm in their own wallet.

## See its history: Universe Explorer

Base address: `https://explorer.bitcoinuniverse.io`

| What you have | Pattern | Example |
|---|---|---|
| Inscription ID | `/inscription/{id}` | [Inscription 0](https://explorer.bitcoinuniverse.io/inscription/6fb976ab49dcec017f1e201e84395983204ae1a7c2abf7ced0a85d692e442799i0) |
| Collection | `/collection/{slug}` | [NodeMonkes](https://explorer.bitcoinuniverse.io/collection/nodemonkes) |
| Rune, by name or ID | `/rune/{name}` or `/rune/{block:tx}` | [UNCOMMON•GOODS](https://explorer.bitcoinuniverse.io/rune/UNCOMMONGOODS), [the same by ID](https://explorer.bitcoinuniverse.io/rune/1:0) |
| Transaction | `/tx/{txid}` | [The first one](https://explorer.bitcoinuniverse.io/tx/4a5e1e4baab89f3a32518a88c31bc87f618f76673e2cc77ab2127b7afdeda33b) |
| Address | `/address/{address}` | [An address](https://explorer.bitcoinuniverse.io/address/bc1qar0srrr7xfkvy5l643lydnw9re59gtzzwf5mdq) |
| Block, by height or hash | `/block/{height}` | [840000](https://explorer.bitcoinuniverse.io/block/840000) |

## Buy or sell it: Universe Market

Base address: `https://bitcoinuniverse.io`

| What you have | Pattern | Example |
|---|---|---|
| Collection | `/trade/ordinals/{slug}` | [nodemonkes](https://bitcoinuniverse.io/trade/ordinals/nodemonkes) |
| One inscription | `/explorer/inscription/{id}` | [Inscription 0](https://bitcoinuniverse.io/explorer/inscription/6fb976ab49dcec017f1e201e84395983204ae1a7c2abf7ced0a85d692e442799i0) |
| Rune | `/trade/runes/{name}` | [UNCOMMON•GOODS](https://bitcoinuniverse.io/trade/runes/UNCOMMONGOODS) |
| BRC-20 | `/trade/brc20/{ticker}` | [ordi](https://bitcoinuniverse.io/trade/brc20/ordi) |
| ARC-20 | `/trade/arc20/{ticker}` | [atom](https://bitcoinuniverse.io/trade/arc20/atom) |
| Alkane | `/trade/alkanes/{id}` | [2:0](https://bitcoinuniverse.io/trade/alkanes/2:0) |
| SRC-20 | `/trade/src20/{ticker}` | [kevin](https://bitcoinuniverse.io/trade/src20/kevin) |
| Bitmap | `/trade/bitmap/{height}` | [840000.bitmap](https://bitcoinuniverse.io/trade/bitmap/840000) |

For a Rune, use the name here. The ID opens the page too, but then the title shows only the ID.

## Mint it: Inscribe

Base address: `https://inscribe.bitcoinuniverse.io`

The form opens with the token filled in. The visitor sees the full cost before signing.

| Token | Pattern | Example |
|---|---|---|
| Rune | `/runes?action=mint&ticker={name}` | [UNCOMMON•GOODS](https://inscribe.bitcoinuniverse.io/runes?action=mint&ticker=UNCOMMON%E2%80%A2GOODS) |
| BRC-20 | `/brc20?action=mint&ticker={ticker}` | [ordi](https://inscribe.bitcoinuniverse.io/brc20?action=mint&ticker=ordi) |
| ARC-20 | `/arc20?action=mint&ticker={ticker}` | [atom](https://inscribe.bitcoinuniverse.io/arc20?action=mint&ticker=atom) |
| Alkane | `/alkanes?action=mint&ticker={id}` | [2:0](https://inscribe.bitcoinuniverse.io/alkanes?action=mint&ticker=2%3A0) |
| SRC-20 | `/src20?action=mint&ticker={ticker}` | [kevin](https://inscribe.bitcoinuniverse.io/src20?action=mint&ticker=kevin) |

The link opens the form for a token that is sold out as well, such as ordi. Check that a token is still open before you invite people to mint it.

## StampDEX, Zordinals and Bitmap World

| What you have | Address | Example |
|---|---|---|
| SRC-20 token | `https://stampdex.fun/trade/src20/{TICKER}` | [KEVIN](https://stampdex.fun/trade/src20/KEVIN) |
| Stamp number | `https://stampdex.fun/stamps/search?q={number}` | [Stamp 1](https://stampdex.fun/stamps/search?q=1) |
| ZRC-20 token | `https://zordinals.run/tokens/{ticker}` | [ZERO](https://zordinals.run/tokens/zero) |
| Zcash address | `https://zordinals.run/scan/address/{address}` | [A transparent address](https://zordinals.run/scan/address/t1VmmGiyjVNeCjxDZzg7vZmd99WyzVby9yC) |
| Zcash block | `https://zordinals.run/scan/block/{height}` | [3,000,000](https://zordinals.run/scan/block/3000000) |
| ZkMap | `https://zordinals.run/zkmap/{height}` | [100.zkmap](https://zordinals.run/zkmap/100) |
| Bitmap | `https://bitmapworld.run/bitmap/{height}` | [840000.bitmap](https://bitmapworld.run/bitmap/840000) |

## Three things to get right

1. **Encode what you fill in.** Tickers can hold emoji, spaces or `&`. Use `encodeURIComponent` in JavaScript or `urllib.parse.quote(value, safe="")` in Python.
2. **Do not use the status code to see whether an asset exists.** These are web apps. A page that says "Page not found" can still answer 200.
3. **Do not show a link you cannot fill.** If you only know a ticker, link to its market. Tickers repeat between protocols, so always pick the row for the right one.

## A small helper

```js
const app = {
  explorer: 'https://explorer.bitcoinuniverse.io',
  market: 'https://bitcoinuniverse.io',
  inscribe: 'https://inscribe.bitcoinuniverse.io',
};
const e = encodeURIComponent;

export const links = {
  inscription: (id) => ({
    history: `${app.explorer}/inscription/${e(id)}`,
    market: `${app.market}/explorer/inscription/${e(id)}`,
  }),
  collection: (slug) => ({
    history: `${app.explorer}/collection/${e(slug)}`,
    market: `${app.market}/trade/ordinals/${e(slug)}`,
  }),
  rune: (name) => ({
    history: `${app.explorer}/rune/${e(name)}`,
    market: `${app.market}/trade/runes/${e(name)}`,
    mint: `${app.inscribe}/runes?action=mint&ticker=${e(name)}`,
  }),
  brc20: (ticker) => ({
    market: `${app.market}/trade/brc20/${e(ticker)}`,
    mint: `${app.inscribe}/brc20?action=mint&ticker=${e(ticker)}`,
  }),
};

links.rune('UNCOMMON•GOODS').mint;
// https://inscribe.bitcoinuniverse.io/runes?action=mint&ticker=UNCOMMON%E2%80%A2GOODS
```

Is a pattern missing, or did one stop working? Open an issue on the [docs repository](https://github.com/bitcoinuniverseio/docs-platform).
