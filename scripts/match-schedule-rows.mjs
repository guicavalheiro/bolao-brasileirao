import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");

/** @returns {{ match_id: string, stage: string, kickoff_at: string }[]} */
export function loadMatchScheduleRows() {
  const matchesTs = readFileSync(join(root, "src/lib/data/matches.ts"), "utf8");
  const knockoutTs = readFileSync(join(root, "src/lib/data/knockout-bracket.ts"), "utf8");

  const groupRows = [];
  for (const match of matchesTs.matchAll(/m\("([^"]+)",\s*\d+,\s*"([^"]+)",\s*"([^"]+)"/g)) {
    const [, id, date, time] = match;
    groupRows.push({ match_id: id, stage: "group", kickoff_at: `${date}T${time}:00-03:00` });
  }

  const knockoutRows = [];
  for (const match of knockoutTs.matchAll(
    /id: "([^"]+)",\s*\n\s*stage: "([^"]+)",[\s\S]*?dateBR: "([^"]+)"/g,
  )) {
    const [, id, stage, kickoff] = match;
    knockoutRows.push({ match_id: id, stage, kickoff_at: kickoff });
  }

  const allRows = [...groupRows, ...knockoutRows];
  if (allRows.length !== 104) {
    throw new Error(`Expected 104 matches, got ${allRows.length}`);
  }

  return allRows;
}
