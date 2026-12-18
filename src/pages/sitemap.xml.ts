import type { APIRoute } from 'astro';
import { routes } from '../lib/routes';

/** One entry per designed page (src/lib/routes.ts); the 404 page is not listed. */
export const GET: APIRoute = ({ site }) => {
  const urls = routes
    .map(({ path }) => `  <url><loc>${new URL(path, site).href}</loc></url>`)
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
