export const canShoot = (state) => state.counters.capturedToday < state.counters.dailyLimit;

export const registerShot = (state) => {
  state.counters.capturedToday += 1;
};
