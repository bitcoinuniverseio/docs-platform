// llms.txt for the portal.
//
// Generated from the registry so it can never drift from the site. It points at
// each project's own documentation site, because those sites are the authority
// on their subject and this portal is a discovery layer over them.
import type { APIRoute } from 'astro';
import { protocols, products, chains, provenance } from '@universe/ecosystem-registry';
import { siteOrigin, withBase } from '../lib/paths';

export const GET: APIRoute = ({ site }) => {
  // Absolute URLs must match the origin this build is actually served from.
  const SITE = siteOrigin(site) + withBase('');
  const lines: string[] = [];

  lines.push('# Bitcoin Universe Documentation');
  lines.push('');
  lines.push(
    '> The documentation portal for the Bitcoin Universe estate: products, protocols, chains, APIs, and indexers across Bitcoin, Dogecoin, and Zcash. Each project owns its own documentation site. This portal is the discovery and comparison layer over them.',
  );
  lines.push('');
  lines.push('## How to use this estate');
  lines.push('');
  lines.push(
    '- Project documentation sites are the authority for their subject. Prefer them for task guides, reference, and release notes.',
  );
  lines.push(
    '- This portal is the authority for cross-project comparison, shared terminology, and which protocol our products actually implement.',
  );
  lines.push(
    `- Structured data for the whole estate: ${SITE}/ecosystem.json. It records the exact ${provenance.repository} commit the capability data came from.`,
  );
  lines.push(
    '- Implemented is not the same as available in production. Capability data states what the code does; status pages state what is switched on.',
  );
  lines.push('');

  lines.push('## Start');
  lines.push('');
  lines.push(`- [What Bitcoin Universe is](${SITE}/start/what-bitcoin-universe-is/)`);
  lines.push(`- [Stay safe](${SITE}/start/safety/)`);
  lines.push(`- [Where do I start?](${SITE}/start/choose-your-path/)`);
  lines.push('');

  lines.push('## Help guides');
  lines.push('');
  lines.push(`- [How to move Bitcoin off an exchange](${SITE}/guides/move-bitcoin-off-an-exchange/) (Portuguese: ${SITE}/guides/tirar-bitcoin-da-corretora/)`);
  lines.push(`- [Ordinals and quantum computers](${SITE}/guides/ordinals-and-quantum/)`);
  lines.push(`- [Why a wallet does not show a Zcash NFT](${SITE}/guides/zcash-nft-not-in-wallet/)`);
  lines.push(`- [Ordinals or Runes on a Ledger](${SITE}/guides/ordinals-on-a-ledger/)`);
  lines.push(`- [My wallet stopped showing my Ordinals](${SITE}/guides/my-wallet-stopped-showing-my-ordinals/)`);
  lines.push(`- [Ordinals left in Phantom](${SITE}/guides/ordinals-left-in-phantom/)`);
  lines.push(`- [Leather and Ordinals, Runes or Stamps](${SITE}/guides/leather-dropped-ordinals-runes-stamps/)`);
  lines.push(`- [Busiest Bitcoin day, low fees](${SITE}/guides/busiest-day-low-fees/)`);
  lines.push(`- [What it costs to inscribe a picture](${SITE}/guides/what-it-costs-to-inscribe-a-picture/)`);
  lines.push(`- [Can I lose a Zordinal by accident](${SITE}/guides/lose-a-zordinal-by-accident/)`);
  lines.push(`- [New to Zcash? Yes, there is art here](${SITE}/guides/new-to-zcash-art/)`);
  lines.push(`- [Zcash may pause Sapling withdrawals](${SITE}/guides/zcash-sapling-pause/)`);
  lines.push('');

  lines.push('## Products and first-party portal sections');
  lines.push('');
  for (const product of products) {
    const live = product.liveUrl ? ` Live: ${product.liveUrl}` : '';
    lines.push(
      `- [${product.name}](${SITE}/products/${product.id}/): ${product.tagline}${live} Documentation: ${product.documentationSite}`,
    );
  }
  lines.push('');
  lines.push('### Wallet guides');
  lines.push(`- [Universe Web Wallet](${SITE}/products/wallet/web-wallet/)`);
  lines.push(`- [Universe Bitcoin Wallet Chrome Extension](${SITE}/products/wallet/chrome-extension/)`);
  lines.push(`- [Universe Shielded Wallet](${SITE}/products/wallet/shielded-wallet/)`);
  lines.push(`- [Wallet Security and Recovery](${SITE}/products/wallet/security-and-recovery/)`);
  lines.push(`- [Wallet Versions](${SITE}/products/wallet/versions/)`);
  lines.push('');
  lines.push('### Bitmap Universe guides');
  lines.push(`- [Bitmap Universe Overview](${SITE}/products/bitmap-universe/)`);
  lines.push(`- [Explore Districts and Parcels](${SITE}/products/bitmap-universe/explore/)`);
  lines.push(`- [Worlds Gallery and Genesis Observatory](${SITE}/products/bitmap-universe/worlds-gallery/)`);
  lines.push(`- [Wallet and Ownership Proofs](${SITE}/products/bitmap-universe/wallet-and-ownership/)`);
  lines.push(`- [Bitmap Universe Studio](${SITE}/products/bitmap-universe/studio/)`);
  lines.push(`- [Creating .bmu Worlds](${SITE}/products/bitmap-universe/creating-worlds/)`);
  lines.push(`- [Publication, Revisions and Transfers](${SITE}/products/bitmap-universe/publication-and-transfers/)`);
  lines.push(`- [Local Life and Evolution](${SITE}/products/bitmap-universe/life-and-evolution/)`);
  lines.push(`- [Bitmap Scout for Chrome](${SITE}/products/bitmap-universe/scout/)`);
  lines.push(`- [Bitmap Universe Developer and Agent Reference](${SITE}/products/bitmap-universe/developers/)`);
  lines.push(`- [Bitmap Universe Troubleshooting](${SITE}/products/bitmap-universe/troubleshooting/)`);
  lines.push('');
  lines.push('### Zordinals guides');
  lines.push(`- [Zordinals Overview and zordinals.run](${SITE}/products/zordinals/)`);
  lines.push(`- [Zordinals, ZRunes, ZRC-20 and Collections](${SITE}/products/zordinals/protocols/)`);
  lines.push(`- [ZordiScan, ZKMap and Shielded Boundaries](${SITE}/products/zordinals/explorer-and-shielded/)`);
  lines.push('');

  lines.push('## Chains');
  lines.push('');
  for (const chain of chains) {
    lines.push(
      `- [${chain.name} (${chain.ticker})](${SITE}/chains/#${chain.id}): networks ${chain.networks.join(', ')}, ${chain.blockTargetMinutes} minute block target.`,
    );
  }
  lines.push('');

  lines.push('## Protocols');
  lines.push('');
  for (const protocol of protocols) {
    const availability = protocol.marketplace
      ? protocol.marketplace.availability
      : protocol.universeImplementation
        ? 'indexed, no trade path'
        : 'documented only';
    const spec = protocol.primarySpecification;
    const site = spec ? ` Primary spec: ${spec.url} (revision ${spec.specRevision}, checked ${spec.lastCheckedAt.slice(0, 10)})` : '';
    lines.push(
      `- [${protocol.name}](${SITE}/protocols/${protocol.id}/): ${protocol.chain}, carried by ${protocol.carrier}. In our products: ${availability}.${site}`,
    );
  }
  lines.push('');

  lines.push('## Status and trust');
  lines.push('');
  lines.push(`- [How to read our status](${SITE}/status/)`);
  lines.push(`- [Source provenance](${SITE}/status/provenance/)`);
  lines.push(`- [Developer overview](${SITE}/developers/)`);
  lines.push(`- [Link to one asset in every app](${SITE}/developers/asset-links/)`);
  lines.push(`- [Support](${SITE}/support/)`);
  lines.push('');

  lines.push('## Optional');
  lines.push('');
  lines.push(
    `- [Machine-readable ecosystem index](${SITE}/ecosystem.json): every product, protocol, and chain with capability data and provenance.`,
  );
  lines.push('- Source repositories: https://github.com/bitcoinuniverseio');
  lines.push('');

  return new Response(`${lines.join('\n')}`, {
    headers: {
      'content-type': 'text/plain; charset=utf-8',
      'cache-control': 'public, max-age=300',
    },
  });
};
