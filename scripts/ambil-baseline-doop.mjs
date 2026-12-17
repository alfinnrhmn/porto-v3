// Downloads the Doop renders (the visual contract, PRD section 6) into tests/visual/baseline/.
// Usage: node scripts/ambil-baseline-doop.mjs [--only=/,/about] [--scale=1]
// Files: tests/visual/baseline/<slug>/<desktop|tablet|mobile>[-<part>].png  (slug "home" for "/")
import { mkdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { routes, doopRenderUrl } from '../src/lib/routes.ts';

const arg = (name, def) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? def;
const only = arg('only', '').split(',').filter(Boolean);
const scale = Number(arg('scale', '1'));
const out = 'tests/visual/baseline';

async function fetchPng(url) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    const res = await fetch(url);
    if (res.ok) return Buffer.from(await res.arrayBuffer());
    if (attempt < 4) await new Promise((r) => setTimeout(r, 15_000));
  }
  throw new Error(`Could not download ${url}`);
}

for (const r of routes.filter((r) => !only.length || only.includes(r.path))) {
  const slug = r.path === '/' ? 'home' : r.path.replace(/^\//, '').replaceAll('/', '-');
  const dir = join(out, slug);
  await mkdir(dir, { recursive: true });
  const jobs = [
    ['desktop', r.frames.desktop],
    ...r.frames.tablet.map((id, i, all) => [all.length > 1 ? `tablet-${i + 1}` : 'tablet', id]),
    ['mobile', r.frames.mobile],
  ];
  for (const [name, id] of jobs) {
    await writeFile(join(dir, `${name}.png`), await fetchPng(doopRenderUrl(id, scale)));
    console.log(`${slug}/${name}.png`);
  }
}
