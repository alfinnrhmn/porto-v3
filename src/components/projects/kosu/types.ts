/** Shape of the extra keys in `src/content/projects/kosu.json` (the collection schema is loose). */
export interface KosuScreen {
  image: string;
  alt: string;
  label: string;
  text: string;
}

export interface KosuChapter {
  id: string;
  eyebrow: string;
  titleLines: string[];
  paragraphs: string[];
  screens: KosuScreen[];
  paragraphsInFourParts: string[];
  threeParts: { label: string; alt: string }[];
  threePartsOnMobile: { label: string }[];
  fourParts: { label: string; text: string; alt: string }[];
}

export interface KosuStory {
  heroTitleLines: string[];
  lead: string;
  facts: { label: string; value: string }[];
  prologue: { eyebrow: string; opening: string; paragraphs: string[] };
  chapters: KosuChapter[];
  interlude: {
    eyebrow: string;
    titleLines: string[];
    steps: { eyebrow: string; title: string; text: string; tone: 'light' | 'accent' }[];
  };
  epilogue: { eyebrow: string; paragraphs: string[] };
  epilogueTitleLines: string[];
  stats: { value: string; label: string }[];
  closingTags: string[];
  nextBand: { eyebrow: string; summary: string; cta: string };
}
