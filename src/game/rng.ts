/**
 * A tiny deterministic LCG. One seed per attempt, so any run is reproducible
 * from its logged seed; the global Math.random is never used by the generator.
 */
export type Rng = {
  readonly seed: number;
  next(): number;
  int(max: number): number;
  range(min: number, max: number): number;
  pick<T>(items: T[]): T;
  chance(probability: number): boolean;
};

const MODULUS = 2147483647;
const MULTIPLIER = 48271;

export function createRng(seed: number): Rng {
  let state = Math.abs(Math.floor(seed)) % MODULUS;
  if (state === 0) {
    state = 1;
  }
  function next(): number {
    state = (state * MULTIPLIER) % MODULUS;
    return (state - 1) / (MODULUS - 1);
  }
  function int(max: number): number {
    if (max <= 0) {
      return 0;
    }
    return Math.floor(next() * max) % max;
  }
  function pick<T>(items: T[]): T {
    return items[int(items.length)];
  }
  return {
    seed,
    next,
    int,
    pick,
    range(min: number, max: number): number {
      return min + int(max - min + 1);
    },
    chance(probability: number): boolean {
      return next() < probability;
    },
  };
}

/** seed = attempt clock mixed with the run index, as logged on every round start. */
export function makeSeed(runIndex: number, clock: number): number {
  return (clock ^ (runIndex * 104729)) >>> 0;
}
