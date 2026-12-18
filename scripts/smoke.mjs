// Smoke test of the production build: starts the Node server, checks key routes, stops it.
import { spawn } from 'node:child_process';
import { setTimeout as sleep } from 'node:timers/promises';

const PORT = process.env.SMOKE_PORT ?? '4399';
const base = `http://127.0.0.1:${PORT}`;
// the local preview of dist/: clean URLs and the headers of vercel.json
const server = spawn(process.execPath, ['scripts/serve.mjs'], {
  env: {
    ...process.env,
    HOST: '127.0.0.1',
    PORT,
  },
  stdio: ['ignore', 'inherit', 'inherit'],
});

// The h1 text with markup (line breaks, highlighted words) stripped.
const h1Text = (html) =>
  [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)]
    .map((m) =>
      m[1]
        .replace(/<[^>]+>/g, '')
        .replace(/\s+/g, ' ')
        .trim(),
    )
    .join(' | ');
const h1Has = (text) => (html) => h1Text(html).includes(text);

const checks = [
  ['/', 200, (t) => t.includes('Finn') && t.includes('<title>')],
  ['/robots.txt', 200, (t) => t.includes('Sitemap: ') && t.includes('/sitemap.xml')],
  ['/sitemap.xml', 200, (t) => t.includes('<loc>') && !t.includes('/404')],
  ['/works', 200, (t) => t.includes('<h1')],
  ['/about', 200, (t) => t.includes('FOLKASTUDIO')],
  ['/contact', 200, (t) => t.includes('id="contact-form"')],
  ['/case-studies/af-consulting', 200, h1Has('The day before the deadline.')],
  ['/case-studies/kayra', 200, h1Has('Let the chair do the talking.')],
  ['/case-studies/tripova', 200, h1Has('Start with the story, not the map.')],
  ['/case-studies/kopi-sorean', 200, h1Has('One tent, two kinds of customer.')],
  ['/projects/eye-sky', 200, h1Has('Is it okay to walk today?')],
  ['/projects/outsole-yk', 200, h1Has('Are my shoes done yet?')],
  ['/projects/arunika', 200, h1Has('One photo,')],
  ['/projects/kosu', 200, h1Has('One house,')],
  ['/projects/stokpa', 200, h1Has('Six in line, one cashier,')],
  ['/no-such-page', 404, (t) => t.includes('Lost?')],
];

let failed = 0;
try {
  for (let i = 0; i < 40; i++) {
    try {
      await fetch(base + '/');
      break;
    } catch {
      await sleep(250);
    }
  }
  for (const [path, status, ok] of checks) {
    const res = await fetch(base + path);
    const text = await res.text();
    const pass = res.status === status && ok(text);
    console.log(`${pass ? 'PASS' : 'FAIL'} ${path} -> ${res.status}`);
    if (!pass) failed++;
  }
} catch (err) {
  console.error('smoke error:', err);
  failed++;
} finally {
  server.kill();
}
process.exit(failed ? 1 : 0);
