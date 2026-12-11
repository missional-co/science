import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const colors = readFileSync('src/styles/tokens/_colors.scss', 'utf8');
const theme = readFileSync('src/styles/tokens/_theme.scss', 'utf8');
const stageHtml = readFileSync('stage-01.html', 'utf8');
const stageEntry = readFileSync('src/stages/stage-01/stage-01.js', 'utf8');
const creditsGenerator = readFileSync('scripts/generate-credits.mjs', 'utf8');
const styleguide = readFileSync('styleguide.md', 'utf8');

const token = (source, name) => source.match(new RegExp(`\\$${name}:\\s*(#[0-9a-f]{6})`))[1];
const luminance = (hex) => {
  const channels = [0, 2, 4].map((index) => parseInt(hex.slice(index + 1, index + 3), 16) / 255);
  const linear = channels.map((channel) =>
    channel <= 0.03928 ? channel / 12.92 : ((channel + 0.055) / 1.055) ** 2.4,
  );
  return 0.2126 * linear[0] + 0.7152 * linear[1] + 0.0722 * linear[2];
};
const contrast = (first, second) => {
  const firstLuminance = luminance(first);
  const secondLuminance = luminance(second);
  return (
    (Math.max(firstLuminance, secondLuminance) + 0.05) /
    (Math.min(firstLuminance, secondLuminance) + 0.05)
  );
};

const darkAccent = token(colors, 'color-dark-accent-deep');
const darkPaper = token(colors, 'color-dark-paper');
const darkSurface = token(colors, 'color-dark-surface');
assert.ok(contrast(darkAccent, darkPaper) >= 4.5);
assert.ok(contrast(darkAccent, darkSurface) >= 4.5);

assert.match(colors, /color-dark-accent-deep/);
assert.match(theme, /color-dark-accent-deep/);
assert.doesNotMatch(stageHtml, /id="theme-toggle"/);
assert.match(stageEntry, /scripts\/main\.js/);
assert.match(creditsGenerator, /assetsDir/);
assert.match(creditsGenerator, /site-main/);
assert.match(styleguide, /#17212b/);
assert.match(styleguide, /#ffb59f/);

console.log('Six verified fix regression checks passed.');
