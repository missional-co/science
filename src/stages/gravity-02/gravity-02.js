import '../../scripts/main.js';
import * as Matter from 'matter-js';
import { localizedPair } from '../../scripts/localization.js';

const canvas = document.getElementById('orbit-canvas');
const centralMassInput = document.getElementById('central-mass');
const smallMassInput = document.getElementById('small-mass');
const modelGInput = document.getElementById('model-g');
const distanceInput = document.getElementById('orbit-distance');
const resetButton = document.getElementById('orbit-reset');
const viewButton = document.getElementById('orbit-view');
const status = document.getElementById('orbit-status');
const forceOutput = document.getElementById('orbit-force');
const controls = [
  [centralMassInput, document.getElementById('central-mass-value')],
  [smallMassInput, document.getElementById('small-mass-value')],
  [modelGInput, document.getElementById('model-g-value')],
  [distanceInput, document.getElementById('orbit-distance-value')],
];
const formatNumber = (value) =>
  new Intl.NumberFormat('de-DE', { maximumFractionDigits: 3 }).format(value);
const width = 640;
const height = 360;
const center = { x: width / 2, y: height / 2 };
const centralRadius = 38;
const smallRadius = 12;
const maxTrail = 110;

let disposeCurrent;
const mount = () => {
  if (disposeCurrent) return;
  const controller = new globalThis.AbortController();
  const options = { signal: controller.signal };
  const engine = Matter.Engine.create();
  engine.world.gravity.x = 0;
  engine.world.gravity.y = 0;
  const runner = Matter.Runner.create();
  const render = Matter.Render.create({
    canvas,
    engine,
    options: { background: 'transparent', width, height, pixelRatio: 1, wireframes: false },
  });
  let largeBody;
  let smallBody;
  let running = false;
  let dragging = false;
  let dragPoint = null;
  let trail = [];
  let forceMagnitude = 0;
  let forceDirection = { x: -1, y: 0 };
  let frameCount = 0;
  let launchVelocity = { x: 0, y: -8 };
  let view = 'top';

  const parameters = () => ({
    M: Number(centralMassInput.value),
    m: Number(smallMassInput.value),
    G: Number(modelGInput.value),
    r: Number(distanceInput.value),
  });

  const startPosition = () => ({ x: center.x + parameters().r, y: height / 2 });

  const updateLabels = () => {
    for (const [input, output] of controls) output.textContent = formatNumber(Number(input.value));
    if (smallBody) Matter.Body.setMass(smallBody, parameters().m);
  };

  const defaultVelocity = () => {
    const { M, G } = parameters();
    const radius = parameters().r;
    return { x: 0, y: -Math.sqrt((G * M * (1000 / 60) ** 2) / radius) };
  };

  const stopRunner = () => {
    if (!running) return;
    Matter.Runner.stop(runner);
    running = false;
    status.textContent = localizedPair('Pausiert / Paused');
  };

  const startRunner = () => {
    if (running) return;
    Matter.Runner.run(runner, engine);
    running = true;
    status.textContent = localizedPair('Läuft / Running');
  };

  const createWorld = () => {
    stopRunner();
    Matter.Composite.clear(engine.world, false);
    largeBody = Matter.Bodies.circle(center.x, center.y, centralRadius, {
      isStatic: true,
      render: { fillStyle: '#0b6758' },
    });
    const start = startPosition();
    smallBody = Matter.Bodies.circle(start.x, start.y, smallRadius, {
      frictionAir: 0,
      restitution: 0.6,
      render: { fillStyle: '#d25b38' },
    });
    Matter.Body.setMass(smallBody, parameters().m);
    Matter.Composite.add(engine.world, [largeBody, smallBody]);
    launchVelocity = defaultVelocity();
    Matter.Body.setVelocity(smallBody, launchVelocity);
    trail = [];
    forceMagnitude = 0;
    updateLabels();
    forceOutput.textContent = '0';
  };

  const resetAndLaunch = () => {
    createWorld();
    startRunner();
  };

  const beforeUpdate = () => {
    const dx = largeBody.position.x - smallBody.position.x;
    const dy = largeBody.position.y - smallBody.position.y;
    const actualDistance = Math.hypot(dx, dy) || 1;
    const minimumDistance = centralRadius + smallRadius + 10;
    const distance = Math.max(actualDistance, minimumDistance);
    const { M, m, G } = parameters();
    forceMagnitude = (G * M * m) / distance ** 2;
    forceDirection = { x: dx / actualDistance, y: dy / actualDistance };
    Matter.Body.applyForce(smallBody, smallBody.position, {
      x: forceDirection.x * forceMagnitude,
      y: forceDirection.y * forceMagnitude,
    });
    frameCount += 1;
    if (frameCount % 10 === 0) forceOutput.textContent = formatNumber(forceMagnitude);
  };

  const afterUpdate = () => {
    if (frameCount % 2 !== 0) return;
    trail.push({ x: smallBody.position.x, y: smallBody.position.y });
    if (trail.length > maxTrail) trail.shift();
  };

  const warpedPoint = (x, y) => {
    let nextX = x;
    let nextY = y;
    for (const [body, mass] of [
      [largeBody, parameters().M],
      [smallBody, parameters().m],
    ]) {
      const dx = body.position.x - x;
      const dy = body.position.y - y;
      const distance = Math.max(24, Math.hypot(dx, dy));
      const pull = Math.min(20, (20 * mass) / distance);
      nextX += (dx / distance) * pull;
      nextY += (dy / distance) * pull;
    }
    return { x: nextX, y: nextY };
  };

  const drawGridLine = (context, vertical, fixed) => {
    context.beginPath();
    for (let step = 0; step <= (vertical ? height : width); step += 16) {
      const point = warpedPoint(vertical ? fixed : step, vertical ? step : fixed);
      if (step === 0) context.moveTo(point.x, point.y);
      else context.lineTo(point.x, point.y);
    }
    context.stroke();
  };

  const drawArrow = (context, from, to, color) => {
    const angle = Math.atan2(to.y - from.y, to.x - from.x);
    context.strokeStyle = color;
    context.fillStyle = color;
    context.lineWidth = 3;
    context.beginPath();
    context.moveTo(from.x, from.y);
    context.lineTo(to.x, to.y);
    context.stroke();
    context.beginPath();
    context.moveTo(to.x, to.y);
    context.lineTo(to.x - 10 * Math.cos(angle - 0.45), to.y - 10 * Math.sin(angle - 0.45));
    context.lineTo(to.x - 10 * Math.cos(angle + 0.45), to.y - 10 * Math.sin(angle + 0.45));
    context.closePath();
    context.fill();
  };

  const projectIsometric = (point, depth = 0) => ({
    x: width / 2 + (point.x - width / 2) * 0.8 + (point.y - height / 2) * 0.34,
    y: height / 2 + (point.y - height / 2) * 0.35 - (point.x - width / 2) * 0.16 + depth,
  });

  const drawIsometricSheet = (context) => {
    context.fillStyle = '#17212b';
    context.fillRect(0, 0, width, height);
    context.strokeStyle = 'rgba(85, 184, 220, 0.72)';
    context.lineWidth = 1;
    for (let x = 0; x <= width; x += 32) {
      context.beginPath();
      for (let y = 0; y <= height; y += 16) {
        const warped = warpedPoint(x, y);
        const depth = Math.min(
          42,
          Math.max(
            0,
            Math.hypot(x - largeBody.position.x, y - largeBody.position.y) < 130
              ? 38 - Math.hypot(x - largeBody.position.x, y - largeBody.position.y) * 0.28
              : 0,
          ),
        );
        const point = projectIsometric(warped, depth);
        if (y === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      }
      context.stroke();
    }
    for (let y = 0; y <= height; y += 32) {
      context.beginPath();
      for (let x = 0; x <= width; x += 16) {
        const warped = warpedPoint(x, y);
        const depth = Math.min(
          42,
          Math.max(
            0,
            Math.hypot(x - largeBody.position.x, y - largeBody.position.y) < 130
              ? 38 - Math.hypot(x - largeBody.position.x, y - largeBody.position.y) * 0.28
              : 0,
          ),
        );
        const point = projectIsometric(warped, depth);
        if (x === 0) context.moveTo(point.x, point.y);
        else context.lineTo(point.x, point.y);
      }
      context.stroke();
    }
    for (const [body, radius, color] of [
      [largeBody, centralRadius, '#0b6758'],
      [smallBody, smallRadius, '#d25b38'],
    ]) {
      const point = projectIsometric(body.position, body === largeBody ? 42 : 6);
      context.fillStyle = color;
      context.beginPath();
      context.ellipse(point.x, point.y, radius * 1.05, radius * 0.5, -0.2, 0, Math.PI * 2);
      context.fill();
    }
  };

  const afterRender = () => {
    const context = render.context;
    if (view === 'isometric') {
      drawIsometricSheet(context);
      return;
    }
    context.save();
    context.globalCompositeOperation = 'destination-over';
    context.strokeStyle = 'rgba(80, 145, 137, 0.35)';
    context.lineWidth = 1;
    for (let x = 0; x <= width; x += 32) drawGridLine(context, true, x);
    for (let y = 0; y <= height; y += 32) drawGridLine(context, false, y);
    context.restore();

    context.save();
    for (let index = 1; index < trail.length; index += 1) {
      context.strokeStyle = `rgba(210, 91, 56, ${(index / trail.length) * 0.75})`;
      context.lineWidth = 2;
      context.beginPath();
      context.moveTo(trail[index - 1].x, trail[index - 1].y);
      context.lineTo(trail[index].x, trail[index].y);
      context.stroke();
    }
    const arrowLength = Math.min(65, 20 + forceMagnitude * 3500);
    drawArrow(
      context,
      smallBody.position,
      {
        x: smallBody.position.x + forceDirection.x * arrowLength,
        y: smallBody.position.y + forceDirection.y * arrowLength,
      },
      '#91351f',
    );
    if (dragging && dragPoint) drawArrow(context, smallBody.position, dragPoint, '#3b4399');
    context.restore();
  };

  const pointerPosition = (event) => {
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((event.clientX - rect.left) / rect.width) * width,
      y: ((event.clientY - rect.top) / rect.height) * height,
    };
  };

  const beginDrag = (event) => {
    if (!smallBody) return;
    const point = pointerPosition(event);
    if (
      Math.hypot(point.x - smallBody.position.x, point.y - smallBody.position.y) >
      smallRadius + 14
    )
      return;
    stopRunner();
    dragging = true;
    dragPoint = point;
    canvas.setPointerCapture(event.pointerId);
    status.textContent = localizedPair('Richtung wählen / Choose direction');
  };

  const moveDrag = (event) => {
    if (dragging) dragPoint = pointerPosition(event);
  };

  const endDrag = (event) => {
    if (!dragging) return;
    dragPoint = pointerPosition(event);
    const dx = dragPoint.x - smallBody.position.x;
    const dy = dragPoint.y - smallBody.position.y;
    const length = Math.hypot(dx, dy);
    if (length > 8) {
      launchVelocity = {
        x: (dx / length) * Math.min(12, length * 0.07),
        y: (dy / length) * Math.min(12, length * 0.07),
      };
    }
    Matter.Body.setVelocity(smallBody, launchVelocity);
    trail = [];
    dragging = false;
    dragPoint = null;
    if (canvas.hasPointerCapture(event.pointerId)) canvas.releasePointerCapture(event.pointerId);
    startRunner();
  };

  const keyLaunch = (event) => {
    if (event.key === 'Enter') {
      event.preventDefault();
      stopRunner();
      Matter.Body.setPosition(smallBody, startPosition());
      Matter.Body.setVelocity(smallBody, launchVelocity);
      trail = [];
      startRunner();
      return;
    }
    const changes = {
      ArrowUp: [0, -1],
      ArrowDown: [0, 1],
      ArrowLeft: [-1, 0],
      ArrowRight: [1, 0],
    };
    const change = changes[event.key];
    if (!change) return;
    event.preventDefault();
    stopRunner();
    launchVelocity = {
      x: Math.max(-12, Math.min(12, launchVelocity.x + change[0])),
      y: Math.max(-12, Math.min(12, launchVelocity.y + change[1])),
    };
    status.textContent = `v = (${formatNumber(launchVelocity.x)}, ${formatNumber(launchVelocity.y)})`;
  };

  const pauseWhenHidden = () => {
    if (document.hidden) stopRunner();
  };

  Matter.Events.on(engine, 'beforeUpdate', beforeUpdate);
  Matter.Events.on(engine, 'afterUpdate', afterUpdate);
  Matter.Events.on(render, 'afterRender', afterRender);
  for (const [input] of controls) input.addEventListener('input', updateLabels, options);
  distanceInput.addEventListener('change', resetAndLaunch, options);
  resetButton.addEventListener('click', resetAndLaunch, options);
  viewButton.addEventListener(
    'click',
    () => {
      view = view === 'top' ? 'isometric' : 'top';
      viewButton.setAttribute('aria-pressed', String(view === 'isometric'));
      viewButton.textContent = localizedPair(
        view === 'isometric' ? 'Draufsicht / Top view' : 'Isometrische Ansicht / Isometric view',
      );
    },
    options,
  );
  canvas.addEventListener('pointerdown', beginDrag, options);
  canvas.addEventListener('pointermove', moveDrag, options);
  canvas.addEventListener('pointerup', endDrag, options);
  canvas.addEventListener('pointercancel', endDrag, options);
  canvas.addEventListener('keydown', keyLaunch, options);
  document.addEventListener('visibilitychange', pauseWhenHidden, options);
  createWorld();
  Matter.Render.run(render);
  if (globalThis.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    status.textContent = localizedPair('Start mit Taste / Press Launch to start');
  } else {
    startRunner();
  }

  disposeCurrent = () => {
    stopRunner();
    Matter.Render.stop(render);
    Matter.Events.off(engine, 'beforeUpdate', beforeUpdate);
    Matter.Events.off(engine, 'afterUpdate', afterUpdate);
    Matter.Events.off(render, 'afterRender', afterRender);
    controller.abort();
    Matter.Composite.clear(engine.world, true);
    Matter.Engine.clear(engine);
    render.canvas = null;
    render.context = null;
    canvas.width = width;
    canvas.height = height;
    trail = [];
    largeBody = undefined;
    smallBody = undefined;
    disposeCurrent = undefined;
  };
};

window.addEventListener('pagehide', () => disposeCurrent?.());
window.addEventListener('pageshow', (event) => {
  if (event.persisted) mount();
});
mount();
