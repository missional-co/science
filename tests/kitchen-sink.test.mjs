import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync('kitchen-sink.html', 'utf8');
const styles = readFileSync('src/styles/main.scss', 'utf8');
const locale = JSON.parse(readFileSync('src/locales/kitchen-sink.json', 'utf8'));

assert.match(page, /id="page-title"[^>]*>Kitchen sink/);
assert.match(page, /class="component-card/);
assert.match(page, /class="component-form/);
assert.match(page, /class="lesson-quiz component-quiz/);
assert.match(page, /class="component-pill/);
assert.match(page, /class="component-details/);
assert.match(page, /src\/scripts\/main\.js/);
assert.equal(locale.en.title, 'Kitchen sink | Science Lab');
assert.equal(locale.de.title, 'Komponentenübersicht | Science Lab');
assert.match(styles, /--radius-card/);
assert.match(styles, /\.component-pill/);
assert.match(styles, /\.component-quiz/);
assert.match(styles, /\.component-form/);

console.log('Kitchen sink component reference checks passed.');
