import type { CollectionEntry } from 'astro:content';

/** What every case-study / project view component receives from its `[slug].astro` route. */
export interface DetailProps<C extends 'caseStudies' | 'projects'> {
  entry: CollectionEntry<C>;
  /** The entry the "Next" band points at (`entry.data.next`, resolved). */
  next: CollectionEntry<C>;
  /** 1-based position in the chain and the chain length ("Case study 2 of 4"). */
  position: number;
  total: number;
  /** `/case-studies/<slug>` or `/projects/<slug>` of this page and of `next`. */
  href: string;
  nextHref: string;
}

export const detailHref = (collection: 'caseStudies' | 'projects', slug: string): string =>
  `${collection === 'caseStudies' ? '/case-studies' : '/projects'}/${slug}`;
