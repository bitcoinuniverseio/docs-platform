// Registry consistency. These run in CI so a bad join fails the build instead of
// publishing an Atlas page with empty cells.
import assert from 'node:assert/strict';
import {
  protocols,
  products,
  chains,
  provenance,
  feePolicy,
  validateRegistry,
  protocolsForProduct,
  getProtocol,
  repositoryUrl,
} from '../src/index.js';

let failures = 0;
function check(name, fn) {
  try {
    fn();
    console.log(`ok   ${name}`);
  } catch (error) {
    failures += 1;
    console.error(`FAIL ${name}\n     ${error.message}`);
  }
}

check('registry validates with no problems', () => {
  const problems = validateRegistry();
  assert.deepEqual(problems, [], `problems:\n  ${problems.join('\n  ')}`);
});

check('provenance records an exact Core commit', () => {
  assert.match(provenance.sourceCommit, /^[0-9a-f]{40}$/);
  assert.equal(provenance.repository, 'bitcoinuniverseio/core');
});

check('every chain has at least one protocol', () => {
  for (const chain of chains) {
    const found = protocols.filter((p) => p.chain === chain.id);
    assert.ok(found.length > 0, `chain ${chain.id} has no protocols`);
  }
});

check('capability-backed protocols carry marketplace availability', () => {
  const withMarket = protocols.filter((p) => p.marketplace);
  assert.ok(withMarket.length >= 25, `expected the marketplace registry to be joined, got ${withMarket.length}`);
  for (const p of withMarket) {
    assert.ok(p.marketplace.availability, `${p.id} has no availability`);
    assert.ok(Array.isArray(p.marketplace.actions.supported), `${p.id} has no supported action list`);
  }
});

check('unsupported actions always carry a reason', () => {
  for (const p of protocols) {
    for (const entry of p.marketplace?.actions?.unsupported ?? []) {
      assert.ok(
        entry.reason && entry.reason.length > 10,
        `${p.id}.${entry.action} is unsupported with no usable reason`,
      );
    }
  }
});

check('product protocol lists are derived and non-empty for Core', () => {
  const core = protocolsForProduct('core');
  assert.ok(core.length > 10, `expected Core to expose many protocols, got ${core.length}`);
  for (const { protocol, actions } of core) {
    assert.ok(actions.length > 0, `${protocol.id} listed for Core with no actions`);
  }
});

check('every product points at a documentation repository', () => {
  for (const product of products) {
    assert.match(product.documentationRepository, /^bitcoinuniverseio\//);
  }
});

check('required ecosystem products are present with no retired active domains', () => {
  const ids = new Set(products.map((p) => p.id));
  for (const required of ['core', 'wallet', 'bitmap-universe', 'inscribe', 'stampdex', 'zordinals', 'drops']) {
    assert.ok(ids.has(required), `missing required product ${required}`);
  }
  assert.ok(!ids.has('forked-felines'), 'forked-felines is not a Bitcoin Universe product');
  const protoIds = new Set(protocols.map((p) => p.id));
  for (const removed of ['anima', 'patina', 'tandem']) {
    assert.ok(!protoIds.has(removed), `removed protocol ${removed} must not appear in registry`);
  }
  for (const product of products) {
    const urls = [product.liveUrl, product.documentationSite, ...(product.statusEndpoints ?? [])].filter(Boolean);
    for (const url of urls) {
      assert.ok(!url.includes('zrunes.io'), `retired zrunes.io domain still active in ${product.id}: ${url}`);
      assert.ok(!/forked-?felines/i.test(url), `non-Universe forked-felines URL present in ${product.id}: ${url}`);
    }
  }
  const zord = products.find((p) => p.id === 'zordinals');
  assert.equal(zord.liveUrl, 'https://zordinals.run/');
  assert.equal(zord.documentationSite, 'https://zordinals.run/docs-zerdinals-and-zrunes/');
});

check('read-only protocols never claim a trade action', () => {
  const tradeActions = new Set(['list', 'buy', 'unlist', 'update-listing', 'make-offer', 'accept-offer', 'sell']);
  for (const p of protocols) {
    if (p.marketplace?.availability !== 'read-only') continue;
    for (const { action } of p.marketplace.actions.supported) {
      assert.ok(!tradeActions.has(action), `${p.id} is read-only but claims ${action}`);
    }
  }
});

// The docs once told people for months that Runes could not be traded.
check('Runes can be bought and sold, as in the released Core', () => {
  const runes = getProtocol('runes');
  assert.equal(runes.marketplace.availability, 'enabled');
  const core = runes.surfaces.find((surface) => surface.label === 'Core');
  assert.ok(core.actions.includes('buy') && core.actions.includes('list'));
});

check('no protocol links to a repository that visitors cannot open', () => {
  assert.equal(repositoryUrl('bitcoinuniverseio/core', 'abc'), null);
  assert.equal(repositoryUrl('bitcoinuniverseio/runes'), 'https://github.com/bitcoinuniverseio/runes');
  for (const p of protocols) {
    for (const url of [p.primarySpecification.url, p.primarySpecification.commitUrl]) {
      assert.ok(!url?.includes('github.com/bitcoinuniverseio/core/'), `${p.id} links to ${url}`);
    }
  }
});

// The registry declares a broad action list per surface while the marketplace
// policy is the authority on what is implemented. If the two are published
// unreconciled, a page claims a capability it then denies further down.
check('no surface advertises an action its marketplace policy marks unsupported', () => {
  for (const p of protocols) {
    const policy = p.marketplace;
    if (!policy?.owner || !policy.actions) continue;
    const unsupported = new Set(policy.actions.unsupported.map((entry) => entry.action));
    const ownerLabel = { main: 'Core', wallet: 'Wallet', inscribe: 'Inscribe', stampdex: 'StampDEX' }[
      policy.owner
    ];
    const surface = p.surfaces.find((candidate) => candidate.label === ownerLabel);
    if (!surface) continue;
    for (const action of surface.actions) {
      assert.ok(
        !unsupported.has(action),
        `${p.id} advertises ${action} on ${ownerLabel} but its policy marks it unsupported`,
      );
    }
  }
});

check('read-only protocols expose no trade action on their marketplace surface', () => {
  const trade = new Set(['list', 'buy', 'unlist', 'update-listing', 'make-offer', 'accept-offer', 'sell', 'settle']);
  for (const p of protocols) {
    if (p.marketplace?.availability !== 'read-only') continue;
    const surface = p.surfaces.find((candidate) => candidate.label === 'Core');
    for (const action of surface?.actions ?? []) {
      assert.ok(!trade.has(action), `read-only ${p.id} still shows ${action} on Core`);
    }
  }
});

// The manifest schema decides which protocol ids a repository is allowed to
// declare, and the registry decides which ids the portal keys on. They drifted:
// the schema forbade underscores while eight real ids contain one, so
// op_return, tap_doge and six others could not be declared by any repository at
// all. A repository documenting a protocol it cannot name is a silent gap.
check('every registry protocol id is declarable in a manifest', async () => {
  const { readFileSync } = await import('node:fs');
  const { fileURLToPath } = await import('node:url');
  const path = await import('node:path');
  const here = path.dirname(fileURLToPath(import.meta.url));
  const schemaPath = path.join(
    here,
    '..',
    '..',
    'content-schema',
    'schemas',
    'docs.manifest.schema.json',
  );
  const schema = JSON.parse(readFileSync(schemaPath, 'utf8'));
  const pattern = new RegExp(schema.properties.protocols.items.pattern);
  const rejected = protocols.map((p) => p.id).filter((id) => !pattern.test(id));
  assert.deepEqual(
    rejected,
    [],
    `the manifest schema rejects these registry ids: ${rejected.join(', ')}`,
  );
});

check('every protocol publishes a primarySpecification with revision and lastCheckedAt', () => {
  let pinnedCommitCount = 0;
  for (const p of protocols) {
    assert.ok(p.primarySpecification, `${p.id} missing primarySpecification`);
    assert.match(p.primarySpecification.url, /^https:\/\//, `${p.id} primarySpecification.url must be https`);
    assert.ok(p.primarySpecification.specRevision.length >= 4, `${p.id} missing specRevision`);
    assert.ok(!Number.isNaN(Date.parse(p.primarySpecification.lastCheckedAt)), `${p.id} invalid lastCheckedAt`);
    if (p.primarySpecification.commitHash) {
      pinnedCommitCount += 1;
      assert.match(p.primarySpecification.commitHash, /^[0-9a-f]{40}$/, `${p.id} invalid commitHash`);
      const url = repositoryUrl(p.primarySpecification.repository, p.primarySpecification.commitHash);
      assert.equal(p.primarySpecification.commitUrl, url, `${p.id} has the wrong commitUrl`);
    }
  }
  assert.ok(pinnedCommitCount >= 35, `expected >=35 commit-pinned specs, got ${pinnedCommitCount}`);
});
check('shared fee policy pins single mainnet recipient, 150 bps per side, and flat 1,500 sat mint fee', () => {
  assert.equal(feePolicy.policyVersion, '2026-12-17.1');
  assert.equal(
    feePolicy.policyDigest,
    'sha256:ad383dd42e231c3f739d58fd9ae5085fa51e39661ada6c3bec0cd33c76554a05',
  );
  assert.equal(
    feePolicy.mainnetRecipient.address,
    'bc1p3ns3qgpmyv4j4q00kauvf0xnpg42kf9rc5259n5g3247vhr7yqeqcca3fv',
  );
  assert.equal(feePolicy.trade.buyerBps, 150);
  assert.equal(feePolicy.trade.sellerBps, 150);
  assert.equal(feePolicy.trade.rounding, 'half-up');
  assert.deepEqual(feePolicy.trade.protocolExceptions, []);
  assert.equal(feePolicy.mint.flatFeeSatsPerOperation, 1500);
  assert.equal(feePolicy.mint.multipliesByBatchCount, false);
  assert.deepEqual(feePolicy.mint.protocolExceptions, []);
});

check('ABSP-01 is registered on bsc and linked to its Core capability snapshot', () => {
  const absp = getProtocol('absp01');
  assert.ok(absp, 'missing absp01 protocol in registry');
  assert.equal(absp.chain, 'bsc');
  assert.equal(absp.capability?.id, 'absp01');
  assert.equal(absp.primarySpecification.capabilityCommit, provenance.sourceCommit);
  assert.equal(absp.marketplace, null);
});

if (failures > 0) {
  console.error(`\n${failures} registry check(s) failed.`);
  process.exit(1);
}
console.log('\nregistry: all assertions passed');
