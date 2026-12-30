// The Bitcoin Universe documentation portal.
// Static Astro/Starlight build deployed to https://docs.bitcoinuniverse.io/
// from main (and https://dev.docs.bitcoinuniverse.io/ from develop). Search is
// Pagefind, bundled locally by Starlight with no external search service.
import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import starlightLinksValidator from 'starlight-links-validator';
import rehypeTableScroll from '@universe/docs-design-system/integrations/rehype-table-scroll';
import { codeBlockAccessibility } from '@universe/docs-design-system/integrations/ec-code-block-a11y';

// Production publishes at root on https://docs.bitcoinuniverse.io. Set SITE_URL
// and BASE_PATH when testing a project-path static build.
const SITE_URL = process.env.SITE_URL ?? 'https://docs.bitcoinuniverse.io';
const BASE_PATH = process.env.BASE_PATH ?? undefined;

export default defineConfig({
  markdown: {
    rehypePlugins: [rehypeTableScroll],
  },
  site: SITE_URL,
  base: BASE_PATH,
  trailingSlash: 'ignore',
  integrations: [
    starlight({
      favicon: '/favicon.png',
      expressiveCode: { plugins: [codeBlockAccessibility()] },
      title: 'Bitcoin Universe Docs',
      logo: {
        src: './src/assets/universe-mark.svg',
        alt: 'Bitcoin Universe',
      },
      description:
        'Documentation for Bitcoin Universe products, protocols, APIs, and indexers: Core, Universe Wallet (Web, Chrome, Shielded), Bitmap Universe (Worlds, Studio, Scout), Inscribe, StampDEX, Zordinals, and Drops.',
      social: [
        {
          icon: 'discord',
          label: 'Discord',
          href: 'https://discord.gg/Tza3V9aNBx',
        },
        {
          icon: 'x.com',
          label: 'X',
          href: 'https://x.com/bitcoinunified',
        },
        {
          icon: 'telegram',
          label: 'Telegram',
          href: 'https://t.me/bitcoinunified',
        },
        {
          icon: 'github',
          label: 'GitHub',
          href: 'https://github.com/bitcoinuniverseio',
        },
      ],
      customCss: [
        '@fontsource-variable/geist',
        '@fontsource-variable/geist-mono',
        '@universe/docs-design-system/styles/universe.css',
      ],
      editLink: {
        baseUrl: 'https://github.com/bitcoinuniverseio/docs-platform/edit/develop/apps/portal/',
      },
      lastUpdated: true,
      pagination: true,
      credits: false,
      sidebar: [
        {
          label: 'Start',
          items: [
            { label: 'Ask Universe', link: '/ask/' },
            { label: 'What Bitcoin Universe is', slug: 'start/what-bitcoin-universe-is' },
            { label: 'Safety in sixty seconds', slug: 'start/safety' },
            { label: 'Choose your path', slug: 'start/choose-your-path' },
          ],
        },
        {
          label: 'Help guides',
          items: [
            { label: 'Ordinals on a Ledger', slug: 'guides/ordinals-on-a-ledger' },
            { label: 'My Ordinals disappeared', slug: 'guides/my-wallet-stopped-showing-my-ordinals' },
            { label: 'Ordinals left in Phantom', slug: 'guides/ordinals-left-in-phantom' },
            { label: 'Leather and Ordinals', slug: 'guides/leather-dropped-ordinals-runes-stamps' },
            { label: 'Busy blocks, low fees', slug: 'guides/busiest-day-low-fees' },
            { label: 'What a picture costs', slug: 'guides/what-it-costs-to-inscribe-a-picture' },
            { label: 'Keep a Zordinal safe', slug: 'guides/lose-a-zordinal-by-accident' },
            { label: 'New to Zcash art', slug: 'guides/new-to-zcash-art' },
            { label: 'Zcash Sapling pause', slug: 'guides/zcash-sapling-pause' },
          ],
        },
        {
          label: 'Products',
          items: [
            { label: 'Product catalog', link: '/products/' },
            { label: 'Core', link: '/products/core/' },
            { label: 'Inscribe', link: '/products/inscribe/' },
            { label: 'StampDEX', link: '/products/stampdex/' },
            { label: 'Drops', link: '/products/drops/' },
          ],
        },
        {
          label: 'Universe Wallet',
          items: [
            { label: 'Choose a wallet', slug: 'products/wallet' },
            { label: 'Web wallet', slug: 'products/wallet/web-wallet' },
            { label: 'Chrome extension', slug: 'products/wallet/chrome-extension' },
            { label: 'Shielded wallet', slug: 'products/wallet/shielded-wallet' },
            { label: 'Stay safe and get help', slug: 'products/wallet/security-and-recovery' },
            { label: 'Versions', slug: 'products/wallet/versions' },
          ],
        },
        {
          label: 'Bitmap Universe',
          items: [
            { label: 'Overview and getting started', slug: 'products/bitmap-universe' },
            { label: 'Explore districts and parcels', slug: 'products/bitmap-universe/explore' },
            { label: 'Worlds gallery and demos', slug: 'products/bitmap-universe/worlds-gallery' },
            { label: 'Wallet and ownership proofs', slug: 'products/bitmap-universe/wallet-and-ownership' },
            { label: 'Bitmap Universe Studio', slug: 'products/bitmap-universe/studio' },
            { label: 'Creating .bmu worlds', slug: 'products/bitmap-universe/creating-worlds' },
            { label: 'Publication, revisions and transfers', slug: 'products/bitmap-universe/publication-and-transfers' },
            { label: 'Local Life and Evolution', slug: 'products/bitmap-universe/life-and-evolution' },
            { label: 'Bitmap Scout for Chrome', slug: 'products/bitmap-universe/scout' },
            { label: 'Developer and agent reference', slug: 'products/bitmap-universe/developers' },
            { label: 'Troubleshooting', slug: 'products/bitmap-universe/troubleshooting' },
          ],
        },
        {
          label: 'Zordinals',
          items: [
            { label: 'Overview and zordinals.run', slug: 'products/zordinals' },
            { label: 'Zordinals, ZRunes, ZRC-20 and Collections', slug: 'products/zordinals/protocols' },
            { label: 'ZordiScan, ZKMap and shielded boundaries', slug: 'products/zordinals/explorer-and-shielded' },
          ],
        },
        {
          label: 'Protocols',
          items: [
            { label: 'Protocol Atlas', link: '/protocols/' },
            { label: 'ABSP-01 & DBTC reference', slug: 'guides/absp-01-dbtc' },
            { label: 'Fees & protocol standard', slug: 'standards/fees-and-protocol-standard' },
          ],
        },
        {
          label: 'Developers',
          items: [
            { label: 'Overview', slug: 'developers' },
            { label: 'Link to one asset', slug: 'developers/asset-links' },
            { label: 'Wallet provider API', slug: 'developers/wallet-provider-api' },
            { label: 'Interface directory', link: '/developers/interfaces/' },
          ],
        },
        {
          label: 'Chains',
          items: [{ label: 'Chains and networks', link: '/chains/' }],
        },
        {
          label: 'Status and trust',
          items: [
            { label: 'How to read our status', slug: 'status' },
            { label: 'Live status', link: '/status/live/' },
            { label: 'Documentation health', link: '/status/documentation-health/' },
            { label: 'What changed', link: '/changelog/' },
            { label: 'Source provenance', slug: 'status/provenance' },
          ],
        },
        {
          label: 'Support',
          items: [{ label: 'Getting help and community', slug: 'support' }],
        },
      ],
      plugins: [
        starlightLinksValidator({
          errorOnRelativeLinks: false,
          // Catalog routes are generated from the ecosystem registry as custom
          // Astro pages, so the validator cannot see them in the content
          // collection. The registry test suite checks these links instead.
          exclude: [
            '/protocols/**',
            '/products/core/**',
            '/products/inscribe/**',
            '/products/stampdex/**',
            '/products/drops/**',
            '/products/',
            '/chains/**',
            '/status/live/**',
            '/status/documentation-health/**',
            '/developers/interfaces/**',
            '/ask/**',
            '/changelog/**',
          ],
        }),
      ],
    }),
  ],
});
