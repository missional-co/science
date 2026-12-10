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

assert.deepEqual(Object.keys(catalog.lessons), stageIds);
assert.equal(catalog.lessons['stage-01'].topic, catalog.lessons['stage-02'].topic);
assert.deepEqual(ids(''), stageIds);
assert.deepEqual(ids('resistence'), ['stage-04']);
assert.deepEqual(ids('ohms law electricity resistance'), ['stage-04']);
assert.deepEqual(ids('Widerstand'), ['stage-04']);
assert.deepEqual(ids('momentm'), ['stage-03']);
assert.deepEqual(ids('gravitational force'), ['stage-02']);
assert.deepEqual(ids('', 'electricity'), ['stage-04']);
assert.deepEqual(ids('momentum', 'electricity'), []);
assert.deepEqual(ids('zzzzzzzz'), []);

const home = readFileSync('index.html', 'utf8');
assert.equal((home.match(/class="lesson-card"/g) ?? []).length, stageIds.length);
assert.equal((home.match(/<script\b/g) ?? []).length, 1);
