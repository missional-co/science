import { execFileSync } from 'node:child_process';
import { readFileSync } from 'node:fs';

const checkpoint = JSON.parse(readFileSync('.ai/checkpoint.json', 'utf8'));
const localBranch = execFileSync('git', ['branch', '--show-current'], { encoding: 'utf8' }).trim();
const branch =
  process.env.GITHUB_HEAD_REF ||
  process.env.GITHUB_REF_NAME ||
  process.env.CI_COMMIT_REF_NAME ||
  localBranch ||
  '';

if (
  !checkpoint.schemaVersion ||
  !checkpoint.taskId ||
  !checkpoint.branch ||
  !checkpoint.nextEntryPoint
) {
  throw new Error('Checkpoint is missing a required field.');
}

if (checkpoint.branch !== branch && !['complete', 'completed'].includes(checkpoint.status)) {
  throw new Error(`Checkpoint branch ${checkpoint.branch} does not match ${branch}.`);
}

console.log(`Checkpoint valid: ${checkpoint.taskId} (${checkpoint.status})`);
