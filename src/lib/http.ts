/** Small server-side helpers shared by the on-demand routes. */

/** Very small in-memory rate limiter (per server instance; resets on restart). */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, limit = 5, windowMs = 3_600_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}

/** The visitor's address, or "unknown" where the adapter cannot provide it. */
export function clientIp(ctx: { clientAddress: string }): string {
  try {
    return ctx.clientAddress || 'unknown';
  } catch {
    return 'unknown';
  }
}

/** Escapes text for HTML email bodies. */
export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Logs an error without dumping stack traces or request data. */
export const errorMessage = (e: unknown) => (e instanceof Error ? e.message : String(e));
