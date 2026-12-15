export type Material = 'GOLD' | 'SILVER' | 'JADE';
export type Crest = 'LION' | 'ROSE' | 'FALCON';
export type Era = 'ANCIENT' | 'ROYAL' | 'MODERN';
export type Criterion = 'MATERIAL' | 'CREST' | 'ERA';

export type Crack = {
  id: number;
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  mended: boolean;
};

export type Relic = {
  id: number;
  material: Material;
  crest: Crest;
  era: Era;
  spriteIndex: number;
  cracks: Crack[];
  obscured: boolean;
  forged: boolean;
};

export type Target =
  | { kind: 'cabinet'; slot: number }
  | { kind: 'trunk' };

export type Verdict = 'EXHIBITION_OPENED' | 'JESTER_WINS' | 'VAULT_RESTORED';

export type RoundStatus = 'playing' | 'paused' | 'over';

export type Feedback = {
  ok: boolean;
  reason: string;
  points: number;
  target: Target | null;
};

export type RoundState = {
  seed: number;
  relic: Relic | null;
  queue: Relic[];
  shelves: number[][];
  flipped: boolean;
  score: number;
  streak: number;
  bestStreak: number;
  slips: number;
  relicsFiled: number;
  fakesCaught: number;
  mended: number;
  correct: number;
  tier: number;
  timeLeftMs: number;
  roundMs: number;
  hintsOn: boolean;
  status: RoundStatus;
  verdict: Verdict | null;
  nextId: number;
};

export type RoundSummary = {
  verdict: Verdict;
  score: number;
  relicsFiled: number;
  bestStreak: number;
  fakesCaught: number;
  tier: number;
  newBest: boolean;
};
