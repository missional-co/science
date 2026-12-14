export const stageManifest = Object.freeze({
  'stage-01': Object.freeze({
    id: 'stage-01',
    title: 'Gravity',
    page: '/stage-01.html',
    entry: '/src/stages/stage-01/stage-01.js',
    next: Object.freeze(['gravity-02']),
  }),
  'gravity-02': Object.freeze({
    id: 'gravity-02',
    title: 'Umlaufbahn / Orbit',
    page: '/gravity-02.html',
    entry: '/src/stages/gravity-02/gravity-02.js',
    next: Object.freeze(['stage-02']),
  }),
  'stage-02': Object.freeze({
    id: 'stage-02',
    title: 'Gravitationskraft / Gravitational force',
    page: '/stage-02.html',
    entry: '/src/stages/stage-02/stage-02.js',
    next: Object.freeze([]),
  }),
  'stage-03': Object.freeze({
    id: 'stage-03',
    title: 'Impuls / Momentum',
    page: '/stage-03.html',
    entry: '/src/stages/stage-03/stage-03.js',
    next: Object.freeze(['momentum-02']),
  }),
  'momentum-02': Object.freeze({
    id: 'momentum-02',
    title: 'Abrissbirne / Wrecking ball',
    page: '/momentum-02.html',
    entry: '/src/stages/momentum/wrecking.js',
    next: Object.freeze(['momentum-03']),
  }),
  'momentum-03': Object.freeze({
    id: 'momentum-03',
    title: 'Impulsübertragung / Momentum transfer',
    page: '/momentum-03.html',
    entry: '/src/stages/momentum/collision.js',
    next: Object.freeze(['stage-03']),
  }),
  'stage-04': Object.freeze({
    id: 'stage-04',
    title: 'Ohmsches Gesetz / Ohm’s law',
    page: '/stage-04.html',
    entry: '/src/stages/stage-04/intro.js',
    next: Object.freeze(['ohms-law-02']),
  }),
  'ohms-law-02': Object.freeze({
    id: 'ohms-law-02',
    title: 'Ohmsches Gesetz: Simulation / Ohm’s law: Simulation',
    page: '/ohms-law-02.html',
    entry: '/src/stages/stage-04/ohms-law-02.js',
    next: Object.freeze(['ohms-law-03']),
  }),
  'ohms-law-03': Object.freeze({
    id: 'ohms-law-03',
    title: 'Rechner & Test / Calculator & Quiz',
    page: '/ohms-law-03.html',
    entry: '/src/stages/stage-04/stage-04.js',
    next: Object.freeze(['stage-04']),
  }),
  'stage-05': Object.freeze({
    id: 'stage-05',
    title: 'Elektrische Leistung / Electric power',
    page: '/stage-05.html',
    entry: '/src/stages/stage-05/intro.js',
    next: Object.freeze(['electric-power-02']),
  }),
  'electric-power-02': Object.freeze({
    id: 'electric-power-02',
    title: 'Elektrische Leistung: Simulation / Electric power: Simulation',
    page: '/electric-power-02.html',
    entry: '/src/stages/stage-05/electric-power-02.js',
    next: Object.freeze(['electric-power-03']),
  }),
  'electric-power-03': Object.freeze({
    id: 'electric-power-03',
    title: 'Elektroherd & Test / Electric Stove & Quiz',
    page: '/electric-power-03.html',
    entry: '/src/stages/stage-05/electric-power-03.js',
    next: Object.freeze(['stage-05']),
  }),
  'density-01': Object.freeze({
    id: 'density-01',
    title: 'Was ist Dichte? / What is density?',
    page: '/density-01.html',
    entry: '/src/stages/density/density-01.js',
    next: Object.freeze(['density-02']),
  }),
  'density-02': Object.freeze({
    id: 'density-02',
    title: 'Dichte und Gewicht / Density and weight',
    page: '/density-02.html',
    entry: '/src/stages/density/density-02.js',
    next: Object.freeze(['density-03']),
  }),
  'density-03': Object.freeze({
    id: 'density-03',
    title: 'Dichte erklären / Explain density',
    page: '/density-03.html',
    entry: '/src/stages/density/density-03.js',
    next: Object.freeze([]),
  }),
});

export const stageIds = Object.freeze(Object.keys(stageManifest));

export const canTransition = (fromStageId, toStageId) =>
  Boolean(stageManifest[fromStageId]?.next.includes(toStageId));
