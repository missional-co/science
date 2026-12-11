import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import catalog from '../lesson-topics.json' with { type: 'json' };
import { stageIds } from '../src/stages/stage-manifest.js';
import { searchLessons } from '../src/lessons/search.js';

const lessons = Object.entries(catalog.lessons).map(([id, metadata]) => ({
  id,
  title: id,
  topic: metadata.topic,
  topicName: catalog.topics[metadata.topic].label,
  tags: metadata.tags,
}));
const ids = (query, topic) => searchLessons(lessons, query, topic).map((lesson) => lesson.id);

assert.deepEqual([...Object.keys(catalog.lessons)].sort(), [...stageIds].sort());
assert.equal(catalog.lessons['stage-01'].topic, catalog.lessons['stage-02'].topic);
assert.deepEqual([...ids('')].sort(), [...stageIds].sort());
assert.deepEqual(ids('resistence'), ['stage-04']);
assert.deepEqual(ids('ohms law electricity resistance'), ['stage-04']);
assert.deepEqual(ids('Widerstand'), ['stage-04']);
assert.deepEqual(ids('momentm'), ['momentum-02', 'momentum-03', 'stage-03']);
assert.deepEqual(ids('gravitational force'), ['stage-02']);
assert.deepEqual([...ids('', 'electricity')].sort(), [
  'electric-power-02',
  'electric-power-03',
  'ohms-law-02',
  'ohms-law-03',
  'stage-04',
  'stage-05',
]);
assert.deepEqual(ids('momentum', 'electricity'), []);
assert.deepEqual(ids('zzzzzzzz'), []);

const home = readFileSync('index.html', 'utf8');
assert.equal((home.match(/class="lesson-card"/g) ?? []).length, 6);
assert.equal((home.match(/<script\b/g) ?? []).length, 1);
