// Automatic QA loop: runs the quality gates in order; with --loop, applies safe auto-fixes
// (Prettier, ESLint --fix) after a failure and re-runs, up to N rounds, until all gates pass.
// Usage: npm run qa            (single pass)
//        npm run qa -- --loop  (auto-fix + retry, default 3 rounds; --loop=5 for more)
import { spawnSync } from 'node:child_process';

const arg = process.argv.find((a) => a.startsWith('--loop'));
const rounds = arg ? Number(arg.split('=')[1] ?? 3) : 1;

const gates = [
  { name: 'format', cmd: 'npm run -s format:check', fix: 'npm run -s format' },
  { name: 'lint', cmd: 'npm run -s lint', fix: 'npx eslint . --fix' },
  { name: 'types', cmd: 'npm run -s check' },
  { name: 'unit', cmd: 'npm run -s test' },
  { name: 'build', cmd: 'npm run -s build' },
  { name: 'html', cmd: 'npm run -s check:html' },
  { name: 'smoke', cmd: 'npm run -s smoke' },
  { name: 'e2e', cmd: 'npm run -s e2e' },
];

const run = (cmd) => spawnSync(cmd, { shell: true, stdio: 'inherit' }).status === 0;

for (let round = 1; round <= rounds; round++) {
  console.log(`\n=== QA round ${round}/${rounds} ===`);
  const results = [];
  let firstFail = null;
  for (const gate of gates) {
    console.log(`\n--- ${gate.name} ---`);
    const ok = run(gate.cmd);
    results.push([gate.name, ok]);
    if (!ok) {
      firstFail = gate;
      break;
    }
  }
  console.log('\nSummary:', results.map(([n, ok]) => `${n}:${ok ? 'ok' : 'FAIL'}`).join('  '));
  if (!firstFail) {
    console.log('QA green.');
    process.exit(0);
  }
  if (round < rounds && firstFail.fix) {
    console.log(`Auto-fixing "${firstFail.name}" and retrying...`);
    run(firstFail.fix);
  } else if (round < rounds) {
    console.log(`"${firstFail.name}" has no safe auto-fix; stopping the loop.`);
    process.exit(1);
  }
}
console.log('QA red.');
process.exit(1);
