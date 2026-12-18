// Local preview of the built site (dist/) that behaves like Vercel: clean URLs without a trailing
// slash, 404.html for unknown paths, and the headers of vercel.json. Used by `npm start`, the smoke
// test, Playwright and the visual/performance scripts. Production is Vercel, not this script.
//   node scripts/serve.mjs            (HOST and PORT select the address)
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { extname, join, resolve, sep } from 'node:path';

const root = resolve('dist');
const rules = JSON.parse(readFileSync('vercel.json', 'utf8')).headers ?? [];
const types = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.xml': 'application/xml; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.avif': 'image/avif',
  '.woff2': 'font/woff2',
  '.pdf': 'application/pdf',
  '.ico': 'image/x-icon',
};

/** The two source patterns vercel.json uses: "/(.*)" and "/prefix/(.*)". */
const matches = (source, path) => {
  const prefix = source.replace(/\(\.\*\)$/, '');
  return path.startsWith(prefix);
};

const isFile = async (p) => {
  try {
    return (await stat(p)).isFile();
  } catch {
    return false;
  }
};

function send(req, res, status, headers, body) {
  res.writeHead(status, headers);
  res.end(req.method === 'HEAD' ? undefined : body);
}

createServer(async (req, res) => {
  const url = new URL(req.url ?? '/', 'http://localhost');
  const base = { Allow: 'GET, HEAD' };
  if (req.method !== 'GET' && req.method !== 'HEAD') {
    return send(req, res, 405, { ...base, 'Content-Type': 'text/plain' }, 'Method Not Allowed');
  }
  let path;
  try {
    path = decodeURIComponent(url.pathname);
  } catch {
    return send(req, res, 400, {}, 'Bad Request');
  }
  // cleanUrls + trailingSlash:false: /about/ and /about.html redirect to /about
  const clean = path.length > 1 ? path.replace(/\/+$/, '').replace(/\.html$/, '') : path;
  if (clean !== path) {
    return send(req, res, 308, { Location: clean + url.search }, '');
  }

  let file = resolve(join(root, path === '/' ? 'index.html' : path));
  let status = 200;
  if (file !== root && !file.startsWith(root + sep)) {
    return send(req, res, 403, {}, 'Forbidden');
  }
  if (!(await isFile(file))) {
    if (await isFile(`${file}.html`)) file = `${file}.html`;
    else {
      file = join(root, '404.html');
      status = 404;
    }
  }
  const headers = {
    'Content-Type': types[extname(file)] ?? 'application/octet-stream',
    'Cache-Control': 'public, max-age=0, must-revalidate',
  };
  for (const rule of rules) {
    if (!matches(rule.source, path)) continue;
    for (const { key, value } of rule.headers) headers[key] = value;
  }
  send(req, res, status, headers, await readFile(file));
}).listen(Number(process.env.PORT ?? 4321), process.env.HOST ?? '127.0.0.1', () =>
  console.log(`preview: http://${process.env.HOST ?? '127.0.0.1'}:${process.env.PORT ?? 4321}`),
);
