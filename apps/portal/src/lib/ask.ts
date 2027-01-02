// Answers for the Ask page, in plain words. What each app can do with a protocol
// comes from the ecosystem registry. Nothing about that is written here, so an answer
// changes when the registry does. No imports: the page and the test both run this file.

export interface AskApp {
  id: string;
  name: string;
  does: string;
  url: string;
  guide: string | null;
  picture: string;
}

export interface AskProtocol {
  id: string;
  name: string;
  names: string[];
  says: string;
  mark: { file: string; light: boolean; full: boolean };
  /** The app made for this protocol alone, when there is one. */
  own: string | null;
  /** App id to the registry actions it offers. */
  can: Record<string, string[]>;
  /** App id to those actions in words. */
  does: Record<string, string>;
  /** Trading is built, but can be switched off. */
  gated: boolean;
}

export interface AskFacts {
  apps: AskApp[];
  protocols: AskProtocol[];
  fees: { buyer: number; seller: number; making: number };
}

export interface Answer {
  title: string;
  text?: string;
  /** App ids to open, each with a short line. */
  apps?: Array<{ id: string; does: string }>;
  /** App whose front page is shown. */
  picture?: string;
  /** Protocol whose mark is shown. */
  mark?: string;
  links?: Array<{ label: string; path: string }>;
}

interface Way {
  words: string[];
  actions: string[];
  say: (name: string) => string;
  /** Where to go when no protocol is named. */
  apps: string[];
  trade?: boolean;
}

// The first way that matches wins, so "make an offer" is an offer.
const WAYS: Way[] = [
  { words: ['offer', 'offers', 'bid', 'bids', 'bidding'], actions: ['make-offer'], say: (n) => `make offers on ${n}`, apps: ['core'], trade: true },
  { words: ['cancel', 'unlist', 'delist'], actions: ['unlist'], say: (n) => `cancel a sale of ${n}`, apps: ['core', 'stampdex'], trade: true },
  { words: ['sell', 'selling', 'sold', 'list', 'listing'], actions: ['list'], say: (n) => `sell ${n}`, apps: ['core', 'stampdex'], trade: true },
  { words: ['buy', 'buying', 'purchase', 'trade', 'trading', 'swap'], actions: ['buy'], say: (n) => `buy ${n}`, apps: ['core', 'stampdex'], trade: true },
  { words: ['inscribe', 'inscribing', 'mint', 'minting', 'etch', 'deploy', 'create', 'make', 'making', 'launch', 'upload'], actions: ['inscribe', 'deploy', 'mint', 'etch'], say: (n) => `make ${n}`, apps: ['inscribe'] },
  { words: ['send', 'sending', 'receive', 'transfer', 'move', 'deposit', 'withdraw'], actions: ['send', 'receive', 'transfer'], say: (n) => `send and receive ${n}`, apps: ['wallet'] },
];

const LOOK_UP = ['transaction', 'transactions', 'txid', 'address', 'block', 'blocks', 'mempool', 'confirm', 'confirmed', 'pending', 'stuck'];

// Pages people ask for by name. Each phrase is matched as whole words.
const PAGES: Array<{ words: string[]; answer: Answer }> = [
  { words: ['ledger'], answer: { title: 'Ledger fixed a flaw in December 2026.', text: 'Some people need to move their Ordinals or Runes. Do not use a normal send in Ledger Wallet: it can spend them as a fee.', links: [{ label: 'Check if it is you', path: '/guides/ordinals-on-a-ledger/' }] } },
  { words: ['phantom'], answer: { title: 'Phantom no longer shows Ordinals.', text: 'They are still on Bitcoin. Read this before you send any.', links: [{ label: 'What to do', path: '/guides/ordinals-left-in-phantom/' }] } },
  { words: ['leather'], answer: { title: 'Leather no longer shows Ordinals, Runes or Stamps.', text: 'They are still on Bitcoin. Read this before you send any.', links: [{ label: 'What to do', path: '/guides/leather-dropped-ordinals-runes-stamps/' }] } },
  { words: ['quantum'], answer: { title: 'No need to move your Ordinals yet.', text: 'Bitcoin has no quantum-safe address so far. Anyone who offers you one is probably a scammer.', links: [{ label: 'Read why', path: '/guides/ordinals-and-quantum/' }] } },
  { words: ['corretora', 'sacar', 'saque'], answer: { title: 'Envie primeiro um valor pequeno.', links: [{ label: 'Ver os sete passos', path: '/guides/tirar-bitcoin-da-corretora/' }] } },
  { words: ['exchange', 'exchanges', 'coinbase', 'binance', 'kraken'], answer: { title: 'Send a small amount first.', text: 'Then the rest, once the test has arrived.', links: [{ label: 'See the seven steps', path: '/guides/move-bitcoin-off-an-exchange/' }] } },
  { words: ['zcash nft', 'zec nft'], answer: { title: 'Zcash has two kinds of collectibles.', text: 'Your wallet may show neither.', links: [{ label: 'Find yours', path: '/guides/zcash-nft-not-in-wallet/' }] } },
  { words: ['sapling'], answer: { title: 'Zcash may pause Sapling withdrawals.', links: [{ label: 'Check your ZEC', path: '/guides/zcash-sapling-pause/' }] } },
  { words: ['shielded'], answer: { title: 'The Shielded Wallet is not ready to use.', text: 'It cannot send, receive or hold anything today.', links: [{ label: 'Read more', path: '/products/wallet/shielded-wallet/' }] } },
  { words: ['scout'], answer: { title: 'Bitmap Scout is a Chrome helper for Bitmap.', links: [{ label: 'Read the guide', path: '/products/bitmap-universe/scout/' }] } },
  { words: ['studio', 'blender', 'bmu'], answer: { title: 'Bitmap Studio builds 3D worlds on your computer.', links: [{ label: 'Read the guide', path: '/products/bitmap-universe/studio/' }] } },
  { words: ['chrome', 'extension'], answer: { title: 'You can add Universe Wallet to Chrome.', apps: [{ id: 'wallet', does: 'Or use it in any browser, with nothing to install' }], links: [{ label: 'Set it up in Chrome', path: '/products/wallet/chrome-extension/' }] } },
  { words: ['seed', 'recovery phrase', '12 words', 'twelve words', 'private key', 'private keys', 'scam', 'scammed', 'hacked', 'stolen', 'phishing', 'safe', 'safety'], answer: { title: 'Never share your 12 words.', text: 'Nobody from Universe will ever ask for them.', links: [{ label: 'Stay safe', path: '/start/safety/' }, { label: 'Talk to us', path: '/support/' }] } },
  { words: ['disappeared', 'disappear', 'vanished', 'gone', 'missing', 'lost', 'stopped showing', 'not showing', 'cant see', 'can t see'], answer: { title: 'It is probably still there.', text: 'Some wallets stopped showing art and tokens. Send nothing until you have checked.', links: [{ label: 'What to do', path: '/guides/my-wallet-stopped-showing-my-ordinals/' }, { label: 'Talk to us', path: '/support/' }] } },
  { words: ['down', 'offline', 'status', 'outage', 'broken', 'working'], answer: { title: 'See which apps are online.', links: [{ label: 'Check now', path: '/status/live/' }, { label: 'Talk to us', path: '/support/' }] } },
  { words: ['api', 'apis', 'sdk', 'developer', 'developers', 'mcp'], answer: { title: 'Build with Universe.', text: 'APIs, wallet connection and AI agents.', links: [{ label: 'For developers', path: '/developers/' }] } },
];

const COST = ['fee', 'fees', 'cost', 'costs', 'charge', 'charges', 'expensive', 'royalty', 'royalties'];
const HELP = ['help', 'support', 'contact', 'discord', 'telegram', 'human'];

// Ways people name an app, besides its own name.
const APP_WORDS: Record<string, string[]> = {
  core: ['core', 'marketplace', 'portfolio'],
  wallet: ['wallet', 'web wallet'],
  inscribe: ['inscribe'],
  explorer: ['explorer'],
  stampdex: ['stampdex', 'stamp dex'],
  'bitmap-universe': ['bitmap world', 'bitmap worlds', 'bitmap universe'],
  zordinals: ['zordinals', 'zerdinals', 'zordiscan', 'zkmap'],
};

const spaced = (text: string) => ` ${text.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).join(' ')} `;
const has = (question: string, words: string[]) => words.some((word) => question.includes(` ${word} `));

/** "BRC-20", "brc 20" and "Runes", "rune" each come out the same. */
const fold = (text: string) => text.toLowerCase().replace(/[^a-z0-9]+/g, '').replace(/s$/, '');

/** Every run of one to three words, folded. */
function runs(question: string): Set<string> {
  const words = question.trim().split(' ');
  const out = new Set<string>();
  for (let from = 0; from < words.length; from += 1) {
    for (let length = 1; length <= 3 && from + length <= words.length; length += 1) {
      out.add(fold(words.slice(from, from + length).join('')));
    }
  }
  return out;
}

function findProtocol(question: string, protocols: AskProtocol[]): { protocol: AskProtocol; size: number } | null {
  const said = runs(question.replaceAll(' bitcoin universe ', ' '));
  let best: { protocol: AskProtocol; size: number } | null = null;
  for (const protocol of protocols) {
    for (const name of new Set([protocol.id, protocol.name, ...protocol.names].map(fold))) {
      // "cat" is a pet far more often than a token. Bitcoin itself only counts when nothing else is named.
      if (name === 'cat' || !said.has(name)) continue;
      const size = protocol.id === 'bitcoin' ? 0 : name.length;
      if (!best || size > best.size) best = { protocol, size };
    }
  }
  return best;
}

function findApp(question: string, apps: AskApp[]): { app: AskApp; size: number } | null {
  let best: { app: AskApp; size: number } | null = null;
  for (const app of apps) {
    for (const word of APP_WORDS[app.id] ?? []) {
      if (question.includes(` ${word} `) && (!best || word.length > best.size)) best = { app, size: word.length };
    }
  }
  return best;
}

const and = (names: string[]) => (names.length < 2 ? names.join('') : `${names.slice(0, -1).join(', ')} and ${names.at(-1)}`);

/** Answers from what the apps offer, or null when the pages should be searched. */
export function answer(asked: string, facts: AskFacts): Answer | null {
  const question = spaced(asked);
  const appById = (id: string) => facts.apps.find((app) => app.id === id);
  const about = (protocol: AskProtocol) => ({ label: `About ${protocol.name}`, path: `/protocols/${protocol.id}/` });
  const everyUse = (protocol: AskProtocol) => [
    ...(protocol.own ? [{ id: protocol.own, does: appById(protocol.own)?.does ?? '' }] : []),
    ...Object.entries(protocol.does).map(([id, does]) => ({ id, does })),
  ];

  const page = PAGES.find(({ words }) => has(question, words));
  if (page) return page.answer;

  if (has(question, COST)) {
    const { buyer, seller, making } = facts.fees;
    return {
      title: 'You see the full cost before you confirm.',
      text: `Trading costs ${buyer}% for the buyer and ${seller}% for the seller. Making something costs ${making.toLocaleString('en-US')} sats, however many you make at once. The network fee is extra.`,
      links: [{ label: 'See a real example', path: '/guides/what-it-costs-to-inscribe-a-picture/' }],
    };
  }

  const way = WAYS.find(({ words }) => has(question, words));
  const named = findProtocol(question, facts.protocols);
  const app = findApp(question, facts.apps);

  if (way && named && !(app && app.size > named.size && named.size === 0)) {
    const { protocol } = named;
    let where = Object.keys(protocol.can).filter((id) => way.actions.some((action) => protocol.can[id].includes(action)));
    if (way.apps[0] === 'wallet' && where.includes('wallet')) where = ['wallet'];
    if (where.length > 0) {
      return {
        title: `You can ${way.say(protocol.name)} in ${and(where.map((id) => appById(id)?.name ?? id))}.`,
        text: way.trade && protocol.gated ? 'It may be switched off right now.' : undefined,
        apps: where.map((id) => ({ id, does: appById(id)?.does ?? '' })),
        links: [about(protocol)],
      };
    }
    if (protocol.own) {
      return { title: `${appById(protocol.own)?.name} is the app for ${protocol.name}.`, apps: everyUse(protocol), links: [about(protocol)] };
    }
    const uses = everyUse(protocol);
    return {
      title: `You can't ${way.say(protocol.name)} in our apps.`,
      text: uses.length > 0 ? 'This is what you can do:' : undefined,
      apps: uses,
      links: [about(protocol)],
    };
  }

  if (app && (!named || app.size >= named.size)) {
    const { id, name, does, guide } = app.app;
    return { title: name, picture: id, apps: [{ id, does }], links: guide ? [{ label: 'Read the guide', path: guide }] : [] };
  }

  if (named && !(named.size === 0 && has(question, LOOK_UP))) {
    return { title: named.protocol.name, mark: named.protocol.id, text: named.protocol.says, apps: everyUse(named.protocol), links: [about(named.protocol)] };
  }

  if (way) {
    const apps = way.apps.map((id) => ({ id, does: appById(id)?.does ?? '' }));
    return { title: `You can do that in ${and(way.apps.map((id) => appById(id)?.name ?? id))}.`, apps };
  }

  if (has(question, LOOK_UP)) {
    return { title: 'Look it up in Explorer.', apps: [{ id: 'explorer', does: appById('explorer')?.does ?? '' }] };
  }

  if (has(question, ['bitcoin universe', 'universe'])) {
    return { title: 'Bitcoin Universe is a family of apps for Bitcoin.', links: [{ label: 'See the apps', path: '/' }, { label: 'What it is', path: '/start/what-bitcoin-universe-is/' }] };
  }

  if (has(question, HELP)) return { title: 'Talk to us.', text: 'Discord, Telegram and X.', links: [{ label: 'Get help', path: '/support/' }] };

  return null;
}
