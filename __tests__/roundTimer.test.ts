import { SLIP_LIMIT } from '../src/constants/config';
import { createRng } from '../src/game/rng';
import { createRound, fileRelic, pauseRound, resumeRound, tickRound } from '../src/game/round';
import type { Relic, RoundState } from '../src/game/types';

const genuine: Relic = {
  id: 3,
  material: 'GOLD',
  crest: 'LION',
  era: 'ROYAL',
  spriteIndex: 0,
  cracks: [],
  obscured: false,
  forged: false,
};

function baseState(roundMs: number): RoundState {
  const rng = createRng(777);
  const state = createRound(rng, { seed: 777, roundMs, hintsOn: true });
  return { ...state, relic: genuine };
}

describe('the exhibition clock', () => {
  it('counts down and keeps the round alive while time is left', () => {
    const state = tickRound(baseState(60000), 5000);
    expect(state.timeLeftMs).toBe(55000);
    expect(state.status).toBe('playing');
  });

  it('opens the exhibition when the ribbon empties', () => {
    const state = tickRound(baseState(1000), 1000);
    expect(state.status).toBe('over');
    expect(state.verdict).toBe('EXHIBITION_OPENED');
    expect(state.timeLeftMs).toBe(0);
  });

  it('does not tick while the vault is on hold', () => {
    const paused = pauseRound(baseState(60000));
    expect(paused.status).toBe('paused');
    expect(tickRound(paused, 5000).timeLeftMs).toBe(60000);
    expect(resumeRound(paused).status).toBe('playing');
  });

  it('ends the round on the third slip, within one input', () => {
    const rng = createRng(5);
    let state = baseState(60000);
    for (let i = 0; i < SLIP_LIMIT; i += 1) {
      const step = fileRelic({ ...state, relic: genuine }, { kind: 'trunk' }, rng);
      state = step.state;
    }
    expect(state.slips).toBe(SLIP_LIMIT);
    expect(state.status).toBe('over');
    expect(state.verdict).toBe('JESTER_WINS');
  });

  it('runs the full round when the curator does nothing at all', () => {
    let state = baseState(60000);
    for (let i = 0; i < 500; i += 1) {
      state = tickRound(state, 100);
    }
    expect(state.status).toBe('playing');
    expect(state.timeLeftMs).toBe(10000);
  });
});
