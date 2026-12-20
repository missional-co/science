import {
  coolSurface,
  createInitialState,
  moveTopSurface,
  setSurface,
  SURFACE_FRICTION,
  SURFACE_POSITION,
} from './friction-01-model.js';

const parseRgb = (value) => {
  const rgb = value.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
  if (rgb) return rgb.slice(1).map(Number);
  const hex = value.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    return [0, 2, 4].map((offset) => Number.parseInt(hex[1].slice(offset, offset + 2), 16));
  }
  throw new Error(`Expected an RGB or six-digit hex color token, received "${value}".`);
};

const interpolateColor = (colors, temperature) => {
  const progress = temperature / 100;
  const from = progress < 0.5 ? colors.cool : colors.warm;
  const to = progress < 0.5 ? colors.warm : colors.hot;
  const amount = progress < 0.5 ? progress * 2 : (progress - 0.5) * 2;
  const channels = from.map((channel, index) =>
    Math.round(channel + (to[index] - channel) * amount),
  );
  return `rgb(${channels.join(', ')})`;
};

const getSvgX = (svg, event) => {
  const point = svg.createSVGPoint();
  point.x = event.clientX;
  point.y = event.clientY;
  return point.matrixTransform(svg.getScreenCTM().inverse()).x;
};

const mount = () => {
  const svg = document.getElementById('friction-stage');
  const upperSurface = document.getElementById('upper-surface');
  const seam = document.getElementById('contact-seam');
  const seamGlow = document.getElementById('contact-seam-glow');
  const arrows = document.getElementById('force-arrows');
  const motionArrow = document.getElementById('motion-arrow');
  const frictionArrow = document.getElementById('friction-arrow');
  const motionLabel = document.getElementById('motion-label');
  const frictionLabel = document.getElementById('friction-label');
  const heatMeter = document.getElementById('friction-heat');
  const resetButton = document.getElementById('friction-reset');
  const surfaceInputs = document.querySelectorAll('input[name="surface"]');
  const controller = new window.AbortController();
  const { signal } = controller;
  const heatColors = {
    cool: parseRgb(window.getComputedStyle(svg).getPropertyValue('--color-heat-cool')),
    warm: parseRgb(window.getComputedStyle(svg).getPropertyValue('--color-heat-warm')),
    hot: parseRgb(window.getComputedStyle(svg).getPropertyValue('--color-heat-hot')),
  };
  let state = createInitialState();
  let drag;
  let direction = 0;
  let coolingTimer;

  const stopCooling = () => {
    if (coolingTimer !== undefined) {
      window.clearInterval(coolingTimer);
      coolingTimer = undefined;
    }
  };

  const hideArrows = () => {
    direction = 0;
    arrows.classList.remove('is-moving');
  };

  const updateArrows = () => {
    const center = state.position + 120;
    const frictionLength = 35 + SURFACE_FRICTION[state.surface] * 55;
    const setArrow = (line, start, end) => {
      line.setAttribute('x1', String(start));
      line.setAttribute('x2', String(end));
    };
    const motionEnd = center + direction * 72;
    const frictionEnd = center - direction * frictionLength;

    setArrow(motionArrow, center, motionEnd);
    setArrow(frictionArrow, center, frictionEnd);
    motionLabel.setAttribute('x', String(center + direction * 40));
    frictionLabel.setAttribute('x', String(center - (direction * frictionLength) / 2));
  };

  const render = () => {
    upperSurface.setAttribute('transform', `translate(${state.position} 0)`);
    upperSurface.setAttribute('aria-valuenow', String(state.position));
    const heatColor = interpolateColor(heatColors, state.temperature);
    seam.setAttribute('x', String(state.position));
    seamGlow.setAttribute('x', String(state.position));
    seam.style.fill = heatColor;
    seam.style.opacity = String(0.45 + state.temperature / 200);
    seamGlow.style.fill = heatColor;
    seamGlow.style.opacity = String(0.35 + state.temperature / 100);
    heatMeter.value = state.temperature;
    heatMeter.style.setProperty('--friction-heat-color', heatColor);
    if (direction !== 0) updateArrows();
  };

  const startCooling = () => {
    if (state.temperature <= 0 || coolingTimer !== undefined) return;
    coolingTimer = window.setInterval(() => {
      state = coolSurface(state, 100);
      render();
      if (state.temperature <= 0) stopCooling();
    }, 100);
  };

  const moveBy = (distance) => {
    stopCooling();
    const previousPosition = state.position;
    state = moveTopSurface(state, distance);
    const actualDistance = state.position - previousPosition;
    if (actualDistance === 0) {
      hideArrows();
      render();
      return;
    }
    direction = Math.sign(actualDistance);
    arrows.classList.add('is-moving');
    render();
  };

  const stopMovement = () => {
    drag = undefined;
    hideArrows();
    startCooling();
  };

  const reset = () => {
    stopCooling();
    state = createInitialState();
    for (const input of surfaceInputs) input.checked = input.value === state.surface;
    hideArrows();
    render();
  };

  upperSurface.addEventListener(
    'pointerdown',
    (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      event.preventDefault();
      upperSurface.focus();
      upperSurface.setPointerCapture(event.pointerId);
      drag = {
        pointerId: event.pointerId,
        pointerX: getSvgX(svg, event),
        position: state.position,
      };
      stopCooling();
    },
    { signal },
  );
  upperSurface.addEventListener(
    'pointermove',
    (event) => {
      if (!drag || event.pointerId !== drag.pointerId) return;
      moveBy(drag.position + getSvgX(svg, event) - drag.pointerX - state.position);
    },
    { signal },
  );
  upperSurface.addEventListener('pointerup', stopMovement, { signal });
  upperSurface.addEventListener('pointercancel', stopMovement, { signal });
  upperSurface.addEventListener(
    'keydown',
    (event) => {
      let destination;
      if (event.key === 'ArrowLeft') destination = state.position - 12;
      else if (event.key === 'ArrowRight') destination = state.position + 12;
      else if (event.key === 'Home') destination = SURFACE_POSITION.min;
      else if (event.key === 'End') destination = SURFACE_POSITION.max;
      else return;
      event.preventDefault();
      moveBy(destination - state.position);
    },
    { signal },
  );
  upperSurface.addEventListener(
    'keyup',
    (event) => {
      if (['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) stopMovement();
    },
    { signal },
  );
  upperSurface.addEventListener('blur', stopMovement, { signal });
  for (const input of surfaceInputs) {
    input.addEventListener(
      'change',
      (event) => {
        state = setSurface(state, event.currentTarget.value);
        render();
      },
      { signal },
    );
  }
  resetButton.addEventListener('click', reset, { signal });
  render();

  return () => {
    stopCooling();
    controller.abort();
    drag = undefined;
  };
};

export const mountRubbingSurfaces = () => {
  let dispose;
  const start = () => {
    if (!dispose) dispose = mount();
  };
  const stop = () => {
    dispose?.();
    dispose = undefined;
  };

  window.addEventListener('pagehide', stop);
  window.addEventListener('pageshow', (event) => {
    if (event.persisted) start();
  });
  start();
};
