// Review-build helper: stitches subpages from home.html's shell (head, header,
// footer) and a per-page <main> partial, so the shared chrome stays identical.
// Phase 3 replaces this with Astro layouts.
import { readFile, writeFile } from 'node:fs/promises';

const dir = 'design-system';
const home = await readFile(`${dir}/home.html`, 'utf8');
const [shellTop] = home.split('  <main id="main">');
const shellBottom = home.slice(home.indexOf('  </main>') + '  </main>'.length);

const pages = [
  {
    out: 'practice.html',
    partial: 'practice.main.html',
    title: 'Criminal Matters — J and A Associates, Indore',
    description: 'Criminal matters handled by J and A Associates, Indore: bail and anticipatory bail, quashing petitions, defence at trial, and appeals.',
  },
  {
    out: 'person.html',
    partial: 'person.main.html',
    title: 'Abhishek Parashar, Advocate — J and A Associates',
    description: 'Abhishek Parashar, Advocate, High Court of Madhya Pradesh, J and A Associates, Indore.',
  },
];

for (const p of pages) {
  const main = await readFile(`${dir}/_partials/${p.partial}`, 'utf8');
  // dock, footer and header anchors point back to home sections
  const toHome = (s) => s.replace(/href="#(firm|practice|people|questions|office)"/g, 'href="home.html#$1"');
  const top = toHome(shellTop)
    .replace(/<title>.*?<\/title>/, `<title>${p.title}</title>`)
    .replace(/(<meta name="description" content=")[^"]*/, `$1${p.description}`);
  await writeFile(`${dir}/${p.out}`, top + main.trimEnd() + '\n' + toHome(shellBottom));
  console.log('wrote', p.out);
}
