import { z } from 'astro/zod';

/**
 * The Stokpa story keys that `src/content.config.ts` does not know about (the collection is a
 * loose object). Parsing them here makes a missing or misspelled key fail the build.
 */
export const screenKeys = [
  'posCatalog',
  'posOrder',
  'posPayment',
  'erpRecipe',
  'erpMovements',
  'erpSaleDetail',
  'erpStockBalance',
] as const;

const text = z.string().min(1);

const screen = z.object({
  image: z.enum(screenKeys),
  alt: text,
  caption: text,
  notes: z.array(z.object({ label: text, text })).length(3),
});

const chapter = z.object({
  id: text,
  part: z.enum(['pos', 'erp']),
  eyebrow: text,
  title: text,
  paragraphs: z.array(text).min(1),
  queue: z.object({ label: text, first: z.enum(['waiting', 'now']) }).optional(),
  calculation: z
    .array(z.object({ value: text, label: text }))
    .length(3)
    .optional(),
  screens: z.array(screen).min(1),
});

export type StokpaChapter = z.infer<typeof chapter>;
export type StokpaScreen = z.infer<typeof screen>;

export const stokpaStory = z.object({
  eyebrow: text,
  heroTitle: text,
  headlineAccent: text,
  heroPhotoAlt: text,
  author: z.object({ name: text, role: text }),
  facts: z.array(z.object({ label: text, value: text })).length(4),
  lead: text,
  prologue: z.object({ eyebrow: text, paragraphs: z.array(text).min(1) }),
  chapters: z.array(chapter).min(1),
  interlude: z.object({
    eyebrow: text,
    title: text,
    paragraph: text,
    systems: z.array(z.object({ eyebrow: text, title: text, text })).length(3),
  }),
  epilogue: z.object({ eyebrow: text, title: text, paragraphs: z.array(text).min(1) }),
  outcomeStats: z.array(z.object({ value: text, label: text })).length(3),
  outcomeTags: z.array(text).min(1),
  nextLabel: text,
  nextTeaser: text,
});
