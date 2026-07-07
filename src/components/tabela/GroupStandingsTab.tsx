import { Flag } from "@/components/Flag";
import { GROUP_COLORS } from "@/lib/data/calendar";
import { TEAMS, type Group } from "@/lib/data/matches";
import type { TeamStanding, ThirdPlaceStanding } from "@/lib/data/standings";

const ALL_GROUPS = "ABCDEFGHIJKL".split("") as Group[];

function positionClass(position: number): string {
  if (position === 1 || position === 2) return "bg-emerald-500/10";
  if (position === 3) return "bg-amber-500/10";
  return "opacity-60";
}

function GroupTable({ group, rows }: { group: Group; rows: TeamStanding[] }) {
  return (
    <div className="overflow-hidden rounded-xl border border-border/80 bg-card/60 backdrop-blur-sm">
      <div
        className="flex items-center justify-between border-b border-border/60 px-3 py-2"
        style={{ borderLeftWidth: 4, borderLeftColor: GROUP_COLORS[group] }}
      >
        <h3 className="font-display text-lg">Grupo {group}</h3>
        <span className="text-[10px] uppercase tracking-wide text-muted-foreground">
          {rows.filter((r) => r.played > 0).length > 0
            ? `${rows.filter((r) => r.played > 0).length * 2} jogos`
            : "Sem jogos"}
        </span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full min-w-[320px] text-sm">
          <thead>
            <tr className="border-b border-border/40 text-[10px] uppercase tracking-wide text-muted-foreground">
              <th className="px-2 py-2 text-left">#</th>
              <th className="px-2 py-2 text-left">Seleção</th>
              <th className="px-1 py-2 text-center">J</th>
              <th className="px-1 py-2 text-center">V</th>
              <th className="px-1 py-2 text-center">E</th>
              <th className="px-1 py-2 text-center">D</th>
              <th className="px-1 py-2 text-center">GP</th>
              <th className="px-1 py-2 text-center">GC</th>
              <th className="px-1 py-2 text-center">SG</th>
              <th className="px-2 py-2 text-center font-semibold">Pts</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const team = TEAMS[row.teamKey]!;
              const gd =
                row.goalDiff > 0 ? `+${row.goalDiff}` : String(row.goalDiff);

              return (
                <tr
                  key={row.teamKey}
                  className={`border-b border-border/30 last:border-0 ${positionClass(row.position)}`}
                >
                  <td className="px-2 py-2 text-muted-foreground">{row.position}</td>
                  <td className="px-2 py-2">
                    <div className="flex items-center gap-2">
                      <Flag code={team.code} />
                      <span className="truncate font-medium">{team.name}</span>
                    </div>
                  </td>
                  <td className="px-1 py-2 text-center text-muted-foreground">{row.played}</td>
                  <td className="px-1 py-2 text-center">{row.wins}</td>
                  <td className="px-1 py-2 text-center">{row.draws}</td>
                  <td className="px-1 py-2 text-center">{row.losses}</td>
                  <td className="px-1 py-2 text-center">{row.goalsFor}</td>
                  <td className="px-1 py-2 text-center">{row.goalsAgainst}</td>
                  <td className="px-1 py-2 text-center">{gd}</td>
                  <td className="px-2 py-2 text-center font-display text-base">{row.points}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function ThirdPlaceRaceTable({ rows }: { rows: ThirdPlaceStanding[] }) {
  if (rows.length === 0) {
    return (
      <p className="text-sm text-muted-foreground">
        A corrida dos 3º colocados aparece conforme os grupos forem sendo definidos.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-border/80 bg-card/60">
      <table className="w-full min-w-[480px] text-sm">
        <thead>
          <tr className="border-b border-border/60 text-[10px] uppercase tracking-wide text-muted-foreground">
            <th className="px-3 py-2 text-left">#</th>
            <th className="px-3 py-2 text-left">Seleção</th>
            <th className="px-2 py-2 text-center">Grp</th>
            <th className="px-2 py-2 text-center">Pts</th>
            <th className="px-2 py-2 text-center">SG</th>
            <th className="px-2 py-2 text-center">GP</th>
            <th className="px-3 py-2 text-center">Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => {
            const team = TEAMS[row.teamKey]!;
            const gd =
              row.goalDiff > 0 ? `+${row.goalDiff}` : String(row.goalDiff);

            return (
              <tr
                key={row.teamKey}
                className={`border-b border-border/30 last:border-0 ${
                  row.qualifies ? "bg-emerald-500/10" : "opacity-70"
                }`}
              >
                <td className="px-3 py-2 text-muted-foreground">{index + 1}</td>
                <td className="px-3 py-2">
                  <div className="flex items-center gap-2">
                    <Flag code={team.code} />
                    <span className="font-medium">{team.name}</span>
                  </div>
                </td>
                <td className="px-2 py-2 text-center font-medium">{row.group}</td>
                <td className="px-2 py-2 text-center font-display">{row.points}</td>
                <td className="px-2 py-2 text-center">{gd}</td>
                <td className="px-2 py-2 text-center">{row.goalsFor}</td>
                <td className="px-3 py-2 text-center">
                  {row.qualifies ? (
                    <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 text-xs font-medium text-emerald-400">
                      Classificado
                    </span>
                  ) : (
                    <span className="text-xs text-muted-foreground">Eliminado</span>
                  )}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function GroupStandingsTab({
  standings,
  thirdPlaceRace,
  finishedCount,
}: {
  standings: Record<Group, TeamStanding[]>;
  thirdPlaceRace: ThirdPlaceStanding[];
  finishedCount: number;
}) {
  return (
    <div className="space-y-8">
      <div className="flex flex-wrap items-center gap-3 text-sm text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-500/80" />
          1º e 2º — classificados
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-amber-500/80" />
          3º — disputa vaga
        </span>
        <span className="ml-auto">{finishedCount}/72 jogos contabilizados</span>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {ALL_GROUPS.map((group) => (
          <GroupTable key={group} group={group} rows={standings[group] ?? []} />
        ))}
      </div>

      <section>
        <h2 className="mb-1 font-display text-2xl">Melhores 3º colocados</h2>
        <p className="mb-4 text-sm text-muted-foreground">
          Os 8 melhores terceiros colocados avançam para o mata-mata (de 12 grupos).
        </p>
        <ThirdPlaceRaceTable rows={thirdPlaceRace} />
      </section>
    </div>
  );
}
