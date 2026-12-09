import '../../styles/main.scss';
import * as Matter from 'matter-js';
import { initializeThemeToggle } from '../../scripts/theme.js';
import '../../scripts/navigation.js';
import { createStageLifecycle } from './stage-01-lifecycle.js';
import { createGravitySimulation } from './stage-01-simulation.js';

initializeThemeToggle();
let simulation;
const lifecycle = createStageLifecycle({
  onMount: () => {
    simulation = createGravitySimulation({
      Matter,
      canvas: document.querySelector('#simulation-canvas'),
      gravityInput: document.querySelector('#gravity-control'),
      pauseButton: document.querySelector('#pause-simulation'),
      resetStartButton: document.querySelector('#reset-start-simulation'),
      statusElement: document.querySelector('#simulation-status'),
    });
  },
  onDispose: () => {
    simulation?.dispose();
    simulation = undefined;
  },
});
lifecycle.mount();
