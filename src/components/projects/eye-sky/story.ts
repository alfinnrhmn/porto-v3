import type { CollectionEntry } from 'astro:content';
import { z } from 'astro/zod';

/**
 * The Eye-Sky pieces of `src/content/projects/eye-sky.json` that go beyond the shared project
 * schema. Parsing them here makes a missing or misspelled key fail the build.
 */
const text = z.string().min(1);

const eyeSkyStory = z.object({
  title: text,
  role: text,
  year: z.number(),
  summary: text,
  heroTitleLines: z.array(text).min(1),
  heroHighlight: text,
  heroSubtitle: text,
  lead: text,
  leadEmphasis: text,
  facts: z.array(z.object({ label: text, value: text })).length(4),
  chapters: z
    .array(z.object({ id: text, eyebrow: text, paragraphs: z.array(text).min(1) }))
    .length(2),
  decisions: z.array(z.object({ number: text, title: text, text })).length(3),
  draftsTitle: text,
  draftsFigure: text,
  draftsLabel: text,
  draftsSummary: text,
  draftsStages: z.array(text).min(1),
  epilogue: z.object({ eyebrow: text, paragraphs: z.array(text).min(1) }),
  outcomeStats: z.array(z.object({ value: text, label: text })).length(3),
  topics: z.array(text).min(1),
});

export type EyeSkyStory = z.infer<typeof eyeSkyStory>;

export const readStory = (entry: CollectionEntry<'projects'>): EyeSkyStory =>
  eyeSkyStory.parse(entry.data);
