const beep = (freq = 660, duration = 0.08) => {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'square';
  osc.frequency.value = freq;
  gain.gain.value = 0.02;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + duration);
};

export const playShutter = () => beep(420, 0.07);
export const playApertureClick = () => beep(800, 0.03);
export const playLensClick = () => beep(680, 0.035);
export const playFlash = () => beep(1200, 0.05);
