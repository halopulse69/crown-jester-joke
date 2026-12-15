import { useEffect, useState } from 'react';
import { getProgress, subscribe } from '../game/progressStore';
import type { Progress } from '../game/progressStore';

/** Subscribes to the curator record book without pulling the whole game state. */
export function useProgress(): Progress {
  const [progress, setProgress] = useState<Progress>(getProgress);

  useEffect(() => {
    setProgress(getProgress());
    return subscribe(setProgress);
  }, []);

  return progress;
}

export default useProgress;
