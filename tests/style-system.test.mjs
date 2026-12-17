import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const htmlPages = [
  'cookie.html',
  'credits.html',
  'density-01.html',
  'density-02.html',
  'density-03.html',
  'electric-power-02.html',
  'electric-power-03.html',
  'gravity-02.html',
  'index.html',
  'kitchen-sink.html',
  'legal-notice.html',
  'momentum-02.html',
  'momentum-03.html',
  'ohms-law-02.html',
  'ohms-law-03.html',
  'privacy.html',
  'stage-01.html',
  'stage-02.html',
  'stage-03.html',
  'stage-04.html',
  'stage-05.html',
  'friction-01.html',
  'friction-02.html',
  'friction-03.html',
  'friction-04.html',
  'friction-05.html',
];

for (const page of htmlPages) {
  const source = readFileSync(join(process.cwd(), page), 'utf8');
  assert.doesNotMatch(source, /<style\b/i, `${page} contains a style element`);
  assert.doesNotMatch(source, /\sstyle\s*=/i, `${page} contains an inline style attribute`);
}

const theme = readFileSync('src/styles/tokens/_theme.scss', 'utf8');
const styles = readFileSync('src/styles/main.scss', 'utf8');
const themeScript = readFileSync('src/scripts/theme.js', 'utf8');
const mainScript = readFileSync('src/scripts/main.js', 'utf8');

for (const token of [
  '--color-on-paper',
  '--color-on-surface',
  '--color-on-accent',
  '--color-voltage',
  '--color-current',
  '--color-resistance',
  '--color-power',
]) {
  assert.match(theme, new RegExp(`${token}:`), `${token} is not defined`);
}

assert.match(styles, /Theme-owned surfaces keep readable foreground\/background pairs/);
assert.match(styles, /\.lesson-readout--voltage/);
assert.match(styles, /\.lesson-quiz\s*\{/);
assert.match(themeScript, /querySelectorAll\('\[lang\]'\)/);
assert.match(themeScript, /element\.hidden = element\.getAttribute\('lang'\) !== language/);
assert.match(mainScript, /initializeFooter/);
assert.match(mainScript, /fa-copyright/);
assert.match(mainScript, /fa-code-branch/);
assert.match(mainScript, /fa-cookie-bite/);
assert.match(mainScript, /\/cookie\.html/);
assert.match(mainScript, /creativecommons\.org\/licenses\/by\/4\.0/);
assert.match(mainScript, /https:\/\/github\.com\/missional-co\/science/);
assert.match(mainScript, /getFullYear/);

console.log('HTML and theme style-system checks passed.');
