import type { V13GameState } from "../game/v13Types";
import { isSavedRun, type V13SavedRun } from "./v13SaveSchema";

export { isSavedRun, type V13SavedRun };

const saveKey = "fairwind-solo:v13-saves:v1";

export function loadV13Save(): V13SavedRun | null {
  try {
    const raw = localStorage.getItem(saveKey);
    if (!raw) return null;
    const slot: unknown = JSON.parse(raw)?.SOLO;
    return isSavedRun(slot) ? slot : null;
  } catch {
    // Play can continue if storage is unavailable or the save is unreadable.
    return null;
  }
}

export function isV13SaveFinished(
  run: V13SavedRun | null | undefined,
): boolean {
  return Boolean(run && run.game.phase === "final_summary");
}

export function saveV13Save(game: V13GameState): V13SavedRun | null {
  const entry: V13SavedRun = {
    version: 1,
    slotKey: "SOLO",
    roomCode: "",
    waitingGate: null,
    savedAt: new Date().toISOString(),
    variant: game.variant,
    schoolId: game.schoolId,
    teamName: game.teamName,
    game,
  };
  return restoreV13Save(entry);
}

// Restoring a snapshot preserves its revision so retries remain idempotent.
export function restoreV13Save(entry: V13SavedRun): V13SavedRun | null {
  if (!isSavedRun(entry)) return null;
  try {
    localStorage.setItem(saveKey, JSON.stringify({ SOLO: entry }));
    return entry;
  } catch {
    return null;
  }
}

export function clearV13Save(): void {
  try {
    localStorage.removeItem(saveKey);
  } catch {
    // Storage access may be denied.
  }
}

export function formatSavedAtJa(iso: string): string {
  const date = new Date(iso);
  if (!Number.isFinite(date.getTime())) return "";
  const now = new Date();
  const day =
    date.toDateString() === now.toDateString()
      ? "今日"
      : `${date.getMonth() + 1}/${date.getDate()}`;
  const hours = String(date.getHours()).padStart(2, "0");
  const minutes = String(date.getMinutes()).padStart(2, "0");
  return `${day} ${hours}:${minutes}`;
}
