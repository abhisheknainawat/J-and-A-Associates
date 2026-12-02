/**
 * Optional "new feedback to review" email to the firm, through the existing
 * Google connection (docs/online-meetings.md). Off unless FEEDBACK_EMAIL_ENABLED=true.
 * The email carries no feedback content; it is read in the signed-in admin page.
 */
import '@/lib/env';
import { googleConfigured, sendEmail } from '@/lib/google';
import { escapeHtml } from '@/lib/http';

export async function notifyFirm(o: { adminLink: string; firmName: string }) {
  const to = process.env.FEEDBACK_NOTIFY_EMAIL;
  if (process.env.FEEDBACK_EMAIL_ENABLED !== 'true' || !googleConfigured() || !to) return;
  const text = `New feedback has been posted on the website and is waiting for review.\n\nSign in to review it: ${o.adminLink}`;
  const html = `<p>New feedback has been posted on the website and is waiting for review.</p><p><a href="${escapeHtml(o.adminLink)}">Sign in to review it</a></p>`;
  await sendEmail({ to, subject: `New website feedback to review · ${o.firmName}`, text, html });
}
