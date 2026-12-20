import assert from 'node:assert/strict';
import test from 'node:test';
import {
  coolSurface,
  createInitialState,
  moveTopSurface,
  setSurface,
  SURFACE_POSITION,
} from '../src/stages/friction/friction-01-model.js';

test('surface movement stays within the track bounds', () => {
  const initial = createInitialState();
  const left = moveTopSurface(initial, -500);
  const right = moveTopSurface(initial, 500);

  assert.equal(left.position, SURFACE_POSITION.min);
  assert.equal(left.temperature, (initial.position - SURFACE_POSITION.min) * 0.25);
  assert.equal(right.position, SURFACE_POSITION.max);
  assert.equal(right.temperature, (SURFACE_POSITION.max - initial.position) * 0.25);
});

test('rubbing adds heat in proportion to travel and friction, then cools while idle', () => {
  const heated = moveTopSurface(createInitialState(), 40);
  const cooled = coolSurface(heated, 500);

  assert.equal(heated.temperature, 10);
  assert.equal(cooled.temperature, 8);
  assert.equal(coolSurface(heated, 3000).temperature, 0);
});

test('reset restores the starting position, temperature, and rough surface', () => {
  const changed = setSurface(moveTopSurface(createInitialState(), 50), 'smooth');
  const reset = createInitialState();

  assert.notDeepEqual(changed, reset);
  assert.deepEqual(reset, { position: SURFACE_POSITION.initial, temperature: 0, surface: 'rough' });
});

test('smooth surfaces produce less heat than rough surfaces for the same travel', () => {
  const rough = moveTopSurface(createInitialState(), 40);
  const smooth = moveTopSurface(setSurface(createInitialState(), 'smooth'), 40);

  assert.ok(smooth.temperature < rough.temperature);
  assert.equal(smooth.temperature, 3.5);
});
