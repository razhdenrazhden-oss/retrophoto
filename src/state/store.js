export const appState = {
  settings: {
    focus: 50,
    shutter: 50,
    aperture: 50,
    film: 'Color Negative',
    flash: false,
  },
  counters: {
    dailyLimit: 12,
    capturedToday: 0,
    resetAt: new Date().toISOString().slice(0, 10),
  },
  developmentQueue: [],
  photos: [],
};
