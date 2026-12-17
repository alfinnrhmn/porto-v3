// Response headers that do not depend on the page (PRD BE-07, BE-10).
// Script and style rules (with per-page hashes) come from Astro's `security.csp`; this adds the rest.

/**
 * Only directives a <meta> CSP cannot carry (frame-ancestors) or that never change per page. No fetch
 * directives (default-src, script-src ...) here: every policy is enforced on its own, so a second
 * default-src would block the hashed inline scripts that Astro's policy allows.
 */
const CSP =
  "base-uri 'self'; form-action 'self' mailto:; frame-ancestors 'none'; object-src 'none'";

export const baseSecurityHeaders: Record<string, string> = {
  'Content-Security-Policy': CSP,
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy':
    'camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()',
  'X-Frame-Options': 'DENY',
  'Cross-Origin-Opener-Policy': 'same-origin',
};

type HeaderTarget = {
  hasHeader(name: string): boolean;
  setHeader(name: string, value: string): unknown;
  getHeader(name: string): unknown;
};

/**
 * Adds the base headers unless already set, removes the framework fingerprint, and gives HTML a short cache
 * (hashed assets under /_astro/ are handled by the static handler with a long one).
 */
export function applySecurityHeaders(res: HeaderTarget): void {
  if (res.hasHeader('X-Content-Type-Options')) return; // already applied (middleware and the server wrapper both call this)
  for (const [name, value] of Object.entries(baseSecurityHeaders)) {
    if (!res.hasHeader(name)) res.setHeader(name, value);
    // an existing CSP (Astro's, with script hashes) stays; ours is added next to it and the browser applies both
    else if (name === 'Content-Security-Policy')
      res.setHeader(name, `${String(res.getHeader(name))}, ${value}`);
  }
  const type = String(res.getHeader('Content-Type') ?? '');
  if (type.startsWith('text/html') && !res.hasHeader('Cache-Control')) {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate');
  }
}
