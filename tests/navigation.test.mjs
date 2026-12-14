import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const navigation = JSON.parse(readFileSync('navigation.json', 'utf8'));
const navigationSource = readFileSync('src/scripts/navigation.js', 'utf8');
const stageSource = readFileSync('src/stages/stage-01/stage-01.js', 'utf8');
const homeSource = readFileSync('index.html', 'utf8');

assert.deepEqual(
  navigation.map((item) => item.label),
  ['Home', 'Lessons / Lektionen', 'Others'],
);
assert.deepEqual(
  navigation[1].items[0].items.map((item) => item.href),
  ['/stage-01.html', '/gravity-02.html', '/stage-02.html'],
);
assert.deepEqual(
  navigation[1].items.slice(1, 4).map((item) => item.href),
  ['/stage-03.html', '/stage-04.html', '/stage-05.html'],
);
assert.deepEqual(
  navigation[1].items[4].items.map((item) => item.href),
  ['/density-01.html', '/density-02.html', '/density-03.html'],
);
assert.deepEqual(
  navigation[2].items.map((item) => item.href),
  ['/legal-notice.html', '/credits.html', '/cookie.html', '/privacy.html'],
);
assert.match(navigationSource, /navigation\.json/);
assert.match(navigationSource, /fa-bars/);
assert.match(navigationSource, /fa-xmark/);
assert.match(navigationSource, /site-navigation__submenu/);
assert.match(navigationSource, /createElement\('details'\)/);
assert.match(navigationSource, /createNavigationItem/);
assert.match(navigationSource, /containsCurrentPath/);
assert.match(navigationSource, /site-navigation--open/);
assert.match(navigationSource, /topLevelAccordions/);
assert.match(navigationSource, /otherAccordion\.open = false/);
assert.match(navigationSource, /previousFocusedElement/);
assert.match(navigationSource, /focusable/);
assert.match(navigationSource, /inert/);
assert.match(navigationSource, /shiftKey/);
assert.match(stageSource, /scripts\/main\.js/);
assert.match(homeSource, /lesson-directory/);
assert.match(homeSource, /lesson-topic/);
assert.match(homeSource, /lesson-topic--module/);
assert.doesNotMatch(homeSource, /class="lesson-topic[^\"]*" data-topic="gravity" open/);
assert.equal((homeSource.match(/lesson-topic__module-item/g) ?? []).length, 3);
assert.match(homeSource, /lesson-card/);
assert.match(homeSource, /class="lesson-card"/);
assert.match(homeSource, /id="lesson-query"/);
assert.match(homeSource, /href="\/stage-02\.html"/);
assert.match(homeSource, /href="\/gravity-02\.html"/);
assert.match(homeSource, /href="\/stage-03\.html"/);
assert.match(homeSource, /href="\/stage-04\.html"/);
assert.match(homeSource, /href="\/stage-05\.html"/);
assert.deepEqual(
  [
    ...homeSource.matchAll(
      /class="lesson-card" data-stage-id="(stage-\d+|gravity-02|density-0[1-3])" href="([^"]+)"/g,
    ),
  ].map((match) => [match[1], match[2]]),
  [
    ['stage-01', '/stage-01.html'],
    ['gravity-02', '/gravity-02.html'],
    ['stage-02', '/stage-02.html'],
    ['stage-03', '/stage-03.html'],
    ['stage-04', '/stage-04.html'],
    ['stage-05', '/stage-05.html'],
    ['density-01', '/density-01.html'],
    ['density-02', '/density-02.html'],
    ['density-03', '/density-03.html'],
  ],
);
for (const lesson of ['stage-02.html', 'stage-03.html']) {
  const source = readFileSync(lesson, 'utf8');
  assert.equal((source.match(/<script\b/g) ?? []).length, 1);
  assert.equal((source.match(/<form id="lesson-quiz"/g) ?? []).length, 1);
}

for (const densityLesson of ['density-01.html', 'density-02.html', 'density-03.html']) {
  const source = readFileSync(densityLesson, 'utf8');
  assert.match(source, /id="density-quiz"/);
  assert.match(source, /id="quiz-feedback"/);
  assert.match(source, /type="radio"/);
}

const orbitSource = readFileSync('gravity-02.html', 'utf8');
assert.equal((orbitSource.match(/<script\b/g) ?? []).length, 1);
assert.equal((orbitSource.match(/<form id="lesson-quiz"/g) ?? []).length, 0);

for (const page of [
  'index.html',
  'stage-01.html',
  'gravity-02.html',
  'stage-02.html',
  'stage-03.html',
  'stage-04.html',
  'density-01.html',
  'density-02.html',
  'density-03.html',
  'privacy.html',
  'legal-notice.html',
  'credits.html',
  'cookie.html',
]) {
  const source = readFileSync(page, 'utf8');
  assert.match(
    source,
    page === 'index.html'
      ? /home\.js/
      : page === 'stage-01.html'
        ? /stage-01\.js/
        : page === 'gravity-02.html'
          ? /gravity-02\.js/
          : page === 'stage-02.html'
            ? /stage-02\.js/
            : page === 'stage-03.html'
              ? /stage-03\.js/
              : page === 'stage-04.html'
                ? /stage-04\/intro\.js/
                : page === 'density-01.html'
                  ? /density-01\.js/
                  : page === 'density-02.html'
                    ? /density-02\.js/
                    : page === 'density-03.html'
                      ? /density-03\.js/
                      : page === 'cookie.html'
                        ? /cookie\.js/
                        : /main\.js/,
  );
}

console.log('Navigation manifest and page imports passed.');
