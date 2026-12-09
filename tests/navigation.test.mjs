import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const navigation = JSON.parse(readFileSync('navigation.json', 'utf8'));
const navigationSource = readFileSync('src/scripts/navigation.js', 'utf8');
const stageSource = readFileSync('src/stages/stage-01/stage-01.js', 'utf8');
const homeSource = readFileSync('index.html', 'utf8');

assert.equal(navigation.length, 5);
assert.deepEqual(
  navigation.map((item) => item.href),
  ['/', '/stage-01.html', '/privacy.html', '/legal-notice.html', '/credits.html'],
);
assert.match(navigationSource, /navigation\.json/);
assert.match(navigationSource, /fa-bars/);
assert.match(navigationSource, /fa-xmark/);
assert.match(navigationSource, /site-navigation--open/);
assert.match(stageSource, /navigation\.js/);
assert.match(homeSource, /lesson-grid/);
assert.match(homeSource, /lesson-card/);
assert.match(homeSource, /Gravity öffnen \/ Open Gravity/);

for (const page of [
  'index.html',
  'stage-01.html',
  'privacy.html',
  'legal-notice.html',
  'credits.html',
]) {
  const source = readFileSync(page, 'utf8');
  assert.match(source, page === 'stage-01.html' ? /stage-01\.js/ : /main\.js/);
}

console.log('Navigation manifest and page imports passed.');
