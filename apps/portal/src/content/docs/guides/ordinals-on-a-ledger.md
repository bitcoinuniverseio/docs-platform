---
title: Ordinals or Runes on a Ledger? Check these three things
description: Check whether the Ordinals or Runes on your Ledger need to move after the December 2026 Taproot fix, and how to move them safely.
---

*Facts checked 30 December 2026.*

On 11 December Ledger released a fix for a flaw in how its devices signed some Bitcoin transactions. Updating is only the first step. Some people also need to move what they hold, and moving Ordinals the wrong way can lose them.

:::danger[Do not make a normal send from Ledger Wallet]
If the account holds Ordinals or Runes, Ledger Wallet cannot see them and may spend them as a fee.
:::

## Are you affected?

You may be if all three are true:

1. **You have a Taproot account.** Its addresses start with bc1p. Addresses starting with bc1q or 3, and older types, are not affected.
2. **That account has signed something.** Sending counts. So does selling or listing an Ordinal through a wallet such as Xverse connected to your Ledger.
3. **It signed with an old Bitcoin app.** Version 2.6.0 has the fix. On a Nano S, the fixed version is 2.2.10, which needs Ledger OS 2.1.0.

If your Taproot account has only ever received, Ledger says this does not affect you. Your 24 words were not exposed.

Not sure? Use [Ledger's three-question check](https://support.ledger.com/article/Taproot-security-guide-Find-out-if-you-re-affected). If you still cannot tell, treat the account as affected. Ledger says following the steps does no harm.

Some other Ledger apps built on the same code have their own instructions, among them Kaspa, Qtum and Babylon Vault. Look for the app's name on Ledger's support site.

## If you are

Do it soon, in this order. Follow [Ledger's own steps for Ordinals and Runes](https://support.ledger.com/article/How-to-move-Ordinals-Inscriptions-and-Runes-safely) as you go.

1. **Update first.** In Ledger Wallet, open My Ledger and install the Ledger OS update, then the Bitcoin app. Do not send or sign anything before that.
2. **Make a new home.** Create a new Taproot account. A new address in the old account is not enough. Ledger recommends going further, with [a new 24-word phrase made on the updated device](https://support.ledger.com/article/Ledger-security-update-Bitcoin-Taproot).
3. **Connect the Ledger to a wallet that can see Ordinals.** Ledger names Xverse. Get it only from its official site.
4. **Count your items.** Xverse may show only the first address of each account. If something is missing, stop. Do not make a normal send, and contact Ledger Support.
5. **Have a little Bitcoin ready for fees.** Xverse pays them from the bc1q payment address of the same account.
6. **Move one low-value item first.** Send it to the new Taproot address, the one that starts with bc1p. Check it on the Ledger's own screen. When the item arrives, move the rest one by one. Each has its own network fee.
7. **Move the remaining Bitcoin last.** Then stop using the old account.

## If your items already moved

**Check first that it was not you.** Open the item in a [block explorer](https://explorer.bitcoinuniverse.io) and look at its owner address. If that address is in one of your own accounts, you still have it. Looking needs no wallet connection and no recovery phrase.

If the address is not yours:

1. **Protect what is left.** Follow the steps above for anything still in that account.
2. **Write it down.** Keep your old address, the transaction IDs and dates, the inscription numbers, your Ledger model and the version of its Bitcoin app.
3. **Contact [Ledger Support](https://support.ledger.com/contact-us).** Open the page yourself, never through a link in a message. Ledger says it is working with investigators to follow the affected funds, and will try to freeze them [when feasible](https://www.ledger.com/blog-os-randomness-signatures-technical-report).
4. **Consider a police report,** and keep a copy.

A Bitcoin payment cannot be reversed. As of 30 December we have found no announced payout from Ledger, and no programme that returns Ordinals taken this way.

**Be careful with anyone who says they rescued your items.** Never pay a fee, share your 24 words, or sign anything to get them back.

## Watch out for fake help

Nobody needs your 24 words to check this. Ledger says it will never call, send a private message or ask for them. The same goes for us. Update only inside Ledger Wallet.

Heard about quantum computers? That is a [separate question](/guides/ordinals-and-quantum/).

We make Bitcoin Universe and have no ties to Ledger or Xverse. This page sums up Ledger's instructions. For your own case, ask [Ledger Support](https://support.ledger.com/contact-us).
