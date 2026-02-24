export const simulateCapture = (settings) => {
  const blur = Math.max(0, Math.abs(50 - settings.focus) / 50);
  const exposureDelta = (settings.shutter - 50 + settings.aperture - 50) / 100;
  return {
    rawSeed: crypto.randomUUID(),
    blur,
    exposureDelta,
    timestamp: Date.now(),
  };
};

export const simulateFlash = (enabled) => enabled;
