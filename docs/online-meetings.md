# Online meetings (Google Meet)

A visitor fills in the **Online meeting** form on `/contact`. The server route `/api/meeting-request`:

1. validates the request (name, email, date and time within meeting hours, consent);
2. checks the slot is free on the firm's Google Calendar;
3. creates a calendar event with a new **Google Meet** link and adds the visitor and the firm as guests. Google emails the visitor an invitation containing the Meet link;
4. emails the firm address (`FIRM_NOTIFY_EMAIL`) the visitor's details and the Meet link through Gmail. Google does not email an event's organiser, so this explicit email is what makes sure the firm is told.

No AI is involved, and no data is stored by the website. The event lives in the firm's Google Calendar.

## One-time setup (≈15 minutes)

You need a Google account that will own the meetings. For testing, use `abhisheknainawat9@gmail.com`; later, the firm's own account.

### 1. Google Cloud project
1. Open https://console.cloud.google.com/ signed in as that account, and create a project (e.g. "J and A Website").
2. **APIs & Services → Library**: enable **Google Calendar API** and **Gmail API**.

### 2. OAuth consent screen
1. **APIs & Services → OAuth consent screen** (or **Google Auth Platform → Branding / Audience**).
2. User type **External**; app name "J and A Associates website"; support email = your address.
3. **Data access / Scopes**: add
   - `https://www.googleapis.com/auth/calendar.events.owned`
   - `https://www.googleapis.com/auth/calendar.freebusy`
   - `https://www.googleapis.com/auth/gmail.send`
4. **Audience → Test users**: add the account you will sign in with.

While the app is in **Testing** mode, Google expires the sign-in after **7 days**. Re-run step 4 when that happens, or publish the app (Google may ask for verification because of the Gmail scope). A Google Workspace account for the firm avoids this by marking the app **Internal**.

### 3. OAuth client
1. **APIs & Services → Credentials → Create credentials → OAuth client ID**.
2. Application type: **Desktop app**. Create.
3. Copy `.env.example` to `.env`, then paste the **Client ID** and **Client secret** into `GOOGLE_CLIENT_ID` and `GOOGLE_CLIENT_SECRET`. Do not commit `.env` (it is in `.gitignore`).

### 4. Sign in once
```powershell
npm run google:auth
```
Open the printed link, sign in, and approve. The script saves `GOOGLE_REFRESH_TOKEN` to `.env` without showing it.

### 5. Turn it on
In `.env` set `MEETING_DRY_RUN=false`, then restart `npm run dev`. Submit the form on http://localhost:4323/contact#online-meeting with any test email. Both that address and `FIRM_NOTIFY_EMAIL` should receive mail with the Meet link.

## Settings (`.env`)

| Variable | Meaning | Default |
| --- | --- | --- |
| `FIRM_NOTIFY_EMAIL` | Firm address that receives each request | `abhisheknainawat9@gmail.com` (testing) |
| `GOOGLE_CALENDAR_ID` | Calendar that holds meetings | `primary` |
| `MEETING_DURATION_MINUTES` | Length of each meeting | `30` |
| `MEETING_DAYS` | Days offered, 0 = Sunday … 6 = Saturday | `1,2,3,4,5,6` |
| `MEETING_START` / `MEETING_END` | Window in IST | `10:00` / `18:00` |
| `MEETING_MIN_NOTICE_HOURS` | Earliest bookable time from now | `4` |
| `MEETING_MAX_DAYS_AHEAD` | Furthest bookable date | `30` |
| `MEETING_DRY_RUN` | `true` = validate only, no Google calls | `true` |

The hours shown on the Contact page are read from these values at build time. The firm's actual office hours are still to be confirmed.

## Safeguards
- Slots must be within meeting hours, on the hour or half hour, at least 4 hours ahead and at most 30 days ahead; a booked slot is refused.
- Honeypot field, same-origin check, and a limit of 5 requests per hour per IP address.
- The invitation tells the visitor not to send confidential documents and that the meeting does not by itself create a lawyer–client relationship.
- Guests cannot see each other or invite others.

## Before going live (partners)
- Confirm the wording and that offering online meetings this way is acceptable under the Bar Council of India Rules (the form is visitor-initiated and makes no offer or claim).
- Confirm meeting hours, and which calendar and address should receive requests.
- Choose hosting: the Node adapter in `astro.config.mjs` is for local testing; switch to the host's adapter, and set the `.env` values as the host's environment variables.
