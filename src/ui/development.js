import { processQueue } from '../logic/development.js';

export const renderDevelopmentScreen = (root, state, rerender) => {
  processQueue(state);
  root.innerHTML = `
    <div class="grid">
      <div class="card">
        <h3>Delayed Development Timer</h3>
        <ul>
          ${state.developmentQueue.map((item) => `<li><span class="timer">${Math.max(0, Math.ceil((item.readyAt - Date.now()) / 1000))}s</span> — ${item.status} (${item.metadata.lens})</li>`).join('') || '<li>No queued photos.</li>'}
        </ul>
      </div>
      <div class="card">
        <h3>Immediate Development Option</h3>
        <button class="btn" id="develop-now">Develop latest now (1-shot preview)</button>
      </div>
      <div class="card">
        <h3>Photo Appearing Manifestation</h3>
        <div class="preview appearing">Fade-in simulation placeholder</div>
      </div>
    </div>
  `;

  const btn = root.querySelector('#develop-now');
  if (btn) {
    btn.addEventListener('click', () => {
      const next = state.developmentQueue.find((item) => item.status === 'queued');
      if (next) next.readyAt = Date.now();
      processQueue(state);
      rerender();
    });
  }
};
