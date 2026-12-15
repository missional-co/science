import { localizedPair } from '../../scripts/localization.js';

export const createGravitySimulation = ({
  Matter,
  canvas,
  gravityInput,
  pauseButton,
  resetStartButton,
  statusElement,
  windowRef = globalThis.window,
  documentRef = globalThis.document,
}) => {
  const engine = Matter.Engine.create();
  const runner = Matter.Runner.create();
  const render = Matter.Render.create({
    canvas,
    engine,
    options: {
      background: 'transparent',
      height: 360,
      pixelRatio: 1,
      width: 640,
      wireframes: false,
    },
  });
  let running = false;
  let disposed = false;
  let objectCount = 0;
  let boundaryBodies = [];
  let objects = [];
  let countdownTimer = null;
  let countdownRemaining = 0;

  const setStatus = (message) => {
    statusElement.textContent = message;
  };

  const resize = () => {
    if (disposed) return;
    const width = Math.max(280, Math.floor(canvas.getBoundingClientRect().width || 640));
    const height = Math.min(480, Math.max(240, Math.round(width * 0.56)));
    Matter.Render.setSize(render, width, height);
    if (!boundaryBodies.length) return;
    createBoundaries(width, height);
    for (const object of objects) {
      const radius = object.circleRadius ?? 0;
      const position = object.position;
      Matter.Body.setPosition(object, {
        x: Math.max(radius, Math.min(width - radius, position.x)),
        y: Math.max(radius, Math.min(height - radius, position.y)),
      });
    }
  };

  const createBoundaries = (width, height) => {
    const thickness = 24;
    for (const boundary of boundaryBodies) Matter.Composite.remove(engine.world, boundary);
    boundaryBodies = [
      Matter.Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, {
        isStatic: true,
      }),
      Matter.Bodies.rectangle(-thickness / 2, height / 2, thickness, height, { isStatic: true }),
      Matter.Bodies.rectangle(width + thickness / 2, height / 2, thickness, height, {
        isStatic: true,
      }),
    ];
    Matter.Composite.add(engine.world, boundaryBodies);
  };

  const createWorld = () => {
    const width = render.options.width;
    const height = render.options.height;
    const ballDefinitions = [
      { radius: 18, mass: 1, position: 0.14, color: '#0f766e' },
      { radius: 18, mass: 1, position: 0.28, color: '#f59e0b' },
      { radius: 28, mass: 1, position: 0.46, color: '#2563eb' },
      { radius: 9, mass: 1, position: 0.62, color: '#db2777' },
      { radius: 18, mass: 2, position: 0.78, color: '#7c3aed' },
      { radius: 18, mass: 0.5, position: 0.92, color: '#ea580c' },
    ];
    Matter.Composite.clear(engine.world, false);
    boundaryBodies = [];
    createBoundaries(width, height);
    objects = ballDefinitions.map((definition) => {
      const body = Matter.Bodies.circle(width * definition.position, 48, definition.radius, {
        frictionAir: 0,
        restitution: 0.72,
        render: { fillStyle: definition.color },
      });
      Matter.Body.setMass(body, definition.mass);
      return body;
    });
    Matter.Composite.add(engine.world, objects);
    objectCount = objects.length;
  };

  const start = () => {
    if (disposed || running) return;
    Matter.Runner.run(runner, engine);
    Matter.Render.run(render);
    running = true;
    setStatus(localizedPair('Läuft / Running'));
  };

  const clearCountdown = () => {
    if (countdownTimer !== null) windowRef.clearTimeout(countdownTimer);
    countdownTimer = null;
    countdownRemaining = 0;
  };

  const pause = () => {
    if (disposed) return;
    if (countdownTimer !== null) {
      clearCountdown();
      setStatus(localizedPair('Pausiert / Paused'));
      return;
    }
    if (!running) return;
    Matter.Runner.stop(runner);
    Matter.Render.stop(render);
    running = false;
    setStatus(localizedPair('Pausiert / Paused'));
  };

  const resetAndStart = () => {
    if (disposed) return;
    if (running) pause();
    clearCountdown();
    engine.gravity.y = Number(gravityInput.value);
    createWorld();
    countdownRemaining = 3;
    const countdown = () => {
      if (disposed) return;
      if (countdownRemaining === 0) {
        countdownTimer = null;
        start();
        return;
      }
      setStatus(
        localizedPair(`Start in ${countdownRemaining} / Starting in ${countdownRemaining}`),
      );
      countdownRemaining -= 1;
      countdownTimer = windowRef.setTimeout(countdown, 1000);
    };
    countdown();
  };

  const updateGravity = () => {
    engine.gravity.y = Number(gravityInput.value);
  };

  const suspendWhenHidden = () => {
    if (documentRef.hidden) pause();
  };

  const dispose = () => {
    if (disposed) return;
    clearCountdown();
    pause();
    pauseButton.removeEventListener('click', pause);
    resetStartButton.removeEventListener('click', resetAndStart);
    gravityInput.removeEventListener('input', updateGravity);
    windowRef.removeEventListener('resize', resize);
    documentRef.removeEventListener('visibilitychange', suspendWhenHidden);
    Matter.Composite.clear(engine.world, true);
    Matter.Engine.clear(engine);
    render.canvas = null;
    render.context = null;
    canvas.width = 0;
    canvas.height = 0;
    objectCount = 0;
    boundaryBodies = [];
    objects = [];
    disposed = true;
  };

  pauseButton.addEventListener('click', pause);
  resetStartButton.addEventListener('click', resetAndStart);
  gravityInput.addEventListener('input', updateGravity);
  windowRef.addEventListener('resize', resize);
  documentRef.addEventListener('visibilitychange', suspendWhenHidden);
  engine.gravity.y = Number(gravityInput.value);
  createWorld();
  resize();
  setStatus(localizedPair('Bereit / Ready'));

  return Object.freeze({
    start,
    pause,
    resetAndStart,
    dispose,
    isRunning: () => running,
    getObjectCount: () => objectCount,
    getBoundaryCount: () => boundaryBodies.length,
  });
};
