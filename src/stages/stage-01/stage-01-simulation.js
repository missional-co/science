export const createGravitySimulation = ({
  Matter,
  canvas,
  gravityInput,
  startButton,
  pauseButton,
  resetButton,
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

  const setStatus = (message) => {
    statusElement.textContent = message;
  };

  const resize = () => {
    if (disposed) return;
    const width = Math.max(280, Math.floor(canvas.getBoundingClientRect().width || 640));
    const height = Math.min(480, Math.max(240, Math.round(width * 0.56)));
    Matter.Render.setSize(render, width, height);
  };

  const createWorld = () => {
    const width = render.options.width;
    const height = render.options.height;
    const thickness = 24;
    const boundaries = [
      Matter.Bodies.rectangle(width / 2, height + thickness / 2, width, thickness, {
        isStatic: true,
      }),
      Matter.Bodies.rectangle(-thickness / 2, height / 2, thickness, height, { isStatic: true }),
      Matter.Bodies.rectangle(width + thickness / 2, height / 2, thickness, height, {
        isStatic: true,
      }),
    ];
    const colors = ['#0f766e', '#f59e0b', '#2563eb', '#db2777', '#7c3aed', '#ea580c'];
    const objects = colors.map((color, index) =>
      Matter.Bodies.circle(
        width * (0.25 + (index % 3) * 0.25),
        48 + Math.floor(index / 3) * 54,
        18,
        {
          restitution: 0.72,
          render: { fillStyle: color },
        },
      ),
    );
    Matter.Composite.clear(engine.world, false);
    Matter.Composite.add(engine.world, [...boundaries, ...objects]);
    objectCount = objects.length;
  };

  const start = () => {
    if (disposed || running) return;
    Matter.Runner.run(runner, engine);
    Matter.Render.run(render);
    running = true;
    setStatus('Läuft / Running');
  };

  const pause = () => {
    if (disposed || !running) return;
    Matter.Runner.stop(runner);
    Matter.Render.stop(render);
    running = false;
    setStatus('Pausiert / Paused');
  };

  const reset = () => {
    if (disposed) return;
    const wasRunning = running;
    if (wasRunning) pause();
    engine.gravity.y = Number(gravityInput.value);
    createWorld();
    setStatus('Zurückgesetzt / Reset');
    if (wasRunning) start();
  };

  const updateGravity = () => {
    engine.gravity.y = Number(gravityInput.value);
  };

  const suspendWhenHidden = () => {
    if (documentRef.hidden) pause();
  };

  const dispose = () => {
    if (disposed) return;
    pause();
    startButton.removeEventListener('click', start);
    pauseButton.removeEventListener('click', pause);
    resetButton.removeEventListener('click', reset);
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
    disposed = true;
  };

  startButton.addEventListener('click', start);
  pauseButton.addEventListener('click', pause);
  resetButton.addEventListener('click', reset);
  gravityInput.addEventListener('input', updateGravity);
  windowRef.addEventListener('resize', resize);
  documentRef.addEventListener('visibilitychange', suspendWhenHidden);
  engine.gravity.y = Number(gravityInput.value);
  createWorld();
  resize();
  setStatus('Bereit / Ready');

  return Object.freeze({
    start,
    pause,
    reset,
    dispose,
    isRunning: () => running,
    getObjectCount: () => objectCount,
  });
};
