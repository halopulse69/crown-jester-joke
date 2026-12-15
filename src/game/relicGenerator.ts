import { MAX_CRACKS, MAX_GEN_ATTEMPTS, MIN_CRACKS } from '../constants/config';
import { createRng } from './rng';
import type { Rng } from './rng';
import { CRESTS, ERAS, MATERIALS, criterionForTier, slotIndexForTrait, traitForCriterion } from './rules';
import { tierChances } from './tiers';
import type { Crack, Relic } from './types';

// sprite_5 is the jester bell-cap face, sprite_4 the bronze seal (see src/assets).
const FORGERY_SPRITE_INDEX = 4;
const SEAL_SPRITE_INDEX = 3;

function makeCracks(rng: Rng, startId: number): Crack[] {
  const count = rng.range(MIN_CRACKS, MAX_CRACKS);
  const cracks: Crack[] = [];
  for (let i = 0; i < count; i += 1) {
    const x1 = 0.2 + rng.next() * 0.25;
    const y1 = 0.18 + rng.next() * 0.3;
    const x2 = x1 + 0.18 + rng.next() * 0.3;
    const y2 = y1 + 0.2 + rng.next() * 0.34;
    cracks.push({
      id: startId + i,
      x1,
      y1,
      x2: Math.min(0.92, x2),
      y2: Math.min(0.9, y2),
      mended: false,
    });
  }
  return cracks;
}

function spriteFor(rng: Rng, materialIndex: number, forged: boolean, tier: number): number {
  if (forged) {
    return FORGERY_SPRITE_INDEX;
  }
  // The bronze seal joins the collection once the second exhibit tier opens.
  if (tier >= 2 && rng.chance(0.28)) {
    return SEAL_SPRITE_INDEX;
  }
  return materialIndex;
}

function build(rng: Rng, tier: number, id: number): Relic {
  const chances = tierChances(tier);
  const materialIndex = rng.int(MATERIALS.length);
  const forged = rng.chance(chances.forged);
  const damaged = rng.chance(chances.damaged);
  // A forgery never shows its sorting trait — only a flip exposes the bell-cap.
  const obscured = forged || rng.chance(chances.obscured);
  return {
    id,
    material: MATERIALS[materialIndex],
    crest: CRESTS[rng.int(CRESTS.length)],
    era: ERAS[rng.int(ERAS.length)],
    spriteIndex: spriteFor(rng, materialIndex, forged, tier),
    cracks: damaged ? makeCracks(rng, id * 10) : [],
    obscured,
    forged,
  };
}

/** The relic must be filable: its trait maps to a visible cabinet, or it is a forgery. */
export function isSolvable(relic: Relic, tier: number): boolean {
  if (relic.forged) {
    return true;
  }
  const criterion = criterionForTier(tier);
  const slot = slotIndexForTrait(criterion, traitForCriterion(relic, criterion));
  return slot >= 0 && slot <= 2;
}

/** The guarantee, never the game: a plain, readable, genuine relic. */
export function fallbackRelic(id: number): Relic {
  return {
    id,
    material: 'GOLD',
    crest: 'LION',
    era: 'ROYAL',
    spriteIndex: 0,
    cracks: [],
    obscured: false,
    forged: false,
  };
}

export function nextRelic(rng: Rng, tier: number, id: number): Relic {
  for (let attempt = 0; attempt < MAX_GEN_ATTEMPTS; attempt += 1) {
    const relic = build(rng, tier, id);
    if (isSolvable(relic, tier)) {
      return relic;
    }
  }
  return fallbackRelic(id);
}

/** Convenience for tests and tooling: a reproducible relic straight from a seed. */
export function relicFromSeed(seed: number, tier: number, id: number): Relic {
  return nextRelic(createRng(seed), tier, id);
}
