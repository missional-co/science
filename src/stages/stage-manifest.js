export const stageManifest = Object.freeze({
  'stage-01': Object.freeze({
    id: 'stage-01',
    title: 'Gravity',
    page: '/stage-01.html',
    entry: '/src/stages/stage-01/stage-01.js',
    next: Object.freeze([]),
  }),
});

export const stageIds = Object.freeze(Object.keys(stageManifest));

export const canTransition = (fromStageId, toStageId) =>
  Boolean(stageManifest[fromStageId]?.next.includes(toStageId));
