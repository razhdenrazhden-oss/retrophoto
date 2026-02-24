export const renderGalleryScreen = (root, state) => {
  root.innerHTML = `
    <h3>Gallery</h3>
    <div class="gallery-grid">
      ${state.photos.map((photo) => `
        <article class="film-frame">
          <div class="preview">${photo.metadata.film}</div>
          <p class="meta">Film: ${photo.metadata.film}</p>
          <p class="meta">Exposure: ${photo.metadata.exposure}</p>
          <p class="meta">Focus: ${photo.metadata.focus}</p>
          <p class="meta">Development: now/later ready</p>
        </article>
      `).join('') || '<p>No developed photos yet.</p>'}
    </div>
  `;
};
