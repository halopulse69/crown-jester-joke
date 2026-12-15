import {
  DEFAULT_ROUND_MS,
  FLIP_COST_MS,
  MAX_TIER,
  SHELF_SIZE,
  SKIP_COST_MS,
  SLIP_COST_MS,
  SLIP_LIMIT,
} from '../constants/config';
import { nextRelic } from './relicGenerator';
import type { Rng } from './rng';
import {
  SLIP_REASONS,
  criterionForTier,
  isBroken,
  slotIndexForTrait,
  traitForCriterion,
} from './rules';
import { forgeryPoints, mendPoints, placementPoints } from './scoring';
import { tierForCorrect } from './tiers';
import type { Feedback, RoundState, RoundSummary, Target, Verdict } from './types';

export type RoundStep = { state: RoundState; feedback: Feedback | null };

export type RoundOptions = {
  seed: number;
  roundMs?: number;
  hintsOn?: boolean;
};

export function createRound(rng: Rng, options: RoundOptions): RoundState {
  const roundMs = options.roundMs || DEFAULT_ROUND_MS;
  const state: RoundState = {
    seed: options.seed,
    relic: null,
    queue: [],
    shelves: [[], [], []],
    flipped: false,
    score: 0,
    streak: 0,
    bestStreak: 0,
    slips: 0,
    relicsFiled: 0,
    fakesCaught: 0,
    mended: 0,
    correct: 0,
    tier: 1,
    timeLeftMs: roundMs,
    roundMs,
    hintsOn: options.hintsOn !== false,
    status: 'playing',
    verdict: null,
    nextId: 1,
  };
  return drawRelic(state, rng);
}

function drawRelic(state: RoundState, rng: Rng): RoundState {
  if (state.queue.length > 0) {
    const queue = state.queue.slice();
    const relic = queue.shift();
    return { ...state, relic: relic || null, queue, flipped: false };
  }
  const relic = nextRelic(rng, state.tier, state.nextId);
  return { ...state, relic, flipped: false, nextId: state.nextId + 1 };
}

function endRound(state: RoundState, verdict: Verdict): RoundState {
  return { ...state, status: 'over', verdict, timeLeftMs: Math.max(0, state.timeLeftMs) };
}

function registerSlip(state: RoundState, rng: Rng, reason: string): RoundStep {
  const slips = state.slips + 1;
  let next: RoundState = {
    ...state,
    slips,
    streak: 0,
    timeLeftMs: state.timeLeftMs - SLIP_COST_MS,
  };
  const feedback: Feedback = { ok: false, reason, points: 0, target: null };
  if (slips >= SLIP_LIMIT) {
    return { state: endRound(next, 'JESTER_WINS'), feedback };
  }
  if (next.timeLeftMs <= 0) {
    return { state: endRound({ ...next, timeLeftMs: 0 }, 'EXHIBITION_OPENED'), feedback };
  }
  next = drawRelic(next, rng);
  return { state: next, feedback };
}

function shelve(shelves: number[][], slot: number, spriteIndex: number): number[][] {
  return shelves.map(function (shelf, index) {
    if (index !== slot) {
      return shelf;
    }
    const updated = shelf.concat([spriteIndex]);
    return updated.slice(Math.max(0, updated.length - SHELF_SIZE));
  });
}

/** The player taps a cabinet or the jester trunk with the relic on the pedestal. */
export function fileRelic(state: RoundState, target: Target, rng: Rng): RoundStep {
  const relic = state.relic;
  if (!relic || state.status !== 'playing') {
    return { state, feedback: null };
  }
  if (isBroken(relic)) {
    return registerSlip(state, rng, SLIP_REASONS.broken);
  }
  if (relic.forged && target.kind !== 'trunk') {
    return registerSlip(state, rng, SLIP_REASONS.fakeFiled);
  }
  if (!relic.forged && target.kind === 'trunk') {
    return registerSlip(state, rng, SLIP_REASONS.realRelic);
  }
  if (!relic.forged && target.kind === 'cabinet') {
    const criterion = criterionForTier(state.tier);
    const wanted = slotIndexForTrait(criterion, traitForCriterion(relic, criterion));
    if (wanted !== target.slot) {
      return registerSlip(state, rng, SLIP_REASONS.wrongCabinet);
    }
  }

  const caughtFake = relic.forged;
  const points = caughtFake
    ? forgeryPoints(state.streak, state.hintsOn)
    : placementPoints(state.streak, state.hintsOn);
  const streak = state.streak + 1;
  const correct = state.correct + 1;
  const tier = tierForCorrect(correct);
  let next: RoundState = {
    ...state,
    score: state.score + points,
    streak,
    bestStreak: Math.max(state.bestStreak, streak),
    correct,
    tier,
    relicsFiled: state.relicsFiled + 1,
    fakesCaught: state.fakesCaught + (caughtFake ? 1 : 0),
    shelves:
      target.kind === 'cabinet'
        ? shelve(state.shelves, target.slot, relic.spriteIndex)
        : state.shelves,
  };
  const feedback: Feedback = {
    ok: true,
    reason: caughtFake ? 'FORGERY TRAPPED' : 'FILED',
    points,
    target,
  };
  if (tier >= MAX_TIER) {
    return { state: endRound(next, 'VAULT_RESTORED'), feedback };
  }
  next = drawRelic(next, rng);
  return { state: next, feedback };
}

/** Tapping a crack closes it with a gold seam. */
export function mendCrack(state: RoundState, crackId: number): RoundStep {
  const relic = state.relic;
  if (!relic || state.status !== 'playing') {
    return { state, feedback: null };
  }
  const crack = relic.cracks.find(function (item) {
    return item.id === crackId;
  });
  if (!crack || crack.mended) {
    return { state, feedback: null };
  }
  const cracks = relic.cracks.map(function (item) {
    return item.id === crackId ? { ...item, mended: true } : item;
  });
  const points = mendPoints();
  return {
    state: {
      ...state,
      relic: { ...relic, cracks },
      score: state.score + points,
      mended: state.mended + 1,
    },
    feedback: { ok: true, reason: 'MENDED', points, target: null },
  };
}

/** Certainty costs time: one flip per relic reveals the trait and the hallmark. */
export function flipRelic(state: RoundState): RoundStep {
  if (!state.relic || state.flipped || state.status !== 'playing') {
    return { state, feedback: null };
  }
  const timeLeftMs = state.timeLeftMs - FLIP_COST_MS;
  if (timeLeftMs <= 0) {
    return {
      state: endRound({ ...state, flipped: true, timeLeftMs: 0 }, 'EXHIBITION_OPENED'),
      feedback: null,
    };
  }
  return {
    state: { ...state, flipped: true, timeLeftMs },
    feedback: { ok: true, reason: 'HALLMARK SHOWN', points: 0, target: null },
  };
}

/** A paid escape: the relic goes to the back of the queue, no slip. */
export function skipRelic(state: RoundState, rng: Rng): RoundStep {
  const relic = state.relic;
  if (!relic || state.status !== 'playing') {
    return { state, feedback: null };
  }
  const timeLeftMs = state.timeLeftMs - SKIP_COST_MS;
  if (timeLeftMs <= 0) {
    return {
      state: endRound(
        { ...state, queue: state.queue.concat([{ ...relic }]), timeLeftMs: 0 },
        'EXHIBITION_OPENED',
      ),
      feedback: null,
    };
  }
  // Draw the next relic first, then put the skipped one behind it.
  const drawn = drawRelic({ ...state, timeLeftMs }, rng);
  return {
    state: { ...drawn, queue: drawn.queue.concat([{ ...relic }]) },
    feedback: { ok: true, reason: 'RE-QUEUED', points: 0, target: null },
  };
}

export function tickRound(state: RoundState, deltaMs: number): RoundState {
  if (state.status !== 'playing') {
    return state;
  }
  const timeLeftMs = state.timeLeftMs - deltaMs;
  if (timeLeftMs <= 0) {
    return endRound({ ...state, timeLeftMs: 0 }, 'EXHIBITION_OPENED');
  }
  return { ...state, timeLeftMs };
}

export function pauseRound(state: RoundState): RoundState {
  return state.status === 'playing' ? { ...state, status: 'paused' } : state;
}

export function resumeRound(state: RoundState): RoundState {
  return state.status === 'paused' ? { ...state, status: 'playing' } : state;
}

export const VERDICT_TITLES: Record<Verdict, string> = {
  EXHIBITION_OPENED: 'EXHIBITION OPENED',
  JESTER_WINS: 'THE JESTER WINS',
  VAULT_RESTORED: 'VAULT RESTORED',
};

export const VERDICT_NOTES: Record<Verdict, string> = {
  EXHIBITION_OPENED: 'THE DOORS OPEN ON TIME',
  JESTER_WINS: 'THREE SLIPS CLOSED THE VAULT',
  VAULT_RESTORED: 'EVERY TIER BACK ON ITS SHELF',
};

export function summarise(state: RoundState, newBest: boolean): RoundSummary {
  return {
    verdict: state.verdict || 'EXHIBITION_OPENED',
    score: state.score,
    relicsFiled: state.relicsFiled,
    bestStreak: state.bestStreak,
    fakesCaught: state.fakesCaught,
    tier: state.tier,
    newBest,
  };
}
