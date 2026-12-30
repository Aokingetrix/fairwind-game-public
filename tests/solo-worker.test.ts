import { readFileSync } from "node:fs";
import { DatabaseSync } from "node:sqlite";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import {
  advanceAfterEpisode,
  advanceFromCutin,
  chooseEpisodeOption,
  commitWeeklyActions,
  createV13State,
} from "../src/game/v13Engine";
import worker from "../src/worker/solo";

// Exercise the production SQL and foreign keys with SQLite in memory.
let db: DatabaseSync;
const env: Parameters<typeof worker.fetch>[1] = {
  SOLO_DB: {
    prepare(sql) {
      const statement = db.prepare(sql);
      let params: (number | string)[] = [];
      return {
        bind(...args) {
          params = args;
          return this;
        },
        async first<T>() {
          return (statement.get(...params) as T) ?? null;
        },
        async run() {
          return {
            meta: { changes: Number(statement.run(...params).changes) },
          };
        },
      };
    },
    async batch(statements) {
      db.exec("BEGIN");
      try {
        const results = [];
        for (const statement of statements) results.push(await statement.run());
        db.exec("COMMIT");
        return results;
      } catch (error) {
        db.exec("ROLLBACK");
        throw error;
      }
    },
  },
};

beforeEach(() => {
  db = new DatabaseSync(":memory:");
  db.exec(readFileSync("migrations/solo/0001_cloud.sql", "utf8"));
});
afterEach(() => db.close());

const origin = "https://game.example";
function send(
  method: string,
  path: string,
  cookie = "",
  body?: unknown,
  source = origin,
) {
  return worker.fetch(
    new Request(origin + "/api/" + path, {
      method,
      headers: {
        Origin: source,
        Cookie: cookie,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    }),
    env,
  );
}
async function consent(cookie = "") {
  const res = await send("POST", "consent", cookie, { consent: true });
  expect(res.status).toBe(200);
  const value = res.headers.get("set-cookie")!;
  expect(value).toMatch(/HttpOnly; SameSite=Strict; Max-Age=7776000; Secure/);
  return value.split(";")[0];
}

function checkpoint() {
  let game = createV13State("climax", "hongo_ct", "保存テスト", 42);
  game = commitWeeklyActions(advanceFromCutin(game), ["preparation", "life"]);
  for (let i = 0; i < 8 && game.phase === "event_play"; i++) {
    const e = game.activeEpisode!;
    game =
      e.choices && !e.resolved
        ? chooseEpisodeOption(game, e.choices[0].id)
        : advanceAfterEpisode(game);
  }
  expect(game.week).toBe(2);
  return {
    version: 1,
    slotKey: "SOLO",
    roomCode: "",
    savedAt: new Date().toISOString(),
    variant: game.variant,
    teamName: game.teamName,
    schoolId: game.schoolId,
    waitingGate: null,
    game,
  };
}

describe("solo consent and storage", () => {
  it("requires a same-origin opt-in and never accepts a caller-selected identifier", async () => {
    expect((await send("POST", "consent", "", { consent: false })).status).toBe(
      400,
    );
    expect(
      (
        await send(
          "POST",
          "consent",
          "",
          { consent: true },
          "https://other.example",
        )
      ).status,
    ).toBe(403);
    for (const [method, path] of [
      ["PUT", "save"],
      ["GET", "save"],
      ["POST", "feedback"],
      ["DELETE", "data"],
    ]) {
      expect((await send(method, path)).status).toBe(401);
    }
    expect(db.prepare("SELECT * FROM solo_sessions").all()).toHaveLength(0);
    const supplied = "fw_intern=" + "0".repeat(64);
    const cookie = await consent(supplied);
    expect(cookie).not.toBe(supplied);
    expect(await consent(cookie)).toBe(cookie);
    const row = db.prepare("SELECT session_hash FROM solo_sessions").get()!;
    expect(row.session_hash).not.toBe(cookie.split("=")[1]);
  });

  it("rejects cross-origin requests even with a valid cookie", async () => {
    const cookie = await consent();
    for (const [method, path] of [
      ["GET", "save"],
      ["PUT", "save"],
      ["POST", "feedback"],
      ["DELETE", "data"],
    ]) {
      expect(
        (await send(method, path, cookie, undefined, "https://another.example"))
          .status,
      ).toBe(403);
    }
    expect((await send("GET", "save", cookie)).status).toBe(200);
  });

  it("keeps punctuation and SQL-like text as bound data in the owner's rows", async () => {
    const cookie = await consent();
    const save = checkpoint();
    const team = "O'Connor; ? --";
    save.game.teamName = save.teamName = team;
    const text = "記念カード ' ; SELECT ?, '１' -- また遊びたい";
    expect((await send("PUT", "save", cookie, { save })).status).toBe(200);
    expect((await send("POST", "feedback", cookie, { text })).status).toBe(200);
    expect(db.prepare("SELECT body FROM solo_feedback").all()).toEqual([
      { body: text },
    ]);
    expect(
      (await (await send("GET", "save", cookie)).json()).save.teamName,
    ).toBe(team);
    expect(
      JSON.stringify(db.prepare("SELECT events_json FROM solo_weeks").all()),
    ).not.toContain(team);
  });

  it("applies the rate limit before writes and leaves deletion available", async () => {
    const cookie = await consent();
    const denied = {
      ...env,
      SOLO_WRITE_LIMIT: { limit: async () => ({ success: false }) },
    };
    for (const [method, path] of [
      ["POST", "consent"],
      ["PUT", "save"],
      ["GET", "save"],
      ["POST", "feedback"],
      ["DELETE", "data"],
    ]) {
      const result = await worker.fetch(
        new Request(origin + "/api/" + path, {
          method,
          headers: { Origin: origin, Cookie: cookie },
        }),
        denied,
      );
      expect(result.status).toBe(method === "DELETE" ? 200 : 429);
    }
  });

  it("restores only this browser's latest slot and stores a single narrow weekly projection", async () => {
    const a = await consent(),
      b = await consent();
    const save = checkpoint();
    for (let i = 0; i < 2; i++)
      expect((await send("PUT", "save", a, { save })).status).toBe(200);
    const older = {
      ...save,
      savedAt: new Date(0).toISOString(),
      game: { ...save.game, seed: 11 },
    };
    expect((await send("PUT", "save", a, { save: older })).status).toBe(409);
    const restored = await send("GET", "save", a);
    expect(await restored.json()).toEqual({ save });
    expect(restored.headers.get("cache-control")).toContain("no-store");
    expect(await (await send("GET", "save", b)).json()).toEqual({ save: null });
    const weeks = db.prepare("SELECT * FROM solo_weeks").all();
    expect(weeks).toHaveLength(1);
    expect(weeks[0]).toMatchObject({ week: 1, seed: 42, school: "hongo_ct" });
    const events = JSON.parse(String(weeks[0].events_json));
    expect(events).toEqual(
      save.game.logs.map(({ id, week, tone, deltas }) => ({
        id,
        week,
        tone,
        deltas,
      })),
    );
    expect(JSON.stringify(weeks)).not.toContain(save.teamName);
  });

  it("rejects room slots, invalid analytics, oversized bodies and invalid feedback", async () => {
    const cookie = await consent();
    const save = checkpoint();
    for (const patch of [
      { roomCode: "ABC123" },
      { unrecognizedMetadata: "not part of a save" },
      { game: { ...save.game, logs: [...save.game.logs, save.game.logs[0]] } },
      { waitingGate: 1 },
      { game: { ...save.game, logs: [{ id: "bad" }] } },
    ]) {
      expect(
        (await send("PUT", "save", cookie, { save: { ...save, ...patch } }))
          .status,
      ).toBe(400);
    }
    expect(
      (await send("PUT", "save", cookie, { save: "x".repeat(131072) })).status,
    ).toBe(413);
    for (const text of ["   ", "あ".repeat(501)])
      expect((await send("POST", "feedback", cookie, { text })).status).toBe(
        400,
      );
    expect(await (await send("GET", "save", cookie)).json()).toEqual({
      save: null,
    });
  });

  it("limits feedback, and revocation removes only the caller's data", async () => {
    const a = await consent(),
      b = await consent();
    const save = checkpoint();
    for (const cookie of [a, b]) {
      expect((await send("PUT", "save", cookie, { save })).status).toBe(200);
      expect(
        (await send("POST", "feedback", cookie, { text: "感想" })).status,
      ).toBe(200);
    }
    for (let i = 1; i <= 5; i++)
      expect((await send("POST", "feedback", a, { text: "感想" })).status).toBe(
        i < 5 ? 200 : 429,
      );
    const revoked = await send("DELETE", "data", a);
    expect(revoked.headers.get("set-cookie")).toContain("Max-Age=0");
    for (const table of ["solo_sessions", "solo_weeks", "solo_feedback"])
      expect(db.prepare("SELECT * FROM " + table).all()).toHaveLength(1);
    expect((await send("GET", "save", a)).status).toBe(401);
    expect(await (await send("GET", "save", b)).json()).toEqual({ save });
  });

  it("bounds accumulated weeks and refuses expired sessions before scheduled cleanup", async () => {
    const cookie = await consent();
    await send("PUT", "save", cookie, { save: checkpoint() });
    await send("POST", "feedback", cookie, { text: "感想" });
    for (let i = 0; i < 131; i++)
      db.prepare(
        "INSERT INTO solo_weeks SELECT session_hash,?, 'hongo_ct',1,'[]',last_active FROM solo_sessions",
      ).run(100 + i);
    expect(db.prepare("SELECT * FROM solo_weeks").all()).toHaveLength(130);
    db.exec("UPDATE solo_sessions SET last_active=0");
    expect((await send("GET", "save", cookie)).status).toBe(401);
    await worker.scheduled({}, env);
    for (const table of ["solo_sessions", "solo_weeks", "solo_feedback"])
      expect(db.prepare("SELECT * FROM " + table).all()).toHaveLength(0);
  });
});
