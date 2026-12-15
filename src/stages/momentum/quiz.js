import { localizedPair } from '../../scripts/localization.js';

export const mountChoiceQuiz = ({ form, correctValue, messages }) => {
  const feedback = form.querySelector('[role="status"]');
  const controller = new globalThis.AbortController();
  const options = { signal: controller.signal };
  const update = (input) => {
    const correct = input.value === correctValue;
    feedback.textContent = localizedPair(correct ? messages.correct : messages.incorrect);
    feedback.dataset.result = correct ? 'correct' : 'incorrect';
  };
  for (const input of form.querySelectorAll('input[type="radio"]')) {
    input.addEventListener('change', () => update(input), options);
  }
  return () => controller.abort();
};
