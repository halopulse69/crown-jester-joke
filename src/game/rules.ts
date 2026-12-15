import type { Crest, Criterion, Era, Material, Relic, Target } from './types';

export const MATERIALS: Material[] = ['GOLD', 'SILVER', 'JADE'];
export const CRESTS: Crest[] = ['LION', 'ROSE', 'FALCON'];
export const ERAS: Era[] = ['ANCIENT', 'ROYAL', 'MODERN'];

const CRITERION_ORDER: Criterion[] = ['MATERIAL', 'CREST', 'ERA'];

/** Tier 1 sorts by material, 2 by crest, 3 by era, then the cycle repeats. */
export function criterionForTier(tier: number): Criterion {
  const index = (Math.max(1, tier) - 1) % CRITERION_ORDER.length;
  return CRITERION_ORDER[index];
}

export function slotLabels(criterion: Criterion): string[] {
  if (criterion === 'CREST') {
    return CRESTS.slice();
  }
  if (criterion === 'ERA') {
    return ERAS.slice();
  }
  return MATERIALS.slice();
}

export function traitForCriterion(relic: Relic, criterion: Criterion): string {
  if (criterion === 'CREST') {
    return relic.crest;
  }
  if (criterion === 'ERA') {
    return relic.era;
  }
  return relic.material;
}

export function slotIndexForTrait(criterion: Criterion, trait: string): number {
  return slotLabels(criterion).indexOf(trait);
}

/** Forgeries belong in the jester trunk; everything else in its labelled cabinet. */
export function correctTarget(relic: Relic, criterion: Criterion): Target {
  if (relic.forged) {
    return { kind: 'trunk' };
  }
  const slot = slotIndexForTrait(criterion, traitForCriterion(relic, criterion));
  return { kind: 'cabinet', slot };
}

export function sameTarget(a: Target, b: Target): boolean {
  if (a.kind !== b.kind) {
    return false;
  }
  if (a.kind === 'cabinet' && b.kind === 'cabinet') {
    return a.slot === b.slot;
  }
  return true;
}

export function isBroken(relic: Relic): boolean {
  return relic.cracks.some(function (crack) {
    return !crack.mended;
  });
}

export const CRITERION_BANNER: Record<Criterion, string> = {
  MATERIAL: 'SORT BY MATERIAL',
  CREST: 'SORT BY CREST',
  ERA: 'SORT BY ERA',
};

export const SLIP_REASONS = {
  broken: 'STILL BROKEN',
  wrongCabinet: 'WRONG CABINET',
  realRelic: 'THAT ONE IS REAL',
  fakeFiled: 'THAT ONE IS A FAKE',
};
