import {
  CRITERION_BANNER,
  correctTarget,
  criterionForTier,
  slotIndexForTrait,
  slotLabels,
  traitForCriterion,
} from '../src/game/rules';
import type { Relic } from '../src/game/types';

const relic: Relic = {
  id: 1,
  material: 'JADE',
  crest: 'FALCON',
  era: 'ANCIENT',
  spriteIndex: 2,
  cracks: [],
  obscured: false,
  forged: false,
};

describe('relic identification', () => {
  it('rotates the sorting criterion with the exhibit tier', () => {
    expect(criterionForTier(1)).toBe('MATERIAL');
    expect(criterionForTier(2)).toBe('CREST');
    expect(criterionForTier(3)).toBe('ERA');
    expect(criterionForTier(4)).toBe('MATERIAL');
  });

  it('names the banner for every criterion', () => {
    expect(CRITERION_BANNER.MATERIAL).toBe('SORT BY MATERIAL');
    expect(CRITERION_BANNER.CREST).toBe('SORT BY CREST');
    expect(CRITERION_BANNER.ERA).toBe('SORT BY ERA');
  });

  it('reads the trait that the active criterion asks for', () => {
    expect(traitForCriterion(relic, 'MATERIAL')).toBe('JADE');
    expect(traitForCriterion(relic, 'CREST')).toBe('FALCON');
    expect(traitForCriterion(relic, 'ERA')).toBe('ANCIENT');
  });

  it('maps each trait onto one of the three visible cabinets', () => {
    expect(slotLabels('MATERIAL')).toEqual(['GOLD', 'SILVER', 'JADE']);
    expect(slotIndexForTrait('MATERIAL', 'JADE')).toBe(2);
    expect(slotIndexForTrait('CREST', 'FALCON')).toBe(2);
    expect(slotIndexForTrait('ERA', 'ANCIENT')).toBe(0);
  });

  it('resolves the cabinet a genuine relic belongs to', () => {
    expect(correctTarget(relic, 'MATERIAL')).toEqual({ kind: 'cabinet', slot: 2 });
    expect(correctTarget(relic, 'ERA')).toEqual({ kind: 'cabinet', slot: 0 });
  });
});
