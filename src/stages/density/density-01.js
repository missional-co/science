import '../../scripts/main.js';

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
