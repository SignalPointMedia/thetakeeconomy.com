/* builder.js — Box Builder "AI computer": folder navigation, reference discovery, build-to-box preview */

(function boxBuilder() {
  const folderList = document.getElementById('folder-list');
  const referenceGrid = document.getElementById('reference-grid');
  const searchInput = document.getElementById('reference-search');
  const previewEl = document.getElementById('builder-preview');
  const trayList = document.getElementById('tray-list');
  const trayCount = document.getElementById('tray-count');

  if (!folderList || typeof BUILDER_FOLDERS === 'undefined') return;

  let activeFolder = 'audio';
  let searchTerm = '';
  const tray = [];

  function checkSVG() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 14l4 4L20 6"/></svg>';
  }
  function plusSVG() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>';
  }

  function renderReferences() {
    const folder = BUILDER_FOLDERS[activeFolder];
    referenceGrid.innerHTML = '';
    const filtered = folder.references.filter(
      (r) => !searchTerm || r.title.toLowerCase().includes(searchTerm) || r.tag.toLowerCase().includes(searchTerm),
    );
    if (!filtered.length) {
      referenceGrid.innerHTML = `<p class="preview-empty">No references matched "${searchTerm}" in ${folder.label}.</p>`;
      return;
    }
    filtered.forEach((ref) => {
      const card = document.createElement('div');
      card.className = 'reference-card';
      card.dataset.id = ref.id;
      card.innerHTML = `
        <span class="reference-tag">${ref.tag}</span>
        <h3 class="reference-title">${ref.title}</h3>
        <p class="reference-source">${ref.source}</p>
        <span class="reference-build-btn">${plusSVG()} Build into box</span>
      `;
      card.addEventListener('click', () => selectReference(ref, card));
      referenceGrid.appendChild(card);
    });
  }

  function selectReference(ref, card) {
    referenceGrid.querySelectorAll('.reference-card').forEach((c) => c.classList.remove('selected'));
    card.classList.add('selected');
    renderPreview(ref);
    if (!tray.find((t) => t.id === ref.id)) {
      tray.unshift(ref);
      renderTray();
    }
  }

  const PREVIEW_IMAGE_POOL = [
    'assets/scans/vol12-spread-01.jpg',
    'assets/scans/vol12-spread-02.jpg',
    'assets/scans/vol12-spread-03.jpg',
    'assets/scans/vol12-page-04.jpg',
    'assets/covers/vol10.jpg',
    'assets/covers/vol11.jpg',
    'assets/covers/vol12.jpg',
  ];
  function pickPreviewImage(id) {
    let hash = 0;
    for (let i = 0; i < id.length; i++) hash = (hash * 31 + id.charCodeAt(i)) >>> 0;
    return PREVIEW_IMAGE_POOL[hash % PREVIEW_IMAGE_POOL.length];
  }

  function renderPreview(ref) {
    const templates = {
      headline: () => `
        <article class="content-box content-box--headline" style="grid-column:unset;">
          <span class="content-box-label">Headline Box</span>
          <h3>${ref.title.replace('Draft headline set (5 variations)', 'The Sovereign Stack: Five Angles')}</h3>
          <p class="dek">Built from: ${ref.source}</p>
        </article>`,
      body: () => `
        <article class="content-box content-box--body" style="grid-column:unset;">
          <span class="content-box-label">Body Box</span>
          <p>${ref.title} — generated summary text would render here, pulled from ${ref.source}.</p>
        </article>`,
      image: () => `
        <figure class="content-box content-box--image" style="grid-column:unset;">
          <span class="content-box-label">Image Box</span>
          <img src="${pickPreviewImage(ref.id)}" alt="${ref.title}" />
          <figcaption>${ref.title} — ${ref.source} <span class="preview-note">(representative scan, prototype only)</span></figcaption>
        </figure>`,
      ad: () => `
        <aside class="content-box content-box--ad" style="grid-column:unset;">
          <span class="content-box-label">Ad Box</span>
          <div class="ad-frame">
            <span class="ad-kicker">Advertisement</span>
            <p class="ad-headline">${ref.title}</p>
            <p class="ad-body">Sourced via ${ref.source}.</p>
          </div>
        </aside>`,
      quote: () => `
        <aside class="content-box content-box--quote" style="grid-column:unset;">
          <span class="content-box-label">Pull-Quote Box</span>
          <blockquote>"${ref.title}"</blockquote>
          <cite>${ref.source}</cite>
        </aside>`,
      meta: () => `
        <article class="content-box content-box--meta" style="grid-column:unset;">
          <span class="content-box-label">Catalog Box</span>
          <dl class="catalog-card">
            <div><dt>Reference</dt><dd>${ref.title}</dd></div>
            <div><dt>Source</dt><dd>${ref.source}</dd></div>
            <div><dt>Tag</dt><dd>${ref.tag}</dd></div>
          </dl>
        </article>`,
    };
    const tpl = templates[ref.preview] || templates.meta;
    previewEl.innerHTML = tpl();
  }

  function renderTray() {
    trayCount.textContent = tray.length;
    if (!tray.length) {
      trayList.innerHTML = '<li class="tray-empty">No boxes built yet.</li>';
      return;
    }
    trayList.innerHTML = '';
    tray.forEach((ref) => {
      const li = document.createElement('li');
      li.className = 'tray-item';
      li.innerHTML = `${checkSVG()}<span>${ref.title}</span>`;
      trayList.appendChild(li);
    });
  }

  folderList.querySelectorAll('.folder-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      folderList.querySelectorAll('.folder-item').forEach((b) => b.classList.remove('active'));
      btn.classList.add('active');
      activeFolder = btn.dataset.folder;
      renderReferences();
    });
  });

  searchInput.addEventListener('input', (e) => {
    searchTerm = e.target.value.trim().toLowerCase();
    renderReferences();
  });

  renderReferences();
  renderTray();
})();
