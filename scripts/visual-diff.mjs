// Report-only visual comparison of the built site against the Doop baselines (PRD section 12.3).
// Usage: npm run build && node scripts/visual-diff.mjs [--only=/] [--max=<percent>]
//   - starts the built server, screenshots each page at 1440 / 768 / 390 (animations frozen),
//   - compares with tests/visual/baseline/<slug>/<size>.png over the common height,
//   - prints mismatch %, height difference, and writes side/diff images to tests/visual/report/.
// Exits 1 only when --max is given and exceeded. Pages without a baseline or not built yet are skipped.
import { spawn } from 'node:child_process';
import { existsSync } from 'node:fs';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';
import { chromium } from '@playwright/test';
import sharp from 'sharp';
import { routes } from '../src/lib/routes.ts';

const arg = (name, def) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? def;
const only = arg('only', '').split(',').filter(Boolean);
const max = arg('max') === undefined ? undefined : Number(arg('max'));
const PORT = arg('port', '4401');
const sizes = [
  ['desktop', 1440],
  ['tablet', 768],
  ['mobile', 390],
];
const TOL = 24; // per-channel difference ignored as anti-aliasing noise

const server = spawn(process.execPath, ['dist/server/entry.mjs'], {
  env: { ...process.env, HOST: '127.0.0.1', PORT },
  stdio: 'ignore',
});
const base = `http://127.0.0.1:${PORT}`;
for (let i = 0; i < 40; i++) {
  try {
    await fetch(`${base}/healthz`);
    break;
  } catch {
    await sleep(250);
  }
}

const browser = await chromium.launch({ channel: process.env.CI ? undefined : 'msedge' });
await mkdir('tests/visual/report', { recursive: true });
const rows = [];
let worst = 0;

try {
  for (const r of routes.filter((r) => !only.length || only.includes(r.path))) {
    const slug = r.path === '/' ? 'home' : r.path.replace(/^\//, '').replaceAll('/', '-');
    for (const [name, width] of sizes) {
      const ref = join('tests/visual/baseline', slug, `${name}.png`);
      if (!existsSync(ref)) continue;
      const page = await browser.newPage({ viewport: { width, height: 900 }, bypassCSP: true });
      const res = await page.goto(base + r.path, { waitUntil: 'networkidle' });
      if (!res || res.status() !== 200) {
        await page.close();
        continue;
      }
      await page.addStyleTag({
        content:
          '*,*::before,*::after{animation-play-state:paused!important;animation-delay:-0.01s!important;transition:none!important;content-visibility:visible!important}',
      });
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += 600) {
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
        await document.fonts.ready;
      });
      const shot = await page.screenshot({ fullPage: true });
      await page.close();

      const a = await sharp(shot).removeAlpha().raw().toBuffer({ resolveWithObject: true });
      const b = await sharp(await readFile(ref))
        .removeAlpha()
        .resize({ width })
        .raw()
        .toBuffer({ resolveWithObject: true });
      const h = Math.min(a.info.height, b.info.height);
      let bad = 0;
      const diff = Buffer.alloc(width * h * 3);
      for (let i = 0; i < width * h * 3; i += 3) {
        const d = Math.max(
          Math.abs(a.data[i] - b.data[i]),
          Math.abs(a.data[i + 1] - b.data[i + 1]),
          Math.abs(a.data[i + 2] - b.data[i + 2]),
        );
        if (d > TOL) {
          bad++;
          diff[i] = 255;
        } else {
          diff[i] = diff[i + 1] = diff[i + 2] = 255 - Math.round((255 - a.data[i]) * 0.25);
        }
      }
      const pct = (bad / (width * h)) * 100;
      worst = Math.max(worst, pct);
      await writeFile(
        join('tests/visual/report', `${slug}-${name}-diff.png`),
        await sharp(diff, { raw: { width, height: h, channels: 3 } })
          .png()
          .toBuffer(),
      );
      await writeFile(join('tests/visual/report', `${slug}-${name}-built.png`), shot);
      rows.push({
        page: slug,
        size: name,
        built: `${width}x${a.info.height}`,
        design: `${width}x${b.info.height}`,
        'height Δ': a.info.height - b.info.height,
        'mismatch %': pct.toFixed(2),
      });
    }
  }
} finally {
  await browser.close();
  server.kill();
}

console.table(rows);
if (!rows.length)
  console.log(
    'Nothing to compare (no baselines or pages yet). Run scripts/ambil-baseline-doop.mjs first.',
  );
if (max !== undefined && worst > max) {
  console.error(`Worst mismatch ${worst.toFixed(2)}% exceeds ${max}%`);
  process.exit(1);
}
