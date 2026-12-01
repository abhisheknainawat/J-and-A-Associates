// One-time Google sign-in for online meetings.
//
// Usage:  npm run google:auth
//
// Reads GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET from .env, prints a Google
// sign-in link, waits for you to approve access in your browser, then saves
// GOOGLE_REFRESH_TOKEN into .env. The token is never printed.
//
// Uses the OAuth "loopback" flow with PKCE, so create the OAuth client as type
// "Desktop app" in Google Cloud Console.
import { createServer } from 'node:http';
import { readFileSync, writeFileSync, existsSync } from 'node:fs';
import { randomBytes, createHash } from 'node:crypto';

const ENV_FILE = '.env';
// Port 0 = let the operating system pick any free port. Google "Desktop app"
// OAuth clients accept loopback redirects on any port, so nothing is fixed.
let REDIRECT = '';
const SCOPES = [
  'https://www.googleapis.com/auth/calendar.events.owned', // create the meeting on the firm's calendar
  'https://www.googleapis.com/auth/calendar.freebusy',     // check the slot is free
  'https://www.googleapis.com/auth/gmail.send',            // send the firm notification
];

if (!existsSync(ENV_FILE)) {
  console.error('No .env file. Copy .env.example to .env and fill in GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET first.');
  process.exit(1);
}
let envText = readFileSync(ENV_FILE, 'utf8');
const read = (k) => (new RegExp(`^${k}=(.*)$`, 'm').exec(envText)?.[1] ?? '').trim().replace(/^(['"])(.*)\1$/, '$2');
const clientId = read('GOOGLE_CLIENT_ID');
const clientSecret = read('GOOGLE_CLIENT_SECRET');
if (!clientId || !clientSecret) {
  console.error('GOOGLE_CLIENT_ID and GOOGLE_CLIENT_SECRET must be set in .env first (see docs/online-meetings.md).');
  process.exit(1);
}

const b64url = (buf) => buf.toString('base64url');
const verifier = b64url(randomBytes(48));
const challenge = b64url(createHash('sha256').update(verifier).digest());
const state = b64url(randomBytes(16));

const buildAuthUrl = () => 'https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({
  client_id: clientId,
  redirect_uri: REDIRECT,
  response_type: 'code',
  scope: SCOPES.join(' '),
  access_type: 'offline',
  prompt: 'consent',
  state,
  code_challenge: challenge,
  code_challenge_method: 'S256',
});

const page = (title, msg) => `<!doctype html><meta charset="utf-8"><title>${title}</title><body style="font-family:system-ui;max-width:36rem;margin:4rem auto;line-height:1.6"><h1 style="font-size:1.4rem">${title}</h1><p>${msg}</p></body>`;

const server = createServer(async (req, res) => {
  const url = new URL(req.url, REDIRECT);
  if (url.pathname !== '/oauth2callback') { res.writeHead(404).end(); return; }
  const err = url.searchParams.get('error');
  if (err || url.searchParams.get('state') !== state) {
    res.writeHead(400, { 'Content-Type': 'text/html' }).end(page('Sign-in not completed', err ? `Google returned: ${err}` : 'The request did not match. Run the command again.'));
    console.error('Sign-in not completed:', err || 'state mismatch');
    server.close();
    process.exitCode = 1;
    return;
  }
  try {
    const tokenRes = await fetch('https://oauth2.googleapis.com/token', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({
        code: url.searchParams.get('code'),
        client_id: clientId,
        client_secret: clientSecret,
        redirect_uri: REDIRECT,
        grant_type: 'authorization_code',
        code_verifier: verifier,
      }),
    });
    const body = await tokenRes.json();
    if (!tokenRes.ok || !body.refresh_token) throw new Error(body.error_description || body.error || 'No refresh token returned');

    const granted = (body.scope || '').split(' ');
    const missing = SCOPES.filter((s) => !granted.includes(s));

    const line = `GOOGLE_REFRESH_TOKEN=${body.refresh_token}`;
    envText = /^GOOGLE_REFRESH_TOKEN=.*$/m.test(envText) ? envText.replace(/^GOOGLE_REFRESH_TOKEN=.*$/m, line) : envText.trimEnd() + '\n' + line + '\n';
    writeFileSync(ENV_FILE, envText);

    res.writeHead(200, { 'Content-Type': 'text/html' }).end(page('Signed in', 'Access granted. You can close this tab and return to the terminal.'));
    console.log('\nSaved GOOGLE_REFRESH_TOKEN to .env (value not shown).');
    if (missing.length) console.warn('Warning: these permissions were not granted, so some steps will fail:\n  ' + missing.join('\n  '));
    console.log('Next: set MEETING_DRY_RUN=false in .env and restart the dev server.');
  } catch (e) {
    res.writeHead(500, { 'Content-Type': 'text/html' }).end(page('Sign-in failed', 'See the terminal for details.'));
    console.error('Token exchange failed:', e.message);
    process.exitCode = 1;
  } finally {
    server.close();
  }
});

server.on('error', (e) => {
  console.error('Could not start the local sign-in listener:', e.message);
  process.exit(1);
});

server.listen(0, '127.0.0.1', () => {
  REDIRECT = `http://127.0.0.1:${server.address().port}/oauth2callback`;
  console.log('Open this link in your browser and sign in with the Google account that will hold the meetings:\n');
  console.log(buildAuthUrl() + '\n');
  console.log(`Waiting for Google to redirect to ${REDIRECT} …  (press Ctrl+C to cancel)`);
});
