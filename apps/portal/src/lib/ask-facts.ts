// The registry and the app list in the shape the Ask page needs.
import { protocols, feePolicy } from '@universe/ecosystem-registry';
import { APPS, appForSurface } from './apps.ts';
import { LOOKS, verbsFor } from './protocol-looks.ts';
import type { AskFacts } from './ask.ts';

const sentence = (words: string[]) => words.map((word, i) => (i === 0 ? word : word.toLowerCase())).join(', ');

export const askFacts: AskFacts = {
  apps: APPS.map(({ id, name, does, url, docs, picture }) => ({ id, name, does, url, guide: docs, picture })),
  protocols: protocols.map((p) => {
    const offers = p.surfaces.flatMap((surface) => {
      const app = appForSurface(surface.label);
      return app && verbsFor(surface.actions).length > 0 ? [{ id: app.id, actions: surface.actions }] : [];
    });
    return {
      id: p.id,
      name: p.name,
      names: p.aliases,
      says: LOOKS[p.id].says,
      mark: { file: LOOKS[p.id].mark ?? `chain-${p.chain}.svg`, light: Boolean(LOOKS[p.id].light), full: Boolean(LOOKS[p.id].full) },
      own: p.chain === 'zcash' ? 'zordinals' : p.id === 'bitmap' ? 'bitmap-universe' : null,
      can: Object.fromEntries(offers.map(({ id, actions }) => [id, actions])),
      does: Object.fromEntries(offers.map(({ id, actions }) => [id, sentence(verbsFor(actions))])),
      gated: p.marketplace?.availability === 'feature-gated',
    };
  }),
  fees: {
    buyer: feePolicy.trade.buyerBps / 100,
    seller: feePolicy.trade.sellerBps / 100,
    making: feePolicy.mint.flatFeeSatsPerOperation,
  },
};
