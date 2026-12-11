import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const orbitPage = readFileSync('gravity-02.html', 'utf8');
const orbitScript = readFileSync('src/stages/gravity-02/gravity-02.js', 'utf8');
const forcePage = readFileSync('stage-02.html', 'utf8');
const forceScript = readFileSync('src/stages/stage-02/stage-02.js', 'utf8');

assert.match(orbitPage, /Gravity 2 of 3/);
assert.match(orbitPage, /id="central-mass"/);
assert.match(orbitPage, /id="small-mass"/);
assert.match(orbitPage, /id="model-g"/);
assert.match(orbitPage, /id="orbit-distance"/);
assert.match(orbitPage, /id="orbit-reset"/);
assert.match(orbitPage, /id="orbit-view"/);
assert.match(orbitPage, /id="orbit-reset"[\s\S]*id="orbit-status"/);
assert.match(orbitPage, /Tuchmodell \/ Sheet analogy/);
assert.match(orbitPage, /class="lesson-note-card"/);
assert.match(orbitPage, /NASA: sheet analogy/);
assert.match(orbitScript, /engine\.world\.gravity\.y = 0/);
assert.match(orbitScript, /Matter\.Events\.on\(engine, 'beforeUpdate'/);
assert.match(orbitScript, /Matter\.Body\.applyForce/);
assert.match(orbitScript, /distance \*\* 2/);
assert.match(orbitScript, /startPosition/);
assert.match(orbitScript, /minimumDistance/);
assert.match(orbitScript, /afterRender/);
assert.match(orbitScript, /projectIsometric/);
assert.match(orbitScript, /drawIsometricSheet/);
assert.match(orbitScript, /pointerdown/);
assert.match(orbitScript, /pagehide/);
assert.match(orbitScript, /pageshow/);

assert.match(forcePage, /Gravity 3 of 3/);
assert.match(forcePage, /Warum r²\? \/ Why r²\?/);
assert.match(forcePage, /id="inverse-square-curve"/);
assert.match(forceScript, /1 \/ radiusRatio \*\* 2/);

console.log('Gravity subpage requirements passed.');
