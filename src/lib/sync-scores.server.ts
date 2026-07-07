import { createServerFn } from "@tanstack/react-start";
import { runScoreSync, type ScoreSyncResult } from "@/lib/score-sync";

export const syncLiveScores = createServerFn({ method: "POST" }).handler(
  async (): Promise<ScoreSyncResult> => {
    return runScoreSync(process.env as Record<string, string | undefined>);
  },
);

/** Sync manual do admin — ignora janela de horário e sempre chama a API. */
export const syncLiveScoresForce = createServerFn({ method: "POST" }).handler(
  async (): Promise<ScoreSyncResult> => {
    return runScoreSync(process.env as Record<string, string | undefined>, Date.now(), {
      force: true,
    });
  },
);
