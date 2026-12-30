// How a protocol looks and reads on the portal: its official mark and one plain
// sentence. The marks and the tile behind them follow Core's ProtocolMark, so the
// same protocol looks the same in the app and in its docs. AVM and CAT-721 use the
// mark of the family they belong to. Facts about what can be
// done with a protocol are never written here. They come from the registry.
interface Look {
  /** File in public/images/protocols. Without one, the mark of its chain is drawn. */
  mark?: string;
  /** Light tile for dark marks. Dark is the default. */
  light?: boolean;
  /** The artwork already fills its square. */
  full?: boolean;
  says: string;
}

export const LOOKS: Record<string, Look> = {
  bitcoin: { says: 'The coin and the network everything else here is built on.' },
  ordinals: { mark: 'ordinals.svg', says: 'Art, text and files kept on Bitcoin for good.' },
  brc20: { mark: 'brc20.webp', light: true, says: 'Tokens written on Bitcoin as short text notes.' },
  crc20: { mark: 'crc20.svg', says: 'Tokens on Bitcoin that you hold as a balance.' },
  runes: { mark: 'runes.webp', light: true, says: 'Bitcoin tokens that move like ordinary bitcoin.' },
  runes_native: { mark: 'runes.webp', light: true, says: 'Runes, read straight from our own servers.' },
  stamps: { mark: 'stamps.webp', light: true, says: 'Pictures stored inside Bitcoin for good.' },
  src20: { mark: 'src20.webp', full: true, says: 'The tokens of Bitcoin Stamps.' },
  src101: { mark: 'src20.webp', full: true, says: 'Names kept through Bitcoin Stamps.' },
  atomicals: { mark: 'atomicals.webp', full: true, says: 'Digital objects on Bitcoin: art, names and tokens.' },
  arc20: { mark: 'atomicals.webp', full: true, says: 'Tokens where one token is exactly one satoshi.' },
  atomicals_nft: { mark: 'atomicals.webp', full: true, says: 'One-of-a-kind Atomicals and their collections.' },
  realms: { mark: 'atomicals.webp', full: true, says: 'Top-level names you can own, made with Atomicals.' },
  subrealms: { mark: 'atomicals.webp', full: true, says: 'Names under a Realm, on terms set by that Realm.' },
  avm: { mark: 'atomicals.webp', full: true, says: 'Small programs that run on Atomicals data.' },
  alkanes: { mark: 'alkanes.webp', light: true, says: 'Smart contracts and tokens that run on Bitcoin data.' },
  mezcal: { mark: 'mezcal.svg', says: 'Tokens sent with a short note inside a payment.' },
  tap: { mark: 'tap.webp', says: 'Inscribed tokens that can do more than BRC-20.' },
  tap_doge: { mark: 'tap-doge.svg', says: 'TAP tokens on Dogecoin.' },
  dmt: { mark: 'tap.webp', says: 'Tokens drawn from the data inside Bitcoin blocks.' },
  bitmap: { mark: 'bitmap.webp', full: true, says: 'Own a Bitcoin block as a piece of land.' },
  unat: { mark: 'unat.webp', full: true, says: 'Art drawn by fixed rules, the same for everyone.' },
  names: { mark: 'names.webp', full: true, says: 'Names on Bitcoin. The first valid claim owns it.' },
  block20: { mark: 'block20.svg', says: 'Tokens you can only mint with proof from a block.' },
  dust20: { mark: 'dust20.svg', says: 'Tokens held by the satoshis that carry them.' },
  op_return: { mark: 'op20.svg', says: 'Tokens written in the note field of a payment.' },
  op_names: { mark: 'op-names.svg', says: 'Names written in the note field of a payment.' },
  op_inscriptions: { mark: 'op-inscriptions.svg', says: 'Content written in the note field of a payment.' },
  op_drop: { mark: 'op-drop.svg', says: 'Our own way to carry data on Bitcoin.' },
  drops: { mark: 'drops.svg', says: 'Media and agreements kept on Bitcoin with OP_DROP.' },
  doginals: { mark: 'doginals.svg', says: 'Art, text and files kept on Dogecoin.' },
  drc20: { mark: 'drc20.svg', says: 'Tokens written on Dogecoin as short text notes.' },
  dunes: { says: 'Dogecoin tokens that move like ordinary dogecoin.' },
  cat20: { mark: 'cat20.svg', says: 'Tokens whose rules are checked by the coins themselves.' },
  cat721: { mark: 'cat20.svg', says: 'One-of-a-kind items that follow the CAT-20 rules.' },
  rare_sats: { mark: 'rare-sats.svg', says: 'Single satoshis collected for their rarity.' },
  ordex: { mark: 'ordex.webp', full: true, says: 'An open order format for buying and selling Ordinals.' },
  chainbloom: { says: 'Art grown from chain data. Everyone sees the same picture.' },
  'witness-circles': { says: 'Groups whose members vouch for each other on Bitcoin.' },
  zerdinals: { mark: 'zerdinals.svg', full: true, says: 'Art, text and files kept on Zcash.' },
  zrunes: { mark: 'zrunes.svg', says: 'Tokens that live on Zcash.' },
  absp01: { mark: 'dbtc.webp', full: true, says: 'A fixed-supply token on BNB Smart Chain.' },
};

type Verb = 'Look up' | 'Buy' | 'Sell' | 'Make offers' | 'Send and receive' | 'Make new' | 'Split and combine';

// Registry actions in the words people use. Steps that happen by themselves after a
// trade are left out of the short list. The full list stays under Technical details.
const VERBS: Array<[Verb, string[]]> = [
  ['Look up', ['view', 'discover', 'view-collection', 'view-activity', 'view-transaction', 'read', 'explore']],
  ['Buy', ['buy']],
  ['Sell', ['list']],
  ['Make offers', ['make-offer']],
  ['Make new', ['inscribe', 'deploy', 'mint', 'etch']],
  ['Send and receive', ['send', 'receive', 'transfer']],
  ['Split and combine', ['split', 'combine']],
];

export function verbsFor(actions: string[]): Verb[] {
  return VERBS.filter(([, raw]) => raw.some((action) => actions.includes(action))).map(([verb]) => verb);
}
