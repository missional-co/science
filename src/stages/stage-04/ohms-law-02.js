import Matter from 'matter-js';
import '../../scripts/main.js';

const { Engine, World, Bodies, Body } = Matter;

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
const ELECTRON_COUNT = 55;

const BATTERY_X = 70;
const BATTERY_W = 86;
const BATTERY_TOP = 160;
const BATTERY_H = 220;

const BULB_X = 645;
const BULB_Y = 270;

const PIPE_LEFT = BATTERY_X + BATTERY_W;
const PIPE_RIGHT = BULB_X - 42;
const PIPE_BOTTOM_Y = 325;
const PIPE_MAX_H = 110;
const PIPE_MIN_H = 18;
const PISTON_X = (PIPE_LEFT + PIPE_RIGHT) / 2;
const PISTON_W = 90;

const formatNumber = (value, digits = 1) =>
  new Intl.NumberFormat('de-DE', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

let engine;
let rafId;
let controller;
let electrons = [];
let pipeWalls = [];
let isDraggingPiston = false;

const getPipeHeight = (resistance) => {
  const ratio = (resistance - 1) / 9;
  return PIPE_MAX_H - ratio * (PIPE_MAX_H - PIPE_MIN_H);
};

const getPipeTopY = (resistance) => PIPE_BOTTOM_Y - getPipeHeight(resistance);

const rebuildPipeWalls = (resistance) => {
  if (pipeWalls.length) {
    World.remove(engine.world, pipeWalls);
  }
  const topY = getPipeTopY(resistance);
  const pipeW = PIPE_RIGHT - PIPE_LEFT;
  const wallOpts = { isStatic: true, friction: 0, restitution: 0.2 };

  const topWall = Bodies.rectangle(PIPE_LEFT + pipeW / 2, topY - 10, pipeW, 20, wallOpts);
  const bottomWall = Bodies.rectangle(
    PIPE_LEFT + pipeW / 2,
    PIPE_BOTTOM_Y + 10,
    pipeW,
    20,
    wallOpts,
  );
  pipeWalls = [topWall, bottomWall];
  World.add(engine.world, pipeWalls);
};

const spawnElectrons = (resistance) => {
  electrons = [];
  const topY = getPipeTopY(resistance);
  const pipeH = PIPE_BOTTOM_Y - topY;
  for (let i = 0; i < ELECTRON_COUNT; i += 1) {
    const x = PIPE_LEFT + 12 + Math.random() * (PIPE_RIGHT - PIPE_LEFT - 24);
    const y = topY + 10 + Math.random() * Math.max(8, pipeH - 20);
    const e = Bodies.circle(x, y, 5, {
      restitution: 0.2,
      friction: 0,
      frictionAir: 0.02,
    });
    electrons.push(e);
  }
  World.add(engine.world, electrons);
};

const drawBattery = (voltage) => {
  // Positive terminal cap
  ctx.fillStyle = '#facc15';
  ctx.fillRect(BATTERY_X + 22, BATTERY_TOP - 16, BATTERY_W - 44, 16);

  // Cylinder body
  const grad = ctx.createLinearGradient(BATTERY_X, 0, BATTERY_X + BATTERY_W, 0);
  grad.addColorStop(0, '#1e293b');
  grad.addColorStop(0.5, '#334155');
  grad.addColorStop(1, '#1e293b');
  ctx.fillStyle = grad;
  ctx.fillRect(BATTERY_X, BATTERY_TOP, BATTERY_W, BATTERY_H);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 3;
  ctx.strokeRect(BATTERY_X, BATTERY_TOP, BATTERY_W, BATTERY_H);

  // Voltage fill band
  const fillH = (voltage / 12) * (BATTERY_H - 20);
  ctx.fillStyle = 'rgba(250, 204, 21, 0.35)';
  ctx.fillRect(BATTERY_X + 6, BATTERY_TOP + BATTERY_H - 10 - fillH, BATTERY_W - 12, fillH);

  // + and - labels
  ctx.fillStyle = '#facc15';
  ctx.font = 'bold 24px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('+', BATTERY_X + BATTERY_W / 2, BATTERY_TOP + 34);
  ctx.fillStyle = '#38bdf8';
  ctx.fillText('−', BATTERY_X + BATTERY_W / 2, BATTERY_TOP + BATTERY_H - 18);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText(`${voltage} V`, BATTERY_X + BATTERY_W / 2, BATTERY_TOP + BATTERY_H / 2 + 5);
};

const drawBulb = (current) => {
  const brightness = Math.min(1, current / 6);

  // Outer glow
  if (brightness > 0.05) {
    const glowGrad = ctx.createRadialGradient(BULB_X, BULB_Y, 10, BULB_X, BULB_Y, 85);
    glowGrad.addColorStop(0, `rgba(253, 224, 71, ${0.75 * brightness})`);
    glowGrad.addColorStop(1, 'rgba(253, 224, 71, 0)');
    ctx.fillStyle = glowGrad;
    ctx.beginPath();
    ctx.arc(BULB_X, BULB_Y, 85, 0, Math.PI * 2);
    ctx.fill();
  }

  // Bulb glass
  ctx.beginPath();
  ctx.arc(BULB_X, BULB_Y, 42, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(253, 224, 71, ${0.12 + 0.85 * brightness})`;
  ctx.fill();
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Bulb base
  ctx.fillStyle = '#64748b';
  ctx.fillRect(BULB_X - 18, BULB_Y + 40, 36, 22);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.strokeRect(BULB_X - 18, BULB_Y + 40, 36, 22);
};

const drawPipeAndPiston = (resistance) => {
  const topY = getPipeTopY(resistance);
  const pipeH = PIPE_BOTTOM_Y - topY;
  const heatRatio = (resistance - 1) / 9;

  // Pipe interior
  ctx.fillStyle = `rgba(249, 115, 22, ${0.08 + heatRatio * 0.28})`;
  ctx.fillRect(PIPE_LEFT, topY, PIPE_RIGHT - PIPE_LEFT, pipeH);

  // Pipe top and bottom walls
  ctx.strokeStyle = '#cbd5e1';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.moveTo(PIPE_LEFT, topY);
  ctx.lineTo(PIPE_RIGHT, topY);
  ctx.moveTo(PIPE_LEFT, PIPE_BOTTOM_Y);
  ctx.lineTo(PIPE_RIGHT, PIPE_BOTTOM_Y);
  ctx.stroke();

  // Piston rod & handle
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 8;
  ctx.beginPath();
  ctx.moveTo(PISTON_X, topY);
  ctx.lineTo(PISTON_X, 75);
  ctx.stroke();

  // Piston handle (draggable)
  ctx.fillStyle = isDraggingPiston ? '#fb923c' : '#f97316';
  ctx.fillRect(PISTON_X - 38, 52, 76, 26);
  ctx.strokeStyle = '#fed7aa';
  ctx.lineWidth = 2;
  ctx.strokeRect(PISTON_X - 38, 52, 76, 26);

  // Piston head pressing on pipe
  ctx.fillStyle = '#f97316';
  ctx.fillRect(PISTON_X - PISTON_W / 2, topY - 14, PISTON_W, 14);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('↕ Pull / Push (R)', PISTON_X, 42);
};

const drawScene = (voltage, resistance, current) => {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  drawPipeAndPiston(resistance);
  drawBattery(voltage);
  drawBulb(current);

  // Electrons
  ctx.fillStyle = '#38bdf8';
  for (const e of electrons) {
    ctx.beginPath();
    ctx.arc(e.position.x, e.position.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }
};

const step = () => {
  const voltage = Number(voltageSlider.value);
  const resistance = Number(resistanceSlider.value);
  const current = voltage / resistance;
  const targetVx = 0.6 + current * 0.9;
  const topY = getPipeTopY(resistance);

  for (const e of electrons) {
    Body.setVelocity(e, { x: targetVx, y: e.velocity.y * 0.9 });
    if (e.position.x > PIPE_RIGHT - 6) {
      const pipeH = PIPE_BOTTOM_Y - topY;
      Body.setPosition(e, {
        x: PIPE_LEFT + 8,
        y: topY + 8 + Math.random() * Math.max(6, pipeH - 16),
      });
    }
    if (e.position.y < topY + 6) {
      Body.setPosition(e, { x: e.position.x, y: topY + 7 });
    } else if (e.position.y > PIPE_BOTTOM_Y - 6) {
      Body.setPosition(e, { x: e.position.x, y: PIPE_BOTTOM_Y - 7 });
    }
  }

  Engine.update(engine, 1000 / 60);
  drawScene(voltage, resistance, current);

  voltageSliderValue.textContent = String(voltage);
  resistanceSliderValue.textContent = String(resistance);
  readoutVoltage.textContent = `${formatNumber(voltage)} V`;
  readoutResistance.textContent = `${formatNumber(resistance)} Ω`;
  readoutCurrent.textContent = `${formatNumber(current, 2)} A`;

  rafId = requestAnimationFrame(step);
};

const getCanvasY = (event) => {
  const rect = canvas.getBoundingClientRect();
  return ((event.clientY - rect.top) / rect.height) * H;
};

const mount = () => {
  if (controller) return;
  controller = new globalThis.AbortController();
  const options = { signal: controller.signal };

  engine = Engine.create({ gravity: { x: 0, y: 0 } });
  const initialR = Number(resistanceSlider.value);
  rebuildPipeWalls(initialR);
  spawnElectrons(initialR);

  resistanceSlider.addEventListener(
    'input',
    () => {
      rebuildPipeWalls(Number(resistanceSlider.value));
    },
    options,
  );

  canvas.addEventListener(
    'pointerdown',
    (event) => {
      const rect = canvas.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * W;
      const y = getCanvasY(event);
      if (Math.abs(x - PISTON_X) < 60 && y >= 35 && y <= PIPE_BOTTOM_Y) {
        isDraggingPiston = true;
        canvas.setPointerCapture(event.pointerId);
      }
    },
    options,
  );

  canvas.addEventListener(
    'pointermove',
    (event) => {
      if (!isDraggingPiston) return;
      const y = getCanvasY(event);
      const minTop = PIPE_BOTTOM_Y - PIPE_MAX_H;
      const maxTop = PIPE_BOTTOM_Y - PIPE_MIN_H;
      const clampedTop = Math.max(minTop, Math.min(maxTop, y));
      const ratio = (clampedTop - minTop) / (maxTop - minTop);
      const newR = Math.round(1 + ratio * 9);
      resistanceSlider.value = String(newR);
      rebuildPipeWalls(newR);
    },
    options,
  );

  const stopDrag = () => {
    isDraggingPiston = false;
  };
  canvas.addEventListener('pointerup', stopDrag, options);
  canvas.addEventListener('pointercancel', stopDrag, options);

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
