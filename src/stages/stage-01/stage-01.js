import '../../styles/main.scss';
import * as Matter from 'matter-js';
import { createStageLifecycle } from './stage-01-lifecycle.js';
import { createGravitySimulation } from './stage-01-simulation.js';

let simulation;
const lifecycle = createStageLifecycle({
  onMount: () => {
    simulation = createGravitySimulation({
      Matter,
      canvas: document.querySelector('#simulation-canvas'),
      gravityInput: document.querySelector('#gravity-control'),
      pauseButton: document.querySelector('#pause-simulation'),
      resetButton: document.querySelector('#reset-simulation'),
      startButton: document.querySelector('#start-simulation'),
      statusElement: document.querySelector('#simulation-status'),
    });
  },
  onDispose: () => {
    simulation?.dispose();
    simulation = undefined;
  },
});
lifecycle.mount();
