/* app.js — shared behavior: theme toggle, masthead scroll state, gallery render + reflow */

(function themeToggle() {
  const toggle = document.querySelector('[data-theme-toggle]');
  const root = document.documentElement;
  let dark = matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light';
  root.setAttribute('data-theme', dark);
  if (!toggle) return;
  const iconMoon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>';
  const iconSun = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>';
  toggle.innerHTML = dark === 'dark' ? iconSun : iconMoon;
  toggle.addEventListener('click', () => {
    dark = dark === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', dark);
    toggle.setAttribute('aria-label', 'Switch to ' + (dark === 'dark' ? 'light' : 'dark') + ' mode');
    toggle.innerHTML = dark === 'dark' ? iconSun : iconMoon;
  });
})();

(function mobileMenu() {
  const toggle = document.querySelector('[data-mobile-menu-toggle]');
  const links = document.querySelector('.masthead-nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('mobile-open');
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
  });
  links.querySelectorAll('a').forEach((a) =>
    a.addEventListener('click', () => {
      links.classList.remove('mobile-open');
      toggle.setAttribute('aria-expanded', 'false');
    }),
  );
})();

(function mastheadScroll() {
  const masthead = document.getElementById('masthead');
  if (!masthead) return;
  window.addEventListener(
    'scroll',
    () => {
      masthead.classList.toggle('is-scrolled', window.scrollY > 8);
    },
    { passive: true },
  );
})();

/* ============ Weighted Gallery: render + interactive reflow ============ */
(function gallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid || typeof SIGNAL_CATALOG === 'undefined') return;

  const weightOrder = { xl: 4, lg: 3, md: 2, sm: 1 };
  const weightCycle = ['sm', 'md', 'lg', 'xl'];

  const kindIcon = (kind) => {
    const icons = {
      Issue: '<path d="M4 4h11l5 5v11H4z"/><path d="M15 4v5h5"/>',
      Feature: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/>',
      Interview: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
      'Field Notes': '<path d="M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4z"/>',
      Dossier: '<path d="M3 7h18M3 12h18M3 17h12"/>',
      'Archive Note': '<path d="M4 4h16v16H4z"/><path d="M4 9h16"/>',
    };
    return icons[kind] || icons.Issue;
  };

  function weightBadgeSVG() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 14l4 4L20 6"/></svg>';
  }
  function resizeHandleSVG() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 15v6h-6M21 21L13 13"/><path d="M3 9V3h6M3 3l8 8"/></svg>';
  }
  function arrowSVG() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>';
  }

  function renderBox(item) {
    const el = document.createElement(item.href ? 'a' : 'div');
    if (item.href) el.href = item.href;
    el.className = 'box';
    el.dataset.weight = item.weight;
    el.dataset.kind = item.kind;
    el.dataset.id = item.id;

    el.innerHTML = `
      <div class="box-media">
        <img src="${item.image}" alt="${item.title} — scanned cover / page from ${item.volume}" loading="lazy" width="800" height="1000" />
        <span class="box-kind">${item.kind}</span>
        <span class="box-weight-badge" title="Editorial weight: ${item.weight.toUpperCase()}">${weightBadgeSVG()}</span>
        <button class="box-resize-handle" type="button" aria-label="Resize this box in the gallery" data-resize-for="${item.id}">${resizeHandleSVG()}</button>
      </div>
      <div class="box-body">
        <h2 class="box-title">${item.title}</h2>
        <p class="box-desc">${item.description}</p>
        <div class="box-meta">
          <span>${item.volume}</span><span class="dot"></span><span>${item.date}</span><span class="dot"></span><span>${item.pages} pp.</span>
        </div>
        <span class="box-readlink">Read issue ${arrowSVG()}</span>
      </div>
    `;
    return el;
  }

  function render(filter) {
    grid.innerHTML = '';
    const items = filter && filter !== 'all' ? SIGNAL_CATALOG.filter((i) => i.kind === filter) : SIGNAL_CATALOG;
    items.forEach((item) => grid.appendChild(renderBox(item)));
    const countEl = document.getElementById('catalog-count');
    if (countEl) countEl.textContent = items.length;
    attachResizeHandlers();
  }

  function attachResizeHandlers() {
    grid.querySelectorAll('[data-resize-for]').forEach((btn) => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const box = btn.closest('.box');
        const id = btn.dataset.resizeFor;
        const item = SIGNAL_CATALOG.find((i) => i.id === id);
        if (!item) return;
        const curIdx = weightCycle.indexOf(item.weight);
        const nextWeight = weightCycle[(curIdx + 1) % weightCycle.length];
        item.weight = nextWeight;
        box.dataset.weight = nextWeight;
        box.querySelector('.box-weight-badge').title = 'Editorial weight: ' + nextWeight.toUpperCase();
        box.classList.add('box-just-resized');
        setTimeout(() => box.classList.remove('box-just-resized'), 400);
      });
    });
  }

  // Filter chips
  document.querySelectorAll('.filter-chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      document.querySelectorAll('.filter-chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');
      render(chip.dataset.filter);
    });
  });

  render('all');
})();
