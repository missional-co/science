import '../../scripts/main.js';
import { mountChoiceQuiz } from '../momentum/quiz.js';

const mass = document.getElementById('mass');
const velocity = document.getElementById('velocity');
const massValue = document.getElementById('mass-value');
const velocityValue = document.getElementById('velocity-value');
const result = document.getElementById('calculated-result');
const quiz = document.getElementById('lesson-quiz');
const formatNumber = (value) =>
  new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 }).format(value);

const update = () => {
  massValue.textContent = formatNumber(Number(mass.value));
  velocityValue.textContent = formatNumber(Number(velocity.value));
  const momentum = Number(mass.value) * Number(velocity.value);
  result.textContent = `${momentum > 0 ? '+' : ''}${formatNumber(momentum)} kg·m/s`;
};

let controller;
const mount = () => {
  if (controller) return;
  controller = new globalThis.AbortController();
  const options = { signal: controller.signal };
  mass.addEventListener('input', update, options);
  velocity.addEventListener('input', update, options);
  const disposeQuiz = mountChoiceQuiz({
    form: quiz,
    correctValue: 'b',
    messages: {
      correct: 'Richtig: 4 kg · 3 m/s = 12 kg·m/s. / Correct: 4 kg · 3 m/s = 12 kg·m/s.',
      incorrect: 'Noch einmal: p = m · v. / Try again: p = m · v.',
    },
  });
  window.addEventListener(
    'pagehide',
    () => {
      controller.abort();
      disposeQuiz();
      controller = undefined;
    },
    options,
  );
  update();
};

window.addEventListener('pageshow', (event) => {
  if (event.persisted) mount();
});
mount();
