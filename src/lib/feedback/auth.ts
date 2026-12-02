/**
 * Admin authentication for the feedback dashboard.
 *
 * - Accounts are created on the server with `npm run feedback:admin` (no
 *   sign-up page). Passwords are stored as scrypt hashes.
 * - Sessions: a random 32-byte id in an HttpOnly, SameSite=Strict cookie scoped
 *   to /admin; only its SHA-256 hash is stored. Sessions expire after 8 hours.
 * - Every state-changing form carries a per-session CSRF token.
 */
import type { AstroCookies } from 'astro';
import { createHash, randomBytes, scryptSync, timingSafeEqual } from 'node:crypto';
import { db } from './db';

export const SESSION_COOKIE = 'ja_admin';
const SESSION_MS = 8 * 60 * 60 * 1000;

export interface Admin { id: number; username: string; displayName: string; csrf: string }

export const sha256 = (s: string) => createHash('sha256').update(s).digest('hex');
export const randomToken = (bytes = 32) => randomBytes(bytes).toString('base64url');

/** Format: scrypt$N$r$p$salt$hash (base64url). Must match scripts/feedback-admin.mjs. */
export function verifyPassword(password: string, stored: string): boolean {
  const [scheme, n, r, p, salt, hash] = stored.split('$');
  if (scheme !== 'scrypt' || !salt || !hash) return false;
  const expected = Buffer.from(hash, 'base64url');
  const actual = scryptSync(password, Buffer.from(salt, 'base64url'), expected.length, {
    N: Number(n), r: Number(r), p: Number(p), maxmem: 256 * 1024 * 1024,
  });
  return actual.length === expected.length && timingSafeEqual(actual, expected);
}

// Used when the username does not exist, so a failed login takes the same time.
const DUMMY_HASH = 'scrypt$32768$8$1$AAAAAAAAAAAAAAAAAAAAAA$AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA';

export function checkCredentials(username: string, password: string): { id: number } | null {
  const row = db().prepare('SELECT id, password_hash FROM admins WHERE username = ? AND disabled = 0').get(username.trim()) as
    | { id: number; password_hash: string } | undefined;
  const ok = verifyPassword(password, row?.password_hash ?? DUMMY_HASH);
  return row && ok ? { id: row.id } : null;
}

export function startSession(cookies: AstroCookies, adminId: number, secure: boolean): void {
  const now = Date.now();
  const id = randomToken();
  const conn = db();
  conn.prepare('DELETE FROM sessions WHERE expires_at < ?').run(now);
  conn.prepare('INSERT INTO sessions (id_hash, admin_id, csrf, created_at, expires_at) VALUES (?, ?, ?, ?, ?)')
    .run(sha256(id), adminId, randomToken(24), now, now + SESSION_MS);
  cookies.set(SESSION_COOKIE, id, { path: '/admin', httpOnly: true, sameSite: 'strict', secure, maxAge: SESSION_MS / 1000 });
}

export function currentAdmin(cookies: AstroCookies): Admin | null {
  const id = cookies.get(SESSION_COOKIE)?.value;
  if (!id) return null;
  const row = db().prepare(`
    SELECT a.id, a.username, a.display_name, s.csrf
    FROM sessions s JOIN admins a ON a.id = s.admin_id
    WHERE s.id_hash = ? AND s.expires_at > ? AND a.disabled = 0`).get(sha256(id), Date.now()) as
    | { id: number; username: string; display_name: string; csrf: string } | undefined;
  return row ? { id: row.id, username: row.username, displayName: row.display_name, csrf: row.csrf } : null;
}

export function endSession(cookies: AstroCookies): void {
  const id = cookies.get(SESSION_COOKIE)?.value;
  if (id) db().prepare('DELETE FROM sessions WHERE id_hash = ?').run(sha256(id));
  cookies.delete(SESSION_COOKIE, { path: '/admin' });
}

export function csrfOk(form: FormData, admin: Admin): boolean {
  const sent = Buffer.from(String(form.get('csrf') ?? ''));
  const want = Buffer.from(admin.csrf);
  return sent.length === want.length && timingSafeEqual(sent, want);
}

/** Only allow redirects back into the dashboard. */
export function safeNext(next: string | null): string {
  return next && /^\/admin(\/[\w\-/]*)?(\?[^\s]*)?$/.test(next) && !next.startsWith('//') ? next : '/admin';
}

/**
 * Cookies are marked Secure everywhere except plain-HTTP local development, so a
 * TLS-terminating proxy in front of the Node server cannot downgrade them.
 */
const LOCAL_HOSTS = new Set(['localhost', '127.0.0.1', '[::1]']);
export const isSecure = (url: URL) => url.protocol === 'https:' || !LOCAL_HOSTS.has(url.hostname);
