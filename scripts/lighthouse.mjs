// Lighthouse budget check on the built site (PRD section 12.3): Performance >= 90 and Accessibility >= 95
// on the mobile preset, Performance >= 90 on desktop, for Home. Needs `npm run build` first.
// Usage: node scripts/lighthouse.mjs [--path=/] [--perf=90] [--a11y=95]
// Lighthouse is fetched with npx at a pinned version so it is not a project dependency.
import { spawn, spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

const LIGHTHOUSE = 'lighthouse@13.8.0';
const arg = (name, def) =>
  process.argv.find((a) => a.startsWith(`--${name}=`))?.split('=')[1] ?? def;
const path = arg('path', '/');
const minPerf = Number(arg('perf', '90'));
const minA11y = Number(arg('a11y', '95'));
const PORT = arg('port', '4404');
const outDir = 'tests/visual/report';
mkdirSync(outDir, { recursive: true });

const env = { ...process.env };
const edge = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe';
if (!env.CHROME_PATH && !env.CI && existsSync(edge)) env.CHROME_PATH = edge;

const server = spawn(process.execPath, ['scripts/serve.mjs'], {
  env: { ...env, HOST: '127.0.0.1', PORT },
  stdio: 'ignore',
});
const url = `http://127.0.0.1:${PORT}${path}`;
for (let i = 0; i < 40; i++) {
  try {
    await fetch(`http://127.0.0.1:${PORT}/healthz`);
    break;
  } catch {
    await sleep(250);
  }
}

const rows = [];
let failed = false;
try {
  for (const preset of ['mobile', 'desktop']) {
    const file = join(outDir, `lighthouse-${preset}.json`);
    const args = [
      '--yes',
      LIGHTHOUSE,
      url,
      '--only-categories=performance,accessibility,best-practices,seo',
      '--output=json',
      `--output-path=${file}`,
      '--chrome-flags=--headless=new --no-sandbox',
      '--quiet',
    ];
    if (preset === 'desktop') args.push('--preset=desktop');
    const run = spawnSync('npx', args, { env, stdio: 'inherit', shell: true });
    if (run.status !== 0) throw new Error(`lighthouse ${preset} exited with ${run.status}`);
    const j = JSON.parse(readFileSync(file, 'utf8'));
    const score = (k) => Math.round(j.categories[k].score * 100);
    const a = j.audits;
    const row = {
      preset,
      performance: score('performance'),
      accessibility: score('accessibility'),
      'best-practices': score('best-practices'),
      seo: score('seo'),
      LCP: a['largest-contentful-paint'].displayValue,
      TBT: a['total-blocking-time'].displayValue,
      CLS: a['cumulative-layout-shift'].displayValue,
    };
    rows.push(row);
    if (row.performance < minPerf || row.accessibility < minA11y) failed = true;
  }
} finally {
  server.kill();
}
console.table(rows);
if (failed) {
  console.error(`Below budget (performance >= ${minPerf}, accessibility >= ${minA11y})`);
  process.exit(1);
}
