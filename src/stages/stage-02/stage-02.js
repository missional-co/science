import '../../scripts/main.js';

const mass = document.getElementById('mass');
const distance = document.getElementById('distance');
const massValue = document.getElementById('mass-value');
const distanceValue = document.getElementById('distance-value');
const result = document.getElementById('calculated-result');
const quiz = document.getElementById('lesson-quiz');
const feedback = document.getElementById('quiz-feedback');
const formatNumber = (value) =>
  new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 }).format(value);

const update = () => {
  massValue.textContent = formatNumber(Number(mass.value));
  distanceValue.textContent = formatNumber(Number(distance.value));
  const earthMass = 5.972e24;
  const earthRadius = 6.371e6;
  const gravitationalConstant = 6.674e-11;
  const force =
    (gravitationalConstant * Number(mass.value) * earthMass) /
    (Number(distance.value) * earthRadius) ** 2;
  result.textContent = `${formatNumber(force)} N`;
};

let controller;
const mount = () => {
  if (controller) return;
  controller = new globalThis.AbortController();
  const options = { signal: controller.signal };
  mass.addEventListener('input', update, options);
  distance.addEventListener('input', update, options);
  quiz.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      const answer = new globalThis.FormData(quiz).get('answer');
      if (!answer) {
        feedback.textContent = 'Bitte wähle eine Antwort. / Please choose an answer.';
      } else if (answer === 'c') {
        feedback.textContent =
          'Richtig: Der Abstand steht im Quadrat im Nenner. / Correct: distance is squared in the denominator.';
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
