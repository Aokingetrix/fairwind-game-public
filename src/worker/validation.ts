import { z } from "zod";
import { isSavedRun, type V13SavedRun } from "../storage/v13SaveSchema";

export class InvalidRequest extends Error {
  constructor(readonly status: number) {
    super();
  }
}

// Project only known action IDs, effects and tones. Never copy log prose or names.
const change = z.number().min(-100).max(100).optional();
const event = z.object({
  id: z
    .string()
    .regex(
      /^w(?:[1-9]|1[0-3])-(?:(?:preparation|study|meeting|life)-\d{1,2}|cold|midterm|finals|may-fallback|june-fallback|live|live-call|live-decision|afterparty|camp|romance)$/,
    ),
  week: z.number().int().min(1).max(13),
  tone: z.enum(["good", "normal", "bad"]),
  deltas: z
    .object({
      study: change,
      preparation: change,
      bond: change,
      condition: change,
    })
    .optional(),
});
function weeklyLogs(save: V13SavedRun) {
  const { week, phase, logs } = save.game;
  const completed = phase === "final_summary" ? 13 : week - 1;
  const seen = new Set<string>();
  const grouped = new Map<number, z.infer<typeof event>[]>();
  for (const entry of logs) {
    const result = event.safeParse(entry);
    if (
      !result.success ||
      result.data.week > week ||
      seen.has(result.data.id) ||
      !result.data.id.startsWith("w" + result.data.week + "-")
    )
      throw new InvalidRequest(400);
    seen.add(result.data.id);
    if (result.data.week > completed) continue;
    const events = grouped.get(result.data.week) ?? [];
    events.push(result.data);
    grouped.set(result.data.week, events);
  }
  return Array.from(grouped, ([week, events]) => ({ week, events }));
}

// Validate the upload independently of the local save reader. Only the
// projection below is used for aggregation. The full slot is private to its owner.
export function parseUpload(value: unknown) {
  const payload = z.strictObject({ save: z.unknown() }).safeParse(value);
  const save = payload.success ? payload.data.save : null;
  if (
    !isSavedRun(save) ||
    save.variant !== "climax" ||
    !save.teamName.trim() ||
    save.teamName.length > 20 ||
    save.teamName.includes("\0") ||
    !Number.isSafeInteger(save.game.seed) ||
    save.game.seed < 0 ||
    save.game.seed > 0xffffffff ||
    save.game.logs.length > 64 ||
    (save.game.phase === "final_summary" && save.game.week !== 13)
  )
    throw new InvalidRequest(400);
  const savedMs = Date.parse(save.savedAt);
  if (!Number.isFinite(savedMs) || savedMs > Date.now() + 300000)
    throw new InvalidRequest(400);
  const serialized = JSON.stringify(save);
  const weeks = weeklyLogs(save);
  return { save, savedMs, serialized, weeks };
}
