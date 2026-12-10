import Fuse from 'fuse.js/basic';

export const searchLessons = (lessons, query, topic = 'all') => {
  const candidates = lessons.filter((lesson) => topic === 'all' || lesson.topic === topic);
  const terms = query.trim().split(/\s+/).filter(Boolean);
  if (terms.length === 0) return candidates;

  const fuse = new Fuse(candidates, {
    keys: [
      { name: 'title', weight: 3 },
      { name: 'tags', weight: 2 },
      { name: 'topicName', weight: 1 },
    ],
    threshold: 0.35,
    ignoreLocation: true,
    ignoreDiacritics: true,
    includeScore: true,
  });
  const matches = terms.map(
    (term) => new Map(fuse.search(term).map(({ item, score }) => [item.id, score ?? 1])),
  );
  return candidates
    .filter((lesson) => matches.every((result) => result.has(lesson.id)))
    .sort(
      (left, right) =>
        matches.reduce((total, result) => total + result.get(left.id), 0) -
        matches.reduce((total, result) => total + result.get(right.id), 0),
    );
};
