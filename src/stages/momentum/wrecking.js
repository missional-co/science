import '../../scripts/main.js';
import * as Matter from 'matter-js';
import { mountChoiceQuiz } from './quiz.js';

const canvas = document.querySelector('#wrecking-canvas');
const inputs = Object.fromEntries(
  ['ball-density', 'release-angle', 'wrecking-gravity'].map((id) => [
    id,
    document.getElementById(id),
  ]),
);
const outputs = Object.fromEntries(
  [
    'ball-density',
    'release-angle',
    'wrecking-gravity',
    'wrecking-speed',
    'wrecking-mass',
    'wrecking-momentum',
  ].map((id) => [id, document.getElementById(`${id}-value`) ?? document.getElementById(id)]),
);
let dispose;
const mount = () => {
  if (dispose) return;
  const engine = Matter.Engine.create();
  engine.gravity.y = Number(inputs['wrecking-gravity'].value);
  const runner = Matter.Runner.create();
  const render = Matter.Render.create({
    canvas,
    engine,
    options: { width: 640, height: 360, wireframes: false, background: 'transparent' },
  });
  const controller = new globalThis.AbortController();
  const options = { signal: controller.signal };
  let ball;
  let running = false;
  const status = document.getElementById('wrecking-status');
  const updateLabels = () => {
    outputs['ball-density'].textContent = Number(inputs['ball-density'].value).toFixed(4);
    outputs['release-angle'].textContent = inputs['release-angle'].value;
    outputs['wrecking-gravity'].textContent = inputs['wrecking-gravity'].value;
    engine.gravity.y = Number(inputs['wrecking-gravity'].value);
  };
  const reset = () => {
    Matter.Composite.clear(engine.world, false);
    const angle = (Number(inputs['release-angle'].value) * Math.PI) / 180;
    const pivot = { x: 220, y: 60 };
    const radius = 28;
    ball = Matter.Bodies.circle(
      pivot.x + Math.sin(angle) * 185,
      pivot.y + Math.cos(angle) * 185,
      radius,
      {
        density: Number(inputs['ball-density'].value),
        restitution: 0.15,
        frictionAir: 0.001,
        render: { fillStyle: '#91351f' },
      },
    );
    const tether = Matter.Constraint.create({
      pointA: pivot,
      bodyB: ball,
      length: 185,
      stiffness: 0.95,
    });
    const floor = Matter.Bodies.rectangle(320, 350, 640, 24, { isStatic: true });
    const blocks = Array.from({ length: 12 }, (_, index) =>
      Matter.Bodies.rectangle(500 + (index % 3) * 34, 320 - Math.floor(index / 3) * 28, 32, 26, {
        density: 0.001,
        restitution: 0.1,
        render: { fillStyle: '#3b4399' },
      }),
    );
    Matter.Composite.add(engine.world, [ball, tether, floor, ...blocks]);
    updateLabels();
    status.textContent = 'Bereit / Ready';
  };
  const start = () => {
    if (!running) {
      Matter.Runner.run(runner, engine);
      Matter.Render.run(render);
      running = true;
    }
    status.textContent = 'Läuft / Running';
  };
  const pause = () => {
    if (running) {
      Matter.Runner.stop(runner);
      running = false;
      status.textContent = 'Pausiert / Paused';
    }
  };
  Matter.Events.on(engine, 'afterUpdate', () => {
    if (!ball) return;
    const speed = Matter.Vector.magnitude(ball.velocity);
    outputs['wrecking-speed'].textContent = speed.toFixed(1);
    outputs['wrecking-mass'].textContent = ball.mass.toFixed(2);
    outputs['wrecking-momentum'].textContent = (ball.mass * speed).toFixed(2);
  });
  document.getElementById('wrecking-start').addEventListener(
    'click',
    () => {
      reset();
      start();
    },
    options,
  );
  document.getElementById('wrecking-reset').addEventListener('click', reset, options);
  document
    .getElementById('wrecking-pause')
    .addEventListener('click', () => (running ? pause() : start()), options);
  for (const input of Object.values(inputs)) input.addEventListener('input', reset, options);
  for (const [button, value] of [
    ['preset-heavy', '0.05'],
    ['preset-light', '0.0005'],
  ])
    document.getElementById(button).addEventListener(
      'click',
      () => {
        inputs['ball-density'].value = value;
        reset();
        start();
      },
      options,
    );
  const disposeQuiz = mountChoiceQuiz({
    form: document.getElementById('wrecking-quiz'),
    correctValue: 'b',
    messages: {
      correct:
        'Richtig: p = m · v, also sinkt der Impuls. / Correct: p = m · v, so momentum decreases.',
      incorrect: 'Versuche p = m · v. / Try p = m · v.',
    },
  });
  reset();
  if (!globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches) start();
  dispose = () => {
    pause();
    Matter.Render.stop(render);
    controller.abort();
    disposeQuiz();
    Matter.Composite.clear(engine.world, true);
    Matter.Engine.clear(engine);
    render.canvas = null;
    render.context = null;
    dispose = undefined;
  };
};
window.addEventListener('pagehide', () => dispose?.());
window.addEventListener('pageshow', (event) => {
  if (event.persisted) mount();
});
mount();
