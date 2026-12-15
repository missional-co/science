import './main.js';
import { localizedText } from './localization.js';
import catalog from '../../lesson-topics.json';
import { searchLessons } from '../lessons/search.js';

const panel = document.getElementById('lesson-search');
const query = document.getElementById('lesson-query');
const topicSelect = document.getElementById('lesson-topic');
const count = document.getElementById('lesson-count');
const empty = document.getElementById('lesson-empty');
const topicGroups = [...document.querySelectorAll('.lesson-topic[data-topic]')];

for (const [id, topic] of Object.entries(catalog.topics)) {
  const option = document.createElement('option');
  option.value = id;
  option.textContent = topic.label;
  topicSelect.append(option);
}

for (const group of topicGroups) {
  const topic = catalog.topics[group.dataset.topic];
  group.style.setProperty('--topic-light', topic.light);
  group.style.setProperty('--topic-dark', topic.dark);
}

const lessons = [...document.querySelectorAll('.lesson-card[data-stage-id]')].map((card) => {
  const id = card.dataset.stageId;
  const metadata = catalog.lessons[id];
  const topic = catalog.topics[metadata.topic];
  card.style.setProperty('--topic-light', topic.light);
  card.style.setProperty('--topic-dark', topic.dark);
  return {
    id,
    title: card.textContent,
    topic: metadata.topic,
    topicName: topic.label,
    tags: metadata.tags,
    card,
  };
});

const update = () => {
  const found = searchLessons(lessons, query.value, topicSelect.value);
  const visible = new Set(found.map((lesson) => lesson.id));
  for (const lesson of lessons) lesson.card.hidden = !visible.has(lesson.id);
  for (const group of topicGroups) {
    const isVisible = [...group.querySelectorAll('.lesson-card')].some((card) => !card.hidden);
    group.hidden = !isVisible;
    if (query.value.trim() || topicSelect.value !== 'all') group.open = isVisible;
  }
  count.textContent = localizedText(
    `${found.length} / ${lessons.length} Lektionen`,
    `${found.length} / ${lessons.length} lessons`,
  );
  empty.hidden = found.length !== 0;
};

panel.hidden = false;
count.hidden = false;
query.addEventListener('input', update);
topicSelect.addEventListener('change', update);
update();
