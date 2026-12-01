/**
 * Loads `.env` into process.env once (server-side only), without overriding
 * variables already set by the host. Secrets are read at runtime, never baked
 * into the build output.
 */
import { existsSync, readFileSync } from 'node:fs';
import { resolve } from 'node:path';

const g = globalThis as { __jaEnvLoaded?: boolean };
if (!g.__jaEnvLoaded) {
  g.__jaEnvLoaded = true;
  const file = resolve(process.cwd(), '.env');
  if (existsSync(file)) {
    for (const line of readFileSync(file, 'utf8').split(/\r?\n/)) {
      const m = /^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/i.exec(line);
      if (!m || line.trimStart().startsWith('#')) continue;
      const [, key, raw] = m;
      if (process.env[key] === undefined) process.env[key] = raw.replace(/^(['"])(.*)\1$/, '$2');
    }
  }
}

export {};
