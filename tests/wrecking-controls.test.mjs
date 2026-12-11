import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const page = readFileSync('momentum-02.html', 'utf8');
const source = readFileSync('src/stages/momentum/wrecking.js', 'utf8');

assert.match(page, /id="wall-rows"/);
assert.match(page, /Ziehe die Kugel/);
assert.match(source, /const pivot = \{ x: 420, y: 60 \}/);
assert.match(source, /const rows = Number\(inputs\['wall-rows'\]\.value\)/);
assert.match(source, /Matter\.Mouse\.create/);
assert.match(source, /Matter\.MouseConstraint\.create/);
assert.match(source, /startdrag/);
assert.match(source, /enddrag/);
assert.match(source, /mouseConstraint/);

console.log('Wrecking-ball control checks passed.');
