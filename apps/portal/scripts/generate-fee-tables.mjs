import assert from 'node:assert/strict';
import { readFileSync, writeFileSync } from 'node:fs';
import { feePolicy as policy } from '@universe/ecosystem-registry';

const file = new URL('../src/content/docs/standards/fees-and-protocol-standard.md', import.meta.url);
const source = readFileSync(file, 'utf8');
let result = source;
const code = value => '`' + value + '`';
const sats = value => code(BigInt(value).toLocaleString('en-US'));
function table(header, rows) {
  const start = result.indexOf('| ' + header);
  assert.ok(start >= 0, header);
  const body = result.indexOf('\n', result.indexOf('\n', start) + 1) + 1;
  const end = result.indexOf('\n\n', body);
  assert.ok(body > start && end > body);
  result = result.slice(0, body) + rows.map(row => '| ' + row.join(' | ') + ' |').join('\n') + result.slice(end);
}

// Changes to the policy require reviewing the explanatory prose as well.
assert.ok(source.includes('**Policy version:** ' + code(policy.policyVersion)));
assert.ok(source.includes('**Policy digest:** ' + code(policy.policyDigest)));
assert.equal(policy.trade.buyerBps, 150);
assert.equal(policy.trade.sellerBps, 150);
assert.equal(policy.mint.flatFeeSatsPerOperation, 1500);
const recipient = (network, role, entry) =>
  ['**' + network + '**', role, code(entry.address), code(entry.scriptPubKey)];
table('Network', [
  recipient('Bitcoin Mainnet', 'Active standard recipient (all protocols)', policy.mainnetRecipient),
  recipient('Bitcoin Testnet / Signet', 'Isolated test recipient', policy.testnetRecipient),
  ...policy.historicalRecipients.map(r => recipient('Bitcoin Mainnet (Retired)', 'Historical receipts only', r)),
]);

const fields = ['grossPriceSats', 'buyerServiceFeeSats', 'sellerServiceFeeSats',
  'totalBuyerPaysSats', 'netSellerProceedsSats', 'universeTradeRevenueSats'];
const trades = policy.goldenVectors.trade;
const notes = {
  100000: 'Reference vector',
  10100: 'Half-sat tie. Reject the standalone 304-sat P2TR output as dust.',
  11000: 'Exact P2TR standard minimum output',
  2100000000000000: 'Use BigInt for the intermediate product',
};
const tie = trades.find(t => BigInt(t.grossPriceSats) === 10100n);
table('Gross Price', [
  ...trades.map(t => [...fields.map(k => sats(t[k])), notes[t.grossPriceSats] ?? 'Single fill']),
  ['Sweep `[10,100, 10,100]`', ...fields.slice(1).map(k => sats(BigInt(tie[k]) * 2n)),
    'Round each fill separately. Rounding the combined price would give `606`.'],
]);

const mint = policy.goldenVectors.mint;
const independent = mint.find(m => m.operation === 'two_independent_ops');
const closed = mint.find(m => m.operation === 'dbtc_fixed_supply_mint');
assert.equal(closed.rejectedCode, 'fixed_supply');
assert.equal(BigInt(closed.universeFeeSats), 0n);
table('Operation Scenario', [
  ...[1, 2, 100, 1000, 1001].map(count => {
    const fee = policy.mint.flatFeeSatsPerOperation;
    const vector = mint.find(m => m.mintCount === count && !m.rejectedCode);
    if (vector) assert.equal(BigInt(vector.universeFeeSats), BigInt(fee));
    return ['One authorized operation', sats(count), sats(fee) + ' sats'];
  }),
  ['Two independently authorized mint operations', '`1 + 1` (2 ops)', sats(independent.universeFeeSats) + ' sats'],
  ['Read, quote, estimate, transfer, or non-mint inscription', 'Any', '`0` sats'],
  ['Existing `DBTC` fixed-supply check or blocked mint', 'Any', sats(closed.universeFeeSats) + ' sats (rejected with ' + code(closed.rejectedCode) + ')'],
]);

if (process.argv.includes('--check')) {
  assert.ok(result === source, 'Run node scripts/generate-fee-tables.mjs in apps/portal');
} else {
  writeFileSync(file, result);
}
