# Website feedback

Visitors post feedback on **/feedback**. A signed-in admin reviews it at **/admin** and
approves or rejects it. Feedback is kept within the firm and is **not published**.

## Public display and Bar Council of India Rule 36

Approved feedback is **not shown on the website**. Rule 36 forbids advocates from
soliciting work or advertising, and testimonials are generally treated as advertising, so
displaying client feedback risks a misconduct complaint. The firm decided on
2 December 2026 to keep it hidden.

- The display can be switched on with `FEEDBACK_SHOW_PUBLIC=true` in `.env` (then restart),
  but only after a partner accepts the risk in writing. The page and form wording change
  automatically to say that feedback may be shown.
- If it is ever switched on, the page states that the feedback reflects clients' views of the firm's service and
  does not indicate the outcome of any matter. Do not quote feedback anywhere else (home
  page, social media, listings).

## The flow

1. A visitor opens /feedback (linked from the footer) and gives their name, an optional
   email (never shown), an optional practice area, a 1–5 star rating of the service and
   their feedback. They must agree that it may be shown with their first name and last
   initial, and confirm it contains no confidential details.
2. It is saved as **Awaiting review**. Nothing appears on the site. If email is set up,
   the firm gets a short notice with no content.
3. An admin signs in at /admin and sees three tabs: **Awaiting review**, **Approved**
   and **Rejected**. Each item has:
   - **Approve**: marks it as reviewed and acceptable (it would appear on /feedback only
     if public display were switched on).
   - **Reject** (or **Remove from site** for approved items): it never appears.
   - **Delete**: removes it permanently, for example spam or a deletion request.
4. Approved feedback shows the first name and last initial only (for example
   "Priya S."), the rating, the text, the practice area if given, and the date.

Reject anything that names an opponent, judge or other person, mentions results or
amounts won, contains confidential details, or reads as promotion.

## Admin accounts

There is no sign-up page. Create accounts on the server that holds the database:

```powershell
npm run feedback:admin -- add <username> "<Display name>"
```

Also: `password <username>`, `disable <username>`, `enable <username>`, `list`.
Passwords must be 12+ characters and are stored as scrypt hashes.

## Security

- Sessions: a random token in an HttpOnly, SameSite=Strict cookie scoped to `/admin`,
  valid for 8 hours and stored server-side as a hash. Sign-in is limited to 10 attempts
  per 15 minutes. Admin actions carry a CSRF token.
- Admin pages send `no-store`, `noindex`, `no-referrer` and anti-framing headers, and
  `/admin` is disallowed in robots.txt.
- The public form has a hidden spam trap, a limit of 5 submissions per hour per
  connection, and length limits. Text is always displayed as plain text.

## Data and hosting

Submissions, admin accounts and sessions are kept in one of two places:

- **Turso** (hosted, SQLite-compatible), when `TURSO_DATABASE_URL` and
  `TURSO_AUTH_TOKEN` are set. Use this on **Vercel** or any serverless host, which keep no
  files between requests.
  1. Create a free database at turso.tech (or add Turso from the Vercel Marketplace,
     which fills in both variables). Pick the region nearest India.
  2. In Vercel → Project → Settings → Environment Variables, add `TURSO_DATABASE_URL`
     and `TURSO_AUTH_TOKEN`, then redeploy. The tables are created on first use.
  3. Create admin accounts from your computer, with the same two values in `.env`:
     `npm run feedback:admin -- add <username> "<Display name>"`.
  Turso stores visitors' names and emails for the firm, so the Privacy Notice must name
  it as a service provider before launch.
- **A local SQLite file** otherwise (`FEEDBACK_DB_PATH`, default `data/feedback.sqlite`,
  git-ignored), using Node's built-in `node:sqlite`. The Node server then needs a
  **persistent disk** (a VPS, or a Node host with a volume). On Vercel without Turso the
  file goes to `/tmp` and is lost within hours.
- Serve over HTTPS on jandaassociates.in (or a host added with `ALLOWED_HOSTS` at build
  time; see the README). On any other host the form and the admin sign-in are refused as
  cross-site. Back up the file privately. Mention website feedback in the Privacy
  Notice before launch.

## Settings (.env)

| Variable | Purpose |
| --- | --- |
| `FEEDBACK_DB_PATH` | Location of the SQLite file (when Turso is not set) |
| `TURSO_DATABASE_URL` | Hosted Turso database, e.g. `libsql://name-org.turso.io` |
| `TURSO_AUTH_TOKEN` | Turso access token (secret) |
| `FEEDBACK_SHOW_PUBLIC` | `true` shows approved feedback (off by default; needs partner sign-off) |
| `FEEDBACK_EMAIL_ENABLED` | `true` emails a notice when new feedback arrives |
| `FEEDBACK_NOTIFY_EMAIL` | Address that receives the notice |

## Before launch

- [ ] Privacy Notice covers website feedback
- [ ] Storage chosen: Turso (Vercel) or a host with a persistent disk; HTTPS on
- [ ] If Turso: named in the Privacy Notice as a service provider
- [ ] Admin accounts created; the local `demo` account disabled
