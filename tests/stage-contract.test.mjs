import assert from 'node:assert/strict';
import { canTransition, stageIds, stageManifest } from '../src/stages/stage-manifest.js';
import { createStageLifecycle } from '../src/stages/stage-01/stage-01-lifecycle.js';

class FakeEventTarget {
  #listeners = new Map();

  addEventListener(type, listener) {
    const listeners = this.#listeners.get(type) ?? new Set();
    listeners.add(listener);
    this.#listeners.set(type, listeners);
  }

  removeEventListener(type, listener) {
    this.#listeners.get(type)?.delete(listener);
  }

  dispatchEvent(event) {
    for (const listener of this.#listeners.get(event.type) ?? []) listener(event);
  }

  listenerCount(type) {
    return this.#listeners.get(type)?.size ?? 0;
  }
}

const stageElement = { textContent: '' };
const documentRef = {
  querySelector: (selector) => (selector === '#stage-status' ? stageElement : null),
};
const windowRef = new FakeEventTarget();
const lifecycle = createStageLifecycle({ documentRef, windowRef });

assert.deepEqual(stageIds, [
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
  'density-01',
  'density-02',
  'density-03',
  'friction-01',
  'friction-02',
  'friction-03',
  'friction-04',
  'friction-05',
]);
assert.equal(stageManifest['gravity-02'].page, '/gravity-02.html');
assert.equal(stageManifest['stage-02'].page, '/stage-02.html');
assert.equal(stageManifest['stage-03'].page, '/stage-03.html');
assert.equal(stageManifest['momentum-02'].page, '/momentum-02.html');
assert.equal(stageManifest['momentum-03'].page, '/momentum-03.html');
assert.equal(stageManifest['stage-04'].page, '/stage-04.html');
assert.equal(stageManifest['stage-01'].page, '/stage-01.html');
assert.equal(stageManifest['density-01'].page, '/density-01.html');
assert.equal(stageManifest['density-02'].page, '/density-02.html');
assert.equal(stageManifest['density-03'].page, '/density-03.html');
assert.equal(stageManifest['friction-01'].page, '/friction-01.html');
assert.equal(stageManifest['friction-05'].next[0], 'friction-01');
assert.equal(canTransition('stage-01', 'stage-01'), false);
assert.equal(canTransition('stage-01', 'stage-02'), false);

lifecycle.mount();
lifecycle.mount();
assert.equal(lifecycle.isMounted(), true);
assert.equal(stageElement.textContent, 'Bereit');
assert.equal(windowRef.listenerCount('pagehide'), 1);
assert.equal(windowRef.listenerCount('pageshow'), 1);

windowRef.dispatchEvent({ type: 'pagehide' });
assert.equal(lifecycle.isMounted(), false);
assert.equal(windowRef.listenerCount('pagehide'), 0);
assert.equal(windowRef.listenerCount('pageshow'), 1);

windowRef.dispatchEvent({ type: 'pageshow', persisted: true });
assert.equal(lifecycle.isMounted(), true);
assert.equal(windowRef.listenerCount('pagehide'), 1);
assert.equal(windowRef.listenerCount('pageshow'), 1);

lifecycle.dispose();
assert.equal(lifecycle.isMounted(), false);
assert.equal(windowRef.listenerCount('pagehide'), 0);
assert.equal(windowRef.listenerCount('pageshow'), 0);

console.log('Stage contract and lifecycle tests passed.');
