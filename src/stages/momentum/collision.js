import '../../scripts/main.js';
import * as Matter from 'matter-js';
import { mountChoiceQuiz } from './quiz.js';
import { localizedPair } from '../../scripts/localization.js';
const canvas = document.getElementById('collision-canvas');
const ids = ['mass-a', 'mass-b', 'velocity-a', 'velocity-b'];
const inputs = Object.fromEntries(ids.map((id) => [id, document.getElementById(id)]));
let dispose;
const mount = () => {
  if (dispose) return;
  const engine = Matter.Engine.create();
  engine.gravity.y = 0;
  const runner = Matter.Runner.create();
  const render = Matter.Render.create({
    canvas,
    engine,
    options: { width: 640, height: 260, wireframes: false, background: 'transparent' },
  });
  let a;
  let b;
  let running = false;
  const controller = new globalThis.AbortController();
  const options = { signal: controller.signal };
  const output = (id, value) => {
    document.getElementById(id).textContent = Number(value).toFixed(1);
  };
  const values = () => ({
    ma: Number(inputs['mass-a'].value),
    mb: Number(inputs['mass-b'].value),
    va: Number(inputs['velocity-a'].value),
    vb: Number(inputs['velocity-b'].value),
  });
  const update = () => {
    const { ma, mb, va, vb } = values();
    output('mass-a-value', ma);
    output('mass-b-value', mb);
    output('velocity-a-value', va);
    output('velocity-b-value', vb);
    output('momentum-a', ma * va);
    output('momentum-b', mb * vb);
    output('total-before', ma * va + mb * vb);
  };
  const reset = () => {
    Matter.Composite.clear(engine.world, false);
    const { ma, mb, va, vb } = values();
    a = Matter.Bodies.rectangle(180, 130, 44, 44, {
      frictionAir: 0,
      restitution: 1,
      render: { fillStyle: '#d25b38' },
    });
    b = Matter.Bodies.rectangle(460, 130, 44, 44, {
      frictionAir: 0,
      restitution: 1,
      render: { fillStyle: '#3b4399' },
    });
    Matter.Body.setMass(a, ma);
    Matter.Body.setMass(b, mb);
    Matter.Body.setVelocity(a, { x: va, y: 0 });
    Matter.Body.setVelocity(b, { x: vb, y: 0 });
    Matter.Composite.add(engine.world, [a, b]);
    update();
    output('total-after', ma * va + mb * vb);
    document.getElementById('collision-status').textContent = localizedPair('Bereit / Ready');
  };
  const start = () => {
    if (!running) {
      Matter.Runner.run(runner, engine);
      Matter.Render.run(render);
      running = true;
    }
    document.getElementById('collision-status').textContent = localizedPair('Läuft / Running');
  };
  Matter.Events.on(engine, 'afterUpdate', () => {
    if (a && b) output('total-after', a.mass * a.velocity.x + b.mass * b.velocity.x);
  });
  document.getElementById('collision-start').addEventListener(
    'click',
    () => {
      reset();
      start();
    },
    options,
  );
  document.getElementById('collision-reset').addEventListener('click', reset, options);
  for (const input of Object.values(inputs)) input.addEventListener('input', reset, options);
  const disposeQuiz = mountChoiceQuiz({
    form: document.getElementById('collision-quiz'),
    correctValue: 'b',
    messages: {
      correct: 'Richtig: Der Gesamtimpuls bleibt erhalten. / Correct: total momentum is conserved.',
      incorrect: 'Suche die Summe aller Impulse. / Look for the sum of all momenta.',
    },
  });
  reset();
  dispose = () => {
    if (running) Matter.Runner.stop(runner);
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
