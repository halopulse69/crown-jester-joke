import { createRng } from '../src/game/rng';
import { createRound, fileRelic } from '../src/game/round';
import { formatStreak, placementPoints, streakMultiplier } from '../src/game/scoring';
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
  const rng = createRng(2024);
  return createRound(rng, { seed: 2024, roundMs: 90000, hintsOn: true });
}

describe('curator streak bonus', () => {
  it('climbs one step per clean placement and caps at x2.0', () => {
    expect(streakMultiplier(0)).toBe(1);
    expect(streakMultiplier(1)).toBeCloseTo(1.2);
    expect(streakMultiplier(3)).toBeCloseTo(1.6);
    expect(streakMultiplier(5)).toBe(2);
    expect(streakMultiplier(12)).toBe(2);
  });

  it('prints the multiplier the way the stat strip shows it', () => {
    expect(formatStreak(0)).toBe('x1.0');
    expect(formatStreak(3)).toBe('x1.6');
  });

  it('pays more for each relic filed without a slip', () => {
    expect(placementPoints(0, true)).toBe(100);
    expect(placementPoints(2, true)).toBe(140);
    expect(placementPoints(5, true)).toBe(200);
  });

  it('raises the streak and the score across consecutive placements', () => {
    const rng = createRng(31);
    const first = fileRelic({ ...baseState(), relic: gold }, { kind: 'cabinet', slot: 0 }, rng);
    const second = fileRelic({ ...first.state, relic: gold }, { kind: 'cabinet', slot: 0 }, rng);
    expect(first.state.score).toBe(100);
    expect(second.state.score).toBe(220);
    expect(second.state.streak).toBe(2);
    expect(second.state.bestStreak).toBe(2);
  });

  it('resets the streak on any slip', () => {
    const rng = createRng(31);
    const good = fileRelic({ ...baseState(), relic: gold }, { kind: 'cabinet', slot: 0 }, rng);
    const bad = fileRelic({ ...good.state, relic: gold }, { kind: 'cabinet', slot: 2 }, rng);
    expect(bad.state.streak).toBe(0);
    expect(bad.state.bestStreak).toBe(1);
  });
});
