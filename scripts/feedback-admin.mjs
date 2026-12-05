#!/usr/bin/env node
/**
 * Manage sign-in accounts for the client feedback dashboard (/admin).
 * Run where the feedback database is reachable. There is no sign-up page.
 * With TURSO_DATABASE_URL and TURSO_AUTH_TOKEN set (in .env or the shell) it
 * manages accounts in the hosted Turso database; otherwise in the local file.
 *
 *   npm run feedback:admin -- add <username> "<Display name>"   (asks for a password)
 *   npm run feedback:admin -- password <username>               (sets a new password)
 *   npm run feedback:admin -- disable <username>                (blocks sign-in, ends sessions)
 *   npm run feedback:admin -- enable <username>
 *   npm run feedback:admin -- list
 *
 * Add --password-stdin to read the password from standard input instead of
 * prompting (for automated setup of test databases only).
 */
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { randomBytes, scryptSync } from 'node:crypto';
import { createInterface } from 'node:readline';

// Same .env handling as the server (src/lib/env.ts), without overriding the shell.
const envFile = resolve(process.cwd(), '.env');
if (existsSync(envFile)) {
  for (const line of readFileSync(envFile, 'utf8').split(/\r?\n/)) {
    const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i.exec(line);
    if (m && !line.trimStart().startsWith('#') && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2');
  }
}

const args = process.argv.slice(2).filter((a) => a !== '--password-stdin');
const fromStdin = process.argv.includes('--password-stdin');
const [cmd, username, displayName] = args;

const SCHEMA = `CREATE TABLE IF NOT EXISTS admins (id INTEGER PRIMARY KEY, username TEXT NOT NULL UNIQUE COLLATE NOCASE, display_name TEXT NOT NULL,
  password_hash TEXT NOT NULL, disabled INTEGER NOT NULL DEFAULT 0, created_at INTEGER NOT NULL);
CREATE TABLE IF NOT EXISTS sessions (id_hash TEXT PRIMARY KEY, admin_id INTEGER NOT NULL REFERENCES admins(id) ON DELETE CASCADE,
  csrf TEXT NOT NULL, created_at INTEGER NOT NULL, expires_at INTEGER NOT NULL);`;

/** Same two backends as src/lib/feedback/db.ts: Turso if configured, else the local file. */
async function open() {
  if (process.env.TURSO_DATABASE_URL) {
    const { createClient } = await import('@libsql/client/web');
    const client = createClient({ url: process.env.TURSO_DATABASE_URL, authToken: process.env.TURSO_AUTH_TOKEN });
    await client.executeMultiple(SCHEMA);
    const all = async (sql, args = []) => {
      const rs = await client.execute({ sql, args });
      return rs.rows.map((row) => Object.fromEntries(rs.columns.map((c, i) => [c, row[i]])));
    };
    return { where: 'Turso database', all, get: async (sql, args) => (await all(sql, args))[0], run: (sql, args = []) => client.execute({ sql, args }) };
  }
  const { DatabaseSync } = await import('node:sqlite');
  const file = resolve(process.cwd(), process.env.FEEDBACK_DB_PATH || 'data/feedback.sqlite');
  mkdirSync(dirname(file), { recursive: true });
  const conn = new DatabaseSync(file);
  conn.exec('PRAGMA foreign_keys = ON;' + SCHEMA);
  return {
    where: file,
    all: async (sql, args = []) => conn.prepare(sql).all(...args),
    get: async (sql, args = []) => conn.prepare(sql).get(...args),
    run: async (sql, args = []) => conn.prepare(sql).run(...args),
  };
}
const db = await open().catch((e) => {
  console.error(`Could not open the feedback database: ${e.message}`);
  if (process.env.TURSO_DATABASE_URL) console.error('Check TURSO_DATABASE_URL and TURSO_AUTH_TOKEN.');
  process.exit(1);
});

/** Must match verifyPassword() in src/lib/feedback/auth.ts */
function hashPassword(pw) {
  const N = 32768, r = 8, p = 1;
  const salt = randomBytes(16);
  const hash = scryptSync(pw, salt, 32, { N, r, p, maxmem: 256 * 1024 * 1024 });
  return ['scrypt', N, r, p, salt.toString('base64url'), hash.toString('base64url')].join('$');
}

function readHidden(prompt) {
  return new Promise((done) => {
    const rl = createInterface({ input: process.stdin, output: process.stdout, terminal: true });
    rl._writeToOutput = (s) => { if (s.includes(prompt)) process.stdout.write(s); };
    rl.question(prompt, (a) => { rl.close(); process.stdout.write('\n'); done(a); });
  });
}

async function newPassword() {
  if (fromStdin) {
    const chunks = [];
    for await (const c of process.stdin) chunks.push(c);
    return Buffer.concat(chunks).toString('utf8').replace(/\r?\n$/, '');
  }
  const a = await readHidden('New password (at least 12 characters): ');
  const b = await readHidden('Repeat password: ');
  if (a !== b) throw new Error('The passwords do not match.');
  return a;
}

function check(pw) {
  if (pw.length < 12) throw new Error('Use at least 12 characters.');
}

const need = (v, what) => { if (!v) { console.error(`Missing ${what}. See the usage at the top of scripts/feedback-admin.mjs.`); process.exit(1); } };
const find = (u) => db.get('SELECT id FROM admins WHERE username = ?', [u]);

try {
  switch (cmd) {
    case 'add': {
      need(username, 'username'); need(displayName, 'display name');
      if (!/^[a-z0-9._-]{3,40}$/i.test(username)) throw new Error('Username: 3–40 letters, numbers, dots, dashes or underscores.');
      if (await find(username)) throw new Error(`"${username}" already exists. Use "password" to change it.`);
      const pw = await newPassword(); check(pw);
      await db.run('INSERT INTO admins (username, display_name, password_hash, created_at) VALUES (?, ?, ?, ?)', [username, displayName, hashPassword(pw), Date.now()]);
      console.log(`Added ${username} (${db.where}).`);
      break;
    }
    case 'password': {
      need(username, 'username');
      const a = await find(username); if (!a) throw new Error(`No account "${username}".`);
      const pw = await newPassword(); check(pw);
      await db.run('UPDATE admins SET password_hash = ? WHERE id = ?', [hashPassword(pw), a.id]);
      await db.run('DELETE FROM sessions WHERE admin_id = ?', [a.id]);
      console.log(`Password changed for ${username}; existing sessions ended.`);
      break;
    }
    case 'disable':
    case 'enable': {
      need(username, 'username');
      const a = await find(username); if (!a) throw new Error(`No account "${username}".`);
      await db.run('UPDATE admins SET disabled = ? WHERE id = ?', [cmd === 'disable' ? 1 : 0, a.id]);
      if (cmd === 'disable') await db.run('DELETE FROM sessions WHERE admin_id = ?', [a.id]);
      console.log(`${cmd === 'disable' ? 'Disabled' : 'Enabled'} ${username}.`);
      break;
    }
    case 'list': {
      const rows = await db.all('SELECT username, display_name, disabled, created_at FROM admins ORDER BY username');
      if (!rows.length) console.log('No accounts yet.');
      for (const r of rows) console.log(`${r.username}\t${r.display_name}\t${r.disabled ? 'disabled' : 'active'}\t${new Date(Number(r.created_at)).toISOString().slice(0, 10)}`);
      break;
    }
    default:
      console.log('Usage: npm run feedback:admin -- add|password|disable|enable|list ...  (see scripts/feedback-admin.mjs)');
  }
} catch (e) {
  console.error(e.message);
  process.exit(1);
}
