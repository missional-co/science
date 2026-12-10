import '../../scripts/main.js';

const mass = document.getElementById('mass');
const velocity = document.getElementById('velocity');
const massValue = document.getElementById('mass-value');
const velocityValue = document.getElementById('velocity-value');
const result = document.getElementById('calculated-result');
const quiz = document.getElementById('lesson-quiz');
const feedback = document.getElementById('quiz-feedback');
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
  quiz.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      const answer = new globalThis.FormData(quiz).get('answer');
      if (!answer) {
        feedback.textContent = 'Bitte wähle eine Antwort. / Please choose an answer.';
      } else if (answer === 'a') {
        feedback.textContent =
          'Richtig: 4 kg · (−2 m/s) = −8 kg·m/s. / Correct: 4 kg · (−2 m/s) = −8 kg·m/s.';
      } else {
        feedback.textContent = 'Versuche es noch einmal. / Try again.';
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
