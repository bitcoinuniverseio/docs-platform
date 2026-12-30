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

## Watch out for fake help

Nobody needs your 24 words to check this. Ledger says it will never call, send a private message or ask for them. The same goes for us. Update only inside Ledger Wallet.

We make Bitcoin Universe and have no ties to Ledger or Xverse. This page sums up Ledger's instructions. For your own case, ask [Ledger Support](https://support.ledger.com/contact-us).
