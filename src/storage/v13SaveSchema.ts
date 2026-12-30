import { z } from "zod";
import type {
  SchoolId,
  V13GameState,
  V13Phase,
  V13Variant,
} from "../game/v13Types";

// Retain the v1 disk format so existing solo games resume without migration.
export interface V13SavedRun {
  version: 1;
  slotKey: "SOLO";
  roomCode: "";
  savedAt: string;
  variant: V13Variant;
  schoolId: SchoolId;
  teamName: string;
  game: V13GameState;
  waitingGate: null;
}

const variant = z.enum(["novel", "energy", "climax"] satisfies V13Variant[]);
const schoolId = z.enum([
  "hongo_ct",
  "oshima_hybrid",
  "mountain_visit",
  "online_ssh",
] satisfies SchoolId[]);
const phase = z.enum([
  "cutin",
  "energy_roll",
  "choose_actions",
  "event_play",
  "midterm_ready",
  "midterm_result",
  "finals_ready",
  "finals_result",
  "live_ready",
  "live_result",
  "afterparty_result",
  "camp_result",
  "romance_choice",
  "romance_result",
  "final_summary",
] satisfies V13Phase[]);
const statusPoints = z.number().int().min(0).max(99);
const metrics = z.object({
  preparation: statusPoints,
  study: statusPoints,
  bond: statusPoints,
  condition: z.number().int().min(0).max(100),
});
const text = z.string();
const object = z.record(z.string(), z.unknown());
const savedRun = z.strictObject({
  version: z.literal(1),
  slotKey: z.literal("SOLO"),
  roomCode: z.literal(""),
  savedAt: z.iso.datetime({ offset: true }),
  variant,
  schoolId,
  teamName: text,
  waitingGate: z.null(),
  game: z.object({
    week: z.number().int().min(1).max(13),
    phase,
    variant,
    schoolId,
    metrics,
    teamName: text,
    seed: z.number(),
    maxWeeks: z.literal(13),
    weeklyPlanVariants: object,
    flags: z.object({
      selectedContents: z.array(z.enum(["PT", "PD", "WS", "CT"])),
    }),
    queuedActions: z.array(z.enum(["preparation", "study", "meeting", "life"])),
    logs: z.array(object),
  }),
});

// Validate the envelope and core state, preserving the original game object
// with phase-specific fields that are not part of the minimal schema.
export function isSavedRun(value: unknown): value is V13SavedRun {
  const result = savedRun.safeParse(value);
  if (!result.success) return false;
  const { game, variant, schoolId, teamName } = result.data;
  return (
    variant === game.variant &&
    schoolId === game.schoolId &&
    teamName === game.teamName
  );
}
