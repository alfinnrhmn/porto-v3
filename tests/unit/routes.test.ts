import { describe, expect, it } from 'vitest';
import { doopRenderUrl, routes } from '../../src/lib/routes';
import { nav, site } from '../../src/lib/site';

describe('routes (PRD section 6)', () => {
  it('has the 13 designed pages with unique paths', () => {
    expect(routes).toHaveLength(13);
    expect(new Set(routes.map((r) => r.path)).size).toBe(13);
  });

  it('splits into 4 pages, 4 case studies and 5 projects', () => {
    const count = (k: string) => routes.filter((r) => r.kind === k).length;
    expect([count('page'), count('case-study'), count('project')]).toEqual([4, 4, 5]);
  });

  it('references a desktop, tablet and mobile Doop frame for every page', () => {
    for (const r of routes) {
      expect(r.frames.desktop, r.path).toMatch(/^[\w-]{10}$/);
      expect(r.frames.mobile, r.path).toMatch(/^[\w-]{10}$/);
      expect(r.frames.tablet.length, r.path).toBeGreaterThan(0);
    }
  });

  it('keeps Arunika and Kosu tablet frames in two parts', () => {
    const parts = (p: string) => routes.find((r) => r.path === p)?.frames.tablet.length;
    expect([parts('/projects/arunika'), parts('/projects/kosu')]).toEqual([2, 2]);
  });

  it('builds Doop render URLs', () => {
    expect(doopRenderUrl('abc', 2)).toBe('https://doop.folkastudio.com/i/abc.png?scale=2');
  });
});

describe('site', () => {
  it('links nav items to existing routes or the Home skills anchor', () => {
    const paths = new Set(routes.map((r) => r.path));
    for (const item of nav) {
      expect(paths.has(item.href) || item.href === '/#skills', item.href).toBe(true);
    }
  });

  it('exposes the contact details used in the designs', () => {
    expect(site.email).toBe('halofinnrm@gmail.com');
    expect(site.linkedin).toContain('linkedin.com/in/alfisyahrir');
    expect(site.github).toContain('github.com/alfinnrhmn');
  });
});
