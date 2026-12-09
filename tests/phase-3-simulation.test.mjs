import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const stageHtml = readFileSync('stage-01.html', 'utf8');
const stageEntry = readFileSync('src/stages/stage-01/stage-01.js', 'utf8');
const simulationSource = readFileSync('src/stages/stage-01/stage-01-simulation.js', 'utf8');
const homeHtml = readFileSync('index.html', 'utf8');

for (const controlId of ['reset-start-simulation', 'pause-simulation', 'gravity-control']) {
  assert.match(stageHtml, new RegExp(`id="${controlId}"`));
}

assert.match(stageHtml, /<canvas[^>]+id="simulation-canvas"/);
assert.match(stageHtml, /simulation-card__tip/);
assert.match(stageHtml, /Ändere die Schwerkraft.*Change the gravity/s);
assert.match(stageHtml, /simulation-card__legend/);
assert.match(stageHtml, /1× Normalgewicht \/ normal weight/);
assert.match(stageHtml, /2× Normalgewicht \/ normal weight/);
assert.match(stageHtml, /0\.5× Normalgewicht \/ normal weight/);
assert.match(stageHtml, /Vakuum/);
assert.match(stageHtml, /vacuum/i);
assert.match(stageHtml, /<details class="language-note">/);
assert.match(stageEntry, /matter-js/);
assert.match(stageEntry, /createGravitySimulation/);
assert.doesNotMatch(homeHtml, /matter-js/);
assert.match(simulationSource, /Runner\.run/);
assert.match(simulationSource, /Runner\.stop/);
assert.match(simulationSource, /Render\.stop/);
assert.match(simulationSource, /Composite\.clear/);
assert.match(simulationSource, /removeEventListener/);
assert.match(simulationSource, /resize/);
assert.match(simulationSource, /boundaryBodies/);
assert.match(simulationSource, /Composite\.remove/);
assert.match(simulationSource, /getBoundaryCount/);
assert.match(simulationSource, /countdown/);
assert.match(simulationSource, /setTimeout/);
assert.match(simulationSource, /Body\.setMass/);
assert.match(simulationSource, /radius: 28/);
assert.match(simulationSource, /radius: 9/);
assert.match(simulationSource, /mass: 2/);
assert.match(simulationSource, /mass: 0\.5/);

console.log('Phase 3 simulation acceptance checks passed.');
