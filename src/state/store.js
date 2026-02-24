const STORAGE_KEY = 'retrophoto-mvp-state-v2';

const today = () => new Date().toISOString().slice(0, 10);

const defaultState = {
  settings: {
    lens: 'Standard 50mm',
    focus: 50,
    shutter: 50,
    aperture: 50,
    film: 'Color Negative',
    flash: false,
  },
  counters: {
    dailyLimit: 12,
    capturedToday: 0,
    resetAt: today(),
  },
  developmentQueue: [],
  photos: [],
};

const loadState = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(defaultState);
    return { ...structuredClone(defaultState), ...JSON.parse(raw) };
  } catch {
    return structuredClone(defaultState);
  }
};

export const appState = loadState();

export const saveState = (state) => {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

export const resetDailyCounterIfNeeded = (state) => {
  const now = today();
  if (state.counters.resetAt !== now) {
    state.counters.capturedToday = 0;
    state.counters.resetAt = now;
  }
};
