import { POINTS_MEND } from '../src/constants/config';
import { createRng } from '../src/game/rng';
import { createRound, fileRelic, mendCrack } from '../src/game/round';
import { isBroken } from '../src/game/rules';
import type { Crack, Relic, RoundState } from '../src/game/types';

function crack(id: number): Crack {
  return { id, x1: 0.3, y1: 0.3, x2: 0.6, y2: 0.7, mended: false };
}

const chipped: Relic = {
  id: 5,
  material: 'GOLD',
  crest: 'LION',
  era: 'ROYAL',
  spriteIndex: 0,
  cracks: [crack(50), crack(51)],
  obscured: false,
  forged: false,
};

function baseState(): RoundState {
  const rng = createRng(909);
  const state = createRound(rng, { seed: 909, roundMs: 60000, hintsOn: true });
  return { ...state, relic: { ...chipped, cracks: [crack(50), crack(51)] } };
}

describe('restoring a chipped relic', () => {
  it('treats a relic with any open crack as broken', () => {
    expect(isBroken(chipped)).toBe(true);
  });

  it('pays for every crack the curator taps shut', () => {
    const first = mendCrack(baseState(), 50);
    expect(first.state.score).toBe(POINTS_MEND);
    expect(first.state.mended).toBe(1);
    const second = mendCrack(first.state, 51);
    expect(second.state.score).toBe(POINTS_MEND * 2);
    expect(second.state.relic && isBroken(second.state.relic)).toBe(false);
  });

  it('ignores a crack that is already sealed', () => {
    const first = mendCrack(baseState(), 50);
    const again = mendCrack(first.state, 50);
    expect(again.state.score).toBe(POINTS_MEND);
    expect(again.feedback).toBeNull();
  });

  it('refuses to file a broken relic and logs STILL BROKEN', () => {
    const rng = createRng(3);
    const step = fileRelic(baseState(), { kind: 'cabinet', slot: 0 }, rng);
    expect(step.feedback && step.feedback.reason).toBe('STILL BROKEN');
    expect(step.state.slips).toBe(1);
    expect(step.state.relicsFiled).toBe(0);
  });

  it('files the mended relic once every seam is gold', () => {
    const rng = createRng(3);
    const one = mendCrack(baseState(), 50);
    const two = mendCrack(one.state, 51);
    const step = fileRelic(two.state, { kind: 'cabinet', slot: 0 }, rng);
    expect(step.feedback && step.feedback.ok).toBe(true);
    expect(step.state.relicsFiled).toBe(1);
  });
});
