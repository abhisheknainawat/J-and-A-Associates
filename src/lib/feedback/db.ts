/**
 * Feedback store. Server-side only. Two backends behind one async interface:
 *
 * - Turso (hosted libSQL, SQLite-compatible) when TURSO_DATABASE_URL is set.
 *   Needed on Vercel and other serverless hosts, which have no lasting disk.
 *   Uses the HTTP client, so there is no native add-on to bundle.
 * - Otherwise a local SQLite file via Node's built-in `node:sqlite`
 *   (default ./data/feedback.sqlite, set FEEDBACK_DB_PATH to move it).
 *
 * Either way the data includes visitors' names and emails: keep the file out of
 * git and the Turso token secret, and back the data up privately.
 */
import '@/lib/env';
import { mkdirSync } from 'node:fs';
import { dirname, resolve } from 'node:path';

type Arg = string | number | null;
export interface RunResult { changes: number; lastInsertRowid: number }
export interface Db {
  all<T>(sql: string, args?: Arg[]): Promise<T[]>;
  get<T>(sql: string, args?: Arg[]): Promise<T | undefined>;
  run(sql: string, args?: Arg[]): Promise<RunResult>;
}

const SCHEMA = `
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
 * One-off upgrades for local files, tracked with SQLite's user_version so each
 * runs once. 1: drop the tables of the first (invitation-only) design, which
 * never held real data. A Turso database starts fresh and needs none of these.
 */
const MIGRATIONS: string[] = [
  'DROP TABLE IF EXISTS feedback_events; DROP TABLE IF EXISTS feedback; DROP TABLE IF EXISTS requests;',
];

export const usingTurso = () => !!process.env.TURSO_DATABASE_URL;

export function dbPath(): string {
  // On Vercel without Turso, /tmp is the only writable path. It is wiped
  // whenever an instance is recycled, so it is only good for a quick preview.
  const fallback = process.env.VERCEL ? '/tmp/feedback.sqlite' : 'data/feedback.sqlite';
  return resolve(process.cwd(), process.env.FEEDBACK_DB_PATH || fallback);
}

async function openLocal(): Promise<Db> {
  const { DatabaseSync } = await import('node:sqlite');
  const file = dbPath();
  mkdirSync(dirname(file), { recursive: true });
  const conn = new DatabaseSync(file);
  conn.exec('PRAGMA journal_mode = WAL; PRAGMA foreign_keys = ON;');
  conn.exec(SCHEMA);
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
  return {
    async all<T>(sql: string, args: Arg[] = []) { return conn.prepare(sql).all(...args) as T[]; },
    async get<T>(sql: string, args: Arg[] = []) { return conn.prepare(sql).get(...args) as T | undefined; },
    async run(sql: string, args: Arg[] = []) {
      const r = conn.prepare(sql).run(...args);
      return { changes: Number(r.changes), lastInsertRowid: Number(r.lastInsertRowid) };
    },
  };
}

async function openTurso(): Promise<Db> {
  const { createClient } = await import('@libsql/client/web');
  const client = createClient({ url: process.env.TURSO_DATABASE_URL!, authToken: process.env.TURSO_AUTH_TOKEN });
  await client.executeMultiple(SCHEMA);
  const rows = async <T>(sql: string, args: Arg[]) => {
    const rs = await client.execute({ sql, args });
    return rs.rows.map((row) => Object.fromEntries(rs.columns.map((c, i) => [c, row[i]]))) as T[];
  };
  return {
    all: (sql, args = []) => rows(sql, args),
    async get<T>(sql: string, args: Arg[] = []) { return (await rows<T>(sql, args))[0]; },
    async run(sql: string, args: Arg[] = []) {
      const rs = await client.execute({ sql, args });
      return { changes: rs.rowsAffected, lastInsertRowid: Number(rs.lastInsertRowid ?? 0) };
    },
  };
}

const g = globalThis as { __jaFeedbackDb?: Promise<Db> };

/** The shared connection, opened (and the schema applied) on first use. */
export function db(): Promise<Db> {
  if (!g.__jaFeedbackDb) {
    // One line per server instance, so the hosting logs show which store is in use.
    if (usingTurso()) console.info('[feedback] storage: Turso');
    else if (process.env.VERCEL) console.warn(`[feedback] storage: ${dbPath()} — TURSO_DATABASE_URL is not set, so feedback and admin accounts will be lost. Add the Turso variables and redeploy.`);
    else console.info(`[feedback] storage: ${dbPath()}`);
    g.__jaFeedbackDb = (usingTurso() ? openTurso() : openLocal()).catch((e) => {
      g.__jaFeedbackDb = undefined; // let the next request retry
      throw e;
    });
  }
  return g.__jaFeedbackDb;
}
