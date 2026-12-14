import '../../scripts/main.js';
import { mountChoiceQuiz } from '../momentum/quiz.js';

const addParticles = (container, count) => {
  for (let index = 0; index < count; index += 1) {
    const particle = document.createElement('span');
    particle.className = 'density-particle';
    particle.setAttribute('aria-hidden', 'true');
    container.append(particle);
  }
};

addParticles(document.querySelector('#iron-particles'), 70);
addParticles(document.querySelector('#sulfur-particles'), 20);

mountChoiceQuiz({
  form: document.querySelector('#density-quiz'),
  correctValue: 'iron',
  messages: {
    correct:
      'Richtig: Bei gleichem Volumen steckt in Eisen mehr Masse. Deshalb ist Eisen dichter. / Correct: the same volume contains more mass in iron, so iron is denser.',
    incorrect:
      'Noch einmal: Bei gleichem Volumen ist der Stoff dichter, in dem mehr Masse steckt. / Try again: with the same volume, the material with more mass is denser.',
  },
});
