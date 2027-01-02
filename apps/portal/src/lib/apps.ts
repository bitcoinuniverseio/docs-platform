// The apps as people meet them: name, front page and what each is for. Used on the
// home page, the app list, the app pages and the protocol pages.
import { products } from '@universe/ecosystem-registry';

const live = (id: string) => products.find((p) => p.id === id)?.liveUrl ?? '';

// `check` is a small file the status page loads from the app to see that it is open. Three
// apps do not let other sites load their files, so the page says it cannot check them.
export const APPS = [
  { id: 'core', surface: 'Core', name: 'Core', picture: 'core', does: 'Buy, sell and look things up', docs: '/products/core/', url: live('core'), check: '/logo180.png' },
  { id: 'wallet', surface: 'Wallet', name: 'Universe Wallet', picture: 'wallet', does: 'Keep Bitcoin, art and tokens', docs: '/products/wallet/', url: live('wallet'), check: null },
  { id: 'inscribe', surface: 'Inscribe', name: 'Inscribe', picture: 'inscribe', does: 'Put art, text or a token on Bitcoin', docs: '/products/inscribe/', url: live('inscribe'), check: null },
  { id: 'explorer', surface: null, name: 'Explorer', picture: 'explorer', does: 'See blocks, payments and collections', docs: null, url: 'https://explorer.bitcoinuniverse.io/', check: '/resources/favicons/apple-touch-icon.png' },
  { id: 'stampdex', surface: 'StampDEX', name: 'StampDEX', picture: 'stampdex', does: 'Trade SRC-20 tokens and Stamps', docs: '/products/stampdex/', url: live('stampdex'), check: null },
  { id: 'bitmap-universe', surface: null, name: 'Bitmap World', picture: 'bitmap', does: 'Walk through Bitcoin land in 3D', docs: '/products/bitmap-universe/', url: 'https://bitmapworld.run/', check: '/apple-touch-icon.png' },
  { id: 'zordinals', surface: null, name: 'Zordinals', picture: 'zordinals', does: 'Make and collect art on Zcash', docs: '/products/zordinals/', url: live('zordinals'), check: '/icon-192.png' },
];

/** The app behind a surface name in the registry. */
export const appForSurface = (label: string) => APPS.find((app) => app.surface === label);
