import * as Matter from 'matter-js';
import { localizedPair, localizedText } from '../../scripts/localization.js';

const canvasSize = { width: 640, height: 320 };
const reducedMotion = () => globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

const createWorld = (canvas, height = canvasSize.height) => {
  const engine = Matter.Engine.create();
  engine.gravity.y = 0;
  const runner = Matter.Runner.create();
  const render = Matter.Render.create({
    canvas,
    engine,
    options: { width: canvasSize.width, height, wireframes: false, background: 'transparent' },
  });
  return { engine, runner, render };
};

const finish = (engine, runner, render, controller, running) => {
  if (running.value) Matter.Runner.stop(runner);
  Matter.Render.stop(render);
  Matter.Composite.clear(engine.world, true);
  Matter.Engine.clear(engine);
  controller.abort();
  render.canvas = null;
  render.context = null;
};

const run = (runner, engine, render, running, status, message) => {
  if (!running.value) {
    Matter.Runner.run(runner, engine);
    Matter.Render.run(render);
    running.value = true;
  }
  status.textContent = localizedPair(message);
};

const addLifecycle = (mount) => {
  let dispose;
  const start = () => {
    if (!dispose) dispose = mount();
  };
  const stop = () => {
    dispose?.();
    dispose = undefined;
  };
  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) start();
  });
  start();
};

const buttonText = (button, german, english) => {
  button.textContent = localizedText(german, english);
};

export const mountGloves = () => addLifecycle(() => {
  const canvas = document.getElementById('friction-canvas');
  const status = document.getElementById('friction-status');
  const { engine, runner, render } = createWorld(canvas);
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const running = { value: false };
  let stickMode = false;
  let travel = 0;
  let lastX = 0;
  const left = Matter.Bodies.rectangle(250, 190, 130, 70, {
    friction: 0.9,
    collisionFilter: { category: 0x0002 },
    render: { fillStyle: '#d25b38', strokeStyle: '#91351f', lineWidth: 3 },
  });
  const right = Matter.Bodies.rectangle(390, 190, 130, 70, {
    isStatic: true,
    collisionFilter: { category: 0x0001 },
    render: { fillStyle: '#3b4399', strokeStyle: '#22285f', lineWidth: 3 },
  });
  const floor = Matter.Bodies.rectangle(320, 270, 640, 20, { isStatic: true, render: { fillStyle: '#9b8e7c' } });
  const mouse = Matter.Mouse.create(canvas);
  const mouseConstraint = Matter.MouseConstraint.create(engine, {
    mouse,
    collisionFilter: { mask: 0x0002 },
    constraint: { stiffness: 0.18, render: { visible: false } },
  });
  Matter.Composite.add(engine.world, [left, right, floor, mouseConstraint]);
  const reset = () => {
    Matter.Body.setPosition(left, { x: 250, y: 190 });
    Matter.Body.setVelocity(left, { x: 0, y: 0 });
    travel = 0;
    lastX = left.position.x;
    status.textContent = localizedPair('Ziehe einen Handschuh / Drag one glove');
  };
  const draw = () => {
    const context = render.context;
    context.save();
    context.font = '700 18px system-ui';
    context.fillStyle = '#17212b';
    context.fillText(localizedText('Handschuh 1', 'Glove 1'), 170, 90);
    context.fillText(localizedText('Handschuh 2', 'Glove 2'), 350, 90);
    if (stickMode) {
      context.strokeStyle = '#ffb59f';
      context.lineWidth = 3;
      for (let x = 170; x < 475; x += 16) {
        context.beginPath();
        context.moveTo(x, 155 + ((x / 16) % 2) * 7);
        context.lineTo(x + 8, 166 - ((x / 16) % 2) * 7);
        context.stroke();
      }
    }
    const lines = Math.min(12, Math.floor(travel / 8));
    context.strokeStyle = '#d25b38';
    context.lineWidth = 3;
    for (let index = 0; index < lines; index += 1) {
      const x = 296 + (index % 4) * 16;
      const y = 110 - Math.floor(index / 4) * 18;
      context.beginPath();
      context.moveTo(x, y);
      context.lineTo(x + 7, y - 12);
      context.stroke();
    }
    if (stickMode && lines > 2) context.fillText('🔥'.repeat(Math.min(4, Math.ceil(lines / 3))), 260, 70);
    context.restore();
  };
  Matter.Events.on(engine, 'afterUpdate', () => {
    travel += Math.abs(left.position.x - lastX);
    lastX = left.position.x;
    if (travel > 15) status.textContent = localizedPair('Wärmelinien entstehen / Heat lines appear');
  });
  Matter.Events.on(render, 'afterRender', draw);
  mouseConstraint.mouse.element.removeEventListener('mousewheel', mouseConstraint.mouse.mousewheel);
  document.getElementById('friction-mode').addEventListener('click', (event) => {
    stickMode = !stickMode;
    event.currentTarget.setAttribute('aria-pressed', String(stickMode));
    buttonText(event.currentTarget, stickMode ? 'Handschuhe zeigen' : 'Stäbe zeigen', stickMode ? 'Show gloves' : 'Show sticks');
    status.textContent = localizedPair(stickMode ? 'Stab-Modell aktiv / Stick model active' : 'Handschuh-Modell aktiv / Glove model active');
  }, options);
  document.getElementById('friction-reset').addEventListener('click', reset, options);
  Matter.Events.on(mouseConstraint, 'startdrag', () => run(runner, engine, render, running, status, 'Reibe die Flächen / Rub the surfaces'));
  reset();
  if (!reducedMotion()) run(runner, engine, render, running, status, 'Bereit / Ready');
  return () => finish(engine, runner, render, controller, running);
});

const drawRoughEdge = (context, startX, y, length, direction) => {
  context.beginPath();
  context.moveTo(startX, y);
  for (let index = 0; index <= length; index += 12) {
    context.lineTo(startX + index, y + direction * (index % 24 === 0 ? 0 : 11));
  }
  context.stroke();
};

export const mountRough = () => addLifecycle(() => {
  const canvas = document.getElementById('rough-canvas');
  const status = document.getElementById('rough-status');
  const { engine, runner, render } = createWorld(canvas);
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const running = { value: false };
  const upper = Matter.Bodies.rectangle(320, 145, 300, 58, { collisionFilter: { category: 0x0002 }, render: { fillStyle: '#d25b38' } });
  const lower = Matter.Bodies.rectangle(320, 205, 300, 58, { isStatic: true, render: { fillStyle: '#3b4399' } });
  const mouse = Matter.Mouse.create(canvas);
  const mouseConstraint = Matter.MouseConstraint.create(engine, { mouse, collisionFilter: { mask: 0x0002 }, constraint: { stiffness: 0.2, render: { visible: false } } });
  Matter.Composite.add(engine.world, [upper, lower, mouseConstraint]);
  Matter.Events.on(render, 'afterRender', () => {
    const context = render.context;
    context.save();
    context.strokeStyle = '#17212b';
    context.lineWidth = 3;
    drawRoughEdge(context, 170, 175, 300, 1);
    drawRoughEdge(context, 170, 175, 300, -1);
    context.fillStyle = '#17212b';
    context.font = '700 18px system-ui';
    context.fillText(localizedText('Unebene Stellen verhaken', 'Uneven spots catch'), 205, 80);
    context.restore();
  });
  Matter.Events.on(mouseConstraint, 'startdrag', () => run(runner, engine, render, running, status, 'Ziehe seitlich / Drag sideways'));
  document.getElementById('rough-reset').addEventListener('click', () => {
    Matter.Body.setPosition(upper, { x: 320, y: 145 });
    Matter.Body.setVelocity(upper, { x: 0, y: 0 });
    status.textContent = localizedPair('Ziehe den oberen Stab / Drag the upper stick');
  }, options);
  status.textContent = localizedPair('Ziehe den oberen Stab / Drag the upper stick');
  if (!reducedMotion()) run(runner, engine, render, running, status, 'Bereit / Ready');
  return () => finish(engine, runner, render, controller, running);
});

export const mountLubrication = () => addLifecycle(() => {
  const canvas = document.getElementById('lube-canvas');
  const status = document.getElementById('lube-status');
  const { engine, runner, render } = createWorld(canvas);
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const running = { value: false };
  let lubricant = '';
  let flow = 0;
  const top = Matter.Bodies.rectangle(320, 142, 360, 55, { render: { fillStyle: '#9da7b0' } });
  const bottom = Matter.Bodies.rectangle(320, 210, 360, 55, { isStatic: true, render: { fillStyle: '#59636b' } });
  Matter.Composite.add(engine.world, [top, bottom]);
  Matter.Events.on(engine, 'afterUpdate', () => {
    if (lubricant) flow = (flow + 1) % 80;
  });
  Matter.Events.on(render, 'afterRender', () => {
    const context = render.context;
    context.save();
    context.strokeStyle = '#17212b';
    context.lineWidth = 3;
    drawRoughEdge(context, 140, 171, 360, 1);
    drawRoughEdge(context, 140, 181, 360, -1);
    if (lubricant) {
      const colors = { water: '#3b9dd9', oil: '#d59b27', grease: '#d25b38' };
      context.strokeStyle = colors[lubricant];
      context.lineWidth = lubricant === 'grease' ? 8 : 4;
      for (let x = 150; x < 500; x += 24) {
        context.beginPath();
        context.moveTo(x, 176);
        context.lineTo(x + 12, 176 + Math.sin((x + flow) / 9) * 4);
        context.stroke();
      }
      context.fillStyle = colors[lubricant];
      context.font = '700 18px system-ui';
      context.fillText(localizedText(lubricant === 'water' ? 'Wasser fließt durch die Lücke' : lubricant === 'oil' ? 'Öl bildet einen Film' : 'Fett bleibt als dickere Schicht', lubricant === 'water' ? 'Water flows through the gap' : lubricant === 'oil' ? 'Oil forms a film' : 'Grease stays as a thicker layer'), 150, 90);
    }
    context.restore();
  });
  const reset = () => {
    lubricant = '';
    flow = 0;
    status.textContent = localizedPair('Wähle ein Medium / Choose a medium');
  };
  for (const button of document.querySelectorAll('.lube-button')) button.addEventListener('click', () => {
    lubricant = button.dataset.lubricant;
    status.textContent = localizedPair(`${lubricant} verringert direkten Kontakt / ${lubricant} reduces direct contact`);
  }, options);
  document.getElementById('lube-reset').addEventListener('click', reset, options);
  reset();
  if (!reducedMotion()) run(runner, engine, render, running, status, 'Wähle ein Medium / Choose a medium');
  return () => finish(engine, runner, render, controller, running);
});

export const mountForceCalculator = (kind) => addLifecycle(() => {
  const prefix = kind === 'static' ? 'static' : 'kinetic';
  const canvas = document.getElementById(`${prefix}-canvas`);
  const status = document.getElementById(`${prefix}-status`);
  const { engine, runner, render } = createWorld(canvas, 260);
  const controller = new AbortController();
  const options = { signal: controller.signal };
  const running = { value: false };
  const ids = [`${prefix}-mass`, `${prefix}-coefficient`, `${prefix}-force`];
  const inputs = Object.fromEntries(ids.map((id) => [id, document.getElementById(id)]));
  const block = Matter.Bodies.rectangle(180, 185, 70, 50, { frictionAir: 0.08, render: { fillStyle: '#d25b38' } });
  const floor = Matter.Bodies.rectangle(320, 225, 640, 24, { isStatic: true, render: { fillStyle: '#59636b' } });
  Matter.Composite.add(engine.world, [block, floor]);
  let previousState = false;
  const values = () => ({ mass: Number(inputs[`${prefix}-mass`].value), coefficient: Number(inputs[`${prefix}-coefficient`].value), force: Number(inputs[`${prefix}-force`].value) });
  const update = () => {
    const { mass, coefficient, force } = values();
    const normal = mass * 9.81;
    const friction = coefficient * normal;
    document.getElementById(`${prefix}-mass-value`).textContent = mass.toFixed(0);
    document.getElementById(`${prefix}-coefficient-value`).textContent = coefficient.toFixed(1);
    document.getElementById(`${prefix}-force-value`).textContent = force.toFixed(0);
    if (kind === 'static') {
      document.getElementById('normal-force').textContent = normal.toFixed(1);
      document.getElementById('static-max').textContent = friction.toFixed(1);
      const stays = force <= friction;
      document.getElementById('static-result').textContent = localizedText(stays ? 'Der Block bleibt stehen.' : 'Der Block beginnt zu gleiten.', stays ? 'The block stays still.' : 'The block starts sliding.');
      previousState = stays;
    } else {
      const acceleration = (force - friction) / mass;
      document.getElementById('kinetic-normal').textContent = normal.toFixed(1);
      document.getElementById('kinetic-friction').textContent = friction.toFixed(1);
      document.getElementById('kinetic-acceleration').textContent = acceleration.toFixed(2);
      previousState = acceleration > 0;
    }
  };
  const reset = () => {
    Matter.Body.setPosition(block, { x: 180, y: 185 });
    Matter.Body.setVelocity(block, { x: 0, y: 0 });
    update();
    status.textContent = localizedPair('Bereit / Ready');
  };
  Matter.Events.on(engine, 'beforeUpdate', () => {
    const { mass, coefficient, force } = values();
    const normal = mass * 9.81;
    const friction = coefficient * normal;
    const net = kind === 'static' && force <= friction ? 0 : force - friction;
    Matter.Body.applyForce(block, block.position, { x: net * 0.0008, y: 0 });
  });
  Matter.Events.on(render, 'afterRender', () => {
    const context = render.context;
    context.save();
    context.fillStyle = '#17212b';
    context.font = '700 18px system-ui';
    context.fillText(localizedText('Schubkraft →', 'Push force →'), 55, 80);
    context.fillText(localizedText('Reibung ←', 'Friction ←'), 405, 80);
    context.restore();
  });
  document.getElementById(`${prefix}-start`).addEventListener('click', () => { reset(); run(runner, engine, render, running, status, 'Läuft / Running'); }, options);
  document.getElementById(`${prefix}-reset`).addEventListener('click', reset, options);
  for (const input of Object.values(inputs)) input.addEventListener('input', () => { update(); if (kind === 'static' && previousState) Matter.Body.setVelocity(block, { x: 0, y: 0 }); }, options);
  reset();
  if (!reducedMotion()) run(runner, engine, render, running, status, 'Bereit / Ready');
  return () => finish(engine, runner, render, controller, running);
});
