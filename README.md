# J and A Associates — website

Static website for J and A Associates, Indore. Built with [Astro](https://astro.build) 7, plain CSS and about 2 KB of JavaScript (gzipped). Design system v2 (Awwwards-style: Inter Tight, greyscale, floating dock).

## Commands

| Command | What it does |
| --- | --- |
| `npm install` | Install dependencies (Node 20+) |
| `npm run dev` | Local development server with live reload |
| `npm run build:review` | Build the site for review: missing content shows as dashed **To confirm** badges, pages are `noindex` |
| `npm run build` | Production build. **Fails** while any content is unconfirmed or any legal page is unapproved |
| `npm run preview` | Serve the last build locally |
| `npm run check` | Type-check all Astro and TypeScript files |
| `npm run design-system` | Serve the Phase 2 design-system reference at http://localhost:4321 |

During review, add `#no-gate` to a URL to skip the disclaimer (review builds only).

## Where to edit

| What | File |
| --- | --- |
| Firm name, address, phone, email, hours, courts, social links | `src/config/site.ts` |
| Advocates (Rule 36 particulars only) | `src/content/people/*.md` |
| Practice areas | `src/content/practice/*.md` |
| FAQs | `src/content/faqs/*.md` |
| Disclaimer, Privacy Notice, Terms | `src/content/legal/*.md` |
| Colours, type, spacing | `src/styles/tokens.css` |
| Old-URL redirects | `public/_redirects` |

Portraits: put the image in `src/assets/people/` and set `portrait: ../../assets/people/name.jpg` in the person's file. Astro resizes it to AVIF/WebP automatically.

## Production gate

`npm run build` stops with a message naming the first missing item until all of these are done:

1. `nameConfirmed: true` in `src/config/site.ts` after the registered name is confirmed.
2. Every `null` field that renders a **To confirm** badge is filled in (people, hours, courts, languages, etc.).
3. Each legal page has `approved: true` after partner sign-off, with no `[To confirm …]` text left.
4. Each practice area has `procedureReviewed: true` after a partner checks the procedure text.

## Pages

`/` · `/about` · `/practice-areas` · `/practice-areas/{criminal, family-matrimonial, civil-property, corporate-commercial, documentation-advisory}` · `/people` · `/people/{slug}` · `/faq` · `/careers` · `/contact` · `/disclaimer` · `/privacy` · `/terms` · `/404`

## Deployment

Not deployed. The `dist/` folder is plain static files for any static host. `public/_redirects` uses the format Netlify and Cloudflare Pages read. Production deployment waits for partner approval.

## Docs

- `docs/page-structure.md`: information architecture, page specs, content model, redirect map
- Phase 1 research report: https://claude.ai/artifact/RrNMp6RWE3w6vREFuGeg1r
