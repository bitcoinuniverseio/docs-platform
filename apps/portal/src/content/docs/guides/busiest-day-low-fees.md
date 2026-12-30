---
title: Bitcoin just had its busiest day ever. Why were fees so low?
description: Bitcoin passed one million transactions in a day while fees stayed low. What filled the blocks, and how to pick a fee.
---

*Facts checked 30 December 2026.*

Because most of the traffic was tiny and paid almost nothing. If you wanted to send a normal payment, you could still get past it for a small fee.

## What happened

On 28 December 2026 Bitcoin confirmed 1,005,818 transactions, counted on our own node. It was the first day above one million. The old high was about 927,000, on 23 April 2024.

Counts differ a little between sites, because blocks near midnight can fall on either day. Some sites count payments instead, and one transaction can hold many of those.

Most of the transactions had to do with Runes, which are tokens that live on Bitcoin. In the blocks we sampled from that day it was about three in four or more.

One Rune explains much of the recent traffic: [$UNCOMMON•GOODS](https://explorer.bitcoinuniverse.io/rune/1:0). It has been open to mint since Runes began, and each mint makes exactly one unit. Making a thousand units takes a thousand mints, so it fills blocks with small transactions. Much of that is likely done by software.

## See it in one block

Open [block 980072](https://explorer.bitcoinuniverse.io/block/980072) from 14 December.

| In this block | Figure |
|---|---:|
| Transactions | 11,423 |
| With a Runes message | 11,400 |
| Typical fee | about 0.15 sat/vB |
| All fees together | about 0.0017 BTC |

The block was packed, and most of what was in it paid close to the lowest fee the network passes along. Since Bitcoin Core 30, that floor is 0.1 sat/vB by default. It used to be 1.

## The week in fees

The middle block of each day, by its middle fee rate, from the Explorer's public API:

| Day, UTC | Middle fee rate |
|---|---:|
| 24 December | 1.5 sat/vB |
| 25 December | 0.85 sat/vB |
| 26 December | 0.19 sat/vB |
| 27 December | 0.18 sat/vB |
| **28 December, the record** | **0.21 sat/vB** |
| 29 December | 1.0 sat/vB |

The record day was one of the cheapest of the week. Even then, about a tenth of the space in a typical block paid around 2 sat/vB or more.

## Does this slow down my payment?

Usually not. Miners pick the transactions that pay the most per byte. A payment that offers a little more than the mints goes ahead of them.

1. Look at [the next blocks](https://explorer.bitcoinuniverse.io/mempool) and read the rate on the first one.
2. Choose a fee at or above that rate in your wallet.
3. If you are not in a hurry, go lower and wait.

Rates can jump within minutes, so look just before you send. Some wallets do not let you go below 1 sat/vB.

## Watch it live

[Pulse](https://explorer.bitcoinuniverse.io/pulse) shows Runes, art and names as they land in new blocks. No wallet needed.

## Is it a problem?

People disagree. Some see junk filling blocks. Others see people using open block space and paying for it. Both sides can look at the same blocks.

This page explains traffic. It is not a suggestion to mint or buy anything.
