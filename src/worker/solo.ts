import { z } from "zod";
import { InvalidRequest, parseUpload } from "./validation";

type Result = { meta: { changes: number } };
interface Statement {
  bind(...args: (string | number)[]): Statement;
  first<T>(): Promise<T | null>;
  run(): Promise<Result>;
}
interface Environment {
  SOLO_DB: {
    prepare(sql: string): Statement;
    batch(statements: Statement[]): Promise<Result[]>;
  };
  SOLO_WRITE_LIMIT?: {
    limit(options: { key: string }): Promise<{ success: boolean }>;
  };
}

const lifetime = 90 * 86400;
const cookieName = "fw_intern";
const maxBytes = 128 * 1024;
const now = () => Math.floor(Date.now() / 1000);

function json(data: unknown, status = 200, cookie?: string) {
  const headers = new Headers({
    "Cache-Control": "private, no-store",
    "X-Content-Type-Options": "nosniff",
  });
  if (cookie) headers.set("Set-Cookie", cookie);
  return Response.json(data, { status, headers });
}

// Limit chunked uploads as well as those with a Content-Length header.
async function readBody(request: Request, limit: number) {
  if (
    request.headers.get("Content-Type")?.split(";")[0].trim().toLowerCase() !==
    "application/json"
  )
    throw new InvalidRequest(415);
  if (Number(request.headers.get("Content-Length")) > limit)
    throw new InvalidRequest(413);
  const reader = request.body?.getReader();
  if (!reader) throw new InvalidRequest(400);
  let size = 0;
  const bytes = new Uint8Array(limit);
  for (;;) {
    const { done, value } = await reader.read();
    if (done) break;
    if (size + value.length > limit) {
      await reader.cancel();
      throw new InvalidRequest(413);
    }
    bytes.set(value, size);
    size += value.length;
  }
  try {
    return JSON.parse(
      new TextDecoder("utf-8", { fatal: true }).decode(bytes.subarray(0, size)),
    ) as unknown;
  } catch {
    throw new InvalidRequest(400);
  }
}

function hex(bytes: Uint8Array) {
  return Array.from(bytes, (n) => n.toString(16).padStart(2, "0")).join("");
}

async function hash(token: string) {
  return hex(
    new Uint8Array(
      await crypto.subtle.digest("SHA-256", new TextEncoder().encode(token)),
    ),
  );
}

async function handle(req: Request, env: Environment) {
  const url = new URL(req.url);
  const origin = req.headers.get("Origin");
  const site = req.headers.get("Sec-Fetch-Site");
  if (
    (site && site !== "same-origin") ||
    (origin !== url.origin &&
      !(req.method === "GET" && !origin && site === "same-origin"))
  )
    throw new InvalidRequest(403);
  const route = req.method + " " + url.pathname;
  if (
    ![
      "POST /api/consent",
      "GET /api/save",
      "PUT /api/save",
      "POST /api/feedback",
      "DELETE /api/data",
    ].includes(route)
  )
    throw new InvalidRequest(404);
  const db = env.SOLO_DB;
  const at = now();
  const raw = req.headers
    .get("Cookie")
    ?.match(/(?:^|;\s*)fw_intern=([0-9a-f]{64})(?:;|$)/)?.[1];
  if (!raw && route !== "POST /api/consent") throw new InvalidRequest(401);
  const token = raw ?? hex(crypto.getRandomValues(new Uint8Array(32)));
  const session = await hash(token);
  // New sessions/feedback share an IP budget. Routine sync uses its browser's
  // own budget so a group on the same network can play together.
  if (req.method !== "DELETE" && env.SOLO_WRITE_LIMIT) {
    const key =
      req.method === "POST"
        ? "post:" + (req.headers.get("CF-Connecting-IP") ?? "local")
        : "sync:" + session;
    const limit = await env.SOLO_WRITE_LIMIT.limit({ key });
    if (!limit.success) throw new InvalidRequest(429);
  }
  function cookie(value: string) {
    const secure =
      url.protocol === "https:" ||
      !["localhost", "127.0.0.1", "[::1]"].includes(url.hostname);
    return (
      cookieName +
      "=" +
      value +
      "; Path=/api; HttpOnly; SameSite=Strict; Max-Age=" +
      (value ? lifetime : 0) +
      (secure ? "; Secure" : "")
    );
  }
  const ok = () => json({ ok: true }, 200, cookie(token));
  if (route === "POST /api/consent") {
    if (
      !z
        .strictObject({ consent: z.literal(true) })
        .safeParse(await readBody(req, 256)).success
    )
      throw new InvalidRequest(400);
    if (raw) {
      const existing = await db
        .prepare(
          "UPDATE solo_sessions SET last_active=? WHERE session_hash=? AND last_active>?",
        )
        .bind(at, session, at - lifetime)
        .run();
      if (existing.meta.changes) return ok();
    }
    // Never accept an unknown caller-supplied token for a new session.
    const fresh = raw ? hex(crypto.getRandomValues(new Uint8Array(32))) : token;
    await db
      .prepare(
        "INSERT INTO solo_sessions(session_hash,last_active) VALUES(?,?)",
      )
      .bind(raw ? await hash(fresh) : session, at)
      .run();
    return json({ ok: true }, 200, cookie(fresh));
  }
  if (route === "DELETE /api/data") {
    const removed = await db
      .prepare("DELETE FROM solo_sessions WHERE session_hash=?")
      .bind(session)
      .run();
    return json(
      { ok: !!removed.meta.changes },
      removed.meta.changes ? 200 : 401,
      cookie(""),
    );
  }
  if (route === "GET /api/save") {
    const row = await db
      .prepare(
        "UPDATE solo_sessions SET last_active=? WHERE session_hash=? AND last_active>? RETURNING save_json",
      )
      .bind(at, session, at - lifetime)
      .first<{ save_json: string | null }>();
    if (!row) throw new InvalidRequest(401);
    return json(
      { save: row.save_json ? JSON.parse(row.save_json) : null },
      200,
      cookie(token),
    );
  }
  if (route === "POST /api/feedback") {
    const result = z
      .strictObject({
        text: z
          .string()
          .trim()
          .min(1)
          .max(500)
          .refine((text) => !text.includes("\0")),
      })
      .safeParse(await readBody(req, 4096));
    if (!result.success) throw new InvalidRequest(400);
    const [active, inserted] = await db.batch([
      db
        .prepare(
          "UPDATE solo_sessions SET last_active=? WHERE session_hash=? AND last_active>?",
        )
        .bind(at, session, at - lifetime),
      db
        .prepare(
          `INSERT INTO solo_feedback(session_hash,body,created_at)
        SELECT session_hash,?,? FROM solo_sessions WHERE session_hash=? AND last_active>?
        AND (SELECT COUNT(*) FROM solo_feedback WHERE session_hash=? AND created_at>=?) < 5`,
        )
        .bind(
          result.data.text,
          at,
          session,
          at - lifetime,
          session,
          at - (at % 86400),
        ),
    ]);
    if (!active.meta.changes) throw new InvalidRequest(401);
    if (!inserted.meta.changes) throw new InvalidRequest(429);
    return ok();
  }
  const { save, savedMs, serialized, weeks } = parseUpload(
    await readBody(req, maxBytes),
  );
  // D1 batches are atomic. Require the accepted revision in the second statement
  // so concurrent retries and stale uploads cannot introduce analytics rows.
  const writes = [
    db
      .prepare(
        `UPDATE solo_sessions SET save_json=?, saved_ms=?, last_active=?
      WHERE session_hash=? AND last_active>? AND (saved_ms IS NULL OR saved_ms<?)`,
      )
      .bind(serialized, savedMs, at, session, at - lifetime, savedMs),
  ];
  if (weeks.length)
    writes.push(
      db
        .prepare(
          `INSERT INTO solo_weeks(session_hash,seed,school,week,events_json,created_at)
    SELECT session_hash,?,?,json_extract(w.value,'$.week'),json_extract(w.value,'$.events'),?
    FROM solo_sessions, json_each(?) w
    WHERE session_hash=? AND saved_ms=? AND save_json=? AND last_active>?
    ON CONFLICT(session_hash,seed,week) DO NOTHING`,
        )
        .bind(
          save.game.seed,
          save.schoolId,
          at,
          JSON.stringify(weeks),
          session,
          savedMs,
          serialized,
          at - lifetime,
        ),
    );
  const [updated] = await db.batch(writes);
  if (!updated.meta.changes) {
    const current = await db
      .prepare(
        "SELECT saved_ms=? AND save_json=? AS duplicate FROM solo_sessions WHERE session_hash=? AND last_active>?",
      )
      .bind(savedMs, serialized, session, at - lifetime)
      .first<{ duplicate: number }>();
    if (!current) throw new InvalidRequest(401);
    if (!current.duplicate) throw new InvalidRequest(409);
  }
  return ok();
}

export default {
  async fetch(request: Request, env: Environment): Promise<Response> {
    try {
      return await handle(request, env);
    } catch (error) {
      return json(
        { ok: false },
        error instanceof InvalidRequest ? error.status : 503,
      );
    }
  },
  async scheduled(_event: unknown, env: Environment) {
    await env.SOLO_DB.prepare("DELETE FROM solo_sessions WHERE last_active<=?")
      .bind(now() - lifetime)
      .run();
  },
};
