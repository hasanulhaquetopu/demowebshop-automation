#!/usr/bin/env node
/**
 * Runs the Postman collection with Newman and produces, on every run:
 *   - CLI output
 *   - HTML report   -> api-tests/reports/api-report.html   (newman-reporter-htmlextra)
 *   - Allure report -> api-tests/reports/allure-report/    (newman-reporter-allure)
 *
 *   node scripts/run-api.mjs                                  -> whole collection (GET then PUT)
 *   node scripts/run-api.mjs --folder "01 - GET All Users"    -> a single request
 */
import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';

const isWin = process.platform === 'win32';
const npx = isWin ? 'npx.cmd' : 'npx';
const extra = process.argv.slice(2);
const resultsDir = 'api-tests/allure-results';

rmSync(resultsDir, { recursive: true, force: true });

const run = spawnSync(
  npx,
  [
    'newman', 'run', 'api-tests/JSONPlaceholder-Users.postman_collection.json',
    '-e', 'api-tests/JSONPlaceholder.postman_environment.json',
    '-r', 'cli,htmlextra,allure',
    '--reporter-htmlextra-export', 'api-tests/reports/api-report.html',
    '--reporter-htmlextra-title', 'JSONPlaceholder Users API - Newman Report',
    '--reporter-htmlextra-browserTitle', 'API Test Report',
    '--reporter-allure-resultsDir', resultsDir,
    ...extra,
  ],
  { stdio: 'inherit', shell: isWin },
);

console.log('\nGenerating Allure report -> api-tests/reports/allure-report/');
const allure = spawnSync(
  npx,
  ['allure', 'generate', resultsDir, '--clean', '-o', 'api-tests/reports/allure-report'],
  { stdio: 'inherit', shell: isWin },
);
if (allure.status === 0) {
  console.log('HTML report:   api-tests/reports/api-report.html');
  console.log('Allure report: npm run report:api:allure:open');
}

process.exit(run.status ?? 1);
