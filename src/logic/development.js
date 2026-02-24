export const createQueueItem = (photo, delayMs = 5000) => ({
  ...photo,
  status: 'queued',
  readyAt: Date.now() + delayMs,
});

export const processQueue = (state) => {
  const now = Date.now();
  state.developmentQueue = state.developmentQueue.map((item) =>
    item.readyAt <= now ? { ...item, status: 'developed' } : item,
  );
  state.photos = state.developmentQueue.filter((p) => p.status === 'developed');
};
