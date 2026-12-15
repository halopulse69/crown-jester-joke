/**
 * CrownJesterJoke — tuning parameters for the night-curator round.
 * Every number the gameplay reads lives here; screens never hardcode balance.
 */

/** Splash hold. EXACTLY 8000 ms — shorter values race the QA capture window. */
export const LOADER_DURATION_MS = 8000;

/** Exhibition lengths offered by the Menu chip, in milliseconds. */
export const ROUND_LENGTHS_MS = [60000, 90000];
export const DEFAULT_ROUND_MS = 60000;

/** The round reducer ticks on this cadence. */
export const TICK_MS = 100;

/** Three slips close the vault. */
export const SLIP_LIMIT = 3;

/** Correct placements needed to advance one exhibit tier. */
export const TIER_STEP = 5;
/** Reaching this tier inside one round clears the vault. */
export const MAX_TIER = 4;

/** Time penalties, in milliseconds. */
export const SLIP_COST_MS = 8000;
export const FLIP_COST_MS = 1500;
export const SKIP_COST_MS = 3000;

/** Score awards. */
export const POINTS_PLACE = 100;
export const POINTS_MEND = 50;
export const POINTS_FAKE = 150;

/** Streak multipliers, indexed by the current clean-placement streak. */
export const STREAK_MULTIPLIERS = [1, 1.2, 1.4, 1.6, 1.8, 2];

/** Playing with the cabinet plaques hidden pays more. */
export const HINTS_OFF_MULTIPLIER = 1.25;

/** Relic generation — tier 1 chances and how each tier raises them. */
export const BASE_CHANCE = { obscured: 0.18, forged: 0.1, damaged: 0.22 };
export const CHANCE_STEP = { obscured: 0.12, forged: 0.06, damaged: 0.08 };
export const CHANCE_CAP = { obscured: 0.6, forged: 0.3, damaged: 0.5 };

/** Cracks drawn on a damaged relic. */
export const MIN_CRACKS = 2;
export const MAX_CRACKS = 3;

/** Solvability retries before the hardcoded fallback relic is used. */
export const MAX_GEN_ATTEMPTS = 20;

/** How many thumbnails a cabinet keeps on its shelf. */
export const SHELF_SIZE = 3;
