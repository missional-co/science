import '../../scripts/main.js';
import { localizedPair } from '../../scripts/localization.js';

const resistance = document.getElementById('resistance');
const current = document.getElementById('current');
const resistanceValue = document.getElementById('resistance-value');
const currentValue = document.getElementById('current-value');
const result = document.getElementById('calculated-result');
const quiz = document.getElementById('lesson-quiz');
const feedback = document.getElementById('quiz-feedback');
const formatNumber = (value) =>
  new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 }).format(value);

const update = () => {
  resistanceValue.textContent = formatNumber(Number(resistance.value));
  currentValue.textContent = formatNumber(Number(current.value));
  const voltage = Number(resistance.value) * Number(current.value);
  result.textContent = `${formatNumber(voltage)} V`;
};

let controller;
const mount = () => {
  if (controller) return;
  controller = new globalThis.AbortController();
  const options = { signal: controller.signal };
  resistance.addEventListener('input', update, options);
  current.addEventListener('input', update, options);
  quiz.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      const answer = new globalThis.FormData(quiz).get('answer');
      if (!answer) {
        feedback.textContent = localizedPair(
          'Bitte wähle eine Antwort. / Please choose an answer.',
        );
      } else if (answer === 'c') {
        feedback.textContent = localizedPair(
          'Richtig: U = R · I = 3 Ω · 2 A = 6 V. / Correct: V = I · R = 2 A · 3 Ω = 6 V.',
        );
      } else {
        feedback.textContent = localizedPair('Versuche es noch einmal. / Try again.');
      }
    },
    options,
  );
  window.addEventListener(
    'pagehide',
    () => {
      controller.abort();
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
