#!/usr/bin/env node
/** Runs the UI suite (Q1 -> Q2 -> Q3) and then the API suite; fails if either fails. */
import { spawnSync } from 'node:child_process';

const ui = spawnSync(process.execPath, ['scripts/run-ui.mjs'], { stdio: 'inherit' });
const api = spawnSync(process.execPath, ['scripts/run-api.mjs'], { stdio: 'inherit' });

console.log(`\nUI suite:  ${ui.status === 0 ? 'PASSED' : 'FAILED'}`);
console.log(`API suite: ${api.status === 0 ? 'PASSED' : 'FAILED'}`);
process.exit(ui.status === 0 && api.status === 0 ? 0 : 1);
