/**
 * Minimal Google API client for online meetings — plain fetch, no SDK.
 *
 * Auth: OAuth 2.0 refresh token for the firm's Google account (set up once with
 * `npm run google:auth`). Scopes requested there, narrowest that work:
 *   calendar.events.owned  create the meeting on the firm's own calendar
 *   calendar.freebusy      check the requested slot is free
 *   gmail.send             send the firm-side notification
 * Tokens are never logged.
 */

import "./env";

export class GoogleApiError extends Error {
  constructor(public status: number, message: string) {
    super(message);
    this.name = 'GoogleApiError';
  }
}

const env = (k: string) => process.env[k] ?? '';

let cached: { token: string; expires: number } | null = null;

export function googleConfigured(): boolean {
  return Boolean(env('GOOGLE_CLIENT_ID') && env('GOOGLE_CLIENT_SECRET') && env('GOOGLE_REFRESH_TOKEN'));
}

async function accessToken(): Promise<string> {
  if (cached && Date.now() < cached.expires - 60_000) return cached.token;
  const res = await fetch('https://oauth2.googleapis.com/token', {
    method: 'POST',
    headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({
      client_id: env('GOOGLE_CLIENT_ID'),
      client_secret: env('GOOGLE_CLIENT_SECRET'),
      refresh_token: env('GOOGLE_REFRESH_TOKEN'),
      grant_type: 'refresh_token',
    }),
  });
  const body = (await res.json().catch(() => ({}))) as { access_token?: string; expires_in?: number; error?: string };
  if (!res.ok || !body.access_token) {
    // invalid_grant usually means the refresh token expired or was revoked
    // (apps in Google's "Testing" mode issue tokens that last 7 days).
    throw new GoogleApiError(res.status, `OAuth token refresh failed: ${body.error ?? res.status}`);
  }
  cached = { token: body.access_token, expires: Date.now() + (body.expires_in ?? 3600) * 1000 };
  return cached.token;
}

async function call<T>(url: string, init: RequestInit = {}): Promise<T> {
  const res = await fetch(url, {
    ...init,
    headers: { Authorization: `Bearer ${await accessToken()}`, 'Content-Type': 'application/json', ...(init.headers ?? {}) },
  });
  const text = await res.text();
  const body = text ? JSON.parse(text) : {};
  if (!res.ok) throw new GoogleApiError(res.status, body?.error?.message ?? `Google API ${res.status}`);
  return body as T;
}

const CAL = 'https://www.googleapis.com/calendar/v3';

/** True when the calendar has nothing booked between start and end. */
export async function isSlotFree(calendarId: string, start: Date, end: Date): Promise<boolean> {
  const body = await call<{ calendars: Record<string, { busy?: unknown[]; errors?: unknown[] }> }>(`${CAL}/freeBusy`, {
    method: 'POST',
    body: JSON.stringify({ timeMin: start.toISOString(), timeMax: end.toISOString(), items: [{ id: calendarId }] }),
  });
  const cal = body.calendars?.[calendarId] ?? Object.values(body.calendars ?? {})[0];
  if (cal?.errors?.length) throw new GoogleApiError(502, 'Calendar availability could not be checked');
  return !(cal?.busy?.length);
}

export interface MeetEvent {
  id: string;
  meetLink: string;
  htmlLink: string;
}

interface CalendarEvent {
  id: string;
  htmlLink: string;
  hangoutLink?: string;
  conferenceData?: {
    createRequest?: { status?: { statusCode?: string } };
    entryPoints?: { entryPointType: string; uri: string }[];
  };
}

const meetLinkOf = (e: CalendarEvent) =>
  e.hangoutLink ?? e.conferenceData?.entryPoints?.find((p) => p.entryPointType === 'video')?.uri ?? '';

/**
 * Creates the event with a new Google Meet conference and invites the
 * attendees. `sendUpdates=all` makes Google email each attendee an invitation
 * that contains the Meet link.
 */
export async function createMeetEvent(opts: {
  calendarId: string;
  summary: string;
  description: string;
  start: Date;
  end: Date;
  timeZone: string;
  attendees: { email: string; displayName?: string }[];
  requestId: string;
}): Promise<MeetEvent> {
  const qs = new URLSearchParams({ conferenceDataVersion: '1', sendUpdates: 'all' });
  let event = await call<CalendarEvent>(`${CAL}/calendars/${encodeURIComponent(opts.calendarId)}/events?${qs}`, {
    method: 'POST',
    body: JSON.stringify({
      summary: opts.summary,
      description: opts.description,
      start: { dateTime: opts.start.toISOString(), timeZone: opts.timeZone },
      end: { dateTime: opts.end.toISOString(), timeZone: opts.timeZone },
      attendees: opts.attendees,
      guestsCanInviteOthers: false,
      guestsCanSeeOtherGuests: false,
      reminders: { useDefault: true },
      conferenceData: {
        createRequest: { requestId: opts.requestId, conferenceSolutionKey: { type: 'hangoutsMeet' } },
      },
    }),
  });

  // Meet creation is usually immediate; if Google reports it as pending, re-read briefly.
  for (let i = 0; i < 4 && !meetLinkOf(event) && event.conferenceData?.createRequest?.status?.statusCode === 'pending'; i++) {
    await new Promise((r) => setTimeout(r, 800));
    event = await call<CalendarEvent>(`${CAL}/calendars/${encodeURIComponent(opts.calendarId)}/events/${event.id}`);
  }
  const meetLink = meetLinkOf(event);
  if (!meetLink) throw new GoogleApiError(502, 'Google Meet link was not created');
  return { id: event.id, meetLink, htmlLink: event.htmlLink };
}

/** RFC 2047 encoding so non-ASCII names in headers survive. */
const encodeHeader = (s: string) => (/^[\x20-\x7e]*$/.test(s) ? s : `=?UTF-8?B?${Buffer.from(s, 'utf8').toString('base64')}?=`);
const stripCrlf = (s: string) => s.replace(/[\r\n]+/g, ' ').trim();

/** Sends a plain-text + HTML email from the signed-in account. */
export async function sendEmail(opts: { to: string; subject: string; text: string; html: string; replyTo?: string }): Promise<void> {
  const boundary = `ja_${crypto.randomUUID()}`;
  const headers = [
    `To: ${stripCrlf(opts.to)}`,
    ...(opts.replyTo ? [`Reply-To: ${stripCrlf(opts.replyTo)}`] : []),
    `Subject: ${encodeHeader(stripCrlf(opts.subject))}`,
    'MIME-Version: 1.0',
    `Content-Type: multipart/alternative; boundary="${boundary}"`,
  ];
  const part = (type: string, content: string) => [
    `--${boundary}`,
    `Content-Type: ${type}; charset="UTF-8"`,
    'Content-Transfer-Encoding: base64',
    '',
    Buffer.from(content, 'utf8').toString('base64').replace(/.{76}/g, '$&\r\n'),
  ];
  const mime = [...headers, '', ...part('text/plain', opts.text), ...part('text/html', opts.html), `--${boundary}--`, ''].join('\r\n');

  await call('https://gmail.googleapis.com/gmail/v1/users/me/messages/send', {
    method: 'POST',
    body: JSON.stringify({ raw: Buffer.from(mime, 'utf8').toString('base64url') }),
  });
}
