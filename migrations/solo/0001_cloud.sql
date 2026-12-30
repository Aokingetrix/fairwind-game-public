-- All timestamps are server-side Unix seconds except saved_ms, the local slot revision.
CREATE TABLE solo_sessions (
  session_hash TEXT PRIMARY KEY,
  last_active INTEGER NOT NULL,
  saved_ms INTEGER,
  save_json TEXT
);
CREATE INDEX solo_expiry ON solo_sessions(last_active);

CREATE TABLE solo_weeks (
  session_hash TEXT NOT NULL REFERENCES solo_sessions(session_hash) ON DELETE CASCADE,
  seed INTEGER NOT NULL,
  school TEXT NOT NULL,
  week INTEGER NOT NULL CHECK(week BETWEEN 1 AND 13),
  events_json TEXT NOT NULL,
  created_at INTEGER NOT NULL,
  UNIQUE(session_hash, seed, week)
);
CREATE INDEX solo_recent_weeks ON solo_weeks(session_hash, created_at);

CREATE TABLE solo_feedback (
  session_hash TEXT NOT NULL REFERENCES solo_sessions(session_hash) ON DELETE CASCADE,
  body TEXT NOT NULL CHECK(length(body) BETWEEN 1 AND 500),
  created_at INTEGER NOT NULL
);
CREATE INDEX solo_recent_feedback ON solo_feedback(session_hash, created_at);

-- Bound history even for browsers that continuously renew the session.
CREATE TRIGGER trim_weeks AFTER INSERT ON solo_weeks BEGIN
  DELETE FROM solo_weeks WHERE rowid IN (
    SELECT rowid FROM solo_weeks WHERE session_hash = NEW.session_hash
    ORDER BY created_at DESC, rowid DESC LIMIT -1 OFFSET 130
  );
END;
CREATE TRIGGER trim_feedback AFTER INSERT ON solo_feedback BEGIN
  DELETE FROM solo_feedback WHERE rowid IN (
    SELECT rowid FROM solo_feedback WHERE session_hash = NEW.session_hash
    ORDER BY created_at DESC, rowid DESC LIMIT -1 OFFSET 20
  );
END;
