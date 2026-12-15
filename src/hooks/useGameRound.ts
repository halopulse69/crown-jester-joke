import { useCallback, useEffect, useRef, useState } from 'react';
import { createRng, makeSeed } from '../game/rng';
import type { Rng } from '../game/rng';
import {
  createRound,
  fileRelic,
  flipRelic,
  mendCrack,
  pauseRound,
  resumeRound,
  skipRelic,
  summarise,
  tickRound,
} from '../game/round';
import type { RoundStep } from '../game/round';
import { nextRunIndex, recordRun } from '../game/progressStore';
import type { Feedback, RoundState, RoundSummary, Target } from '../game/types';
import useRoundTimer from './useRoundTimer';

export type RoundHandle = {
  state: RoundState;
  feedback: Feedback | null;
  feedbackToken: number;
  file: (target: Target) => void;
  mend: (crackId: number) => void;
  flip: () => void;
  skip: () => void;
  pause: () => void;
  resume: () => void;
};

type Options = {
  roundMs: number;
  hintsOn: boolean;
  onGameOver: (summary: RoundSummary) => void;
};

/**
 * Owns one exhibition round. The live state lives in a ref so timers and
 * animation callbacks always read current data; the mirrored state drives
 * rendering. All transitions are the pure functions in src/game/round.ts.
 */
export function useGameRound({ roundMs, hintsOn, onGameOver }: Options): RoundHandle {
  const rngRef = useRef<Rng | null>(null);
  if (rngRef.current === null) {
    rngRef.current = createRng(makeSeed(nextRunIndex(), Date.now()));
  }

  const [state, setState] = useState<RoundState>(() =>
    createRound(rngRef.current as Rng, {
      seed: (rngRef.current as Rng).seed,
      roundMs,
      hintsOn,
    }),
  );
  const stateRef = useRef<RoundState>(state);
  const [feedback, setFeedback] = useState<Feedback | null>(null);
  const [feedbackToken, setFeedbackToken] = useState(0);
  const finishedRef = useRef(false);
  const onGameOverRef = useRef(onGameOver);
  onGameOverRef.current = onGameOver;

  const commit = useCallback((step: RoundStep) => {
    stateRef.current = step.state;
    setState(step.state);
    if (step.feedback) {
      setFeedback(step.feedback);
      setFeedbackToken(token => token + 1);
    }
  }, []);

  const tick = useCallback(
    (deltaMs: number) => {
      const next = tickRound(stateRef.current, deltaMs);
      if (next !== stateRef.current) {
        commit({ state: next, feedback: null });
      }
    },
    [commit],
  );

  useRoundTimer(state.status === 'playing', tick);

  useEffect(() => {
    if (state.status !== 'over' || finishedRef.current) {
      return;
    }
    finishedRef.current = true;
    const newBest = recordRun(summarise(state, false));
    onGameOverRef.current(summarise(state, newBest));
  }, [state]);

  const file = useCallback(
    (target: Target) => {
      commit(fileRelic(stateRef.current, target, rngRef.current as Rng));
    },
    [commit],
  );

  const mend = useCallback(
    (crackId: number) => {
      commit(mendCrack(stateRef.current, crackId));
    },
    [commit],
  );

  const flip = useCallback(() => {
    commit(flipRelic(stateRef.current));
  }, [commit]);

  const skip = useCallback(() => {
    commit(skipRelic(stateRef.current, rngRef.current as Rng));
  }, [commit]);

  const pause = useCallback(() => {
    commit({ state: pauseRound(stateRef.current), feedback: null });
  }, [commit]);

  const resume = useCallback(() => {
    commit({ state: resumeRound(stateRef.current), feedback: null });
  }, [commit]);

  return { state, feedback, feedbackToken, file, mend, flip, skip, pause, resume };
}

export default useGameRound;
