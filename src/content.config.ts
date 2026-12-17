import { defineCollection, reference } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Journey entries on /about (PRD section 10). One JSON file per entry in `src/content/journey/`.
 * An invalid entry fails the build (and the dev server shows the zod error).
 *
 * `from` / `to` are kept exactly as the design prints them: "2023" or "Sep 2025" (month optional),
 * `to` may also be "Present" and may be left out for a single date. `order` 1 = newest.
 */
const month = '(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)';
const date = z.string().regex(new RegExp(`^(?:${month} )?\\d{4}$`), 'Use "2025" or "Sep 2025"');
const year = (value: string) => Number(value.slice(-4));

const journey = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/journey' }),
  schema: z
    .object({
      title: z.string().min(1),
      org: z.string().min(1),
      from: date,
      to: z.union([date, z.literal('Present')]).optional(),
      tag: z.string().min(1),
      current: z.boolean().default(false),
      order: z.number().int().positive(),
    })
    .refine((e) => e.to === undefined || e.to === 'Present' || year(e.to) >= year(e.from), {
      message: '"to" must not be earlier than "from"',
      path: ['to'],
    }),
});

/**
 * Case studies and projects (PRD section 10). The story text lives in the JSON file of each
 * entry (`src/content/case-studies/<slug>.json`, `src/content/projects/<slug>.json`); the layout
 * of each page (screens, notes, tables, captions) lives in its view component under
 * `src/components/case-studies/` or `src/components/projects/`.
 *
 * The file name is the slug. `next` must name another entry of the same collection; a unit test
 * walks the chain (case studies: AF → Kayra → Tripova → Kopi Sorean → AF; projects: Eye-Sky →
 * Outsole.yk → Arunika → Kosu → Stokpa → Eye-Sky). A bad reference fails the build.
 * Extra keys are allowed (`z.looseObject`) for story pieces that only one page has.
 */
const text = z.string().min(1);

const chapter = z.looseObject({
  id: z.string().regex(/^[a-z0-9-]+$/),
  /** The small mono line above the heading, e.g. "Chapter one · The first draft". */
  eyebrow: text,
  title: text,
  paragraphs: z.array(text).default([]),
});

const story = (collection: 'caseStudies' | 'projects') =>
  defineCollection({
    loader: glob({
      pattern: '*.json',
      base: collection === 'caseStudies' ? './src/content/case-studies' : './src/content/projects',
    }),
    schema: ({ image }) =>
      z.looseObject({
        /** Name as the cards show it ("Kayra Furniture"). */
        title: text,
        /** The page's single h1 ("Let the chair do the talking."). */
        heroTitle: text,
        /** One sentence for cards, meta description and the next band. */
        summary: text,
        /** The big sentence under the hero, if the page has one. */
        lead: text.optional(),
        role: text,
        year: z.number().int().min(2020).max(2035).optional(),
        tags: z.array(text).min(1),
        cover: image(),
        coverAlt: text,
        facts: z.array(z.object({ label: text, value: text })).default([]),
        chapters: z.array(chapter).default([]),
        quote: text.optional(),
        epilogue: z.object({ eyebrow: text, title: text, paragraphs: z.array(text) }).optional(),
        /** The story shown in the "Next" band. */
        next: reference(collection),
        /** 1-based position in the chain ("Case study 1 of 4"). */
        order: z.number().int().positive(),
      }),
  });

const caseStudies = story('caseStudies');
const projects = story('projects');

export const collections = { journey, caseStudies, projects };
