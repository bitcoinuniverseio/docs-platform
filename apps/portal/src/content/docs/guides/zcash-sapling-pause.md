---
title: Zcash may pause Sapling withdrawals. Do I need to do anything?
description: Zcash groups propose pausing Sapling withdrawals on 12 January 2027. How to check for ZEC in Sapling, and how to keep Zordinals safe while you move it.
---

*Facts checked 30 December 2026. This is a proposal, not a decision.*

**Only if you have ZEC in Sapling, an older private pool. If you do, move it before 12 January 2027. If you also hold Zordinals, move carefully so you do not shield your art.**

## What is proposed

Ten Zcash groups want to stop all Sapling withdrawals from 12 January, as a precaution. They say they know of no attack. Sapling would open again once there is a way to withdraw that is safe against quantum computers. They hope for January, but no date is certain.

Two advisory votes close on 5 January, and miners have to agree too. You can follow the [miner count](https://miner-poll.zfnd.org/) and read [the proposal](https://forum.zcashcommunity.com/t/proposal-to-disable-sapling-withdrawals-on-jan-12th-until-quantum-recovery-goes-live/60414).

## Do I have ZEC in Sapling?

Check if any of these is true:

- You were ever paid at an address that starts with **zs**.
- Your wallet shows a Sapling balance, or asks you to move Sapling funds.
- You have an old Zcash wallet, wallet file or recovery phrase you have not opened in years.

An address that starts with **u1** can include Sapling too. The surest check is to open your wallet in its latest version and let it finish syncing.

ZEC in Ironwood, in Orchard or at a **t** address is not part of this proposal.

## If you do

Move it inside your own wallet, to Ironwood. ZecHub keeps a [list of wallets that can do it, with steps](https://zechub.wiki/using-zcash/moving-out-of-sapling). Leave a few days, because an old wallet can take a while to sync. The amount you move is visible to everyone. Your address is not.

**Do not wait if your key was exported from zcashd, or does not come from a recovery phrase you still have.** The planned recovery may not cover it. Start with ZecHub's [recovery guide](https://zechub.wiki/using-zcash/recovering-funds).

Zcash's next big upgrade may ask for a [key switch](/guides/new-to-zcash-art/#do-i-need-to-switch-my-zcash-keys) later. Ironwood is designed to stay recoverable with a normal recovery phrase, so keep yours safe.

## If you miss the date

If the pause goes ahead, your ZEC stays where it is. Nobody can move it, including you, until Sapling opens again. Keep your recovery phrase safe, because you will need it.

## If you also hold Zordinals

The proposal does not touch them. They sit on public **t** addresses. The risk is shielding one by accident while you tidy up. The art moves into a private pool with its coin, and nobody can track it after that.

- **Zodl** asks you to shield ZEC that arrives at a t address.
- **Cake Wallet** shields it by itself above a small amount, except in wallets added from a Ledger or Cupcake.

Neither help page mentions inscriptions, so assume the wallet cannot see your art.

1. Paste your t address into [Scan](https://zordinals.run/scan) and see what it holds. ZkMaps are listed separately, under "zkMaps and full portfolio".
2. If it holds art, tokens or ZkMaps, do not tap Shield for that address.
3. Do not combine small coins at that address while you tidy up. Art usually sits on a very small coin.
4. Do not restore that recovery phrase in a wallet that shields by itself.

More on [keeping a Zordinal safe](/guides/lose-a-zordinal-by-accident/).

## Watch out for helpers

Deadlines attract scammers. Nobody needs your recovery phrase to help you, and nobody can unpause funds for you. Never type your phrase into a website.
