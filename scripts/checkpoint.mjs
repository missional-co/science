import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const checkpoint = JSON.parse(readFileSync('.ai/checkpoint.json', 'utf8'));
const branch = execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();

if (
  !checkpoint.schemaVersion ||
  !checkpoint.taskId ||
  !checkpoint.branch ||
  !checkpoint.nextEntryPoint
) {
  throw new Error('Checkpoint is missing a required field.');
}

if (checkpoint.branch !== branch && checkpoint.status !== 'completed') {
  throw new Error(`Checkpoint branch ${checkpoint.branch} does not match ${branch}.`);
}

console.log(`Checkpoint valid: ${checkpoint.taskId} (${checkpoint.status})`);
