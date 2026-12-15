import { BASE_CHANCE, CHANCE_CAP, CHANCE_STEP, TIER_STEP } from '../constants/config';

export type TierChances = { obscured: number; forged: number; damaged: number };

/** Exhibit tier from the number of clean placements made this round. */
export function tierForCorrect(correct: number): number {
  return 1 + Math.floor(Math.max(0, correct) / TIER_STEP);
}

function ramp(base: number, step: number, cap: number, tier: number): number {
  const raised = base + step * (Math.max(1, tier) - 1);
  return Math.min(cap, Math.round(raised * 1000) / 1000);
}

export function tierChances(tier: number): TierChances {
  return {
    obscured: ramp(BASE_CHANCE.obscured, CHANCE_STEP.obscured, CHANCE_CAP.obscured, tier),
    forged: ramp(BASE_CHANCE.forged, CHANCE_STEP.forged, CHANCE_CAP.forged, tier),
    damaged: ramp(BASE_CHANCE.damaged, CHANCE_STEP.damaged, CHANCE_CAP.damaged, tier),
  };
}

export const RANK_TITLES = ['PAGE', 'CLERK', 'KEEPER', 'CURATOR', 'GRAND CURATOR'];

export function rankTitle(tier: number): string {
  const index = Math.min(RANK_TITLES.length - 1, Math.max(0, tier - 1));
  return RANK_TITLES[index];
}
