import Matter from 'matter-js';
import '../../scripts/main.js';

const { Engine, World, Bodies, Body, Events } = Matter;

const canvas = document.getElementById('ohms-canvas');
const ctx = canvas.getContext('2d');
const voltageSlider = document.getElementById('voltage-slider');
const resistanceSlider = document.getElementById('resistance-slider');
const voltageSliderValue = document.getElementById('voltage-slider-value');
const resistanceSliderValue = document.getElementById('resistance-slider-value');
const readoutVoltage = document.getElementById('readout-voltage');
const readoutCurrent = document.getElementById('readout-current');
const readoutResistance = document.getElementById('readout-resistance');

const W = canvas.width;
const H = canvas.height;
const ELECTRON_COUNT = 85;
const PIPE_X = 460;
const PIPE_TOP_Y = 260;
const PIPE_BOTTOM_Y = 400;
const EXIT_LINE_Y = 395;
const ELEVATOR_X = 115;

const formatNumber = (value, digits = 1) =>
  new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

let engine;
let rafId;
let controller;
let electrons = [];
let batteryBodies = [];
let resistorWalls = [];
let atomPegs = [];
let exitTimestamps = [];
let smoothedCurrent = 0;
let paddleAngle = 0;
let arrowOffset = 0;

const getBatteryTopY = (voltage) => 165 - (voltage - 1) * 9.5;
const getPipeHalfWidth = (resistance) => 44 - (resistance - 1) * 3.4;

const wallOpts = {
  isStatic: true,
  friction: 0.02,
  restitution: 0.35,
  chamfer: { radius: 4 },
};

const rebuildBattery = (voltage) => {
  if (batteryBodies.length) {
    World.remove(engine.world, batteryBodies);
  }
  const topY = getBatteryTopY(voltage);
  const bx = PIPE_X;
  const bw = 72;
  const bh = 95;
  const funnelH = 38;
  const gap = 22;

  const leftWall = Bodies.rectangle(bx - bw, topY + bh / 2, 12, bh, wallOpts);
  const rightWall = Bodies.rectangle(bx + bw, topY + bh / 2, 12, bh, wallOpts);
  const leftFunnel = Bodies.rectangle(
    bx - (bw + gap) / 2,
    topY + bh + funnelH / 2,
    bw - gap + 14,
    12,
    { ...wallOpts, angle: 0.58 },
  );
  const rightFunnel = Bodies.rectangle(
    bx + (bw + gap) / 2,
    topY + bh + funnelH / 2,
    bw - gap + 14,
    12,
    { ...wallOpts, angle: -0.58 },
  );

  batteryBodies = [leftWall, rightWall, leftFunnel, rightFunnel];
  World.add(engine.world, batteryBodies);
};

const rebuildResistor = (resistance) => {
  if (resistorWalls.length) {
    World.remove(engine.world, resistorWalls);
  }
  if (atomPegs.length) {
    World.remove(engine.world, atomPegs);
  }

  const halfGap = getPipeHalfWidth(resistance);
  const midY = (PIPE_TOP_Y + PIPE_BOTTOM_Y) / 2;
  const pipeH = PIPE_BOTTOM_Y - PIPE_TOP_Y;

  const leftPipe = Bodies.rectangle(PIPE_X - halfGap - 8, midY, 16, pipeH, wallOpts);
  const rightPipe = Bodies.rectangle(PIPE_X + halfGap + 8, midY, 16, pipeH, wallOpts);
  resistorWalls = [leftPipe, rightPipe];

  atomPegs = [];
  const rows = 3;
  for (let r = 0; r < rows; r += 1) {
    const py = PIPE_TOP_Y + 32 + r * 38;
    const offset = r % 2 === 0 ? -halfGap * 0.35 : halfGap * 0.35;
    atomPegs.push(
      Bodies.circle(PIPE_X + offset, py, 5, {
        isStatic: true,
        restitution: 0.5,
        friction: 0.05,
      }),
    );
  }

  World.add(engine.world, [...resistorWalls, ...atomPegs]);
};

const createStaticLoop = () => {
  const bottomTray = Bodies.rectangle(W / 2, H - 18, W - 40, 18, wallOpts);
  const rightGuard = Bodies.rectangle(W - 24, H - 70, 16, 120, wallOpts);
  const leftGuard = Bodies.rectangle(65, H / 2, 16, H - 40, wallOpts);
  const elevRight = Bodies.rectangle(ELEVATOR_X + 42, H / 2 + 25, 14, H - 140, wallOpts);
  const topChute = Bodies.rectangle(265, 58, 290, 12, { ...wallOpts, angle: 0.14 });
  const topChuteGuard = Bodies.rectangle(265, 22, 290, 10, { ...wallOpts, angle: 0.14 });

  World.add(engine.world, [bottomTray, rightGuard, leftGuard, elevRight, topChute, topChuteGuard]);
};

const spawnElectrons = () => {
  electrons = [];
  const startY = getBatteryTopY(Number(voltageSlider.value)) + 25;
  for (let i = 0; i < ELECTRON_COUNT; i += 1) {
    const col = i % 9;
    const row = Math.floor(i / 9);
    const e = Bodies.circle(PIPE_X - 48 + col * 12, startY + row * 9, 5.5, {
      restitution: 0.35,
      friction: 0.01,
      frictionAir: 0.006,
      density: 0.002,
    });
    e.prevY = e.position.y;
    electrons.push(e);
  }
  World.add(engine.world, electrons);
};

const drawScene = () => {
  const voltage = Number(voltageSlider.value);
  const resistance = Number(resistanceSlider.value);
  const topY = getBatteryTopY(voltage);
  const halfGap = getPipeHalfWidth(resistance);

  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  // Elevator tube
  ctx.fillStyle = 'rgba(56, 189, 248, 0.1)';
  ctx.fillRect(73, 45, 78, H - 75);
  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.strokeRect(73, 45, 78, H - 75);

  // Animated upward arrows in elevator
  ctx.fillStyle = 'rgba(56, 189, 248, 0.65)';
  ctx.font = 'bold 18px sans-serif';
  ctx.textAlign = 'center';
  for (let y = H - 55; y > 65; y -= 45) {
    const ay = y - arrowOffset;
    if (ay > 60 && ay < H - 40) {
      ctx.fillText('↑', ELEVATOR_X, ay);
    }
  }

  // Battery container visual
  ctx.fillStyle = 'rgba(250, 204, 21, 0.14)';
  ctx.fillRect(PIPE_X - 72, topY, 144, 95);
  ctx.strokeStyle = '#facc15';
  ctx.lineWidth = 3;
  ctx.strokeRect(PIPE_X - 72, topY, 144, 95);
  // + Terminal cap
  ctx.fillStyle = '#facc15';
  ctx.fillRect(PIPE_X - 24, topY - 12, 48, 12);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 11px sans-serif';
  ctx.fillText('+', PIPE_X, topY - 2);

  // Resistor pipe visual (tints warm orange as resistance increases)
  const heatRatio = (resistance - 1) / 9;
  ctx.fillStyle = `rgba(249, 115, 22, ${0.15 + heatRatio * 0.35})`;
  ctx.fillRect(PIPE_X - halfGap - 16, PIPE_TOP_Y, (halfGap + 16) * 2, PIPE_BOTTOM_Y - PIPE_TOP_Y);
  ctx.strokeStyle = `rgb(${220 + Math.round(heatRatio * 35)}, ${
    120 - Math.round(heatRatio * 50)
  }, 40)`;
  ctx.lineWidth = 2;
  ctx.strokeRect(
    PIPE_X - halfGap - 16,
    PIPE_TOP_Y,
    (halfGap + 16) * 2,
    PIPE_BOTTOM_Y - PIPE_TOP_Y,
  );

  // Atom pegs
  ctx.fillStyle = '#fb923c';
  for (const peg of atomPegs) {
    ctx.beginPath();
    ctx.arc(peg.position.x, peg.position.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Paddle wheel & Lightbulb at pipe exit
  const wheelX = PIPE_X;
  const wheelY = PIPE_BOTTOM_Y + 34;
  ctx.save();
  ctx.translate(wheelX, wheelY);
  ctx.rotate(paddleAngle);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  for (let i = 0; i < 4; i += 1) {
    ctx.rotate(Math.PI / 2);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(18, 0);
    ctx.stroke();
  }
  ctx.restore();

  // Lightbulb graphic
  const bulbX = PIPE_X + 125;
  const bulbY = PIPE_BOTTOM_Y + 25;
  const glow = Math.min(1, smoothedCurrent / 4);
  ctx.beginPath();
  ctx.arc(bulbX, bulbY, 22, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(253, 224, 71, ${0.18 + glow * 0.82})`;
  ctx.fill();
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.fillStyle = '#e2e8f0';
  ctx.font = '12px sans-serif';
  ctx.fillText('💡', bulbX, bulbY + 4);

  // Electrons
  ctx.fillStyle = '#38bdf8';
  for (const e of electrons) {
    ctx.beginPath();
    ctx.arc(e.position.x, e.position.y, 5.5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Clear labels
  ctx.fillStyle = '#f8fafc';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'left';
  ctx.fillText('Battery Pump = Closed Loop', 16, 26);
  ctx.fillText('Battery = Push (V)', PIPE_X + 86, topY + 30);
  ctx.fillText('Narrow Pipe = Resistance (R)', PIPE_X + halfGap + 24, PIPE_TOP_Y + 65);
  ctx.fillText('Electron Flow = Current (I)', PIPE_X + 86, PIPE_BOTTOM_Y + 60);
};

const step = () => {
  const voltage = Number(voltageSlider.value);
  const resistance = Number(resistanceSlider.value);
  const now = performance.now();

  // Apply elevator lift & gentle anti-clumping jitter
  for (const e of electrons) {
    if (e.position.x < ELEVATOR_X + 35 && e.position.y > 70) {
      Body.setVelocity(e, { x: (ELEVATOR_X - e.position.x) * 0.05, y: -3.8 });
    } else if (e.position.y > H - 50 && e.position.x > ELEVATOR_X + 30) {
      Body.applyForce(e, e.position, { x: -0.00018, y: 0 });
    } else if (e.position.y < PIPE_TOP_Y && e.position.x > PIPE_X - 70) {
      Body.applyForce(e, e.position, { x: (Math.random() - 0.5) * 0.00004, y: 0 });
    }

    if (
      e.prevY <= EXIT_LINE_Y &&
      e.position.y > EXIT_LINE_Y &&
      Math.abs(e.position.x - PIPE_X) < 60
    ) {
      exitTimestamps.push(now);
    }
    e.prevY = e.position.y;
  }

  exitTimestamps = exitTimestamps.filter((t) => now - t <= 1500);
  const measured = (exitTimestamps.length / 1.5) * 0.18;
  smoothedCurrent = smoothedCurrent * 0.92 + measured * 0.08;

  paddleAngle += 0.02 + smoothedCurrent * 0.06;
  arrowOffset = (arrowOffset + 1.2) % 45;

  Engine.update(engine, 1000 / 60);
  drawScene();

  voltageSliderValue.textContent = String(voltage);
  resistanceSliderValue.textContent = String(resistance);
  readoutVoltage.textContent = `${formatNumber(voltage)} V`;
  readoutResistance.textContent = `${formatNumber(resistance)} Ω`;
  readoutCurrent.textContent = `${formatNumber(smoothedCurrent, 2)} A`;

  rafId = requestAnimationFrame(step);
};

const mount = () => {
  if (controller) return;
  controller = new globalThis.AbortController();
  const options = { signal: controller.signal };

  engine = Engine.create({ gravity: { x: 0, y: 0.85 } });
  createStaticLoop();
  rebuildBattery(Number(voltageSlider.value));
  rebuildResistor(Number(resistanceSlider.value));
  spawnElectrons();

  Events.on(engine, 'afterUpdate', () => {
    for (const e of electrons) {
      if (e.position.y > H + 20 || e.position.x < 0 || e.position.x > W) {
        Body.setPosition(e, { x: PIPE_X, y: getBatteryTopY(Number(voltageSlider.value)) + 20 });
        Body.setVelocity(e, { x: 0, y: 0 });
      }
    }
  });

  voltageSlider.addEventListener(
    'input',
    () => {
      rebuildBattery(Number(voltageSlider.value));
    },
    options,
  );

  resistanceSlider.addEventListener(
    'input',
    () => {
      rebuildResistor(Number(resistanceSlider.value));
    },
    options,
  );

  window.addEventListener(
    'pagehide',
    () => {
      cancelAnimationFrame(rafId);
      controller.abort();
      controller = undefined;
    },
    options,
  );

  rafId = requestAnimationFrame(step);
};

window.addEventListener('pageshow', (event) => {
  if (event.persisted) mount();
});

mount();
