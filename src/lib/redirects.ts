/** Old-site redirects, read from public/_redirects (Netlify format). */
import rules from '../../public/_redirects?raw';

type Rule = { to: string; status: number };

const exact = new Map<string, Rule>();
const prefixes: (Rule & { from: string })[] = [];
for (const line of rules.split('\n')) {
  const [from, to, code] = line.trim().split(/\s+/);
  if (!from || from.startsWith('#') || !to) continue;
  const status = Number(code) || 301;
  if (from.endsWith('/*')) prefixes.push({ from: from.slice(0, -1), to, status });
  else exact.set(from.replace(/\/+$/, '') || '/', { to, status });
}

/** The redirect for a request path, ignoring a trailing slash; undefined if none. */
export function findRedirect(pathname: string): Rule | undefined {
  return exact.get(pathname.replace(/\/+$/, '') || '/') ?? prefixes.find((p) => pathname.startsWith(p.from));
}
