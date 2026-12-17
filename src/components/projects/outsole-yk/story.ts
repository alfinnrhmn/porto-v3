import type { CollectionEntry } from 'astro:content';
import { z } from 'astro/zod';

/**
 * The Outsole.yk pieces of `src/content/projects/outsole-yk.json` that go beyond the shared project
 * schema. Parsing them here makes a missing or misspelled key fail the build.
 */
const text = z.string().min(1);

const chapter = z.object({
  id: text,
  eyebrow: text,
  title: text,
  titleLines: z.array(text).min(1),
  paragraphs: z.array(text).min(1),
  ticket: z.object({ lines: z.array(text).length(2), stage: z.number().int().min(0).max(4) }),
});

const outsoleStory = z.object({
  title: text,
  year: z.number(),
  heroTitle: text,
  heroTitleLines: z.array(text).min(1),
  heroHighlight: text,
  heroEyebrow: text,
  heroSubtitle: text,
  lead: text,
  facts: z.array(z.object({ label: text, value: text })).length(4),
  prologue: z.object({ eyebrow: text, paragraphs: z.array(text).min(1) }),
  orderNumber: text,
  orderStages: z.array(text).length(5),
  chapters: z.array(chapter).length(3),
  quote: text,
  quoteLines: z.array(text).min(1),
  epilogue: z.object({ eyebrow: text, title: text, paragraphs: z.array(text).min(1) }),
  epilogueTitleLines: z.array(text).min(1),
  outcomeStats: z.array(z.object({ value: text, label: text })).length(3),
  topics: z.array(text).min(1),
  nextTeaser: text,
});

export type OutsoleStory = z.infer<typeof outsoleStory>;
export type OutsoleChapter = OutsoleStory['chapters'][number];

export const readStory = (entry: CollectionEntry<'projects'>): OutsoleStory =>
  outsoleStory.parse(entry.data);
