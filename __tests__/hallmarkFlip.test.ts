import { FLIP_COST_MS } from '../src/constants/config';
import { createRng } from '../src/game/rng';
import { createRound, flipRelic } from '../src/game/round';
import type { Relic, RoundState } from '../src/game/types';

const obscured: Relic = {
  id: 4,
  material: 'JADE',
  crest: 'ROSE',
  era: 'MODERN',
  spriteIndex: 2,
  cracks: [],
  obscured: true,
  forged: false,
};

function baseState(roundMs: number): RoundState {
  const rng = createRng(606);
  const state = createRound(rng, { seed: 606, roundMs, hintsOn: true });
  return { ...state, relic: obscured, flipped: false };
}

describe('the hallmark flip', () => {
  it('reveals the hidden trait and charges the clock', () => {
    const before = baseState(60000);
    const step = flipRelic(before);
    expect(step.state.flipped).toBe(true);
    expect(step.state.timeLeftMs).toBe(before.timeLeftMs - FLIP_COST_MS);
  });

  it('can only be used once per relic', () => {
    const first = flipRelic(baseState(60000));
    const second = flipRelic(first.state);
    expect(second.feedback).toBeNull();
    expect(second.state.timeLeftMs).toBe(first.state.timeLeftMs);
  });

  it('ends the round when the flip spends the last of the time', () => {
    const step = flipRelic(baseState(1000));
    expect(step.state.status).toBe('over');
    expect(step.state.verdict).toBe('EXHIBITION_OPENED');
    expect(step.state.timeLeftMs).toBe(0);
  });

  it('leaves a resolved round untouched', () => {
    const over: RoundState = { ...baseState(60000), status: 'over' };
    expect(flipRelic(over).state).toBe(over);
  });
});
