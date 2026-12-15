import { POINTS_FAKE } from '../src/constants/config';
import { createRng } from '../src/game/rng';
import { createRound, fileRelic } from '../src/game/round';
import { correctTarget } from '../src/game/rules';
import { relicFromSeed } from '../src/game/relicGenerator';
import type { Relic, RoundState } from '../src/game/types';

const fake: Relic = {
  id: 9,
  material: 'GOLD',
  crest: 'LION',
  era: 'ROYAL',
  spriteIndex: 4,
  cracks: [],
  obscured: true,
  forged: true,
};

const real: Relic = { ...fake, id: 10, spriteIndex: 0, obscured: false, forged: false };

function baseState(): RoundState {
  const rng = createRng(1357);
  return createRound(rng, { seed: 1357, roundMs: 60000, hintsOn: true });
}

describe('jester forgeries and the trunk', () => {
  it('sends every forgery to the trunk, never to a cabinet', () => {
    expect(correctTarget(fake, 'MATERIAL')).toEqual({ kind: 'trunk' });
    expect(correctTarget(real, 'MATERIAL')).toEqual({ kind: 'cabinet', slot: 0 });
  });

  it('pays the forgery bounty when the fake lands in the trunk', () => {
    const rng = createRng(2);
    const step = fileRelic({ ...baseState(), relic: fake }, { kind: 'trunk' }, rng);
    expect(step.feedback && step.feedback.ok).toBe(true);
    expect(step.state.score).toBe(POINTS_FAKE);
    expect(step.state.fakesCaught).toBe(1);
  });

  it('counts a fake filed into a cabinet as a slip', () => {
    const rng = createRng(2);
    const step = fileRelic({ ...baseState(), relic: fake }, { kind: 'cabinet', slot: 0 }, rng);
    expect(step.feedback && step.feedback.reason).toBe('THAT ONE IS A FAKE');
    expect(step.state.slips).toBe(1);
    expect(step.state.fakesCaught).toBe(0);
  });

  it('counts a genuine relic thrown into the trunk as a slip', () => {
    const rng = createRng(2);
    const step = fileRelic({ ...baseState(), relic: real }, { kind: 'trunk' }, rng);
    expect(step.feedback && step.feedback.reason).toBe('THAT ONE IS REAL');
    expect(step.state.slips).toBe(1);
  });

  it('always hides the sorting trait of a generated forgery', () => {
    for (let seed = 1; seed <= 200; seed += 1) {
      const relic = relicFromSeed(seed * 31, 3, seed);
      if (relic.forged) {
        expect(relic.obscured).toBe(true);
      }
    }
  });
});
