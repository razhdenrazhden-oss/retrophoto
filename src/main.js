import { renderCameraScreen } from './ui/camera.js';
import { renderDevelopmentScreen } from './ui/development.js';
import { renderGalleryScreen } from './ui/gallery.js';
import { appState, resetDailyCounterIfNeeded, saveState } from './state/store.js';

const tabs = document.querySelectorAll('.tabs button');
const panels = document.querySelectorAll('.tab-panel');

tabs.forEach((btn) => {
  btn.addEventListener('click', () => {
    tabs.forEach((b) => b.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.tab).classList.add('active');
  });
});

const rerender = () => {
  resetDailyCounterIfNeeded(appState);
  renderCameraScreen(document.getElementById('camera'), appState, rerender);
  renderDevelopmentScreen(document.getElementById('development'), appState, rerender);
  renderGalleryScreen(document.getElementById('gallery'), appState, rerender);
  saveState(appState);
};

setInterval(() => rerender(), 1000);
rerender();
