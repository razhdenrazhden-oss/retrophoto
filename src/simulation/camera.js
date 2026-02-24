export const lenses = {
  'Wide 28mm': { fov: 0.9, dof: 0.35, defectBias: 1.2 },
  'Standard 50mm': { fov: 0.65, dof: 0.55, defectBias: 1 },
  'Portrait 85mm': { fov: 0.45, dof: 0.8, defectBias: 0.8 },
};

export const simulateLens = (lensName) => lenses[lensName] ?? lenses['Standard 50mm'];

export const simulateCapture = (settings) => {
  const lens = simulateLens(settings.lens);
  const focusMiss = Math.abs(50 - settings.focus) / 50;
  const blur = Math.max(0, focusMiss * (1 - lens.dof));
  const exposureDelta = (settings.shutter - 50 + settings.aperture - 50) / 100;
  return {
    rawSeed: crypto.randomUUID(),
    lens,
    blur,
    exposureDelta,
    timestamp: Date.now(),
  };
};

export const simulateFlash = (enabled) => enabled;
