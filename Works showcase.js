/**
 * =====================================================
 *  WORKS SHOWCASE — works-showcase.js
 *  Reads from window.WORKS_CONFIG and renders the
 *  3D Works section cards + full showcase modal.
 * =====================================================
 */
(function () {
  'use strict';

  // ── Wait for DOM + config ──────────────────────────
  function init() {
    if (!window.WORKS_CONFIG) { console.warn('works-config.js not loaded'); return; }
    buildSectionCards();
    buildModal();
    bindModalEvents();
  }

  // ─────────────────────────────────────────────────────────
  //  SECTION CARDS
  // ─────────────────────────────────────────────────────────
  function buildSectionCards() {
    var grid = document.getElementById('worksGrid');
    if (!grid) return;
    var cats = window.WORKS_CONFIG.categories;
    grid.innerHTML = '';

    cats.forEach(function (cat, i) {
      var delay = i * 0.12;
      var card = document.createElement('div');
      card.className = 'w3d-card anim-fade-up';
      card.style.animationDelay = delay + 's';
      card.setAttribute('data-cat-id', cat.id);
      card.style.setProperty('--cat-color', cat.accentColor);

      card.innerHTML = [
        '<div class="w3d-card-bg"></div>',
        '<div class="w3d-card-inner">',
          '<div class="w3d-card-top">',
            '<span class="w3d-number">' + cat.number + '</span>',
            '<div class="w3d-icon">' + getCatIconSVG(cat.icon, cat.accentColor) + '</div>',
          '</div>',
          '<h3 class="w3d-title">' + cat.title + '</h3>',
          '<p class="w3d-sub">' + cat.subtitle + '</p>',
          '<p class="w3d-desc">' + cat.description + '</p>',
          '<div class="w3d-tags">',
            cat.tags.slice(0,3).map(function(t){ return '<span class="w3d-tag">'+t+'</span>'; }).join(''),
          '</div>',
          '<div class="w3d-works-count"><span>' + cat.works.length + '</span> works</div>',
          '<button class="w3d-cta" data-cat-id="' + cat.id + '">',
            'View Works <svg width="14" height="14" viewBox="0 0 14 14" fill="none"><path d="M3 7h8M7 3l4 4-4 4" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
          '</button>',
        '</div>'
      ].join('');

      card.addEventListener('click', function () { openModal(cat.id); });
      grid.appendChild(card);
    });

    // 3D tilt on cards
    initCardTilt();
  }

  // ─────────────────────────────────────────────────────────
  //  MODAL BUILD
  // ─────────────────────────────────────────────────────────
  function buildModal() {
    if (document.getElementById('worksModal')) return;
    var modal = document.createElement('div');
    modal.id = 'worksModal';
    modal.className = 'wm-overlay';
    modal.setAttribute('aria-modal', 'true');
    modal.setAttribute('role', 'dialog');
    modal.innerHTML = [
      '<div class="wm-panel">',

        // Header
        '<div class="wm-header">',
          '<div class="wm-header-left">',
            '<div class="wm-breadcrumb">3D Works / <span id="wmCatName"></span></div>',
            '<h2 class="wm-title" id="wmTitle"></h2>',
            '<p class="wm-subtitle" id="wmSubtitle"></p>',
          '</div>',
          '<div class="wm-header-right">',
            '<div class="wm-cat-nav" id="wmCatNav"></div>',
            '<button class="wm-close" id="wmClose" aria-label="Close">',
              '<svg width="20" height="20" viewBox="0 0 20 20" fill="none"><line x1="4" y1="4" x2="16" y2="16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/><line x1="16" y1="4" x2="4" y2="16" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>',
            '</button>',
          '</div>',
        '</div>',

        // Filter bar
        '<div class="wm-filters" id="wmFilters"></div>',

        // Works grid
        '<div class="wm-grid" id="wmGrid"></div>',

        // Item detail panel
        '<div class="wm-detail" id="wmDetail">',
          '<button class="wm-detail-back" id="wmDetailBack">← Back to gallery</button>',
          '<div class="wm-detail-inner">',
            '<div class="wm-detail-viewer" id="wmDetailViewer">',
              '<div class="wm-detail-preview" id="wmDetailPreview"></div>',
              '<div class="wm-detail-viewer-controls">',
                '<button class="wm-viewer-btn active" id="wm3dBtn">3D View</button>',
                '<button class="wm-viewer-btn" id="wmImgBtn">Preview</button>',
              '</div>',
            '</div>',
            '<div class="wm-detail-info" id="wmDetailInfo"></div>',
          '</div>',
        '</div>',

      '</div>'
    ].join('');
    document.body.appendChild(modal);
  }

  // ─────────────────────────────────────────────────────────
  //  OPEN / CLOSE MODAL
  // ─────────────────────────────────────────────────────────
  var currentCatId = null;
  var currentFilter = 'all';

  function openModal(catId) {
    currentCatId = catId;
    currentFilter = 'all';
    var modal = document.getElementById('worksModal');
    var cat = getCat(catId);
    if (!cat || !modal) return;

    // Header
    document.getElementById('wmCatName').textContent = cat.title;
    document.getElementById('wmTitle').textContent = cat.title;
    document.getElementById('wmSubtitle').textContent = cat.description;
    modal.style.setProperty('--wm-accent', cat.accentColor);

    // Category nav pills
    buildCatNav(catId);

    // Filters
    buildFilters(cat);

    // Grid
    buildGrid(cat, 'all');

    // Hide detail panel
    document.getElementById('wmDetail').classList.remove('open');
    document.getElementById('wmGrid').style.display = '';

    modal.classList.add('open');
    document.body.style.overflow = 'hidden';
    setTimeout(function () { modal.classList.add('visible'); }, 10);
  }

  function closeModal() {
    var modal = document.getElementById('worksModal');
    modal.classList.remove('visible');
    setTimeout(function () {
      modal.classList.remove('open');
      document.body.style.overflow = '';
    }, 380);
  }

  // ─────────────────────────────────────────────────────────
  //  CATEGORY NAV PILLS
  // ─────────────────────────────────────────────────────────
  function buildCatNav(activeCatId) {
    var nav = document.getElementById('wmCatNav');
    var cats = window.WORKS_CONFIG.categories;
    nav.innerHTML = cats.map(function (c) {
      return '<button class="wm-nav-pill' + (c.id === activeCatId ? ' active' : '') +
        '" data-cat-id="' + c.id + '" style="--pill-color:' + c.accentColor + '">' +
        '<span class="wm-nav-num">' + c.number + '</span>' + c.title +
        '</button>';
    }).join('');
    nav.querySelectorAll('.wm-nav-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        openModal(btn.getAttribute('data-cat-id'));
      });
    });
  }

  // ─────────────────────────────────────────────────────────
  //  FILTER BAR
  // ─────────────────────────────────────────────────────────
  function buildFilters(cat) {
    var bar = document.getElementById('wmFilters');
    // Collect all unique tags
    var tagSet = { 'all': true };
    cat.works.forEach(function (w) {
      (w.tags || []).forEach(function (t) { tagSet[t] = true; });
    });
    var tags = Object.keys(tagSet);
    bar.innerHTML = tags.map(function (t) {
      return '<button class="wm-filter-btn' + (t === 'all' ? ' active' : '') +
        '" data-tag="' + t + '">' + (t === 'all' ? 'All Works' : t) + '</button>';
    }).join('');
    bar.querySelectorAll('.wm-filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        bar.querySelectorAll('.wm-filter-btn').forEach(function (b) { b.classList.remove('active'); });
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-tag');
        buildGrid(getCat(currentCatId), currentFilter);
      });
    });
  }

  // ─────────────────────────────────────────────────────────
  //  WORKS GRID
  // ─────────────────────────────────────────────────────────
  function buildGrid(cat, filter) {
    var grid = document.getElementById('wmGrid');
    grid.innerHTML = '';
    var works = cat.works;
    if (filter !== 'all') {
      works = works.filter(function (w) {
        return (w.tags || []).indexOf(filter) > -1;
      });
    }
    if (works.length === 0) {
      grid.innerHTML = '<div class="wm-empty">No works match this filter.</div>';
      return;
    }
    works.forEach(function (work, i) {
      var card = document.createElement('div');
      card.className = 'wm-item' + (work.featured ? ' featured' : '');
      card.style.animationDelay = (i * 0.06) + 's';

      var previewEl = work.thumbnail
        ? '<div class="wm-item-thumb" style="background-image:url(\'' + work.thumbnail + '\')"></div>'
        : '<div class="wm-item-thumb wm-item-css3d">' + getCSSPreview(cat, work, i) + '</div>';

      card.innerHTML = [
        previewEl,
        '<div class="wm-item-body">',
          work.featured ? '<span class="wm-featured-badge">Featured</span>' : '',
          '<h4 class="wm-item-title">' + work.title + '</h4>',
          '<p class="wm-item-year">' + work.year + ' · ' + (work.software || 'Blender') + '</p>',
          '<p class="wm-item-desc">' + work.description + '</p>',
          '<div class="wm-item-mats">',
            (work.materials || []).slice(0,3).map(function(m){
              return '<span class="wm-mat-chip">' + m + '</span>';
            }).join(''),
          '</div>',
          work.polycount ? '<div class="wm-item-poly">' + work.polycount + ' polys</div>' : '',
          '<button class="wm-item-open" data-work-id="' + work.id + '" data-cat-id="' + cat.id + '">',
            'Open Showcase →',
          '</button>',
        '</div>'
      ].join('');

      card.querySelector('.wm-item-open').addEventListener('click', function (e) {
        e.stopPropagation();
        openDetail(cat, work);
      });

      grid.appendChild(card);
    });
  }

  // ─────────────────────────────────────────────────────────
  //  DETAIL VIEW
  // ─────────────────────────────────────────────────────────
  function openDetail(cat, work) {
    var detailPanel = document.getElementById('wmDetail');
    var preview = document.getElementById('wmDetailPreview');
    var info = document.getElementById('wmDetailInfo');
    var btn3d = document.getElementById('wm3dBtn');
    var btnImg = document.getElementById('wmImgBtn');

    document.getElementById('wmGrid').style.display = 'none';
    document.getElementById('wmFilters').style.display = 'none';
    detailPanel.classList.add('open');

    // Render preview
    function show3d() {
      if (work.model) {
        preview.innerHTML =
          '<model-viewer src="' + work.model + '"' +
          ' auto-rotate rotation-per-second="12deg"' +
          ' camera-controls' +
          ' shadow-intensity="1.5"' +
          ' environment-image="neutral"' +
          ' exposure="1.2"' +
          ' style="width:100%;height:100%;background:transparent;"' +
          ' interaction-prompt="none"' +
          '></model-viewer>';
      } else {
        preview.innerHTML = '<div class="wm-no-model">' +
          getCSSPreview(cat, work, 0, true) +
          '<p class="wm-no-model-label">3D model coming soon<br><small>Add .glb path to works-config.js</small></p>' +
          '</div>';
      }
      btn3d.classList.add('active');
      btnImg.classList.remove('active');
    }

    function showImg() {
      if (work.thumbnail) {
        preview.innerHTML = '<img src="' + work.thumbnail + '" alt="' + work.title + '" class="wm-detail-img" />';
      } else {
        preview.innerHTML = '<div class="wm-no-model">' + getCSSPreview(cat, work, 0, true) + '</div>';
      }
      btnImg.classList.add('active');
      btn3d.classList.remove('active');
    }

    show3d();
    btn3d.onclick = show3d;
    btnImg.onclick = showImg;

    // Info panel
    info.innerHTML = [
      '<div class="wm-detail-badge" style="color:' + cat.accentColor + ';border-color:' + cat.accentColor + '40">' + cat.title + '</div>',
      '<h3 class="wm-detail-title">' + work.title + '</h3>',
      '<p class="wm-detail-year">' + work.year + '</p>',
      '<p class="wm-detail-desc">' + work.description + '</p>',
      '<div class="wm-detail-section">',
        '<div class="wm-detail-section-label">Materials</div>',
        '<div class="wm-detail-mats">',
          (work.materials || []).map(function (m, idx) {
            return '<div class="wm-detail-mat" style="animation-delay:' + (idx*0.07) + 's">' +
              '<div class="wm-mat-dot" style="background:' + cat.accentColor + '"></div>' + m +
            '</div>';
          }).join(''),
        '</div>',
      '</div>',
      work.polycount ? '<div class="wm-detail-section"><div class="wm-detail-section-label">Polygon Count</div><div class="wm-detail-stat">' + work.polycount + '</div></div>' : '',
      work.software ? '<div class="wm-detail-section"><div class="wm-detail-section-label">Software</div><div class="wm-detail-stat">' + work.software + '</div></div>' : '',
      '<div class="wm-detail-section">',
        '<div class="wm-detail-section-label">Tags</div>',
        '<div class="wm-detail-tags">',
          (work.tags || []).map(function (t) { return '<span class="wm-detail-tag">' + t + '</span>'; }).join(''),
        '</div>',
      '</div>',
      work.featured ? '<div class="wm-featured-strip" style="border-color:' + cat.accentColor + '40;color:' + cat.accentColor + '">★ Featured Work</div>' : '',
      '<div class="wm-detail-asset-path">',
        '<div class="wm-detail-section-label">Asset Path</div>',
        '<code class="wm-asset-code">' + (work.model || 'assets/3d-objects/' + cat.id + '/' + work.id + '.glb') + '</code>',
      '</div>',
    ].join('');

    detailPanel.scrollTop = 0;
  }

  // ─────────────────────────────────────────────────────────
  //  BIND EVENTS
  // ─────────────────────────────────────────────────────────
  function bindModalEvents() {
    document.addEventListener('click', function (e) {
      if (e.target.id === 'wmClose') closeModal();
      if (e.target.id === 'wmDetailBack') {
        document.getElementById('wmDetail').classList.remove('open');
        document.getElementById('wmGrid').style.display = '';
        document.getElementById('wmFilters').style.display = '';
      }
      if (e.target.classList.contains('wm-overlay') && e.target.id === 'worksModal') closeModal();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeModal();
    });
  }

  // ─────────────────────────────────────────────────────────
  //  CSS 3D PREVIEWS (fallback when no thumbnail)
  // ─────────────────────────────────────────────────────────
  var cssShapeIndex = 0;
  function getCSSPreview(cat, work, index, large) {
    var color = cat.accentColor;
    var shapes = ['cube3d', 'sphere3d', 'pyramid3d', 'torus3d', 'diamond3d', 'crystal3d'];
    var shape = shapes[(index + cssShapeIndex) % shapes.length];
    var sz = large ? 'large' : '';
    return '<div class="css3d-wrap ' + sz + '" style="--shape-color:' + color + '"><div class="css3d-shape ' + shape + '"></div></div>';
  }

  // ─────────────────────────────────────────────────────────
  //  CARD TILT
  // ─────────────────────────────────────────────────────────
  function initCardTilt() {
    document.querySelectorAll('.w3d-card').forEach(function (card) {
      card.addEventListener('mousemove', function (e) {
        var r = card.getBoundingClientRect();
        var x = ((e.clientX - r.left) / r.width - 0.5) * 18;
        var y = -((e.clientY - r.top) / r.height - 0.5) * 18;
        card.style.transform = 'perspective(800px) rotateY(' + x + 'deg) rotateX(' + y + 'deg) translateZ(8px)';
      });
      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }

  // ─────────────────────────────────────────────────────────
  //  HELPERS
  // ─────────────────────────────────────────────────────────
  function getCat(id) {
    return window.WORKS_CONFIG.categories.find(function (c) { return c.id === id; });
  }

  function getCatIconSVG(icon, color) {
    var icons = {
      sculpt: '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><ellipse cx="24" cy="26" rx="14" ry="16" stroke="'+color+'" stroke-width="2"/><path d="M18 14 C18 8, 30 8, 30 14" stroke="'+color+'" stroke-width="2" stroke-linecap="round"/><circle cx="18" cy="22" r="2.5" fill="'+color+'" fill-opacity="0.4" stroke="'+color+'" stroke-width="1.2"/><circle cx="30" cy="20" r="2" fill="'+color+'" fill-opacity="0.4" stroke="'+color+'" stroke-width="1.2"/><path d="M20 32 Q24 36 28 32" stroke="'+color+'" stroke-width="1.5" stroke-linecap="round" fill="none"/></svg>',
      hardsurface: '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="8" y="14" width="32" height="20" rx="3" stroke="'+color+'" stroke-width="2"/><line x1="8" y1="22" x2="40" y2="22" stroke="'+color+'" stroke-width="1.2"/><rect x="14" y="28" width="6" height="6" rx="1" fill="'+color+'" fill-opacity="0.3" stroke="'+color+'" stroke-width="1"/><rect x="28" y="28" width="6" height="6" rx="1" fill="'+color+'" fill-opacity="0.3" stroke="'+color+'" stroke-width="1"/><circle cx="24" cy="18" r="2" fill="'+color+'" fill-opacity="0.5"/></svg>',
      character: '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="12" r="7" stroke="'+color+'" stroke-width="2"/><path d="M12 42 L12 30 Q12 24 24 24 Q36 24 36 30 L36 42" stroke="'+color+'" stroke-width="2" stroke-linecap="round"/><line x1="12" y1="30" x2="6" y2="40" stroke="'+color+'" stroke-width="1.5" stroke-linecap="round"/><line x1="36" y1="30" x2="42" y2="40" stroke="'+color+'" stroke-width="1.5" stroke-linecap="round"/></svg>',
      materials: '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="14" stroke="'+color+'" stroke-width="2"/><path d="M10 24 Q17 16 24 24 Q31 32 38 24" stroke="'+color+'" stroke-width="1.5" fill="none"/><circle cx="20" cy="20" r="3" fill="'+color+'" fill-opacity="0.5"/><ellipse cx="30" cy="20" rx="5" ry="3" fill="none" stroke="'+color+'" stroke-width="1" opacity="0.6"/></svg>',
      environment: '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><polygon points="24,6 38,30 10,30" stroke="'+color+'" stroke-width="2" fill="'+color+'" fill-opacity="0.12" stroke-linejoin="round"/><line x1="6" y1="36" x2="42" y2="36" stroke="'+color+'" stroke-width="1.5" stroke-linecap="round"/><rect x="10" y="30" width="8" height="8" fill="'+color+'" fill-opacity="0.2" stroke="'+color+'" stroke-width="1"/><circle cx="38" cy="12" r="4" fill="'+color+'" fill-opacity="0.3" stroke="'+color+'" stroke-width="1.2"/></svg>',
      vfx: '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M24 6 L28 20 L42 20 L31 29 L35 42 L24 33 L13 42 L17 29 L6 20 L20 20 Z" stroke="'+color+'" stroke-width="2" fill="'+color+'" fill-opacity="0.15" stroke-linejoin="round"/><circle cx="24" cy="24" r="5" fill="'+color+'" fill-opacity="0.4"/></svg>'
    };
    return icons[icon] || icons['sculpt'];
  }

  // ─────────────────────────────────────────────────────────
  //  BOOT
  // ─────────────────────────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();