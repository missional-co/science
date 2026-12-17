import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';

const config = readFileSync('vite.config.js', 'utf8');
const preferences = readFileSync('src/scripts/theme.js', 'utf8');
const navigation = readFileSync('src/scripts/navigation.js', 'utf8');
const styles = readFileSync('src/styles/main.scss', 'utf8');
const stage05 = readFileSync('stage-05.html', 'utf8');
const pages = [
  'index',
  'stage-01',
  'gravity-02',
  'stage-02',
  'stage-03',
  'momentum-02',
  'momentum-03',
  'stage-04',
  'ohms-law-02',
  'ohms-law-03',
  'stage-05',
  'electric-power-02',
  'electric-power-03',
  'friction-01',
  'friction-02',
  'friction-03',
  'friction-04',
  'friction-05',
  'privacy',
  'legal-notice',
  'credits',
  'cookie',
];

for (const page of pages) {
  assert.equal(existsSync(`src/locales/${page}.json`), true, `${page} has a locale source`);
  const locale = JSON.parse(readFileSync(`src/locales/${page}.json`, 'utf8'));
  assert.ok(locale.en.title);
  assert.ok(locale.de.title);
}

assert.match(config, /localized-shell/);
assert.match(config, /site-preferences/);
assert.match(config, /cookie-banner/);
assert.match(config, /cookie-banner__details/);
assert.match(config, /🍪/);
assert.match(config, /site-preferences__option-label/);
assert.match(navigation, /site-navigation__footer/);
assert.match(navigation, /panel\.append\(close, list, footer\)/);
assert.match(navigation, /input:not\(\[disabled\]\)/);
assert.match(config, /science-lab-language/);
assert.match(preferences, /science-lab-language/);
assert.match(preferences, /science-lab-cookie-consent/);
assert.match(preferences, /Delete all cookies|deleteCookie/);
assert.match(styles, /html\[data-language='de'\] \[lang='en'\]/);
assert.match(styles, /html\[data-language='en'\] \[lang='de'\]/);
assert.match(styles, /site-preferences__option:has\(input:checked\)/);
assert.match(styles, /cookie-banner\[data-open='false'\] .cookie-banner__panel/);
assert.match(styles, /\.lesson-actions/);
assert.match(styles, /width: 90%/);
assert.match(styles, /right: var\(--space-4\)/);
assert.match(stage05, /<span lang="de">Elektrische Leistung<\/span>/);
assert.match(stage05, /<span lang="en">Electric power<\/span>/);
assert.doesNotMatch(stage05, /Joule’sche Wärme\) \/ Electric power/);

console.log('Localization and preference checks passed.');
