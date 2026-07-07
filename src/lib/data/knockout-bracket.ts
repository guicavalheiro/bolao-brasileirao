import type { Group, Stage } from "./matches";

export type BracketSlot =
  | { kind: "group-rank"; group: Group; rank: 1 | 2 }
  | { kind: "third-pool"; pools: Group[] }
  | { kind: "team"; teamKey: string }
  | { kind: "winner"; matchId: string }
  | { kind: "loser"; matchId: string };

export interface BracketMatchDef {
  id: string;
  stage: Stage;
  matchday: number;
  dateBR: string;
  venue: string;
  home: BracketSlot;
  away: BracketSlot;
  bracketPath: "left" | "right";
}

export interface ResolvedParticipant {
  teamKey: string | null;
  label: string;
}

export interface ResolvedBracketMatch extends BracketMatchDef {
  homeResolved: ResolvedParticipant;
  awayResolved: ResolvedParticipant;
  homeScore?: number;
  awayScore?: number;
  status?: string | null;
  liveMinute?: number | null;
  winnerKey: string | null;
}

const GROUP_RANK_LABEL: Record<1 | 2, string> = {
  1: "1º",
  2: "2º",
};

export function formatThirdPoolLabel(pools: Group[]): string {
  return `3º (${pools.join("")})`;
}

export function resolveSlotLabel(slot: BracketSlot): string {
  if (slot.kind === "group-rank") {
    return `${GROUP_RANK_LABEL[slot.rank]} Grupo ${slot.group}`;
  }
  if (slot.kind === "third-pool") {
    return formatThirdPoolLabel(slot.pools);
  }
  if (slot.kind === "team") {
    return slot.teamKey;
  }
  if (slot.kind === "winner") {
    return `Vencedor ${slot.matchId}`;
  }
  return `Perdedor ${slot.matchId}`;
}

export const KNOCKOUT_BRACKET_DEFS: BracketMatchDef[] = [
  {
    id: "R32-01",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-06-28T16:00:00-03:00",
    venue: "SoFi Stadium",
    home: { kind: "team", teamKey: "South Africa" },
    away: { kind: "team", teamKey: "Canada" },
    bracketPath: "left",
  },
  {
    id: "R32-02",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-06-29T17:30:00-03:00",
    venue: "Gillette Stadium",
    home: { kind: "team", teamKey: "Germany" },
    away: { kind: "team", teamKey: "Paraguay" },
    bracketPath: "left",
  },
  {
    id: "R32-03",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-06-29T22:00:00-03:00",
    venue: "Estadio BBVA",
    home: { kind: "team", teamKey: "Netherlands" },
    away: { kind: "team", teamKey: "Morocco" },
    bracketPath: "left",
  },
  {
    id: "R32-04",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-06-30T18:00:00-03:00",
    venue: "MetLife Stadium",
    home: { kind: "team", teamKey: "France" },
    away: { kind: "team", teamKey: "Sweden" },
    bracketPath: "left",
  },
  {
    id: "R32-05",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-07-01T21:00:00-03:00",
    venue: "Levi's Stadium",
    home: { kind: "team", teamKey: "United States" },
    away: { kind: "team", teamKey: "Bosnia-Herzegovina" },
    bracketPath: "left",
  },
  {
    id: "R32-06",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-07-01T17:00:00-03:00",
    venue: "Lumen Field",
    home: { kind: "team", teamKey: "Belgium" },
    away: { kind: "team", teamKey: "Senegal" },
    bracketPath: "left",
  },
  {
    id: "R32-07",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-07-02T20:00:00-03:00",
    venue: "BMO Field",
    home: { kind: "team", teamKey: "Portugal" },
    away: { kind: "team", teamKey: "Croatia" },
    bracketPath: "left",
  },
  {
    id: "R32-08",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-07-02T16:00:00-03:00",
    venue: "SoFi Stadium",
    home: { kind: "team", teamKey: "Spain" },
    away: { kind: "team", teamKey: "Austria" },
    bracketPath: "left",
  },
  {
    id: "R32-09",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-06-29T14:00:00-03:00",
    venue: "NRG Stadium",
    home: { kind: "team", teamKey: "Brazil" },
    away: { kind: "team", teamKey: "Japan" },
    bracketPath: "right",
  },
  {
    id: "R32-10",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-06-30T14:00:00-03:00",
    venue: "AT&T Stadium",
    home: { kind: "team", teamKey: "Côte d'Ivoire" },
    away: { kind: "team", teamKey: "Norway" },
    bracketPath: "right",
  },
  {
    id: "R32-11",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-06-30T22:00:00-03:00",
    venue: "Estadio Azteca",
    home: { kind: "team", teamKey: "Mexico" },
    away: { kind: "team", teamKey: "Ecuador" },
    bracketPath: "right",
  },
  {
    id: "R32-12",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-07-01T13:00:00-03:00",
    venue: "Mercedes-Benz Stadium",
    home: { kind: "team", teamKey: "England" },
    away: { kind: "team", teamKey: "Congo DR" },
    bracketPath: "right",
  },
  {
    id: "R32-13",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-07-03T00:00:00-03:00",
    venue: "BC Place",
    home: { kind: "team", teamKey: "Switzerland" },
    away: { kind: "team", teamKey: "Algeria" },
    bracketPath: "right",
  },
  {
    id: "R32-14",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-07-03T19:00:00-03:00",
    venue: "Hard Rock Stadium",
    home: { kind: "team", teamKey: "Argentina" },
    away: { kind: "team", teamKey: "Cape Verde" },
    bracketPath: "right",
  },
  {
    id: "R32-15",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-07-03T15:00:00-03:00",
    venue: "AT&T Stadium",
    home: { kind: "team", teamKey: "Australia" },
    away: { kind: "team", teamKey: "Egypt" },
    bracketPath: "right",
  },
  {
    id: "R32-16",
    stage: "r32",
    matchday: 4,
    dateBR: "2026-07-03T22:30:00-03:00",
    venue: "Arrowhead Stadium",
    home: { kind: "team", teamKey: "Colombia" },
    away: { kind: "team", teamKey: "Ghana" },
    bracketPath: "right",
  },
  {
    id: "R16-01",
    stage: "r16",
    matchday: 5,
    dateBR: "2026-07-04T18:00:00-03:00",
    venue: "Lincoln Financial Field",
    home: { kind: "winner", matchId: "R32-02" },
    away: { kind: "winner", matchId: "R32-04" },
    bracketPath: "left",
  },
  {
    id: "R16-02",
    stage: "r16",
    matchday: 5,
    dateBR: "2026-07-04T14:00:00-03:00",
    venue: "NRG Stadium",
    home: { kind: "winner", matchId: "R32-01" },
    away: { kind: "winner", matchId: "R32-03" },
    bracketPath: "left",
  },
  {
    id: "R16-03",
    stage: "r16",
    matchday: 5,
    dateBR: "2026-07-06T16:00:00-03:00",
    venue: "AT&T Stadium",
    home: { kind: "winner", matchId: "R32-07" },
    away: { kind: "winner", matchId: "R32-08" },
    bracketPath: "left",
  },
  {
    id: "R16-04",
    stage: "r16",
    matchday: 5,
    dateBR: "2026-07-06T21:00:00-03:00",
    venue: "Lumen Field",
    home: { kind: "winner", matchId: "R32-05" },
    away: { kind: "winner", matchId: "R32-06" },
    bracketPath: "left",
  },
  {
    id: "R16-05",
    stage: "r16",
    matchday: 5,
    dateBR: "2026-07-05T17:00:00-03:00",
    venue: "MetLife Stadium",
    home: { kind: "winner", matchId: "R32-09" },
    away: { kind: "winner", matchId: "R32-10" },
    bracketPath: "right",
  },
  {
    id: "R16-06",
    stage: "r16",
    matchday: 5,
    dateBR: "2026-07-05T21:00:00-03:00",
    venue: "Estadio Azteca",
    home: { kind: "winner", matchId: "R32-11" },
    away: { kind: "winner", matchId: "R32-12" },
    bracketPath: "right",
  },
  {
    id: "R16-07",
    stage: "r16",
    matchday: 5,
    dateBR: "2026-07-07T13:00:00-03:00",
    venue: "Mercedes-Benz Stadium",
    home: { kind: "winner", matchId: "R32-14" },
    away: { kind: "winner", matchId: "R32-15" },
    bracketPath: "right",
  },
  {
    id: "R16-08",
    stage: "r16",
    matchday: 5,
    dateBR: "2026-07-07T17:00:00-03:00",
    venue: "BC Place",
    home: { kind: "winner", matchId: "R32-13" },
    away: { kind: "winner", matchId: "R32-16" },
    bracketPath: "right",
  },
  {
    id: "QF-01",
    stage: "qf",
    matchday: 6,
    dateBR: "2026-07-09T18:00:00-03:00",
    venue: "Gillette Stadium",
    home: { kind: "winner", matchId: "R16-01" },
    away: { kind: "winner", matchId: "R16-02" },
    bracketPath: "left",
  },
  {
    id: "QF-02",
    stage: "qf",
    matchday: 6,
    dateBR: "2026-07-10T18:00:00-03:00",
    venue: "SoFi Stadium",
    home: { kind: "winner", matchId: "R16-03" },
    away: { kind: "winner", matchId: "R16-04" },
    bracketPath: "left",
  },
  {
    id: "QF-03",
    stage: "qf",
    matchday: 6,
    dateBR: "2026-07-11T18:00:00-03:00",
    venue: "Hard Rock Stadium",
    home: { kind: "winner", matchId: "R16-05" },
    away: { kind: "winner", matchId: "R16-06" },
    bracketPath: "right",
  },
  {
    id: "QF-04",
    stage: "qf",
    matchday: 6,
    dateBR: "2026-07-11T21:00:00-03:00",
    venue: "Arrowhead Stadium",
    home: { kind: "winner", matchId: "R16-07" },
    away: { kind: "winner", matchId: "R16-08" },
    bracketPath: "right",
  },
  {
    id: "SF-01",
    stage: "sf",
    matchday: 7,
    dateBR: "2026-07-14T18:00:00-03:00",
    venue: "AT&T Stadium",
    home: { kind: "winner", matchId: "QF-01" },
    away: { kind: "winner", matchId: "QF-02" },
    bracketPath: "left",
  },
  {
    id: "SF-02",
    stage: "sf",
    matchday: 7,
    dateBR: "2026-07-15T18:00:00-03:00",
    venue: "Mercedes-Benz Stadium",
    home: { kind: "winner", matchId: "QF-03" },
    away: { kind: "winner", matchId: "QF-04" },
    bracketPath: "right",
  },
  {
    id: "THIRD-01",
    stage: "third",
    matchday: 8,
    dateBR: "2026-07-18T18:00:00-03:00",
    venue: "Hard Rock Stadium",
    home: { kind: "loser", matchId: "SF-01" },
    away: { kind: "loser", matchId: "SF-02" },
    bracketPath: "left",
  },
  {
    id: "FINAL-01",
    stage: "final",
    matchday: 9,
    dateBR: "2026-07-19T18:00:00-03:00",
    venue: "MetLife Stadium",
    home: { kind: "winner", matchId: "SF-01" },
    away: { kind: "winner", matchId: "SF-02" },
    bracketPath: "left",
  },
];

export const KNOCKOUT_STAGES: { id: Stage; label: string }[] = [
  { id: "r32", label: "16-avos" },
  { id: "r16", label: "Oitavas" },
  { id: "qf", label: "Quartas" },
  { id: "sf", label: "Semifinais" },
  { id: "third", label: "3º lugar" },
  { id: "final", label: "Final" },
];
