import '../../scripts/main.js';
import { localizedPair } from '../../scripts/localization.js';

const canvas = document.getElementById('stove-canvas');
const ctx = canvas.getContext('2d');
const cookerDial = document.getElementById('cooker-dial');
const stoveReadout = document.getElementById('stove-readout');
const quiz = document.getElementById('lesson-quiz');
const feedback = document.getElementById('quiz-feedback');
const resistanceAnswer = document.getElementById('resistance-answer');
const checkResistanceAnswer = document.getElementById('check-resistance-answer');
const showResistanceHint = document.getElementById('show-resistance-hint');
const resistanceFeedback = document.getElementById('resistance-feedback');

const VOLTAGE = 230;
const MAX_POWER = (VOLTAGE * VOLTAGE) / 10;

const getLang = () =>
  document.documentElement.dataset.language ||
  (document.documentElement.lang === 'en' ? 'en' : 'de');

const formatNumber = (value, digits = 1) =>
  new Intl.NumberFormat(getLang() === 'en' ? 'en-US' : 'de-DE', {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  }).format(value);

const drawStove = () => {
  const activeSwitch = cookerDial.querySelector('.stove-switch[aria-pressed="true"]');
  const resistance = activeSwitch ? Number(activeSwitch.dataset.resistance) : null;
  const current = resistance === null ? 0 : VOLTAGE / resistance;
  const power = resistance === null ? 0 : current * current * resistance;
  const heatRatio = resistance === null ? 0 : Math.min(1, power / MAX_POWER);

  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(0, 0, w, h);

  // Stove burner plate on left-center
  const cx = 290;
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

  // Power meter on right
  const meterX = 560;
  const meterY = 36;
  const meterW = 34;
  const meterH = 180;
  ctx.fillStyle = '#1e293b';
  ctx.fillRect(meterX, meterY, meterW, meterH);
  ctx.strokeStyle = '#94a3b8';
  ctx.lineWidth = 2;
  ctx.strokeRect(meterX, meterY, meterW, meterH);

  const fillH = heatRatio * meterH;
  ctx.fillStyle = heatRatio > 0.6 ? '#ef4444' : '#f97316';
  ctx.fillRect(meterX + 2, meterY + meterH - fillH, meterW - 4, fillH);

  ctx.fillStyle = '#f8fafc';
  ctx.font = 'bold 13px sans-serif';
  ctx.textAlign = 'center';
  ctx.fillText('P (W)', meterX + meterW / 2, meterY - 10);
  ctx.fillText(`${formatNumber(power, 0)} W`, meterX + meterW / 2, meterY + meterH + 22);

  stoveReadout.textContent = `U: 230 V | R: ${
    resistance === null ? '—' : formatNumber(resistance, 0)
  } Ω | I: ${formatNumber(current, 2)} A | P: ${formatNumber(power, 0)} W`;
};

let controller;
const mount = () => {
  if (controller) return;
  controller = new globalThis.AbortController();
  const options = { signal: controller.signal };

  for (const stoveSwitch of cookerDial.querySelectorAll('.stove-switch')) {
    stoveSwitch.addEventListener(
      'click',
      () => {
        const activate = stoveSwitch.getAttribute('aria-pressed') !== 'true';
        for (const candidate of cookerDial.querySelectorAll('.stove-switch')) {
          candidate.setAttribute('aria-pressed', String(activate && candidate === stoveSwitch));
        }
        drawStove();
      },
      options,
    );
  }

  quiz.addEventListener(
    'submit',
    (event) => {
      event.preventDefault();
      const answer = new globalThis.FormData(quiz).get('answer');
      if (!answer) {
        feedback.textContent = localizedPair(
          'Bitte wähle eine Antwort. / Please choose an answer.',
        );
      } else if (answer === 'b') {
        feedback.textContent = localizedPair(
          'Richtig: P = I² · R = (2 A)² · 5 Ω = 20 W. / Correct: P = I² · R = (2 A)² · 5 Ω = 20 W.',
        );
      } else {
        feedback.textContent = localizedPair('Versuche es noch einmal. / Try again.');
      }
    },
    options,
  );

  checkResistanceAnswer.addEventListener(
    'click',
    () => {
      if (!resistanceAnswer.value.trim()) {
        resistanceFeedback.textContent =
          getLang() === 'en'
            ? 'Write a short answer first.'
            : 'Schreibe zuerst eine kurze Antwort.';
        return;
      }

      resistanceFeedback.textContent =
        getLang() === 'en'
          ? 'Thanks for your answer. Click “Show hint” when you’re ready.'
          : 'Danke für deine Antwort. Klicke auf „Hinweis anzeigen“, wenn du bereit bist.';
      showResistanceHint.hidden = false;
    },
    options,
  );

  showResistanceHint.addEventListener(
    'click',
    () => {
      resistanceFeedback.textContent =
        getLang() === 'en'
          ? 'Hint: At fixed voltage, use P = U² / R. What happens to power when R decreases? “Higher resistance means more heat” applies only when a different quantity is held constant—which one?'
          : 'Hinweis: Bei fester Spannung gilt P = U² / R. Was passiert mit der Leistung, wenn R kleiner wird? „Größerer Widerstand bedeutet mehr Wärme“ gilt nur, wenn eine andere Größe konstant bleibt – welche?';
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
