import type { ResolvedBracketMatch } from "@/lib/data/knockout-bracket";
import { BracketPhaseView } from "@/components/tabela/bracket/BracketPhaseView";

export function KnockoutBracketTab({
  matches,
  now,
}: {
  matches: ResolvedBracketMatch[];
  now: number;
}) {
  return (
    <div className="space-y-4">
      <p className="text-sm text-muted-foreground">
        Navegue pelas fases do mata-mata. Toque em cada etapa para ver os confrontos.
      </p>

      <BracketPhaseView matches={matches} now={now} />
    </div>
  );
}
