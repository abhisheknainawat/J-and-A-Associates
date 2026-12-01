/**
 * Online meeting requests: rules and validation. No Google calls here.
 * All times are India Standard Time (UTC+05:30, no daylight saving).
 */

import './env';

export const TIME_ZONE = 'Asia/Kolkata';
const IST_OFFSET = '+05:30';
const IST_OFFSET_MS = 330 * 60_000;

const num = (k: string, d: number) => {
  const v = Number(process.env[k]);
  return Number.isFinite(v) && v > 0 ? v : d;
};
/** "HH:MM" from env → minutes after midnight; falls back to the default when missing or malformed. */
const hm = (k: string, d: string): number => {
  const parse = (s: string) => {
    const m = /^(\d{1,2}):(\d{2})$/.exec(s.trim());
    return m && Number(m[1]) < 24 && Number(m[2]) < 60 ? Number(m[1]) * 60 + Number(m[2]) : null;
  };
  return parse(process.env[k] ?? '') ?? (parse(d) as number);
};

export function meetingRules() {
  return {
    durationMin: num('MEETING_DURATION_MINUTES', 30),
    // 0 = Sunday … 6 = Saturday
    days: (process.env.MEETING_DAYS ?? '1,2,3,4,5,6').split(',').map((d) => Number(d.trim())).filter((d) => d >= 0 && d <= 6),
    startMin: hm('MEETING_START', '10:00'),
    endMin: hm('MEETING_END', '18:00'),
    minNoticeHours: num('MEETING_MIN_NOTICE_HOURS', 4),
    maxDaysAhead: num('MEETING_MAX_DAYS_AHEAD', 30),
    dryRun: (process.env.MEETING_DRY_RUN ?? 'true').toLowerCase() !== 'false',
    calendarId: process.env.GOOGLE_CALENDAR_ID || 'primary',
    firmEmail: process.env.FIRM_NOTIFY_EMAIL || '',
  };
}

export interface MeetingRequest {
  name: string;
  email: string;
  phone: string;
  area: string;
  note: string;
  start: Date;
  end: Date;
  /** "Friday, 5 December 2026, 11:00 am IST" */
  whenLabel: string;
}

export type Validation = { ok: true; value: MeetingRequest } | { ok: false; errors: Record<string, string> };

const EMAIL = /^[^\s@<>()[\]\\,;:"]+@[^\s@<>()[\]\\,;:"]+\.[a-z]{2,}$/i;

export function formatIst(d: Date): string {
  return (
    new Intl.DateTimeFormat('en-IN', {
      timeZone: TIME_ZONE, weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', hour: 'numeric', minute: '2-digit', hour12: true,
    }).format(d) + ' IST'
  );
}

/** Validates a submitted form. `slot` is a datetime-local value, e.g. 2026-12-05T11:00 (IST). */
export function validateRequest(form: FormData, allowedAreas: string[], now = new Date()): Validation {
  const rules = meetingRules();
  const get = (k: string) => String(form.get(k) ?? '').trim();
  const errors: Record<string, string> = {};

  // Honeypot: real visitors never see or fill this field.
  if (get('website')) return { ok: false, errors: { form: 'The request could not be sent.' } };

  const name = get('name').replace(/\s+/g, ' ');
  if (name.length < 2 || name.length > 80) errors.name = 'Enter your name.';

  const email = get('email').toLowerCase();
  if (!EMAIL.test(email) || email.length > 120) errors.email = 'Enter a valid email address. The meeting link will be sent here.';

  const phone = get('phone').replace(/[\s-]/g, '');
  if (phone && !/^\+?\d{7,15}$/.test(phone)) errors.phone = 'Enter a valid phone number, or leave it blank.';

  const area = get('area');
  if (area && !allowedAreas.includes(area)) errors.area = 'Choose an area from the list.';

  const note = get('note');
  if (note.length > 500) errors.note = 'Keep the note under 500 characters.';

  if (get('consent') !== 'on') errors.consent = 'Please confirm you have read the notice.';

  // The form sends `date` + `time` (works without JavaScript); `slot` is also accepted.
  const slot = get('slot') || (get('date') && get('time') ? `${get('date')}T${get('time')}` : '');
  let start = new Date(NaN);
  const m = /^(\d{4})-(\d{2})-(\d{2})T(\d{2}):(\d{2})$/.exec(slot);
  if (!m) {
    errors.slot = 'Choose a date and time.';
  } else {
    start = new Date(`${slot}:00${IST_OFFSET}`);
    const ist = new Date(start.getTime() + IST_OFFSET_MS); // read IST wall-clock via UTC getters
    const minuteOfDay = ist.getUTCHours() * 60 + ist.getUTCMinutes();
    const hoursAhead = (start.getTime() - now.getTime()) / 3_600_000;
    if (Number.isNaN(start.getTime())) errors.slot = 'Choose a valid date and time.';
    else if (hoursAhead < rules.minNoticeHours) errors.slot = `Choose a time at least ${rules.minNoticeHours} hours from now.`;
    else if (hoursAhead > rules.maxDaysAhead * 24) errors.slot = `Choose a date within the next ${rules.maxDaysAhead} days.`;
    else if (!rules.days.includes(ist.getUTCDay())) errors.slot = 'Online meetings are not available on that day.';
    else if (minuteOfDay < rules.startMin || minuteOfDay + rules.durationMin > rules.endMin) errors.slot = `Choose a time between ${fmtMin(rules.startMin)} and ${fmtMin(rules.endMin - rules.durationMin)} IST.`;
    else if (ist.getUTCMinutes() % 30 !== 0) errors.slot = 'Choose a time on the hour or half hour.';
  }

  if (Object.keys(errors).length) return { ok: false, errors };
  const end = new Date(start.getTime() + rules.durationMin * 60_000);
  return { ok: true, value: { name, email, phone, area, note, start, end, whenLabel: formatIst(start) } };
}

/** Half-hour start times offered in the form, e.g. [{ value: '10:00', label: '10:00 am' }, …]. */
export function timeOptions() {
  const r = meetingRules();
  const out: { value: string; label: string }[] = [];
  for (let m = r.startMin; m + r.durationMin <= r.endMin; m += 30) {
    out.push({ value: `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`, label: fmtMin(m) });
  }
  return out;
}

export const fmtMin = (min: number) => {
  const h = Math.floor(min / 60), mm = min % 60;
  return `${((h + 11) % 12) + 1}:${String(mm).padStart(2, '0')} ${h < 12 ? 'am' : 'pm'}`;
};

/** Very small in-memory rate limiter (per server instance). */
const hits = new Map<string, number[]>();
export function rateLimited(key: string, limit = 5, windowMs = 3_600_000): boolean {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  recent.push(now);
  hits.set(key, recent);
  if (hits.size > 5000) hits.clear();
  return recent.length > limit;
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

/** Text that appears in the calendar invitation the client receives. */
export function inviteDescription(r: MeetingRequest, firmName: string): string {
  return [
    `Online meeting with ${firmName}, requested through the firm's website.`,
    '',
    `When: ${r.whenLabel}`,
    r.area ? `Area: ${r.area}` : '',
    '',
    'Join with the Google Meet link in this invitation.',
    'Please do not send confidential documents before the meeting.',
    'Requesting or attending this meeting does not by itself create a lawyer–client relationship.',
  ].filter((l, i, a) => l !== '' || a[i - 1] !== '').join('\n');
}

/** Notification the firm receives. */
export function firmEmail(r: MeetingRequest, meetLink: string, calendarLink: string, firmName: string) {
  const rows: [string, string][] = [
    ['Name', r.name], ['Email', r.email], ['Phone', r.phone || '—'], ['Area', r.area || '—'], ['When', r.whenLabel], ['Google Meet', meetLink], ['Note', r.note || '—'],
  ];
  const subject = `Online meeting request: ${r.name}, ${r.whenLabel}`;
  const text = [
    `A visitor requested an online meeting through the ${firmName} website.`,
    'The event is on the calendar and the client has been sent the invitation with the Meet link.',
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    `Calendar event: ${calendarLink}`,
  ].join('\n');
  const html = `<p>A visitor requested an online meeting through the ${esc(firmName)} website. The event is on the calendar and the client has been sent the invitation with the Meet link.</p>
<table cellpadding="6" style="border-collapse:collapse;font-family:Arial,sans-serif;font-size:14px">
${rows.map(([k, v]) => `<tr><td style="color:#4e4e4e;border-bottom:1px solid #eee">${esc(k)}</td><td style="border-bottom:1px solid #eee">${k === 'Google Meet' ? `<a href="${esc(v)}">${esc(v)}</a>` : esc(v).replace(/\n/g, '<br>')}</td></tr>`).join('\n')}
</table>
<p><a href="${esc(calendarLink)}">Open the calendar event</a></p>`;
  return { subject, text, html };
}
