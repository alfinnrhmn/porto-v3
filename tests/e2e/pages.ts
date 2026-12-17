/** The nine detail pages (PRD section 6), in "next" order, with the h1 each one prints. */
export const caseStudyPages = [
  { path: '/case-studies/af-consulting', h1: 'The day before the deadline.' },
  { path: '/case-studies/kayra', h1: 'Let the chair do the talking.' },
  { path: '/case-studies/tripova', h1: 'Start with the story, not the map.' },
  { path: '/case-studies/kopi-sorean', h1: 'One tent, two kinds of customer.' },
] as const;

export const projectPages = [
  { path: '/projects/eye-sky', h1: 'Is it okay to walk today?' },
  { path: '/projects/outsole-yk', h1: '“Are my shoes done yet?”' },
  { path: '/projects/arunika', h1: 'One photo, “shall we go?”' },
  { path: '/projects/kosu', h1: 'One house, three keys.' },
  { path: '/projects/stokpa', h1: 'Six in line, one cashier, low on milk.' },
] as const;

export const detailPages = [...caseStudyPages, ...projectPages];
export const detailPaths: string[] = detailPages.map((p) => p.path);
