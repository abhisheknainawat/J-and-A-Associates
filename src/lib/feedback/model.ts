/**
 * Website feedback: visitors post it, an admin approves or rejects it, and
 * approved feedback can be shown on /feedback.
 *
 * Approved feedback is NOT shown publicly by default: Bar Council of India Rule 36
 * treats testimonials as advertising. Set FEEDBACK_SHOW_PUBLIC=true to display it
 * only after a partner accepts that risk in writing.
 */
import '@/lib/env';
import { db } from './db';

export type Status = 'pending' | 'approved' | 'rejected';
export const STATUSES: { key: Status; label: string }[] = [
  { key: 'pending', label: 'Awaiting review' },
  { key: 'approved', label: 'Approved' },
  { key: 'rejected', label: 'Rejected' },
];
export const isStatus = (v: unknown): v is Status => STATUSES.some((s) => s.key === v);

export const LIMITS = { name: 80, email: 160, message: 1500, minMessage: 20 };

/** Public display switch. Off unless FEEDBACK_SHOW_PUBLIC=true. */
export const showPublic = () => process.env.FEEDBACK_SHOW_PUBLIC === 'true';

export interface Submission {
  id: number; name: string; email: string | null; practice: string | null; rating: number; message: string;
  status: Status; created_at: number; reviewed_at: number | null; reviewer: string | null;
}

/** "Priya Sharma" → "Priya S." — the only form of the name shown publicly. */
export function publicName(name: string): string {
  const parts = name.trim().split(/\s+/);
  return parts.length > 1 ? `${parts[0]} ${parts[parts.length - 1][0].toUpperCase()}.` : parts[0];
}

export function validate(form: FormData, practiceIds: string[]):
  | { ok: true; value: { name: string; email: string | null; practice: string | null; rating: number; message: string } }
  | { ok: false; errors: Record<string, string> } {
  const errors: Record<string, string> = {};
  const str = (k: string) => String(form.get(k) ?? '').replace(/\r\n/g, '\n').trim();
  const name = str('name');
  const email = str('email') || null;
  const practice = str('practice') || null;
  const message = str('message');
  const rating = Number(form.get('rating'));

  if (!name) errors.name = 'Please enter your name.';
  else if (name.length > LIMITS.name) errors.name = `Please keep this under ${LIMITS.name} characters.`;
  if (email && (email.length > LIMITS.email || !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email))) errors.email = 'Please enter a valid email address, or leave it blank.';
  if (practice && !practiceIds.includes(practice)) errors.practice = 'Please choose from the list.';
  if (!Number.isInteger(rating) || rating < 1 || rating > 5) errors.rating = 'Please choose a rating from 1 to 5 stars.';
  if (message.length < LIMITS.minMessage) errors.message = 'Please write a little more (at least 20 characters).';
  else if (message.length > LIMITS.message) errors.message = `Please keep this under ${LIMITS.message} characters.`;
  if (!form.get('consent')) errors.consent = 'Please confirm before sending.';

  return Object.keys(errors).length ? { ok: false, errors } : { ok: true, value: { name, email, practice, rating, message } };
}

export async function addSubmission(v: { name: string; email: string | null; practice: string | null; rating: number; message: string }): Promise<number> {
  const res = await (await db()).run('INSERT INTO submissions (name, email, practice, rating, message, created_at) VALUES (?, ?, ?, ?, ?, ?)',
    [v.name, v.email, v.practice, v.rating, v.message, Date.now()]);
  return res.lastInsertRowid;
}

export async function listByStatus(status: Status): Promise<Submission[]> {
  return (await db()).all<Submission>(`
    SELECT s.*, a.display_name AS reviewer FROM submissions s LEFT JOIN admins a ON a.id = s.reviewed_by
    WHERE s.status = ? ORDER BY ${status === 'pending' ? 's.created_at ASC' : 'COALESCE(s.reviewed_at, s.created_at) DESC'} LIMIT 300`, [status]);
}

export async function counts(): Promise<Record<Status, number>> {
  const out: Record<Status, number> = { pending: 0, approved: 0, rejected: 0 };
  for (const r of await (await db()).all<{ status: Status; n: number }>('SELECT status, COUNT(*) AS n FROM submissions GROUP BY status')) out[r.status] = Number(r.n);
  return out;
}

export async function setStatus(id: number, status: Status, adminId: number): Promise<boolean> {
  return (await (await db()).run('UPDATE submissions SET status = ?, reviewed_at = ?, reviewed_by = ? WHERE id = ?', [status, Date.now(), adminId, id])).changes > 0;
}

export async function remove(id: number): Promise<boolean> {
  return (await (await db()).run('DELETE FROM submissions WHERE id = ?', [id])).changes > 0;
}

/** Approved feedback for the public page (empty while public display is off). */
export async function publicFeedback(): Promise<{ id: number; name: string; practice: string | null; rating: number; message: string; created_at: number }[]> {
  if (!showPublic()) return [];
  const rows = await (await db()).all<Submission>("SELECT id, name, practice, rating, message, created_at FROM submissions WHERE status = 'approved' ORDER BY reviewed_at DESC LIMIT 60");
  return rows.map((r) => ({ id: r.id, name: publicName(r.name), practice: r.practice, rating: r.rating, message: r.message, created_at: r.created_at }));
}

const IST = 'Asia/Kolkata';
export const fmtDate = (ms: number) => new Intl.DateTimeFormat('en-IN', { timeZone: IST, day: 'numeric', month: 'short', year: 'numeric' }).format(ms);
