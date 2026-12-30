import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  advanceAfterCamp,
  createV13State,
  resolveLive,
  resolveLiveCall,
  resolveRomanceChoice,
} from "../src/game/v13Engine";
import {
  clearV13Save,
  formatSavedAtJa,
  isV13SaveFinished,
  loadV13Save,
  restoreV13Save,
  saveV13Save,
} from "../src/storage/v13Save";
import { InvalidRequest, parseUpload } from "../src/worker/validation";

const saveKey = "fairwind-solo:v13-saves:v1";
const data = new Map<string, string>();
const storage = {
  getItem: (key: string) => data.get(key) ?? null,
  setItem: (key: string, value: string) => data.set(key, value),
  removeItem: (key: string) => data.delete(key),
};

function run(week = 1) {
  return { ...createV13State("climax", "hongo_ct", "東北班"), week };
}

beforeEach(() => {
  data.clear();
  vi.stubGlobal("localStorage", storage);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.useRealTimers();
});

describe("v13 solo save", () => {
  it("reads an existing standalone v1 save and overwrites just the SOLO slot", () => {
    const game = run(2);
    const entry = {
      version: 1,
      slotKey: "SOLO",
      roomCode: "",
      waitingGate: null,
      savedAt: "2026-12-01T00:00:00Z",
      variant: game.variant,
      schoolId: game.schoolId,
      teamName: game.teamName,
      game,
    };
    data.set(saveKey, JSON.stringify({ SOLO: entry }));
    expect(loadV13Save()).toEqual(entry);
    const next = saveV13Save(run(3));
    expect(next).toMatchObject({
      version: 1,
      slotKey: "SOLO",
      roomCode: "",
      waitingGate: null,
      game: { week: 3 },
    });
    expect(JSON.parse(data.get(saveKey)!)).toEqual({ SOLO: next });
    expect(loadV13Save()).toEqual(next);
  });

  it.each([
    ["preparation", 99],
    ["study", 99],
    ["bond", 99],
    ["condition", 100],
  ] as const)("checks %s on local restore and Worker upload", (key, max) => {
    const original = saveV13Save(run(13))!;
    const snapshot = (value: number) => {
      const entry = structuredClone(original);
      entry.game.metrics[key] = value;
      return entry;
    };

    for (const value of [0, max]) {
      const save = snapshot(value);
      expect(restoreV13Save(save)).toEqual(save);
      expect(loadV13Save()).toEqual(save);
      expect(parseUpload({ save }).save).toEqual(save);
    }

    for (const value of [-1, 0.5, max + 1]) {
      const save = snapshot(value);
      expect(restoreV13Save(save)).toBeNull();
      expect(loadV13Save()).toEqual(snapshot(max));
      expect(() => parseUpload({ save })).toThrow(InvalidRequest);
    }
  });

  it("does not overwrite a valid game when validation fails", () => {
    const original = saveV13Save(run(2));
    expect(saveV13Save(run(14))).toBeNull();
    expect(loadV13Save()).toEqual(original);
  });

  it.each(["{", "null", "[]", "42"])(
    "recovers from invalid storage %s",
    (invalid) => {
      data.set(saveKey, invalid);
      expect(loadV13Save()).toBeNull();
      expect(() => clearV13Save()).not.toThrow();
      expect(saveV13Save(run())).toBeTruthy();
      expect(loadV13Save()?.game.week).toBe(1);
    },
  );

  it("rejects malformed saves, mismatched metadata and non-solo state", () => {
    const base = saveV13Save(run())!;
    for (const broken of [
      { ...base, version: 2 },
      { ...base, slotKey: "ROOM:ROOM01" },
      { ...base, savedAt: "yesterday" },
      { ...base, waitingGate: 1 },
      { ...base, roomCode: "ABC123" },
      { ...base, teamName: "別の班" },
      { ...base, schoolId: "online_ssh" },
      { ...base, variant: "novel" },
      { ...base, game: { ...base.game, week: 0 } },
      { ...base, game: { ...base.game, week: 14 } },
      { ...base, game: { ...base.game, week: 2.5 } },
      { ...base, game: { ...base.game, phase: "episode_result" } },
      { ...base, game: { ...base.game, variant: "unknown" } },
      { ...base, game: { ...base.game, schoolId: "unknown" } },
      { ...base, game: { ...base.game, metrics: { study: 42 } } },
    ]) {
      data.set(saveKey, JSON.stringify({ SOLO: broken }));
      expect(loadV13Save()).toBeNull();
    }
  });

  it("clears the solo save without touching unrelated data", () => {
    const unrelatedKey = "fairwind-save:v0.5";
    data.set(unrelatedKey, "old game");
    saveV13Save(run());
    clearV13Save();
    expect(loadV13Save()).toBeNull();
    expect(data.get(unrelatedKey)).toBe("old game");
  });

  it("returns safely if storage cannot be read or written", () => {
    vi.stubGlobal("localStorage", {
      getItem: () => {
        throw new Error("Storage disabled");
      },
      setItem: () => {
        throw new Error("Storage disabled");
      },
    });
    expect(loadV13Save()).toBeNull();
    expect(saveV13Save(run())).toBeNull();
    expect(() => clearV13Save()).not.toThrow();
  });

  it("restores an unresolved romance choice and can save its result", () => {
    const initial = run(13);
    const game = advanceAfterCamp({
      ...initial,
      phase: "camp_result",
      metrics: { ...initial.metrics, preparation: 65, bond: 60 },
      flags: {
        ...initial.flags,
        selectedContents: ["CT"],
        romanceRoute: true,
        romanceSealed: true,
      },
    });
    expect(game.phase).toBe("romance_choice");
    expect(saveV13Save(game)).not.toBeNull();
    const restored = loadV13Save()!.game;
    expect(restored.romanceChoice).toEqual(game.romanceChoice);
    expect(isV13SaveFinished(loadV13Save())).toBe(false);

    const resolved = resolveRomanceChoice(restored, "confess");
    expect(resolved.phase).toBe("romance_result");
    expect(resolved.romanceEpilogue?.tone).toBe("good");
    expect(saveV13Save(resolved)).not.toBeNull();
    expect(loadV13Save()?.game.romanceEpilogue).toEqual(
      resolved.romanceEpilogue,
    );
  });

  it("restores a saved live phone call and still accepts version 1 without it", () => {
    const initial = run(13);
    const live = resolveLive({ ...initial, phase: "live_ready" });
    const called = resolveLiveCall(live, 1);
    expect(called.liveResult?.phoneCall?.result?.face).toBe(1);
    expect(saveV13Save(called)).not.toBeNull();
    expect(loadV13Save()?.game.liveResult?.phoneCall).toEqual(
      called.liveResult?.phoneCall,
    );

    const {
      phoneCall: _phoneCall,
      decision: _decision,
      ...legacyResult
    } = live.liveResult!;
    const legacyGame = { ...live, liveResult: legacyResult };
    expect(saveV13Save(legacyGame)).not.toBeNull();
    expect(loadV13Save()?.game.liveResult).toEqual(legacyResult);
  });
});

describe("v13 save completion", () => {
  it.each(Array.from({ length: 13 }, (_, index) => index + 1))(
    "recognizes an in-progress save for week %i",
    (week) => {
      const saved = saveV13Save(run(week));
      expect(saved?.game.week).toBe(week);
      expect(isV13SaveFinished(saved)).toBe(false);
    },
  );

  it("recognizes a saved final summary as finished", () => {
    const completed = run(13);
    const saved = saveV13Save({
      ...completed,
      phase: "final_summary",
    });
    expect(isV13SaveFinished(saved)).toBe(true);
  });

  it("returns false for missing saves", () => {
    expect(isV13SaveFinished(null)).toBe(false);
    expect(isV13SaveFinished(undefined)).toBe(false);
  });
});

it("shows saved times in the player's local clock", () => {
  vi.useFakeTimers();
  vi.setSystemTime(new Date(2026, 11, 17, 23));
  expect(formatSavedAtJa(new Date(2026, 11, 17, 22, 55).toISOString())).toBe(
    "今日 22:55",
  );
  expect(formatSavedAtJa(new Date(2026, 11, 16, 9, 2).toISOString())).toBe(
    "12/16 09:02",
  );
  expect(formatSavedAtJa("invalid")).toBe("");
});
