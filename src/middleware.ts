// Runs for every server-rendered request (prerendered pages are plain files and skip it; the
// production wrapper scripts/serve.mjs adds the same headers to those): request id, security headers,
// and one log line per request without personal data (PRD BE-07, BE-08).
import { defineMiddleware } from 'astro:middleware';
import { applySecurityHeaders } from './server/headers.ts';
import { logger } from './server/logger.ts';
import { uuidv7 } from './server/uuid.ts';

const SAFE_ID = /^[A-Za-z0-9._-]{8,64}$/;

export const onRequest = defineMiddleware(async (context, next) => {
  // at build time Astro also runs this for every static page: nothing to do then
  if (context.isPrerendered) return next();

  const incoming = context.request.headers.get('x-request-id');
  const requestId = incoming && SAFE_ID.test(incoming) ? incoming : uuidv7();
  context.locals.requestId = requestId;
  const started = performance.now();
  const url = new URL(context.request.url);
  const log = logger().child({ request_id: requestId });

  let response: Response;
  try {
    response = await next();
  } catch (err) {
    log.error(
      {
        method: context.request.method,
        path: url.pathname,
        reason: err instanceof Error ? err.name : 'error',
      },
      'request failed',
    );
    response = new Response('Internal Server Error', {
      status: 500,
      headers: { 'Content-Type': 'text/plain; charset=utf-8' },
    });
  }

  // some responses (redirects, fetched Responses) have immutable headers: copy those
  try {
    response.headers.set('X-Request-Id', requestId);
  } catch {
    response = new Response(response.body, response);
    response.headers.set('X-Request-Id', requestId);
  }
  applySecurityHeaders({
    hasHeader: (n) => response.headers.has(n),
    getHeader: (n) => response.headers.get(n),
    setHeader: (n, v) => response.headers.set(n, v),
  });

  // path only: query strings can carry personal data (e.g. ?error=…&retry=…)
  log.info(
    {
      method: context.request.method,
      path: url.pathname,
      status: response.status,
      duration_ms: Math.round(performance.now() - started),
    },
    'request',
  );
  return response;
});
