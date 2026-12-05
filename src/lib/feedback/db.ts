/**
 * Feedback store: a single SQLite file (Node's built-in `node:sqlite`, no extra
 * dependency). Server-side only.
 *
 * The file lives outside the web root (default ./data/feedback.sqlite, set
 * FEEDBACK_DB_PATH to move it). It holds visitors' names and emails: keep it out
 * of git, back it up privately, and restrict file permissions on the server.
 */
import '@/lib/env';
import { DatabaseSync } from 'node:sqlite';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

const SCHEMA = `
PRAGMA journal_mode = WAL;
PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS admins (
  id            INTEGER PRIMARY KEY,
  username      TEXT    NOT NULL UNIQUE COLLATE NOCASE,
  display_name  TEXT    NOT NULL,
  password_hash TEXT    NOT NULL,
  disabled      INTEGER NOT NULL DEFAULT 0,
  created_at    INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS sessions (
  id_hash    TEXT    PRIMARY KEY,
  admin_id   INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  csrf       TEXT    NOT NULL,
  created_at INTEGER NOT NULL,
  expires_at INTEGER NOT NULL
);

-- Feedback posted from the website. Nothing is shown publicly until an admin approves it.
CREATE TABLE IF NOT EXISTS submissions (
  id          INTEGER PRIMARY KEY,
  name        TEXT    NOT NULL,
  email       TEXT,
  practice    TEXT,
  rating      INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  message     TEXT    NOT NULL,
  status      TEXT    NOT NULL DEFAULT 'pending' CHECK (status IN ('pending', 'approved', 'rejected')),
  created_at  INTEGER NOT NULL,
  reviewed_at INTEGER,
  reviewed_by INTEGER REFERENCES admins(id) ON DELETE SET NULL
);

CREATE INDEX IF NOT EXISTS submissions_status_idx ON submissions(status, created_at);
`;

/**
 * One-off upgrades, tracked with SQLite's user_version so each runs once.
 * 1: drop the tables of the first (invitation-only) design, which never held real data.
 */
const MIGRATIONS: string[] = [
  'DROP TABLE IF EXISTS feedback_events; DROP TABLE IF EXISTS feedback; DROP TABLE IF EXISTS requests;',
];

function migrate(conn: DatabaseSync): void {
  const { user_version: version } = conn.prepare('PRAGMA user_version').get() as { user_version: number };
  for (let v = version; v < MIGRATIONS.length; v++) {
    conn.exec('BEGIN');
    try {
      conn.exec(MIGRATIONS[v]);
      conn.exec(`PRAGMA user_version = ${v + 1}`);
      conn.exec('COMMIT');
    } catch (e) {
      conn.exec('ROLLBACK');
      throw e;
    }
  }
}

export function dbPath(): string {
  // Vercel functions can only write to /tmp, which is wiped whenever an instance
  // is recycled: fine for a preview, not for keeping real feedback.
  const fallback = process.env.VERCEL ? '/tmp/feedback.sqlite' : 'data/feedback.sqlite';
  return resolve(process.cwd(), process.env.FEEDBACK_DB_PATH || fallback);
}

const g = globalThis as { __jaFeedbackDb?: DatabaseSync };

export function db(): DatabaseSync {
  if (!g.__jaFeedbackDb) {
    const file = dbPath();
    mkdirSync(dirname(file), { recursive: true });
    const conn = new DatabaseSync(file);
    conn.exec(SCHEMA);
    migrate(conn);
    g.__jaFeedbackDb = conn;
  }
  return g.__jaFeedbackDb;
}
