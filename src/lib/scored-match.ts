export type ScoredMatchStatus = "scheduled" | "live" | "finished";

export interface ScoredMatch {
  homeTeam: string;
  awayTeam: string;
  date: string;
  homeScore: number;
  awayScore: number;
  status: ScoredMatchStatus;
  liveMinute: number | null;
  winnerTeam?: string | null;
}

export interface ScoreSyncUpdate {
  matchId: string;
  homeScore: number;
  awayScore: number;
  status: ScoredMatchStatus;
  liveMinute: number | null;
  winnerKey?: string | null;
}
