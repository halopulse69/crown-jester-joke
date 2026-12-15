import { SKIP_COST_MS, SLIP_COST_MS } from '../src/constants/config';
import { createRng } from '../src/game/rng';
import { createRound, fileRelic, skipRelic } from '../src/game/round';
import type { Relic, RoundState } from '../src/game/types';

function makeRelic(overrides: Partial<Relic>): Relic {
  return {
    id: 7,
    material: 'SILVER',
    crest: 'ROSE',
    era: 'ROYAL',
    spriteIndex: 1,
    cracks: [],
    obscured: false,
    forged: false,
    ...overrides,
  };
}

function baseState(relic: Relic): RoundState {
  const rng = createRng(4242);
  const state = createRound(rng, { seed: 4242, roundMs: 60000, hintsOn: true });
  return { ...state, relic };
}

describe('sorting relics into cabinets', () => {
  it('scores a relic filed into the cabinet its material names', () => {
    const rng = createRng(11);
    const step = fileRelic(baseState(makeRelic({})), { kind: 'cabinet', slot: 1 }, rng);
    expect(step.feedback && step.feedback.ok).toBe(true);
    expect(step.state.score).toBe(100);
    expect(step.state.relicsFiled).toBe(1);
    expect(step.state.streak).toBe(1);
    expect(step.state.slips).toBe(0);
  });

  it('counts a wrong cabinet as a slip and takes time off the clock', () => {
    const rng = createRng(11);
    const before = baseState(makeRelic({}));
    const step = fileRelic(before, { kind: 'cabinet', slot: 0 }, rng);
    expect(step.feedback && step.feedback.reason).toBe('WRONG CABINET');
    expect(step.state.slips).toBe(1);
    expect(step.state.streak).toBe(0);
    expect(step.state.timeLeftMs).toBe(before.timeLeftMs - SLIP_COST_MS);
  });

  it('puts a skipped relic back in the queue for three seconds', () => {
    const rng = createRng(11);
    const before = baseState(makeRelic({ id: 99 }));
    const step = skipRelic(before, rng);
    expect(step.state.slips).toBe(0);
    expect(step.state.timeLeftMs).toBe(before.timeLeftMs - SKIP_COST_MS);
    expect(step.state.queue.length).toBe(1);
    expect(step.state.queue[0].id).toBe(99);
  });

  it('hands out a fresh relic after every resolved placement', () => {
    const rng = createRng(11);
    const step = fileRelic(baseState(makeRelic({ id: 7 })), { kind: 'cabinet', slot: 1 }, rng);
    expect(step.state.relic).not.toBeNull();
    expect(step.state.relic && step.state.relic.id).not.toBe(7);
  });
});
