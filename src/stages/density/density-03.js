import '../../scripts/main.js';
import * as Matter from 'matter-js';
import { mountChoiceQuiz } from '../momentum/quiz.js';
import { localizedPair, localizedText } from '../../scripts/localization.js';

let waterDensity = 1;
const specimens = [
  {
    id: 'iron-bolt',
    label: 'Eisenbolzen / Iron bolt',
    icon: '🔩',
    material: 'iron',
    volume: 2,
    density: 7.87,
    kind: 'bolt',
    result: 'sink',
  },
  {
    id: 'sulfur',
    label: 'Schwefelstück / Sulfur chunk',
    icon: '🟡',
    material: 'sulfur',
    volume: 8,
    density: 2.08,
    kind: 'crystal',
    result: 'sink',
  },
  {
    id: 'aluminum-cube',
    label: 'Aluminiumwürfel / Aluminum cube',
    icon: '🧊',
    material: 'aluminum',
    volume: 5,
    density: 2.7,
    kind: 'cube',
    result: 'sink',
  },
  {
    id: 'aluminum-boat',
    label: 'Hohles Aluboot / Hollow aluminum boat',
    icon: '⛵',
    material: 'aluminum',
    volume: 25,
    density: 0.5,
    kind: 'boat',
    result: 'float',
  },
  {
    id: 'oak-log',
    label: 'Eichenholzblock / Oak log',
    icon: '🪵',
    material: 'oak',
    volume: 40,
    density: 0.75,
    kind: 'log',
    result: 'float',
  },
  {
    id: 'steel-marble',
    label: 'Stahlkugel / Steel marble',
    icon: '⚪',
    material: 'steel',
    volume: 1,
    density: 7.85,
    kind: 'marble',
    result: 'sink',
  },
  {
    id: 'cork',
    label: 'Korken / Cork stopper',
    icon: '🍾',
    material: 'cork',
    volume: 10,
    density: 0.24,
    kind: 'cork',
    result: 'float',
  },
  {
    id: 'ice',
    label: 'Eiswürfel / Ice cube',
    icon: '❄️',
    material: 'ice',
    volume: 15,
    density: 0.92,
    kind: 'ice',
    result: 'float',
  },
  {
    id: 'pumice',
    label: 'Bimsstein / Pumice stone',
    icon: '🪨',
    material: 'pumice',
    volume: 18,
    density: 0.65,
    kind: 'pumice',
    result: 'float',
    bubbles: true,
  },
  {
    id: 'orange',
    label: 'Orange mit Schale / Whole orange',
    icon: '🍊',
    material: 'orange',
    volume: 100,
    density: 0.84,
    kind: 'orange',
    result: 'float',
  },
  {
    id: 'peeled-orange',
    label: 'Geschälte Orange / Peeled orange',
    icon: '🟠',
    material: 'orange',
    volume: 80,
    density: 1.05,
    kind: 'peeled-orange',
    result: 'sink',
  },
];

const canvas = document.querySelector('#density-lab-canvas');
const context = canvas.getContext('2d');
const picker = document.querySelector('#density-specimens');
const feedback = document.querySelector('#density-feedback');
const previousSpecimen = document.querySelector('#density-specimen-prev');
const nextSpecimen = document.querySelector('#density-specimen-next');
const waterDensityInput = document.querySelector('#density-water-density');
const waterDensityValue = document.querySelector('#density-water-density-value');
const waterDensityReadout = document.querySelector('#density-water-density-readout');
const state = {
  selected: null,
  object: null,
  particles: [],
  ripples: [],
  animation: 0,
  lastTime: globalThis.performance.now(),
};
const tank = { x: 54, y: 35, width: 612, bottom: 390, waterBase: 250 };
const engine = Matter.Engine.create({ enableSleeping: false });
engine.gravity.y = 1;
const tankFloor = Matter.Bodies.rectangle(360, tank.bottom + 14, tank.width, 28, {
  isStatic: true,
  friction: 0.8,
});
const tankLeft = Matter.Bodies.rectangle(tank.x - 12, 210, 24, 360, { isStatic: true });
const tankRight = Matter.Bodies.rectangle(tank.x + tank.width + 12, 210, 24, 360, {
  isStatic: true,
});

const getResult = (item) => (item.density < waterDensity ? 'float' : 'sink');
const removeObjectBody = () => {
  if (state.object?.body) Matter.Composite.remove(engine.world, state.object.body);
};
const makeObject = (item) => ({
  x: tank.x + tank.width / 2,
  y: 90,
  size: Math.max(12, Math.min(42, Math.sqrt(item.volume) * 5)),
  vx: 0,
  vy: 0,
  rotation: 0,
  held: false,
  released: false,
  contactedWater: false,
  suspended: true,
  evaluated: false,
  item,
  body: Matter.Bodies.rectangle(
    tank.x + tank.width / 2,
    90,
    Math.max(12, Math.min(42, Math.sqrt(item.volume) * 5)),
    Math.max(12, Math.min(42, Math.sqrt(item.volume) * 5)),
    {
      density: Math.max(0.001, item.density * 0.001),
      restitution: item.kind === 'ice' ? 0 : 0.18,
      frictionAir: 0.018,
    },
  ),
});
const surfaceY = () =>
  tank.waterBase -
  (state.object?.contactedWater ? Math.min(state.object.item.volume * 0.35, 18) : 0);

const setFeedback = (message, result) => {
  feedback.textContent = message;
  feedback.classList.remove('density-feedback--countdown', 'density-feedback--flash');
  delete feedback.dataset.countdown;
  feedback.parentElement.classList.toggle(
    'density-lab__floating-controls--result',
    Boolean(result),
  );
  if (result) feedback.dataset.result = result;
  else delete feedback.dataset.result;
};
const updateInspector = () => {
  waterDensityValue.textContent = waterDensity.toFixed(2) + ' g/cm³';
  waterDensityReadout.textContent = waterDensity.toFixed(2) + ' g/cm³';
};
let countdownTimer;
const specimenButtons = [];

mountChoiceQuiz({
  form: document.querySelector('#density-quiz'),
  correctValue: 'sink',
  messages: {
    correct:
      'Richtig: Ein dichterer Gegenstand wiegt für sein Volumen mehr als die Flüssigkeit verdrängen kann, deshalb sinkt er. / Correct: a denser object has more mass for its volume than the liquid can support, so it sinks.',
    incorrect:
      'Noch einmal: Ist der Gegenstand dichter als die Flüssigkeit, sinkt er. / Try again: if the object is denser than the liquid, it sinks.',
  },
});

const startCountdown = (item) => {
  globalThis.clearTimeout(countdownTimer);
  feedback.parentElement.classList.remove('density-lab__floating-controls--result');
  let seconds = 3;
  const showCountdown = () => {
    feedback.textContent = `${localizedText('Sinkt oder schwimmt es?', 'Sink or float?')}\n${seconds}`;
    feedback.classList.remove('density-feedback--flash');
    feedback.classList.add('density-feedback--countdown');
    void feedback.offsetWidth;
    feedback.classList.add('density-feedback--flash');
  };
  showCountdown();
  const tick = () => {
    if (state.object?.item !== item) return;
    seconds -= 1;
    if (seconds > 0) {
      showCountdown();
      countdownTimer = globalThis.setTimeout(tick, 1000);
      return;
    }
    state.object.suspended = false;
    state.object.released = true;
    Matter.Body.setVelocity(state.object.body, { x: 0, y: 1.2 });
    const result = getResult(item);
    setFeedback(
      localizedPair(result === 'float' ? '🛟 Schwimmt! / Floats!' : '⚓ Sinkt! / Sinks!'),
      result === 'float' ? 'correct' : 'incorrect',
    );
  };
  countdownTimer = globalThis.setTimeout(tick, 1000);
};

const selectItem = (item, button) => {
  removeObjectBody();
  state.selected = item;
  state.object = makeObject(item);
  Matter.Composite.add(engine.world, state.object.body);
  for (const option of picker.querySelectorAll('button'))
    option.setAttribute('aria-pressed', String(option === button));
  startCountdown(item);
  updateInspector();
};

for (const item of specimens) {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'density-specimen density-specimen--' + item.material;
  button.setAttribute('role', 'listitem');
  button.setAttribute('aria-pressed', 'false');
  const name = document.createElement('strong');
  name.textContent = localizedPair(item.label);
  const icon = document.createElement('span');
  icon.setAttribute('aria-hidden', 'true');
  icon.textContent = item.icon;
  button.append(icon, name);
  specimenButtons.push(button);
  button.addEventListener('click', () => selectItem(item, button));
  picker.append(button);
}

waterDensityInput.addEventListener('input', () => {
  waterDensity = Number(waterDensityInput.value);
  waterDensityValue.textContent = waterDensity.toFixed(2) + ' g/cm³';
  waterDensityReadout.textContent = waterDensity.toFixed(2) + ' g/cm³';
  updateInspector();
});

for (const preset of document.querySelectorAll('[data-fluid-density]')) {
  preset.addEventListener('click', () => {
    waterDensityInput.value = preset.dataset.fluidDensity;
    waterDensityInput.dispatchEvent(new globalThis.Event('input'));
    for (const option of document.querySelectorAll('[data-fluid-density]'))
      option.setAttribute('aria-pressed', String(option === preset));
  });
}

const moveCarousel = (direction) => {
  const maximumScroll = picker.scrollWidth - picker.clientWidth;
  if (maximumScroll <= 0) return;
  const atStart = picker.scrollLeft <= 2;
  const atEnd = picker.scrollLeft >= maximumScroll - 2;
  if ((direction < 0 && atStart) || (direction > 0 && atEnd)) {
    picker.scrollTo({
      left: direction < 0 ? maximumScroll : 0,
      behavior: 'smooth',
    });
    return;
  }
  picker.scrollBy({ left: direction * 220, behavior: 'smooth' });
};
previousSpecimen.addEventListener('click', () => moveCarousel(-1));
nextSpecimen.addEventListener('click', () => moveCarousel(1));

const canvasPoint = (event) => {
  const bounds = canvas.getBoundingClientRect();
  return {
    x: (event.clientX - bounds.left) * (canvas.width / bounds.width),
    y: (event.clientY - bounds.top) * (canvas.height / bounds.height),
  };
};
canvas.addEventListener('pointerdown', (event) => {
  if (!state.object || !state.object.released) return;
  const point = canvasPoint(event);
  const half = state.object.size / 2;
  if (
    Math.abs(point.x - state.object.x) <= half + 12 &&
    Math.abs(point.y - state.object.y) <= half + 12
  ) {
    state.object.held = true;
    state.object.released = false;
    Matter.Body.setVelocity(state.object.body, { x: 0, y: 0 });
    canvas.setPointerCapture(event.pointerId);
  }
});
canvas.addEventListener('pointermove', (event) => {
  if (!state.object?.held) return;
  const point = canvasPoint(event);
  state.object.x = Math.max(tank.x + 18, Math.min(tank.x + tank.width - 18, point.x));
  state.object.y = Math.max(tank.y + 24, Math.min(tank.bottom - 20, point.y));
  Matter.Body.setPosition(state.object.body, { x: state.object.x, y: state.object.y });
  Matter.Body.setAngle(state.object.body, state.object.rotation);
});
canvas.addEventListener('pointerup', (event) => {
  if (!state.object?.held) return;
  state.object.held = false;
  state.object.released = true;
  Matter.Body.setVelocity(state.object.body, {
    x: 0,
    y: Math.max(1.2, Math.abs(state.object.y - 90) * 0.015),
  });
  canvas.releasePointerCapture(event.pointerId);
  setFeedback(localizedPair('Platsch! Beobachte die Bewegung. / Splash! Watch the motion.'));
});

const addSplash = (x, y, strength) => {
  for (let index = 0; index < Math.round(8 + strength * 8); index += 1)
    state.particles.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 3,
      vy: -Math.random() * (2 + strength * 3),
      life: 1,
      size: 1 + Math.random() * 3,
      kind: 'splash',
    });
  state.ripples.push({ x, y, radius: 5, life: 1 });
};
const addBubble = (x, y, sad = false) =>
  state.particles.push({
    x,
    y,
    vx: (Math.random() - 0.5) * 0.3,
    vy: -0.5 - Math.random() * 0.7,
    life: 1,
    size: 1 + Math.random() * 3,
    kind: 'bubble',
    sad,
  });

const applyBuoyancy = () => {
  const object = state.object;
  if (!object || object.held || !object.released) return;
  const item = object.item;
  const body = object.body;
  const surface = surfaceY();
  if (!object.contactedWater && body.position.y + object.size / 2 >= surface) {
    object.contactedWater = true;
    addSplash(body.position.x, surface, Math.min(2, Math.abs(body.velocity.y)));
  }
  if (!object.contactedWater) return;
  if (getResult(item) === 'float') {
    const targetY = surface - object.size * (0.25 + item.density * 0.25);
    const correction = Math.max(-0.18, Math.min(0.18, (targetY - body.position.y) * 0.025));
    Matter.Body.setVelocity(body, { x: body.velocity.x * 0.82, y: correction });
    body.frictionAir = 0.3;
    if (item.bubbles && Math.random() < 0.18)
      addBubble(body.position.x, body.position.y + object.size / 2);
  } else if (Math.random() < 0.1) {
    addBubble(body.position.x, body.position.y - object.size / 2, true);
  }
};

let mounted = false;
const mount = () => {
  if (mounted) return;
  Matter.Composite.add(engine.world, [tankFloor, tankLeft, tankRight]);
  if (state.object?.body) Matter.Composite.add(engine.world, state.object.body);
  Matter.Events.on(engine, 'beforeUpdate', applyBuoyancy);
  mounted = true;
};

const updatePhysics = (delta) => {
  if (state.object && !state.object.held && state.object.released)
    Matter.Engine.update(engine, delta * 16.67);
  if (state.object?.body) {
    state.object.x = state.object.body.position.x;
    state.object.y = state.object.body.position.y;
    state.object.rotation = state.object.body.angle;
  }
  updateInspector();
};

const drawGlass = () => {
  const gradient = context.createLinearGradient(tank.x, tank.y, tank.x + tank.width, tank.y);
  gradient.addColorStop(0, 'rgba(255,255,255,.25)');
  gradient.addColorStop(0.5, 'rgba(198,235,238,.1)');
  gradient.addColorStop(1, 'rgba(255,255,255,.22)');
  context.fillStyle = 'rgba(231,247,247,.25)';
  context.fillRect(tank.x, tank.y, tank.width, tank.height);
  context.strokeStyle = 'rgba(255,255,255,.8)';
  context.lineWidth = 3;
  context.strokeRect(tank.x, tank.y, tank.width, tank.height);
  context.fillStyle = gradient;
  context.fillRect(tank.x, tank.y, tank.width, tank.height);
  context.fillStyle = 'rgba(255,255,255,.8)';
  context.font = '12px system-ui';
  for (let value = 100; value <= 300; value += 100) {
    const y = tank.bottom - value * 0.72;
    context.fillRect(tank.x + tank.width - 44, y, 26, 1);
    context.fillText(value + ' mL', tank.x + tank.width - 40, y - 5);
  }
};

const drawWater = () => {
  const surface = surfaceY();
  const palette =
    waterDensity > 5
      ? ['rgba(226,238,240,.86)', 'rgba(86,105,112,.92)', 'rgba(28,42,48,.96)']
      : waterDensity < 0.9
        ? ['rgba(244,210,126,.78)', 'rgba(190,131,45,.88)', 'rgba(113,70,25,.94)']
        : waterDensity < 1.15
          ? ['rgba(89,190,207,.72)', 'rgba(38,142,171,.84)', 'rgba(18,96,135,.9)']
          : ['rgba(230,185,92,.76)', 'rgba(185,112,39,.88)', 'rgba(105,55,22,.95)'];
  const gradient = context.createLinearGradient(0, surface, 0, tank.bottom);
  gradient.addColorStop(0, palette[0]);
  gradient.addColorStop(0.45, palette[1]);
  gradient.addColorStop(1, palette[2]);
  context.fillStyle = gradient;
  context.beginPath();
  context.moveTo(tank.x, surface);
  for (let x = tank.x; x <= tank.x + tank.width; x += 8)
    context.lineTo(x, surface + Math.sin(x * 0.035 + globalThis.performance.now() * 0.002) * 2);
  context.lineTo(tank.x + tank.width, tank.bottom);
  context.lineTo(tank.x, tank.bottom);
  context.closePath();
  context.fill();
  context.strokeStyle = 'rgba(255,255,255,.8)';
  context.lineWidth = 2;
  context.stroke();
  context.strokeStyle = waterDensity > 5 ? 'rgba(255,255,255,.9)' : 'rgba(215,255,255,.7)';
  context.lineWidth = 1;
  context.beginPath();
  context.moveTo(tank.x + 12, surface + 5);
  context.quadraticCurveTo(
    tank.x + tank.width / 2,
    surface - 2,
    tank.x + tank.width - 12,
    surface + 5,
  );
  context.stroke();
};

const drawObject = (object) => {
  const item = object.item;
  const size = object.size;
  context.save();
  context.translate(object.x, object.y);
  context.rotate(object.rotation);
  context.shadowColor = 'rgba(0,0,0,.35)';
  context.shadowBlur = 8;
  context.shadowOffsetY = 4;
  const gradient = context.createLinearGradient(-size, -size, size, size);
  if (item.kind === 'bolt') {
    gradient.addColorStop(0, '#f4f7f8');
    gradient.addColorStop(0.35, '#7b8b91');
    gradient.addColorStop(1, '#27343a');
    context.fillStyle = gradient;
    context.fillRect(-size * 0.55, -size * 0.3, size * 1.1, size * 0.6);
    context.fillStyle = '#b7c3c6';
    context.fillRect(-size * 0.7, -size * 0.5, size * 0.35, size);
    context.strokeStyle = '#27343a';
    context.lineWidth = 2;
    for (let x = -size * 0.35; x < size * 0.55; x += size * 0.25) {
      context.beginPath();
      context.moveTo(x, -size * 0.3);
      context.lineTo(x + size * 0.15, size * 0.3);
      context.stroke();
    }
  } else if (item.kind === 'crystal') {
    context.fillStyle = '#e0b900';
    context.beginPath();
    context.moveTo(-size, size * 0.4);
    context.lineTo(-size * 0.55, -size * 0.8);
    context.lineTo(0, -size);
    context.lineTo(size * 0.8, -size * 0.2);
    context.lineTo(size * 0.45, size * 0.8);
    context.closePath();
    context.fill();
    context.fillStyle = 'rgba(255,245,125,.65)';
    context.beginPath();
    context.moveTo(-size * 0.4, -size * 0.65);
    context.lineTo(0, -size * 0.85);
    context.lineTo(-size * 0.1, size * 0.4);
    context.closePath();
    context.fill();
  } else if (item.kind === 'cube') {
    gradient.addColorStop(0, '#f8ffff');
    gradient.addColorStop(0.35, '#c2d0d5');
    gradient.addColorStop(1, '#6d7f87');
    context.fillStyle = gradient;
    context.fillRect(-size * 0.75, -size * 0.75, size * 1.5, size * 1.5);
    context.strokeStyle = '#56676e';
    context.strokeRect(-size * 0.75, -size * 0.75, size * 1.5, size * 1.5);
  } else if (item.kind === 'boat') {
    context.fillStyle = '#dce7ea';
    context.beginPath();
    context.moveTo(-size, -size * 0.35);
    context.lineTo(size, -size * 0.35);
    context.lineTo(size * 0.65, size * 0.65);
    context.lineTo(-size * 0.65, size * 0.65);
    context.closePath();
    context.fill();
    context.strokeStyle = '#6e858b';
    context.stroke();
    context.fillStyle = '#a4b8bd';
    context.fillRect(-size * 0.12, -size, size * 0.24, size * 0.65);
  } else if (item.kind === 'log') {
    gradient.addColorStop(0, '#d7a56c');
    gradient.addColorStop(0.5, '#9b6334');
    gradient.addColorStop(1, '#633b24');
    context.fillStyle = gradient;
    context.fillRect(-size, -size * 0.45, size * 2, size * 0.9);
    context.fillStyle = '#e2b77f';
    context.beginPath();
    context.ellipse(-size, 0, size * 0.3, size * 0.45, 0, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#8c542d';
    context.stroke();
  } else if (item.kind === 'marble') {
    gradient.addColorStop(0, '#ffffff');
    gradient.addColorStop(0.25, '#aebbc1');
    gradient.addColorStop(1, '#27333a');
    context.fillStyle = gradient;
    context.beginPath();
    context.arc(0, 0, size * 0.62, 0, Math.PI * 2);
    context.fill();
  } else if (item.kind === 'cork') {
    context.fillStyle = '#c99a58';
    context.fillRect(-size * 0.55, -size * 0.8, size * 1.1, size * 1.6);
    context.fillStyle = 'rgba(95,55,26,.35)';
    for (let x = -size * 0.35; x < size * 0.4; x += 5)
      context.fillRect(x, -size * 0.65, 2, size * 1.3);
  } else if (item.kind === 'ice') {
    context.globalAlpha = 0.78;
    context.fillStyle = '#c9f4ff';
    context.fillRect(-size * 0.75, -size * 0.75, size * 1.5, size * 1.5);
    context.strokeStyle = '#ffffff';
    context.strokeRect(-size * 0.75, -size * 0.75, size * 1.5, size * 1.5);
    context.globalAlpha = 1;
  } else if (item.kind === 'pumice') {
    context.fillStyle = '#8f9994';
    context.beginPath();
    context.arc(0, 0, size * 0.8, 0, Math.PI * 2);
    context.fill();
    context.fillStyle = '#576864';
    for (let index = 0; index < 9; index += 1) {
      context.beginPath();
      context.arc(
        ((((index * 19) % 30) - 15) / 15) * size * 0.5,
        ((((index * 23) % 30) - 15) / 15) * size * 0.5,
        2,
        0,
        Math.PI * 2,
      );
      context.fill();
    }
  } else if (item.kind === 'orange' || item.kind === 'peeled-orange') {
    context.fillStyle = item.kind === 'orange' ? '#f28c28' : '#f7b348';
    context.beginPath();
    context.arc(0, 0, size * 0.8, 0, Math.PI * 2);
    context.fill();
    context.strokeStyle = '#c65c18';
    context.stroke();
    if (item.kind === 'orange') {
      context.strokeStyle = 'rgba(255,210,90,.7)';
      context.beginPath();
      context.arc(0, 0, size * 0.55, 0, Math.PI * 2);
      context.stroke();
    }
  } else {
    gradient.addColorStop(0, '#e58f7c');
    gradient.addColorStop(1, '#8e3f34');
    context.fillStyle = gradient;
    context.fillRect(-size * 0.7, -size * 0.7, size * 1.4, size * 1.4);
  }
  context.font = '700 11px system-ui, sans-serif';
  context.textAlign = 'center';
  context.textBaseline = 'middle';
  const densityLabel = 'ρ = ' + item.density.toFixed(2) + ' g/cm³';
  const densityLabelWidth = context.measureText(densityLabel).width + 12;
  context.fillStyle = 'rgba(23, 33, 43, 0.88)';
  context.fillRect(-densityLabelWidth / 2, -size - 25, densityLabelWidth, 18);
  context.fillStyle = '#ffffff';
  context.fillText(densityLabel, 0, -size - 16);
  context.restore();
};

const drawParticles = (delta) => {
  context.save();
  for (const particle of state.particles) {
    particle.x += particle.vx * delta;
    particle.y += particle.vy * delta;
    particle.vy += particle.kind === 'splash' ? 0.1 * delta : 0;
    particle.life -= 0.018 * delta;
    context.globalAlpha = Math.max(0, particle.life);
    context.fillStyle = particle.kind === 'bubble' ? 'rgba(235,255,255,.7)' : '#d9fbff';
    if (particle.sad) {
      context.font = '12px system-ui';
      context.fillText('😢', particle.x - 6, particle.y + 4);
    } else {
      context.beginPath();
      context.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      context.fill();
    }
  }
  context.restore();
  state.particles = state.particles.filter((particle) => particle.life > 0);
  for (const ripple of state.ripples) {
    ripple.radius += 1.2 * delta;
    ripple.life -= 0.025 * delta;
    context.strokeStyle = 'rgba(230,255,255,' + ripple.life + ')';
    context.lineWidth = 2;
    context.beginPath();
    context.ellipse(ripple.x, ripple.y, ripple.radius * 2, ripple.radius * 0.35, 0, 0, Math.PI * 2);
    context.stroke();
  }
  state.ripples = state.ripples.filter((ripple) => ripple.life > 0);
};

const draw = () => {
  context.clearRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#d9c6a5';
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.fillStyle = '#b38b61';
  context.fillRect(0, tank.bottom, canvas.width, canvas.height - tank.bottom);
  context.fillStyle = 'rgba(255,255,255,.28)';
  context.fillRect(0, 0, canvas.width, 22);
  drawGlass();
  drawWater();
  if (state.object) drawObject(state.object);
  drawParticles(1);
};
const animate = (time) => {
  const delta = Math.min(2, (time - state.lastTime) / 16.67);
  state.lastTime = time;
  updatePhysics(delta);
  draw();
  state.animation = globalThis.requestAnimationFrame(animate);
};
const dispose = () => {
  globalThis.cancelAnimationFrame(state.animation);
  Matter.Events.off(engine, 'beforeUpdate', applyBuoyancy);
  Matter.Composite.clear(engine.world, true);
  Matter.Engine.clear(engine);
  mounted = false;
};
window.addEventListener('pagehide', dispose);
window.addEventListener('pageshow', (event) => {
  if (event.persisted) {
    mount();
    state.lastTime = globalThis.performance.now();
    state.animation = globalThis.requestAnimationFrame(animate);
  }
});
mount();
draw();
state.animation = globalThis.requestAnimationFrame(animate);
