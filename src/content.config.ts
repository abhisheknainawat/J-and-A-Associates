import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Content model. People profiles can only hold the particulars the Bar Council
 * of India's Rule 36 website Schedule permits: there are no fields for ratings,
 * results, client names or testimonials, so they cannot be added by accident.
 * `null` = not yet supplied by the partners (shown as "To confirm" in review).
 */

const people = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/people' }),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      order: z.number(),
      designation: z.string(),
      designationConfirmed: z.boolean(),
      enrolment: z.object({
        stateBarCouncil: z.string().nullable(),
        year: z.number().int().nullable(),
        currentRoll: z.string().nullable(),
      }),
      barAssociation: z.string().nullable(),
      qualifications: z.array(z.string()).nullable(),
      courts: z.array(z.string()).nullable(),
      courtsConfirmed: z.boolean().default(false),
      practiceSummary: z.string().nullable(),
      practiceAreas: z.array(reference('practice')).nullable(),
      email: z.email(),
      portrait: image().nullable(),
      /** true = photo taken from the old website, to be replaced by a commissioned portrait */
      portraitInterim: z.boolean().default(false),
    }),
});

const practice = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/practice' }),
  schema: ({ image }) => z.object({
    title: z.string(),
    order: z.number(),
    families: z.array(z.enum(['Litigation', 'Advisory'])).min(1),
    /** Search-result title, factual (e.g. "Criminal Lawyers in Indore"); never "best"/"top". */
    seoTitle: z.string().optional(),
    /** Card and banner image (stock photos for now; credits in src/assets/practice/CREDITS.md) */
    image: image().optional(),
    imageAlt: z.string().default(''),
    summary: z.string(),
    lede: z.string(),
    matters: z.array(z.object({ title: z.string(), note: z.string() })),
    /**
     * Services listed on the old website that read as commercial work (e-stamp,
     * GST, licences). Shown with a "To confirm" badge in review builds and block
     * the production build until a partner keeps (move to `matters`) or drops them,
     * given Rule 47 of the BCI Rules (advocates may not carry on business).
     */
    pendingMatters: z.array(z.object({ title: z.string(), note: z.string() })).default([]),
    procedureTitle: z.string(),
    procedureReviewed: z.boolean(),
    advocates: z.array(reference('people')).nullable(),
  }),
});

const faqs = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/faqs' }),
  schema: z.object({
    question: z.string(),
    group: z.enum(['Using this website', 'Meeting an advocate', 'Fees', 'Existing matters', 'Resolving disputes']),
    order: z.number(),
    home: z.boolean().default(false),
    practice: z.array(reference('practice')).default([]),
    /** true = the answer needs facts from the partners */
    pending: z.boolean().default(false),
  }),
});

const legal = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/legal' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    /** Must be true (signed off by a partner) before a production build. */
    approved: z.boolean(),
    updated: z.coerce.date(),
  }),
});

export const collections = { people, practice, faqs, legal };
