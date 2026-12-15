import { BASE_CHANCE, CHANCE_CAP, MAX_TIER, TIER_STEP } from '../src/constants/config';
import { createRng } from '../src/game/rng';
import { createRound, fileRelic } from '../src/game/round';
import { isSolvable, relicFromSeed } from '../src/game/relicGenerator';
import { criterionForTier } from '../src/game/rules';
import { rankTitle, tierChances, tierForCorrect } from '../src/game/tiers';
import type { Relic, RoundState } from '../src/game/types';

const gold: Relic = {
  id: 1,
  material: 'GOLD',
  crest: 'LION',
  era: 'ROYAL',
  spriteIndex: 0,
  cracks: [],
  obscured: false,
  forged: false,
};

function baseState(): RoundState {
  const rng = createRng(8080);
  return createRound(rng, { seed: 8080, roundMs: 90000, hintsOn: true });
}

describe('exhibit tier escalation', () => {
  it('advances one tier every five clean placements', () => {
    expect(tierForCorrect(0)).toBe(1);
    expect(tierForCorrect(TIER_STEP - 1)).toBe(1);
    expect(tierForCorrect(TIER_STEP)).toBe(2);
    expect(tierForCorrect(TIER_STEP * 2)).toBe(3);
  });

  it('raises the difficulty chances but never past their caps', () => {
    expect(tierChances(1).obscured).toBeCloseTo(BASE_CHANCE.obscured);
    expect(tierChances(2).forged).toBeGreaterThan(tierChances(1).forged);
    expect(tierChances(9).obscured).toBe(CHANCE_CAP.obscured);
    expect(tierChances(9).forged).toBe(CHANCE_CAP.forged);
    expect(tierChances(9).damaged).toBe(CHANCE_CAP.damaged);
  });

  it('names a rank for every tier reached', () => {
    expect(rankTitle(1)).toBe('PAGE');
    expect(rankTitle(4)).toBe('CURATOR');
    expect(rankTitle(99)).toBe('GRAND CURATOR');
  });

  it('switches the sorting criterion when the tier turns over', () => {
    const rng = createRng(17);
    let state = baseState();
    for (let i = 0; i < TIER_STEP; i += 1) {
      state = fileRelic({ ...state, relic: gold }, { kind: 'cabinet', slot: 0 }, rng).state;
    }
    expect(state.tier).toBe(2);
    expect(criterionForTier(state.tier)).toBe('CREST');
  });

  it('closes the round as VAULT RESTORED once the top tier is reached', () => {
    const rng = createRng(17);
    let state = baseState();
    for (let i = 0; i < TIER_STEP * (MAX_TIER - 1); i += 1) {
      const criterion = criterionForTier(state.tier);
      const slot = criterion === 'MATERIAL' ? 0 : criterion === 'CREST' ? 0 : 1;
      state = fileRelic({ ...state, relic: gold }, { kind: 'cabinet', slot }, rng).state;
    }
    expect(state.status).toBe('over');
    expect(state.verdict).toBe('VAULT_RESTORED');
  });

  it('only ever shows relics that can actually be filed', () => {
    for (let seed = 1; seed <= 300; seed += 1) {
      const tier = 1 + (seed % MAX_TIER);
      expect(isSolvable(relicFromSeed(seed * 97, tier, seed), tier)).toBe(true);
    }
  });
});
