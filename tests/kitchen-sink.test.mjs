import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync('kitchen-sink.html', 'utf8');
const styles = readFileSync('src/styles/main.scss', 'utf8');
const pageScript = readFileSync('src/pages/kitchen-sink.js', 'utf8');
const locale = JSON.parse(readFileSync('src/locales/kitchen-sink.json', 'utf8'));

assert.match(page, /id="page-title"[^>]*>Kitchen sink/);
assert.match(page, /class="component-card/);
assert.match(page, /class="component-form/);
assert.match(page, /class="lesson-quiz component-quiz/);
assert.match(page, /class="component-pill/);
assert.match(page, /class="component-details/);
assert.match(page, /component-button-showcase/);
assert.match(page, /component-button--secondary/);
assert.match(page, /component-button--danger/);
assert.match(page, /name="kitchen-theme"/);
assert.match(page, /src\/pages\/kitchen-sink\.js/);
assert.equal(locale.en.title, 'Kitchen sink | Science Lab');
assert.equal(locale.de.title, 'Komponentenübersicht | Science Lab');
assert.match(styles, /--radius-card/);
assert.match(styles, /\.component-pill/);
assert.match(styles, /\.component-quiz/);
assert.match(styles, /\.component-form/);
assert.match(styles, /\.component-button--secondary/);
assert.match(styles, /\.component-button--danger/);
assert.match(pageScript, /dataset\.theme/);
assert.doesNotMatch(pageScript, /saveThemeCookie|document\.cookie/);

console.log('Kitchen sink component reference checks passed.');
