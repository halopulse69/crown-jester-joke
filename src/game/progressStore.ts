import { DEFAULT_ROUND_MS } from '../constants/config';
import type { RoundSummary } from './types';

/**
 * Curator record book. A module-level singleton so Menu, Game and GameOver all
 * read one source of truth. `persist()` / `restore()` are the single documented
 * swap point where a storage backend attaches; nothing else touches the values.
 */
export type Progress = {
  bestScore: number;
  bestStreak: number;
  relicsFiled: number;
  fakesCaught: number;
  bestTier: number;
  runs: number;
  roundMs: number;
  hintsOn: boolean;
};

const initial: Progress = {
  bestScore: 0,
  bestStreak: 0,
  relicsFiled: 0,
  fakesCaught: 0,
  bestTier: 1,
  runs: 0,
  roundMs: DEFAULT_ROUND_MS,
  hintsOn: true,
};

let progress: Progress = { ...initial };
let listeners: Array<(value: Progress) => void> = [];

function emit(): void {
  const snapshot = getProgress();
  listeners.forEach(function (listener) {
    listener(snapshot);
  });
  persist();
}

export function getProgress(): Progress {
  return { ...progress };
}

export function subscribe(listener: (value: Progress) => void): () => void {
  listeners.push(listener);
  return function unsubscribe() {
    listeners = listeners.filter(function (item) {
      return item !== listener;
    });
  };
}

export function setRoundMs(roundMs: number): void {
  progress = { ...progress, roundMs };
  emit();
}

export function setHintsOn(hintsOn: boolean): void {
  progress = { ...progress, hintsOn };
  emit();
}

/** Returns true when the run beat the record. */
export function recordRun(summary: RoundSummary): boolean {
  const newBest = summary.score > progress.bestScore;
  progress = {
    ...progress,
    bestScore: Math.max(progress.bestScore, summary.score),
    bestStreak: Math.max(progress.bestStreak, summary.bestStreak),
    relicsFiled: progress.relicsFiled + summary.relicsFiled,
    fakesCaught: progress.fakesCaught + summary.fakesCaught,
    bestTier: Math.max(progress.bestTier, summary.tier),
    runs: progress.runs + 1,
  };
  emit();
  return newBest;
}

export function nextRunIndex(): number {
  return progress.runs + 1;
}

export function resetProgress(): void {
  progress = { ...initial };
  emit();
}

/** Swap point: serialise the record book to a storage backend. */
export function persist(): string {
  return JSON.stringify(progress);
}

/** Swap point: rehydrate the record book from a storage backend. */
export function restore(raw: string | null): void {
  if (!raw) {
    return;
  }
  try {
    const parsed = JSON.parse(raw) as Partial<Progress>;
    progress = { ...initial, ...parsed };
    emit();
  } catch (error) {
    progress = { ...initial };
  }
}
