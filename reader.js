/* reader.js — flipbook navigation + deep-zoom viewer for the issue reader page */

(function issueReader() {
  const params = new URLSearchParams(window.location.search);
  const vol = params.get('v') || '12';
  const startPage = parseInt(params.get('page') || '0', 10);

  const issue = (typeof SIGNAL_ISSUES !== 'undefined' && SIGNAL_ISSUES[vol]) || SIGNAL_ISSUES['12'];
  if (!issue) return;

  // Populate header
  const titleEl = document.getElementById('issue-title');
  const eyebrowEl = document.getElementById('issue-eyebrow');
  const metaVolume = document.getElementById('meta-volume');
  const metaDate = document.getElementById('meta-date');
  const metaPages = document.getElementById('meta-pages');
  if (titleEl) titleEl.textContent = issue.title;
  if (eyebrowEl) eyebrowEl.textContent = `${issue.volume} \u00b7 ${issue.date}`;
  if (metaVolume) metaVolume.textContent = issue.volume.replace('Vol. ', '');
  if (metaDate) metaDate.textContent = issue.date;
  if (metaPages) metaPages.textContent = issue.pages.length + ' scanned views';
  document.title = `${issue.title} — The Signal, ${issue.volume} | SignalPoint Media Group`;

  let current = Math.min(Math.max(startPage, 0), issue.pages.length - 1);

  const pageImage = document.getElementById('page-image');
  const pageLoading = document.getElementById('page-loading');
  const pageIndicator = document.getElementById('page-indicator');
  const progressFill = document.getElementById('progress-fill');
  const prevBtn = document.getElementById('prev-page');
  const nextBtn = document.getElementById('next-page');
  const thumbStrip = document.getElementById('thumb-strip');
  const zoomFab = document.getElementById('zoom-fab');

  function renderThumbs() {
    thumbStrip.innerHTML = '';
    issue.pages.forEach((p, i) => {
      const t = document.createElement('button');
      t.className = 'thumb' + (i === current ? ' active' : '');
      t.setAttribute('aria-label', 'Go to ' + p.label);
      t.innerHTML = `<img src="${p.image}" alt="" loading="lazy" />`;
      t.addEventListener('click', () => goTo(i));
      thumbStrip.appendChild(t);
    });
  }

  function goTo(index) {
    if (index < 0 || index >= issue.pages.length || index === current) {
      current = Math.max(0, Math.min(index, issue.pages.length - 1));
      updateUI();
      return;
    }
    current = index;
    pageImage.classList.add('is-turning');
    pageLoading.classList.add('active');
    const page = issue.pages[current];
    const img = new Image();
    img.onload = () => {
      pageImage.src = page.image;
      pageImage.alt = `${issue.title} \u2014 ${page.label}${page.title ? ': ' + page.title : ''}, scanned page`;
      pageLoading.classList.remove('active');
      requestAnimationFrame(() => pageImage.classList.remove('is-turning'));
    };
    img.src = page.image;
    updateUI();
  }

  function updateUI() {
    const page = issue.pages[current];
    pageIndicator.textContent = `Page ${current + 1} of ${issue.pages.length}${page.title ? ' \u2014 ' + page.title : ''}`;
    progressFill.style.width = ((current + 1) / issue.pages.length) * 100 + '%';
    prevBtn.disabled = current === 0;
    nextBtn.disabled = current === issue.pages.length - 1;
    thumbStrip.querySelectorAll('.thumb').forEach((t, i) => t.classList.toggle('active', i === current));
    const activeThumb = thumbStrip.children[current];
    if (activeThumb) activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));

  document.addEventListener('keydown', (e) => {
    if (document.getElementById('zoom-modal').classList.contains('active')) return;
    if (e.key === 'ArrowLeft') goTo(current - 1);
    if (e.key === 'ArrowRight') goTo(current + 1);
  });

  // Basic swipe support
  let touchStartX = null;
  const bookEl = document.getElementById('book');
  bookEl.addEventListener('touchstart', (e) => (touchStartX = e.touches[0].clientX), { passive: true });
  bookEl.addEventListener(
    'touchend',
    (e) => {
      if (touchStartX === null) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      if (Math.abs(dx) > 50) goTo(dx < 0 ? current + 1 : current - 1);
      touchStartX = null;
    },
    { passive: true },
  );

  // Initial render
  pageImage.src = issue.pages[current].image;
  pageImage.alt = `${issue.title} \u2014 ${issue.pages[current].label}, scanned page`;
  renderThumbs();
  updateUI();

  document.getElementById('start-reading-btn').addEventListener('click', () => {
    goTo(1 < issue.pages.length ? 1 : 0);
    document.getElementById('reader').scrollIntoView({ behavior: 'smooth' });
  });

  /* ============ Deep Zoom Modal ============ */
  const zoomModal = document.getElementById('zoom-modal');
  const zoomImage = document.getElementById('zoom-image');
  const zoomViewport = document.getElementById('zoom-viewport');
  const zoomLabel = document.getElementById('zoom-label');
  const zoomPct = document.getElementById('zoom-pct');
  let zoomLevel = 1;
  const ZOOM_MIN = 1;
  const ZOOM_MAX = 4;

  function openZoom() {
    const page = issue.pages[current];
    zoomImage.src = page.image;
    zoomImage.alt = `${issue.title} \u2014 ${page.label}, deep zoom view`;
    zoomLabel.textContent = `${issue.volume} \u00b7 ${page.label}`;
    zoomLevel = 1;
    applyZoom();
    zoomModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }
  function closeZoom() {
    zoomModal.classList.remove('active');
    document.body.style.overflow = '';
  }
  function applyZoom() {
    zoomImage.style.width = zoomLevel * 100 + '%';
    zoomPct.textContent = Math.round(zoomLevel * 100) + '%';
  }
  function setZoom(next, focusClientX, focusClientY) {
    const prevZoom = zoomLevel;
    zoomLevel = Math.min(ZOOM_MAX, Math.max(ZOOM_MIN, next));
    if (focusClientX != null) {
      const rect = zoomViewport.getBoundingClientRect();
      const scrollX = zoomViewport.scrollLeft + (focusClientX - rect.left);
      const scrollY = zoomViewport.scrollTop + (focusClientY - rect.top);
      const ratio = zoomLevel / prevZoom;
      applyZoom();
      zoomViewport.scrollLeft = scrollX * ratio - (focusClientX - rect.left);
      zoomViewport.scrollTop = scrollY * ratio - (focusClientY - rect.top);
    } else {
      applyZoom();
    }
  }

  zoomFab.addEventListener('click', openZoom);
  document.getElementById('zoom-close-btn').addEventListener('click', closeZoom);
  document.getElementById('zoom-in-btn').addEventListener('click', () => setZoom(zoomLevel + 0.5));
  document.getElementById('zoom-out-btn').addEventListener('click', () => setZoom(zoomLevel - 0.5));
  zoomModal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeZoom();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && zoomModal.classList.contains('active')) closeZoom();
  });

  // Wheel-to-zoom (ctrl+wheel or plain wheel over image), scroll to pan otherwise
  zoomViewport.addEventListener(
    'wheel',
    (e) => {
      if (e.ctrlKey || e.metaKey || Math.abs(e.deltaY) > 0) {
        e.preventDefault();
        const delta = -e.deltaY * 0.0015;
        setZoom(zoomLevel + delta * zoomLevel * 3, e.clientX, e.clientY);
      }
    },
    { passive: false },
  );

  // Drag to pan
  let isDragging = false;
  let dragStart = { x: 0, y: 0, scrollLeft: 0, scrollTop: 0 };
  zoomViewport.addEventListener('mousedown', (e) => {
    isDragging = true;
    zoomViewport.classList.add('dragging');
    dragStart = { x: e.clientX, y: e.clientY, scrollLeft: zoomViewport.scrollLeft, scrollTop: zoomViewport.scrollTop };
  });
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    zoomViewport.scrollLeft = dragStart.scrollLeft - (e.clientX - dragStart.x);
    zoomViewport.scrollTop = dragStart.scrollTop - (e.clientY - dragStart.y);
  });
  window.addEventListener('mouseup', () => {
    isDragging = false;
    zoomViewport.classList.remove('dragging');
  });

  // Double-click to zoom in/reset
  zoomImage.addEventListener('dblclick', (e) => {
    if (zoomLevel < 2) setZoom(2.5, e.clientX, e.clientY);
    else setZoom(1);
  });

  // Basic pinch-to-zoom (touch)
  let pinchStartDist = null;
  let pinchStartZoom = 1;
  zoomViewport.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length === 2) {
        pinchStartDist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        pinchStartZoom = zoomLevel;
      }
    },
    { passive: true },
  );
  zoomViewport.addEventListener(
    'touchmove',
    (e) => {
      if (e.touches.length === 2 && pinchStartDist) {
        const dist = Math.hypot(e.touches[0].clientX - e.touches[1].clientX, e.touches[0].clientY - e.touches[1].clientY);
        const midX = (e.touches[0].clientX + e.touches[1].clientX) / 2;
        const midY = (e.touches[0].clientY + e.touches[1].clientY) / 2;
        setZoom(pinchStartZoom * (dist / pinchStartDist), midX, midY);
      }
    },
    { passive: true },
  );
  zoomViewport.addEventListener('touchend', (e) => {
    if (e.touches.length < 2) pinchStartDist = null;
  });

  /* ============ Related issues (reuse gallery renderer subset) ============ */
  const relatedGrid = document.getElementById('related-grid');
  if (relatedGrid && typeof SIGNAL_CATALOG !== 'undefined') {
    const seenVolumes = new Set([vol]);
    const related = SIGNAL_CATALOG.filter((item) => {
      const m = item.href.match(/v=(\d+)/);
      const itemVol = m ? m[1] : null;
      if (!itemVol || seenVolumes.has(itemVol)) return false;
      seenVolumes.add(itemVol);
      return true;
    }).slice(0, 3);
    related.forEach((item) => {
      const el = document.createElement('a');
      el.href = item.href;
      el.className = 'box';
      el.dataset.weight = 'sm';
      el.innerHTML = `
        <div class="box-media">
          <img src="${item.image}" alt="${item.title}" loading="lazy" />
          <span class="box-kind">${item.kind}</span>
        </div>
        <div class="box-body">
          <h2 class="box-title">${item.title}</h2>
          <p class="box-desc">${item.description}</p>
          <div class="box-meta"><span>${item.volume}</span></div>
        </div>`;
      relatedGrid.appendChild(el);
    });
  }
})();
