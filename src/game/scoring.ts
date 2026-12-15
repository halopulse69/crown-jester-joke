import {
  HINTS_OFF_MULTIPLIER,
  POINTS_FAKE,
  POINTS_MEND,
  POINTS_PLACE,
  STREAK_MULTIPLIERS,
} from '../constants/config';

/** Streak 0 pays x1.0, every clean placement adds a step up to the x2.0 cap. */
export function streakMultiplier(streak: number): number {
  const index = Math.min(STREAK_MULTIPLIERS.length - 1, Math.max(0, Math.floor(streak)));
  return STREAK_MULTIPLIERS[index];
}

/** Hidden plaques are harder to read, so they pay a quarter more. */
export function hintsMultiplier(hintsOn: boolean): number {
  return hintsOn ? 1 : HINTS_OFF_MULTIPLIER;
}

export function placementPoints(streak: number, hintsOn: boolean): number {
  return Math.round(POINTS_PLACE * streakMultiplier(streak) * hintsMultiplier(hintsOn));
}

export function forgeryPoints(streak: number, hintsOn: boolean): number {
  return Math.round(POINTS_FAKE * streakMultiplier(streak) * hintsMultiplier(hintsOn));
}

export function mendPoints(): number {
  return POINTS_MEND;
}

export function formatScore(value: number): string {
  const safe = Math.max(0, Math.round(value));
  const digits = safe.toString();
  let out = '';
  for (let i = 0; i < digits.length; i += 1) {
    const fromEnd = digits.length - i;
    if (i > 0 && fromEnd % 3 === 0) {
      out += ' ';
    }
    out += digits[i];
  }
  return out;
}

export function formatClock(ms: number): string {
  const total = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(total / 60);
  const seconds = total % 60;
  return minutes + ':' + (seconds < 10 ? '0' : '') + seconds;
}

export function formatStreak(streak: number): string {
  return 'x' + streakMultiplier(streak).toFixed(1);
}
