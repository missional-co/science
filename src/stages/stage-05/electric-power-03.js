import '../../scripts/main.js';

const canvas = document.getElementById('stove-canvas');
const ctx = canvas.getContext('2d');
const wireSelect = document.getElementById('wire-select');
const stoveReadout = document.getElementById('stove-readout');
const quiz = document.getElementById('lesson-quiz');
const feedback = document.getElementById('quiz-feedback');

const VOLTAGE = 12;

const getLang = () =>
  document.documentElement.dataset.language ||
  (document.documentElement.lang === 'en' ? 'en' : 'de');

const formatNumber = (value, digits = 1) =>
  new Intl.NumberFormat(getLang() === 'en' ? 'en-US' : 'de-DE', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

const drawStove = () => {
  const resistance = Number(wireSelect.value);
  const current = VOLTAGE / resistance;
  const power = current * current * resistance;
  const heatRatio = Math.min(1, power / 144);

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);

  // Stove burner plate
  const cx = w / 2;
  const cy = h / 2;
  const glow = ctx.createRadialGradient(cx, cy, 12, cx, cy, 120);
  glow.addColorStop(0, `rgba(251, 146, 60, ${0.2 + heatRatio * 0.75})`);
  glow.addColorStop(1, 'rgba(251, 146, 60, 0)');
  ctx.fillStyle = glow;
  ctx.beginPath();
  ctx.arc(cx, cy, 120, 0, Math.PI * 2);
  ctx.fill();

  // Spiral heating coil
  ctx.strokeStyle = `rgb(${120 + Math.round(heatRatio * 135)}, ${
    45 + Math.round(heatRatio * 110)
  }, ${30 + Math.round(heatRatio * 20)})`;
  ctx.lineWidth = 8;
  ctx.beginPath();
  for (let a = 0; a < Math.PI * 8; a += 0.1) {
    const r = 10 + a * 3.2;
    const x = cx + Math.cos(a) * r;
    const y = cy + Math.sin(a) * r;
    if (a === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();

  stoveReadout.textContent = `R: ${formatNumber(resistance, 0)} Ω | I: ${formatNumber(
    current,
    2,
  )} A | P: ${formatNumber(power, 1)} W`;
};

let controller;
const mount = () => {
  if (controller) return;
  controller = new globalThis.AbortController();
  const options = { signal: controller.signal };

  wireSelect.addEventListener('change', drawStove, options);

  quiz.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      const answer = new globalThis.FormData(quiz).get('answer');
      if (!answer) {
        feedback.textContent = 'Bitte wähle eine Antwort. / Please choose an answer.';
      } else if (answer === 'b') {
        feedback.textContent =
          'Richtig: P = I² · R = (2 A)² · 5 Ω = 20 W. / Correct: P = I² · R = (2 A)² · 5 Ω = 20 W.';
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

  drawStove();
};

window.addEventListener('pageshow', (event) => {
  if (event.persisted) mount();
});

mount();
