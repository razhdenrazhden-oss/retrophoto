import { simulateCapture, simulateFlash, lenses } from '../simulation/camera.js';
import { applyFilmSimulation } from '../simulation/film.js';
import { playApertureClick, playFlash, playLensClick, playShutter } from '../audio/sfx.js';
import { canShoot, registerShot } from '../logic/shots.js';
import { createQueueItem } from '../logic/development.js';
import { track } from '../tracking/analytics.js';

export const renderCameraScreen = (root, state, rerender) => {
  root.innerHTML = `
    <div class="grid">
      <div class="card">
        <h3>Lens Selection</h3>
        <select id="lens">
          ${Object.keys(lenses).map((lens) => `<option ${state.settings.lens === lens ? 'selected' : ''}>${lens}</option>`).join('')}
        </select>
        <p class="meta">Lens affects FOV, DoF and defect style.</p>
      </div>
      <div class="card">
        <h3>Focus Control</h3>
        <label>Focus wheel/slider <span>${state.settings.focus}</span></label>
        <input id="focus" type="range" min="0" max="100" value="${state.settings.focus}" />
      </div>
      <div class="card">
        <h3>Exposure Control</h3>
        <label>Shutter <span>${state.settings.shutter}</span></label>
        <input id="shutter" type="range" min="0" max="100" value="${state.settings.shutter}" />
        <label>Aperture <span>${state.settings.aperture}</span></label>
        <input id="aperture" type="range" min="0" max="100" value="${state.settings.aperture}" />
      </div>
      <div class="card">
        <h3>Film Selection</h3>
        <select id="film">
          ${['BW', 'Color Negative', 'Slide'].map((film) => `<option ${state.settings.film === film ? 'selected' : ''}>${film}</option>`).join('')}
        </select>
        <h3>Flash</h3>
        <button id="flash" class="btn ${state.settings.flash ? 'flash-on' : ''}">${state.settings.flash ? 'Flash ON' : 'Flash OFF'}</button>
      </div>
      <div class="card">
        <h3>Capture</h3>
        <p>${state.counters.capturedToday}/${state.counters.dailyLimit} shots today</p>
        <button id="capture" class="btn">Capture Button</button>
      </div>
    </div>
  `;

  root.querySelector('#lens').addEventListener('change', (e) => { state.settings.lens = e.target.value; playLensClick(); rerender(); });
  root.querySelector('#focus').addEventListener('input', (e) => { state.settings.focus = Number(e.target.value); rerender(); });
  root.querySelector('#shutter').addEventListener('input', (e) => { state.settings.shutter = Number(e.target.value); playApertureClick(); rerender(); });
  root.querySelector('#aperture').addEventListener('input', (e) => { state.settings.aperture = Number(e.target.value); playApertureClick(); rerender(); });
  root.querySelector('#film').addEventListener('change', (e) => { state.settings.film = e.target.value; rerender(); });
  root.querySelector('#flash').addEventListener('click', () => {
    state.settings.flash = !state.settings.flash;
    if (simulateFlash(state.settings.flash)) playFlash();
    rerender();
  });

  root.querySelector('#capture').addEventListener('click', () => {
    if (!canShoot(state)) return;
    playShutter();
    registerShot(state);
    const raw = simulateCapture(state.settings);
    const simulated = applyFilmSimulation(raw, state.settings.film, state.settings.lens);
    state.developmentQueue.unshift(createQueueItem({
      id: simulated.rawSeed,
      metadata: {
        film: state.settings.film,
        lens: state.settings.lens,
        focus: state.settings.focus,
        exposure: `${state.settings.shutter}/${state.settings.aperture}`,
      },
      simulated,
    }));
    track('photo_captured', { film: state.settings.film, lens: state.settings.lens });
    rerender();
  });
};
