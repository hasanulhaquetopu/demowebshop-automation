#!/usr/bin/env node
/**
 * Runs the Playwright suite and ALWAYS generates the Allure report afterwards,
 * even when tests fail. The Playwright HTML report is produced by the reporter.
 *
 *   node scripts/run-ui.mjs                      -> all scenarios (Q1, Q2, Q3)
 *   node scripts/run-ui.mjs tests/q1-*.spec.ts   -> one scenario
 *   node scripts/run-ui.mjs --headed             -> any extra Playwright args
 */
import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';

const isWin = process.platform === 'win32';
const npx = isWin ? 'npx.cmd' : 'npx';
const args = process.argv.slice(2);

// Fresh results for every run so the Allure report reflects only this execution.
rmSync('allure-results', { recursive: true, force: true });

const run = spawnSync(npx, ['playwright', 'test', ...args], { stdio: 'inherit', shell: isWin });

console.log('\nGenerating Allure report -> allure-report/');
const allure = spawnSync(
  npx,
  ['allure', 'generate', 'allure-results', '--clean', '-o', 'allure-report'],
  { stdio: 'inherit', shell: isWin },
);
if (allure.status === 0) {
  console.log('Allure report:          npm run report:allure:open');
  console.log('Playwright HTML report: npm run report:html:open');
}

process.exit(run.status ?? 1);
