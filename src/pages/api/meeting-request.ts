import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site } from '@/config/site';
import { createMeetEvent, googleConfigured, GoogleApiError, isSlotFree, sendEmail } from '@/lib/google';
import { firmEmail, inviteDescription, meetingRules, rateLimited, TIME_ZONE, validateRequest } from '@/lib/meeting';

/**
 * POST /api/meeting-request
 * A visitor asks for an online meeting. The server checks the slot is free on
 * the firm's calendar, creates the event with a new Google Meet link and
 * invites the visitor (Google emails them the link), then emails the firm.
 *
 * Responds with JSON for fetch() callers, or redirects back to /contact for
 * plain form posts (no JavaScript).
 */
export const prerender = false;

type Result = { ok: true; when: string; meetLink?: string; dryRun?: boolean } | { ok: false; errors: Record<string, string> };

export const POST: APIRoute = async ({ request, clientAddress, redirect, url }) => {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  const respond = (status: number, body: Result) => {
    if (wantsJson) return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } });
    const q = body.ok ? 'meeting=sent' : `meeting=error&reason=${encodeURIComponent(Object.values(body.errors)[0] ?? '')}`;
    return redirect(`/contact?${q}#online-meeting`, 303);
  };

  // Only accept submissions from this site's own pages.
  const origin = request.headers.get('origin');
  if (origin && origin !== url.origin) return respond(403, { ok: false, errors: { form: 'The request could not be sent.' } });

  let ip = 'unknown';
  try { ip = clientAddress; } catch { /* not available in some environments */ }
  const tooMany = () => respond(429, { ok: false, errors: { form: 'Too many requests. Please try again later or call the office.' } });
  // Loose cap on all attempts (so visitors can correct mistakes) …
  if (rateLimited(`attempt:${ip}`, 30)) return tooMany();

  let form: FormData;
  try { form = await request.formData(); } catch { return respond(400, { ok: false, errors: { form: 'The request could not be read.' } }); }

  const areas = (await getCollection('practice')).map((p) => p.data.title);
  const v = validateRequest(form, areas);
  if (!v.ok) return respond(400, v);
  // … and a tight cap on valid requests, which create calendar events and send email.
  if (rateLimited(`booking:${ip}`, 5)) return tooMany();
  const r = v.value;
  const rules = meetingRules();

  if (rules.dryRun) {
    console.info(`[meeting] DRY RUN — would invite ${r.email} and notify ${rules.firmEmail || '(FIRM_NOTIFY_EMAIL not set)'} for ${r.whenLabel}`);
    return respond(200, { ok: true, when: r.whenLabel, dryRun: true });
  }

  if (!googleConfigured() || !rules.firmEmail) {
    console.error('[meeting] Google credentials or FIRM_NOTIFY_EMAIL missing — see docs/online-meetings.md');
    return respond(503, { ok: false, errors: { form: 'Online meeting requests are not available right now. Please call or email the office.' } });
  }

  try {
    if (!(await isSlotFree(rules.calendarId, r.start, r.end))) {
      return respond(409, { ok: false, errors: { slot: 'That time is no longer available. Please choose another.' } });
    }

    const event = await createMeetEvent({
      calendarId: rules.calendarId,
      summary: `Online meeting: ${r.name} · ${site.name}`,
      description: inviteDescription(r, site.name),
      start: r.start,
      end: r.end,
      timeZone: TIME_ZONE,
      attendees: [{ email: r.email, displayName: r.name }, { email: rules.firmEmail }],
      requestId: crypto.randomUUID(),
    });

    // The invitation reaches the client from Google. The firm also gets an
    // explicit email, because Google does not email the event's organiser.
    const mail = firmEmail(r, event.meetLink, event.htmlLink, site.name);
    try {
      await sendEmail({ to: rules.firmEmail, replyTo: r.email, ...mail });
    } catch (e) {
      // The meeting exists and the client is invited; log the email failure only.
      console.error('[meeting] firm notification email failed:', e instanceof Error ? e.message : e);
    }

    return respond(200, { ok: true, when: r.whenLabel, meetLink: event.meetLink });
  } catch (e) {
    const msg = e instanceof GoogleApiError ? `${e.status} ${e.message}` : String(e);
    console.error('[meeting] failed:', msg);
    return respond(502, { ok: false, errors: { form: 'The meeting could not be scheduled. Please try again, or call or email the office.' } });
  }
};

export const ALL: APIRoute = () => new Response('Method not allowed', { status: 405, headers: { Allow: 'POST' } });
