// Review build: renders "To confirm" markers instead of failing.
// The production build (`npm run build`) refuses to finish while any
// unconfirmed content or unapproved legal page remains.
import { spawnSync } from 'node:child_process';

const result = spawnSync('npx', ['astro', 'build'], {
  stdio: 'inherit',
  shell: true,
  env: { ...process.env, PUBLIC_REVIEW: 'true' },
});
process.exit(result.status ?? 1);
