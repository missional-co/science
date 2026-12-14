import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const templatePath = '.github/ISSUE_TEMPLATE/new-lesson.yml';
assert.equal(existsSync(templatePath), true);

const template = readFileSync(templatePath, 'utf8');
for (const field of [
  'lesson-type',
  'learning-goal',
  'lesson-guide',
  'materials',
  'diagrams',
  'bilingual-content',
  'science-sources',
  'misconceptions',
  'acceptance',
  'contribution-rules',
]) {
  assert.match(template, new RegExp(`id: ${field}`));
}
assert.match(template, /AGENTS\.md/);
assert.match(template, /approved for reuse or inspiration only/);
assert.match(template, /licen[cs]e/i);

console.log('New lesson issue template checks passed.');
