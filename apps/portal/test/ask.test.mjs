// The Ask page must answer what people ask, and never say no to something our apps do.
import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { answer } from '../src/lib/ask.ts';
import { askFacts } from '../src/lib/ask-facts.ts';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const ask = (question) => answer(question, askFacts);
const says = (question, title, apps) => {
  const got = ask(question);
  assert.equal(got?.title, title, question);
  if (apps) assert.deepEqual((got.apps ?? []).map((app) => app.id), apps, question);
};

says('How do I sell an ordinal?', 'You can sell Ordinals in Core.', ['core']);
says('sell brc 20', 'You can sell BRC-20 in Core.', ['core']);
says('can I trade stamps', 'You can buy Bitcoin Stamps in StampDEX.', ['stampdex']);
says('make an offer on a realm', 'You can make offers on Realms in Core.', ['core']);
says('mint runes', 'You can make Runes in Inscribe.', ['inscribe']);
says('How do I send bitcoin?', 'You can send and receive Bitcoin in Universe Wallet.', ['wallet']);
says('Can I sell a Rune in Core?', 'You can sell Runes in Core.', ['core']);
says('sell dust-20', "You can't sell DUST-20 in our apps.");
says('What are Runes?', 'Runes');
says('what is zordinals', 'Zordinals', ['zordinals']);
says('how do I set up a wallet', 'Universe Wallet', ['wallet']);
says('create a wallet', 'Universe Wallet', ['wallet']);
says('inscribe my cat picture', 'Inscribe');
says('sell my art', 'You can do that in Core and StampDEX.', ['core', 'stampdex']);
says('What does it cost?', 'You see the full cost before you confirm.');
says('is stampdex down', 'See which apps are online.');
says('someone asked for my 12 words', 'Never share your 12 words.');
says('my transaction is stuck', 'Look it up in Explorer.', ['explorer']);
says('are my ordinals on a ledger safe', 'Ledger fixed a flaw in December 2026.');
says('ordinals stuck in phantom', 'Phantom no longer shows Ordinals.');
says('my ordinals disappeared', 'It is probably still there.');
says('are my ordinals safe from quantum computers', 'No need to move your Ordinals yet.');
says('move bitcoin off an exchange', 'Send a small amount first.');
says('my wallet does not show my zcash nft', 'Zcash has two kinds of collectibles.');
says('I lost my 12 words', 'Never share your 12 words.');
assert.equal(ask('qwerty zxcvb'), null);

// Every protocol answers by name, and an answer never denies what an app offers.
const ways = { sell: 'list', buy: 'buy' };
for (const protocol of askFacts.protocols) {
  assert.ok(ask(protocol.name), `${protocol.name} has no answer`);
  for (const [verb, action] of Object.entries(ways)) {
    const offered = Object.values(protocol.can).some((actions) => actions.includes(action));
    const got = ask(`${verb} ${protocol.name}`);
    assert.equal(got.title.startsWith(`You can ${verb} `), offered, `${verb} ${protocol.name}: ${got.title}`);
  }
}

// Every page an answer links to exists.
const exists = (link) => {
  if (link === '/' || /^\/protocols\/[^/]+\/$/.test(link)) return true;
  const page = link.replace(/^\/|\/$/g, '');
  return ['.md', '.mdx', '/index.md', '/index.mdx'].some((end) => existsSync(path.join(root, 'src/content/docs', page + end)))
    || ['.astro', '/index.astro'].some((end) => existsSync(path.join(root, 'src/pages', page + end)))
    || (/^products\/[^/]+$/.test(page) && existsSync(path.join(root, 'src/pages/products/[id].astro')));
};
const questions = ['shielded', 'ledger', 'phantom', 'leather', 'sapling', 'missing', 'quantum', 'exchange', 'corretora', 'zcash nft', 'scout', 'studio', 'chrome', 'safe', 'down', 'api', 'fees', 'help', 'universe', ...askFacts.apps.map((app) => app.name), ...askFacts.protocols.map((p) => p.name)];
for (const question of questions) {
  for (const { path: link } of ask(question)?.links ?? []) assert.ok(exists(link), `${question} links to a missing page: ${link}`);
}
console.log('ask answers: ok');
