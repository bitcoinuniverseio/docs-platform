---
title: I still have Ordinals in Phantom. What now?
description: Phantom no longer shows or protects Ordinals. How to avoid spending them by accident.
---

*Facts checked 30 December 2026.*

**Your Ordinals are not lost, but stop sending Bitcoin from that wallet until you know which coins hold them.**

Phantom ended support for Ordinals, rare sats and BRC-20 tokens. It no longer shows them, and it no longer protects them when you send Bitcoin. They are still on Bitcoin, at the same address.

Hold Runes there too? Phantom's help pages do not say how it treats them, so follow the same steps.

## Why sending is risky

An Ordinal sits on a small piece of ordinary bitcoin. A wallet that cannot see the Ordinal may use that piece to pay someone. The Ordinal goes with it, and nobody can reverse the payment.

## What to do first

1. **Do not send or swap Bitcoin from that wallet, and do not use the "Move Bitcoin" card.** The card is in Phantom's mobile app and moves the bitcoin at your Taproot address (bc1p) to another address. Phantom says [to move Ordinals with a different wallet first](https://help.phantom.com/articles/supported-bitcoin-addresses-and-balances-in-phantom-21872962238355). New money mixed with old art makes the next step harder, so do not add any.
2. **Put new spending money somewhere else.** Use a separate wallet with its own recovery phrase. A second wallet with the same phrase can still spend everything.
3. **Find your Ordinals by their public address.** You only need the address to look. Any site that asks for your recovery phrase to show you your art is trying to rob you.
4. **Write down which coins hold them** before you move anything.

## Moving them

Phantom has a guide for [choosing which coins to spend with Sparrow](https://help.phantom.com/articles/send-bitcoin-using-sparrow-wallet-46238637141523), another Bitcoin wallet. Choosing coins by hand does not tell you which ones hold art, and it does not protect them. Phantom says to stop if you cannot tell which coins they are. Waiting costs nothing.

Importing your phrase gives that app full access to your wallet, so download it only from its official site.

## How Universe Wallet treats these coins

It holds back coins that carry an Ordinal, a rune, another token or a rare sat, and coins it could not check yet. It cannot stop a request you sign yourself, or another wallet that uses the same phrase. [Read how protected coins work](https://bitcoinuniverseio.github.io/docs-wallet/concepts/protected-outputs/).

## If someone offers to help

Nobody needs your recovery phrase to help you. Not us, not Phantom, not a friendly stranger in your messages.
