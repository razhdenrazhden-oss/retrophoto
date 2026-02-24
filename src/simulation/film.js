const curves = {
  'BW': { tint: 'grayscale(1)', grain: 0.14 },
  'Color Negative': { tint: 'saturate(1.2) sepia(0.08)', grain: 0.1 },
  'Slide': { tint: 'contrast(1.18) saturate(1.15)', grain: 0.08 },
};

export const applyFilmSimulation = (capture, film) => {
  const profile = curves[film] ?? curves['Color Negative'];
  const lightLeak = Math.random() > 0.75;
  const defect = Math.random() > 0.85;
  return {
    ...capture,
    film,
    profile,
    lightLeak,
    defect,
    frame: 'white',
  };
};
