import { useEffect, useRef } from 'react';
import { TICK_MS } from '../constants/config';

/**
 * The exhibition clock. It only runs while `active` is true, so pausing or
 * leaving the screen stops it; the callback is read from a ref so the interval
 * never fires against a stale closure.
 */
export function useRoundTimer(active: boolean, onTick: (deltaMs: number) => void): void {
  const callbackRef = useRef(onTick);
  callbackRef.current = onTick;

  useEffect(() => {
    if (!active) {
      return;
    }
    const timer = setInterval(() => {
      callbackRef.current(TICK_MS);
    }, TICK_MS);
    return () => {
      clearInterval(timer);
    };
  }, [active]);
}

export default useRoundTimer;
