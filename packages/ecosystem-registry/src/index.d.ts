export type MarketplaceAvailability =
  | 'enabled'
  | 'read-only'
  | 'feature-gated'
  | 'feature-gated-testnet-only';

export type MarketplaceMode =
  | 'in-app-execution'
  | 'external-execution'
  | 'read-only'
  | 'psbt-routing-only'
  | 'trade-preview-only'
  | 'live-read-only';

export interface Surface {
  label: string;
  actions: string[];
}

export interface SupportedAction {
  action: string;
  mode: string | null;
  [key: string]: unknown;
}

export interface UnsupportedAction {
  action: string;
  reason: string;
  [key: string]: unknown;
}

export interface MarketplacePolicy {
  availability: MarketplaceAvailability;
  mode: MarketplaceMode;
  owner: string | null;
  featureGate: string | null;
  actions: {
    supported: SupportedAction[];
    unsupported: UnsupportedAction[];
  };
  [key: string]: unknown;
}

export interface PrimarySpecification {
  title: string;
  url: string;
  repository: string | null;
  specRevision: string;
  commitHash: string | null;
  commitUrl: string | null;
  lastCheckedAt: string;
  capabilityCommit: string | null;
  capabilityCheckedAt: string | null;
}

export interface Protocol {
  id: string;
  name: string;
  chain: string;
  carrier: string;
  purpose: string;
  operations: string[];
  repository?: string | null;
  documentationSite?: string | null;
  primarySpecification: PrimarySpecification;
  universeImplementation?: string | null;
  capabilityId?: string | null;
  origin: {
    kind: 'universe-original' | 'universe-view' | 'external';
    creator?: string | null;
    year?: number | null;
    note?: string | null;
  };
  aliases: string[];
  surfaces: Surface[];
  marketplace: MarketplacePolicy | null;
  indexer: {
    primary: string;
    fallbacks: string[];
    mutationGate: string | null;
  } | null;
  confirmation: {
    policy: string;
    listingMinConfirmations?: number | null;
    settlementMinConfirmations?: number | null;
  } | null;
  reorg: {
    policy: string;
    automaticReconciliation?: boolean;
  } | null;
  freshness: {
    policy: string;
    enforced?: boolean;
    maxLagBlocks?: number | null;
    maxObservationAgeMs?: number | null;
  } | null;
  sourceOfTruth: unknown;
  ownershipModel: unknown;
  decimals: unknown;
  [key: string]: unknown;
}

export interface Product {
  id: string;
  legacyIds?: string[];
  name: string;
  tagline: string;
  role: string;
  category?: string;
  availability?: string;
  aliases?: string[];
  audiences: string[];
  documentationRepository: string;
  documentationSite: string;
  sourceRepository: string;
  sourceVisibility: string;
  liveUrl: string | null;
  chromeWebStoreUrl?: string | null;
  statusEndpoints: string[];
  chains: string[];
  capabilitySurface?: keyof typeof SURFACE_LABELS | null;
  [key: string]: unknown;
}

export interface Chain {
  id: string;
  name: string;
  ticker: string;
  networks: string[];
  blockTargetMinutes: number;
  dataCarriers: string[];
  [key: string]: unknown;
}

export interface Provenance {
  repository: string;
  sourceCommit: string;
  [key: string]: unknown;
}

export interface FeePolicy {
  schemaVersion: number;
  policyVersion: string;
  policyDigest: string;
  sourceLocation: string;
  mainnetRecipient: { caip2: string; address: string; scriptPubKey: string };
  testnetRecipient: { caip2: string; address: string; scriptPubKey: string };
  historicalRecipients: Array<{
    network: string;
    address: string;
    scriptPubKey: string;
    formerScope: string[];
    retiredAt: string;
    note: string;
  }>;
  trade: {
    buyerBps: number;
    sellerBps: number;
    denominator: number;
    rounding: string;
    formula: string;
    protocolExceptions: string[];
  };
  mint: {
    flatFeeSatsPerOperation: number;
    appliesPerLogicalOperation: boolean;
    multipliesByBatchCount: boolean;
    protocolExceptions: string[];
  };
  goldenVectors: {
    trade: Array<Record<string, string>>;
    mint: Array<Record<string, unknown>>;
  };
}

export const provenance: Provenance;
export const chains: Chain[];
export const products: Product[];
export const protocols: Protocol[];
export const feePolicy: FeePolicy;

export const SURFACE_LABELS: {
  readonly main: 'Core';
  readonly wallet: 'Wallet';
  readonly inscribe: 'Inscribe';
  readonly stampdex: 'StampDEX';
};

export const AVAILABILITY_LABELS: Record<
  MarketplaceAvailability,
  { readonly label: string; readonly summary: string }
>;

export const MODE_LABELS: Record<MarketplaceMode, string>;

export const NOT_PUBLIC: Readonly<Record<string, string>>;
export function repositoryUrl(repository: string | null | undefined, commit?: string | null): string | null;
export function getProtocol(id: string): Protocol | null;
export function protocolsByChain(chainId: string): Protocol[];
export function getProduct(id: string): Product | null;
export function getChain(id: string): Chain | null;
export function protocolsForProduct(
  productId: string,
): Array<{ protocol: Protocol; actions: string[] }>;
export function protocolsWithSites(): Protocol[];
export function validateRegistry(): string[];
