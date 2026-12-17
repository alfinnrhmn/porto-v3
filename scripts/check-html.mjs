// Static audit of the built HTML (content checks from PRD section 12 + risk R6).
// Fails on: missing lang/title/description/canonical, not exactly one <h1>, <img> without
// alt/width/height, asset URLs pointing at Doop or the old PortoV2, oversized emitted images.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join, extname } from 'node:path';

const roots = ['dist/client', 'dist'].filter((p) => {
  try {
    return statSync(p).isDirectory();
  } catch {
    return false;
  }
});
const root = roots[0];
if (!root) {
  console.error('No build output found. Run `npm run build` first.');
  process.exit(1);
}

const walk = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) =>
    e.isDirectory() ? (e.name === 'server' ? [] : walk(join(dir, e.name))) : [join(dir, e.name)],
  );
const files = walk(root);
const problems = [];
const warn = [];

for (const file of files.filter((f) => f.endsWith('.html'))) {
  const html = readFileSync(file, 'utf8');
  const at = (msg) => problems.push(`${file}: ${msg}`);
  if (!/<html[^>]*\slang="[a-z-]+"/i.test(html)) at('missing <html lang>');
  if (!/<title>[^<]+<\/title>/i.test(html)) at('missing <title>');
  if (!/<meta name="description" content="[^"]+"/i.test(html)) at('missing meta description');
  if (!/<link rel="canonical" href="[^"]+"/i.test(html)) at('missing canonical');
  const h1 = (html.match(/<h1[\s>]/gi) ?? []).length;
  if (h1 !== 1) at(`expected exactly one <h1>, found ${h1}`);
  for (const img of html.match(/<img\b[^>]*>/gi) ?? []) {
    for (const attr of ['alt', 'width', 'height']) {
      // Astro minifies alt="" (decorative image) to a bare `alt`, so accept both forms
      if (!new RegExp(`\\s${attr}(?=[=\\s/>])`, 'i').test(img))
        at(`<img> without ${attr}: ${img.slice(0, 80)}`);
    }
  }
  // embedded assets must live in this repo (anchors to Doop are fine, `src`/`href` of assets are not)
  for (const m of html.matchAll(
    /\b(?:src|srcset|poster)="([^"]+)"|<link[^>]*rel="(?:stylesheet|preload|icon)"[^>]*href="([^"]+)"/gi,
  )) {
    const url = m[1] ?? m[2] ?? '';
    if (/doop\.folkastudio\.com|portov2|googleapis|gstatic|unpkg/i.test(url))
      at(`external asset: ${url}`);
  }
}

for (const file of files.filter((f) =>
  ['.webp', '.png', '.jpg', '.jpeg', '.avif'].includes(extname(f)),
)) {
  const kb = statSync(file).size / 1024;
  if (kb > 1500) problems.push(`${file}: image is ${kb.toFixed(0)} KB (limit 1500)`);
  else if (kb > 400) warn.push(`${file}: image is ${kb.toFixed(0)} KB (budget 400)`);
}

warn.forEach((w) => console.log('WARN', w));
if (problems.length) {
  problems.forEach((p) => console.error('FAIL', p));
  process.exit(1);
}
console.log(`HTML audit passed (${files.filter((f) => f.endsWith('.html')).length} pages).`);
