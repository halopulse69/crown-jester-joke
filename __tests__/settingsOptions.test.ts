import { HINTS_OFF_MULTIPLIER, ROUND_LENGTHS_MS } from '../src/constants/config';
import {
  getProgress,
  recordRun,
  resetProgress,
  restore,
  persist,
  setHintsOn,
  setRoundMs,
} from '../src/game/progressStore';
import { createRng } from '../src/game/rng';
import { createRound, fileRelic } from '../src/game/round';
import { hintsMultiplier, placementPoints } from '../src/game/scoring';
import type { Relic } from '../src/game/types';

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

describe('menu options have a real effect', () => {
  beforeEach(() => {
    resetProgress();
  });

  it('remembers the exhibition length the curator picked', () => {
    setRoundMs(ROUND_LENGTHS_MS[1]);
    expect(getProgress().roundMs).toBe(90000);
    setRoundMs(ROUND_LENGTHS_MS[0]);
    expect(getProgress().roundMs).toBe(60000);
  });

  it('starts the round with the chosen length', () => {
    const rng = createRng(1);
    const state = createRound(rng, { seed: 1, roundMs: ROUND_LENGTHS_MS[1] });
    expect(state.timeLeftMs).toBe(90000);
    expect(state.roundMs).toBe(90000);
  });

  it('pays a quarter more when the plaques are hidden', () => {
    expect(hintsMultiplier(true)).toBe(1);
    expect(hintsMultiplier(false)).toBe(HINTS_OFF_MULTIPLIER);
    expect(placementPoints(0, false)).toBe(125);
  });

  it('applies the hints setting to a real placement', () => {
    const rng = createRng(5);
    const state = createRound(rng, { seed: 5, roundMs: 60000, hintsOn: false });
    const step = fileRelic({ ...state, relic: gold }, { kind: 'cabinet', slot: 0 }, rng);
    expect(step.state.score).toBe(125);
  });

  it('keeps the hints toggle in the record book', () => {
    setHintsOn(false);
    expect(getProgress().hintsOn).toBe(false);
    setHintsOn(true);
    expect(getProgress().hintsOn).toBe(true);
  });

  it('records the best score and survives a persist and restore', () => {
    const beat = recordRun({
      verdict: 'EXHIBITION_OPENED',
      score: 1400,
      relicsFiled: 9,
      bestStreak: 4,
      fakesCaught: 2,
      tier: 3,
      newBest: false,
    });
    expect(beat).toBe(true);
    const saved = persist();
    resetProgress();
    expect(getProgress().bestScore).toBe(0);
    restore(saved);
    expect(getProgress().bestScore).toBe(1400);
    expect(getProgress().bestTier).toBe(3);
  });
});
