import Matter from 'matter-js';
import '../../scripts/main.js';
import { localizedText } from '../../scripts/localization.js';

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
const ELECTRON_COUNT = 60;
const RETURN_COUNT = 22;

const BATTERY_X = 70;
const BATTERY_W = 86;
const BATTERY_TOP = 150;
const BATTERY_H = 220;

const BULB_X = 645;
const BULB_Y = 215;

const PIPE_LEFT = BATTERY_X + BATTERY_W;
const PIPE_RIGHT = BULB_X - 42;
const PIPE_BOTTOM_Y = 260;
const PIPE_MAX_H = 110;
const PIPE_MIN_H = 18;
const PISTON_X = (PIPE_LEFT + PIPE_RIGHT) / 2;
const PISTON_W = 90;
const RETURN_Y = 445;

const getLang = () =>
  document.documentElement.dataset.language ||
  (document.documentElement.lang === 'en' ? 'en' : 'de');

const formatNumber = (value, digits = 1) =>
  new Intl.NumberFormat(getLang() === 'en' ? 'en-US' : 'de-DE', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

let engine;
let rafId;
let controller;
let electrons = [];
let returnElectrons = [];
let topElectrons = [];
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

  returnElectrons = [];
  for (let i = 0; i < RETURN_COUNT; i += 1) {
    returnElectrons.push({
      x: BATTERY_X + BATTERY_W / 2 + (i / RETURN_COUNT) * (BULB_X - (BATTERY_X + BATTERY_W / 2)),
    });
  }

  topElectrons = [];
  for (let i = 0; i < 6; i += 1) {
    topElectrons.push({ t: i / 6 });
  }
};

const drawBattery = (voltage, lang) => {
  // Positive terminal cap & top connector into pipe
  const capX = BATTERY_X + BATTERY_W / 2;
  ctx.fillStyle = '#facc15';
  ctx.fillRect(BATTERY_X + 22, BATTERY_TOP - 16, BATTERY_W - 44, 16);
  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 14;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(capX, BATTERY_TOP - 16);
  ctx.lineTo(capX, BATTERY_TOP - 32);
  ctx.lineTo(PIPE_LEFT + 2, BATTERY_TOP - 32);
  ctx.lineTo(PIPE_LEFT + 2, PIPE_BOTTOM_Y - 30);
  ctx.stroke();

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Animated electrons along top connector
  ctx.fillStyle = '#38bdf8';
  const topY = BATTERY_TOP - 32;
  for (const te of topElectrons) {
    const x = capX + te.t * (PIPE_LEFT + 2 - capX);
    ctx.beginPath();
    ctx.arc(x, topY, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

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

  // Interactive + / - voltage buttons on battery
  const vSymbol = lang === 'en' ? 'V' : 'U';
  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 13px sans-serif';
  ctx.fillText(
    `${vSymbol} = ${formatNumber(voltage, 0)} V`,
    BATTERY_X + BATTERY_W / 2,
    BATTERY_TOP + BATTERY_H / 2 + 5,
  );

  // Small clickable + / - badges
  ctx.fillStyle = 'rgba(250, 204, 21, 0.85)';
  ctx.fillRect(BATTERY_X + BATTERY_W - 26, BATTERY_TOP + 54, 20, 20);
  ctx.fillRect(BATTERY_X + 6, BATTERY_TOP + 54, 20, 20);
  ctx.fillStyle = '#0f172a';
  ctx.font = 'bold 15px sans-serif';
  ctx.fillText('+', BATTERY_X + BATTERY_W - 16, BATTERY_TOP + 69);
  ctx.fillText('−', BATTERY_X + 16, BATTERY_TOP + 69);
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
  ctx.arc(BULB_X, BULB_Y, 44, 0, Math.PI * 2);
  ctx.fillStyle = `rgba(253, 224, 71, ${0.12 + 0.85 * brightness})`;
  ctx.fill();
  ctx.strokeStyle = '#fde047';
  ctx.lineWidth = 3;
  ctx.stroke();

  // Bulb base
  ctx.fillStyle = '#64748b';
  ctx.fillRect(BULB_X - 18, BULB_Y + 42, 36, 22);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.strokeRect(BULB_X - 18, BULB_Y + 42, 36, 22);
};

const drawReturnLoop = (lang) => {
  const batCenterX = BATTERY_X + BATTERY_W / 2;
  const batBottomY = BATTERY_TOP + BATTERY_H;
  const bulbBottomY = BULB_Y + 64;

  ctx.strokeStyle = '#475569';
  ctx.lineWidth = 14;
  ctx.lineJoin = 'round';
  ctx.beginPath();
  ctx.moveTo(BULB_X, bulbBottomY);
  ctx.lineTo(BULB_X, RETURN_Y);
  ctx.lineTo(batCenterX, RETURN_Y);
  ctx.lineTo(batCenterX, batBottomY);
  ctx.stroke();

  ctx.strokeStyle = '#38bdf8';
  ctx.lineWidth = 2;
  ctx.stroke();

  // Return electrons
  ctx.fillStyle = '#38bdf8';
  for (const re of returnElectrons) {
    ctx.beginPath();
    ctx.arc(re.x, RETURN_Y, 4.5, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.fillStyle = '#94a3b8';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(
    lang === 'en' ? 'Closed-loop return (−)' : 'Rückleitung (−)',
    (batCenterX + BULB_X) / 2,
    RETURN_Y + 24,
  );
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
  ctx.fillText(
    localizedText(
      `↕ Ziehen / Drücken: R = ${formatNumber(resistance, 0)} Ω`,
      `↕ Pull / Push: R = ${formatNumber(resistance, 0)} Ω`,
    ),
    PISTON_X,
    42,
  );
};

const drawScene = (voltage, resistance, current, lang) => {
  ctx.clearRect(0, 0, W, H);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, W, H);

  drawReturnLoop(lang);
  drawPipeAndPiston(resistance);
  drawBattery(voltage, lang);
  drawBulb(current);

  // Electrons in main pipe
  ctx.fillStyle = '#38bdf8';
  for (const e of electrons) {
    ctx.beginPath();
    ctx.arc(e.position.x, e.position.y, 5, 0, Math.PI * 2);
    ctx.fill();
  }

  // Show I flowing along the wire/pipe
  ctx.fillStyle = '#38bdf8';
  ctx.font = 'bold 14px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText(`I = ${formatNumber(current, 2)} A`, PISTON_X, PIPE_BOTTOM_Y + 24);
};

const step = () => {
  const lang = getLang();
  const voltage = Number(voltageSlider.value);
  const resistance = Number(resistanceSlider.value);
  const current = voltage / resistance;
  const targetVx = 0.6 + current * 0.9;
  const topY = getPipeTopY(resistance);
  const batCenterX = BATTERY_X + BATTERY_W / 2;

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

  for (const re of returnElectrons) {
    re.x -= targetVx * 0.75;
    if (re.x < batCenterX) {
      re.x = BULB_X;
    }
  }

  for (const te of topElectrons) {
    te.t = (te.t + targetVx * 0.008) % 1;
  }

  Engine.update(engine, 1000 / 60);
  drawScene(voltage, resistance, current, lang);

  const vSymbol = lang === 'en' ? 'V' : 'U';
  if (voltageSliderValue) voltageSliderValue.textContent = formatNumber(voltage, 0);
  if (resistanceSliderValue) resistanceSliderValue.textContent = formatNumber(resistance, 0);
  readoutVoltage.textContent = `${vSymbol}: ${formatNumber(voltage)} V`;
  readoutResistance.textContent = `R: ${formatNumber(resistance)} Ω`;
  readoutCurrent.textContent = `I: ${formatNumber(current, 2)} A`;

  rafId = globalThis.requestAnimationFrame(step);
};

const getCanvasPos = (event) => {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((event.clientX - rect.left) / rect.width) * W,
    y: ((event.clientY - rect.top) / rect.height) * H,
  };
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
      const { x, y } = getCanvasPos(event);

      // Battery + / - voltage buttons
      if (y >= BATTERY_TOP + 50 && y <= BATTERY_TOP + 78) {
        if (x >= BATTERY_X + BATTERY_W - 28 && x <= BATTERY_X + BATTERY_W - 4) {
          voltageSlider.value = String(Math.min(12, Number(voltageSlider.value) + 1));
          return;
        }
        if (x >= BATTERY_X + 4 && x <= BATTERY_X + 28) {
          voltageSlider.value = String(Math.max(1, Number(voltageSlider.value) - 1));
          return;
        }
      }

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
      const { y } = getCanvasPos(event);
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
      globalThis.cancelAnimationFrame(rafId);
      controller.abort();
      controller = undefined;
    },
    options,
  );

  rafId = globalThis.requestAnimationFrame(step);
};

window.addEventListener('pageshow', (event) => {
  if (event.persisted) mount();
});

mount();
