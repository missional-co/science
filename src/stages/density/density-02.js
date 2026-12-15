import '../../scripts/main.js';
import { mountChoiceQuiz } from '../momentum/quiz.js';
import { localizedPair, localizedText } from '../../scripts/localization.js';

const CAPACITIES = { iron: 8, sulfur: 20 };
const BALANCE_TOLERANCE = 0.1;
const MATERIALS = {
  iron: { label: 'Eisen / Iron', density: 7.87, colorClass: 'density-piece--iron' },
  sulfur: { label: 'Schwefel / Sulfur', density: 2.078, colorClass: 'density-piece--sulfur' },
};

const balance = document.querySelector('#density-balance');
const status = document.querySelector('#density-status');
const resetBtn = document.querySelector('#density-reset');
const pointerAngle = (massDifference, maxMass) =>
  Math.max(-18, Math.min(18, (massDifference / maxMass) * 30));
const targets = {
  iron: document.querySelector('#iron-target'),
  sulfur: document.querySelector('#sulfur-target'),
};
const counts = { iron: 0, sulfur: 0 };

const updateBalance = () => {
  const ironMass = counts.iron * MATERIALS.iron.density;
  const sulfurMass = counts.sulfur * MATERIALS.sulfur.density;
  const massDifference = sulfurMass - ironMass;
  const maxMass = Math.max(
    CAPACITIES.iron * MATERIALS.iron.density,
    CAPACITIES.sulfur * MATERIALS.sulfur.density,
  );
  const tilt = Math.max(-14, Math.min(14, (massDifference / maxMass) * 14));
  const referenceMass = Math.max(ironMass, sulfurMass, 1);
  const isBalanced =
    ironMass > 0 && sulfurMass > 0 && Math.abs(massDifference) / referenceMass <= BALANCE_TOLERANCE;

  balance.style.setProperty('--density-balance-tilt', `${tilt.toFixed(2)}deg`);
  balance.style.setProperty(
    '--density-pointer-angle',
    `${pointerAngle(massDifference, maxMass).toFixed(2)}deg`,
  );
  balance.classList.toggle('density-balance--balanced', isBalanced);

  for (const [key, material] of Object.entries(MATERIALS)) {
    const target = targets[key];
    const mass = (counts[key] * material.density).toFixed(2);
    target.querySelector('.density-target__count').textContent = localizedPair(
      `${counts[key]} / ${CAPACITIES[key]} Einheiten / units (${mass} g)`,
    );
  }

  if (counts.iron === CAPACITIES.iron && counts.sulfur === CAPACITIES.sulfur) {
    status.textContent = localizedPair(
      'Gleiches Volumen (8 cm³), aber Eisen hat deutlich mehr Masse (62,96 g vs. 16,62 g). / Same volume, but iron has much more mass.',
    );
  } else if (counts.iron === 0 && counts.sulfur === 0) {
    status.textContent = localizedPair(
      'Ziehe oder klicke die Kästchen in den passenden Behälter. / Drag or click the boxes into the matching container.',
    );
  } else if (isBalanced) {
    status.textContent = localizedPair(
      'Innerhalb der 10%-Toleranz: 19 Schwefelblöcke entsprechen ungefähr 5 Eisenblöcken. / Within the 10% tolerance: 19 sulfur blocks are approximately equal to 5 iron blocks.',
    );
  } else {
    const heavier = ironMass > sulfurMass ? ['Eisen', 'Iron'] : ['Schwefel', 'Sulfur'];
    status.textContent = localizedText(
      `${heavier[0]} ist aktuell schwerer. Fülle beide Behälter auf 8/8 auf.`,
      `${heavier[1]} is currently heavier. Fill both to 8/8.`,
    );
  }
};

const syncSourcePieces = (material) => {
  const pieces = document.querySelectorAll(`#${material}-pieces .density-piece`);
  pieces.forEach((piece, index) => {
    const isUsed = index < counts[material];
    piece.disabled = isUsed;
    piece.draggable = !isUsed;
    piece.classList.toggle('is-used', isUsed);
  });
};

const removeUnit = (material) => {
  if (counts[material] <= 0) return;
  const grid = targets[material].querySelector('.density-target__grid');
  grid.lastElementChild?.remove();
  counts[material] -= 1;
  syncSourcePieces(material);
  updateBalance();
};

const addUnit = (material) => {
  if (counts[material] >= CAPACITIES[material]) return;
  const grid = targets[material].querySelector('.density-target__grid');
  const unit = document.createElement('span');
  unit.className = `density-target__unit ${MATERIALS[material].colorClass}`;
  unit.title = localizedPair('Klicken zum Entfernen / Click to remove');
  unit.addEventListener('click', () => removeUnit(material));
  grid.append(unit);
  counts[material] += 1;
  syncSourcePieces(material);
  updateBalance();
};

const resetAll = () => {
  for (const material of Object.keys(MATERIALS)) {
    counts[material] = 0;
    targets[material].querySelector('.density-target__grid').replaceChildren();
    syncSourcePieces(material);
  }
  updateBalance();
};

const createPiece = (material, index) => {
  const piece = document.createElement('button');
  piece.type = 'button';
  piece.className = `density-piece ${MATERIALS[material].colorClass}`;
  piece.draggable = true;
  piece.dataset.material = material;
  const [germanLabel, englishLabel] = MATERIALS[material].label.split(' / ');
  piece.setAttribute(
    'aria-label',
    localizedText(
      `${germanLabel} Einheit ${index + 1} hinzufügen`,
      `${englishLabel} unit ${index + 1} add`,
    ),
  );
  piece.addEventListener('click', () => addUnit(material));
  piece.addEventListener('dragstart', (event) => {
    event.dataTransfer?.setData('application/x-density-material', material);
    event.dataTransfer?.setData('text/plain', material);
  });
  return piece;
};

for (const material of Object.keys(MATERIALS)) {
  const list = document.querySelector(`#${material}-pieces`);
  list.replaceChildren();
  for (let index = 0; index < CAPACITIES[material]; index += 1)
    list.append(createPiece(material, index));

  document
    .querySelector(`.density-add[data-material="${material}"]`)
    ?.addEventListener('click', () => addUnit(material));

  const target = targets[material];
  target.addEventListener('dragover', (event) => {
    event.preventDefault();
    target.classList.add('is-dragover');
  });
  target.addEventListener('dragleave', () => target.classList.remove('is-dragover'));
  target.addEventListener('drop', (event) => {
    event.preventDefault();
    target.classList.remove('is-dragover');
    const dropped =
      event.dataTransfer?.getData('application/x-density-material') ||
      event.dataTransfer?.getData('text/plain');
    if (dropped === material) addUnit(material);
  });
}

resetBtn?.addEventListener('click', resetAll);
updateBalance();

mountChoiceQuiz({
  form: document.querySelector('#density-quiz'),
  correctValue: 'iron',
  messages: {
    correct:
      'Richtig: Gleich große Eisenblöcke enthalten mehr Masse und sind deshalb schwerer. / Correct: equal-sized iron blocks contain more mass, so they are heavier.',
    incorrect:
      'Noch einmal: Bei gleicher Größe ist der dichtere Block schwerer. / Try again: at the same size, the denser block is heavier.',
  },
});
