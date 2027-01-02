// The ecosystem registry: one join of the narrative protocol data, the product
// list, the chain definitions, and the capability snapshot generated from Core.
//
// Every catalog page on the portal reads from here, so the Protocol Atlas and the
// product pages cannot drift apart: they are two views of the same records.

import capabilitySnapshot from '../data/capability-snapshot.json' with { type: 'json' };
import protocolData from '../data/protocols.json' with { type: 'json' };
import productData from '../data/products.json' with { type: 'json' };
import chainData from '../data/chains.json' with { type: 'json' };
import docsHealth from '../data/docs-health.json' with { type: 'json' };

const healthByRepo = new Map(docsHealth.repositories.map((row) => [row.repository, row]));
import feePolicyData from '../data/fee-policy.json' with { type: 'json' };

export const provenance = capabilitySnapshot.provenance;
export const chains = chainData.chains;
export const products = productData.products;
export const feePolicy = feePolicyData;

const capabilities = capabilitySnapshot.protocols;

/** In the Core registry, but shown to nobody yet. The docs leave them out until an app has them. */
export const NOT_PUBLIC = {
  rpow: 'Switched off in Core, and no app has a page for it (checked 30 December 2026).',
};

const closed = new Set(
  productData.products.filter((p) => p.sourceVisibility === 'private').map((p) => p.sourceRepository),
);

/** Link to a repository, or null when visitors would get an error page there. */
export function repositoryUrl(repository, commit) {
  if (!repository || closed.has(repository)) return null;
  return `https://github.com/${repository}${commit ? `/commit/${commit}` : ''}`;
}

/** Maps a capability surface key to the product name a reader recognises. */
export const SURFACE_LABELS = {
  main: 'Core',
  wallet: 'Wallet',
  inscribe: 'Inscribe',
  stampdex: 'StampDEX',
};

/** How we describe each marketplace availability value to a reader. */
export const AVAILABILITY_LABELS = {
  enabled: {
    label: 'Enabled',
    summary: 'Implemented and reachable in the product, subject to live status.',
  },
  'read-only': {
    label: 'Read only',
    summary: 'You can see this protocol in the product. No trade action is implemented.',
  },
  'feature-gated': {
    label: 'Feature gated',
    summary: 'Implemented, but switched off unless an operator enables the gate.',
  },
  'feature-gated-testnet-only': {
    label: 'Feature gated, testnet only',
    summary: 'Implemented for testnet behind a gate. Not available on mainnet.',
  },
};

/** How we describe each execution mode. */
export const MODE_LABELS = {
  'in-app-execution': 'Built and executed inside Universe products',
  'external-execution': 'Executed through an external venue or protocol service',
  'read-only': 'Read paths only',
  'psbt-routing-only': 'Routes signed transactions; never broadcasts a settlement',
  'trade-preview-only': 'Preview only; no executable trade',
  'live-read-only': 'Live read paths only',
};

/**
 * A protocol declares a broad action list per surface, but the marketplace policy
 * is the authority on which of those actions are actually implemented. DUST-20, for
 * example, declares the full marketplace action list on the Core surface while its
 * policy marks every trade action unsupported. Publishing the declared list would
 * claim a capability the same page then denies, so the marketplace surface is
 * narrowed to the actions the policy confirms.
 */
function resolveSurfaces(capability) {
  if (!capability) return [];
  const policy = capability.marketplace;
  const supported = policy?.actions?.supported
    ? new Set(policy.actions.supported.map((entry) => entry.action))
    : null;

  return Object.entries(capability.surfaces ?? {})
    .map(([key, surface]) => {
      // Only the surface that owns the marketplace policy is constrained by it.
      // Wallet and Inscribe actions are creation and custody paths, not trades.
      if (!supported || !policy?.owner || key !== policy.owner) return surface;
      const actions = surface.actions.filter((action) => supported.has(action));
      return { ...surface, actions };
    })
    .filter((surface) => surface.actions.length > 0);
}


function resolvePrimarySpecification(entry, capability) {
  const explicit = entry.primarySpecification ?? null;
  const repo = explicit?.repository ?? entry.repository ?? null;
  const healthRow = repo ? (healthByRepo.get(repo) ?? null) : null;
  const commitHash = explicit?.commitHash ?? healthRow?.commit ?? null;
  const sourceRef = healthRow?.sourceRef ?? null;
  const specRevision =
    explicit?.specRevision ??
    (commitHash
      ? (sourceRef ? `${sourceRef}@${commitHash.slice(0, 12)}` : commitHash.slice(0, 12))
      : null);
  const url =
    explicit?.url ??
    entry.documentationSite ??
    healthRow?.documentationUrl ??
    (repo ? `https://github.com/${repo}` : null);
  const commitUrl = commitHash ? repositoryUrl(repo, commitHash) : null;
  const lastCheckedAt =
    explicit?.lastCheckedAt ??
    healthRow?.lastVerified ??
    healthRow?.commitTimestamp ??
    docsHealth.generatedAt ??
    provenance.registryCommittedAt;

  return {
    title: explicit?.title ?? `${entry.name} Specification`,
    url,
    repository: repo,
    specRevision,
    commitHash,
    commitUrl,
    lastCheckedAt,
    capabilityCommit: capability ? provenance.sourceCommit : null,
    capabilityCheckedAt: capability ? provenance.registryCommittedAt : null,
  };
}

function joinProtocol(entry) {
  const capability = entry.capabilityId ? (capabilities[entry.capabilityId] ?? null) : null;
  return {
    ...entry,
    primarySpecification: resolvePrimarySpecification(entry, capability),
    capability,
    // A protocol is "supported somewhere" only if the product code says so.
    surfaces: resolveSurfaces(capability),
    marketplace: capability?.marketplace ?? null,
    indexer: capability?.indexer ?? null,
    confirmation: capability?.confirmation ?? null,
    reorg: capability?.reorg ?? null,
    freshness: capability?.freshness ?? null,
    sourceOfTruth: capability?.sourceOfTruth ?? null,
    ownershipModel: capability?.ownershipModel ?? null,
    decimals: capability?.decimals ?? null,
    aliases: capability?.aliases ?? [],
  };
}

export const protocols = protocolData.protocols.map(joinProtocol);

export function getProtocol(id) {
  return protocols.find((p) => p.id === id) ?? null;
}

export function protocolsByChain(chainId) {
  return protocols.filter((p) => p.chain === chainId);
}

export function getProduct(id) {
  return (
    products.find(
      (p) => p.id === id || (Array.isArray(p.legacyIds) && p.legacyIds.includes(id)),
    ) ?? null
  );
}

export function getChain(id) {
  return chains.find((c) => c.id === id) ?? null;
}

/**
 * Protocols a product exposes, derived from the capability snapshot rather than
 * from a hand-maintained list, with the actions that product implements.
 */
export function protocolsForProduct(productId) {
  const product = getProduct(productId);
  if (!product?.capabilitySurface) return [];
  const surface = product.capabilitySurface;
  return protocols
    .map((protocol) => {
      // Read from the resolved surfaces so a product page can never advertise an
      // action the protocol's own policy marks unsupported.
      const match = protocol.surfaces.find(
        (candidate) => candidate.label === SURFACE_LABELS[surface],
      );
      return match ? { protocol, actions: match.actions } : null;
    })
    .filter(Boolean);
}

/** Every protocol that has a documentation site of its own. */
export function protocolsWithSites() {
  return protocols.filter((p) => p.documentationSite);
}

/**
 * Consistency checks the build runs so a broken join fails the build rather than
 * publishing a page that quietly says nothing.
 */
export function validateRegistry() {
  const problems = [];
  const chainIds = new Set(chains.map((c) => c.id));
  const seen = new Set();

  for (const p of protocols) {
    if (seen.has(p.id)) problems.push(`duplicate protocol id: ${p.id}`);
    seen.add(p.id);
    if (!chainIds.has(p.chain)) problems.push(`protocol ${p.id} has unknown chain ${p.chain}`);
    if (p.capabilityId && !capabilities[p.capabilityId]) {
      problems.push(`protocol ${p.id} points at missing capability ${p.capabilityId}`);
    }
    if (!p.purpose || p.purpose.length < 20) {
      problems.push(`protocol ${p.id} has no usable purpose statement`);
    }
    const spec = p.primarySpecification;
    if (!spec || typeof spec.url !== 'string' || !spec.url.startsWith('https://')) {
      problems.push(`protocol ${p.id} has no primarySpecification.url`);
    }
    if (!spec?.specRevision || spec.specRevision.length < 4) {
      problems.push(`protocol ${p.id} has no primarySpecification.specRevision`);
    }
    if (!spec?.lastCheckedAt || Number.isNaN(Date.parse(spec.lastCheckedAt))) {
      problems.push(`protocol ${p.id} has invalid primarySpecification.lastCheckedAt`);
    }
    if (spec?.commitHash) {
      if (!/^[0-9a-f]{40}$/.test(spec.commitHash)) {
        problems.push(`protocol ${p.id} has malformed primarySpecification.commitHash`);
      }
      const closedSource = closed.has(spec.repository) && spec.commitUrl === null;
      if (!closedSource && !spec.commitUrl?.endsWith(`/commit/${spec.commitHash}`)) {
        problems.push(`protocol ${p.id} has missing or mismatched primarySpecification.commitUrl`);
      }
    }
  }

  // Every capability in the snapshot must be represented in the Atlas, or the
  // Atlas is silently hiding something the product supports.
  for (const id of Object.keys(capabilities)) {
    if (!NOT_PUBLIC[id] && !protocols.some((p) => p.capabilityId === id)) {
      problems.push(`capability ${id} exists in Core but has no Atlas entry`);
    }
  }

  const seenProducts = new Set();
  for (const product of products) {
    if (seenProducts.has(product.id)) {
      problems.push(`duplicate product id: ${product.id}`);
    }
    seenProducts.add(product.id);
    if (!Array.isArray(product.chains) || product.chains.length === 0) {
      problems.push(`product ${product.id} declares no chains`);
    } else {
      for (const chainId of product.chains) {
        if (!chainIds.has(chainId)) {
          problems.push(`product ${product.id} has unknown chain ${chainId}`);
        }
      }
    }
  }

  return problems;
}
