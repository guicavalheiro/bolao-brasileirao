import { TEAMS, type Stage } from "@/lib/data/matches";

export const ACTIVE_SPECIAL_CATEGORIES = [
  "champion",
  "runner_up",
  "third_place",
  "golden_boot",
  "golden_ball",
  "golden_glove",
] as const;

export type ActiveSpecialCategory = (typeof ACTIVE_SPECIAL_CATEGORIES)[number];

export const SPECIAL_CATEGORY_POINTS: Record<ActiveSpecialCategory, number> = {
  champion: 25,
  runner_up: 20,
  third_place: 15,
  golden_boot: 15,
  golden_ball: 15,
  golden_glove: 15,
};

export function getSpecialCategoryPoints(category: string): number {
  return SPECIAL_CATEGORY_POINTS[category as ActiveSpecialCategory] ?? 0;
}

export function normalizeSpecialValue(value: string): string {
  const clean = value?.trim().toLowerCase();

  const teamEntry = Object.entries(TEAMS).find(
    ([key, team]) =>
      key.toLowerCase() === clean ||
      team.code.toLowerCase() === clean ||
      team.name.toLowerCase() === clean,
  );

  return teamEntry ? teamEntry[1].code : clean;
}

export const GROUP_MATCH_POINTS = { correct: 10, exact: 15 } as const;

export const KNOCKOUT_MATCH_POINTS: Record<Exclude<Stage, "group">, { correct: number; exact: number }> =
  {
    r32: { correct: 15, exact: 20 },
    r16: { correct: 20, exact: 25 },
    qf: { correct: 25, exact: 30 },
    sf: { correct: 30, exact: 35 },
    third: { correct: 35, exact: 40 },
    final: { correct: 35, exact: 40 },
  };

export function getMatchStagePoints(stage: Stage): { correct: number; exact: number } {
  if (stage === "group") return GROUP_MATCH_POINTS;
  return KNOCKOUT_MATCH_POINTS[stage];
}

export function scoreMatchPrediction(
  homeScore: number,
  awayScore: number,
  resultHome: number,
  resultAway: number,
  stage: Stage = "group",
): { points: number; exact: boolean; correct: boolean } {
  const { correct: correctPoints, exact: exactPoints } = getMatchStagePoints(stage);
  const exact = homeScore === resultHome && awayScore === resultAway;
  const correct = Math.sign(homeScore - awayScore) === Math.sign(resultHome - resultAway);

  if (exact) return { points: exactPoints, exact: true, correct: true };
  if (correct) return { points: correctPoints, exact: false, correct: true };
  return { points: 0, exact: false, correct: false };
}

export function scoreSpecialPrediction(category: string, prediction: string, result: string): number {
  if (normalizeSpecialValue(prediction) !== normalizeSpecialValue(result)) return 0;
  return getSpecialCategoryPoints(category);
}

export type RankingTieBreakStats = {
  points: number;
  exactHits: number;
  correctHits: number;
  misses: number;
};

export function compareRankingByPointsAndExactHits(
  a: RankingTieBreakStats,
  b: RankingTieBreakStats,
): number {
  if (b.points !== a.points) return b.points - a.points;
  if (b.exactHits !== a.exactHits) return b.exactHits - a.exactHits;
  if (b.correctHits !== a.correctHits) return b.correctHits - a.correctHits;
  return a.misses - b.misses;
}

export function areRankingStatsTied(a: RankingTieBreakStats, b: RankingTieBreakStats): boolean {
  return (
    a.points === b.points &&
    a.exactHits === b.exactHits &&
    a.correctHits === b.correctHits &&
    a.misses === b.misses
  );
}

export function assignCompetitionRanks<T extends RankingTieBreakStats>(
  sorted: readonly T[],
): (T & { rank: number })[] {
  const result: (T & { rank: number })[] = [];

  for (let i = 0; i < sorted.length; i++) {
    const rank =
      i === 0 || !areRankingStatsTied(sorted[i - 1], sorted[i]) ? i + 1 : result[i - 1].rank;
    result.push({ ...sorted[i], rank });
  }

  return result;
}
