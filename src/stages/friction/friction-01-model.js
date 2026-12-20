export const SURFACE_FRICTION = Object.freeze({
  rough: 1,
  smooth: 0.35,
});

export const SURFACE_POSITION = Object.freeze({
  min: 110,
  max: 410,
  initial: 200,
});

const HEAT_PER_FRICTION_UNIT = 0.25;
const COOLING_PER_MILLISECOND = 0.004;

export const createInitialState = () => ({
  position: SURFACE_POSITION.initial,
  temperature: 0,
  surface: 'rough',
});

export const moveTopSurface = (state, distance) => {
  const position = Math.min(
    SURFACE_POSITION.max,
    Math.max(SURFACE_POSITION.min, state.position + distance),
  );
  const movedDistance = Math.abs(position - state.position);

  return {
    ...state,
    position,
    temperature: Math.min(
      100,
      state.temperature + movedDistance * SURFACE_FRICTION[state.surface] * HEAT_PER_FRICTION_UNIT,
    ),
  };
};

export const coolSurface = (state, elapsedMilliseconds) => ({
  ...state,
  temperature: Math.max(0, state.temperature - elapsedMilliseconds * COOLING_PER_MILLISECOND),
});

export const setSurface = (state, surface) => {
  if (!Object.hasOwn(SURFACE_FRICTION, surface)) {
    throw new RangeError(`Unknown surface: ${surface}`);
  }

  return { ...state, surface };
};
