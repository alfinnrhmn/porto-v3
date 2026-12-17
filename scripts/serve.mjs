// Production entry (PRD BE-09): validates the environment before anything starts, then runs the Astro server
// with the shared security headers and a method allowlist.
//   node scripts/serve.mjs
import { ConfigError, loadConfig } from '../src/server/config.ts';

try {
  loadConfig();
} catch (err) {
  if (err instanceof ConfigError) {
    console.error(err.message);
    process.exit(1);
  }
  throw err;
}

// The Astro Node adapter builds a fetch Request for every request, and that throws for TRACE/TRACK, which
// crashed the whole process (one unauthenticated `TRACE /` was enough). The site only reads, so answer
// anything but GET/HEAD/OPTIONS with 405 before the adapter sees it.
const { Server } = await import('node:http');
const ALLOWED_METHODS = new Set(['GET', 'HEAD', 'OPTIONS']);
const emit = Server.prototype.emit;
Server.prototype.emit = function (event, req, res, ...rest) {
  if (event === 'request' && !ALLOWED_METHODS.has(req.method ?? '')) {
    res.writeHead(405, {
      Allow: 'GET, HEAD, OPTIONS',
      'Content-Type': 'text/plain; charset=utf-8',
    });
    res.end('Method Not Allowed');
    return true;
  }
  return emit.call(this, event, req, res, ...rest);
};

// Static files and prerendered pages never reach the Astro middleware, so give every response the same
// base headers here, before the server module registers its handler.
const { applySecurityHeaders } = await import('../src/server/headers.ts');
const { ServerResponse } = await import('node:http');
const writeHead = ServerResponse.prototype.writeHead;
ServerResponse.prototype.writeHead = function (...args) {
  applySecurityHeaders(this);
  return writeHead.apply(this, args);
};

await import('../dist/server/entry.mjs');
