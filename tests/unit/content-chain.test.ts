import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

/**
 * PRD E2E-05 at the data level: following `next` from the first entry visits every entry of the
 * collection exactly once and returns to the start (case studies: AF → Kayra → Tripova → Kopi
 * Sorean → AF; projects: Eye-Sky → Outsole.yk → Arunika → Kosu → Stokpa → Eye-Sky).
 */
const load = (dir: string) => {
  const base = join(process.cwd(), 'src', 'content', dir);
  return Object.fromEntries(
    readdirSync(base)
      .filter((f) => f.endsWith('.json'))
      .map((f) => {
        const json = JSON.parse(readFileSync(join(base, f), 'utf8')) as {
          next: string;
          order: number;
          heroTitle: string;
        };
        return [f.replace(/\.json$/, ''), json];
      }),
  );
};

const chain = (entries: ReturnType<typeof load>, start: string): string[] => {
  const seen: string[] = [];
  let slug = start;
  while (!seen.includes(slug)) {
    seen.push(slug);
    const entry = entries[slug];
    if (!entry) throw new Error(`"${slug}" is referenced as next but has no file`);
    slug = entry.next;
  }
  expect(slug, 'the chain must return to its start').toBe(start);
  return seen;
};

describe('content chain', () => {
  it('case studies loop AF → Kayra → Tripova → Kopi Sorean → AF', () => {
    expect(chain(load('case-studies'), 'af-consulting')).toEqual([
      'af-consulting',
      'kayra',
      'tripova',
      'kopi-sorean',
    ]);
  });

  it('projects loop Eye-Sky → Outsole.yk → Arunika → Kosu → Stokpa → Eye-Sky', () => {
    expect(chain(load('projects'), 'eye-sky')).toEqual([
      'eye-sky',
      'outsole-yk',
      'arunika',
      'kosu',
      'stokpa',
    ]);
  });

  it.each(['case-studies', 'projects'])(
    '%s: order is 1…n and matches the chain position',
    (dir) => {
      const entries = load(dir);
      const start = dir === 'projects' ? 'eye-sky' : 'af-consulting';
      chain(entries, start).forEach((slug, i) => expect(entries[slug]?.order).toBe(i + 1));
    },
  );
});
