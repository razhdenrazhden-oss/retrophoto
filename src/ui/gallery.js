export const renderGalleryScreen = (root, state, rerender) => {
  const queued = state.developmentQueue.filter((photo) => photo.status === 'queued');
  root.innerHTML = `
    <h3>Gallery</h3>
    <div class="card">
      <h3>Development Options (later / now)</h3>
      ${queued.map((photo) => `<p class="meta">${photo.metadata.film} • ${photo.metadata.lens} <button class="develop-btn" data-id="${photo.id}">Develop now</button></p>`).join('') || '<p class="meta">No pending items.</p>'}
    </div>
    <div class="gallery-grid">
      ${state.photos.map((photo) => `
        <article class="film-frame">
          <div class="preview">${photo.metadata.film}</div>
          <p class="meta">Film: ${photo.metadata.film}</p>
          <p class="meta">Lens: ${photo.metadata.lens}</p>
          <p class="meta">Exposure: ${photo.metadata.exposure}</p>
          <p class="meta">Focus: ${photo.metadata.focus}</p>
        </article>
      `).join('') || '<p>No developed photos yet.</p>'}
    </div>
  `;

  root.querySelectorAll('.develop-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = state.developmentQueue.find((item) => item.id === btn.dataset.id);
      if (target) target.readyAt = Date.now();
      rerender();
    });
  });
};
